# 代理配置工作区（Proxy Configs）

用于长期保存和维护各平台的代理规则、覆写脚本与模块文件（不含任何机场订阅链接或私人节点信息）。

## 订阅直链速查（置顶）

### ProjectClash（覆写脚本 — 含 5 个独立策略组）
- https://raw.githubusercontent.com/yuyifei-beep/proxy-configs/main/mobile/project-clash/override-script.js

### Shadowrocket（小火箭 — 叠加模块，建议按此顺序排列）
- Apple TV 全流量代理：
  https://raw.githubusercontent.com/yuyifei-beep/proxy-configs/main/mobile/modules/apple-tv.module
- Apple / iCloud 常规服务直连：
  https://raw.githubusercontent.com/yuyifei-beep/proxy-configs/main/mobile/modules/apple-icloud-direct.module
- YouTube 4K 优化：
  https://raw.githubusercontent.com/yuyifei-beep/proxy-configs/main/mobile/modules/youtube.module
- Google / Gemini / Antigravity 优化：
  https://raw.githubusercontent.com/yuyifei-beep/proxy-configs/main/mobile/modules/google-gemini-antigravity.module
- GitHub 代理分流：
  https://raw.githubusercontent.com/yuyifei-beep/proxy-configs/main/mobile/modules/github.module

### 电脑端 Clash Verge Rev（全局扩展脚本 — 含 6 个独立策略组）
- https://raw.githubusercontent.com/yuyifei-beep/proxy-configs/main/desktop/clash-verge-rev/global-extend-script.js

### v2rayN / v2rayNG（GitHub 加速路由规则 + Windows 一键配置测速脚本）
- 路由规则 JSON（v2rayN / v2rayNG 通用，从剪贴板导入）：
  https://raw.githubusercontent.com/yuyifei-beep/proxy-configs/main/v2ray/github-routing-rules.json
- Windows GitHub 代理配置与测速脚本（PowerShell）：
  https://raw.githubusercontent.com/yuyifei-beep/proxy-configs/main/v2ray/setup-v2ray-github.ps1

> **免代理备用直链**：如未开代理时无法访问 `raw.githubusercontent.com`，可将链接前缀替换为 `https://cdn.jsdelivr.net/gh/yuyifei-beep/proxy-configs@main/`（注意 CDN 可能有短暂缓存延迟）。

---

## 目录结构

```text
proxy-configs/
├── README.md
├── .gitignore
├── desktop/                                      # 电脑端（Windows / macOS）
│   └── clash-verge-rev/
│       └── global-extend-script.js               # Clash Verge Rev 模块化全局扩展脚本
├── mobile/                                       # 手机端（iOS / iPadOS / tvOS）
│   ├── project-clash/
│   │   └── override-script.js                    # ProjectClash 覆写脚本（独立策略组）
│   └── modules/                                  # Shadowrocket 叠加模块（兼容 ProjectClash）
│       ├── apple-tv.module                       # Apple TV / Apple TV+ 全流量代理
│       ├── youtube.module                        # YouTube 4K 连接优化（屏蔽 QUIC）
│       ├── google-gemini-antigravity.module      # Google / Gemini / Antigravity 优化
│       ├── github.module                         # GitHub 主站与下载 CDN 代理
│       └── apple-icloud-direct.module            # Apple / iCloud 常规服务直连
└── v2ray/                                        # v2rayN / v2rayNG 专用（GitHub 加速）
    ├── github-routing-rules.json                 # v2rayN / v2rayNG 路由规则 JSON
    └── setup-v2ray-github.ps1                    # Windows Git 代理一键配置与节点测速脚本
```

## 各客户端导入说明

### 1. 电脑端 — Clash Verge Rev
- 文件：`desktop/clash-verge-rev/global-extend-script.js`
- 位置：**订阅 (Profiles)** -> **全局扩展脚本 (Global Extend Script)** -> 粘贴保存。
- 包含 6 个独立策略组：`🤖 Google & AI`、`▶️ YouTube`、`🐙 GitHub`、`📺 Apple TV`（以上 4 个默认走主代理），以及 `🍎 Apple / iCloud`、`🎮 Steam 下载`（以上 2 个默认 `DIRECT`，也可随时在面板切任意代理节点）。
- 后续扩展：直接往顶部 `CUSTOM_GROUPS` 和 `RULE_MODULES` 追加即可，无需改动底部合并引擎。

### 2. 手机端 — ProjectClash (`Clash`)
- 推荐文件：`mobile/project-clash/override-script.js`
- 位置：**配置 (Profiles)** -> 选中订阅 -> **覆写 (Override)** -> **覆写脚本 (Override Scripts)** -> 新增脚本并勾选启用。
- 自动创建 5 个独立策略组：`📺 Apple TV`、`▶️ YouTube`、`🤖 Google & AI`、`🐙 GitHub`（默认走主代理），以及 `🍎 Apple / iCloud`（默认 `DIRECT`，可随时在面板切代理）。
- 注意：使用覆写脚本后，请关闭「模块 (Modules)」里同功能的 `.module`，避免规则重复。

### 3. 手机端 — Shadowrocket（小火箭，模块叠加模式）
- 保留你原有的全局 `.conf` 主配置，在 **配置 -> 模块** 中按需导入并勾选 `mobile/modules/` 下的 `.module` 文件即可。
- 排序注意：`youtube.module` 排在 `google-gemini-antigravity.module` 前面，`apple-tv.module` 排在 `apple-icloud-direct.module` 前面。

### 4. v2rayN / v2rayNG — GitHub 加速
- **导入路由规则**（`v2ray/github-routing-rules.json`）：
  - **v2rayN（Windows/macOS/Linux）**：`设置 -> 路由设置 -> 添加规则集 -> 规则列表 -> 从剪贴板导入规则`，保存后选中该规则集启用（域名策略建议选 `IPIfNonMatch`，并开启流量探测 Sniffing）。
  - **v2rayNG（Android）**：`设置 -> 路由设置 -> 自定义规则 -> 从剪贴板导入`，保存并启用。
- **Windows 终端 Git 加速与测速**（`v2ray/setup-v2ray-github.ps1`）：
  - 在 PowerShell 中运行 `.\setup-v2ray-github.ps1` 自动识别本地 v2ray 端口、为 `github.com` 单独配置 Git 代理，并实测节点速度（如需撤销，运行 `.\setup-v2ray-github.ps1 -Reset`）。

## 安全约定
- 请勿将包含个人节点密码、机场订阅 URL 的原始订阅文件放入本目录（已在 `.gitignore` 中默认忽略 `secrets/` 和 `*sub*.yaml`）。
