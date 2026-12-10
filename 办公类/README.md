# 办公类

办公与桌面自动化插件。

## ai自动化插件 — Copilot SDK 插件

取自 `C:\Users\ASUS\AppData\Local\copilot-sdk\cli\1.0.119-3\plugins`。

| 目录 | 名称 | 版本 | 体积 | 用途 |
|---|---|---|---|---|
| `autoimprove/` | autoimprove | 0.1.0 | 0.52 MB | 准备只读的本地性能改进流程，在私有 Windows/C# 评测器中执行 |
| `browser-use/` | browser-use | — | 3.46 MB | 浏览器自动化：让 AI 操作网页完成任务 |
| `computer-use/` | computer-use | 0.1.102 | 7.63 MB | 计算机操作自动化（预览版）：操作桌面程序 |

合计 11.61 MB。

### 各插件结构

`autoimprove/`
- `plugin.json` — 插件清单
- `extensions/` — 扩展实现
- `.release-target` — 发布目标标记

`browser-use/`
- `.plugin` — 插件标记
- `dist/` — 编译产物
- `hooks/` — 钩子脚本
- `scripts/` — 脚本
- `skills/` — 技能定义
- `.mcp.json` — MCP 服务配置
- `channel.json` — 渠道配置

`computer-use/`
- `plugin.json` — 插件清单
- `mcp.json` — MCP 服务配置
- `computer-use-mcp.exe` — MCP 服务可执行文件
- `CopilotComputerUse.exe` — 计算机操作可执行文件

### 说明

这些插件带可执行文件（`.exe`），运行时依赖对应版本的 Copilot SDK CLI。单独复制出来不保证可直接运行，完整恢复需要重新安装 Copilot SDK。
