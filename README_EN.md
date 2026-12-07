<div align="center">

<img src="docs/images/logo.png" width="128" height="128" alt="WujiTerm Logo" />

# WujiTerm

**Next-Generation Native GPU Smart Terminal & All-in-One Engineering Workbench for Developers, DevOps & SREs**

*Built in pure Rust with `libghostty-vt` + `wgpu` (zero WebView): unifying a blazing-fast GPU terminal, multi-hop bastion & K8S automation, Kubernetes & Docker Container Studio, built-in AI Token API Gateway, built-in MCP Server, offline local LLM Copilot, Hint Mode & AI Agent Prompt Queue, Memo Studio, 6-engine SQL/SQLite/Redis Data Studio, native Windows RDP / VNC / WebRTC Remote Desktop, native iOS & Android mobile clients, pure-native SFTP, and E2EE multi-device sync*

[![Website](https://img.shields.io/badge/Website-Landing%20Page-0EA5E9?style=flat-square)](https://smxj1314.github.io/wuji-term/)
[![Release](https://img.shields.io/badge/Release-v0.6.26-F59E0B?style=flat-square)](https://github.com/smxj1314/wuji-term/releases/tag/v0.6.26)
[![Platform](https://img.shields.io/badge/Platform-macOS%20Universal%20%7C%20Linux%20x86__64%2FARM64%20%7C%20Windows%20x86__64%20%7C%20iOS%20%26%20Android-14B8A6?style=flat-square)](https://github.com/smxj1314/wuji-term/releases/latest)
[![Experience](https://img.shields.io/badge/Experience-Native%20Rust%20GPU%20%7C%20Zero%20WebView-10B981?style=flat-square)](#why-wujiterm)
[![License](https://img.shields.io/badge/License-MIT-64748B?style=flat-square)](#license)

**[简体中文](README.md)** | **English** | **[Interactive Product Page (GitHub Pages)](https://smxj1314.github.io/wuji-term/)** (source in [`docs/index.html`](docs/index.html))

[Why WujiTerm](#why-wujiterm) · [16-Terminal Comparison](#comparison-with-16-mainstream-paid--free-terminals) · [Visual Tour](#visual-tour) · [Full Feature Breakdown](#full-feature-breakdown) · [Shortcuts](#keyboard-shortcuts) · [CLI & Migration](#12-wuji-cli-one-click-migration--private-sync) · [Installation](#download--installation)

</div>

---

## Why WujiTerm?

During real-world development, AI-assisted coding, and production incident response, engineers constantly juggle **SSH terminals, jump-host scripts, Docker/K8s tools, log viewers, JSON/SQL formatters, diff tools, SQL/SQLite/Redis clients, RDP/VNC remote desktop apps, local LLM API proxies, MCP bridge scripts, SFTP clients, note apps, and offline AI tools**. Fragmented tooling breaks flow, while Electron/Java clients consume gigabytes of RAM and choke on massive log streams.

**WujiTerm** is a cross-platform native desktop terminal and unified engineering workbench across **macOS (Apple Silicon & Intel), Linux (`x86_64` & `aarch64`), Windows 10/11, plus native iOS (SwiftUI) and Android (Jetpack Compose) clients powered by a shared Rust core**:

| Scenario | Traditional Fragmented Tools | WujiTerm |
| :--- | :--- | :--- |
| **Heavy Log Throughput** | Stutters, drops frames, heavy Electron RAM usage | **Rust + `libghostty-vt` SIMD + `wgpu` native GPU rendering (zero WebView)**, butter-smooth under heavy output |
| **Keyboard & Agent Ergonomics** | Mouse-selecting URLs/paths, babysitting multi-step agents | **Hint Mode keyboard jump + AI Agent Prompt Queue + OSC 9;4 Progress + Vertical Workspace Sidebar + IDE Code Jump + Anti-Garble Batch Paste** |
| **Multi-Hop Bastions & K8S / Docker** | Manual Pod selection, separate Lens / Docker Desktop | **Reusable Jump Host inheritance + Smart Running Pod selector + Built-in K8s & Docker/Podman/nerdctl Studio + Live Container/Pod File Explorer** |
| **AI Token Routing & MCP Bridge** | External API proxy stacks, exposing raw SSH keys to agents | **Built-in zero-dependency AI Token API Gateway (OpenAI/Responses/Anthropic translation + Key Pool failover + cost analytics) + Built-in MCP Server (7 guarded tools, zero credential leakage)** |
| **Log Diagnostics & Monitoring** | Manual scrolling, stream-breaking `grep`, no `htop` on slim pods | **Log highlight + non-blocking `TraceId` Live Filter + 8 formatters + Diff + Command Blocks + Built-in Visual `htop` Monitor** |
| **Incident Notes & Captures** | Stack traces & screenshots scattered across chats and folders | **Built-in Memo Studio**: right-click capture of selected text (9 auto-formatted types) or pane/window screenshots |
| **AI Copilot & Data Privacy** | Pasting secrets into web chats; local models require Ollama | **Cloud Multi-LLM + Built-in Candle GGUF Offline Local LLM Engine (7 families / 23 models on demand, 0 B default footprint) + Pre-Send Sanitization** |
| **Database & File Ops** | Separate SQL / SQLite / Redis / SFTP / `rz/sz` apps | **Built-in 6-Engine Data Studio (MySQL / PG / SQL Server / ClickHouse / SQLite / Redis) + Pure-Native SFTP v3 (w/ remote edit) & Pod Transfer** |
| **Remote Desktop & Native Mobile** | Separate RDP / VNC / TeamViewer apps, disconnected mobile workflow | **Embedded RDP (Shared Drive) / VNC / WinRM + WebRTC H.264 Remote Desktop + Mobile QR Control + Native iOS (SwiftUI) & Android (Compose) Apps** |
| **Security, Migration & Sync** | Painful migration from legacy tools or locked-in vendor clouds | **One-click import from 7 legacy clients + Built-in TOTP 2FA + Shared Desktop/Mobile Guardrail + Touch ID Vault Lock + Multi-Backend E2EE Sync** |

---

## Comparison with 16 Mainstream Paid & Free Terminals

> Legend: `✅` Built-in full native support · `⚠️` Partial support (paid tier / plugin / basic subset) · `—` Not supported or outside product scope

| Terminal / Ops Client | Licensing & Pricing | Platforms | Engine & Architecture | Vault & Bastion / K8S & Docker | Logs / Blocks / Monitor / Memos | SFTP & 6-Engine Data Studio | RDP / VNC / WinRM / WebRTC Remote | AI Gateway / MCP / Offline AI & Sync |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **WujiTerm** | **Free & Open Source (MIT)** | **macOS / Win / Linux (x64 & ARM64) + iOS / Android** | **Native GPU (Zero WebView)** | **✅ Reusable Jump + K8S/Docker Studio** | **✅ Filter / 8 Formatters / Diff / Blocks / `htop` / Memos / Hints / Queue** | **✅ Native SFTP v3 + Container File Explorer + MySQL/PG/MSSQL/CK/SQLite/Redis** | **✅ RDP (Shared Drive) + VNC + WinRM + WebRTC/QR Remote** | **✅ AI Token Gateway + MCP Server + 23 Offline LLMs + E2EE Sync** |
| **Termius** | Paid Subscription (sync/SFTP/AI paid) | macOS / Win / Linux / Mobile | Electron | ⚠️ Vault + Basic Snippets | — | ⚠️ SFTP (Paid) | — | ⚠️ Vendor Cloud Sync & Paid AI |
| **Xshell + Xftp** | Commercial (limited free home edition) | Windows only | Native Win32 | ⚠️ Sessions + Scripting | ⚠️ Basic Highlight | ⚠️ Separate Xftp App | — | — |
| **SecureCRT** | Commercial (perpetual / subscription) | macOS / Win / Linux | Native C++ / Qt | ⚠️ Sessions + Scripting | ⚠️ Keyword Highlight | ⚠️ Basic SFTP Tab | — | — |
| **MobaXterm** | Commercial (free tier limited to 12 sessions) | Windows only | Native Win32 | ⚠️ Sessions + Macros | ⚠️ Keyword Highlight | ✅ Built-in SFTP | ⚠️ RDP / VNC (No WinRM) | — |
| **FinalShell** | Freemium / Paid Pro | macOS / Win / Linux | Java (Higher RAM) | ⚠️ Vault + Basic Hop | ⚠️ System Monitor | ✅ Built-in SFTP | ⚠️ Paid Pro RDP | ⚠️ Paid Vendor Cloud Sync |
| **Royal TS / TSX** | Commercial (free tier limited to 10 connections) | macOS / Win | Native (Plugin-based) | ⚠️ Asset Tree | — | ⚠️ Via Plugin | ✅ RDP / VNC (Plugins) | ⚠️ External File Sync |
| **Warp** | Freemium / Pro Subscription | macOS / Win / Linux | Native GPU | — | ⚠️ Blocks (No Log Filter/Monitor) | — | — | ⚠️ Paid Cloud AI + Account Sync |
| **WindTerm** | Free Closed-Source (commercial restrictions) | macOS / Win / Linux | Native C++ / Qt | ⚠️ Sessions + Autocomplete | ⚠️ Basic Monitor | ✅ SFTP / Zmodem | — | — |
| **Tabby** | Free & Open Source (MIT) | macOS / Win / Linux | Electron | ⚠️ Vault + Plugins | — | ✅ SFTP / Zmodem | — | ⚠️ Third-Party Sync Plugins |
| **Electerm** | Free & Open Source (MIT) | macOS / Win / Linux | Electron | ⚠️ Bookmarks + Quick Cmds | — | ✅ SFTP / Zmodem | ⚠️ Basic RDP / VNC | ⚠️ Basic AI + Gist Sync |
| **iTerm2** | Free & Open Source (GPL) | macOS only | Native Metal | ⚠️ Profiles + Triggers | ⚠️ Triggers / Find | ⚠️ Via Shell Integration | — | ⚠️ Optional AI Plugin |
| **Ghostty** | Free & Open Source (MIT) | macOS / Linux | Native GPU (Ultra-Fast) | — | — | — | — | — |
| **WezTerm** | Free & Open Source (MIT) | macOS / Win / Linux | Native GPU | ⚠️ Lua SSH / Mux | — | — | — | — |
| **Alacritty** | Free & Open Source (Apache-2.0) | macOS / Win / Linux | Native GPU (Minimalist) | — | — | — | — | — |
| **Kitty** | Free & Open Source (GPL) | macOS / Linux | Native GPU | ⚠️ Kitten Extensions | — | ⚠️ `transfer` Kitten | — | — |
| **Windows Terminal** | Free & Open Source (MIT) | Windows only | Native DirectX GPU | ⚠️ JSON Profiles | — | — | — | — |

---

## Visual Tour

### 1. Unified Hosts Vault & Bastion Hub
> Single-row immersive titlebar merging native window controls with open tabs, manually reorderable sidebar Assets & Host Groups (with toggleable studios), Grid/List views, reusable jump-host inheritance, and multi-step automation pipelines.

<p align="center">
  <img src="docs/images/showcase-vault.jpg" alt="WujiTerm Hosts Vault & Bastion Hub" width="96%" />
</p>

### 2. Smart Terminal, Live Log Filter & AI Ops Copilot
> Arbitrary nested split panes with multi-pane broadcast input, real-time log syntax highlighting, bottom `TraceId` Live Log Filter drawer, and right-side offline/cloud AI root-cause diagnosis & fix panel.

<p align="center">
  <img src="docs/images/showcase-terminal.jpg" alt="WujiTerm Smart Terminal, Live Log Filter & AI Ops Copilot" width="96%" />
</p>

### 3. Integrated 6-Engine Data Studio & Native SFTP / Container File Transfer
> Connect directly to MySQL, PostgreSQL, SQL Server, ClickHouse, SQLite, and Redis inside the same tab strip (with Read-Only Guardrails & Redis namespace tree), paired with the native SFTP & Container/Pod file explorer drawer.

<p align="center">
  <img src="docs/images/showcase-data-studio.jpg" alt="WujiTerm SQL & Redis Data Studio and SFTP File Explorer" width="96%" />
</p>

---

## Full Feature Breakdown

### 1. Fluid Native GPU Terminal & Immersive Desktop UX
- **Pure Rust + `libghostty-vt 1.0` SIMD + `wgpu`**: 24-bit TrueColor, Kitty Keyboard Protocol, centered CJK typography, and minimal idle power draw.
- **Unified Single-Row Titlebar**: Native window controls integrated into the tab strip across macOS, Windows (with cascading `☰` menu and native snapping), and Linux (`x86_64` & `aarch64`), plus system menu bar / tray quick switcher.
- **Flexible Workspace**: 3 tab bar layouts + dual density, **`TabTitleMode`** (Configured Name vs Dynamic Shell OSC Title), **Sidebar Feature Toggles** to keep your workspace lean, workspace session persistence, infinite nested split panes, broadcast input, and 30 customizable keybindings.

### 2. Next-Gen Terminal & Agent Efficiency Suite
- **Hint Mode (`⇧⌘Y` / `Ctrl+Shift+Y`)**: Keyboard-first hints for visible URLs, `file:line` references, paths, IPv4 addresses, Git hashes, UUIDs, and K8s Pod IDs.
- **AI Agent Prompt Queue (`⇧⌘J` / `Ctrl+Shift+J`)**: Per-session FIFO command/prompt queue for Claude Code, Codex, OpenCode, and Gemini CLI driven by OSC 133 prompt readiness or terminal idle detection.
- **OSC 9;4 Progress & IDE Code Jump**: Live progress bars, desktop completion alerts, and `Cmd/Ctrl + Click` jump into IntelliJ IDEA, VS Code, Cursor, Zed, GoLand, PyCharm, WebStorm, RustRover, or custom editors.
- **Anti-Garble Batch Paste**: Adaptive flow-controlled chunking, atomic Base64 Turbo transfer, and safe line-by-line mode (respecting continuations, quotes, and heredocs).

### 3. Kubernetes & Docker Container Studio (`wuji-containers`)
- Manage both **local** and **SSH-tunneled (multi-hop)** **Docker / Podman / nerdctl** runtimes and **multi-context `kubeconfig`** Kubernetes clusters.
- Full visibility into **Pods, Deployments, Services, Nodes, Events, ConfigMaps**, and live `top` CPU/memory telemetry.
- One-click **Scale**, **Rollout Restart**, **Delete Pod**, **Describe / YAML viewer**, **Pod Logs**, **Port-Forward**, and interactive **Exec Shell**.
- **Live Container / Pod File Explorer**: Browse, upload, and download files directly inside active Container/Pod exec terminal sessions.

### 4. Built-in AI Token API Gateway Studio (`wuji-ai-gateway`)
- Zero-dependency pure-Rust local multi-protocol LLM API relay for Claude Code, Codex, Cursor, and team tooling:
  - **OpenAI Chat Completions** (`/v1/*`)
  - **OpenAI Responses API** (`/v1/responses`, `/responses`) with native passthrough OR full bidirectional translation to/from Chat Completions (SSE, tool calls, reasoning)
  - **Anthropic Messages API** (`/anthropic/v1/*`)
- **13+ Provider Presets** (DeepSeek, Alibaba Bailian Coding Plan & General, Zhipu GLM Coding Plan & General, Kimi/Moonshot, Doubao/Volcengine, MiniMax, StepFun, OpenAI, Anthropic Claude, Google Gemini, OpenRouter) with sticky session affinity, weighted scoring, and automatic `429`/`5xx` failover.
- Issue scoped client API keys (`wg-...`) with model alias permissions, RPM rate limits, quota windows, SSE cache-hit tracking, and live CNY cost analytics.

### 5. Built-in MCP Server Studio (`wuji-mcp`) & Offline Local LLM Copilot
- **Built-in MCP Server**: Connect Claude Code, Codex, Cursor, Gemini CLI, or Antigravity via **Stdio (`wuji mcp`)** or **Local Streamable HTTP (`http://127.0.0.1:19876/mcp`)** with one-click JSON config copy.
  - Exposes 7 native tools (`list_hosts`, `exec_command`, `list_remote_files`, `read_remote_file`, `upload_file`, `download_file`, `list_snippets`).
  - Credentials stay strictly inside Keychain / Local Vault; enforces risk tier policies, **`PROD` host isolation**, and real-time audit logs.
- **Zero-Dependency Offline Local LLMs**: Pure-Rust `candle` GGUF inference engine with 0 B initial install overhead; download **23 curated models across 7 families** (Qwen2.5-Coder, Qwen3, DeepSeek-R1, Llama 3, Gemma 3, Phi-4, SmolLM2) on demand for 100% offline inference, alongside cloud LLMs with automatic pre-send sanitization.

### 6. Hosts Vault, Bastion Pipelines, SRE Diagnostics & Memo Studio
- Reusable jump-host inheritance, smart dynamic `auto:<service>` Running Pod selection, and built-in **RFC 6238 TOTP (2FA)** code generation.
- Command Blocks (`⇧⌘B`), built-in visual **`htop`** (`⇧⌘M`, with zero-install fallback for slim containers), live log syntax highlighting, non-blocking `TraceId` filter drawer (`⌘L`), Output Triggers, 8 right-click formatters, side-by-side Diff, and **Memo Studio** (right-click capture of selected text in 9 formatted types or pane/window screenshots).

### 7. 6-Engine Data Studio, Native SFTP v3 & Port Forwarding
- Built-in **MySQL, PostgreSQL, SQL Server (MSSQL), ClickHouse, SQLite, and Redis** workbench with Read-Only Guardrails, Redis `:` namespace tree, JSON cell viewer, CSV/JSON export, and SSH jump-host tunneling.
- Pure-Rust **SFTP v3** (`russh-sftp`) with streaming transfers, remote temp-edit saveback, `known_hosts` verification, bastion-penetrating Pod transfers (`rz`/`sz`), and visual `-L`/`-R`/`-D` port forwarding.

### 8. Windows Server Native Ops (RDP / WinRM) & Cross-Platform VNC
- Embedded pure-Rust `ironrdp` desktop (CredSSP/NLA, dynamic resize, view-only, clipboard/drag-drop file transfer, `\\tsclient\WujiShare` shared drive), cross-platform `vnc-rs`, and NTLM-encrypted WinRM shells — all SSH-tunnelable.

### 9. WujiRemote WebRTC Desktop, QR Control & Native iOS / Android Clients
- **WujiRemote (WebRTC + OpenH264)**: 9-digit device code + 6-digit PIN low-latency desktop streaming (macOS ScreenCaptureKit, Windows, Linux) with multi-monitor switching and PC/Web control.
- **Mobile QR Remote Control**: Offline local web controller with 128 KB replay, Cloudflare WebRTC P2P signaling, and `wuji-sync-server` WebSocket relay.
- **Native iOS (SwiftUI) & Android (Jetpack Compose) Apps (`wuji-mobile-core`)**: Shared Rust `russh` SSH, SFTP browser, TOFU host keys, desktop QR takeover, shared dangerous-command guardrail, and E2EE cloud sync backed by iOS Keychain / Android Keystore.

### 10. Visual Personalization, Shared Guardrail, Vault Lock & E2EE Sync
- Custom background images, 20+ color schemes, adaptive Dark/Light themes, and live Chinese/English switching.
- **Shared Production Guardrail (`wuji-automation::guardrail`)**: Protects desktop, mobile web, and native mobile sessions against `rm -rf`, reboots, `mkfs`/`dd`, `kubectl`/`helm delete`, `docker prune`, SQL `DROP`/`TRUNCATE`/unfiltered `DELETE`/`UPDATE`, Redis `FLUSHALL`, HTTP `DELETE`, and custom regexes.
- Touch ID / Windows Hello / Polkit / PBKDF2 Vault Lock, OS Keychain / AES-256-GCM encrypted vault, `.cast` session recording, 4-tier silent auto-update, and multi-backend E2EE cloud sync (GitHub Gist, GitLab Snippet, WebDAV, iCloud/OneDrive, or self-hosted `wuji-sync-server`).

---

## Keyboard Shortcuts

> All **30 actions** are live-recordable with conflict detection under **Settings → Keybindings**.

| Action | macOS Default | Windows / Linux Default |
| :--- | :--- | :--- |
| Global Command Palette | `⌘P` | `Ctrl+Shift+P` |
| Open / Return to Hosts Vault | `⌘K` | `Ctrl+Shift+K` |
| New Local Terminal / Close Pane | `⌘T` / `⌘W` | `Ctrl+Shift+T` / `Ctrl+Shift+W` |
| Split Right / Split Down | `⌘D` / `⇧⌘D` | `Ctrl+Shift+D` / `Ctrl+Shift+E` |
| Previous / Next Split Pane | `⌘[` / `⌘]` | `Ctrl+Shift+[` / `Ctrl+Shift+]` |
| Zoom Pane / Broadcast Input | `⇧⌘↵` / `⇧⌘I` | `Ctrl+Shift+↵` / `Ctrl+Shift+I` |
| **Hint Mode Keyboard Jump** | **`⇧⌘Y`** | **`Ctrl+Shift+Y`** |
| **AI Agent Prompt Queue** | **`⇧⌘J`** | **`Ctrl+Shift+J`** |
| **Vertical Workspace Sidebar** | **`⌥⌘S`** | **`Alt+Shift+S`** |
| Screen Search / Live Log Filter / Visual `htop` | `⌘F` / `⌘L` / `⇧⌘M` | `Ctrl+Shift+F` / `Ctrl+Shift+L` / `Ctrl+Shift+M` |
| Command History / Command Blocks / AI Copilot | `⌘R` / `⇧⌘B` / `⌘I` | `Ctrl+Shift+R` / `Ctrl+Shift+B` / `Alt+I` |
| Format Selection / Sanitized Copy / Wrap Toggle | `⌥⇧F` / `⌥⇧C` / `⌥Z` | `Alt+Shift+F` / `Alt+Shift+C` / `Alt+Z` |
| Export Screen Log / Zoom Font / Settings | `⌘S` / `⌘=` `⌘-` `⌘0` / `⌘,` | `Ctrl+Shift+S` / `Ctrl+Shift+=` `-` `Ctrl+0` / `Ctrl+,` |

---

## 12. `wuji` CLI, One-Click Migration & Private Sync

```bash
# 1. One-click import from Xshell / MobaXterm / FinalShell / SecureCRT / WindTerm / Navicat / OpenSSH
wuji import ~/Desktop/xshell-sessions/ --dry-run
wuji import ~/Desktop/navicat-export.ncx --format navicat --group "Production DB"

# 2. Run built-in MCP Server over Stdio for Claude Code / Codex / Cursor / Gemini CLI
wuji mcp --read-only --timeout-secs 30

# 3. Declarative jump-host & K8S pipeline management + headless verification
wuji host upsert --name "Order Service Pod" --via bastion-k8s --step "Pod>=>auto:order" --step "shell=>hlog"
wuji host verify bastion-k8s --timeout-secs 25

# 4. Query databases, generate RFC 6238 TOTP codes, probe Telnet/TCP, and sync
wuji db query prod-erp-mssql "SELECT TOP 10 name FROM sys.databases"
wuji totp bastion-prod
wuji probe 10.0.20.8 6379
wuji sync push && wuji open --host win-ad-rdp
```

---

## Download & Installation

Latest version: **`v0.6.26`** — download directly from [GitHub Releases (`v0.6.26`)](https://github.com/smxj1314/wuji-term/releases/tag/v0.6.26), the [Product Landing Page](https://smxj1314.github.io/wuji-term/), or [releases/v0.6.26](releases/v0.6.26):

| Platform & Architecture | Package | Size | GitHub Release | Repo Direct |
| :--- | :--- | :--- | :--- | :--- |
| **macOS Universal** (Apple Silicon M1–M4 & Intel, macOS 13.0+) | `WujiTerm-0.6.26-macos-universal.dmg` | 46 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-0.6.26-macos-universal.dmg) | [Download](releases/v0.6.26/WujiTerm-0.6.26-macos-universal.dmg) |
| **Linux (`x86_64`)** Desktop + CLI + Sync Server | `WujiTerm-linux-x86_64.tar.gz` | 30 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-linux-x86_64.tar.gz) | [Download](releases/v0.6.26/WujiTerm-linux-x86_64.tar.gz) |
| **Linux (`x86_64`)** CLI & Sync Tools (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-linux-x86_64.tar.gz` | 7.9 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-cli-tools-linux-x86_64.tar.gz) | [Download](releases/v0.6.26/WujiTerm-cli-tools-linux-x86_64.tar.gz) |
| **Linux (`aarch64` / ARM64)** Desktop + CLI + Sync Server | `WujiTerm-linux-aarch64.tar.gz` | 28 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-linux-aarch64.tar.gz) | [Download](releases/v0.6.26/WujiTerm-linux-aarch64.tar.gz) |
| **Linux (`aarch64` / ARM64)** CLI & Sync Tools (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-linux-aarch64.tar.gz` | 7.4 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-cli-tools-linux-aarch64.tar.gz) | [Download](releases/v0.6.26/WujiTerm-cli-tools-linux-aarch64.tar.gz) |
| **Windows 10 / 11 (`x86_64`)** Portable Desktop ZIP | `WujiTerm-windows-x86_64.zip` | 18 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-windows-x86_64.zip) | [Download](releases/v0.6.26/WujiTerm-windows-x86_64.zip) |
| **Windows 10 / 11 (`x86_64`)** CLI & Sync Tools (`wuji` + `wuji-sync-server`) | `WujiTerm-cli-tools-windows-x86_64.zip` | 6.6 MB | [Download](https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-cli-tools-windows-x86_64.zip) | [Download](releases/v0.6.26/WujiTerm-cli-tools-windows-x86_64.zip) |

### Installation Notes
- **macOS (Recommended `curl` install — avoids browser quarantine prompt)**:
  ```bash
  curl -fL -o ~/Downloads/WujiTerm-0.6.26-macos-universal.dmg \
    https://github.com/smxj1314/wuji-term/releases/download/v0.6.26/WujiTerm-0.6.26-macos-universal.dmg && \
    open ~/Downloads/WujiTerm-0.6.26-macos-universal.dmg
  ```
  If downloaded via a browser and macOS Gatekeeper reports the app is damaged or unverified, drag `WujiTerm.app` to `Applications` and run:
  ```bash
  xattr -dr com.apple.quarantine /Applications/WujiTerm.app
  ```
- **Linux (`x86_64` / `aarch64`)**: Extract the `.tar.gz` and run `./install.sh` (installs to `~/.local/bin` with desktop entry) or execute `bin/wujiterm` directly.
- **Windows 10 / 11 (`x86_64`)**: Extract the portable `.zip` and launch `wujiterm.exe` (no admin privileges required).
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

Licensed under the [MIT License](https://opensource.org/licenses/MIT). Issues, feature requests, and feedback are always welcome!
