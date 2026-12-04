# WujiTerm v0.6.24

## 新增与优化

- **远程桌面与 WebRTC 全面增强**：优化 macOS ScreenCaptureKit 与 Windows 桌面采集、WebRTC 主/客户端传输稳定性、断线重连与 Web 控制端（`desktop.html`、`desktop.js`、`desktop.css`）触控与键鼠交互体验。
- **远程控制与移动端同步升级**：重构安全护栏模块（`wuji-automation::guardrail`），增强 `wuji-mobile-core` 与 Android / iOS 客户端（`Hosts`、`Terminal`、`SFTP`、`Snippets`、`SyncVault`、`DesktopRemote`）及移动端构建发布流程。
- **基础能力与稳定性提升**：优化 `wuji-ssh`、`wuji-containers` Docker 管理、`wuji-data` SQLite 查询、`wuji-mcp` 工具调用及代码跳转（`code_jump`）体验。
