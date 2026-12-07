# WujiTerm v0.6.26

## 新增与优化

- **自动化护栏与快捷指令增强（Guardrail & Snippets）**：大幅强化 `wuji-automation::guardrail` 安全护栏规则与拦截能力，新增 `snippet_script_tests` 与批量粘贴（`batch_paste`）、实时过滤（`live_filter`）优化。
- **容器 / K8s 与终端文件传输升级**：增强 `wuji-containers` Docker/K8s 管理能力，优化文件浏览器（`file_explorer`）与 PTY 传输（`pty_transfer`）稳定性。
- **远程桌面、远控与移动端完善**：优化 `wuji-remote-desktop`（macOS ScreenCaptureKit 采集与 WebRTC 主/客户端传输）、`remote_control_modal`、Cloudflare 信令（`deploy/cloudflare-signal`）及 Android / iOS 客户端交互体验。
- **配置与基础能力提升**：完善 `wuji-config`、`wuji-data` SQLite、`wuji-mcp` 工具调用及系统菜单体验。
