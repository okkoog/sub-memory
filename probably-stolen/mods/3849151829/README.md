# Save Optimizer

Supports both the **public** and **open_beta** branches of Probably Stolen. Steam downloads the matching mod version for your game branch through the associated game versions.

## Note: the game's own autosave (the vanilla autosave at the start of a new day) is turned OFF by default
The setting “Turn off the new-day autosave” is on out of the box. Save with the quick save (default Ctrl+S) or the optional auto-save; switch that setting off in the mod settings to get the vanilla autosave back.

If you enable "Compress saves", save frequently to catch mod compatibility problems early. Current incompatibilities mainly arise when other mods try to read or modify the save text that is about to be written inside `WriteSlotFile()`. This is like starting to write answers just as the bell rings to hand in an exam. This mod cannot accommodate that behavior; the only workaround is to turn off "Compress saves".

The performance measurements below were collected on open_beta; performance on the public branch has not yet been measured.

**Measured** on one save with 1334 sold items and 1033 items in the main inventory, same machine, only the mod's master switch changed for the load, read from the mod's own load monitor (one measurement each): loading took **27.4 s** in the vanilla game and **2.8 s** with this mod (the first load after starting the game); the save file went from **34.4 MB** (vanilla format) to **1.1 MB** with "Compress saves" on and "Aggressive compression" off (all sold items kept). These numbers are with the default settings. Turning on "Aggressive compression" (off by default) makes the save even smaller, but it drops sold items nobody asks for and cannot be undone, see the description of the setting. Your result depends on how many items your save has, especially sold items.

**Large save test**: 188.3 MB in the vanilla format, 1334 sold items and 10683 items in the main inventory: loading took **130.5 s** in the vanilla game and **12.3 s** with this mod.

## Features
**Load optimizations** (only load time, saves are not modified): pre-load shortcut, fast reading of large text, interface nodes created directly under their final parents, items born in the target grid, deferred machine-interface mounting, lazy item shape/state recalculation, sold items skipping interface refresh, merged grid validation, batched settings writes, garbage collection paused during the load.

**Save compression** (three settings): "Compress saves" (on by default: lossless compact format, all sold items kept), "Aggressive compression" (off by default: smaller, but lossy) and "Compress the item feature list" (on by default; turn it off if another mod that reads the item feature list stops working with compressed saves, the save gets larger).

**Save tools**: quick save (default Ctrl+S) and quick load (default Ctrl+R), restoring counter items and the customer queue when saving while the shop is open, an optional auto-save (off by default) after the shop door is opened and after a customer leaves, more save history slots (the number is typed in the settings) with delete, bulk delete and rename.

**New-day save settings** (two settings, both off by default): "Auto-save before the night settlement" saves like a quick save at the moment “End the day” is clicked, before the night settlement starts; the save keeps the current day and loading it brings you back to just before “End the day” (it follows the same checks as the quick save, a refused save only writes a log line and never blocks ending the day). "Also compress the vanilla new-day autosave" lets the game's own autosave at the start of a new day use the compact format too; by default that autosave stays in the vanilla format (it only exists when "Turn off the new-day autosave" is off).

**Optional**: load monitor (off by default, writes timing reports in Chinese to `ModData/SaveOptimizer/LoadMonitor/`), verbose log (off by default).

## Settings
All settings are in the game's mod settings (groups "Save Optimizer", "Save History", "Master Switch" and "Shortcuts"; the group names are always in English, the setting names and descriptions follow the game language). Settings marked as needing a restart take effect after restarting the game; the compression settings take effect at the next save. With the master switch off everything about saving and loading is disabled and the game saves and loads as in vanilla (then compact saves cannot be read either).

## Save safety
- The setting "Compress saves" is **on by default**: inventory texts and the item feature list are written in a compact format and read back automatically. **Without this mod (or with it disabled) the game cannot read saves in the compact format.**
- **Before uninstalling or disabling the mod:** turn **"Compress saves" off**, then make one manual save in the game. Later saves are in the vanilla format. The game's own new-day autosave stays in the vanilla format unless you turn on “Also compress the vanilla new-day autosave” (off by default).
- **"Aggressive compression"** (off by default, needs "Compress saves") also drops sold items that are not tracked (the settlement never reads them); what is dropped cannot be restored.
- During a load a temporary copy of the save is written to `ModData/SaveOptimizer/LoadTemp/` and deleted right afterwards; the original save file is never modified.
- The default "Turn off the new-day autosave" skips the game's own autosave at the start of a new day; switch it off in the settings if you want it back.
- Try it on a copy of your save first.

## Permissions (why "read or write files")
The mod declares the `files` capability. The game's warning for it is generic ("read or write files anywhere on this computer") and the scanner cannot narrow it to one folder. The mod only reads and writes the game's own data folders (saves and `ModData`), for:
- **Load speed-ups**: reading the save file that is being loaded (the upgrade data at its start, two large texts), writing and deleting the temporary copy, writing the game settings in one go through Easy Save's in-memory file.
- **Save history management**: moving or deleting save records in the save folder when you delete, bulk delete or rename them; measuring their size.
- **Load monitor** (off by default): writing reports to `ModData/SaveOptimizer/LoadMonitor/`.

It does not touch anything outside the game's data folders and has no network, process or thread capability.

## Compatibility and limits
- The mod patches the load process. Other mods that also change loading, inventory decoding or item creation may interact with it; if you run into problems, switch the related option or the master switch off first.
- Each optimization installs on its own: if a game update removes something one of them needs, that one stays off and writes a warning while the others keep working.
- Public and open_beta use separate mod builds under this Workshop item, associated with their respective game branches. After a game update the mod manager warns if the versions do not match.

## Feedback
Leave a comment on the Workshop page. Please include the lines starting with `[Save Optimizer]` from the game log; with the load monitor on, `ModData/SaveOptimizer/LoadMonitor/latest.txt` helps too.

---

# 存档优化 (SaveOptimizer)

同时支持 Probably Stolen **正式版 public** 和 **测试版 open_beta**。Steam 根据“已关联的游戏版本”为你当前的游戏分支下载对应的模组版本。

## 注意：默认关闭游戏原版的自动存档（新一天开始时的原版自动存档）
设置“关闭新一天自动保存”默认开启。请用快捷存档（默认 Ctrl+S）或可选的自动存档来存档；在模组设置里关闭这一项即可恢复原版自动存档。

如果开启了压缩存档，建议多存档，这能提早发现模组不兼容问题。目前的不兼容主要出自于别的模组在 `WriteSlotFile()` 中尝试读写即将被写入的存档文本，这种行为相当于交卷铃声响起时动笔答题，对此本模组无能为力，只能关闭压缩存档。

以下性能数据来自测试版 open_beta 的实测，尚未测量正式版分支的性能。

**实测**：一个含 1334 个已售物品、主库存 1033 个物品的存档，同一台机器，读档时只改动本模组的总开关，数据来自模组自带的读档监视（各测一次）：读档耗时原版 **27.4 秒**，装本模组 **2.8 秒**（启动游戏后的第一次读档）；存档文件从 **34.4 MB**（原版格式）变为 **1.1 MB**（开启“压缩存档”、关闭“激进压缩”，已售物品全部保留）。以上是默认设置下的数据。开启“激进压缩”（默认关闭）后存档会更小，但会舍弃没有人要的已售物品，且无法恢复，见该设置的说明。具体效果取决于你的存档里的物品数量，尤其是已售物品。

**大存档测试**：原版格式 188.3 MB，1334 个已售物品，主库存 10683 个物品：读档耗时原版 **130.5 秒**，装载本模组后 **12.3 秒**。

## 模组功能
**读档优化**（只影响读档耗时，不修改存档）
- 前置读取捷径：开始读档前不再让 Easy Save 解码整个存档，只取需要的几个升级状态。
- 快速读取大文本：读档时让 Easy Save 读一份把两段巨大库存文本清空的临时副本，这两段由本模组批量读取。
- 界面节点直接创建在最终父节点下，物品出生在目标网格下，机器界面推迟挂载，减少 `SetParent` 搬动。
- 物品形状状态懒重算、合并物品出生时的重复重算、化学品初始化合并。
- 已售物品不刷新界面（读取时按需创建，保证不会拿到空节点）。
- 网格校验合并、设置批量写入、读档期间暂停垃圾回收。

**存档压缩**（三个设置）：“压缩存档”（默认开启，无损的紧凑格式，保留所有已售物品）、“激进压缩”（默认关闭，更小，有损）和“压缩物品特性列表”（默认开启；如果某个读取物品特性列表的模组在压缩存档下失效，可以关闭，存档会变大）。

**存档增强**：快捷存档（默认 Ctrl+S）、快捷读档（默认 Ctrl+R）、营业中存档会恢复柜台物品和排队顾客、可选的自动存档（默认关闭，在开门后、客人离开后自动存档）、存档记录数量扩展（数量在设置里手动输入）并支持删除、批量删除、改名。

**新一天存档设置**（两个设置，默认都关闭）：“过夜结算前自动存档”会在点击“结束一天”的那一刻、夜间结算开始之前，像快捷存档一样自动存档；这次存档保留当天的日期，读取后回到刚要结束一天之前（检查条件与快捷存档相同，被拒绝时只写一条日志，不会阻止结束这一天）。“原版新一天自动存档也使用压缩存档”让游戏自己在新一天开始时的那次自动存档也使用紧凑格式；默认保持原版格式（只有关闭“关闭新一天自动保存”时才会有这次自动存档）。

**可选**：“读档监视”（默认关闭，只读诊断，把各阶段耗时写进 `ModData/SaveOptimizer/LoadMonitor/`）、“详细日志”（默认关闭）。

## 设置
所有设置在游戏的模组设置里，分组为“存档优化（Save Optimizer）”“存档记录（Save History）”“总开关（Master Switch）”“快捷键（Shortcuts）”（受游戏限制，分组标题在游戏里固定显示英文，设置的名称和说明跟随游戏语言）。带“需要重启”标记的修改后重启游戏生效；压缩类设置修改后下一次保存生效。总开关关闭后，所有和存档、读档有关的功能都停用，游戏按原版存读档（此时同样读不了紧凑格式的存档）。

## 存档安全
- 设置里的“压缩存档”**默认开启**：保存时库存文本和物品特性列表改写为紧凑格式，读档时自动识别。**没装本模组（或模组被停用）时，游戏读不了紧凑格式的存档。**
- **卸载或停用本模组之前**：在设置里关闭“压缩存档”，再在游戏里手动存一次档。之后的存档就是原版格式。游戏自己在新一天开始时的自动存档默认保持原版格式，除非你开启“原版新一天自动存档也使用压缩存档”（默认关闭）。
- “激进压缩”（默认关闭，需要先开启“压缩存档”）还会舍弃没被追踪的已售物品（结算不会读它们），丢掉的无法恢复。
- 读档时会在 `ModData/SaveOptimizer/LoadTemp/` 临时写一份副本，读完就删，原存档文件不会被修改。
- 默认开启的“关闭新一天自动保存”会跳过新一天开始时游戏自己的自动存档，可在设置里关闭这一项。
- 建议先用存档副本试用。

## 权限说明（为什么需要“读取或写入文件”）
本模组声明了 `files` 能力。游戏对这个能力的提示是通用文案（“读取或写入此电脑上任意位置的文件”），扫描器无法把它限定到某个文件夹。本模组实际只读写游戏自己的数据文件夹（存档和 `ModData`），用在这几处：
- **读档加速**：读取当前要读的存档文件（取开头的升级数据、批量读两段大文本）；读档时在 `ModData/SaveOptimizer/LoadTemp/` 写一份临时副本，读完立即删除；用 Easy Save 的内存文件把游戏设置一次写入。
- **存档记录管理**：你在游戏里点删除、批量删除、改名时，在存档文件夹里移动或删除对应的存档记录；统计记录大小。
- **读档监视**（默认关闭）：把报告写进 `ModData/SaveOptimizer/LoadMonitor/`。

不访问游戏数据文件夹以外的位置，没有网络、进程、线程能力。不需要上面这些功能的话，可以不启用本模组。

## 兼容和限制
- 本模组直接修改读档流程（Harmony 补丁）。和同样修改读档、库存解码、物品创建的其它模组一起使用时，可能互相影响；遇到问题请先在设置里关闭相关项或总开关再试。
- 每个优化功能独立安装：游戏更新导致某个功能找不到所需成员时，该功能自动不启用并写警告，其它功能不受影响。
- 正式版和测试版使用同一工坊条目下分别关联对应游戏分支的模组构建。游戏更新后，版本不匹配时模组管理器会提示。

## 反馈
创意工坊页面留言。反馈问题时请附上游戏日志里 `[Save Optimizer]` 开头的行；如果开了“读档监视”，附上 `ModData/SaveOptimizer/LoadMonitor/latest.txt` 更有帮助。
