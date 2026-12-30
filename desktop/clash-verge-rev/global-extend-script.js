// =========================================================================
// Clash Verge Rev 全局扩展脚本（模块化易扩展版）
// 用法：粘贴到「订阅 -> 全局扩展脚本 (Global Extend Script)」保存即可
// 以后增加规则：只需往下方【CUSTOM_GROUPS】和【RULE_MODULES】里追加，无需修改底部引擎！
// =========================================================================

// 【1. 自定义策略组】
// defaultDirect: false -> 默认走主代理组（也可在面板中任选节点或切换 DIRECT）
// defaultDirect: true  -> 默认走 DIRECT 直连（也可在面板中随时切到任意代理节点）
const CUSTOM_GROUPS = [
  { name: "🤖 Google & AI", defaultDirect: false },
  { name: "▶️ YouTube", defaultDirect: false },
  { name: "🐙 GitHub", defaultDirect: false },
  { name: "📺 Apple TV", defaultDirect: false },
  { name: "🍎 Apple / iCloud", defaultDirect: true },
  { name: "🎮 Steam 下载", defaultDirect: true },
  { name: "🪟 微软商店下载", defaultDirect: true },
  { name: "🔧 华硕更新", defaultDirect: true },
];

// 【2. 规则模块区】按顺序置顶生效，以后直接新增模块或往 myCustomRules 里加行即可
const RULE_MODULES = {
  // --- 模块 1：YouTube（含 YouTube Music / 4K 视频流 CDN，放在 Google 通用后缀前面确保精准分流） ---
  youtube: [
    // 屏蔽 YouTube QUIC (UDP 443)，避免 4K 视频在代理下 UDP 限速/卡顿
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,googlevideo.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,youtube.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,ytimg.com)),REJECT",

    // YouTube 核心域名、API、视频流与静态资源
    "DOMAIN-SUFFIX,youtube.com,▶️ YouTube",
    "DOMAIN-SUFFIX,youtu.be,▶️ YouTube",
    "DOMAIN-SUFFIX,googlevideo.com,▶️ YouTube",
    "DOMAIN-SUFFIX,ytimg.com,▶️ YouTube",
    "DOMAIN-SUFFIX,yt.be,▶️ YouTube",
    "DOMAIN-SUFFIX,youtube-nocookie.com,▶️ YouTube",
    "DOMAIN-SUFFIX,youtubeeducation.com,▶️ YouTube",
    "DOMAIN-SUFFIX,youtubekids.com,▶️ YouTube",
    "DOMAIN-SUFFIX,youtubego.com,▶️ YouTube",
    "DOMAIN-SUFFIX,withyoutube.com,▶️ YouTube",
    "DOMAIN-SUFFIX,youtubei.googleapis.com,▶️ YouTube",
    "DOMAIN-SUFFIX,youtube.googleapis.com,▶️ YouTube",
    "DOMAIN-SUFFIX,yt3.ggpht.com,▶️ YouTube",
    "DOMAIN-SUFFIX,yt4.ggpht.com,▶️ YouTube",
  ],

  // --- 模块 2：Google / Google Drive / Gemini / Antigravity 连接优化 ---
  googleAndAI: [
    // 屏蔽 Google 系 QUIC (UDP 443)，强制走稳定 TCP/HTTP2/gRPC
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,google.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,googleapis.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,googleusercontent.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,gstatic.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,google)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,goog)),REJECT",

    // Antigravity 核心与后端 API
    "DOMAIN-SUFFIX,antigravity.google,🤖 Google & AI",
    "DOMAIN-SUFFIX,antigravity-unleash.goog,🤖 Google & AI",
    "DOMAIN-SUFFIX,cloudcode-pa.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,daily-cloudcode-pa.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,daily-cloudcode-pa.sandbox.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,aicode.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,cloudaicompanion.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,aiplatform.googleapis.com,🤖 Google & AI",

    // Gemini / NotebookLM / Colab / Google AI Studio / DeepMind
    "DOMAIN-SUFFIX,gemini.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,bard.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,aistudio.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,makersuite.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,generativelanguage.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,proactivebackend-pa.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,robinfrontend-pa.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,alkalimakersuite-pa.clients6.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,webchannel-alkalimakersuite-pa.clients6.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,geller-pa.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,aisandbox-pa.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,ai.google.dev,🤖 Google & AI",
    "DOMAIN-SUFFIX,deepmind.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,deepmind.google,🤖 Google & AI",
    "DOMAIN-SUFFIX,notebooklm.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,notebooklm.google,🤖 Google & AI",
    "DOMAIN-SUFFIX,notebook.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,notebook.google,🤖 Google & AI",
    "DOMAIN-SUFFIX,notebooklm.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,notebooklm-pa.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,tailwind-pa.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,labstailwind-pa.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,labstailwind.pa.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,colab.research.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,colab.google,🤖 Google & AI",
    "DOMAIN-SUFFIX,colaboratory.usercontent.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,labs.google,🤖 Google & AI",
    "DOMAIN-SUFFIX,jules.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,opal.withgoogle.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,stitch.withgoogle.com,🤖 Google & AI",

    // Google Drive / Google Docs 云端硬盘、协作文档与桌面同步客户端
    "PROCESS-NAME,GoogleDriveFS.exe,🤖 Google & AI",
    "PROCESS-NAME,googledrivesync.exe,🤖 Google & AI",
    "PROCESS-NAME,Google Drive,🤖 Google & AI",
    "PROCESS-NAME,BackupandSync,🤖 Google & AI",
    "DOMAIN-SUFFIX,drive.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,drive.usercontent.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,docs.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,sheets.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,slides.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,forms.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,script.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,script.googleusercontent.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,drive-thirdparty.googleusercontent.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,drivefrontend-pa.googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,clients6.google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,googledrive.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,googledocs.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,googleapps.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,gsuite.com,🤖 Google & AI",

    // Google 认证、API 与基础设施统一出口（不含 YouTube）
    "DOMAIN-SUFFIX,google.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,googleapis.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,gstatic.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,googleusercontent.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,google,🤖 Google & AI",
    "DOMAIN-SUFFIX,goog,🤖 Google & AI",
    "DOMAIN-SUFFIX,google.dev,🤖 Google & AI",
    "DOMAIN-SUFFIX,withgoogle.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,gvt1.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,gvt2.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,gvt3.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,ggpht.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,goo.gl,🤖 Google & AI",
    "DOMAIN-SUFFIX,g.co,🤖 Google & AI",
    "DOMAIN-SUFFIX,1e100.net,🤖 Google & AI",
    "DOMAIN-SUFFIX,firebaseio.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,appspot.com,🤖 Google & AI",
    "DOMAIN-SUFFIX,google.com.hk,🤖 Google & AI",
    "DOMAIN-SUFFIX,google.co.jp,🤖 Google & AI",
    "DOMAIN-SUFFIX,google.co.uk,🤖 Google & AI",
    "DOMAIN-SUFFIX,googleapis.cn,🤖 Google & AI",
    "DOMAIN-SUFFIX,gstatic.cn,🤖 Google & AI",
  ],

  // --- 模块 3：GitHub 与下载 CDN（独立选高速节点，避免默认直连或慢节点导致下载只有几十 KB/s） ---
  github: [
    "DOMAIN-SUFFIX,github.com,🐙 GitHub",
    "DOMAIN-SUFFIX,githubusercontent.com,🐙 GitHub",
    "DOMAIN-SUFFIX,githubassets.com,🐙 GitHub",
    "DOMAIN-SUFFIX,github.io,🐙 GitHub",
    "DOMAIN-SUFFIX,github.dev,🐙 GitHub",
    "DOMAIN-SUFFIX,githubapp.com,🐙 GitHub",
    "DOMAIN-SUFFIX,ghcr.io,🐙 GitHub",
    "DOMAIN-SUFFIX,git.io,🐙 GitHub",
    "DOMAIN-SUFFIX,githubstatus.com,🐙 GitHub",
    "DOMAIN-SUFFIX,githubcopilot.com,🐙 GitHub",
    "DOMAIN-SUFFIX,githubnext.com,🐙 GitHub",
  ],

  // --- 模块 4：Apple TV / Apple TV+（置于 Apple / iCloud 策略之前，确保走独立代理组） ---
  appleTV: [
    "DOMAIN-SUFFIX,tv.apple.com,📺 Apple TV",
    "DOMAIN-SUFFIX,apple-tv-plus-press.apple.com,📺 Apple TV",
    "DOMAIN-SUFFIX,tv.applemusic.com,📺 Apple TV",
    "DOMAIN-SUFFIX,amp-api.videos.apple.com,📺 Apple TV",
    "DOMAIN-SUFFIX,uts-api.itunes.apple.com,📺 Apple TV",
    "DOMAIN-SUFFIX,play-edge.itunes.apple.com,📺 Apple TV",
    "DOMAIN-SUFFIX,play.itunes.apple.com,📺 Apple TV",
    "DOMAIN-SUFFIX,np-edge.itunes.apple.com,📺 Apple TV",
    "DOMAIN-SUFFIX,hls.itunes.apple.com,📺 Apple TV",
    "DOMAIN-SUFFIX,hls-amt.itunes.apple.com,📺 Apple TV",
    "DOMAIN-SUFFIX,hls-svod.itunes.apple.com,📺 Apple TV",
    "DOMAIN-SUFFIX,mvod.itunes.apple.com,📺 Apple TV",
    "DOMAIN-SUFFIX,v.aaplimg.com,📺 Apple TV",
    // 海报/封面静态资源默认随 Apple TV 走代理，如希望改为直连可移到下方 appleDirect
    "DOMAIN-SUFFIX,mzstatic.com,📺 Apple TV",
  ],

  // --- 模块 5：Apple / iCloud 账号与钥匙串（策略组默认 DIRECT，可随时在面板切代理） ---
  appleDirect: [
    "DOMAIN-SUFFIX,icloud.com,🍎 Apple / iCloud",
    "DOMAIN-SUFFIX,icloud.com.cn,🍎 Apple / iCloud",
    "DOMAIN-SUFFIX,icloud-content.com,🍎 Apple / iCloud",
    "DOMAIN-SUFFIX,apple-cloudkit.com,🍎 Apple / iCloud",
    "DOMAIN-SUFFIX,apple.com,🍎 Apple / iCloud",
    "DOMAIN-SUFFIX,apple.com.cn,🍎 Apple / iCloud",
    "DOMAIN-SUFFIX,me.com,🍎 Apple / iCloud",
    "DOMAIN-SUFFIX,aaplimg.com,🍎 Apple / iCloud",
    "DOMAIN-SUFFIX,cdn-apple.com,🍎 Apple / iCloud",
    "IP-CIDR,17.0.0.0/8,🍎 Apple / iCloud,no-resolve",
  ],

  // --- 模块 6：Steam 游戏 / Dota 2 下载（策略组默认 DIRECT，不影响商店与社区走代理） ---
  steamDownload: [
    "DOMAIN-SUFFIX,steamcontent.com,🎮 Steam 下载",
    "DOMAIN-SUFFIX,steamusercontent.com,🎮 Steam 下载",
    "DOMAIN-SUFFIX,steamcdn-a.akamaihd.net,🎮 Steam 下载",
    "DOMAIN-SUFFIX,steampipe.akamaized.net,🎮 Steam 下载",
    "DOMAIN-SUFFIX,cm.steampowered.com,🎮 Steam 下载",
    "DOMAIN-SUFFIX,steamgames.com,🎮 Steam 下载",
    "DOMAIN-SUFFIX,dl.steam.clngaa.com,🎮 Steam 下载",
    "DOMAIN-SUFFIX,st.dl.bscstorage.net,🎮 Steam 下载",
    "DOMAIN-SUFFIX,st.dl.eccdnx.com,🎮 Steam 下载",
    "DOMAIN-SUFFIX,st.dl.pinyuncloud.com,🎮 Steam 下载",
    "DOMAIN-SUFFIX,xz.pphimalayanrt.com,🎮 Steam 下载",
  ],

  // --- 模块 7：Microsoft Store / Windows 更新下载（策略组默认 DIRECT 不消耗流量；遇 503 限流或慢速可在面板一键切代理） ---
  microsoftStoreDownload: [
    // 微软商店与传递优化 (Delivery Optimization)，含 *.tlu.dl / *.dl / fe3cr 等全部子域
    "DOMAIN-SUFFIX,delivery.mp.microsoft.com,🪟 微软商店下载",
    "DOMAIN-SUFFIX,do.dsp.mp.microsoft.com,🪟 微软商店下载",
    "DOMAIN-SUFFIX,storeedgefd.dsx.mp.microsoft.com,🪟 微软商店下载",
    "DOMAIN-SUFFIX,displaycatalog.mp.microsoft.com,🪟 微软商店下载",
    "DOMAIN-SUFFIX,licensing.mp.microsoft.com,🪟 微软商店下载",
    "DOMAIN-SUFFIX,purchase.mp.microsoft.com,🪟 微软商店下载",
    "DOMAIN-SUFFIX,store-images.s-microsoft.com,🪟 微软商店下载",
    "DOMAIN-SUFFIX,emdl.ws.microsoft.com,🪟 微软商店下载",
    "DOMAIN-SUFFIX,update.microsoft.com,🪟 微软商店下载",
    "DOMAIN-SUFFIX,windowsupdate.com,🪟 微软商店下载",
  ],

  // --- 模块 8：华硕更新 / Armoury Crate 奥创中心（策略组默认 DIRECT；遇海外接口抽风可在面板一键切代理） ---
  asusUpdate: [
    "DOMAIN-SUFFIX,asus.com.cn,🔧 华硕更新",
    "DOMAIN-SUFFIX,asus.com,🔧 华硕更新",
    "DOMAIN-SUFFIX,rogsvc.com,🔧 华硕更新",
  ],

  // --- 模块 9：隐私与统计上报拦截（阻断 Google Firebase Analytics / Crashlytics 等纯遥测域名，不影响正常功能） ---
  analyticsReject: [
    "DOMAIN-SUFFIX,app-analytics-services.com,REJECT",
    "DOMAIN-SUFFIX,app-analytics-services-att.com,REJECT",
    "DOMAIN-SUFFIX,app-measurement.com,REJECT",
    "DOMAIN-SUFFIX,crashlytics.com,REJECT",
  ],

  // --- 模块 10：日常新增规则区（以后想加新规则，直接往这里加行即可） ---
  myCustomRules: [
    // 示例（取消注释即可生效）：
    // "DOMAIN-SUFFIX,example.com,DIRECT",
    // "DOMAIN-SUFFIX,openai.com,🤖 Google & AI",
  ],
};

// =========================================================================
// ↓↓↓ 以下为核心合并引擎，以后增加规则无需修改 ↓↓↓
// =========================================================================
function main(config, profileName) {
  const groups = Array.isArray(config["proxy-groups"]) ? config["proxy-groups"] : [];
  config["proxy-groups"] = groups;

  const defaultGroup = groups.find((g) => g.type === "select");

  // 按 CUSTOM_GROUPS 顺序自动创建策略组（不做地区避开或节点过滤，包含全部节点）
  for (const item of [...CUSTOM_GROUPS].reverse()) {
    if (!groups.some((g) => g.name === item.name)) {
      const group = {
        name: item.name,
        type: "select",
        "include-all": true,
      };
      if (item.defaultDirect) {
        group.proxies = defaultGroup && defaultGroup.name
          ? ["DIRECT", defaultGroup.name]
          : ["DIRECT"];
      } else if (defaultGroup && defaultGroup.name) {
        group.proxies = [defaultGroup.name, "DIRECT"];
      }
      groups.unshift(group);
    }
  }

  // 合并所有模块的规则并置顶去重
  const allPrependRules = Object.keys(RULE_MODULES).reduce(
    (acc, key) => acc.concat(RULE_MODULES[key]),
    []
  );
  const existingRules = Array.isArray(config.rules) ? config.rules : [];
  const ruleSet = new Set(allPrependRules);
  config.rules = [
    ...allPrependRules,
    ...existingRules.filter((r) => !ruleSet.has(r)),
  ];

  return config;
}
