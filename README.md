<div align="center">

<img src="docs/images/logo.png" width="128" height="128" alt="WujiTerm Logo" />

# WujiTerm（无极终端）

**面向现代研发、运维与 SRE 的下一代高性能智能终端与一体化运维工作台**

*告别多工具反复切换，一站式整合原生 GPU 终端、多层堡垒机与 K8S 自动化、Hint 键盘直达与 AI Agent 提示词队列、代码跳转与防乱码批量粘贴、离线本地大模型 AI 副驾驶、备忘录工作台、SQL & Redis 数据工作台、Windows RDP / 跨平台 VNC / WebRTC 远程桌面与手机扫码远控、免权限用户态 VPN、原生 SFTP 与端到端加密多端同步*

[![Release](https://img.shields.io/badge/Release-v0.6.20-F59E0B?style=flat-square)](https://github.com/smxj1314/wuji-term/releases/tag/v0.6.20)
[![Platform](https://img.shields.io/badge/Platform-macOS%20Universal%20%7C%20Linux%20x86__64%2FARM64%20%7C%20Windows%20x86__64-0EA5E9?style=flat-square)](https://github.com/smxj1314/wuji-term/releases/latest)
[![Experience](https://img.shields.io/badge/Experience-原生极速%20%7C%20高帧率流畅-10B981?style=flat-square)](#为什么选择-wujiterm)
[![Security](https://img.shields.io/badge/Security-Touch%20ID%20安全锁%20%7C%20离线本地%20AI%20%7C%20加密同步-6366F1?style=flat-square)](#十一视觉定制安全锁四档自动更新与加密多端同步)
[![License](https://img.shields.io/badge/License-MIT-64748B?style=flat-square)](#开源协议)

**简体中文** | **[English](README_EN.md)**

[产品亮点](#为什么选择-wujiterm) · [16 款终端对比](#对标市面-16-款主流付费与免费终端横向对比矩阵) · [界面一览](#界面一览) · [全量功能详解](#全量核心功能与特色详解) · [快捷键速查](#常用快捷键速查) · [命令行工具](#十二wuji-命令行工具与私有化同步) · [下载安装](#下载与安装)

</div>

---

## 为什么选择 WujiTerm？

在真实的研发与线上排障现场，工程师通常要在 **SSH 终端、跳板机登录脚本、日志分析工具、JSON/SQL 格式化网站、Diff 对比工具、数据库客户端、Redis 客户端、RDP/VNC/远程桌面软件、公司 VPN 客户端、SFTP 工具、备忘录、本地 AI 问答客户端** 之间反复切换。工具割裂不仅打断排障思路，面对海量业务日志刷屏或粘贴大段脚本时也常常卡顿、掉帧、乱码甚至内存暴涨。

**WujiTerm（无极终端）** 专为高频研发、DevOps 与 SRE 打造，是一款跨平台原生高性能桌面终端与一体化工程工作台——覆盖 **macOS（Apple Silicon & Intel）、Linux（x86_64 & ARM64）与 Windows 10/11**，启动迅速、内存占用极低、海量日志刷屏依然丝滑顺畅，将终端交互、运维排障、AI 辅助、数据库、远程桌面、手机远控与安全同步浓缩进同一个清爽高效的界面中：

| 核心场景 | 传统多工具拼装体验 | WujiTerm（无极终端） |
| :--- | :--- | :--- |
| **高吞吐日志与流畅度** | 日志刷屏易卡顿、掉帧、发热耗电 | **原生 GPU 硬件加速渲染（零 WebView）**，高吞吐日志顺滑流畅，静置极低能耗 |
| **现代键盘与 Agent 效率** | 鼠标反复拖选路径/URL，多任务并行难以排队 | **Hint Mode 屏幕键盘直达 + AI Agent 提示词队列 + OSC 9;4 实时进度条 + 左侧垂直标签工作区 + 代码一键跳转 IDE + 防乱码高速批量粘贴** |
| **多层堡垒机 & K8S 登录** | 每次手动挑节点、输密码、选 Pod 序号、敲日志命令 | **可复用跳板机继承 + 自动登录流水线 + 智能优选 Running 容器** |
| **线上日志排障与监控** | 肉眼翻屏、全屏 `grep` 断流、无 `htop` 难以看负载 | **日志高亮 + 不断流 `TraceId` 过滤抽屉 + 8 大格式解析 + 双栏 Diff + 命令块 Blocks + 内置可视化 `htop` 监控** |
| **排障沉淀与备忘录** | 报错日志与截图零散散落聊天记录和本地目录 | **内置备忘录工作台（Memo Studio）**：右键一键收录框选文本（9 种格式自动美化）或窗格/全窗口截图 |
| **AI 副驾驶与隐私安全** | 复制报错切网页问 AI 易泄密，本地模型需另装 Ollama | **云端多模型 + 内置零依赖离线本地大模型引擎（7 大系列 23 款模型一键下载，断网可用）+ 发送前自动脱敏** |
| **数据库与文件运维** | 另装数据库工具 / Redis 工具 / SFTP 客户端 | **原生内置 MySQL / PG / SQL Server / ClickHouse / Redis 工作台 + 纯原生 SFTP v3（含在线编辑）& 穿透容器直传** |
| **Windows / VNC & 手机远控** | 另装 RDP / VNC / 向日葵等软件，内网难穿透 | **标签页内嵌 RDP（含共享盘）/ VNC / WinRM + WebRTC H.264 跨端远程桌面 + 手机扫码/Android 伴侣远控** |
| **企业内网 VPN 接入** | 系统 VPN 劫持全局路由、影响日常上网、需管理员权限 | **免管理员权限纯用户态 L2TP / IPSec VPN + 本地 SOCKS5 代理 + 全资产一键按需穿透** |
| **安全与多端同步** | 明文配置或强绑定第三方云账号 | **Touch ID / 系统安全锁 + 系统钥匙串 / 本地加密保险库 + 生产高危防火墙 + 多云/自建端到端加密同步** |

---

## 对标市面 16 款主流付费与免费终端横向对比矩阵

> 图例：`✅` 原生内置完整支持 · `⚠️` 部分支持（需付费版本 / 插件 / 仅支持基础子集） · `—` 暂不支持或非产品定位

| 终端 / 运维工具 | 授权与收费 | 支持平台 | 渲染与架构 | 主机库 & 跳板机/K8S 自动化 | 日志排障 / Blocks / 监控 / 备忘录 | SFTP & 穿透容器直传 | RDP / VNC / WinRM / WebRTC 远控 | SQL & Redis 工作台 | 免权限用户态 VPN | AI 副驾驶（含离线本地）& 加密同步 |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **WujiTerm（无极终端）** | **免费开源（MIT）** | **macOS / Win / Linux (x64 & ARM64)** | **原生 GPU（零 WebView）** | **✅ 跳板机继承 + K8S 优选 Pod** | **✅ 过滤 / 8格式化 / Diff / Blocks / `htop` / 备忘录 / Hint / 队列** | **✅ 原生 SFTP v3 + 穿透容器直传 (`rz/sz`)** | **✅ RDP（共享盘）+ VNC + WinRM + WebRTC/手机扫码远控** | **✅ MySQL / PG / MSSQL / CK / Redis** | **✅ L2TP / IPSec + SOCKS5 按需穿透** | **✅ 云端多模型 + 内置离线本地 LLM + 多后端 E2EE** |
| **Termius** | 商业订阅（付费解锁同步/SFTP/AI） | macOS / Win / Linux / 移动 | Electron | ⚠️ 主机库 + 基础 Snippet | — | ⚠️ SFTP（付费） | — | — | — | ⚠️ 绑定官方云同步 & 付费 AI |
| **Xshell + Xftp** | 商业付费（个人家庭有限免费） | 仅 Windows | 原生 Win32 | ⚠️ 会话管理 + 脚本自动化 | ⚠️ 基础高亮 | ⚠️ 需搭配独立 Xftp | — | — | — | — |
| **SecureCRT** | 商业付费（买断 / 订阅） | macOS / Win / Linux | 原生 C++ / Qt | ⚠️ 会话管理 + 脚本自动化 | ⚠️ 关键字高亮 | ⚠️ 基础 SFTP 标签 | — | — | — | — |
| **MobaXterm** | 商业付费（免费版限 12 会话） | 仅 Windows | 原生 Win32 | ⚠️ 会话管理 + 宏 | ⚠️ 关键字高亮 | ✅ 内置 SFTP | ⚠️ RDP / VNC（无 WinRM） | — | — | — |
| **FinalShell** | 免费 / 高级版付费 | macOS / Win / Linux | Java（内存占用较高） | ⚠️ 主机库 + 基础跳转 | ⚠️ 系统资源监控 | ✅ 内置 SFTP | ⚠️ 仅高级版 RDP | — | — | ⚠️ 付费官方云同步 |
| **Royal TS / TSX** | 商业付费（免费版限 10 连接） | macOS / Win | 原生（插件架构） | ⚠️ 资产管理 | — | ⚠️ 需插件 | ✅ RDP / VNC（插件） | — | — | ⚠️ 依赖第三方网盘文档 |
| **Warp** | 免费 / Pro 商业订阅 | macOS / Win / Linux | 原生 GPU | — | ⚠️ Blocks（无日志过滤/监控） | — | — | — | — | ⚠️ 付费云端 AI + 账号云同步 |
| **WindTerm** | 免费闭源（商用受限） | macOS / Win / Linux | 原生 C++ / Qt | ⚠️ 会话库 + 基础自动补全 | ⚠️ 基础资源监控 | ✅ SFTP / Zmodem | — | — | — | — |
| **Tabby** | 免费开源（MIT） | macOS / Win / Linux | Electron | ⚠️ 主机库 + 插件扩展 | — | ✅ SFTP / Zmodem | — | — | — | ⚠️ 需第三方同步插件 |
| **Electerm** | 免费开源（MIT） | macOS / Win / Linux | Electron | ⚠️ 书签 + 基础快速命令 | — | ✅ SFTP / Zmodem | ⚠️ 基础 RDP / VNC | — | — | ⚠️ 基础 AI + Gist 同步 |
| **iTerm2** | 免费开源（GPL） | 仅 macOS | 原生 Metal | ⚠️ Profiles + Triggers | ⚠️ Triggers / 搜索 | ⚠️ 需外挂 Shell 集成 | — | — | — | ⚠️ 可选 AI 插件 |
| **Ghostty** | 免费开源（MIT） | macOS / Linux | 原生 GPU（极致性能） | — | — | — | — | — | — | — |
| **WezTerm** | 免费开源（MIT） | macOS / Win / Linux | 原生 GPU | ⚠️ Lua 配置 SSH / Mux | — | — | — | — | — | — |
| **Alacritty** | 免费开源（Apache-2.0） | macOS / Win / Linux | 原生 GPU（极致轻量） | — | — | — | — | — | — | — |
| **Kitty** | 免费开源（GPL） | macOS / Linux | 原生 GPU | ⚠️ Kitten 扩展 | — | ⚠️ `transfer` Kitten | — | — | — | — |
| **Windows Terminal** | 免费开源（MIT） | 仅 Windows | 原生 DirectX GPU | ⚠️ 基础 JSON Profiles | — | — | — | — | — | — |

> **选型速览**：
> - **对比 Ghostty / WezTerm / Alacritty / Kitty / iTerm2 / Windows Terminal**：WujiTerm 同样坚持**原生 GPU 硬件加速与零 WebView 架构**，并补齐了现代研发运维刚需的跨平台统一主机库、多层堡垒机与 K8S 自动化、排障与备忘录工作台、离线本地 AI 与多端加密同步。
> - **对比 Termius / Xshell / SecureCRT / MobaXterm / FinalShell / Royal TS / Tabby / Electerm**：WujiTerm 彻底摆脱 Electron/Java 内存高占与高昂订阅费，在同一原生客户端内打通 **SSH + K8S 排障 + 实时监控 + 备忘录 + SQL/MSSQL/Redis + 原生 RDP/VNC/WinRM + WebRTC/手机扫码远控 + 免权限用户态 VPN + 离线本地 AI**，一站替代 6–10 个割裂软件。

---

## 界面一览

### 1. 统一主机资产库与跳板机中心（Hosts Vault）
> 一体式沉浸顶栏（窗口控制按钮与标签页合二为一）、左侧连接资产分类与主机分组自由手动排序、网格/列表双视图切换、可复用跳板机继承与多步骤自动化流水线。

<p align="center">
  <img src="docs/images/showcase-vault.jpg" alt="WujiTerm 主机库与跳板机中心" width="96%" />
</p>

### 2. 智能终端、不断流日志过滤与 AI 运维副驾驶
> 支持任意方向嵌套分屏与多窗格广播输入、实时日志语法高亮、底部 `TraceId` 实时日志过滤抽屉，以及右侧 AI 报错根因分析与一键修复面板。

<p align="center">
  <img src="docs/images/showcase-terminal.jpg" alt="WujiTerm 智能终端、实时日志过滤与 AI 运维副驾驶" width="96%" />
</p>

### 3. 内置 SQL / Redis 数据工作台与 SFTP / 容器文件直传
> 在同一应用与标签体系内直接连接 MySQL / PostgreSQL / SQL Server / ClickHouse 与 Redis（带只读护栏与命名空间树），配合右侧原生 SFTP 与穿透式容器文件直传抽屉，实现排障、查库、导日志一站式闭环。

<p align="center">
  <img src="docs/images/showcase-data-studio.jpg" alt="WujiTerm 内置 SQL 与 Redis 数据工作台及文件传输" width="96%" />
</p>

---

## 全量核心功能与特色详解

### 一、流畅终端体验与一体式现代桌面设计

- **极速流畅与超低功耗**
  - 原生 GPU 硬件加速渲染，完整支持 24-bit 真彩色、Kitty 键盘协议与中英文宽字符精准居中对齐，面对海量日志输出依然保持丝滑流畅；窗口静置时极低资源占用，告别后台发热与耗电。
- **一体式沉浸顶栏（macOS / Windows / Linux 全平台优化）**
  - **macOS**：红黄绿原生窗口控制按钮与顶部主机标签栏融为同一行，进入系统原生全屏时自动收起左侧间距。
  - **Windows**：将传统标题栏、菜单栏与标签栏精简合并为单行一体式顶栏——最左侧提供紧凑 `☰` 多级级联菜单，最右侧内嵌 `─ / □ / ✕` 窗口控制按钮，完整保留系统圆角阴影、八方向边缘缩放与分屏贴靠。
  - **Linux (`x86_64` & `aarch64`)**：原生桌面入口集成，支持单实例参数转发与最小化自动唤起。
  - 顶栏空白区域支持**按住直接拖动窗口**与**双击最大化 / 还原**。
- **系统状态栏 / 托盘快速驻留与远控直达**
  - **macOS 顶部菜单栏**采用自适应明暗的单色模板图标，**Windows 系统托盘**提供原生托盘图标与在线状态指示；实时汇总全部活跃连接（终端、数据库、RDP/VNC/WujiRemote 远程桌面、VPN 隧道与端口转发），支持一键聚焦会话、断开连接、快捷开启远程控制或新建本地终端，设置中可实时开关无需重启。
- **多模式标签页、左侧垂直工作区与高度可定制工具栏**
  - **顶部 3 种标签栏布局 + 双密度切换**：单行横向滑动、末尾 `▾ 更多 (N)` 折叠下拉（自动保持当前会话可见）、多行平铺全部可见；支持**宽松 / 紧凑**双密度、标签固定防误关与拖拽重排。
  - **顶栏 `+` 按钮双模式交互**：左击默认打开本地终端（可自定义为一键直连任意指定主机），**右击 `+` 随时弹出带实时搜索的完整主机列表**。
  - **工具栏风格与状态栏指标自由定制**：功能按钮支持**仅图标 / 仅文字 / 图标+文字**三种风格，顶部工具栏按钮与底部状态栏指标均可逐项自由显隐。
- **工作区会话自动持久化与恢复**
  - 自动保存当前打开的标签页、嵌套分屏树结构、工作目录与窗口尺寸，下次重启无缝恢复工作现场。
- **超长日志双模式、嵌套分屏与 30 项全量快捷键录制**
  - **自动折行 / 单行横向滚动一键切换（`⌥Z` / `Alt+Z`）**，支持触控板横滑与 `Shift + 滚轮`。
  - **IDE 级鼠标交互**：点击命令行任意位置精准定位光标、双击选词、三击选行、选中自动复制（可开关）、`⌘/Ctrl + 单击` 直接打开 URL 或跳转本地代码编辑器。
  - 任意层级嵌套分屏、单窗格临时最大化（Zoom Pane）、多窗格同步广播输入（Broadcast Input）。
  - **全局命令面板（`⌘P` / `Ctrl+Shift+P`）**、**可视化自定义右键菜单**与 **30 项全量快捷键实时录制中心**（含冲突检测与一键覆盖）。

---

### 二、新一代终端效率套件（键盘直达 · Agent 队列 · 代码跳转 · 高速批量粘贴）

- **Hint Mode 屏幕键盘直达（`⇧⌘Y` / `Ctrl+Shift+Y`）**
  - 一键扫描终端可见视口中的 **URL、源代码 `file:line` 位置、文件路径、IPv4 地址、Git Commit Hash、UUID 与 K8S Pod ID**，直接在画面叠加层生成主键盘区无前缀键帽标签，全键盘零鼠标完成复制、粘贴、浏览器打开或 IDE 代码跳转。
- **指令与 AI Agent 提示词队列（`⇧⌘J` / `Ctrl+Shift+J`）**
  - 专为长耗时运维命令与终端内 AI 编程 Agent（如 Claude Code、Codex、OpenCode、Gemini CLI 等）打造的会话级先进先出（FIFO）队列。
  - 自动监听终端提示符就绪信号（OSC 133）或可配置的终端静默超时，上一条任务完成后自动派发下一条指令/提示词，彻底解放守屏等待。
- **AI Agent 实时状态感知 & 原生任务进度条（OSC 9;4）**
  - 自动识别各标签页内正在运行的 AI 编程 Agent 与标准 `OSC 9;4` 实时进度条；后台标签页任务完成时自动高亮未读徽标并发送原生桌面通知。
- **左侧垂直标签栏工作区（`⌥⌘S` / `Alt+Shift+S`）**
  - 可折叠的左侧垂直工作区导览栏，一屏总览全部活跃会话的当前目录（CWD）、AI Agent 状态徽章、实时进度条、提示词队列计数、分屏数与快捷操作。
- **终端输出代码位置一键跳转（Code Jump）**
  - 智能识别终端输出与异常堆栈中的代码路径及行列号（如 `src/main.rs:42:10`、Java 类名与行号等），鼠标悬停实时高亮，`⌘/Ctrl + 单击` 直接在 **IntelliJ IDEA、VS Code、Cursor、Zed、GoLand、PyCharm、WebStorm、RustRover 或自定义编辑器** 中精准定位打开，支持多仓库快速索引。
- **高速防乱码批量粘贴引擎（Batch Paste）**
  - 彻底根治向远端 SSH / 堡垒机 / Zsh 粘贴大段脚本时的内核缓冲溢出、丢字乱码、回显风暴与 stdin 抢占问题：
    1. **自适应分块流控**：按 UTF-8 安全边界分块，基于远端回显动态调节节奏；
    2. **原子极速直传（Turbo）**：通过无回显 Base64 通道一次性安全注入执行，绕过 Zsh 插件卡顿；
    3. **安全逐行模式**：智能解析反斜杠续行、引号、`<<EOF` Heredoc 与 `if/for/while` 逻辑块，逐条等待提示符就绪后下发，支持随时暂停、继续或 `Ctrl+C` 安全中止。

---

### 三、主机资产库与多层堡垒机 / K8S 自动化流水线

- **全类型连接资产统一纳管**
  - 统一管理 **SSH 远程主机、堡垒机/跳板机、自动化跳转主机、本地 Shell（自动发现本地可用终端）、Windows Server（RDP / WinRM / OpenSSH）、跨平台 VNC、WujiRemote 远程桌面、MySQL / PostgreSQL / SQL Server / ClickHouse 数据库、Redis 缓存主机、内置用户态 VPN 隧道以及工作台备忘录**，并自动实时聚合本地 `~/.ssh/config` 别名。
- **可复用跳板机继承 & 前置 VPN 按需联动**
  - 开启「**可作为跳板机复用**」后，下游内网机器与 K8S 容器一键勾选关联即可**自动继承账号、加密口令与前置登录步骤**，同时支持**跳板机内跳转**与 **SSH 隧道跳转（`-J`）**两种模式。
  - 任意 SSH、本地终端、Windows/VNC 与数据库主机均可直接绑定**前置用户态 VPN**（并支持再叠加 SSH 堡垒机实现双层穿透），点击主机卡片自动拉起对应 VPN 通道并直连目标服务。
- **可视化自动跳转与动态 K8S 容器优选**
  - 可视化步骤列表支持编排自动登录、交互菜单选择、**发送前等待延迟**（如 `1000ms`）与登录后自动执行命令（如自动进 Pod 执行 `hlog`）。
  - **智能动态匹配 `auto:服务名|兜底序号`**：自动识别堡垒机/K8S 交互菜单，按服务名动态定位并**优先选择 `Running` 状态的健康容器**，彻底告别发版重启后 Pod 序号变化导致的登录失败。
  - **全平台提示符智能兼容 & 快捷指令联动**：等待规则填 `shell` 即可自动兼容 macOS、Linux、Windows 各类提示符；填 `立即`/`now` 无等待直发；指令框可直接下拉选取「快捷指令库」。
- **灵活资产视图、分组与全维度手动排序**
  - 支持**卡片网格（Grid）与紧凑列表（List）双视图**、5 种排序方式、左侧导航一键折叠、多级目录分组（如 `生产环境/订单服务`）与折叠状态记忆；左侧「连接资产」分类与「主机分组」均支持拖拽、微调按钮与右键置顶/置底排序。
- **生产级高可用保障**
  - 主机级 **`PROD` 生产环境警示标识**、**断线自动重连**（带倒计时与取消）、**防踢心跳保活**，以及可配置的启动默认行为。

---

### 四、研发与 SRE 专属排障工作台

- **智能终端：命令块状输出（Blocks）与多行输入栏**
  - **命令块状输出（`⇧⌘B` / `Ctrl+Shift+B`）**：将每次命令与对应输出自动切分为独立区块，支持单块一键复制、脱敏复制、块内过滤、折叠浏览与错误块一键召唤 AI 诊断。
  - **多行智能输入栏**：支持鼠标点击定位编辑、多行长命令编排、指令片段/历史/远端路径自动补全，以及跨会话历史命令可视化全文检索（`⌘R` / `Ctrl+Shift+R`）。
- **内置实时系统监控抽屉（可视化 `htop`）**
  - 一键呼出（`⇧⌘M` / `Ctrl+Shift+M`）远端主机或本机的实时监控抽屉：展示 **CPU 实时趋势折线图、内存与 Swap 占用、负载与运行时长、磁盘挂载空间，以及可按 CPU / 内存 / PID 排序、筛选并带安全确认 `Kill` 的实时进程表**。
  - 当远端精简容器未安装 `htop` 时自动浮现引导条，支持**一键启动零依赖、免安装、零落盘的终端内置彩色 `htop`**（兼容 Ubuntu / CentOS / Alpine / K8S Pod / macOS）。
- **实时日志语法高亮 & 不断流 `TraceId` 日志过滤抽屉**
  - 自动高亮时间戳、`INFO / WARN / ERROR / FATAL`、Java 类名行号、JSON 键值、SQL 关键字、URL 与耗时，智能避让 `vim` / `htop` / `ls --color`。
  - 底部过滤抽屉（`⌘L` / `Ctrl+Shift+L`）可在 `tail -f` / `kubectl logs -f` 持续刷屏时实时按 `TraceId`、关键词或正则抽取匹配日志，支持 `±N` 行上下文展示且底层日志全程不断流。
- **自定义输出触发器（Output Triggers）**
  - 实时监听终端输出，命中正则后自动触发自定义高亮、桌面弹窗通知或自动回复指令（带冷却防抖与高危二次确认闸门）。
- **右键一键 8 大高频格式解析 + 自定义格式化脚本**
  - 框选任意内容即可一键美化分析：**JSON、SQL（含 `?` 参数自动还原）、Java/K8S 堆栈提纯、Cron 表达式（Linux 5 位 & Spring 6 位未来 5 次推演）、Unix 时间戳双向转换、JWT 解码校验、URL Query 表格拆解、Base64 编解码**，并支持零代码链式规则或挂载本地脚本。
- **双栏报文 Diff 对比器 & 敏感信息一键脱敏复制**
  - 支持将选中文本设为 Diff A 与任意新输出并排对比（支持 **JSON 按 Key 排序去噪对比**、SQL 规范化对比与行级文本差异）。
  - 脱敏复制（`⌥⇧C` / `Alt+Shift+C`）自动掩码手机号、身份证、邮箱、银行卡、Token、密码与内网 IP。
- **参数化快捷指令库 & 内置 SRE 应急诊断箱**
  - 支持 `{{param:默认值}}` 模板（自动预填当前选中文本），内置 **Java（CPU / 死锁 / GC）、Linux（网络 / 端口 / 磁盘 IO）、K8S（Pod / Events）** 应急诊断箱。

---

### 五、备忘录工作台（Memo Studio）与终端右键一键收录

- **独立备忘录资产中心**
  - 在主机库侧边栏、顶部菜单栏与全局命令面板中随时直达，支持主动新建、分类标签、置顶、全文检索、按文本格式筛选与一键导出文件。
- **终端框选文本一键收录 & 9 大格式排版引擎**
  - 在任意终端框选内容（支持跨滚动缓冲区完整提取）右击即可「**添加选中内容至备忘录**」，自动识别 **Markdown、纯文本、JSON、YAML、XML/HTML、SQL、TOML/配置、Shell/代码、日志/堆栈** 9 种格式，内置缩进美化、单行压缩、JSON 键名排序、SQL `?` 参数代入、Markdown 表格对齐、编辑/分栏/预览三模式、一键脱敏、Unicode 还原、行去重排序及撤销格式化。
- **终端一键离屏截图收录**
  - 右击「**添加截图至备忘录**」自动隐去右键菜单并截取当前终端窗格或整个应用窗口，内置缩略图画廊与大图灯箱预览（Lightbox），排障现场留档一步到位。

---

### 六、AI 运维副驾驶 & 零依赖离线本地大模型引擎

- **内置纯原生离线本地大模型（免装 Ollama · 断网可用）**
  - 应用内置本地 GGUF 推理引擎，初始安装零额外体积负担（默认 0 B）；需要时在设置中心即可从持续热更新的云端模型库一键下载并断点续传（中文环境自动优选 ModelScope 镜像、英文环境优选 HuggingFace）。
  - 覆盖 **7 大主流开源系列、23 款轻量本地模型**：**Qwen2.5-Coder（运维/Shell 专精）、Qwen3、DeepSeek-R1（推理）、Meta Llama 3、Google Gemma 3、Microsoft Phi-4、SmolLM2**，从 0.5B（约 469 MB，2 GB 内存即可运行）到 14B 全档位覆盖，涉密内网或离线环境 100% 本地推理、数据绝不出本机。
- **主流云端大模型一键接入**
  - 内置 **DeepSeek、通义千问（Qwen）、OpenAI、智谱 GLM、本地 Ollama** 预设，并支持任意兼容 OpenAI 接口的企业私有网关与自定义提示词；API Key 由密钥库加密托管。
- **报错自动感知、自然语言转 Shell 与发送前自动脱敏**
  - 自动发现终端失败命令与异常堆栈并浮现诊断条，一键根因分析与生成修复命令；中文描述运维意图直接生成精准 Shell/K8S 指令；支持发送云端前自动脱敏敏感凭据与隐私字段。

---

### 七、原生 SQL / Redis 数据工作台、内置 SFTP 与隧道管理

- **内置多引擎 SQL 数据库工作台**
  - 直接连接 **MySQL、PostgreSQL、SQL Server（MSSQL `1433`）、ClickHouse**，提供库表结构树、SQL 编辑器、结果集表格与 JSON 单元格美化查看、**结果一键导出 CSV / JSON**、活跃会话与空间诊断查询、命令行直达，以及**只读模式与生产写操作拦截保护**；全面支持 **SSH 堡垒机隧道与前置 VPN 穿透**。
- **内置 Redis 缓存工作台**
  - 按 `:` 自动聚合的**命名空间树形视图**，支持类型/TTL 查看、键值编辑、条件筛选、交互式命令执行、高危清空拦截及 SSH 堡垒机 / VPN 穿透。
- **纯原生内置 SFTP v3 + 穿透堡垒机容器直传**
  - **纯原生 SFTP 侧边抽屉**：不依赖系统外部 `scp`/`sftp` 命令，直接兼容密码认证、私钥、`ssh-agent`、跳板机与前置 VPN；支持流式上传下载、新建目录、重命名、递归删除、修改权限（`chmod`）、主机指纹校验（`known_hosts`），以及**双击远端文件安全临时编辑并自动保存回传**。
  - **穿透式容器文件直传**：面对无直连 SFTP 的多层跳板机与 K8S 容器，直接穿透当前终端通道收发文件（支持高速管道与 `rz`/`sz`），带实时进度条与中止控制。
- **纯原生可视化 SSH 端口转发管理**
  - 集中管理并一键启停本地转发（`-L`）、远程转发（`-R`）与动态 SOCKS5 代理（`-D` IPv4/IPv6），完整支持密码认证主机、跳板机与实时状态监控。

---

### 八、Windows Server 原生运维与跨平台 VNC 远程桌面

- **原生内嵌 RDP 远程桌面标签页（`3389`）**
  - 在应用标签页内流畅操控 Windows 远程桌面，完整支持 **CredSSP（NLA）与域账号认证**、**动态自适应窗口分辨率 / 固定分辨率切换**、`Ctrl+Alt+Del`、双向剪贴板同步与**只读监看模式（View-Only）**。
  - **零额外端口双向文件传输**：支持**剪贴板直接复制粘贴与拖拽传文件**（实时进度条），以及将本机目录映射为远端「此电脑」共享盘（`\\tsclient\WujiShare`），互通文件双向即时可见。
- **跨平台 VNC 远程桌面（`5900+` 或 `:1` 显示号）**
  - 原生兼容 **Linux（TigerVNC / x11vnc）、Windows（TightVNC / UltraVNC / RealVNC）、KVM / QEMU 虚拟化宿主机控制台及 macOS 屏幕共享（ARD）**，支持自适应缩放、共享会话、双向剪贴板与只读监看。
- **免装插件 WinRM 交互式终端（`5985` / `5986`）& Windows OpenSSH 增强**
  - 原生支持 NTLM 加密会话通道（开箱兼容默认禁止明文传输的 Windows Server），直接桥接远程 PowerShell / CMD；Windows OpenSSH 支持 PowerShell / `pwsh` / CMD 切换与多盘符文件树（`C:\` / `D:\`）。
  - 全协议均支持**绑定 SSH 堡垒机隧道与前置用户态 VPN（可双层叠加穿透）**。

---

### 九、手机扫码远程控制 & WujiRemote 跨端超低延迟远程桌面

- **手机扫码远程控制桌面终端**
  - 桌面端内置离线可用的 Web 服务，在「远程控制」弹窗或系统菜单一键开启并生成二维码，手机浏览器扫码即连，实时接管或协同操控任意桌面终端会话。
  - 支持 **128 KB 历史输出自动回放**、实时终端流同步、手机端专属快捷控制键栏（`Ctrl` / `Esc` / `Tab` / 方向键）与指令片段抽屉；**手机端输入的命令同样受桌面端高危命令安全护栏保护**。
  - **双模公网穿透**：支持基于 **WebRTC P2P 打洞直连**（经 Cloudflare 信令握手后全流量端到端直传，零字节经过服务器）以及通过自建 `wuji-sync-server` 进行 **WebSocket 中继穿透**，4G/5G 外网免端口映射随手救急。
- **WujiRemote 跨端超低延迟远程桌面（WebRTC + H.264）**
  - 内置类 UU 远程 / 向日葵的跨平台图形远程桌面串流能力（支持 macOS ScreenCaptureKit、Windows 与 Linux 采集），采用 **9 位设备码 + 6 位访问密码** 便捷连接。
  - 支持 **PC 对 PC 标签页原生内嵌控制** 与 **浏览器 Web 控制端直连**，提供多显示器切换、画质档位调节、系统组合键发送、远程锁屏以及实时 FPS / RTT 网络遥测。
- **Android 配套伴侣客户端**
  - 项目同步配套独立 Android 客户端，扫码或输入设备码即可在手机上流畅操作电脑终端与远程桌面。

---

### 十、免管理员权限 · 纯用户态内置 VPN 与按需穿透

- **免 Root / 管理员权限 · 零全局路由污染**
  - 完全在应用内用户态独立运行，不修改系统网卡与全局路由表，**连接公司内网 VPN 的同时完全不影响本机日常上网与其他代理分流规则**。
  - 原生支持 **L2TP** 与 **L2TP over IPSec（预共享密钥 PSK）**，兼容 PAP / CHAP / MS-CHAPv2 认证；内置**鉴权失败自动熔断保护**防域账号误锁，内置**直连 DNS 解析器**自动绕过本地 Fake-IP 污染。
- **全屏 VPN 实时工作台 & 全资产一键穿透**
  - 连接后在顶栏呈现专属实时工作台，实时展示 **SOCKS5 代理地址（默认 `127.0.0.1:1080`）、内网 IP / 网关、在线时长、实时上下行流量**及可检索筛选的连接/转发日志控制台，支持一键复制环境变量或打开已注入代理的本地终端。
  - 主机库内所有 **SSH、本地终端、Windows（RDP / VNC / WinRM / OpenSSH）及数据库 / Redis** 均可一键绑定前置 VPN，点击主机自动拨号连通。

---

### 十一、视觉定制、安全锁、四档自动更新与加密多端同步

- **个性化视觉定制与精细排版**
  - **自定义背景图片与毛玻璃柔化**：支持 `.png / .jpg / .jpeg / .webp / .gif / .bmp`，提供 `3% ~ 100%` 不透明度滑块与文字清晰度实时预览、毛玻璃模糊度（`0px / 4px / 10px / 20px`）、4 种缩放模式及全局沉浸 / 仅终端两种作用范围。
  - **20+ 精品配色与白天/夜晚自适应**（支持自定义 16 色调色板）、精细字体排版（首选/备用字体、连字、字重、行间距与最低对比度护眼提亮）及**简体中文 / English** 实时双语切换。
- **主机库增强安全锁 & 双模式密钥库**
  - **主机库安全锁**：支持 **系统生物识别 / 系统认证**（macOS Touch ID / Apple Watch、Windows 凭据认证、Linux Polkit）或**独立自定义主密码**（21 万次 PBKDF2-HMAC-SHA256），可按「仅首次打开 / 每次进入 / 超时自动重锁」三种策略守卫连接资产。
  - **双模式密钥库**：默认依托系统钥匙串（macOS Keychain / Windows 凭据管理器 / Linux Secret Service），也可选用主密码保护的本地加密保险库，配置文件零明文密码。
- **生产高危命令防火墙 & 全自动会话录像审计**
  - 按回车前实时拦截 `rm -rf`、无 `WHERE` 的 `DELETE / UPDATE`、`DROP TABLE`、`kubectl delete`、`FLUSHALL` 等高危指令（涵盖桌面端与手机远控输入）并强制二次确认。
  - 自动归档 `.log` 文本日志与可回放 `.cast` 录像，支持跨会话历史命令检索与按天自动清理。
- **四档智能自动更新**
  - 支持 **不检查更新 / 仅检查提示 / 检查并自动下载（默认）/ 自动下载并升级** 4 档策略，应用启动 3 分钟后静默首检、此后每 4 小时定时检查（零轮询开销）。
  - 提供流式分块下载实时进度条、SHA-256 完整性校验、Markdown 富文本更新日志展示，以及升级就绪后顶栏一键「重启切换新版本」。
- **端到端加密备份与多端云同步**
  - 支持一键导出/导入高强度加密备份包；支持 **GitHub Gist、GitLab Snippet、WebDAV（坚果云 / Nextcloud）、iCloud / OneDrive 共享目录及自建私有同步服务端**，本地加密后上传并支持三方智能合并，macOS / Linux / Windows 无缝同步。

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

## 十二、`wuji` 命令行工具与私有化同步

除桌面客户端外，WujiTerm 还配套提供面向脚本与 AI Agent 的声明式命令行管理工具，以及集成了**端到端加密同步 + 手机远控公网中继**的轻量级私有化服务端（修改配置后桌面端实时热更新生效）：

- **`wuji` CLI**：支持通过命令行或原子化 JSON 批量配置（`wuji apply`）管理 SSH 主机、跳板机流水线、Windows（RDP/WinRM/OpenSSH）、VNC、数据库（MySQL/PG/SQL Server/ClickHouse/Redis）、用户态 VPN、钥匙串密钥、触发器、快捷指令、端口转发与云同步，并支持无头闭环连通性校验：
  ```bash
  # 管理与无头验证 SSH / 跳板机 / K8S 自动化流水线
  wuji host list
  wuji host upsert --name "订单服务 Pod" --via bastion-k8s --step "Pod>=>auto:order" --step "shell=>hlog"
  wuji host verify bastion-k8s --timeout-secs 25

  # 配置并验证内置用户态 VPN、Windows RDP/WinRM、VNC 与数据库/Redis
  wuji vpn upsert --id corp-vpn --type l2tp-ipsec --server vpn.example.com --user ops --socks-port 1080
  wuji vpn verify corp-vpn
  wuji win ping win-ad-rdp
  wuji vnc ping kvm-console-01
  wuji db query prod-erp-mssql "SELECT TOP 10 name FROM sys.databases"

  # 触发加密云同步或直接唤起客户端连接指定资产
  wuji sync push
  wuji open --host win-ad-rdp
  ```
- **`wuji-sync-server`**：轻量级私有化同步与远控中继服务端（支持 Docker 一键部署），同时提供企业内网自主可控的多端加密同步与 4G/5G 公网手机远控 WebSocket 中继穿透。

---

## 下载与安装

当前最新版本：**`v0.6.20`** —— 可直接从 [GitHub Releases (`v0.6.20`)](https://github.com/smxj1314/wuji-term/releases/tag/v0.6.20) 或本仓库 [releases/v0.6.20](releases/v0.6.20) 目录下载对应平台的安装包：

| 平台与架构 | 安装包 | 大小 | Release 直链下载 | 仓库直链下载 |
| :--- | :--- | :--- | :--- | :--- |
| **macOS Universal**（Apple Silicon M1/M2/M3/M4 & Intel，macOS 13.0+） | `WujiTerm-0.6.20-macos-universal.dmg` | 43 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.20/WujiTerm-0.6.20-macos-universal.dmg) | [仓库下载](releases/v0.6.20/WujiTerm-0.6.20-macos-universal.dmg) |
| **Linux (`x86_64`)** 桌面版 + CLI + 同步服务端 | `WujiTerm-linux-x86_64.tar.gz` | 28 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.20/WujiTerm-linux-x86_64.tar.gz) | [仓库下载](releases/v0.6.20/WujiTerm-linux-x86_64.tar.gz) |
| **Linux (`x86_64`)** 命令行与私有同步工具 (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-linux-x86_64.tar.gz` | 6.8 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.20/WujiTerm-cli-tools-linux-x86_64.tar.gz) | [仓库下载](releases/v0.6.20/WujiTerm-cli-tools-linux-x86_64.tar.gz) |
| **Linux (`aarch64` / ARM64)** 桌面版 + CLI + 同步服务端 | `WujiTerm-linux-aarch64.tar.gz` | 26 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.20/WujiTerm-linux-aarch64.tar.gz) | [仓库下载](releases/v0.6.20/WujiTerm-linux-aarch64.tar.gz) |
| **Linux (`aarch64` / ARM64)** 命令行与私有同步工具 (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-linux-aarch64.tar.gz` | 6.4 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.20/WujiTerm-cli-tools-linux-aarch64.tar.gz) | [仓库下载](releases/v0.6.20/WujiTerm-cli-tools-linux-aarch64.tar.gz) |
| **Windows 10 / 11 (`x86_64`)** 桌面绿色免安装版 | `WujiTerm-windows-x86_64.zip` | 17 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.20/WujiTerm-windows-x86_64.zip) | [仓库下载](releases/v0.6.20/WujiTerm-windows-x86_64.zip) |
| **Windows 10 / 11 (`x86_64`)** 命令行与私有同步工具 (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-windows-x86_64.zip` | 5.9 MB | [Release 下载](https://github.com/smxj1314/wuji-term/releases/download/v0.6.20/WujiTerm-cli-tools-windows-x86_64.zip) | [仓库下载](releases/v0.6.20/WujiTerm-cli-tools-windows-x86_64.zip) |

### 安装指引
- **macOS（Apple Silicon M1/M2/M3/M4 & Intel 通用包）**：
  - **方式一：使用 `curl` 命令行下载（推荐，可避免浏览器隔离标记导致的拦截）**：
    ```bash
    curl -fL -o ~/Downloads/WujiTerm-0.6.20-macos-universal.dmg \
      https://github.com/smxj1314/wuji-term/releases/download/v0.6.20/WujiTerm-0.6.20-macos-universal.dmg && \
      open ~/Downloads/WujiTerm-0.6.20-macos-universal.dmg
    ```
    执行后会自动下载并打开安装包，将 `WujiTerm.app` 拖入 `Applications` 文件夹即可正常启动（应用包内已包含 `wuji` CLI 与 `wuji-sync-server`）。
  - **方式二：浏览器下载安装包**：
    - 下载 `WujiTerm-0.6.20-macos-universal.dmg`，双击打开并将 `WujiTerm.app` 拖入 `Applications` 文件夹。
  - **macOS 首次打开提示「已损坏」或「无法验证开发者」的解决方法**：
    - 由于当前 macOS 安装包尚未经过 Apple Developer ID 公证，通过浏览器下载的文件会被系统自动打上隔离标记（`com.apple.quarantine`）。首次打开时可能会被 macOS Gatekeeper 拦截，并提示 **“WujiTerm 已损坏，无法打开，你应该将它移到废纸篓”** 或 **“Apple 无法验证 WujiTerm 是否包含恶意软件 / 无法验证开发者”**（并非安装包损坏）。
    - 将 `WujiTerm.app` 拖入 `Applications` 文件夹后，在终端执行以下命令清除隔离属性即可正常打开：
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
  - 完整校验文件见 [SHA256SUMS.txt](releases/v0.6.20/SHA256SUMS.txt)：
    - `WujiTerm-0.6.20-macos-universal.dmg`：`c2442bc6d13a052fd7821d50a2fa167a35e2ca6e6e772e1ed3a8154eb576e94d`
    - `WujiTerm-linux-x86_64.tar.gz`：`23f74e8db216e3df6d4670bcc33cec0bfc988186288657330f97c003b793e557`
    - `WujiTerm-cli-tools-linux-x86_64.tar.gz`：`f73a41848b05099af5f1bc3677de646e38d27b291edf18d805b01695c24a617a`
    - `WujiTerm-linux-aarch64.tar.gz`：`f5e04f0c75ef10de6b95ef80c9a24b982f03312980d367c72e5fc902af8c3e71`
    - `WujiTerm-cli-tools-linux-aarch64.tar.gz`：`1f91fa78dd6a357ee05e2753540c439e20fe92d47ff58d8bd61f54b8174a94b7`
    - `WujiTerm-windows-x86_64.zip`：`126408fb43775317f0a28c62fdca14e805b4cd0e395c27737015d1532c2c5c59`
    - `WujiTerm-cli-tools-windows-x86_64.zip`：`70b36511fbbcf90ae8a250ce300972afdb1706ef4261e4dcd32ab24b854e803a`

---

## 开源协议

本项目基于 [MIT License](https://opensource.org/licenses/MIT) 许可协议。欢迎提交 Issue、功能建议与使用反馈！
