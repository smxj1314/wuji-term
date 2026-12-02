# WujiTerm v0.6.22

## 新增功能

- **容器管理工作台（Container Studio）**：新增 `wuji-containers` 与可视化容器管理界面，支持本地与远程容器查看、管理及快捷进入。
- **MCP Server 集成中心（MCP Studio）**：新增 `wuji-mcp` 与 MCP Server 管理工作台，支持统一配置与调试 Model Context Protocol 服务。
- **SQLite 数据库支持与配置导入器**：新增 `wuji-data` SQLite 数据库查询支持，以及主机配置导入器（`importer`）。
- **移动端核心库（Mobile Core）**：新增 `wuji-mobile-core` 与跨平台构建脚手架，并独立拆分 `wuji-ssh` 模块。

## 架构与包管理优化

- 移除旧版内置用户态 VPN 模块（`wuji-vpn`），精简核心依赖并优化 Linux DEB/RPM 打包与桌面入口配置。
