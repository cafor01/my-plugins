# 待定

无法明确归入「游戏类」「办公类」「开发类」的插件，集中放这里并说明判断依据。

## qq桥接插件 — QQ 机器人桥接项目内置插件

取自 `D:\deepseek_agent\QQ big fish\qq-bridge\plugins`。

| 目录 | 体积 | 用途 |
|---|---|---|
| `qq-agent-presets/` | 59.3 KB | QQ 桥接的 agent 预设与工具限制逻辑 |
| `qq-mode-console/` | 8.1 KB | QQ 桥接的控制台模式 |

合计 67.4 KB。

### 为什么放在「待定」

这两个插件既不属于游戏，也不是办公软件或 IDE 的扩展。它们是本地 QQ 机器人桥接项目（`qq-bridge`）自己定义的内部插件，通过项目自身的加载机制工作，而不是通过某个通用插件管理器安装。

判断依据：

- `qq-agent-presets/` 含 `package.json`、`presets/`、`qq-self-key.mjs`、`qq-tool-restrict.mjs` —— 名字表明是会话绑定与工具权限限制逻辑
- `qq-mode-console/` 含 `package.json`、`cordis.patch.yml`、`lib/` —— 是桥接程序的模式扩展

如果按功能严格算，它们服务于「AI 对话桥接」，接近开发/自动化工具，但又不是通用开发工具插件，因此不强行塞进其他分类。

### 安全说明

`qq-self-key.mjs` 的文件名包含 "key"，容易让人误解为密钥。实际检查其内容：这是一段**会话 ID 编解码的逻辑代码**，用于把 QQ 会话 key 编码成 DSH 的 sessionId，再做一致性校验，防止模型拿错的 key 去读别的群的数据。**文件内不含任何真实密钥或令牌值**。

已确认该目录下无其他凭据文件。
