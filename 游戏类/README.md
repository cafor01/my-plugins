# 游戏类

Minecraft（NeoForge 1.21.8）的模组与光影包，取自 `D:\netease_minecraft_neoforge`。

## minecraft-mods — 15 个模组

网易启动器把文件名改写成了哈希，下表是按 jar 内元数据解出的真实名称。

| 文件 | 名称 | modId | 版本 | 体积 | 用途 |
|---|---|---|---|---|---|
| `4689850951261773293@2@14.jar` | Cupboard mod | cupboard | 3.0 | 0.02 MB | 提供方块/物品注册的通用框架，其他模组的前置 |
| `4689850951270930130@2@14.jar` | EntityCulling | entityculling | 1.10.1 | 1.51 MB | 剔除视野外看不见的实体，提升帧率 |
| `4689850951281996892@2@14.jar` | Farsight mod | farsight_view | 4.5 | 0.42 MB | 远处区块缓存，减少远景加载卡顿 |
| `4689850951292895875@2@14.jar` | Fast IP Ping | fastipping | 1.0.11 | 0.01 MB | 加速服务器延迟显示 |
| `4689850951302773100@2@14.jar` | IMBlocker | imblocker | 5.5.1 | 0.18 MB | 屏蔽输入法误触，避免打字时触发游戏操作 |
| `4689850951312375175@2@14.jar` | ImmediatelyFast | immediatelyfast | 1.12.5+1.21.8 | 0.32 MB | 批量优化 UI 与文本渲染 |
| `4689850951322325782@2@14.jar` | Iris | iris | — | 94.33 MB | 光影加载器，配合光影包使用 |
| `4689850951401061481@2@14.jar` | KeyBinding | keybinding | 1.21.8-neoforge | 0.04 MB | 按键绑定修正 |
| `4689850951411165874@2@14.jar` | Lithium | lithium | 0.18.1+mc1.21.8 | 0.78 MB | 优化游戏逻辑性能（AI、区块、物理） |
| `4689850951420874074@2@14.jar` | quick-pack | quick_pack | 1.3.1 | 0.01 MB | 快速切换资源包 |
| `4689850951430713755@2@14.jar` | Shoulder Surfing Reloaded | shouldersurfing | 1.21.8-4.14.3 | 0.23 MB | 第三人称越肩视角 |
| `4689850951440044626@2@14.jar` | Sodium Extra | sodium_extra | 0.7.0+mc1.21.8 | 0.39 MB | Sodium 的附加渲染选项 |
| `4689850951457452159@2@14.jar` | Sodium | sodium | 0.7.3+mc1.21.8 | 1.20 MB | 渲染引擎重写，大幅提升帧率 |
| `4689850951467224690@2@14.jar` | Xaero's Minimap | xaerominimap | 25.3.10 | 2.01 MB | 小地图与路径点 |
| `4687456828685462969@3@0.jar` | NeteaseOfficial | netease_official | 1.21.8 | 0.21 MB | 网易启动器自带的官方适配模组 |

合计 101.65 MB。

> `4689850951322325782@2@14.jar`（Iris）体积 94.33 MB，接近 GitHub 单文件 100 MB 上限但未超出，已正常上传。

## minecraft-光影包 — 5 个光影 + 1 个说明

| 文件 | 体积 |
|---|---|
| `BSL (推荐光影).zip` | 0.2 MB |
| `ComplementaryUnbound(中配).zip` | 0.4 MB |
| `MakeUp Ultra Fast.zip` | 0.4 MB |
| `photon-main(较低配).zip` | 1.4 MB |
| `photon-main(较低配).zip.txt` | 0.0 MB |
| `SEUS PTGI HRR Test (高配光追).zip` | 4.2 MB |

合计 6.64 MB。光影包需配合 Iris 模组使用。

## 使用

1. 把 `minecraft-mods/` 下的 `.jar` 放进游戏目录的 `mods/`
2. 把 `minecraft-光影包/` 下的 `.zip` 放进 `shaderpacks/`
3. 启动游戏，在视频设置里选择光影

文件名保持原样即可，网易启动器识别的就是这些哈希名。
