<#
.SYNOPSIS
    v2rayN / Xray 访问 GitHub 一键加速与测速诊断脚本（Windows PowerShell）

.DESCRIPTION
    1. 自动检测本地 v2rayN 代理端口（读取 Windows 系统代理，或自动探测 10809 / 10808 / 10810 / 7890 / 7897）。
    2. 仅为 GitHub（https://github.com）配置 Git 代理，避免终端 git clone / git push 绕过 v2ray 走直连，
       同时不影响 Gitee、GitLab 或公司内网仓库。
    3. 实测当前 v2ray 节点访问 GitHub 与 Cloudflare CDN 的延迟和下载速度，快速判断是规则问题还是节点拥堵。

.EXAMPLE
    # 自动检测本地 v2ray 端口并配置 GitHub 代理 + 测速
    .\setup-v2ray-github.ps1

.EXAMPLE
    # 手动指定 v2ray HTTP 代理地址
    .\setup-v2ray-github.ps1 -Proxy "http://127.0.0.1:10809"

.EXAMPLE
    # 一键清除此前为 GitHub 设置的 Git 代理
    .\setup-v2ray-github.ps1 -Reset
#>

param(
    [string]$Proxy = "",
    [switch]$Reset
)

$ErrorActionPreference = "Stop"

function Resolve-LocalProxy {
    param([string]$UserProxy)

    if (-not [string]::IsNullOrWhiteSpace($UserProxy)) {
        if ($UserProxy -notmatch "^https?://|^socks5h?://") {
            return "http://$UserProxy"
        }
        return $UserProxy
    }

    # 1. 优先读取 Windows 系统代理设置（v2rayN 开启「自动配置系统代理」后会自动写入）
    try {
        $reg = Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -ErrorAction SilentlyContinue
        if ($reg -and $reg.ProxyEnable -eq 1 -and -not [string]::IsNullOrWhiteSpace($reg.ProxyServer)) {
            $server = $reg.ProxyServer.Trim()
            # 兼容 "http=127.0.0.1:10809;https=127.0.0.1:10809" 格式
            if ($server -match "https=([^;]+)") {
                $server = $Matches[1]
            } elseif ($server -match "http=([^;]+)") {
                $server = $Matches[1]
            }
            if ($server -notmatch "^https?://") {
                $server = "http://$server"
            }
            return $server
        }
    } catch {}

    # 2. 自动探测 v2rayN 常见本地端口（v2rayN 默认 HTTP 10809 / 混合 10808）
    $candidates = @(10809, 10808, 10810, 7890, 7897)
    foreach ($port in $candidates) {
        try {
            $client = New-Object System.Net.Sockets.TcpClient
            $iar = $client.BeginConnect("127.0.0.1", $port, $null, $null)
            if ($iar.AsyncWaitHandle.WaitOne(250, $false) -and $client.Connected) {
                $client.Close()
                return "http://127.0.0.1:$port"
            }
            $client.Close()
        } catch {}
    }

    return $null
}

# 模式一：清除 Git 的 GitHub 代理配置
if ($Reset) {
    $gitCmd = Get-Command git -ErrorAction SilentlyContinue
    if ($gitCmd) {
        git config --global --unset-all http.https://github.com.proxy 2>$null
        git config --global --unset-all https.https://github.com.proxy 2>$null
        Write-Host "[完成] 已清除 Git 针对 github.com 的代理配置。" -ForegroundColor Green
    } else {
        Write-Host "[提示] 当前系统未检测到 git 命令，无需清除。" -ForegroundColor Yellow
    }
    exit 0
}

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "  v2ray / v2rayN GitHub 加速配置与连通性测速工具" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan

$detectedProxy = Resolve-LocalProxy -UserProxy $Proxy
if (-not $detectedProxy) {
    Write-Host "[错误] 未检测到本地运行中的 v2ray 代理端口。" -ForegroundColor Red
    Write-Host "请先启动 v2rayN 并确认左下角本地监听端口，然后手动指定运行：" -ForegroundColor Yellow
    Write-Host '  .\setup-v2ray-github.ps1 -Proxy "http://127.0.0.1:10809"' -ForegroundColor White
    exit 1
}

Write-Host "[1/3] 检测到本地代理地址：$detectedProxy" -ForegroundColor Green

# 2. 为 Git 精准配置 GitHub 代理（不影响 Gitee / 内网仓库）
$gitCmd = Get-Command git -ErrorAction SilentlyContinue
if ($gitCmd) {
    git config --global http.https://github.com.proxy $detectedProxy
    git config --global https.https://github.com.proxy $detectedProxy
    Write-Host "[2/3] 已为 Git 配置仅针对 github.com 的代理（不影响国内仓库）。" -ForegroundColor Green
} else {
    Write-Host "[2/3] 未检测到 git 命令，已跳过 Git 配置（若仅浏览器访问 GitHub 可忽略）。" -ForegroundColor Yellow
}

# 3. 实测经该代理访问 GitHub 与 Cloudflare 的延迟和速率
Write-Host "[3/3] 正在通过 $detectedProxy 实测节点到 GitHub 与 Cloudflare 的连接质量..." -ForegroundColor Cyan

$curlCmd = Get-Command curl.exe -ErrorAction SilentlyContinue
if (-not $curlCmd) {
    Write-Host "[提示] 未找到 curl.exe，跳过自动测速。" -ForegroundColor Yellow
    exit 0
}

function Test-Endpoint {
    param([string]$Label, [string]$Url, [string]$ProxyUrl, [int]$MaxSeconds = 5)
    $raw = & curl.exe -sL -x $ProxyUrl --max-time $MaxSeconds -o NUL -w "%{http_code}|%{time_starttransfer}|%{speed_download}" $Url 2>$null
    $parts = ($raw -split "\|")
    if ($parts.Count -lt 3) {
        return [PSCustomObject]@{ Label = $Label; Code = "ERR"; TTFB = -1; SpeedKB = 0 }
    }
    $code = $parts[0]
    $ttfb = [math]::Round([double]$parts[1], 2)
    $speedKB = [math]::Round(([double]$parts[2]) / 1024, 1)
    return [PSCustomObject]@{ Label = $Label; Code = $code; TTFB = $ttfb; SpeedKB = $speedKB }
}

$rGithub = Test-Endpoint -Label "GitHub 主站 (github.com)" -Url "https://github.com" -ProxyUrl $detectedProxy -MaxSeconds 6
$rRaw    = Test-Endpoint -Label "GitHub Raw (raw.githubusercontent.com)" -Url "https://raw.githubusercontent.com/github/gitignore/main/Global/Windows.gitignore" -ProxyUrl $detectedProxy -MaxSeconds 6
$rCdn    = Test-Endpoint -Label "Cloudflare 测速 (5MB)" -Url "https://speed.cloudflare.com/__down?bytes=5000000" -ProxyUrl $detectedProxy -MaxSeconds 5

foreach ($r in @($rGithub, $rRaw, $rCdn)) {
    $color = if ($r.Code -eq "200" -and $r.TTFB -lt 1.5) { "Green" } elseif ($r.Code -eq "200") { "Yellow" } else { "Red" }
    Write-Host ("  - {0,-38} 状态={1,-4} 首包={2}s  速度={3} KB/s" -f $r.Label, $r.Code, $r.TTFB, $r.SpeedKB) -ForegroundColor $color
}

Write-Host ""
if ($rGithub.Code -ne "200" -or $rRaw.Code -ne "200") {
    Write-Host "[诊断] 经代理仍无法正常连接 GitHub，请检查：" -ForegroundColor Red
    Write-Host "  1) v2rayN 中当前节点是否存活（按 Ctrl+R 测真连接延迟）；"
    Write-Host "  2) 路由设置中是否已导入 github-routing-rules.json 并将 GitHub 规则置顶。"
} elseif ($rCdn.SpeedKB -lt 200 -or $rGithub.TTFB -gt 2.0) {
    Write-Host "[诊断] 代理通路正常，但当前节点延迟高或限速明显（Cloudflare 仅 $($rCdn.SpeedKB) KB/s）。" -ForegroundColor Yellow
    Write-Host "  建议在 v2rayN 里按真连接速度换一个低延迟、大带宽节点（如香港/新加坡/日本专线）。" -ForegroundColor Yellow
} else {
    Write-Host "[诊断] 节点连接正常！请确保 v2rayN 已导入 github-routing-rules.json 并开启系统代理或 TUN 模式。" -ForegroundColor Green
}
