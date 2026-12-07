<div align="center">

<img src="docs/images/logo.png" width="128" height="128" alt="WujiTerm Logo" />

# WujiTerm

**Next-Generation High-Performance Smart Terminal & All-in-One Engineering Workbench for Developers, DevOps & SREs**

*Unifying Native GPU Terminal, Multi-Hop Bastion & K8S Automation, Keyboard Hint Mode & AI Agent Prompt Queue, IDE Code Jump & Adaptive Batch Paste, Offline Local LLM AI Copilot, Ops Memo Studio, SQL & Redis Data Studio, Native Windows RDP / Cross-Platform VNC / WebRTC Remote Desktop & Mobile QR Control, Zero-Root Userspace VPN, Pure-Native SFTP, and End-to-End Encrypted Cloud Sync*

[![Release](https://img.shields.io/badge/Release-v0.6.26-F59E0B?style=flat-square)](https://github.com/smxj1314/wuji-term/releases/tag/v0.6.26)
[![Platform](https://img.shields.io/badge/Platform-macOS%20Universal%20%7C%20Linux%20x86__64%2FARM64%20%7C%20Windows%20x86__64-0EA5E9?style=flat-square)](https://github.com/smxj1314/wuji-term/releases/latest)
[![Experience](https://img.shields.io/badge/Experience-Native%20Speed%20%7C%20Fluid%20Rendering-10B981?style=flat-square)](#why-wujiterm)
[![Security](https://img.shields.io/badge/Security-Touch%20ID%20Vault%20Lock%20%7C%20Offline%20Local%20AI%20%7C%20E2EE%20Sync-6366F1?style=flat-square)](#11-visual-personalization-vault-lock-auto-update--encrypted-sync)
[![License](https://img.shields.io/badge/License-MIT-64748B?style=flat-square)](#license)

**[简体中文](README.md)** | **English**

[Why WujiTerm](#why-wujiterm) · [16-Terminal Comparison](#comparison-with-16-mainstream-paid--free-terminals) · [Visual Tour](#visual-tour) · [Full Feature Breakdown](#full-feature-breakdown) · [Shortcuts](#keyboard-shortcuts) · [CLI & Private Sync](#12-wuji-cli--self-hosted-sync-server) · [Installation](#download--installation)

</div>

---

## Why WujiTerm?

During real-world development and production troubleshooting, engineers constantly switch between **SSH terminals, jump-host login scripts, log viewers, online JSON/SQL formatters, diff tools, database clients, Redis browsers, RDP/VNC/remote-desktop apps, corporate VPN clients, SFTP tools, note apps, and AI chat tabs**. Fragmented tools break focus, while bloated terminal apps lag under massive log streams or garble large multi-line script pastes.

**WujiTerm** is a fast, lightweight native desktop terminal and all-in-one engineering workbench across **macOS (Apple Silicon & Intel), Linux (`x86_64` & `aarch64`), and Windows 10/11** — launching instantaneously, staying butter-smooth under heavy log output, and unifying modern keyboard-first productivity, live diagnostics, offline/cloud AI, databases, remote desktops, mobile control, VPN tunneling, and encrypted sync inside one clean workspace:

| Scenario | Traditional Fragmented Tools | WujiTerm |
| :--- | :--- | :--- |
| **Heavy Log Throughput** | Stutters, drops frames, high memory & battery drain | **Hardware-accelerated native GPU rendering (Zero WebView)**, ultra-smooth on massive logs, minimal idle footprint |
| **Keyboard & Agent Ergonomics** | Mouse-selecting URLs/paths, waiting idly between Agent steps | **Hint Mode keyboard jump + AI Agent Prompt Queue + OSC 9;4 Progress + Vertical Workspace Sidebar + IDE Code Jump + Anti-Garble Batch Paste** |
| **Multi-Hop Bastion & K8S** | Manual node selection, repeated passwords, shifting Pod IDs | **Reusable Jump Host inheritance + Visual Auto-Login + Smart Running Pod selector** |
| **Log Diagnostics & Monitoring** | Manual scrolling, stream-breaking `grep`, missing `htop` on pods | **Log highlight + non-blocking `TraceId` Live Filter + 8 formatters + Diff + Command Blocks + Built-in Visual `htop` Monitor** |
| **Incident Notes & Captures** | Stack traces & screenshots scattered across chats and folders | **Built-in Memo Studio**: right-click capture of selected text (9 auto-formatted types) or pane/window screenshots |
| **AI Copilot & Data Privacy** | Pasting secrets into web chats; local models require Ollama | **Cloud Multi-LLM + Built-in Zero-Dependency Offline Local LLM Engine (7 series / 23 models) + Pre-Send Sanitization** |
| **Database & File Ops** | Separate SQL / Redis / SFTP / `rz/sz` apps | **Built-in MySQL / PG / SQL Server / ClickHouse / Redis Studio + Pure-Native SFTP v3 (w/ remote edit) & Pod Transfer** |
| **Windows / VNC & Mobile Control** | Separate RDP / VNC / TeamViewer apps, hard intranet access | **Embedded RDP (Shared Drive) / VNC / WinRM + WebRTC H.264 Remote Desktop + Mobile QR / Android Companion Control** |
| **Corporate Intranet VPN** | OS VPN hijacks global routing, breaks local proxy, needs admin | **Zero-Root Userspace L2TP / IPSec VPN + Local SOCKS5 Proxy + On-Demand Per-Host Tunneling** |
| **Security & Multi-Device Sync** | Plaintext configs or locked-in proprietary cloud accounts | **Touch ID / System Vault Lock + OS Keychain / Local Encrypted Vault + Prod Guardrail + Multi-Backend E2EE Sync** |

---

## Comparison with 16 Mainstream Paid & Free Terminals

> Legend: `✅` Built-in full native support · `⚠️` Partial support (paid tier / plugin / basic subset) · `—` Not supported or outside product scope

| Terminal / Ops Client | Licensing & Pricing | Platforms | Engine & Architecture | Hosts Vault & Bastion/K8S Auto | Logs / Blocks / Monitor / Memos | SFTP & Pod Transfer | RDP / VNC / WinRM / WebRTC Remote | SQL & Redis Studio | Zero-Root Userspace VPN | AI Copilot (incl. Offline LLM) & E2EE Sync |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **WujiTerm** | **Free & Open Source (MIT)** | **macOS / Win / Linux (x64 & ARM64)** | **Native GPU (Zero WebView)** | **✅ Reusable Jump + Smart K8S Pod** | **✅ Filter / 8 Formatters / Diff / Blocks / `htop` / Memos / Hints / Queue** | **✅ Native SFTP v3 + Bastion Pod (`rz/sz`)** | **✅ RDP (Shared Drive) + VNC + WinRM + WebRTC/QR Remote** | **✅ MySQL / PG / MSSQL / CK / Redis** | **✅ L2TP / IPSec + SOCKS5 Routing** | **✅ Cloud Multi-LLM + Built-in Offline LLM + Multi-Backend E2EE** |
| **Termius** | Paid Subscription (sync/SFTP/AI paid) | macOS / Win / Linux / Mobile | Electron | ⚠️ Vault + Basic Snippets | — | ⚠️ SFTP (Paid) | — | — | — | ⚠️ Vendor Cloud Sync & Paid AI |
| **Xshell + Xftp** | Commercial (limited free home edition) | Windows only | Native Win32 | ⚠️ Sessions + Scripting | ⚠️ Basic Highlight | ⚠️ Separate Xftp App | — | — | — | — |
| **SecureCRT** | Commercial (perpetual / subscription) | macOS / Win / Linux | Native C++ / Qt | ⚠️ Sessions + Scripting | ⚠️ Keyword Highlight | ⚠️ Basic SFTP Tab | — | — | — | — |
| **MobaXterm** | Commercial (free tier limited to 12 sessions) | Windows only | Native Win32 | ⚠️ Sessions + Macros | ⚠️ Keyword Highlight | ✅ Built-in SFTP | ⚠️ RDP / VNC (No WinRM) | — | — | — |
| **FinalShell** | Freemium / Paid Pro | macOS / Win / Linux | Java (Higher RAM) | ⚠️ Vault + Basic Hop | ⚠️ System Monitor | ✅ Built-in SFTP | ⚠️ Paid Pro RDP | — | — | ⚠️ Paid Vendor Cloud Sync |
| **Royal TS / TSX** | Commercial (free tier limited to 10 connections) | macOS / Win | Native (Plugin-based) | ⚠️ Asset Tree | — | ⚠️ Via Plugin | ✅ RDP / VNC (Plugins) | — | — | ⚠️ External File Sync |
| **Warp** | Freemium / Pro Subscription | macOS / Win / Linux | Native GPU | — | ⚠️ Blocks (No Log Filter/Monitor) | — | — | — | — | ⚠️ Paid Cloud AI + Account Sync |
| **WindTerm** | Free Closed-Source (commercial restrictions) | macOS / Win / Linux | Native C++ / Qt | ⚠️ Sessions + Autocomplete | ⚠️ Basic Monitor | ✅ SFTP / Zmodem | — | — | — | — |
| **Tabby** | Free & Open Source (MIT) | macOS / Win / Linux | Electron | ⚠️ Vault + Plugins | — | ✅ SFTP / Zmodem | — | — | — | ⚠️ Third-Party Sync Plugins |
| **Electerm** | Free & Open Source (MIT) | macOS / Win / Linux | Electron | ⚠️ Bookmarks + Quick Cmds | — | ✅ SFTP / Zmodem | ⚠️ Basic RDP / VNC | — | — | ⚠️ Basic AI + Gist Sync |
| **iTerm2** | Free & Open Source (GPL) | macOS only | Native Metal | ⚠️ Profiles + Triggers | ⚠️ Triggers / Find | ⚠️ Via Shell Integration | — | — | — | ⚠️ Optional AI Plugin |
| **Ghostty** | Free & Open Source (MIT) | macOS / Linux | Native GPU (Ultra-Fast) | — | — | — | — | — | — | — |
| **WezTerm** | Free & Open Source (MIT) | macOS / Win / Linux | Native GPU | ⚠️ Lua SSH / Mux | — | — | — | — | — | — |
| **Alacritty** | Free & Open Source (Apache-2.0) | macOS / Win / Linux | Native GPU (Minimalist) | — | — | — | — | — | — | — |
| **Kitty** | Free & Open Source (GPL) | macOS / Linux | Native GPU | ⚠️ Kitten Extensions | — | ⚠️ `transfer` Kitten | — | — | — | — |
| **Windows Terminal** | Free & Open Source (MIT) | Windows only | Native DirectX GPU | ⚠️ JSON Profiles | — | — | — | — | — | — |

> **At a Glance**:
> - **vs. Ghostty / WezTerm / Alacritty / Kitty / iTerm2 / Windows Terminal**: WujiTerm delivers the same **native GPU-accelerated, zero-WebView performance**, while adding a full cross-platform Hosts Vault, multi-hop Bastion & K8S automation, SRE diagnostics & Memo Studio, offline local AI, and E2EE sync.
> - **vs. Termius / Xshell / SecureCRT / MobaXterm / FinalShell / Royal TS / Tabby / Electerm**: WujiTerm avoids Electron/Java bloat and recurring paywalls, unifying **SSH + K8S Diagnostics + Live System Monitor + Memos + SQL/MSSQL/Redis Studio + Native RDP/VNC/WinRM + WebRTC/Mobile QR Remote + Zero-Root Userspace VPN + Offline Local AI** in one native app — replacing 6–10 fragmented tools.

---

## Visual Tour

### 1. Unified Hosts Vault & Bastion Hub
> Single-row immersive titlebar merging native window controls with open tabs, manually reorderable sidebar Assets & Host Groups, Grid/List views, reusable jump-host inheritance, and multi-step automation pipelines.

<p align="center">
  <img src="docs/images/showcase-vault.jpg" alt="WujiTerm Hosts Vault & Bastion Hub" width="96%" />
</p>

### 2. Smart Terminal, Live Log Filter & AI Ops Copilot
> Arbitrary split panes with multi-pane broadcast input, real-time log syntax highlighting, bottom `TraceId` Live Log Filter drawer, and right-side AI root-cause diagnosis & fix panel.

<p align="center">
  <img src="docs/images/showcase-terminal.jpg" alt="WujiTerm Smart Terminal, Live Log Filter & AI Ops Copilot" width="96%" />
</p>

### 3. Integrated SQL / Redis Data Studio & SFTP / Pod File Transfer
> Connect directly to MySQL, PostgreSQL, SQL Server, ClickHouse, and Redis inside the same tab strip (with Read-Only Guardrails & Redis namespace tree), paired with the native SFTP & bastion-penetrating Pod file transfer slide-over drawer.

<p align="center">
  <img src="docs/images/showcase-data-studio.jpg" alt="WujiTerm SQL & Redis Data Studio and SFTP File Explorer" width="96%" />
</p>

---

## Full Feature Breakdown

### 1. Fluid Terminal Experience & Modern Immersive Desktop UX

- **Fast, Fluid & Power-Efficient**
  - Hardware-accelerated GPU rendering with full 24-bit TrueColor, Kitty Keyboard Protocol, and crisp centered CJK typography — staying smooth under massive log streams while consuming virtually zero resources when idle.
- **Unified Single-Row Immersive Titlebar (macOS, Windows & Linux)**
  - **macOS**: Native window controls sit directly inside the single-row tab bar, automatically collapsing left spacing in native Full Screen mode.
  - **Windows**: Merges titlebar, menu bar, and tab strip into one sleek header with a compact `☰` cascading menu on the left and native `─ / □ / ✕` controls on the right, preserving rounded corners, 8-edge resizing, and snapping.
  - **Linux (`x86_64` & `aarch64`)**: Native desktop entry integration with single-instance quick-launch forwarding and automatic un-minimize activation.
  - Drag any empty header space to move the window; double-click to maximize or restore.
- **System Status Bar & Tray Quick Switcher**
  - Adaptive monochrome menu bar icon on **macOS** and native tray icon on **Windows** summarizing all active Terminals, Databases, RDP/VNC/WujiRemote Desktops, VPNs, and Port Forwards — click to jump directly to any session, disconnect cleanly, open Remote Control, or spawn a local terminal (toggleable live without restart).
- **Flexible Tab Management, Density Modes & Customizable Toolbar**
  - **3 Tab Bar Layout Modes + Dual Density**: Horizontal scroll, trailing `▾ More (N)` dropdown (keeps active session visible), or multi-row wrap; paired with **Spacious** and **Compact** density, tab pinning, and drag-to-reorder.
  - **Dual-Action `+` Button**: Left-click opens Local Terminal (or any user-chosen host); **right-click `+` anytime** opens a searchable Host List.
  - **Customizable Toolbar & Footer**: Switch action buttons between **Icon Only / Text Only / Icon + Text**, and toggle individual top toolbar buttons and footer indicators.
- **Automatic Workspace Session Persistence**
  - Saves and restores open tabs, nested split-pane trees, working directories, and window dimensions automatically across restarts.
- **Long-Line Modes, Split Panes & 30-Action Visual Keybinding Center**
  - Toggle **Line Wrap / Single-Line Horizontal Scroll (`⌥Z` / `Alt+Z`)**, arbitrary nested splits, Zoom Pane, Broadcast Input, Global Command Palette (`⌘P` / `Ctrl+Shift+P`), editable right-click menu, and a **30-action visual keybinding editor** with live chord recording and conflict detection.

---

### 2. Next-Gen Terminal Productivity Suite (Hint Mode · Prompt Queue · Code Jump · Batch Paste)

- **Hint Mode — Keyboard Viewport Jump (`⇧⌘Y` / `Ctrl+Shift+Y`)**
  - Scans the visible terminal viewport for **URLs, `file:line` source locations, file paths, IPv4 addresses, Git hashes, UUIDs, and K8S Pod IDs**, rendering ergonomic home-row prefix-free keycap labels in the GPU overlay for zero-mouse Copy, Paste, Browser Open, or IDE Code Jump.
- **Command & AI Agent Prompt Queue (`⇧⌘J` / `Ctrl+Shift+J`)**
  - Per-session FIFO queue built for long-running ops commands and terminal AI coding agents (Claude Code, Codex, OpenCode, Gemini CLI, etc.) — auto-dispatches the next queued item upon OSC 133 prompt readiness or configurable terminal silence timeout.
- **Live AI Agent Badges & OSC 9;4 Progress Tracking**
  - Detects active AI coding agents and standard `OSC 9;4` progress bars inside tabs, highlighting unread completed background tasks and sending native desktop notifications.
- **Vertical Sidebar Workspace Rail (`⌥⌘S` / `Alt+Shift+S`)**
  - Collapsible left workspace rail displaying every open tab with its working directory (CWD), running AI Agent badge, live OSC 9;4 progress bar, Prompt Queue count, split-pane indicator, and quick actions.
- **Terminal Code Jump (`⌘/Ctrl + Click`)**
  - Detects source paths and line/column numbers (e.g. `src/main.rs:42:10` or Java stacktrace frames) with live hover underline — `⌘/Ctrl + Click` jumps straight to the exact line in **IntelliJ IDEA, VS Code, Cursor, Zed, GoLand, PyCharm, WebStorm, RustRover, or any custom editor** with fast multi-repo indexing.
- **High-Speed Anti-Garble Batch Paste Engine**
  - Eliminates PTY buffer overflow, dropped characters, Zsh plugin lag, and stdin hijacking when pasting large scripts:
    1. **Adaptive Chunked Flow Control**: UTF-8-safe chunking paced dynamically by remote echo responsiveness;
    2. **Atomic Turbo Mode**: Echo-free Base64 heredoc injection bypassing ZLE lag and echo storms;
    3. **Safe Line-by-Line Mode**: Parses complete logical shell statements (respecting `\`, quotes, `<<EOF` heredocs, and `if/for/while` blocks) and waits for prompt readiness between commands — with instant Pause, Resume, or `Ctrl+C` safe abort.

---

### 3. Hosts Vault & Multi-Hop Bastion / Kubernetes Automation

- **All Connection Assets in One Place**
  - Manage **SSH hosts, Bastion/Jump hosts, Local Shells, Windows Servers (RDP / WinRM / OpenSSH), Cross-Platform VNC, WujiRemote Desktops, MySQL / PostgreSQL / SQL Server / ClickHouse databases, Redis caches, Userspace VPN profiles, and Memos**, plus automatic `~/.ssh/config` discovery.
- **Reusable Jump Host Inheritance & On-Demand VPN Chaining**
  - Mark any Bastion as **"Reusable as Jump Host"** so downstream servers and K8S pods inherit its credentials, encrypted password, and pre-login steps with one click (supporting both **in-session Relay** and **SSH `-J` tunnel** modes).
  - Bind any SSH, Local Terminal, Windows/VNC, or Database host to a **Userspace VPN profile** (and optionally stack an SSH Bastion for dual-layer access) — clicking the host card dials the VPN automatically.
- **Visual Auto-Login Pipelines & Smart Running Pod Selection**
  - Visually orchestrate multi-step logins, optional pre-send delays (e.g. `1000ms`), universal `shell` / `now` prompt matching, and **`auto:service|fallback`** dynamic menu selection that prefers healthy `Running` K8S pods even when indices shift after deployments.
- **Flexible Views, Nested Groups & Production Reliability**
  - Grid Cards & Compact List views, 5 sort modes, collapsible sidebar, nested folder groups with persisted collapse state, full manual reordering (drag / inline arrows / context menu), **`PROD` warning badges**, **Auto-Reconnect** with countdown, and **Anti-Idle Heartbeat**.

---

### 4. Developer & SRE Diagnostics Workbench

- **Smart Terminal: Command Blocks & Multi-Line Input Composer**
  - **Command Blocks (`⇧⌘B` / `Ctrl+Shift+B`)**: Isolates each command and its output into independent blocks for 1-click copy, sanitized copy, in-block filtering, collapsing, and 1-click AI error diagnosis.
  - **Multi-Line Smart Composer**: Mouse cursor positioning, snippet/history/remote-path autocomplete, and cross-session visual command history search (`⌘R` / `Ctrl+Shift+R`).
- **Built-In Live System Monitor Drawer (Visual `htop`)**
  - Toggle (`⇧⌘M` / `Ctrl+Shift+M`) live remote or local telemetry: **CPU sparkline history, Memory & Swap gauges, load/uptime, disk mount usage, and a sortable/filterable Process Table (CPU / Mem / PID) with confirmation-gated `Kill`**.
  - When `htop` is missing on minimal containers/servers, automatically offers 1-click launch of a **zero-dependency, zero-disk-write colored built-in `htop`** directly inside the terminal (Ubuntu, CentOS, Alpine, K8S Pods, macOS).
- **Real-Time Log Syntax Highlighting & Non-Blocking `TraceId` Live Filter**
  - Highlights timestamps, log levels, Java classes/lines, JSON keys, SQL keywords, URLs, and latencies without interfering with `vim` / `htop` / `ls --color`.
  - Bottom Live Filter drawer (`⌘L` / `Ctrl+Shift+L`) extracts matching lines by `TraceId`, keyword, or regex with `±N` context lines while the underlying stream runs uninterrupted.
- **Output Triggers, 8 Built-In Formatters, Side-by-Side Diff & Sanitized Copy**
  - Real-time regex **Output Triggers** (custom highlight, desktop alert, or confirmation-gated auto-reply).
  - Right-click **8 built-in selection formatters** (**JSON, SQL with `?` parameter binding, Java/K8S stacktrace cleanup, Cron 5/6-field analyzer, Unix Timestamp converter, JWT decoder, URL Query table, Base64**) + custom chained/scripted formatters.
  - **Side-by-Side Diff Inspector** (key-sorted JSON, normalized SQL, line diff), **Sanitized Copy (`⌥⇧C` / `Alt+Shift+C`)** masking PII/tokens/internal IPs, **Parameterized `{{param:default}}` Snippets**, and built-in **Java / Linux / K8S SRE Playbooks**.

---

### 5. Memo Studio & 1-Click Terminal Capture

- **Dedicated Ops Memo Workbench**
  - Accessible from the Vault sidebar, system menu bar, and Command Palette — create, tag, pin, full-text search, filter by format, and export notes.
- **1-Click Selected Text Capture & 9-Format Engine**
  - Right-click any terminal selection (including across scrollback) → **"Add Selection to Memo"** with automatic format detection across **Markdown, Plain Text, JSON, YAML, XML/HTML, SQL, TOML/Config, Shell/Code, and Logs/Stacktraces**, plus built-in pretty-print, minify, JSON key sort, SQL `?` binding, Markdown table alignment, Edit/Split/Preview modes, sanitization, Unicode unescape, line dedup/sort, and undo.
- **1-Click Off-Screen Screenshot Capture**
  - Right-click → **"Add Screenshot to Memo"** cleanly hides menus and captures either the active terminal pane or the entire window into a thumbnail gallery with full-size Lightbox viewer.

---

### 6. AI Ops Copilot & Zero-Dependency Offline Local LLM Engine

- **Built-In Offline Local LLM Engine (No Ollama Required)**
  - Ships with a native GGUF inference engine with zero upfront download overhead (0 B by default). Download models on demand from a live-updating remote catalog with resumable downloads and language-aware mirrors (HuggingFace / ModelScope).
  - Covers **7 open-weight series across 23 lightweight tiers**: **Qwen2.5-Coder (Shell/Ops specialist), Qwen3, DeepSeek-R1 (Reasoning), Meta Llama 3, Google Gemma 3, Microsoft Phi-4, and SmolLM2** — from 0.5B (~469 MB, 2 GB RAM) up to 14B, running 100% offline with zero data leaving your machine.
- **Cloud Multi-LLM Presets**
  - Built-in presets for **DeepSeek, Qwen, OpenAI, Zhipu GLM, and local Ollama**, plus any OpenAI-compatible private gateway and custom prompts with encrypted API key storage.
- **Auto Error Diagnosis, NL-to-Shell & Pre-Send Privacy Sanitization**
  - Automatically detects failed commands and stack traces for 1-click root-cause diagnosis & fix synthesis, converts plain-language requests into safe Shell/K8S commands, and masks secrets/PII before calling cloud models.

---

### 7. Native SQL / Redis Data Studio, Pure-Native SFTP & Port Forwarding

- **Built-In Multi-Engine SQL Studio**: Connect to **MySQL, PostgreSQL, SQL Server (MSSQL `1433`), and ClickHouse** — schema tree, syntax-highlighted SQL editor, structured grid with JSON pretty-view, **1-click CSV/JSON export**, session diagnostics, CLI jump, **Read-Only / Production Write Guardrails**, and **SSH Bastion / VPN tunneling**.
- **Built-In Redis Studio**: Auto-grouped **Namespace Tree**, TTL/type inspection, value editing, interactive Redis CLI, `FLUSHDB / FLUSHALL` guardrails, and Bastion / VPN tunneling.
- **Pure-Native SFTP v3 & Bastion-Penetrating Pod Transfer**:
  - **Native SFTP Slide-Over Explorer**: Works seamlessly with password auth, private keys, `ssh-agent`, jump hosts, and VPNs — streaming upload/download, `mkdir`, `rename`, recursive `delete`, `chmod`, `known_hosts` verification, and **secure remote file editing with automatic save-back**.
  - **Bastion-Penetrating Pod Transfer**: Transfer files across multi-hop bastions into isolated K8S pods without direct SFTP access (high-speed pipe & `rz`/`sz`), with progress bar and cancel control.
- **Native Visual SSH Port Forwarding**: Manage `-L` (Local), `-R` (Remote), and `-D` (Dynamic SOCKS5 IPv4/IPv6) tunnels with password-auth and jump-host support.

---

### 8. Native Windows Server Ops & Cross-Platform VNC Remote Desktop

- **Embedded Native RDP Tabs (`3389`)**: Full **CredSSP (NLA) & AD domain login**, dynamic auto-resize / fixed resolution, `Ctrl+Alt+Del`, bidirectional clipboard sync, **View-Only mode**, and **zero-extra-port bidirectional file transfer** via **Clipboard Copy-Paste / Drag-Drop** and **Mounted Shared Drive (`\\tsclient\WujiShare`)**.
- **Cross-Platform VNC (`5900+` / `:N`)**: Native support for **Linux (TigerVNC / x11vnc), Windows (TightVNC / UltraVNC / RealVNC), QEMU/KVM consoles, and macOS Screen Sharing (ARD)** with responsive scaling, shared sessions, clipboard sync, and View-Only mode.
- **Agentless Encrypted WinRM Terminal (`5985` / `5986`) & Windows OpenSSH**: Native NTLM-sealed encrypted sessions (works out of the box with `AllowUnencrypted=false`), PowerShell / `pwsh` / CMD switching, multi-drive file browser (`C:\` / `D:\`), and full **SSH Bastion + Userspace VPN tunnel chaining**.

---

### 9. Mobile QR Remote Control & WujiRemote Ultra-Low-Latency Remote Desktop

- **Mobile QR Remote Terminal Control**
  - Embedded offline-capable HTTP + WebSocket server on desktop — scan a QR code from any phone browser to view or control live terminal sessions with **128 KB history replay**, real-time streaming, mobile quick-key dock (`Ctrl` / `Esc` / `Tab` / arrows), and snippets drawer. **Mobile inputs pass through the same dangerous-command safety guardrail.**
  - **Dual WAN Penetration**: Supports **WebRTC P2P hole-punching** (via lightweight Cloudflare signaling — zero bytes relay through server after handshake) and **WebSocket Relay via self-hosted `wuji-sync-server`** for zero-port-forwarding 4G/5G access.
- **WujiRemote Cross-Platform Remote Desktop (WebRTC + H.264)**
  - Ultra-low-latency desktop streaming across macOS (ScreenCaptureKit), Windows, and Linux using a **9-digit Device Code + 6-digit Access Password**.
  - Supports **native PC-to-PC embedded tabs** and **Web browser client**, with multi-display switching, quality presets, system hotkey forwarding, remote screen lock, and live FPS/RTT telemetry.
- **Android Companion App**
  - Dedicated Android companion client for scanning QR codes or entering device codes to control desktop terminals and remote desktops on the go.

---

### 10. Zero-Root Userspace VPN & On-Demand Asset Penetration

- **No Admin Privileges · Zero Global Routing Pollution**
  - Runs 100% in userspace without touching OS network interfaces or global routing tables — **connect to your corporate VPN without breaking local internet or proxy split-routing**.
  - Supports **L2TP** and **L2TP over IPSec (PSK)** with PAP / CHAP / MS-CHAPv2 auth, automatic **auth-failure circuit breaker** preventing corporate account lockouts, and a **direct DNS resolver** bypassing Fake-IP pollution.
- **Full-Screen Live VPN Workbench & 1-Click Per-Host Routing**
  - Dedicated top-bar tab displaying **local SOCKS5 proxy (`127.0.0.1:1080`), intranet IP/gateway, uptime, real-time TX/RX counters**, and a searchable/filterable log console, plus 1-click proxy-injected Local Terminal.
  - Bind any **SSH, Local Terminal, Windows (RDP / VNC / WinRM / OpenSSH), or Database / Redis** host to auto-dial and route through the VPN on demand.

---

### 11. Visual Personalization, Vault Lock, Auto-Update & Encrypted Sync

- **Visual Personalization & Typography**: Custom background images (`.png / .jpg / .webp / .gif / .bmp`) with 3%–100% opacity slider + readability preview, frosted blur (`0px / 4px / 10px / 20px`), 4 scaling modes, Global Immersive vs Terminal Only scope; 20+ themes with Day/Night/Auto mode and custom 16-color editor; precision typography with fallback fonts, ligatures, minimum contrast boost, and real-time English / 简体中文 UI toggle.
- **Hosts Vault Security Lock & Dual Secret Vaults**:
  - Protect Hosts Vault entry with **OS Biometric / System Auth** (macOS Touch ID / Apple Watch, Windows Credentials, Linux Polkit) or a **custom master password** (210k-iteration PBKDF2-HMAC-SHA256) under *First Open / Every Open / Timed Re-Lock* policies.
  - Choose between **OS Keychain** (default) or a master-password **Local Encrypted Vault** — zero plaintext secrets on disk.
- **Production Command Guardrail & Session Recording**: Real-time interception of dangerous commands (`rm -rf`, unqualified `DELETE / UPDATE`, `DROP TABLE`, `kubectl delete`, `FLUSHALL`, etc.) across both desktop and mobile remote control; automatic `.log` & replayable `.cast` archiving with retention cleanup.
- **4-Tier Smart Auto-Update**: Choose **Off / Notify Only / Check & Download (Default) / Auto Download & Upgrade** — delayed 3-minute initial check + 4-hour background schedule, streaming download progress bar, SHA-256 verification, Markdown release notes rendering, and 1-click topbar relaunch badge.
- **End-to-End Encrypted Backup & Multi-Backend Sync**: Encrypted `.wuji-vault` snapshots and 3-way conflict-merging sync via **GitHub Gist, GitLab Snippet, WebDAV (Nextcloud / Jianguoyun), iCloud / OneDrive shared folders, or self-hosted `wuji-sync-server`** across macOS, Linux, and Windows.

---

## Keyboard Shortcuts

> All **30 core shortcuts** can be visually recorded, customized, disabled, or reset in **Settings → Keybindings**.

| Action | macOS Default | Windows / Linux Default |
| :--- | :--- | :--- |
| Global Command Palette (Hosts / Memos / Snippets / Themes / Actions) | `⌘P` | `Ctrl+Shift+P` |
| Open / Return to Hosts Vault | `⌘K` | `Ctrl+Shift+K` |
| New Local Terminal Tab | `⌘T` | `Ctrl+Shift+T` |
| Close Active Pane / Tab | `⌘W` | `Ctrl+Shift+W` |
| Split Pane Right / Down | `⌘D` / `⇧⌘D` | `Ctrl+Shift+D` / `Ctrl+Shift+E` |
| Focus Previous / Next Split Pane | `⌘[` / `⌘]` | `Ctrl+Shift+[` / `Ctrl+Shift+]` |
| Zoom / Restore Active Split Pane | `⇧⌘↵` | `Ctrl+Shift+↵` |
| Toggle Broadcast Input to All Panes | `⇧⌘I` | `Ctrl+Shift+I` |
| **Hint Mode — Keyboard Viewport Jump (URL / Code / Pod ID)** | **`⇧⌘Y`** | **`Ctrl+Shift+Y`** |
| **Toggle Command & AI Agent Prompt Queue** | **`⇧⌘J`** | **`Ctrl+Shift+J`** |
| **Toggle Vertical Sidebar Workspace Rail** | **`⌥⌘S`** | **`Alt+Shift+S`** |
| Find in Terminal Output | `⌘F` | `Ctrl+Shift+F` |
| Toggle Live Log Filter Drawer (`TraceId` View) | `⌘L` | `Ctrl+Shift+L` |
| Toggle Live System Monitor (Built-In `htop`) | `⇧⌘M` | `Ctrl+Shift+M` |
| Cross-Session Visual Command History Search | `⌘R` | `Ctrl+Shift+R` |
| Toggle Command Blocks View | `⇧⌘B` | `Ctrl+Shift+B` |
| Open AI Ops Copilot | `⌘I` | `Alt+I` |
| Format Selection (JSON / SQL / Stacktrace / Cron / etc.) | `⌥⇧F` | `Alt+Shift+F` |
| Sanitized Copy (Mask PII / Tokens) | `⌥⇧C` | `Alt+Shift+C` |
| Toggle Line Wrap / Horizontal Scroll | `⌥Z` | `Alt+Z` |
| Export Screen Log (`.log`) | `⌘S` | `Ctrl+Shift+S` |
| Zoom Font In / Out / Reset | `⌘=` / `⌘-` / `⌘0` | `Ctrl+Shift+=` / `Ctrl+Shift+-` / `Ctrl+0` |
| Open Settings Center | `⌘,` | `Ctrl+,` |

---

## 12. `wuji` CLI & Self-Hosted Sync Server

Alongside the desktop app, WujiTerm includes an AI-friendly declarative CLI (changes hot-reload directly into open GUI windows) and a lightweight private sync + mobile-relay server:

- **`wuji` CLI**: Manage SSH hosts, multi-hop automation pipelines, Windows (RDP/WinRM/OpenSSH), VNC, Databases (MySQL/PG/SQL Server/ClickHouse/Redis), Userspace VPNs, encrypted secrets, triggers, snippets, port-forwarding tunnels, atomic JSON batch apply (`wuji apply`), and cloud sync — plus closed-loop headless verification:
  ```bash
  # Configure & headlessly verify SSH / Bastion / K8S automation pipelines
  wuji host list
  wuji host upsert --name "Order Service Pod" --via bastion-k8s --step "Pod>=>auto:order" --step "shell=>hlog"
  wuji host verify bastion-k8s --timeout-secs 25

  # Configure & verify Userspace VPN, Windows RDP/WinRM, VNC & SQL/Redis hosts
  wuji vpn upsert --id corp-vpn --type l2tp-ipsec --server vpn.example.com --user ops --socks-port 1080
  wuji vpn verify corp-vpn
  wuji win ping win-ad-rdp
  wuji vnc ping kvm-console-01
  wuji db query prod-erp-mssql "SELECT TOP 10 name FROM sys.databases"

  # Trigger encrypted cloud sync or open GUI directly into any asset
  wuji sync push
  wuji open --host win-ad-rdp
  ```
- **`wuji-sync-server`**: Lightweight self-hosted sync & WebSocket remote-control relay server (Docker-ready) for fully self-sovereign encrypted multi-device sync and zero-port-forwarding 4G/5G mobile terminal control.

---

## Download & Installation

Latest Release: **`v0.6.26`** — download installers from [GitHub Releases (`v0.6.26`)](https://github.com/smxj1314/wuji-term/releases/tag/v0.6.26) or directly from the repository folder [releases/v0.6.26](releases/v0.6.26):

| Platform & Architecture | Package | Size | GitHub Release | Repo Direct |
| :--- | :--- | :--- | :--- | :--- |
| **macOS Universal** (Apple Silicon M1/M2/M3/M4 & Intel, macOS 13.0+) | `WujiTerm-0.6.26-macos-universal.dmg` | 46 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-0.6.26-macos-universal.dmg) | [Direct](releases/v0.6.26/WujiTerm-0.6.26-macos-universal.dmg) |
| **Linux (`x86_64`)** Desktop + CLI + Sync Server | `WujiTerm-linux-x86_64.tar.gz` | 30 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-linux-x86_64.tar.gz) | [Direct](releases/v0.6.26/WujiTerm-linux-x86_64.tar.gz) |
| **Linux (`x86_64`)** CLI & Private Sync Server (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-linux-x86_64.tar.gz` | 7.9 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-cli-tools-linux-x86_64.tar.gz) | [Direct](releases/v0.6.26/WujiTerm-cli-tools-linux-x86_64.tar.gz) |
| **Linux (`aarch64` / ARM64)** Desktop + CLI + Sync Server | `WujiTerm-linux-aarch64.tar.gz` | 28 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-linux-aarch64.tar.gz) | [Direct](releases/v0.6.26/WujiTerm-linux-aarch64.tar.gz) |
| **Linux (`aarch64` / ARM64)** CLI & Private Sync Server (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-linux-aarch64.tar.gz` | 7.4 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-cli-tools-linux-aarch64.tar.gz) | [Direct](releases/v0.6.26/WujiTerm-cli-tools-linux-aarch64.tar.gz) |
| **Windows 10 / 11 (`x86_64`)** Portable Desktop App | `WujiTerm-windows-x86_64.zip` | 18 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-windows-x86_64.zip) | [Direct](releases/v0.6.26/WujiTerm-windows-x86_64.zip) |
| **Windows 10 / 11 (`x86_64`)** CLI & Private Sync Server (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-windows-x86_64.zip` | 6.6 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-cli-tools-windows-x86_64.zip) | [Direct](releases/v0.6.26/WujiTerm-cli-tools-windows-x86_64.zip) |

### Installation Notes
- **macOS (Universal — Apple Silicon M1/M2/M3/M4 & Intel)**:
  - **Option 1: Download via `curl` (Recommended — avoids browser quarantine blocking)**:
    ```bash
    curl -fL -o ~/Downloads/WujiTerm-0.6.26-macos-universal.dmg \
      https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-0.6.26-macos-universal.dmg && \
      open ~/Downloads/WujiTerm-0.6.26-macos-universal.dmg
    ```
    Once the disk image opens, drag `WujiTerm.app` into `Applications` (bundles `wuji` CLI and `wuji-sync-server` inside the app).
  - **Option 2: Browser Download**:
    - Download `WujiTerm-0.6.26-macos-universal.dmg`, open it, and drag `WujiTerm.app` into `Applications`.
  - **Fixing macOS Gatekeeper Warnings ("Damaged" / "Unidentified Developer")**:
    - Because the macOS build is currently ad-hoc signed without Apple Developer ID notarization, downloads via web browsers automatically receive the `com.apple.quarantine` attribute. On first launch, macOS Gatekeeper may block the app with **"WujiTerm is damaged and can't be opened. You should move it to the Trash."** or **"Apple could not verify WujiTerm is free of malware / cannot be opened because the developer cannot be verified"** (the package is not actually corrupted).
    - After dragging `WujiTerm.app` into `Applications`, remove the quarantine attribute in Terminal and launch again:
      ```bash
      xattr -dr com.apple.quarantine /Applications/WujiTerm.app
      ```
    - If macOS only warns about an unverified developer (rather than saying it is damaged), you can also go to **System Settings → Privacy & Security**, scroll to the bottom, and click **Open Anyway**.
- **Linux (`x86_64` / `aarch64` ARM64)**:
  - Desktop App: Download the `.tar.gz` for your architecture, extract, and run `./install.sh` (installs to `~/.local/bin` and registers desktop entry/icon) or launch `bin/wujiterm` directly.
  - CLI & Private Sync Tools: Download `WujiTerm-cli-tools-linux-*.tar.gz` (`wuji` + `wuji-sync-server`).
- **Windows 10 / 11 (`x86_64` Portable)**:
  - Desktop App: Download `WujiTerm-windows-x86_64.zip`, extract to any folder (e.g. `D:\Apps\WujiTerm`), and launch `wujiterm.exe` (no installation or admin privileges required; if SmartScreen appears on first launch, click **More info → Run anyway**).
  - CLI & Private Sync Tools: Download `WujiTerm-cli-tools-windows-x86_64.zip` (`wuji.exe` + `wuji-sync-server.exe`).
- **SHA-256 Checksums** ([SHA256SUMS.txt](releases/v0.6.26/SHA256SUMS.txt)):
  - `WujiTerm-0.6.26-macos-universal.dmg`: `259349cc52946027b936a10cbd82897bdf11b88ea9a72233aea13b4520201e2d`
  - `WujiTerm-linux-x86_64.tar.gz`: `d3e7a18eff40961f06bda994a5f5c953b146910cf5b6b8f187d31cb043356544`
  - `WujiTerm-cli-tools-linux-x86_64.tar.gz`: `3d4968d1b5229ffeda5091a06d9aea6a7a5b38b0f9df4555b05a09d39f213c87`
  - `WujiTerm-linux-aarch64.tar.gz`: `ee96f24c242673ae953316e08bfe2832b5568bfc9e55ba59bd22be23edfee43b`
  - `WujiTerm-cli-tools-linux-aarch64.tar.gz`: `e1fa6bb1cee1bb37d2d6cfb088d9aede3b54f610bd29915285b1d226237d7511`
  - `WujiTerm-windows-x86_64.zip`: `5864cd39b352b49cc521adb6c29d17475f5ee51c617d4025f715dfbabd8534d7`
  - `WujiTerm-cli-tools-windows-x86_64.zip`: `d04ee1710403f01ef7365b928124ebb9d2d9241b4df0d2081d36b726e9786d80`

---

## License

Licensed under the [MIT License](https://opensource.org/licenses/MIT). Issues, feature requests, and feedback are warmly welcome!
