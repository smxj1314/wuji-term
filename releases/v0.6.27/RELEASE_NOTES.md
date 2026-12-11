# WujiTerm v0.6.27

## 新增与优化

- **新建连接区分「SSH 主机」与「本地终端」**：主机库「+ 新建连接」的连接协议拆分为两项，各用独立表单。本地终端只需填写启动命令（可一键填入系统默认 Shell），不再出现 SSH 端口、用户名、口令、私钥与跳板机字段；保存时按所选类型写入，不再根据输入内容猜测。同时修复本地终端被写入 SSH 防踢心跳、命令名不是常见 Shell 的本地配置在编辑后被误存为 SSH 主机两处问题。
- **Pro 授权体系基础（`wuji-license`）**：新增 Ed25519 离线 / 在线授权引擎、功能权益与 Free / Pro 分级结构、桌面端「账号与 Pro 订阅」设置页（`license_ui`）以及 `wuji license` 命令行（状态查询、邮箱登录、设备码登录、兑换权益码、设备管理等）。本版本安装包以全部功能解锁的模式构建，未启用 Free / Pro 限制。
- **官方宣传网页与 Web 部署**：新增官网宣传页 `web/`（含隐私政策、服务条款与支持页）、Cloudflare Workers 部署工程 `deploy/cloudflare-web` 及一键部署脚本 `scripts/deploy-web-cloudflare.sh`。
- **移动端结构整合**：Android 工程并入 `mobile/android`（移除旧的 `android/` 目录），`wuji-mobile-core` 新增应用内购买与授权同步的 UniFFI 桥接（`license.rs`），相关构建与打包脚本随之调整。
- **打包与依赖合规**：各平台打包脚本支持 `WUJI_DEV_UNLOCK` 开关，Linux Docker 打包脚本会把该变量传入容器；更新依赖许可证检查脚本与 `deny.toml` 白名单（uniffi 系列 MPL-2.0 等）；MCP Server 增加按授权分级开放远程执行与文件读写工具的开关。
