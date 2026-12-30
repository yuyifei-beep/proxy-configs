// =========================================================================
// ProjectClash (iOS / macOS / tvOS) 专属覆写脚本（模块化版）
// 作用：自动创建 📺 Apple TV、▶️ YouTube、🤖 Google & AI、🐙 GitHub、🍎 Apple / iCloud 五个独立策略组
// 用法：在 ProjectClash「配置 -> 覆写 -> 覆写脚本 (Override Scripts)」中新建粘贴并勾选启用
// =========================================================================

// 【1. 自定义策略组】
// defaultDirect: false -> 默认走主代理组（也可在面板中任选节点或切换 DIRECT）
// defaultDirect: true  -> 默认走 DIRECT 直连（也可在面板中随时切到任意代理节点）
const CUSTOM_GROUPS = [
  { name: "📺 Apple TV", defaultDirect: false },
  { name: "▶️ YouTube", defaultDirect: false },
  { name: "🤖 Google & AI", defaultDirect: false },
  { name: "🐙 GitHub", defaultDirect: false },
  { name: "🍎 Apple / iCloud", defaultDirect: true },
];

// 【2. 规则模块区】按顺序置顶生效，以后想加规则直接往 myCustomRules 或新建模块块即可
const RULE_MODULES = {
  // --- 模块 1：Apple TV / Apple TV+（置于 Apple 直连之前，确保全流量走独立策略组） ---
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
    "DOMAIN-SUFFIX,mzstatic.com,📺 Apple TV",
  ],

  // --- 模块 2：YouTube（含 YouTube Music / 4K 视频流 CDN + 屏蔽 QUIC） ---
  youtube: [
    // 屏蔽 YouTube QUIC (UDP 443)，避免 4K 视频在代理下 UDP 限速/卡顿
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,googlevideo.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,youtube.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,ytimg.com)),REJECT",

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

  // --- 模块 3：Google / Google Drive / Gemini / Antigravity 连接优化（屏蔽 QUIC + 统一出口） ---
  googleAndAI: [
    // 屏蔽 Google 系 QUIC (UDP 443)，强制走稳定 TCP/HTTP2/gRPC
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,google.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,googleapis.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,googleusercontent.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,gstatic.com)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,google)),REJECT",
    "AND,((NETWORK,UDP),(DST-PORT,443),(DOMAIN-SUFFIX,goog)),REJECT",

    // Antigravity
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

    // Google Drive / Google Docs 云端硬盘与文档协作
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

    // Google 认证、API 与基础设施统一出口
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

  // --- 模块 4：GitHub 与下载 CDN（独立选高速节点，避免默认直连或慢节点） ---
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

  // --- 模块 5：Apple / iCloud 常规服务（策略组默认 DIRECT，不影响上面的 Apple TV+，也可随时切代理） ---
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

  // --- 模块 6：隐私与统计上报拦截（阻断 Google Firebase Analytics / Crashlytics 等纯遥测域名，不影响正常功能） ---
  analyticsReject: [
    "DOMAIN-SUFFIX,app-analytics-services.com,REJECT",
    "DOMAIN-SUFFIX,app-analytics-services-att.com,REJECT",
    "DOMAIN-SUFFIX,app-measurement.com,REJECT",
    "DOMAIN-SUFFIX,crashlytics.com,REJECT",
  ],

  // --- 模块 7：以后新增自定义规则直接往这里加 ---
  myCustomRules: [
    // 个人域名永久直连（匹配主域及全部子域名）
    "DOMAIN-SUFFIX,yuyifei.cn,DIRECT",
  ],
};

// =========================================================================
// ↓↓↓ 核心合并引擎，以后增加规则无需修改 ↓↓↓
// =========================================================================
function main(config, profileName) {
  const groups = Array.isArray(config["proxy-groups"]) ? config["proxy-groups"] : [];
  config["proxy-groups"] = groups;

  const defaultGroup = groups.find((g) => g.type === "select");

  // 自动创建所有自定义策略组（包含订阅中的全部节点 + DIRECT，不做地区过滤）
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
