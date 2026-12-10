# my-plugins

本机正在使用的插件归档，按用途分类保存。

## 结构

- `游戏类/` — Minecraft 模组与光影包
  - `minecraft-mods/` — 15 个模组（.jar）
  - `minecraft-光影包/` — 5 个光影包（.zip）
- `办公类/` — 办公与自动化插件
  - `ai自动化插件/` — Copilot SDK 插件（浏览器操作、计算机操作、自动改进）
- `开发类/` — 开发工具扩展
  - `trae-python扩展/` — Trae / VS Code 的 Python 扩展
- `待定/` — 用途无法明确归入以上分类的插件
  - `qq桥接插件/` — QQ 桥接项目内置插件

各分类目录下另有 README 说明来源与清单。

## 来源

插件文件直接从本机实际安装位置复制，**内容未做任何修改**：

| 分类 | 来源路径 |
|---|---|
| 游戏类/minecraft-mods | `D:\netease_minecraft_neoforge\mods` |
| 游戏类/minecraft-光影包 | `D:\netease_minecraft_neoforge\shaderpacks` |
| 办公类/ai自动化插件 | `C:\Users\ASUS\AppData\Local\copilot-sdk\cli\1.0.119-3\plugins` |
| 开发类/trae-python扩展 | `C:\Users\ASUS\.trae-cn\extensions` |
| 待定/qq桥接插件 | `D:\deepseek_agent\QQ big fish\qq-bridge\plugins` |

## 说明

- 本仓库只保存插件本体，不含令牌、凭据、缓存、日志等运行数据
- 插件配置未做改动，保留复制时的原始文件内容
- 模组的原始文件名由网易启动器改写为哈希形式，真实名称见 `游戏类/minecraft-mods/README.md`
- 本仓库用于备份与迁移，不对插件做版本升级或代码重构
