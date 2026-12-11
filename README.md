<div align="center">

<img src="docs/images/logo.png" width="128" height="128" alt="WujiTerm Logo" />

# WujiTerm（无极终端）

**面向现代研发、运维与 SRE 的下一代原生 GPU 智能终端与一体化工程运维工作台**

*告别多工具反复切换与 Electron 内存臃肿，基于 Rust + `libghostty-vt` + `wgpu` 原生构建：一站式整合高速终端、多层堡垒机与 K8S 自动化、Kubernetes & Docker 容器工作台、内置 AI Token API 网关、内置 MCP Server、离线本地大模型 AI 副驾驶、Hint 键盘直达与 Agent 提示词队列、备忘录工作台、6 引擎 SQL/SQLite/Redis 数据工作台、Windows RDP / 跨平台 VNC / WebRTC 远程桌面、原生 iOS/Android 移动客户端、纯原生 SFTP 与端到端加密多端同步*

[![Website](https://img.shields.io/badge/Website-产品宣传页-0EA5E9?style=flat-square)](https://smxj1314.github.io/wuji-term/)
[![Release](https://img.shields.io/badge/Release-v0.6.27-F59E0B?style=flat-square)](https://github.com/smxj1314/wuji-term/releases/tag/v0.6.27)
[![Platform](https://img.shields.io/badge/Platform-macOS%20Universal%20%7C%20Linux%20x86__64%2FARM64%20%7C%20Windows%20x86__64%20%7C%20iOS%20%26%20Android-14B8A6?style=flat-square)](https://github.com/smxj1314/wuji-term/releases/latest)
[![Experience](https://img.shields.io/badge/Experience-Rust%20原生%20GPU%20%7C%20零%20WebView-10B981?style=flat-square)](#为什么选择-wujiterm)
[![License](https://img.shields.io/badge/License-MIT-64748B?style=flat-square)](#开源协议)

**简体中文** | **[English](README_EN.md)** | **[产品宣传网页（GitHub Pages）](https://smxj1314.github.io/wuji-term/)**（源码见 [`docs/index.html`](docs/index.html)）

[产品亮点](#为什么选择-wujiterm) · [16 款终端对比](#对标市面-16-款主流付费与免费终端横向对比矩阵) · [界面一览](#界面一览) · [全量功能详解](#全量核心功能与特色详解) · [快捷键速查](#常用快捷键速查) · [命令行与一键迁移](#十二wuji-命令行工具一键迁移与私有化同步) · [下载安装](#下载与安装)

</div>

---

## 为什么选择 WujiTerm？

在真实的研发、AI 协同编程与线上排障现场，工程师通常要在 **SSH 终端、跳板机登录脚本、Docker/K8s 管理工具、日志分析工具、JSON/SQL 格式化网站、Diff 工具、数据库与 Redis 客户端、RDP/VNC 远程桌面、本地 LLM API 代理/网关、MCP 桥接脚本、SFTP 客户端、备忘录与离线 AI 客户端** 之间反复切换。工具割裂不仅打断排障思路，面对海量业务日志刷屏或粘贴大段脚本时也常常卡顿、掉帧、乱码甚至内存暴涨。

**WujiTerm（无极终端）** 专为高频研发、DevOps 与 SRE 打造，是一款跨平台纯原生高性能桌面终端与一体化工程工作台——覆盖 **macOS（Apple Silicon & Intel）、Linux（x86_64 & ARM64）、Windows 10/11，并配套共享 Rust 核心的原生 iOS & Android 移动客户端**，启动迅速、内存占用极低、海量日志刷屏依然丝滑顺畅：

| 核心场景 | 传统多工具拼装体验 | WujiTerm（无极终端） |
| :--- | :--- | :--- |
| **高吞吐日志与流畅度** | 日志刷屏易卡顿、掉帧、Electron 内存高占 | **Rust + `libghostty-vt` SIMD + `wgpu` 原生 GPU 渲染（零 WebView）**，高吞吐日志顺滑流畅，静置极低能耗 |
| **现代键盘与 Agent 效率** | 鼠标反复拖选路径/URL，多任务并行难以排队 | **Hint Mode 屏幕键盘直达 + AI Agent 提示词队列 + OSC 9;4 实时进度条 + 左侧垂直标签工作区 + 代码一键跳转 IDE + 防乱码高速批量粘贴** |
| **多层堡垒机 & 容器 / K8S** | 手动选节点与 Pod 序号，另装 Lens / Docker Desktop | **可复用跳板机继承 + 动态优选 Running Pod + 内置 Kubernetes & Docker/Podman/nerdctl 可视化工作台 + 容器内实时文件浏览器** |
| **AI Token 网关 & MCP 桥接** | 单独部署 API 网关与脆弱脚本，AI Agent 拿明文密钥 | **内置零依赖多协议 AI Token API 网关（OpenAI/Responses/Anthropic 互转 + Key 池容灾 + 成本统计）+ 内置 MCP Server（7 项受控工具，密码永不离开钥匙串）** |
| **线上日志排障与监控** | 肉眼翻屏、全屏 `grep` 断流、容器无 `htop` | **日志高亮 + 不断流 `TraceId` 过滤抽屉 + 8 大格式解析 + 双栏 Diff + 命令块 Blocks + 内置可视化 `htop` 监控** |
| **排障沉淀与备忘录** | 报错日志与截图零散散落聊天记录和本地目录 | **内置备忘录工作台（Memo Studio）**：右键一键收录框选文本（9 种格式自动美化）或窗格/全窗口截图 |
| **AI 副驾驶与隐私安全** | 复制报错切网页问 AI 易泄密，本地模型需另装 Ollama | **云端多模型 + 内置零依赖 Candle 离线本地大模型引擎（7 大系列 23 款模型按需下载，断网可用）+ 发送前自动脱敏** |
| **数据库与文件运维** | 另装数据库工具 / SQLite 浏览器 / Redis / SFTP 工具 | **原生内置 MySQL / PG / SQL Server / ClickHouse / SQLite / Redis 6 引擎工作台 + 纯原生 SFTP v3（含在线编辑）& 穿透容器直传** |
| **远程桌面与原生移动端** | 另装 RDP / VNC / 向日葵等软件，移动端体验割裂 | **标签页内嵌 RDP（含共享盘）/ VNC / WinRM + WebRTC H.264 跨端远程桌面 + 手机扫码远控 + 原生 SwiftUI (iOS) / Compose (Android) 客户端** |
| **安全、迁移与多端同步** | 老客户端配置难迁移，或强绑定第三方云账号 | **7 款老终端一键导入 + 内置 TOTP 2FA + 桌面/移动共享高危防火墙 + Touch ID 安全锁 + 多后端端到端加密同步** |

---

## 对标市面 16 款主流付费与免费终端横向对比矩阵

> 图例：`✅` 原生内置完整支持 · `⚠️` 部分支持（需付费版本 / 插件 / 仅支持基础子集） · `—` 暂不支持或非产品定位

| 终端 / 运维工具 | 授权与收费 | 支持平台 | 渲染与架构 | 主机库 & 跳板机 / K8S 容器 | 日志排障 / Blocks / 监控 / 备忘录 | SFTP & 6 引擎数据工作台 | RDP / VNC / WinRM / WebRTC 远控 | AI 网关 / MCP / 离线 AI & 加密同步 |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **WujiTerm（无极终端）** | **免费开源（MIT）** | **macOS / Win / Linux (x64 & ARM64) + iOS / Android** | **原生 GPU（零 WebView）** | **✅ 跳板机继承 + K8S/Docker 容器工作台** | **✅ 过滤 / 8格式化 / Diff / Blocks / `htop` / 备忘录 / Hint / 队列** | **✅ 原生 SFTP v3 + 容器文件浏览器 + MySQL/PG/MSSQL/CK/SQLite/Redis** | **✅ RDP（共享盘）+ VNC + WinRM + WebRTC/手机扫码远控** | **✅ AI Token 网关 + 内置 MCP + 23 款离线 LLM + 多后端 E2EE** |
| **Termius** | 商业订阅（付费解锁同步/SFTP/AI） | macOS / Win / Linux / 移动 | Electron | ⚠️ 主机库 + 基础 Snippet | — | ⚠️ SFTP（付费） | — | ⚠️ 绑定官方云同步 & 付费 AI |
| **Xshell + Xftp** | 商业付费（个人家庭有限免费） | 仅 Windows | 原生 Win32 | ⚠️ 会话管理 + 脚本自动化 | ⚠️ 基础高亮 | ⚠️ 需搭配独立 Xftp | — | — |
| **SecureCRT** | 商业付费（买断 / 订阅） | macOS / Win / Linux | 原生 C++ / Qt | ⚠️ 会话管理 + 脚本自动化 | ⚠️ 关键字高亮 | ⚠️ 基础 SFTP 标签 | — | — |
| **MobaXterm** | 商业付费（免费版限 12 会话） | 仅 Windows | 原生 Win32 | ⚠️ 会话管理 + 宏 | ⚠️ 关键字高亮 | ✅ 内置 SFTP | ⚠️ RDP / VNC（无 WinRM） | — |
| **FinalShell** | 免费 / 高级版付费 | macOS / Win / Linux | Java（内存占用较高） | ⚠️ 主机库 + 基础跳转 | ⚠️ 系统资源监控 | ✅ 内置 SFTP | ⚠️ 仅高级版 RDP | ⚠️ 付费官方云同步 |
| **Royal TS / TSX** | 商业付费（免费版限 10 连接） | macOS / Win | 原生（插件架构） | ⚠️ 资产管理 | — | ⚠️ 需插件 | ✅ RDP / VNC（插件） | ⚠️ 依赖第三方网盘文档 |
| **Warp** | 免费 / Pro 商业订阅 | macOS / Win / Linux | 原生 GPU | — | ⚠️ Blocks（无日志过滤/监控） | — | — | ⚠️ 付费云端 AI + 账号云同步 |
| **WindTerm** | 免费闭源（商用受限） | macOS / Win / Linux | 原生 C++ / Qt | ⚠️ 会话库 + 基础自动补全 | ⚠️ 基础资源监控 | ✅ SFTP / Zmodem | — | — |
| **Tabby** | 免费开源（MIT） | macOS / Win / Linux | Electron | ⚠️ 主机库 + 插件扩展 | — | ✅ SFTP / Zmodem | — | ⚠️ 需第三方同步插件 |
| **Electerm** | 免费开源（MIT） | macOS / Win / Linux | Electron | ⚠️ 书签 + 基础快速命令 | — | ✅ SFTP / Zmodem | ⚠️ 基础 RDP / VNC | ⚠️ 基础 AI + Gist 同步 |
| **iTerm2** | 免费开源（GPL） | 仅 macOS | 原生 Metal | ⚠️ Profiles + Triggers | ⚠️ Triggers / 搜索 | ⚠️ 需外挂 Shell 集成 | — | ⚠️ 可选 AI 插件 |
| **Ghostty** | 免费开源（MIT） | macOS / Linux | 原生 GPU（极致性能） | — | — | — | — | — |
| **WezTerm** | 免费开源（MIT） | macOS / Win / Linux | 原生 GPU | ⚠️ Lua 配置 SSH / Mux | — | — | — | — |
| **Alacritty** | 免费开源（Apache-2.0） | macOS / Win / Linux | 原生 GPU（极致轻量） | — | — | — | — | — |
| **Kitty** | 免费开源（GPL） | macOS / Linux | 原生 GPU | ⚠️ Kitten 扩展 | — | ⚠️ `transfer` Kitten | — | — |
| **Windows Terminal** | 免费开源（MIT） | 仅 Windows | 原生 DirectX GPU | ⚠️ 基础 JSON Profiles | — | — | — | — |

> **选型速览**：
> - **对比 Ghostty / WezTerm / Alacritty / Kitty / iTerm2 / Windows Terminal**：WujiTerm 同样坚持**原生 GPU 硬件加速与零 WebView 架构**，并补齐了现代研发运维刚需的跨平台统一主机库、多层堡垒机与 K8S/Docker 容器工作台、AI Token 网关、内置 MCP Server、SRE 排障与备忘录工作台、离线本地 AI、原生移动端与多端加密同步。
> - **对比 Termius / Xshell / SecureCRT / MobaXterm / FinalShell / Royal TS / Tabby / Electerm**：WujiTerm 彻底摆脱 Electron/Java 内存高占与高昂订阅费，在同一原生客户端内打通 **SSH + K8S/Docker 容器 + 实时监控 + 备忘录 + 6 引擎 SQL/SQLite/Redis + 原生 RDP/VNC/WinRM + WebRTC/手机远控 + AI 网关/MCP/离线本地 AI**，一站替代 8–10 个割裂软件。

---

## 界面一览

### 1. 统一主机资产库与跳板机中心（Hosts Vault）
> 一体式沉浸顶栏（窗口控制按钮与标签页合二为一）、左侧连接资产分类与主机分组自由手动排序（支持模块按需显隐）、网格/列表双视图切换、可复用跳板机继承与多步骤自动化流水线。

<p align="center">
  <img src="docs/images/showcase-vault.jpg" alt="WujiTerm 主机库与跳板机中心" width="96%" />
</p>

### 2. 智能终端、不断流日志过滤与 AI 运维副驾驶
> 支持任意方向嵌套分屏与多窗格广播输入、实时日志语法高亮、底部 `TraceId` 实时日志过滤抽屉，以及右侧离线/云端 AI 报错根因分析与一键修复面板。

<p align="center">
  <img src="docs/images/showcase-terminal.jpg" alt="WujiTerm 智能终端、实时日志过滤与 AI 运维副驾驶" width="96%" />
</p>

### 3. 内置 SQL / SQLite / Redis 数据工作台与 SFTP / 容器文件直传
> 在同一应用与标签体系内直接连接 MySQL / PostgreSQL / SQL Server / ClickHouse / SQLite 与 Redis（带只读护栏与命名空间树），配合右侧原生 SFTP 与容器文件浏览器，实现排障、查库、导日志一站式闭环。

<p align="center">
  <img src="docs/images/showcase-data-studio.jpg" alt="WujiTerm 内置 SQL 与 Redis 数据工作台及文件传输" width="96%" />
</p>

---

## 全量核心功能与特色详解

### 一、流畅终端体验与一体式现代桌面设计

- **极速流畅与超低功耗**
  - 基于 Rust + `libghostty-vt 1.0` SIMD + `wgpu` 原生 GPU 硬件加速渲染，完整支持 24-bit 真彩色、Kitty 键盘协议与中英文宽字符精准居中对齐，面对海量日志输出依然保持丝滑流畅；窗口静置时极低资源占用。
- **一体式沉浸顶栏（macOS / Windows / Linux 全平台优化）**
  - **macOS**：红黄绿原生窗口控制按钮与顶部主机标签栏融为同一行，进入系统原生全屏时自动收起左侧间距。
  - **Windows**：将传统标题栏、菜单栏与标签栏精简合并为单行一体式顶栏——最左侧提供紧凑 `☰` 多级级联菜单，最右侧内嵌 `─ / □ / ✕` 窗口控制按钮，完整保留系统圆角阴影、八方向边缘缩放与分屏贴靠。
  - **Linux (`x86_64` & `aarch64`)**：原生桌面入口集成，支持单实例参数转发与最小化自动唤起。
  - 顶栏空白区域支持**按住直接拖动窗口**与**双击最大化 / 还原**。
- **系统状态栏 / 托盘快速驻留与优雅退出**
  - **macOS 顶部菜单栏**采用自适应明暗的单色模板图标，**Windows 系统托盘**提供原生托盘图标与在线状态指示；实时汇总全部活跃连接（终端、数据库、RDP/VNC/WujiRemote 远程桌面与端口转发），支持一键聚焦会话、断开连接、快捷开启远程控制、新建本地终端与优雅退出。
- **多模式标签页、动态/静态标题与侧边栏模块按需开关**
  - **顶部 3 种标签栏布局 + 双密度切换**：单行横向滑动、末尾 `▾ 更多 (N)` 折叠下拉、多行平铺全部可见；支持**宽松 / 紧凑**双密度、标签固定防误关与拖拽重排。
  - **标签标题模式（`TabTitleMode`）**：支持在「配置名称」与「远端 Shell 动态标题 (OSC)」之间自由切换。
  - **侧边栏功能模块显隐开关**：按个人工作流自由隐藏或展开容器工作台、AI Token 网关、MCP、数据工作台、备忘录等模块，保持界面清爽克制。
  - **顶栏 `+` 按钮双模式交互**：左击默认打开本地终端（可自定义为一键直连任意主机），**右击 `+` 随时弹出带实时搜索的完整主机列表**。
- **工作区会话自动持久化、超长日志双模式与 30 项快捷键录制**
  - 自动保存并恢复标签页、嵌套分屏树、工作目录与窗口尺寸；支持自动折行 / 单行横向滚动（`⌥Z`）、任意层级嵌套分屏、窗格放大、广播输入、全局命令面板（`⌘P`）与 30 项快捷键实时录制。

---

### 二、新一代终端效率套件（键盘直达 · Agent 队列 · 代码跳转 · 高速批量粘贴）

- **Hint Mode 屏幕键盘直达（`⇧⌘Y` / `Ctrl+Shift+Y`）**
  - 一键扫描终端可见视口中的 **URL、源代码 `file:line` 位置、文件路径、IPv4 地址、Git Commit Hash、UUID 与 K8S Pod ID**，直接生成主键盘区无前缀键帽标签，全键盘零鼠标完成复制、粘贴、浏览器打开或 IDE 代码跳转。
- **指令与 AI Agent 提示词队列（`⇧⌘J` / `Ctrl+Shift+J`）**
  - 专为长耗时运维命令与终端内 AI 编程 Agent（如 Claude Code、Codex、OpenCode、Gemini CLI 等）打造的会话级 FIFO 队列，自动监听提示符就绪信号（OSC 133）或终端静默超时，自动派发下一条指令/提示词。
- **AI Agent 实时状态感知 & 原生任务进度条（OSC 9;4）**
  - 自动识别各标签页内正在运行的 AI 编程 Agent 与标准 `OSC 9;4` 实时进度条；后台标签页任务完成时自动高亮未读徽标并发送原生桌面通知。
- **左侧垂直标签栏工作区（`⌥⌘S` / `Alt+Shift+S`）**
  - 可折叠的左侧垂直导览栏，一屏总览全部活跃会话的当前目录（CWD）、AI Agent 状态徽章、实时进度条、提示词队列计数与分屏数。
- **终端输出代码位置一键跳转（Code Jump）**
  - 智能识别终端输出与异常堆栈中的代码路径及行列号，`⌘/Ctrl + 单击` 直接在 **IntelliJ IDEA、VS Code、Cursor、Zed、GoLand、PyCharm、WebStorm、RustRover 或自定义编辑器** 中精准定位打开。
- **高速防乱码批量粘贴引擎（Batch Paste）**
  - 彻底根治向远端 SSH / 堡垒机 / Zsh 粘贴大段脚本时的丢字乱码与回显风暴，支持**自适应分块流控**、**原子极速直传（Turbo Base64）**与**安全逐行模式**（智能识别反斜杠续行、引号、`<<EOF` Heredoc 与逻辑块）。

---

### 三、Kubernetes & Docker 容器工作台（Container Studio）

- **本地与 SSH 远端双模容器集群纳管**
  - 无需额外部署 Agent，直接管理本机或经由 SSH（含多层跳板机链路）穿透的远端 **Docker / Podman / nerdctl** 运行时与 **Kubernetes（多 Context / 多 Namespace `kubeconfig`）** 集群。
- **Kubernetes 全景资源管理与排障**
  - 分视图清晰展示 **Pods、Deployments、Services、Nodes、Events、ConfigMaps** 与集群健康遥测（`kubectl top` CPU/内存实时指标），支持按状态快速筛选 Running / 异常 Pod。
  - 内置 **Deployment 扩缩容（Scale）**、**滚动重启（Rollout Restart）**、**Delete Pod**、**Describe / YAML 实时查看**、**Pod 日志流**、**本地端口转发（Port-Forward）** 与一键 **Pod Exec Shell**。
- **Docker / Podman / nerdctl 容器与镜像管理**
  - 一键启停、重启、销毁容器、查看容器日志、管理镜像列表与直连容器交互式 Shell。
- **容器 / Pod 实时文件浏览器**
  - 在 Container / Pod Exec 终端会话中直接呼出文件浏览器，穿透当前活跃终端通道浏览容器内部目录并上传、下载文件，告别手动拼接 `kubectl cp` / `docker cp`。

---

### 四、内置 AI Token API 网关工作台（AI Gateway Studio）

- **纯 Rust 零依赖多协议本地 LLM API 网关**
  - 直接在 WujiTerm 内一键启停本地 AI Token 网关，面向 **Claude Code、Codex、Cursor、OpenCode、Gemini CLI 及任意团队内部工具** 提供统一模型入口：
    - **OpenAI Chat Completions**（`/v1/*`）
    - **OpenAI Responses API**（`/v1/responses`、`/responses`）：支持原生透传，或与 Chat Completions **全量双向翻译**（完整保留 SSE 流式输出、Tool Calls 与 Reasoning 思考链）
    - **Anthropic Messages API**（`/anthropic/v1/*`）
- **13+ 主流大模型厂商开箱预设 & 多 Key 池高可用**
  - 内置 **DeepSeek、阿里云百炼 Coding Plan & 通用、智谱 GLM Coding Plan & 通用、Kimi / Moonshot、豆包 / 火山方舟、MiniMax、阶跃星辰 StepFun、OpenAI、Anthropic Claude、Google Gemini、OpenRouter** 预设。
  - 支持多 Provider / 多 Key 池管理、**粘性会话亲和（Sticky Affinity）**、权重评分调度，以及遇到 `429` 限流或 `5xx` 故障时自动故障切换（Failover）。
- **客户端密钥签发、限流配额与实时成本分析**
  - 可自由签发独立客户端密钥（`wg-...`），按模型别名精细配置访问权限、RPM 速率限制与周期配额重置窗口。
  - 实时解析 SSE 流中的 Token 用量（含 Prompt Cache 缓存命中与写入），在可视化仪表盘中按趋势、厂商与模型维度精准统计 **CNY 成本与请求日志**。

---

### 五、内置 MCP Server 工作台 & 离线本地大模型 AI 副驾驶

- **内置 Model Context Protocol（MCP）服务端（`wuji-mcp`）**
  - 让外部 AI 编程智能体（**Claude Code、Codex、Cursor、Gemini CLI、Antigravity**）通过标准 MCP 协议安全调用你在 WujiTerm 中维护的服务器资产：
    - **双传输模式**：支持 **Stdio 模式**（`wuji mcp`）与 **本地 Streamable HTTP 模式**（`http://127.0.0.1:19876/mcp` + `wmcp_` Bearer Token），一键复制即贴即用的客户端 JSON 配置片段。
    - **7 项原生受控工具**：`list_hosts`、`exec_command`、`list_remote_files`、`read_remote_file`、`upload_file`、`download_file`、`list_snippets`。
    - **零密钥泄露与安全治理**：凭据全程保留在 WujiTerm 钥匙串 / 本地保险库内绝不暴露给外部模型；内置命令风险分级策略（支持强制只读）、**`PROD` 生产主机隔离开关**与实时外部工具调用审计日志。
- **内置纯原生离线本地大模型（免装 Ollama · 断网可用）**
  - 基于 Rust `candle` 引擎内置 GGUF 本地推理能力，安装包零额外体积负担（默认 0 B）；按需从热更新模型库一键断点续传下载（中文环境优选 ModelScope、英文环境优选 HuggingFace）。
  - 覆盖 **7 大开源系列、23 款轻量本地模型**：**Qwen2.5-Coder、Qwen3、DeepSeek-R1、Meta Llama 3、Google Gemma 3、Microsoft Phi-4、SmolLM2**（0.5B–14B 全档位），涉密内网或离线环境数据绝不出本机。
- **云端 AI 副驾驶、报错自动感知与发送前自动脱敏**
  - 内置 DeepSeek / Qwen / OpenAI / GLM / Ollama 及私有网关支持；自动发现失败命令与异常堆栈并浮现根因诊断条，支持自然语言转 Shell 及发送云端前自动脱敏敏感信息。

---

### 六、主机资产库、多层堡垒机流水线与 SRE 排障 / 备忘录工作台

- **全类型连接资产与多层跳板机继承**
  - 统一纳管 SSH、可复用跳板机、本地 Shell、Windows（RDP / WinRM / OpenSSH）、VNC、WujiRemote、数据库、Redis、容器集群与备忘录，并自动聚合 `~/.ssh/config`。
  - 开启「可作为跳板机复用」后，下游主机与 K8S 容器自动继承账号、加密口令与前置登录步骤；动态规则 **`auto:服务名|兜底序号`** 自动识别交互菜单并优先选择 `Running` 状态容器；内置 **RFC 6238 TOTP（2FA）动态口令**生成。
- **命令块（Blocks）、实时监控（内置 `htop`）与不断流 `TraceId` 过滤**
  - 命令块状输出（`⇧⌘B`）支持单块复制、脱敏复制与一键 AI 诊断；内置可视化 `htop` 抽屉（`⇧⌘M`），远端精简容器无 `htop` 时自动启动零依赖免安装内置彩色 `htop`。
  - 实时日志语法高亮 + 底部不断流 `TraceId` / 正则过滤抽屉（`⌘L`）+ 自定义输出触发器（Output Triggers）。
- **8 大格式解析、双栏 Diff 与备忘录工作台（Memo Studio）**
  - 右键一键美化解析 **JSON、SQL（含 `?` 参数还原）、Java/K8S 堆栈、Cron 推演、时间戳、JWT、URL Query、Base64** 及自定义脚本；支持双栏报文 Diff（含 JSON Key 排序去噪）与脱敏复制（`⌥⇧C`）。
  - **备忘录工作台（Memo Studio）**：终端右键一键收录框选文本（9 种格式自动美化排版）或隐去菜单后的窗格/全窗口离屏截图，内置画廊与灯箱预览。

---

### 七、6 引擎 SQL / SQLite / Redis 数据工作台、原生 SFTP 与端口转发

- **内置 6 引擎数据工作台（`wuji-data`）**
  - 在同一标签栏直接连接 **MySQL、PostgreSQL、SQL Server（MSSQL `1433`）、ClickHouse、SQLite（本地 `.db/.sqlite` 文件）与 Redis**。
  - 提供库表结构树、SQL 编辑器、JSON 单元格美化查看、结果集一键导出 CSV / JSON、活跃会话与空间诊断、Redis `:` 命名空间树、只读护栏与生产写操作拦截，全面支持 **SSH 堡垒机隧道穿透**。
- **纯原生 SFTP v3 & 穿透容器文件直传**
  - 基于纯 Rust `russh-sftp` 实现流式上传下载、`mkdir`/`rename`/`delete`/`chmod`、`known_hosts` 校验与**双击远端文件安全临时编辑自动回传**；面对多层堡垒机与容器支持穿透终端通道直传（含高速管道与 `rz`/`sz`）。
- **可视化 SSH 端口转发管理**
  - 集中管理并一键启停本地转发（`-L`）、远程转发（`-R`）与动态 SOCKS5 代理（`-D` IPv4/IPv6），支持密码认证与跳板机链路。

---

### 八、Windows Server 原生运维与跨平台 VNC 远程桌面

- **原生内嵌 RDP 远程桌面标签页（`3389`）**
  - 基于纯 Rust `ironrdp`，完整支持 **CredSSP（NLA）与域账号认证**、动态自适应分辨率、`Ctrl+Alt+Del`、双向剪贴板同步、只读监看模式、**剪贴板/拖拽双向传文件**以及将本机目录映射为远端共享盘（`\\tsclient\WujiShare`）。
- **跨平台 VNC（`5900+`）& 免插件 WinRM（`5985` / `5986`）**
  - 原生兼容 Linux TigerVNC / x11vnc、Windows TightVNC / UltraVNC、KVM/QEMU 控制台及 macOS ARD；WinRM 支持 NTLM 加密通道直连 PowerShell / CMD；全协议均支持绑定 SSH 堡垒机隧道穿透。

---

### 九、WujiRemote 跨端远程桌面、手机扫码远控与原生 iOS / Android 客户端

- **WujiRemote 跨端超低延迟远程桌面（WebRTC + OpenH264）**
  - 内置跨平台图形远程桌面串流（支持 macOS ScreenCaptureKit、Windows 与 Linux 采集），通过 **9 位设备码 + 6 位访问密码** 便捷连接，支持 PC 标签页原生控制与 Web 端直连、多显示器切换、画质调节与实时 FPS / RTT 遥测。
- **手机扫码远程控制桌面终端**
  - 桌面端内置离线可用 Web 远控服务，扫码秒连并支持 **128 KB 历史输出回放**、移动端专属控制键栏、WebRTC P2P 打洞（经 Cloudflare 信令握手直连）与 `wuji-sync-server` WebSocket 中继穿透。
- **全新原生 iOS & Android 移动客户端（`wuji-mobile-core`）**
  - 采用 **Rust 共享核心（`wuji-mobile-core` + `wuji-ssh`）+ Mozilla UniFFI + 双端原生 UI（iOS SwiftUI + SwiftTerm / Android Jetpack Compose + Termux 硬件渲染）** 架构：
    - 完整支持跳板机 SSH、交互式 MFA/OTP、SFTP 文件浏览上传下载、TOFU 主机密钥校验、命令片段与桌面扫码远控。
    - 与桌面端共享同一套 **高危命令安全护栏** 和 **端到端加密云同步（WebDAV / Gist / GitLab / 自建同步服）**，凭据安全存入 iOS Keychain / Android Keystore（AES-256-GCM）。

---

### 十、视觉定制、跨端高危防火墙、安全锁与加密多端同步

- **个性化视觉定制**：自定义背景图与毛玻璃柔化、20+ 精品配色与暗夜黑曜石 / 日光纸白双主题自适应、精细字体排版及简体中文 / English 实时切换。
- **增强型跨端高危命令防火墙（`wuji-automation::guardrail`）**：桌面终端、手机 Web 远控与原生 iOS/Android 客户端共享同一套 Rust 规则引擎，支持多行续行与脚本拆解识别，实时拦截 `rm -rf`、重启关机、`mkfs/dd`、`kill -9`、`kubectl/helm delete`、`docker rm -f / prune`、SQL `DROP/TRUNCATE` 与无 `WHERE` 的 `DELETE/UPDATE`、Redis `FLUSHALL/FLUSHDB`、HTTP `DELETE`、`chmod 777` 等高危指令及自定义正则。
- **主机库生物识别安全锁 & 双模式密钥库**：支持 macOS Touch ID / Apple Watch、Windows 凭据认证、Linux Polkit 或 PBKDF2 独立主密码锁定；凭据默认托管于系统钥匙串或本地加密保险库，配置文件零明文密码。
- **会话录像审计、四档静默自动更新与多后端 E2EE 同步**：自动归档 `.log` / `.cast` 录像；支持四档自动更新策略与 SHA-256 校验；支持 GitHub Gist、GitLab Snippet、WebDAV、iCloud / OneDrive 及自建 `wuji-sync-server` 端到端加密多端智能合并同步。

---

## 常用快捷键速查

> 全部 **30 项核心快捷键**均可在「设置中心 → 快捷键」中实时按键录制、冲突检测、单独禁用或恢复默认。

| 功能 | macOS 默认 | Windows / Linux 默认 |
| :--- | :--- | :--- |
| 唤起全局命令面板（主机 / 备忘录 / 片段 / 主题 / 操作） | `⌘P` | `Ctrl+Shift+P` |
| 打开 / 返回主机库主页 | `⌘K` | `Ctrl+Shift+K` |
| 新建本地终端标签页 | `⌘T` | `Ctrl+Shift+T` |
| 关闭当前分屏 / 标签页 | `⌘W` | `Ctrl+Shift+W` |
| 向右分屏 / 向下分屏 | `⌘D` / `⇧⌘D` | `Ctrl+Shift+D` / `Ctrl+Shift+E` |
| 切换至上一 / 下一分屏 | `⌘[` / `⌘]` | `Ctrl+Shift+[` / `Ctrl+Shift+]` |
| 最大化 / 还原当前分屏（Zoom Pane） | `⇧⌘↵` | `Ctrl+Shift+↵` |
| 开启 / 关闭多分屏广播输入 | `⇧⌘I` | `Ctrl+Shift+I` |
| **Hint Mode 屏幕键盘直达（URL / 代码位置 / Pod ID）** | **`⇧⌘Y`** | **`Ctrl+Shift+Y`** |
| **打开 / 关闭指令与 AI Agent 提示词队列** | **`⇧⌘J`** | **`Ctrl+Shift+J`** |
| **展开 / 收起左侧垂直标签栏工作区** | **`⌥⌘S`** | **`Alt+Shift+S`** |
| 屏幕文本检索 | `⌘F` | `Ctrl+Shift+F` |
| 开启 / 关闭实时日志过滤抽屉（TraceId 视图） | `⌘L` | `Ctrl+Shift+L` |
| 打开 / 关闭实时系统监控（内置 `htop`） | `⇧⌘M` | `Ctrl+Shift+M` |
| 打开跨会话可视化命令历史检索 | `⌘R` | `Ctrl+Shift+R` |
| 开启 / 关闭命令块状输出视图（Blocks） | `⇧⌘B` | `Ctrl+Shift+B` |
| 唤起 AI 运维副驾驶 | `⌘I` | `Alt+I` |
| 格式化选中内容（JSON / SQL / 堆栈 / Cron 等） | `⌥⇧F` | `Alt+Shift+F` |
| 脱敏复制选中内容 | `⌥⇧C` | `Alt+Shift+C` |
| 切换自动折行 / 单行横向滚动 | `⌥Z` | `Alt+Z` |
| 导出当前屏幕日志（`.log`） | `⌘S` | `Ctrl+Shift+S` |
| 字体放大 / 缩小 / 还原 | `⌘=` / `⌘-` / `⌘0` | `Ctrl+Shift+=` / `Ctrl+Shift+-` / `Ctrl+0` |
| 打开设置中心 | `⌘,` | `Ctrl+,` |

---

## 十二、`wuji` 命令行工具、一键迁移与私有化同步

除桌面客户端外，WujiTerm 配套提供面向脚本与 AI Agent 的声明式命令行工具 `wuji` 及轻量私有化同步中继服务端 `wuji-sync-server`（修改配置后桌面端实时热更新生效）：

- **`wuji` CLI**：支持一键迁移 **7 款老客户端（Xshell / MobaXterm / FinalShell / SecureCRT / WindTerm / Navicat / OpenSSH）**、以 Stdio 运行内置 **MCP Server**、管理 SSH/跳板机/Windows/VNC/6 引擎数据库/触发器/片段/端口转发/密钥库、生成 **RFC 6238 TOTP 动态口令**、执行 **Telnet / Raw TCP 探测**与无头连通性校验：
  ```bash
  # 1. 从老客户端一键导入主机与数据库连接（支持 --dry-run 预览）
  wuji import ~/Desktop/xshell-sessions/ --dry-run
  wuji import ~/Desktop/navicat-export.ncx --format navicat --group "生产数据库"

  # 2. 启动内置 MCP Server（供 Claude Code / Codex / Cursor / Gemini CLI 调用）
  wuji mcp --read-only --timeout-secs 30

  # 3. 声明式管理并无头校验 SSH / 跳板机 / K8S 自动化流水线
  wuji host list
  wuji host upsert --name "订单服务 Pod" --via bastion-k8s --step "Pod>=>auto:order" --step "shell=>hlog"
  wuji host verify bastion-k8s --timeout-secs 25

  # 4. 查库、生成 TOTP 2FA、网络探测、云同步与直接唤起桌面连接
  wuji db query prod-erp-mssql "SELECT TOP 10 name FROM sys.databases"
  wuji totp bastion-prod
  wuji probe 10.0.20.8 6379
  wuji sync push && wuji open --host win-ad-rdp
  ```
- **`wuji-sync-server`**：轻量级私有化同步与远控中继服务端（支持 Docker 一键部署），同时提供企业内网自主可控的多端加密同步与 4G/5G 公网手机远控 WebSocket 中继穿透。

---

## 下载与安装

当前最新版本：**`v0.6.27`** —— 可直接从 [GitHub Releases (`v0.6.27`)](https://github.com/smxj1314/wuji-term/releases/tag/v0.6.27)、[产品宣传网页](https://smxj1314.github.io/wuji-term/) 或本仓库 [releases/v0.6.27](releases/v0.6.27) 目录下载对应平台的安装包：

| 平台与架构 | 安装包 | 大小 | Release 直链下载 | 仓库直链下载 |
| :--- | :--- | :--- | :--- | :--- |
| **macOS Universal**（Apple Silicon M1/M2/M3/M4 & Intel，macOS 13.0+） | `WujiTerm-0.6.27-macos-universal.dmg` | 46 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.27/WujiTerm-0.6.27-macos-universal.dmg) | [仓库下载](releases/v0.6.27/WujiTerm-0.6.27-macos-universal.dmg) |
| **Linux (`x86_64`)** 桌面版 + CLI + 同步服务端 | `WujiTerm-linux-x86_64.tar.gz` | 30 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.27/WujiTerm-linux-x86_64.tar.gz) | [仓库下载](releases/v0.6.27/WujiTerm-linux-x86_64.tar.gz) |
| **Linux (`x86_64`)** 命令行与私有同步工具 (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-linux-x86_64.tar.gz` | 8.2 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.27/WujiTerm-cli-tools-linux-x86_64.tar.gz) | [仓库下载](releases/v0.6.27/WujiTerm-cli-tools-linux-x86_64.tar.gz) |
| **Linux (`aarch64` / ARM64)** 桌面版 + CLI + 同步服务端 | `WujiTerm-linux-aarch64.tar.gz` | 29 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.27/WujiTerm-linux-aarch64.tar.gz) | [仓库下载](releases/v0.6.27/WujiTerm-linux-aarch64.tar.gz) |
| **Linux (`aarch64` / ARM64)** 命令行与私有同步工具 (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-linux-aarch64.tar.gz` | 7.7 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.27/WujiTerm-cli-tools-linux-aarch64.tar.gz) | [仓库下载](releases/v0.6.27/WujiTerm-cli-tools-linux-aarch64.tar.gz) |
| **Windows 10 / 11 (`x86_64`)** 桌面绿色免安装版 | `WujiTerm-windows-x86_64.zip` | 18 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.27/WujiTerm-windows-x86_64.zip) | [仓库下载](releases/v0.6.27/WujiTerm-windows-x86_64.zip) |
| **Windows 10 / 11 (`x86_64`)** 命令行与私有同步工具 (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-windows-x86_64.zip` | 6.8 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.27/WujiTerm-cli-tools-windows-x86_64.zip) | [仓库下载](releases/v0.6.27/WujiTerm-cli-tools-windows-x86_64.zip) |

### 安装指引
- **macOS（Apple Silicon M1/M2/M3/M4 & Intel 通用包）**：
  - **方式一：使用 `curl` 命令行下载（推荐，可避免浏览器隔离标记导致的拦截）**：
    ```bash
    curl -fL -o ~/Downloads/WujiTerm-0.6.27-macos-universal.dmg \
      https://github.com/smxj1314/wuji-term/releases/download/v0.6.27/WujiTerm-0.6.27-macos-universal.dmg && \
      open ~/Downloads/WujiTerm-0.6.27-macos-universal.dmg
    ```
    执行后会自动下载并打开安装包，将 `WujiTerm.app` 拖入 `Applications` 文件夹即可正常启动（应用包内已包含 `wuji` CLI 与 `wuji-sync-server`）。
  - **方式二：浏览器下载安装包**：
    - 下载 `WujiTerm-0.6.27-macos-universal.dmg`，双击打开并将 `WujiTerm.app` 拖入 `Applications` 文件夹。
  - **macOS 首次打开提示「已损坏」或「无法验证开发者」的解决方法**：
    - 将 `WujiTerm.app` 拖入 `Applications` 文件夹后，在终端执行以下命令清除浏览器隔离属性即可正常打开：
      ```bash
      xattr -dr com.apple.quarantine /Applications/WujiTerm.app
      ```
    - 若仅提示「无法验证开发者」（未提示「已损坏」），也可前往 **系统设置 → 隐私与安全性**，在页面底部点击 **「仍要打开」**。
- **Linux（`x86_64` / `aarch64` ARM64）**：
  - 桌面端：下载对应架构的 `.tar.gz`，解压后执行 `./install.sh`（默认安装至 `~/.local/bin` 并注册桌面入口与图标），或直接运行 `bin/wujiterm`。
  - 命令行与私有同步工具：下载对应架构的 `WujiTerm-cli-tools-linux-*.tar.gz`（包含 `wuji` 与 `wuji-sync-server`）。
- **Windows 10 / 11（`x86_64` 绿色免安装包）**：
  - 桌面端：下载 `WujiTerm-windows-x86_64.zip`，解压至任意固定目录（如 `D:\Apps\WujiTerm`），双击运行 `wujiterm.exe` 即可使用，无需管理员权限；首次运行如遇 Windows SmartScreen 提示，点击「更多信息」→「仍要运行」即可。
  - 命令行与私有同步工具：下载 `WujiTerm-cli-tools-windows-x86_64.zip`（包含 `wuji.exe` 与 `wuji-sync-server.exe`）。
- **完整性校验（SHA-256）**：
  - 完整校验文件见 [SHA256SUMS.txt](releases/v0.6.27/SHA256SUMS.txt)：
    - `WujiTerm-0.6.27-macos-universal.dmg`：`cd206e1c89abb735a0065c0ecd536acb40cdda43ffa153b9130483a3e5e5182c`
    - `WujiTerm-linux-x86_64.tar.gz`：`ea5b20d2be5c9e926d2a2660af82cb19ccfefa1046127b1f1a144265bd836f9f`
    - `WujiTerm-cli-tools-linux-x86_64.tar.gz`：`aa393adbd941e3226d9cee12c32a96b4b8981b320a85dd16c2a777e4c9c4ec8b`
    - `WujiTerm-linux-aarch64.tar.gz`：`14861721c3f6571c6ac8ce4cd87442bb2b7f5b9d24dbd7da2eab77e59f353b02`
    - `WujiTerm-cli-tools-linux-aarch64.tar.gz`：`94fbb72f9369184779a415682e4ef5bf670bb38cb31fba8cc8574afed712d64f`
    - `WujiTerm-windows-x86_64.zip`：`a19cb3a86ab615aed65d46fdca3715a14af63214759d515b7a0ce38a91f47a26`
    - `WujiTerm-cli-tools-windows-x86_64.zip`：`8f3b83a22c121fa6243677faee7a3bde6beafe21d8f8ab737d37a2bc177dbfbe`

---

## 开源协议

本项目基于 [MIT License](https://opensource.org/licenses/MIT) 许可协议。欢迎提交 Issue、功能建议与使用反馈！
