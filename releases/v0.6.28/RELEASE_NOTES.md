# WujiTerm v0.6.28

## 问题修复与体验优化

- **修复 macOS `.app` 启动本地裸命令报错（`failed to spawn shell command`）**：当 WujiTerm 通过 Finder / Dock / Spotlight（LaunchServices）启动时，进程仅继承精简系统 `PATH`（`/usr/bin:/bin:/usr/sbin:/sbin`），导致位于 `/usr/local/bin`、`/opt/homebrew/bin`、`~/.local/bin` 或自定义用户路径中的本地命令配置无法直接启动。现在 Unix PTY 启动阶段会自动补全常用路径与 `/etc/paths*`、展开 `~` 并按补全后的 `PATH` 解析可执行文件（支持软链接），若仍未命中则兜底探测并缓存用户登录 Shell 的 `PATH`，同时完整尊重 `profile.env` 中显式配置的 `PATH`。
- **错误提示信息增强**：终端连接启动失败与分屏启动失败的状态栏提示展示完整错误链（含底层 OS 错误原因），便于快速定位问题。
- **构建说明**：本版本安装包以全部功能解锁模式构建，覆盖 macOS Universal（Apple Silicon & Intel）、Linux（`x86_64` / `aarch64`）与 Windows 10/11（`x86_64`）。
