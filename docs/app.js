/* ==========================================================================
   WujiTerm Promotional Webpage — Interactive Logic & Bilingual i18n
   ========================================================================== */

(function () {
  "use strict";

  const RELEASE_FALLBACK = {
    version: "0.6.26",
    pub_date: "2026-12-07",
    platforms: {
      "macos-universal": {
        url: "https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-0.6.26-macos-universal.dmg",
        sha256: "259349cc52946027b936a10cbd82897bdf11b88ea9a72233aea13b4520201e2d"
      },
      "linux-x86_64": {
        url: "https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-linux-x86_64.tar.gz",
        sha256: "d3e7a18eff40961f06bda994a5f5c953b146910cf5b6b8f187d31cb043356544"
      },
      "linux-aarch64": {
        url: "https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-linux-aarch64.tar.gz",
        sha256: "ee96f24c242673ae953316e08bfe2832b5568bfc9e55ba59bd22be23edfee43b"
      },
      "windows-x86_64": {
        url: "https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-windows-x86_64.zip",
        sha256: "5864cd39b352b49cc521adb6c29d17475f5ee51c617d4025f715dfbabd8534d7"
      }
    }
  };

  let currentRelease = RELEASE_FALLBACK;
  let currentLang = "zh";
  let currentShot = 0;
  let currentCliTab = "import";
  let currentCmpFilter = "all";

  const I18N = {
    zh: {
      "brand.name": "WujiTerm 无极终端",
      "nav.workbench": "交互预览",
      "nav.features": "核心能力",
      "nav.tour": "界面一览",
      "nav.compare": "横向对比",
      "nav.cli": "CLI 与迁移",
      "nav.download": "下载安装",
      "nav.get": "立即下载",
      "hero.release": "v0.6.26 已发布 · 容器/K8s 工作台 · AI Token 网关 · 内置 MCP Server",
      "hero.title": "把研发与运维现场，收进一个原生 GPU 终端工作台",
      "hero.subtitle": "基于 Rust + libghostty-vt + wgpu 纯原生构建，告别 Electron 内存臃肿与多工具反复切换。在同一套极速界面内打通 SSH 堡垒机、K8s & Docker 容器管理、AI Token API 网关、MCP 服务端、离线本地大模型、6 引擎 SQL/Redis 工作台、RDP/VNC/WebRTC 远程桌面与原生 iOS/Android 客户端。",
      "hero.ctaPrimary": "下载 macOS Universal (v0.6.26)",
      "hero.ctaGithub": "GitHub 仓库",
      "hero.footnote": "免费开源（MIT）· macOS Universal / Linux x86_64 & ARM64 / Windows x86_64 · 配套原生 iOS & Android 移动核心",
      "action.copy": "复制",
      "action.copied": "已复制到剪贴板",
      "action.close": "关闭 (Esc)",
      "console.tabTerminal": "终端与 AI 排障",
      "console.tabContainers": "K8s & Docker",
      "console.tabGateway": "AI Token 网关",
      "console.tabMcp": "MCP Server",
      "console.tabData": "SQL / Redis",
      "console.tabRemote": "远程与移动端",
      "console.termPath": "via bastion-hz → auto:order-svc (Running)",
      "console.hintBtn": "开启 Hint Mode (⇧⌘Y)",
      "console.hintBtnOn": "关闭 Hint Mode (⇧⌘Y)",
      "console.filterBtn": "过滤 traceId=8f2a9c1e",
      "console.filterBtnClear": "显示全部日志",
      "console.liveFilterLabel": "实时过滤 (⌘L):",
      "console.aiTitle": "AI 运维副驾驶",
      "console.aiRootTitle": "根因诊断（已自动脱敏）",
      "console.aiRootBody": "检测到 OrderCheckoutService.java:142 抛出空指针，环境变量 PAYMENT_API_TOKEN 缺失。可点击路径直接跳转本地 IDE。",
      "console.guardTitle": "生产高危护栏已触发 (CRITICAL)",
      "console.guardBody": "拦截 `kubectl delete pod --all`，桌面端与移动端共享同一套 Rust 规则引擎，需二次确认方可放行。",
      "console.k8sActions": "快捷操作",
      "console.k8sNote": "支持本机与经由 SSH 跳板机穿透的远端 Docker / Podman / nerdctl 及多 Context kubeconfig 集群；在容器/Pod Exec 终端内可直接打开文件浏览器上传、下载与在线编辑容器内文件。",
      "console.gwSub": "纯 Rust 零依赖多协议本地 LLM API 网关",
      "console.gwM1": "内置厂商预设",
      "console.gwM2": "Key Pool 高可用",
      "console.gwM3": "客户端密钥管控",
      "console.gwM4": "实时成本分析",
      "console.mcpSub": "让 Claude Code / Codex / Cursor / Gemini CLI 安全操作你的已存主机",
      "console.mcpToolsTitle": "暴露给外部 AI Agent 的 7 项受控工具",
      "console.dataGuardTitle": "面向排障场景的一体化数据工作台",
      "console.dataB1": "全新原生 SQLite 支持：直接打开本地 .db/.sqlite 文件浏览表结构与执行 SQL",
      "console.dataB2": "Redis 按 : 自动聚合命名空间树，查看 TTL、编辑键值并拦截 FLUSHALL",
      "console.dataB3": "内置活跃会话与表空间诊断，结果集 JSON 单元格自动展开美化，一键导出 CSV/JSON",
      "console.remDeskTitle": "标签页原生内嵌 Windows RDP / VNC / WujiRemote",
      "console.remDesk1": "纯 Rust ironrdp 支持 CredSSP/NLA、剪贴板/拖拽传文件与 \\\\tsclient\\WujiShare 共享盘",
      "console.remDesk2": "跨平台 VNC & NTLM 加密 WinRM 交互式终端，全协议支持 SSH 堡垒机隧道穿透",
      "console.remDesk3": "WujiRemote 9 位设备码 + 6 位密码，macOS ScreenCaptureKit / Win / Linux 超低延迟远控",
      "console.remMobTitle": "全新原生 iOS / Android 客户端（共享 Rust 核心）",
      "console.remMob1": "由 wuji-mobile-core + wuji-ssh + Mozilla UniFFI 驱动，原生 SwiftTerm 与 Termux 硬件渲染",
      "console.remMob2": "完整内置跳板机 SSH、SFTP 文件浏览器、TOFU 主机密钥校验、E2EE 云同步与高危护栏",
      "console.remMob3": "支持扫码秒连桌面终端（128 KB 历史回放），4G/5G 外网应急排障随时接管",
      "spec.s1": "Rust + libghostty-vt + wgpu 原生 GPU 渲染",
      "spec.s2": "一站替代 8–10 款割裂的终端、数据库与容器工具",
      "spec.s3": "内置 Candle 本地推理引擎 · 默认 0 B 按需断点下载",
      "spec.s4": "macOS / Linux / Windows 桌面端 + 原生双端移动应用",
      "feat.title": "为现代 AI 时代研发与 SRE 重构的全能工作台",
      "feat.desc": "既保留底层终端的极致启动速度与低内存开销，又将容器集群、AI Token 调度、MCP 外部智能体桥接、多引擎数据管理与跨端远控做成真正协同的一体化体验。",
      "new.c1Title": "Kubernetes & Docker 容器工作台",
      "new.c1Desc": "本机与 SSH 远端双模纳管 Docker、Podman、nerdctl 与多 Context kubeconfig 集群，直接在终端生态内闭环排障。",
      "new.c1Li1": "全景管理 Pods / Deployments / Services / Nodes / Events / ConfigMaps 与实时 Top 指标",
      "new.c1Li2": "支持扩缩容、滚动重启、Describe/YAML 查看、Pod Logs 与端口转发",
      "new.c1Li3": "容器 / Pod Exec 会话内置实时文件浏览器，穿透终端直接上传与下载容器内文件",
      "new.c2Title": "内置 AI Token API 网关工作台",
      "new.c2Desc": "零外部依赖的纯 Rust 本地多协议 LLM 网关，统一纳管团队与个人的全部大模型 Key，给 Claude Code / Codex / Cursor 供流。",
      "new.c2Li1": "原生支持 OpenAI Chat、OpenAI Responses（原生透传或与 Chat 双向互转）与 Anthropic Messages",
      "new.c2Li2": "13+ 国内外主流厂商预设，多 Key 池粘性亲和、加权调度与 429/5xx 自动故障切换",
      "new.c2Li3": "独立签发 wg- 客户端密钥、模型别名授权、RPM 限流、周期配额与实时 CNY 账单统计",
      "new.c3Title": "内置 MCP Server & 原生移动客户端",
      "new.c3Desc": "把 WujiTerm 主机库变成外部 AI Agent 的受控基础设施网关，同时以共享 Rust 核心打造原生 iOS / Android 移动端。",
      "new.c3Li1": "MCP 支持 Stdio（wuji mcp）与本地 Streamable HTTP，一键复制 Claude Code / Cursor 配置",
      "new.c3Li2": "密码永不离开钥匙串，内置命令风险分级策略、生产主机隔离开关与实时调用审计日志",
      "new.c3Li3": "原生 SwiftUI (iOS) 与 Jetpack Compose (Android) 共享 wuji-ssh、SFTP、护栏与 E2EE 同步",
      "cap.r1Name": "原生 GPU 终端与新一代效率套件",
      "cap.r1Desc": "24-bit 真彩、Kitty 键盘协议与 CJK 双宽精准对齐，高吞吐日志零卡顿。支持 Hint Mode 全键盘抓取 URL/路径/Pod ID、面向 Claude Code/Codex 的 AI 提示词 FIFO 队列、OSC 9;4 任务进度条、代码一键跳转 8 款主流 IDE、防乱码自适应批量粘贴，以及侧边栏模块按需显隐与动态/静态标签标题模式。",
      "cap.r2Name": "主机库、多层堡垒机与动态 K8s 流水线",
      "cap.r2Desc": "统一纳管 SSH、跳板机、本地 Shell、Windows、VNC、WujiRemote、数据库、Redis、容器与备忘录。跳板机一键继承账号密码与前置登录步骤；动态规则 auto:服务名|兜底序号 自动识别交互菜单并优先进入 Running 状态容器；支持内置 RFC 6238 TOTP 动态口令与从 Xshell / MobaXterm / FinalShell / SecureCRT / WindTerm / Navicat 一键迁移。",
      "cap.r3Name": "SRE 排障、实时监控与备忘录工作台",
      "cap.r3Desc": "命令块状输出（Blocks）、实时日志高亮与不断流 TraceId 底部过滤抽屉；一键呼出可视化 htop 进程/资源监控（远端无 htop 时自动启动零依赖免安装内置彩色 htop）；右键 8 大高频格式解析（JSON/SQL/堆栈/Cron/JWT/时间戳等）与双栏报文 Diff；右键框选文本或离屏截图一键收入备忘录工作台（Memo Studio）。",
      "cap.r4Name": "离线本地大模型 & 云端 AI 副驾驶",
      "cap.r4Desc": "纯 Rust 内置 GGUF 本地推理引擎，免装 Ollama、安装包零额外体积，按需断点下载 7 大开源系列 23 款模型（Qwen2.5-Coder / Qwen3 / DeepSeek-R1 / Llama 3 / Gemma 3 / Phi-4 / SmolLM2），断网涉密环境数据绝不出本机。同时支持接入主流云端大模型与企业网关，并在发送前自动脱敏手机号、Token、密码与内网 IP。",
      "cap.r5Name": "6 引擎数据工作台、原生 SFTP 与端口转发",
      "cap.r5Desc": "同一标签栏原生连接 MySQL、PostgreSQL、SQL Server、ClickHouse、SQLite 与 Redis，带只读护栏、Redis 命名空间树、结果集 CSV/JSON 导出与 SSH 隧道穿透。纯 Rust 原生 SFTP v3 支持流式传输与双击远端文件安全临时编辑回传，并支持穿透多层堡垒机的容器直传（rz/sz）与可视化 -L/-R/-D 端口转发。",
      "cap.r6Name": "远程桌面、手机扫码远控与企业级安全",
      "cap.r6Desc": "原生内嵌 Windows RDP（含剪贴板/拖拽传文件与共享盘）、跨平台 VNC、NTLM 加密 WinRM，以及 WebRTC + H.264 WujiRemote 跨端超低延迟远程桌面。桌面、Web 扫码与原生移动端共享同一套高危命令防火墙；支持 Touch ID / 系统安全锁、OS 钥匙串 / 本地加密保险库、.cast 会话录像审计、四档静默自动更新与多后端端到端加密云同步。",
      "tour.title": "实机界面一览",
      "tour.desc": "点击大图可进入高清灯箱查看细节。桌面端原生适配暗夜黑曜石（Chameleon Obsidian）与日光纸白（Daylight Paper）双主题。",
      "tour.s0Tab": "主机资产库",
      "tour.s1Tab": "智能终端与 AI 排障",
      "tour.s2Tab": "SQL/Redis 与 SFTP",
      "tour.zoom": "放大高清预览",
      "cmp.title": "对标市面 16 款主流付费与免费终端",
      "cmp.desc": "既拥有 Ghostty / Alacritty / WezTerm 级别的原生 GPU 极速渲染，又在免费开源前提下补齐了企业级主机库、容器/K8s、数据工作台、远程桌面、AI Token 网关、MCP 与原生移动端。",
      "cmp.fAll": "全部 (17)",
      "cmp.fCommercial": "商业付费客户端",
      "cmp.fGpu": "原生 GPU 终端",
      "cmp.fOss": "开源跨平台",
      "cmp.thTool": "终端 / 运维工具",
      "cmp.thLicense": "授权与收费",
      "cmp.thPlatform": "平台支持",
      "cmp.thArch": "渲染架构",
      "cmp.thVault": "堡垒机 & 容器 / K8s",
      "cmp.thOps": "排障 / SFTP / 数据工作台",
      "cmp.thRemote": "RDP / VNC / WebRTC",
      "cmp.thAi": "AI 网关 · MCP · 离线 AI · 同步",
      "cli.title": "声明式 wuji CLI、一键迁移与私有化同步",
      "cli.desc": "除图形桌面端外，内置面向脚本与 AI Agent 的 wuji 命令行工具与 wuji-sync-server 私有化同步中继服务，支持 1 分钟从老终端平滑迁移全部资产。",
      "cli.tImport": "一键迁移老客户端",
      "cli.tMcp": "启动 MCP 服务端",
      "cli.tBastion": "堡垒机与 K8s 流水线",
      "cli.tOps": "查库、TOTP 与网络探测",
      "dl.title": "下载与安装 WujiTerm",
      "dl.desc": "当前正式版本 v0.6.26（MIT 开源免费）。全部安装包均附带 SHA-256 完整性校验，客户端内置四档静默自动更新。",
      "dl.allAssets": "查看 GitHub Release 与更新日志",
      "dl.macMeta": "Apple Silicon (M1–M4) & Intel · macOS 13.0+ · 含 wuji CLI 与同步服务端",
      "dl.btnDmg": "下载 DMG 安装包",
      "dl.btnCurl": "复制 curl 命令",
      "dl.winMeta": "绿色免安装版 · 无需管理员权限 · 原生 ConPTY 与一体式顶栏",
      "dl.btnWin": "下载桌面 ZIP",
      "dl.btnCli": "CLI 工具包 (6.6 MB)",
      "dl.lin64Meta": "桌面版 + wuji CLI + wuji-sync-server · 含 ./install.sh 桌面入口脚本",
      "dl.btnLin64": "下载 x86_64 tar.gz",
      "dl.btnCli64": "CLI 工具包 (7.9 MB)",
      "dl.linArmMeta": "适用于树莓派、国产 ARM 桌面与云端 ARM64 服务器",
      "dl.btnLinArm": "下载 ARM64 tar.gz",
      "dl.btnCliArm": "CLI 工具包 (7.4 MB)",
      "dl.noteTitle": "macOS 首次启动提示说明（Gatekeeper）",
      "dl.noteBody": "通过浏览器下载的 DMG 会附带系统隔离属性；如首次打开提示「已损坏」或「无法验证开发者」，将 WujiTerm.app 拖入 Applications 后运行以下一条命令即可正常开启，或使用上方 curl 命令下载免除隔离标记：",
      "footer.copy": "WujiTerm（无极终端）· MIT Open Source License",
      "chip.queue": "Agent 提示词队列",
      "chip.paste": "防乱码批量粘贴",
      "chip.keys": "30 项快捷键录制",
      "chip.jump": "跳板机继承",
      "chip.autopod": "auto:Pod 优选",
      "chip.totp": "内置 TOTP 2FA",
      "chip.import": "7 款客户端一键导入",
      "chip.probe": "Telnet / TCP 探测",
      "chip.trace": "不断流 TraceId 过滤",
      "chip.htop": "内置可视化 htop",
      "chip.fmt": "8 大格式解析 + Diff",
      "chip.memo": "Memo 备忘录工作台",
      "chip.triggers": "输出触发器",
      "chip.offline": "零依赖离线 LLM",
      "chip.models": "23 款本地模型热更新",
      "chip.diag": "报错自动诊断",
      "chip.sanitize": "发送前自动脱敏",
      "chip.redis": "Redis 命名空间树",
      "chip.sftp": "原生 SFTP v3",
      "chip.podfs": "容器文件直传",
      "chip.rdp": "原生 RDP / VNC / WinRM",
      "chip.webrtc": "WebRTC 远程桌面",
      "chip.guard": "PROD 高危防火墙",
      "chip.lock": "Touch ID 安全锁",
      "chip.sync": "多后端 E2EE 同步"
    },
    en: {
      "brand.name": "WujiTerm",
      "nav.workbench": "Interactive Tour",
      "nav.features": "Capabilities",
      "nav.tour": "Screenshots",
      "nav.compare": "Comparison",
      "nav.cli": "CLI & Import",
      "nav.download": "Download",
      "nav.get": "Download",
      "hero.release": "v0.6.26 Released · K8s/Docker Studio · AI Token Gateway · Built-in MCP Server",
      "hero.title": "Your entire engineering and ops workflow, unified in one native GPU terminal",
      "hero.subtitle": "Built in pure Rust with libghostty-vt and wgpu — zero WebView bloat. Unify multi-hop SSH bastions, Kubernetes & Docker container management, a local AI Token API Gateway, built-in MCP Server, offline local LLMs, 6-engine SQL/Redis Studio, RDP/VNC/WebRTC remote desktop, and native iOS/Android mobile apps.",
      "hero.ctaPrimary": "macOS Universal (v0.6.26)",
      "hero.ctaGithub": "GitHub",
      "hero.footnote": "Free & Open Source (MIT) · macOS Universal / Linux x86_64 & ARM64 / Windows x86_64 · Native iOS & Android Core",
      "action.copy": "Copy",
      "action.copied": "Copied to clipboard",
      "action.close": "Close (Esc)",
      "console.tabTerminal": "Terminal & AI",
      "console.tabContainers": "K8s & Docker",
      "console.tabGateway": "AI Gateway",
      "console.tabMcp": "MCP Server",
      "console.tabData": "SQL / Redis",
      "console.tabRemote": "Remote & Mobile",
      "console.termPath": "via bastion-hz → auto:order-svc (Running)",
      "console.hintBtn": "Enable Hint Mode (⇧⌘Y)",
      "console.hintBtnOn": "Disable Hint Mode (⇧⌘Y)",
      "console.filterBtn": "Filter traceId=8f2a9c1e",
      "console.filterBtnClear": "Show All Logs",
      "console.liveFilterLabel": "Live Filter (⌘L):",
      "console.aiTitle": "AI Ops Copilot",
      "console.aiRootTitle": "Root Cause Diagnosis (Auto-Sanitized)",
      "console.aiRootBody": "NullPointerException at OrderCheckoutService.java:142 caused by missing PAYMENT_API_TOKEN. Cmd+Click the path to jump directly in your local IDE.",
      "console.guardTitle": "Production Guardrail Triggered (CRITICAL)",
      "console.guardBody": "Intercepted `kubectl delete pod --all`. Desktop, mobile web, and native iOS/Android apps share the exact same Rust guardrail engine.",
      "console.k8sActions": "Quick Actions",
      "console.k8sNote": "Manage both local and SSH-tunneled Docker / Podman / nerdctl runtimes and multi-context kubeconfig clusters — including a live File Explorer inside Container/Pod exec sessions.",
      "console.gwSub": "Zero-dependency pure-Rust multi-protocol local LLM API relay",
      "console.gwM1": "Provider Presets",
      "console.gwM2": "Key Pool Resilience",
      "console.gwM3": "Client Key Controls",
      "console.gwM4": "Live Cost Analytics",
      "console.mcpSub": "Let Claude Code, Codex, Cursor, or Gemini CLI safely operate your saved hosts",
      "console.mcpToolsTitle": "7 Guarded Native Tools Exposed to External AI Agents",
      "console.dataGuardTitle": "All-in-One Troubleshooting Data Studio",
      "console.dataB1": "Native SQLite support: open local .db/.sqlite files directly alongside cloud databases",
      "console.dataB2": "Redis namespace tree grouped by :, inspect TTL, edit values, and block FLUSHALL",
      "console.dataB3": "Built-in active session diagnostics, JSON cell prettifier, and one-click CSV/JSON export",
      "console.remDeskTitle": "Embedded Windows RDP, Cross-Platform VNC & WujiRemote",
      "console.remDesk1": "Pure-Rust ironrdp with CredSSP/NLA, clipboard/drag-drop file transfer, and \\\\tsclient\\WujiShare",
      "console.remDesk2": "Cross-platform VNC and NTLM-encrypted WinRM shells with SSH jump-host tunneling",
      "console.remDesk3": "WujiRemote 9-digit device code + 6-digit PIN powered by WebRTC + OpenH264",
      "console.remMobTitle": "Native iOS & Android Clients (Shared Rust Core)",
      "console.remMob1": "Driven by wuji-mobile-core + wuji-ssh + Mozilla UniFFI with SwiftTerm and Termux rendering",
      "console.remMob2": "Full jump-host SSH, SFTP browser, TOFU host-key verification, E2EE sync, and guardrails",
      "console.remMob3": "Scan QR to control desktop terminals (128 KB replay) over LAN or WebRTC/WebSocket relay",
      "spec.s1": "Pure Rust + libghostty-vt + wgpu GPU acceleration",
      "spec.s2": "Replaces 8–10 fragmented terminal, DB & container tools",
      "spec.s3": "Built-in Candle GGUF engine · 0 B default footprint",
      "spec.s4": "macOS / Linux / Windows Desktop + Native iOS & Android",
      "feat.title": "A modern engineering workbench built for AI-era developers & SREs",
      "feat.desc": "Keep the instant launch and low memory footprint of a native GPU terminal while bringing container ops, AI token routing, MCP bridging, multi-engine data tools, and remote desktops together.",
      "new.c1Title": "Kubernetes & Docker Container Studio",
      "new.c1Desc": "Manage local or SSH-tunneled Docker, Podman, nerdctl runtimes and multi-context kubeconfig clusters without leaving your terminal.",
      "new.c1Li1": "Inspect Pods, Deployments, Services, Nodes, Events, ConfigMaps, and live Top metrics",
      "new.c1Li2": "Scale & rollout-restart deployments, inspect Describe/YAML, tail Pod logs, and port-forward",
      "new.c1Li3": "Built-in live File Explorer inside Container/Pod exec sessions for direct upload and download",
      "new.c2Title": "Built-in AI Token API Gateway Studio",
      "new.c2Desc": "Pure-Rust local multi-protocol LLM gateway with zero external dependencies — route Claude Code, Codex, and Cursor through one control plane.",
      "new.c2Li1": "Supports OpenAI Chat, OpenAI Responses (passthrough or bidirectional translation), and Anthropic Messages",
      "new.c2Li2": "13+ built-in presets, sticky key pools, weighted scoring, and automatic 429/5xx failover",
      "new.c2Li3": "Issue scoped wg- client keys, model alias permissions, RPM rate limits, quota windows, and cost analytics",
      "new.c3Title": "Built-in MCP Server & Native Mobile Apps",
      "new.c3Desc": "Expose saved infrastructure safely to external AI coding agents via MCP while running native iOS & Android apps on a shared Rust core.",
      "new.c3Li1": "Dual Stdio (wuji mcp) & local Streamable HTTP transport with ready-to-paste Claude Code / Cursor JSON",
      "new.c3Li2": "Credentials never leave your Keychain/Vault; enforces risk tiers, PROD isolation, and live audit logs",
      "new.c3Li3": "Native SwiftUI (iOS) & Jetpack Compose (Android) sharing wuji-ssh, SFTP, guardrails, and E2EE sync",
      "cap.r1Name": "Native GPU Terminal & Agent Efficiency Suite",
      "cap.r1Desc": "24-bit TrueColor, Kitty Keyboard Protocol, and crisp CJK alignment under massive log throughput. Includes Hint Mode keyboard jumping, FIFO AI Agent Prompt Queue, OSC 9;4 progress bars, Cmd+Click Code Jump into 8 IDEs, anti-garble adaptive Batch Paste, toggleable sidebar studios, and static/dynamic tab title modes.",
      "cap.r2Name": "Hosts Vault, Multi-Hop Bastions & Smart K8s Pipelines",
      "cap.r2Desc": "Unify SSH, reusable jump hosts, local shells, Windows, VNC, WujiRemote, databases, Redis, containers, and memos. Dynamic auto:<service> rules automatically pick healthy Running pods. Includes built-in RFC 6238 TOTP 2FA and one-click migration from Xshell, MobaXterm, FinalShell, SecureCRT, WindTerm, Navicat, and OpenSSH.",
      "cap.r3Name": "SRE Diagnostics, Visual htop & Memo Studio",
      "cap.r3Desc": "Command Blocks, syntax-aware log highlighting, and non-blocking TraceId live filter drawer. Open visual htop anywhere (with zero-install remote fallback on slim pods), format 8 data types on right-click, compare payloads side-by-side with JSON key-sorted Diff, and capture selected text or pane screenshots directly into Memo Studio.",
      "cap.r4Name": "Zero-Dependency Offline Local LLMs & Cloud Copilot",
      "cap.r4Desc": "Built-in Candle GGUF inference engine with 0 B initial bloat — download 23 curated models across 7 families (Qwen2.5-Coder, Qwen3, DeepSeek-R1, Llama 3, Gemma 3, Phi-4, SmolLM2) on demand for 100% air-gapped inference. Also connects to major cloud LLMs with automatic pre-send PII/secret sanitization.",
      "cap.r5Name": "6-Engine Data Studio, Native SFTP & Port Forwarding",
      "cap.r5Desc": "Connect natively to MySQL, PostgreSQL, SQL Server, ClickHouse, SQLite, and Redis inside the same tab strip with Read-Only Guardrails, Redis namespace trees, CSV/JSON export, and SSH tunneling. Pure-Rust SFTP v3 supports streaming transfers, remote temp-edit saveback, bastion-penetrating Pod transfers (rz/sz), and visual -L/-R/-D tunnels.",
      "cap.r6Name": "Remote Desktop, QR Mobile Control & Enterprise Security",
      "cap.r6Desc": "Embedded Windows RDP (shared drive + clipboard file transfer), cross-platform VNC, NTLM WinRM, and WebRTC + H.264 WujiRemote desktop streaming. Shared production command guardrail across desktop and mobile, Touch ID / system vault lock, OS Keychain / AES-256-GCM vault, .cast session recording, 4-tier silent auto-update, and multi-backend E2EE cloud sync.",
      "tour.title": "Visual Tour",
      "tour.desc": "Click any screenshot to inspect full-resolution details. Desktop UI adapts seamlessly between Chameleon Obsidian (Dark) and Daylight Paper (Light).",
      "tour.s0Tab": "Hosts Vault",
      "tour.s1Tab": "Smart Terminal & AI",
      "tour.s2Tab": "Data Studio & SFTP",
      "tour.zoom": "Open Fullscreen Preview",
      "cmp.title": "Comparison with 16 Mainstream Paid & Free Terminals",
      "cmp.desc": "Native GPU rendering on par with Ghostty and Alacritty, combined with free open-source hosts vault, K8s/Docker studio, 6-engine data workbench, remote desktop, AI Token Gateway, MCP server, and native mobile apps.",
      "cmp.fAll": "All (17)",
      "cmp.fCommercial": "Commercial Paid",
      "cmp.fGpu": "Native GPU",
      "cmp.fOss": "Open Source",
      "cmp.thTool": "Terminal / Client",
      "cmp.thLicense": "License & Price",
      "cmp.thPlatform": "Platforms",
      "cmp.thArch": "Architecture",
      "cmp.thVault": "Bastion & K8s/Docker",
      "cmp.thOps": "Ops / SFTP / Data Studio",
      "cmp.thRemote": "RDP / VNC / WebRTC",
      "cmp.thAi": "AI Gateway · MCP · Offline AI · Sync",
      "cli.title": "Declarative wuji CLI, One-Click Migration & Private Sync",
      "cli.desc": "Alongside the desktop app, WujiTerm ships the scriptable wuji CLI and self-hostable wuji-sync-server — migrate from legacy clients in under a minute.",
      "cli.tImport": "Import Legacy Clients",
      "cli.tMcp": "Run MCP Server",
      "cli.tBastion": "Bastion & K8s Pipelines",
      "cli.tOps": "DB, TOTP & Network Probe",
      "dl.title": "Download & Install WujiTerm",
      "dl.desc": "Latest release v0.6.26 (MIT Open Source). Every installer includes SHA-256 verification and 4-tier silent auto-updates.",
      "dl.allAssets": "View GitHub Release & Changelog",
      "dl.macMeta": "Apple Silicon (M1–M4) & Intel · macOS 13.0+ · Includes wuji CLI & Sync Server",
      "dl.btnDmg": "Download Universal DMG",
      "dl.btnCurl": "Copy curl Command",
      "dl.winMeta": "Portable ZIP · No Admin Required · Native ConPTY & Unified Titlebar",
      "dl.btnWin": "Download Desktop ZIP",
      "dl.btnCli": "CLI Tools (6.6 MB)",
      "dl.lin64Meta": "Desktop + wuji CLI + wuji-sync-server · Includes ./install.sh desktop entry",
      "dl.btnLin64": "Download x86_64 tar.gz",
      "dl.btnCli64": "CLI Tools (7.9 MB)",
      "dl.linArmMeta": "For Raspberry Pi, ARM Linux desktops & ARM64 servers",
      "dl.btnLinArm": "Download ARM64 tar.gz",
      "dl.btnCliArm": "CLI Tools (7.4 MB)",
      "dl.noteTitle": "macOS First-Launch Note (Gatekeeper)",
      "dl.noteBody": "DMG files downloaded via browsers receive Apple's quarantine attribute. After dragging WujiTerm.app to Applications, run the command below once (or download via curl above to skip quarantine):",
      "footer.copy": "WujiTerm · MIT Open Source License",
      "chip.queue": "Agent Prompt Queue",
      "chip.paste": "Anti-Garble Batch Paste",
      "chip.keys": "30 Live Keybindings",
      "chip.jump": "Reusable Jump Hosts",
      "chip.autopod": "Smart auto:Pod",
      "chip.totp": "Built-in TOTP 2FA",
      "chip.import": "7-Client Import",
      "chip.probe": "Telnet / TCP Probe",
      "chip.trace": "Live TraceId Filter",
      "chip.htop": "Visual htop Monitor",
      "chip.fmt": "8 Formatters + Diff",
      "chip.memo": "Memo Studio",
      "chip.triggers": "Output Triggers",
      "chip.offline": "Zero-Dep Offline LLM",
      "chip.models": "23 Curated Local Models",
      "chip.diag": "Auto Error Diagnosis",
      "chip.sanitize": "Pre-Send Sanitization",
      "chip.redis": "Redis Namespace Tree",
      "chip.sftp": "Pure-Rust SFTP v3",
      "chip.podfs": "Pod File Transfer",
      "chip.rdp": "Native RDP / VNC / WinRM",
      "chip.webrtc": "WebRTC Remote Desktop",
      "chip.guard": "PROD Guardrail",
      "chip.lock": "Touch ID Vault Lock",
      "chip.sync": "Multi-Backend E2EE Sync"
    }
  };

  const SCREENSHOTS = [
    {
      src: "images/showcase-vault.jpg",
      zhTitle: "统一主机资产库与跳板机中心（Hosts Vault）",
      enTitle: "Unified Hosts Vault & Bastion Hub",
      zhDesc: "一体式沉浸顶栏把窗口控制按钮与标签页合二为一；左侧连接资产分类与主机分组支持自由手动排序，支持网格/列表双视图切换、可复用跳板机继承与多步骤自动化流水线。",
      enDesc: "Single-row immersive titlebar merging native window controls with open tabs. Manually reorderable asset categories and host groups, Grid/List views, reusable jump-host inheritance, and multi-step automation pipelines."
    },
    {
      src: "images/showcase-terminal.jpg",
      zhTitle: "智能终端、不断流 TraceId 过滤与 AI 运维副驾驶",
      enTitle: "Smart Terminal, Live TraceId Filter & AI Ops Copilot",
      zhDesc: "支持任意方向嵌套分屏与多窗格广播输入、实时日志语法高亮、底部 TraceId 实时过滤抽屉，以及右侧离线/云端 AI 根因诊断与一键修复面板。",
      enDesc: "Arbitrary nested splits with multi-pane broadcast input, real-time log syntax highlighting, bottom non-blocking TraceId filter drawer, and side-docked offline/cloud AI root-cause diagnosis."
    },
    {
      src: "images/showcase-data-studio.jpg",
      zhTitle: "6 引擎 SQL/Redis 数据工作台与原生 SFTP / 容器直传",
      enTitle: "6-Engine SQL/Redis Data Studio & Native SFTP / Pod Transfer",
      zhDesc: "在同一标签体系内直连 MySQL、PostgreSQL、SQL Server、ClickHouse、SQLite 与 Redis（含只读护栏与命名空间树），配合右侧纯原生 SFTP v3 与容器文件浏览器一站闭环。",
      enDesc: "Connect to MySQL, PostgreSQL, SQL Server, ClickHouse, SQLite, and Redis inside the same tab strip (with Read-Only Guardrails & Redis namespace tree), paired with native SFTP v3 and container file transfers."
    }
  ];

  const CLI_SNIPPETS = {
    import: {
      zhTitle: "从 7 款主流客户端一键导入主机与数据库资产",
      enTitle: "Migrate hosts & databases from 7 legacy clients in one command",
      zhCode: `# 自动识别格式，支持 Xshell (.xsh) / MobaXterm (.mxtsessions) / FinalShell /
# SecureCRT / WindTerm / Navicat (.ncx) / OpenSSH (~/.ssh/config)
wuji import ~/Desktop/xshell-sessions/ --dry-run
wuji import ~/Desktop/navicat-export.ncx --format navicat --group "生产数据库"
wuji import ~/.ssh/config --group "OpenSSH"`,
      enCode: `# Auto-detects Xshell (.xsh), MobaXterm (.mxtsessions), FinalShell,
# SecureCRT, WindTerm, Navicat (.ncx), and OpenSSH (~/.ssh/config)
wuji import ~/Desktop/xshell-sessions/ --dry-run
wuji import ~/Desktop/navicat-export.ncx --format navicat --group "Production DB"
wuji import ~/.ssh/config --group "OpenSSH"`
    },
    mcp: {
      zhTitle: "以 Stdio 或本地 Streamable HTTP 启动内置 MCP Server",
      enTitle: "Run WujiTerm's built-in MCP Server for external AI coding agents",
      zhCode: `# 1. 面向 Claude Code / Codex / Cursor / Gemini CLI 的 Stdio 模式（支持强制只读）
wuji mcp --read-only --timeout-secs 30

# 2. 需要操作标记为 PROD 的生产主机时，显式开启授权开关
wuji mcp --allow-production

# 3. 也可以在桌面端 MCP Studio 中一键启动本地 Streamable HTTP (127.0.0.1:19876/mcp)`,
      enCode: `# 1. Stdio mode for Claude Code / Codex / Cursor / Gemini CLI (optional read-only lock)
wuji mcp --read-only --timeout-secs 30

# 2. Explicitly opt in when targeting hosts marked is_production = true
wuji mcp --allow-production

# 3. Or toggle local Streamable HTTP (127.0.0.1:19876/mcp) from MCP Studio in the app`
    },
    bastion: {
      zhTitle: "声明式编排跳板机继承、动态 K8s Pod 优选与无头校验",
      enTitle: "Declarative bastion inheritance, dynamic K8s Pod matching & verification",
      zhCode: `# 创建依赖跳板机的 K8s 日志会话，自动优选 Running 状态的 order-svc Pod
wuji host upsert \\
  --name "订单服务 Pod" \\
  --via bastion-k8s \\
  --step "Pod>=>auto:order-svc|1" \\
  --step "shell=>hlog"

# 无头自动化连通性校验 & 批量 JSON 声明式应用
wuji host verify bastion-k8s --timeout-secs 25
wuji apply -f ./infra-workspace.json --strategy merge`,
      enCode: `# Create a bastion-inherited K8s pod profile that auto-selects a Running pod
wuji host upsert \\
  --name "Order Service Pod" \\
  --via bastion-k8s \\
  --step "Pod>=>auto:order-svc|1" \\
  --step "shell=>hlog"

# Headless connectivity verification & batch declarative JSON apply
wuji host verify bastion-k8s --timeout-secs 25
wuji apply -f ./infra-workspace.json --strategy merge`
    },
    ops: {
      zhTitle: "命令行查库、生成 RFC 6238 TOTP 动态口令、TCP/Telnet 探测与加密同步",
      enTitle: "CLI database query, RFC 6238 TOTP 2FA, Telnet/TCP probe & E2EE sync",
      zhCode: `# 直连 MySQL / PostgreSQL / SQL Server / ClickHouse / SQLite / Redis 执行查询
wuji db query prod-erp-mssql "SELECT TOP 10 name FROM sys.databases"

# 生成主机绑定的 RFC 6238 TOTP (2FA) 实时动态验证码
wuji totp bastion-prod

# Telnet (RFC 854) / Raw TCP 端口连通性与报文探测
wuji probe 10.0.20.8 6379 --send "PING\\r\\n"

# 触发端到端加密云同步，或直接唤起客户端连接指定资产
wuji sync push && wuji open --host prod-k8s-order`,
      enCode: `# Query MySQL / PostgreSQL / SQL Server / ClickHouse / SQLite / Redis directly
wuji db query prod-erp-mssql "SELECT TOP 10 name FROM sys.databases"

# Generate live RFC 6238 TOTP (2FA) codes bound to a saved host profile
wuji totp bastion-prod

# Telnet (RFC 854) or Raw TCP connectivity & payload probe
wuji probe 10.0.20.8 6379 --send "PING\\r\\n"

# Trigger end-to-end encrypted cloud sync or launch desktop directly to a host
wuji sync push && wuji open --host prod-k8s-order`
    }
  };

  const COMPARISON_DATA = [
    {
      name: "WujiTerm（无极终端）",
      enName: "WujiTerm",
      wuji: true,
      tags: ["gpu", "oss"],
      license: ["免费开源 (MIT)", "Free & OSS (MIT)"],
      platform: ["macOS / Win / Linux + iOS / Android", "macOS / Win / Linux + iOS / Android"],
      arch: ["原生 GPU (Rust + Ghostty)", "Native GPU (Rust + Ghostty)"],
      vault: ["✅ 跳板机继承 + K8s/Docker 工作台", "✅ Jump Chains + K8s/Docker Studio"],
      ops: ["✅ 过滤/htop/备忘录 + SFTP + 6 引擎数据台", "✅ Filter/htop/Memo + SFTP + 6-Engine DB"],
      remote: ["✅ RDP (共享盘) + VNC + WinRM + WebRTC", "✅ RDP (Drive) + VNC + WinRM + WebRTC"],
      ai: ["✅ AI 网关 + MCP + 23 离线 LLM + E2EE", "✅ AI Gateway + MCP + 23 Local LLMs + E2EE"]
    },
    {
      name: "Termius",
      tags: ["commercial"],
      license: ["商业订阅 (同步/SFTP/AI 付费)", "Paid Subscription"],
      platform: ["macOS / Win / Linux / Mobile", "macOS / Win / Linux / Mobile"],
      arch: ["Electron", "Electron"],
      vault: ["⚠️ 主机库 + 基础 Snippet", "⚠️ Vault + Snippets"],
      ops: ["⚠️ SFTP (付费)", "⚠️ SFTP (Paid)"],
      remote: ["—", "—"],
      ai: ["⚠️ 官方云同步 & 付费 AI", "⚠️ Vendor Sync & Paid AI"]
    },
    {
      name: "Xshell + Xftp",
      tags: ["commercial"],
      license: ["商业付费 (家庭有限免费)", "Commercial Paid"],
      platform: ["仅 Windows", "Windows Only"],
      arch: ["原生 Win32", "Native Win32"],
      vault: ["⚠️ 会话管理 + 脚本", "⚠️ Sessions + Scripts"],
      ops: ["⚠️ 需搭配独立 Xftp", "⚠️ Separate Xftp App"],
      remote: ["—", "—"],
      ai: ["—", "—"]
    },
    {
      name: "SecureCRT",
      tags: ["commercial"],
      license: ["商业付费 (买断/订阅)", "Commercial Paid"],
      platform: ["macOS / Win / Linux", "macOS / Win / Linux"],
      arch: ["原生 C++ / Qt", "Native C++ / Qt"],
      vault: ["⚠️ 会话 + 脚本自动化", "⚠️ Sessions + Scripts"],
      ops: ["⚠️ 基础 SFTP 标签", "⚠️ Basic SFTP Tab"],
      remote: ["—", "—"],
      ai: ["—", "—"]
    },
    {
      name: "MobaXterm",
      tags: ["commercial"],
      license: ["商业付费 (免费限 12 会话)", "Commercial (12 free limit)"],
      platform: ["仅 Windows", "Windows Only"],
      arch: ["原生 Win32", "Native Win32"],
      vault: ["⚠️ 会话管理 + 宏", "⚠️ Sessions + Macros"],
      ops: ["✅ 内置 SFTP", "✅ Built-in SFTP"],
      remote: ["⚠️ RDP / VNC (无 WinRM)", "⚠️ RDP / VNC (No WinRM)"],
      ai: ["—", "—"]
    },
    {
      name: "FinalShell",
      tags: ["commercial"],
      license: ["免费 / 高级版付费", "Freemium / Paid Pro"],
      platform: ["macOS / Win / Linux", "macOS / Win / Linux"],
      arch: ["Java (内存占高)", "Java (Higher RAM)"],
      vault: ["⚠️ 主机库 + 基础跳转", "⚠️ Vault + Basic Hop"],
      ops: ["⚠️ 系统监控 + SFTP", "⚠️ Monitor + SFTP"],
      remote: ["⚠️ 仅高级版 RDP", "⚠️ Paid Pro RDP"],
      ai: ["⚠️ 付费官方云同步", "⚠️ Paid Vendor Sync"]
    },
    {
      name: "Royal TS / TSX",
      tags: ["commercial"],
      license: ["商业付费 (免费限 10 连接)", "Commercial (10 free limit)"],
      platform: ["macOS / Win", "macOS / Win"],
      arch: ["原生 (插件架构)", "Native (Plugins)"],
      vault: ["⚠️ 资产树管理", "⚠️ Asset Tree"],
      ops: ["⚠️ 需插件", "⚠️ Via Plugin"],
      remote: ["✅ RDP / VNC (插件)", "✅ RDP / VNC (Plugins)"],
      ai: ["⚠️ 外部网盘文件同步", "⚠️ External File Sync"]
    },
    {
      name: "Warp",
      tags: ["commercial", "gpu"],
      license: ["免费 / Pro 订阅", "Freemium / Pro"],
      platform: ["macOS / Win / Linux", "macOS / Win / Linux"],
      arch: ["原生 GPU", "Native GPU"],
      vault: ["—", "—"],
      ops: ["⚠️ Blocks (无日志过滤/DB)", "⚠️ Blocks Only"],
      remote: ["—", "—"],
      ai: ["⚠️ 付费云端 AI + 账号同步", "⚠️ Paid Cloud AI + Sync"]
    },
    {
      name: "WindTerm",
      tags: ["commercial"],
      license: ["免费闭源 (商用受限)", "Free Closed-Source"],
      platform: ["macOS / Win / Linux", "macOS / Win / Linux"],
      arch: ["原生 C++ / Qt", "Native C++ / Qt"],
      vault: ["⚠️ 会话库 + 补全", "⚠️ Sessions + Autocomplete"],
      ops: ["✅ SFTP / Zmodem + 基础监控", "✅ SFTP / Zmodem + Monitor"],
      remote: ["—", "—"],
      ai: ["—", "—"]
    },
    {
      name: "Tabby",
      tags: ["oss"],
      license: ["免费开源 (MIT)", "Free & OSS (MIT)"],
      platform: ["macOS / Win / Linux", "macOS / Win / Linux"],
      arch: ["Electron", "Electron"],
      vault: ["⚠️ 主机库 + 插件", "⚠️ Vault + Plugins"],
      ops: ["✅ SFTP / Zmodem", "✅ SFTP / Zmodem"],
      remote: ["—", "—"],
      ai: ["⚠️ 第三方同步插件", "⚠️ 3rd-Party Sync Plugin"]
    },
    {
      name: "Electerm",
      tags: ["oss"],
      license: ["免费开源 (MIT)", "Free & OSS (MIT)"],
      platform: ["macOS / Win / Linux", "macOS / Win / Linux"],
      arch: ["Electron", "Electron"],
      vault: ["⚠️ 书签 + 快捷命令", "⚠️ Bookmarks + Quick Cmds"],
      ops: ["✅ SFTP / Zmodem", "✅ SFTP / Zmodem"],
      remote: ["⚠️ 基础 RDP / VNC", "⚠️ Basic RDP / VNC"],
      ai: ["⚠️ 基础 AI + Gist 同步", "⚠️ Basic AI + Gist Sync"]
    },
    {
      name: "iTerm2",
      tags: ["oss", "gpu"],
      license: ["免费开源 (GPL)", "Free & OSS (GPL)"],
      platform: ["仅 macOS", "macOS Only"],
      arch: ["原生 Metal", "Native Metal"],
      vault: ["⚠️ Profiles + Triggers", "⚠️ Profiles + Triggers"],
      ops: ["⚠️ Triggers / Shell 集成", "⚠️ Triggers / Shell Int."],
      remote: ["—", "—"],
      ai: ["⚠️ 可选 AI 插件", "⚠️ Optional AI Plugin"]
    },
    {
      name: "Ghostty",
      tags: ["oss", "gpu"],
      license: ["免费开源 (MIT)", "Free & OSS (MIT)"],
      platform: ["macOS / Linux", "macOS / Linux"],
      arch: ["原生 GPU (极致性能)", "Native GPU"],
      vault: ["—", "—"],
      ops: ["—", "—"],
      remote: ["—", "—"],
      ai: ["—", "—"]
    },
    {
      name: "WezTerm",
      tags: ["oss", "gpu"],
      license: ["免费开源 (MIT)", "Free & OSS (MIT)"],
      platform: ["macOS / Win / Linux", "macOS / Win / Linux"],
      arch: ["原生 GPU", "Native GPU"],
      vault: ["⚠️ Lua 配置 SSH / Mux", "⚠️ Lua SSH / Mux"],
      ops: ["—", "—"],
      remote: ["—", "—"],
      ai: ["—", "—"]
    },
    {
      name: "Alacritty",
      tags: ["oss", "gpu"],
      license: ["免费开源 (Apache-2.0)", "Free & OSS (Apache-2.0)"],
      platform: ["macOS / Win / Linux", "macOS / Win / Linux"],
      arch: ["原生 GPU (极致轻量)", "Native GPU"],
      vault: ["—", "—"],
      ops: ["—", "—"],
      remote: ["—", "—"],
      ai: ["—", "—"]
    },
    {
      name: "Kitty",
      tags: ["oss", "gpu"],
      license: ["免费开源 (GPL)", "Free & OSS (GPL)"],
      platform: ["macOS / Linux", "macOS / Linux"],
      arch: ["原生 GPU", "Native GPU"],
      vault: ["⚠️ Kitten 扩展", "⚠️ Kittens"],
      ops: ["⚠️ transfer Kitten", "⚠️ transfer Kitten"],
      remote: ["—", "—"],
      ai: ["—", "—"]
    },
    {
      name: "Windows Terminal",
      tags: ["oss", "gpu"],
      license: ["免费开源 (MIT)", "Free & OSS (MIT)"],
      platform: ["仅 Windows", "Windows Only"],
      arch: ["原生 DirectX GPU", "Native DirectX GPU"],
      vault: ["⚠️ JSON Profiles", "⚠️ JSON Profiles"],
      ops: ["—", "—"],
      remote: ["—", "—"],
      ai: ["—", "—"]
    }
  ];

  /* Toast helper */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function copyText(text) {
    const clean = text.replace(/^SHA-256:\s*/i, "").trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(clean).then(() => {
        showToast(I18N[currentLang]["action.copied"]);
      }).catch(() => fallbackCopy(clean));
    } else {
      fallbackCopy(clean);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    showToast(I18N[currentLang]["action.copied"]);
  }

  /* Apply bilingual translations */
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = lang === "zh" ? "EN" : "中文";

    const searchEl = document.getElementById("cmp-search");
    if (searchEl) {
      searchEl.placeholder = lang === "zh"
        ? "筛选终端，如 Termius / Ghostty / Xshell..."
        : "Filter terminals (e.g. Termius, Ghostty)...";
    }

    updateHeroForOS();
    renderScreenshot(currentShot);
    renderCliTab(currentCliTab);
    renderComparisonTable();
    updateHintButtonLabel();
    updateFilterPresetLabel();
    applyReleaseMetadata(currentRelease);
  }

  /* Theme toggle */
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
    try { localStorage.setItem("wuji_theme", theme); } catch (_) {}
  }

  /* OS-smart Hero CTA */
  function detectOS() {
    const ua = (navigator.userAgent || "").toLowerCase();
    if (ua.includes("win")) return "windows";
    if (ua.includes("linux") && !ua.includes("android")) return "linux";
    return "macos";
  }

  function updateHeroForOS() {
    const os = detectOS();
    const btn = document.getElementById("hero-primary-dl");
    const cmdEl = document.getElementById("hero-quick-cmd");
    const v = currentRelease.version;
    const p = currentRelease.platforms;

    if (!btn || !cmdEl) return;
    if (os === "windows") {
      btn.href = p["windows-x86_64"].url;
      btn.textContent = currentLang === "zh"
        ? `下载 Windows 绿色版 (v${v})`
        : `Windows Portable (v${v})`;
      cmdEl.textContent = `curl -fLO ${p["windows-x86_64"].url}`;
    } else if (os === "linux") {
      btn.href = p["linux-x86_64"].url;
      btn.textContent = currentLang === "zh"
        ? `下载 Linux x86_64 (v${v})`
        : `Linux x86_64 (v${v})`;
      cmdEl.textContent = `curl -fL ${p["linux-x86_64"].url} | tar -xz && ./install.sh`;
    } else {
      btn.href = p["macos-universal"].url;
      btn.textContent = currentLang === "zh"
        ? `下载 macOS Universal (v${v})`
        : `macOS Universal (v${v})`;
      cmdEl.textContent = `curl -fL -o ~/Downloads/WujiTerm-${v}-macos-universal.dmg ${p["macos-universal"].url} && open ~/Downloads/WujiTerm-${v}-macos-universal.dmg`;
    }
  }

  /* Sync version & SHA-256 dynamically from releases/latest.json when hosted */
  function applyReleaseMetadata(data) {
    if (!data || !data.version || !data.platforms) return;
    currentRelease = data;
    const v = data.version;
    const tagUrl = `https://github.com/smxj1314/wuji-term/releases/tag/v${v}`;

    const navVer = document.getElementById("nav-version");
    if (navVer) navVer.textContent = `v${v}`;

    const relLabel = document.getElementById("hero-release-label");
    if (relLabel) {
      relLabel.textContent = currentLang === "zh"
        ? `v${v} 已发布 · 容器/K8s 工作台 · AI Token 网关 · 内置 MCP Server`
        : `v${v} Released · K8s/Docker Studio · AI Token Gateway · Built-in MCP Server`;
      if (relLabel.parentElement && relLabel.parentElement.tagName === "A") {
        relLabel.parentElement.href = tagUrl;
      }
    }

    const dlSub = document.getElementById("dl-subtitle");
    if (dlSub) {
      dlSub.textContent = currentLang === "zh"
        ? `当前正式版本 v${v}（MIT 开源免费）。全部安装包均附带 SHA-256 完整性校验，客户端内置四档静默自动更新。`
        : `Latest release v${v} (MIT Open Source). Every installer includes SHA-256 verification and 4-tier silent auto-updates.`;
    }

    const relBtn = document.getElementById("dl-release-link");
    if (relBtn) relBtn.href = tagUrl;

    const map = [
      ["macos-universal", "dl-mac-url", "dl-mac-sha"],
      ["windows-x86_64", "dl-win-url", "dl-win-sha"],
      ["linux-x86_64", "dl-lin64-url", "dl-lin64-sha"],
      ["linux-aarch64", "dl-linarm-url", "dl-linarm-sha"]
    ];
    map.forEach(([key, urlId, shaId]) => {
      const info = data.platforms[key];
      if (!info) return;
      const a = document.getElementById(urlId);
      const c = document.getElementById(shaId);
      if (a && info.url) a.href = info.url;
      if (c && info.sha256) c.textContent = `SHA-256: ${info.sha256}`;
    });

    const base = `https://github.com/smxj1314/wuji-term/releases/download/v${v}`;
    const winCli = document.getElementById("dl-win-cli-url");
    const lin64Cli = document.getElementById("dl-lin64-cli-url");
    const linArmCli = document.getElementById("dl-linarm-cli-url");
    if (winCli) winCli.href = `${base}/WujiTerm-cli-tools-windows-x86_64.zip`;
    if (lin64Cli) lin64Cli.href = `${base}/WujiTerm-cli-tools-linux-x86_64.tar.gz`;
    if (linArmCli) linArmCli.href = `${base}/WujiTerm-cli-tools-linux-aarch64.tar.gz`;

    updateHeroForOS();
  }

  function fetchLatestRelease() {
    const urls = [
      "releases/latest.json",
      "../releases/latest.json",
      "https://raw.githubusercontent.com/smxj1314/wuji-term/main/releases/latest.json"
    ];
    (function tryNext(i) {
      if (i >= urls.length) return;
      fetch(urls[i], { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : Promise.reject()))
        .then((json) => applyReleaseMetadata(json))
        .catch(() => tryNext(i + 1));
    })(0);
  }

  /* Interactive Console Stage Tabs */
  function initConsoleTabs() {
    const tabs = document.querySelectorAll("[data-console-tab]");
    const panels = document.querySelectorAll("[data-console-panel]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-console-tab");
        tabs.forEach((t) => {
          const isMatch = t === tab;
          t.classList.toggle("active", isMatch);
          t.setAttribute("aria-selected", String(isMatch));
        });
        panels.forEach((p) => {
          p.classList.toggle("active", p.getAttribute("data-console-panel") === target);
        });
      });
    });
  }

  /* Live TraceId Log Filter & Hint Mode Toggle inside Terminal Panel */
  let hintsOn = false;
  function updateHintButtonLabel() {
    const btn = document.getElementById("toggle-hints-btn");
    if (!btn) return;
    btn.classList.toggle("is-on", hintsOn);
    btn.textContent = I18N[currentLang][hintsOn ? "console.hintBtnOn" : "console.hintBtn"];
  }

  function runLiveFilter(query) {
    const viewport = document.getElementById("term-viewport");
    const countEl = document.getElementById("live-filter-count");
    if (!viewport || !countEl) return;
    const lines = viewport.querySelectorAll(".log-line");
    const q = (query || "").trim().toLowerCase();
    let matched = 0;
    lines.forEach((line) => {
      const hay = (line.getAttribute("data-log") || line.textContent || "").toLowerCase();
      const hit = !q || hay.includes(q);
      line.classList.toggle("is-hidden", !hit);
      line.classList.toggle("is-match", Boolean(q) && hit);
      if (hit) matched += 1;
    });
    countEl.textContent = `${matched} / ${lines.length} lines`;
    updateFilterPresetLabel();
  }

  function updateFilterPresetLabel() {
    const btn = document.getElementById("toggle-filter-preset");
    const input = document.getElementById("live-filter-input");
    if (!btn || !input) return;
    const active = input.value.trim().length > 0;
    btn.classList.toggle("is-on", active);
    btn.textContent = I18N[currentLang][active ? "console.filterBtnClear" : "console.filterBtn"];
  }

  function initTerminalInteractions() {
    const viewport = document.getElementById("term-viewport");
    const hintBtn = document.getElementById("toggle-hints-btn");
    const presetBtn = document.getElementById("toggle-filter-preset");
    const input = document.getElementById("live-filter-input");

    if (hintBtn && viewport) {
      hintBtn.addEventListener("click", () => {
        hintsOn = !hintsOn;
        viewport.classList.toggle("hints-active", hintsOn);
        updateHintButtonLabel();
      });
    }

    if (input) {
      input.addEventListener("input", () => runLiveFilter(input.value));
      runLiveFilter(input.value);
    }

    if (presetBtn && input) {
      presetBtn.addEventListener("click", () => {
        input.value = input.value.trim() ? "" : "8f2a9c1e";
        runLiveFilter(input.value);
      });
    }

    /* MCP Stdio vs HTTP toggle */
    const stdioBtn = document.getElementById("mcp-mode-stdio");
    const httpBtn = document.getElementById("mcp-mode-http");
    const mcpBox = document.getElementById("mcp-snippet-box");
    if (stdioBtn && httpBtn && mcpBox) {
      stdioBtn.addEventListener("click", () => {
        stdioBtn.classList.add("is-on");
        httpBtn.classList.remove("is-on");
        mcpBox.textContent = JSON.stringify({
          mcpServers: { wujiterm: { command: "wuji", args: ["mcp"] } }
        }, null, 2);
      });
      httpBtn.addEventListener("click", () => {
        httpBtn.classList.add("is-on");
        stdioBtn.classList.remove("is-on");
        mcpBox.textContent = JSON.stringify({
          mcpServers: {
            wujiterm: {
              type: "http",
              url: "http://127.0.0.1:19876/mcp",
              headers: { Authorization: "Bearer wmcp_9f2a8c1d4b7e..." }
            }
          }
        }, null, 2);
      });
    }
  }

  /* Screenshots Visual Tour & Lightbox */
  function renderScreenshot(idx) {
    currentShot = idx;
    const item = SCREENSHOTS[idx];
    const img = document.getElementById("showcase-main-img");
    const lbImg = document.getElementById("lightbox-img");
    const title = document.getElementById("showcase-title");
    const desc = document.getElementById("showcase-desc");
    if (img) {
      img.src = item.src;
      img.alt = currentLang === "zh" ? item.zhTitle : item.enTitle;
    }
    if (lbImg) lbImg.src = item.src;
    if (title) title.textContent = currentLang === "zh" ? item.zhTitle : item.enTitle;
    if (desc) desc.textContent = currentLang === "zh" ? item.zhDesc : item.enDesc;

    document.querySelectorAll("[data-shot]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.getAttribute("data-shot")) === idx);
    });
  }

  function initVisualTour() {
    document.querySelectorAll("[data-shot]").forEach((btn) => {
      btn.addEventListener("click", () => renderScreenshot(Number(btn.getAttribute("data-shot"))));
    });

    const lb = document.getElementById("lightbox");
    const open1 = document.getElementById("showcase-open-lightbox");
    const open2 = document.getElementById("showcase-zoom-btn");
    const closeBtn = document.getElementById("lightbox-close");

    function openLb() { if (lb) lb.classList.add("open"); }
    function closeLb() { if (lb) lb.classList.remove("open"); }

    if (open1) open1.addEventListener("click", openLb);
    if (open2) open2.addEventListener("click", openLb);
    if (closeBtn) closeBtn.addEventListener("click", closeLb);
    if (lb) {
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLb();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLb();
    });
  }

  /* Comparison Matrix Rendering & Filtering */
  function formatCell(text) {
    if (text.startsWith("✅")) return `<span class="cell-yes">${text}</span>`;
    if (text.startsWith("⚠️")) return `<span class="cell-part">${text}</span>`;
    if (text === "—") return `<span class="cell-no">—</span>`;
    return text;
  }

  function renderComparisonTable() {
    const tbody = document.getElementById("cmp-tbody");
    const searchEl = document.getElementById("cmp-search");
    if (!tbody) return;
    const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
    const langIdx = currentLang === "zh" ? 0 : 1;

    const rows = COMPARISON_DATA.filter((row) => {
      if (row.wuji) return true;
      const filterOk = currentCmpFilter === "all" || row.tags.includes(currentCmpFilter);
      if (!filterOk) return false;
      if (!q) return true;
      const combined = [
        row.name,
        row.enName || "",
        row.license[langIdx],
        row.platform[langIdx],
        row.arch[langIdx],
        row.vault[langIdx],
        row.ops[langIdx],
        row.remote[langIdx],
        row.ai[langIdx]
      ].join(" ").toLowerCase();
      return combined.includes(q);
    });

    tbody.innerHTML = rows.map((row) => {
      const displayName = currentLang === "en" && row.enName ? row.enName : row.name;
      return `<tr class="${row.wuji ? "row-wuji" : ""}">
        <td>${displayName}</td>
        <td>${row.license[langIdx]}</td>
        <td>${row.platform[langIdx]}</td>
        <td>${row.arch[langIdx]}</td>
        <td>${formatCell(row.vault[langIdx])}</td>
        <td>${formatCell(row.ops[langIdx])}</td>
        <td>${formatCell(row.remote[langIdx])}</td>
        <td>${formatCell(row.ai[langIdx])}</td>
      </tr>`;
    }).join("");
  }

  function initComparison() {
    document.querySelectorAll("[data-cmp-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCmpFilter = btn.getAttribute("data-cmp-filter");
        document.querySelectorAll("[data-cmp-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderComparisonTable();
      });
    });

    const searchEl = document.getElementById("cmp-search");
    if (searchEl) {
      searchEl.addEventListener("input", renderComparisonTable);
    }
  }

  /* CLI Tabs */
  function renderCliTab(key) {
    currentCliTab = key;
    const item = CLI_SNIPPETS[key];
    const titleEl = document.getElementById("cli-pane-title");
    const codeEl = document.getElementById("cli-code-block");
    if (titleEl) titleEl.textContent = currentLang === "zh" ? item.zhTitle : item.enTitle;
    if (codeEl) codeEl.textContent = currentLang === "zh" ? item.zhCode : item.enCode;

    document.querySelectorAll("[data-cli-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-cli-tab") === key);
    });
  }

  function initCliTabs() {
    document.querySelectorAll("[data-cli-tab]").forEach((btn) => {
      btn.addEventListener("click", () => renderCliTab(btn.getAttribute("data-cli-tab")));
    });

    const copyBtn = document.getElementById("copy-cli-code");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const codeEl = document.getElementById("cli-code-block");
        if (codeEl) copyText(codeEl.textContent);
      });
    }
  }

  /* Copy Actions & Navigation */
  function initCopyAndControls() {
    const heroCopy = document.getElementById("copy-hero-cmd");
    if (heroCopy) {
      heroCopy.addEventListener("click", () => {
        const cmd = document.getElementById("hero-quick-cmd");
        if (cmd) copyText(cmd.textContent);
      });
    }

    const macCurl = document.getElementById("dl-mac-curl");
    if (macCurl) {
      macCurl.addEventListener("click", () => {
        const v = currentRelease.version;
        const url = currentRelease.platforms["macos-universal"].url;
        copyText(`curl -fL -o ~/Downloads/WujiTerm-${v}-macos-universal.dmg ${url} && open ~/Downloads/WujiTerm-${v}-macos-universal.dmg`);
      });
    }

    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-copy-target"));
        if (target) copyText(target.textContent);
      });
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "zh" ? "en" : "zh");
      });
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "dark";
        setTheme(cur === "dark" ? "light" : "dark");
      });
    }

    const mobileBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", () => navLinks.classList.toggle("mobile-open"));
      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => navLinks.classList.remove("mobile-open"));
      });
    }
  }

  /* Bootstrap */
  document.addEventListener("DOMContentLoaded", () => {
    let savedTheme = "dark";
    try {
      savedTheme = localStorage.getItem("wuji_theme") || "dark";
    } catch (_) {}
    setTheme(savedTheme);

    initConsoleTabs();
    initTerminalInteractions();
    initVisualTour();
    initComparison();
    initCliTabs();
    initCopyAndControls();

    const browserLang = (navigator.language || "zh").toLowerCase();
    applyLanguage(browserLang.startsWith("zh") ? "zh" : "zh");
    fetchLatestRelease();
  });
})();
