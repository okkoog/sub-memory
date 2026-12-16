# Snake Ranch 0.8.5 — 神话变异「巴蛇」与玉米蛇成长外观 / Meet the mythical Bashe and watch corn snakes grow

> **Español:** traducción de la comunidad por **FastWey**, interfaz y manual de Snake Ranch incluidos. / **Spanish:** community translation by **FastWey**, covering the UI and the in-game Snake Ranch handbook.
>
> **Русский:** интерфейс и внутриигровой справочник Snake Ranch переведены на русский. Перевод не проверен носителем языка или сообществом; сообщайте о неточностях. / **Russian:** the UI and in-game handbook are translated into Russian. The translation has not been reviewed by a native speaker or the community; please report inaccuracies. / **俄语：** 界面与游戏内手册已接入俄语，尚未经母语或社区审校。

- 巴蛇骨剑改为原版 3D 打印机路线：三档芯片 150 / 300 / 450，每单消耗 1 根巴蛇骨和 1 块任意纯度金属锭；打印机通电后自动开工，主动取消会损失已经投入的骨与锭，成品剑值 600 / 1,000 / 1,600，真完美再 +20%。 / Bashe bone swords now run through the native 3D printer: tier chips cost 150 / 300 / 450 and each order consumes one Bashe bone plus one metal ingot of any purity. A powered printer starts automatically; cancelling loses the bone and ingot already paid in. Sword values are 600 / 1,000 / 1,600, with a further +20% for true perfect purity.
- 满仓待领：打印输出和溢出口都满时，成品进入待领；芯片锁定并绑定该打印机，腾出位置、重开或再读档后只交付一次。 / Full-storage pending delivery: when both the output and overflow are full, the finished sword waits as a pending claim. The chip stays locked and bound to that printer, and the claim is delivered once after space is freed, the game is reopened, or the save is loaded again.
- 蛇夫人自然到访时会补三档打印芯片库存，不额外开固定货架；旧柜台骨剑合成入口已退役，已有骨、锭和芯片保留，不需要新开档。 / The Snake Lady restocks all three printer chips on her natural visits without a separate fixed shelf. The old counter bone-sword entry is retired; existing bones, ingots and chips are kept, and no new save is required.
- 玉米蛇成长外观：幼体 48×16、亚成体 64×16、成体 64×48，按成长进度换图；旧档或目标格被阻塞时保留旧图与旧格，不强行挤占。 / Corn-snake growth art: juvenile 48×16, subadult 64×16 and adult 64×48 swap with growth progress; an old save or a blocked target cell keeps its previous sprite and footprint instead of forcing a move.
- 蛇胆满仓不再销毁：优先走原版合法落点；全部满时进入待领取，腾出位置、重开或读档后自动补发。每条待领取记录带 claim id，已落位的物品不会被重复补发；产出条件与价格不变。 / Full storage no longer destroys a gallbladder: the original legal slots are tried first, and a full store keeps the item as a pending claim. It is delivered once a slot opens, after reopening, or on load. Each claim carries an id, so an already placed item is not duplicated; yield conditions and values are unchanged.
- 自动屠宰蛇胆修正：肉、骨、皮先占托盘，蛇胆只使用剩余格子；放不下时转待领，不再因为蛇胆抢走最后一格而导致整次屠宰失败。待领胆只在尸体真正销毁后才可兑现，屠宰失败或重试不会提前发胆或重复发胆。 / Auto-butcher gallbladder fix: meat, bone and skin take the tray first, and the gallbladder uses only a remaining cell; when none is left it becomes pending instead of stealing the last cell and failing the whole butcher. A pending gallbladder can be redeemed only after the carcass is actually destroyed, so a failed or retried butcher cannot deliver early or twice.
- 同源恢复重试去重：同一具尸体的第一次屠宰已经留下有效待领胆时，用同一 UID 恢复尸体再屠宰不会生成第二枚蛇胆；肉、骨、皮仍按原顺序先落位，旧待领记录只结算一次。 / Same-source retry deduplication: if the first butcher of a carcass already has a valid pending gallbladder, retrying the same UID does not create a second one; meat, bone and skin still place first in their original order, and the old claim settles only once.
- 战斗效果目录在库存场景尚未加载时先延迟，不再每次刷新都报错；进入战斗或目录可用后重试，成功后只记录一次 resolved 诊断。 / Combat effect directories that are not loaded in inventory scenes are now deferred instead of erroring on every refresh; the effect is retried in combat or when the directory becomes available, with one resolved diagnostic on success.
- 蛇夫人交换与蛇蜕委托入口改用原版 `$` 与 `cancel` 图标，不再创建不存在的 `yes` 图标。 / The Snake Lady exchange and shed-order entries now use the native `$` and `cancel` icons instead of the missing `yes` icon.
- 俄语：界面、对话、物品与提示、玉米蛇三阶段、巴蛇、蛇胆待领、芯片打印机和整本《养蛇手册》已接入俄语；保留中英西三语与 FastWey 西语署名。俄语尚未经母语或社区审校。 / Russian: the interface, dialogue, items and tooltips, the three corn-snake growth stages, Bashe, pending gallbladder claims, chip printer and the whole in-game handbook are now available in Russian, alongside Chinese, English and Spanish; the FastWey Spanish credit is kept. The Russian translation has not yet been reviewed by a native speaker or the community.
- 升级前建议备份存档；0.8.5 保留巴蛇打印机、玉米蛇三阶段和四语内容，已有存档继续使用。 / Back up your save before updating; 0.8.5 keeps the Bashe printer, the three corn-snake growth stages and all four languages, and existing saves continue to work.

## 0.8.4 — 玉米蛇优先投喂与首王保底 / Corn feed priority and the 24th-egg king guarantee

- 玉米蛇优先投喂：解除宠物保护的玉米蛇留在王蛇笼里，开餐时会排在鼠类前面；同笼多只时先吃最轻的，不是随机挑。保护中的玉米蛇不会被吃，王蛇提示会说明没开餐的原因（保护、超重、正在消化、当前没有进食需求等）。 / Corn snakes left in a king's cage with pet protection removed are eaten before rats; among several, the lightest goes first rather than a random pick. Protected corn snakes are never eaten, and the king's tooltip explains why no meal started (protected, overweight, digesting, no demand, and so on).
- 首王保底修到第 24 枚：每个存档只保底一次；从第 1 枚合格入库蛋开始计数，到第 24 枚先按自然概率判定，没出王蛇蛋才补一枚。蛋真正入库才计数，入库后资格永久消耗，卖掉或丢失也不补发；读档补账按母蛇、窝号和窝内序号定位；满笼或位置被拒不丢配额，会换下一条成年蛇重试。 / The first-king guarantee now runs to the 24th stored egg: once per save, the 24th eligible stored egg first rolls the natural king chance and only then receives the guaranteed king egg. An egg counts only after it actually reaches storage; once stored the guarantee is spent for good, even if the egg is later sold or lost. Reload repair identifies the clutch by mother, clutch number and egg index; a full cage or a refused slot no longer burns the quota and the next adult is tried.
- 西班牙语：界面和游戏内《养蛇手册》新增西语（社区翻译：FastWey）。 / Spanish: the interface and the in-game handbook now include Spanish (community translation by FastWey).
- 夜间报告不再显示“夜间结算耗时…”性能诊断行；详细耗时仍记录在 `Player.log`。 / The night report no longer prints the “Night settlement took…” performance diagnostic line; timing details still go to `Player.log`.
- 升级前建议备份存档；0.8.4 会迁移旧的保底记录，不需要新开档。 / Back up your save before updating; 0.8.4 migrates the old guarantee record, so no new save is required.

## 0.8.3 — 护蛋围拢 / Egg guarding actually coils

> **Español:** traducción de la comunidad por **FastWey**, interfaz y manual de Snake Ranch incluidos. / **Spanish:** community translation by **FastWey**, covering the UI and the in-game Snake Ranch handbook.

- 成年蛇现在真的会围住受精蛋：笼里排得下就围，满级 16×30 笼里的大蛇也不会再因为搜索次数用尽而提前放弃。 / Adult snakes now really coil around fertile eggs: they coil whenever the ring fits, and large snakes in a maxed 16×30 cage no longer give up early when the search runs out of tries.
- 蛋的提示分三态：已围住、暂时没围上、当前蛇种没有围蛋形态；中英说法一致。 / The egg line now tells three states apart — coiled around, not coiled yet, and this species has no guard coil — in both languages.
- 首选蛇排不下、或位置被游戏拒绝时，换下一条成年蛇继续试，不再整笼放弃；被拒绝的蛇和蛋原地不动。 / If the first snake does not fit, or the game refuses its slot, the next adult is tried instead of giving up on the cage; the refused snake and the eggs stay put.

# Snake Ranch 0.8.2 — 骨酒 T6、蛇夫人回收与双姿态 / T6 bone wine, buy-back channel and two poses

- 骨酒新增第四档 T6「双王骨」：一整瓶 T5 成品酒（琼浆玉液）配两根王蛇骨。基础价 400，陈年每夜仍加 3。四档重新切分：1–3 分 T3、4–5 分 T4、6 分 T5、7 分 T6，所以 T5 至少要有一根王骨，T6 只能是「T5 基酒 + 双王骨」。 / Bone wine gains a fourth tier, T6 “Twin King”: one whole T5 bottle plus two King bones, base value 400 and the same 3 per night of aging. The score split is now 1–3 T3, 4–5 T4, 6 T5, 7 T6, so T5 needs at least one King bone and T6 is only a T5 base with two.
- 修正 T5 的酒质条件：写进原版的分数改为原生分数（T5 与 T6 都写 6）。此前把档位号当分数写，T5 写 5 会被原版判成 T4（臻品窖藏）。开酿与完成两处都改了。 / Fixed the T5 quality condition: the score written into the native field is now the native score (6 for both T5 and T6). The tier number used to be written as a score, so a T5 read as native T4. Both the start and the finish path now use the native score.
- 蛇夫人新增固定回收渠道：发酵完成的骨酒 T3–T6 全收，低质按 100 收；发酵中、假标、被揭穿和她自家货架不收。钱包改为 6000 + 每天 50，取消原来的随机额度，后期酒价再高也买得起。 / The Snake Lady now buys finished bone wine as a fixed channel: T3–T6 at full value, low-quality at 100; fermenting, fake-labelled, exposed and her own shelf bottles are refused. Her wallet is 6000 plus 50 per day with no random roll, so the aging price cannot lock the wine out.
- 普通雌眼镜蛇亚成年新增侧身图。姿态由既有变异种子固定，约各半，只影响外观；读档、进食后回到常态、静养归来都恢复同一条蛇原本的姿态，格位与状态优先级不变。 / The ordinary subadult female cobra gains a side pose. The pose is fixed by the existing mutation seed, roughly half and half, and is cosmetic only; a load, a finished meal or a return from rest restores that same snake's pose, with footprint and state priority unchanged.
- 兼容：旧版 7 分的 T5 仍按 T5 读取（档位以保存的档位标签为准，不靠分数猜）。**回退到 0.8.1 前请恢复升级前的存档备份**：0.8.1 不认识 T6 的档位值，会走它的旧品质回退并无限递归，读到含 T6 的存档可能直接崩溃，不只是掉档。 / Compatibility: an old 7-score T5 still reads as T5 because the saved grade tag decides the tier, not the score. **Before going back to 0.8.1, restore the backup you made before upgrading**: 0.8.1 does not know the T6 grade value, takes its old quality fallback and recurses forever, so a save containing a T6 bottle can crash instead of merely dropping a tier.

# Snake Ranch 0.8.1 — 偷蛋/成长信息、概率设置与贴图修复 / Clearer theft and growth info, probability settings and sprite fix

- 卸载说明补强，顺序固定为「备份 → 保持启用并疏散 → 另存疏散档 → 关闭游戏并移出模组」：先备份存档与模组目录；模组仍启用时解开交配载体、取出捕蛇夹模块、清空蛇笼/测试箱/内层容器；另存疏散档后再关游戏移出目录；停用后只读副本且不要保存；误停用时在写盘前结束进程、重新启用后读原档。 / Expanded uninstall guidance in a fixed order — back up, evacuate while enabled, save an evacuated slot, quit and move the folder out: back up saves and the mod folder first; release mating carriers, empty catching kits, snake cages and nested containers while the mod is still enabled; save the evacuated slot before quitting; afterwards load only a copy and do not save; if disabled by mistake, kill the process before any write and reload the original with the mod re-enabled.

- 护蛋设置与提示改为“偷蛋鼠成功率”，明确这是老鼠单次挑战的成功率，不是护蛋成功率；蛋的提示新增“剩余孵化期至少一次偷蛋事件”的累计概率，默认 5% 在剩余 8 夜约 34%。 / The egg-guard setting and tooltip now say “egg-thief rat success rate”, making clear it is the rat's per-attempt chance, not the guard's success rate. Egg tooltips add the cumulative chance of at least one theft over the remaining hatch nights: 5% over 8 nights is about 34%.
- 未成年蛇的成长提示新增“按当前平均进度约还需多少夜”，并保留“生理日”作为成长进度单位；喂食和消化仍会改变实际速度。 / Juvenile growth tooltips add a rough “nights remaining at the current average pace” estimate while keeping physiological days as the progress unit; feeding and digestion still change the real pace.
- 概率设置：拾荒遇蛇、拾荒安全蛋、拾荒王蛇蛋（捡到蛋后的条件概率）、交配王蛇蛋倍率、纯色变异等滑条旁实时显示当前数值。王蛇只有两条来源：拾荒直接捡到王蛇蛋；普通眼镜蛇交配时逐枚受精蛋概率变异。吃食变异不再产生王蛇。 / Probability settings now show live numeric values beside the sliders for scavenger encounters, scavenged safe eggs, scavenged king eggs (conditional on finding an egg), the mating king-egg multiplier, and pure-color morphs. King cobras have only two sources: a king egg found while scavenging, or a per-egg mutation during a common-cobra mating. Feeding no longer produces king cobras.
- 动态贴图兜底：读档后 `useSpriteFromMod` 尚未恢复时，渲染器会优先从本模组的 `Sprites` 解析；鼠阶段、骨酒三档、交配图不再因为原生图集查不到而显示问号。死鼠仍走原版尸体图。 / Dynamic sprite fallback: before `useSpriteFromMod` is restored after a load, the renderer now resolves our own `Sprites` first. Rat stages, all three bone-wine tiers, and mating images no longer show the dummy question mark; dead rats still use the native corpse sprite.

# Snake Ranch 0.8.0 — Auto Rat 兼容提示 / Auto Rat overlap notice

- 已知重叠检测现在识别 Auto Rat Ranch 的实际 ID `deep_space.auto_rat_ranch`，并与 `ratlin` 共用标签去重；两个都装时只提示一次。仍然只提示，不自动禁用对方。 / Known-overlap detection now recognizes Auto Rat Ranch's actual ID `deep_space.auto_rat_ranch`, shares and deduplicates the label with `ratlin`, and warns once when both are installed. It still only warns and never disables the other mod.

# Snake Ranch 0.7.19.12 — 蛇夫人按日到访与收购活蛇 / Day-gated visits and live-snake buying

- 蛇夫人改由原版“生成顾客”钩子按日判定：解锁后次日来一次，之后固定每周三来，同一天最多一位。不再用未来客队列和到达回执，玩家把她请走、没叫到柜台或当天重开店都不会让她第二天再来。电话 8848 仍是次日到访，落在周三时合并成一次。 / The Snake Lady is now injected by the native customer-generation hook: one intro visit the day after unlocking, then every Wednesday, at most one per day. The future-client queue and arrival receipt are gone, so dismissing her, never serving her, or reopening the shop the same day cannot bring her back the next day. The 8848 booking still arrives the next day and merges into a Wednesday when they coincide.
- 她开始收购活蛇和四种蛋：普通眼镜蛇、玉米蛇、王蛇，以及 `bastard_egg`、`rat_snake_egg`。死蛇和柜台上的样品不收。 / She now buys live snakes (common cobra, corn snake, king cobra) and two more eggs (`bastard_egg`, `rat_snake_egg`). Dead snakes and her own display stock are refused.
- 收购额度下限提高到 6000，仍按每次到访的钱包递减，不限制玩家卖多少件；单价不变。满变异 8 kg 王蛇约 5065，也在额度内。 / Her wallet floor rises to 6000. It is still a per-visit wallet that spends down, with no limit on how many items the player sells, and unit prices are unchanged. An 8 kg full-mutation king at ~5065 fits.

# Snake Ranch 0.7.19.11 — 护蛋挑战、孵化与兼容性 / Egg-guard challenges, hatching and compatibility

- 护蛋挑战成功率可在模组设置里调为 0–100%，默认 5%。次晨日报汇总偷蛋成功、登阶和反咬。 / Set the egg-guard challenge success rate to 0–100% in Mod Settings (default 5%). The morning report groups egg thefts, ascensions and bites.
- 修复登阶鼠过夜变成问号。精简护蛋与蛇毒描述。 / Fixed ascended rats turning into question marks overnight. Shortened egg-guard and venom descriptions.
- 蛇蛋只在自有动物笼主格自动孵化。调整净水器的蛇毒补丁，避开与 PerkPlus 旧补丁冲突的入口。 / Snake eggs hatch automatically only in the main grid of a player-owned animal cage. The venom patch avoids the purifier entry point that conflicts with an older PerkPlus patch.

# Snake Ranch 0.7.19.10 — 旧档与交配存档保护 / Legacy identity and mating save safety

- 防止原版重建缩小已升级的蛇笼主格。读档时按保存的等级和物品实际占格恢复容量，保持原物品和格位。 / Native grid rebuilds preserve upgraded snake-cage capacity. Loaded cages restore capacity using their saved level and the space their contents occupy, keeping the original items and positions.
- 归笼完成后，即使清理标签的回调出错，也能恢复保存流程。交配动画和占格规则沿用。 / Saving can recover when a tag cleanup callback fails after the snakes return to their cage. Mating visuals and footprint rules are unchanged.
- 静养按实际笼子判断是否搬动。旧档中能唯一确认笼子的进度保留，笼号缺失或重复的进度重新计夜。 / Isolation rest detects moves using the actual cage. Old progress carries forward when the cage can be identified uniquely. Progress restarts if the cage ID is missing or duplicated.
- 大存档的入库诊断会检查关联物品的最终归属，并记录漏入库的数量和少量样本。 / Final inventory diagnostics check related items in large saves and report counts and a few examples of missing items.
- 旧档补号会跳过已占用编号。保留蛇的既有妊娠和蛇蛋，无法辨认亲本的配对可在下次合格时重新开始。 / Legacy ID repair skips IDs already in use. Existing pregnancies and eggs are preserved. Pairings whose parents cannot be identified can restart when eligible.
- 交配入场转移失败时优先恢复原蛇。若有蛇暂时无法接回可存档的库存，游戏会暂停保存，直至恢复。 / A failed mating transfer restores the original snakes. If a snake cannot be reattached to a saveable inventory, saving pauses until recovery.
- 修复旧档同编号造成的玉米蛇鉴定特性错挂和蛇蜕漏发。检查员事件遇到重复编号时保留待结算记录，避免误伤或误扣。 / Repairs misattached corn-snake claims and missed sheds caused by old ID collisions. Inspections retain unresolved records when duplicate IDs make the target ambiguous.

# Snake Ranch 0.7.19.9 — 旧档繁殖修复 / Legacy breeding fix

- 载入旧档时自动为仍缺少编号的自有活蛇补上原生编号。无法确认亲本的旧配对会释放预留，蛇可在下一次满足条件时重新配对。已成立的妊娠和已有蛇蛋保留。 / Loading an older save assigns native IDs to owned live snakes that lack them. Old pairings with unverifiable parents release their reservations so the snakes can pair again when eligible. Established pregnancies and existing eggs are preserved.
- 新建赠礼蛇、拾荒蛇和其他直接创建的活蛇使用原生编号。 / Starter gifts, scavenged snakes and other directly created live snakes receive native IDs.

# Snake Ranch 0.7.19.8 — 蛇骨酒基酒补全 / More snake-bone wine bases

- 红啤酒、Nudka、阴光莓果酿均可整瓶加入发酵瓶，配恰好两根普通眼镜蛇骨，酿成劣质蛇骨酒。基础价 100 信用点，陈年每夜加 3。荧光莓果酿 T1–T5 继续使用原有配方。 / Brew low-quality snake-bone wine using one whole red beer, Nudka, or Gloomberry Wine and exactly two common cobra bones. It starts at 100 credits and gains 3 per night. Bloomberry Wine T1–T5 uses the existing recipes.
- 以红啤酒开酿，成功返还 1 只 `empty_beer_bottle`，先放发酵瓶所在自有库存，再找其他自有店内库存；全部满格时提示腾位，红啤酒和蛇骨原样保留。 / A successful start with red beer returns one `empty_beer_bottle`, first to the fermenting bottle's own inventory, then to another player-owned store inventory. If all are full, the start is rejected with a space prompt and the red beer and bones stay intact.
- 发酵中的酒读档后仍是发酵状态，不再被补成成品；只有成品才补建或恢复酒质特征。空瓶落位失败时整笔开酿回滚，回滚回调不会重复开酿。 / A fermenting bottle stays fermenting after load and never receives a finished-quality feature; only finished bottles get one. If empty-bottle placement fails, the whole start rolls back and the rollback callback cannot start a second transaction.
- 标签机可把劣质酒标成蛇骨酒 T3，估值 200；买家识破后保留原 T3 假标签、真实品质为劣质，议价界面划掉旧标签；两个换标入口永久锁定，刷新时价格已回到 100。 / The labeler can mark the wine as T3 for a 200-credit estimate. After exposure the original T3 fake label and the real low quality both remain, the haggle display strikes the old label, both relabeling entries stay locked, and the refreshed value is already 100.
- 中英手册产物页列出三种劣质蛇骨酒基酒。 / The products page in both handbook languages lists the three low-quality wine bases.

# Snake Ranch 0.7.19.6 — 旧测试箱读档修复 / Legacy test case load fix

- 仅修复旧档 `snake_ranch.test_case` 的库存节点索引：把已确认旧布局的直属子物品从节点 `2` 迁移到当前节点 `1`，让原生读档重新挂接箱内物品。不改物品、实例 ID、数量、落点或箱内蛇笼自己的子库存索引。 / This hotfix only remaps the confirmed legacy `snake_ranch.test_case` direct-child inventory index from node `2` to current node `1`, so native loading can attach the test-kit contents again. Item references, instance IDs, counts, placement data and each cage's own child indices are unchanged.
- 其他容器、未知或混合布局不迁移；严格读档校验保留。 / Other containers and unknown or mixed layouts are not migrated; strict load validation remains.

# Snake Ranch 0.7.19.5 — 交配与检查员修复 / Mating and inspection fixes

- 双方平时照常进食，首夜至少半饱即可开始交配。蛇球展示持续到下一次夜结，亲蛇在完成夜各多消耗一份维持量。孕期挨饿仍会掉血。 / Both parents feed as usual and need to be at least half full to mate. The group stays visible until the next night, when each parent spends one extra maintenance ration. Starvation during gestation still costs health.
- 检查员的蛇提醒记住已选答案。若结果页被接管，等界面空出来后按原选项结算。两个提示的选项改用原版按钮图标。 / The inspection prompt keeps your answer through dialogue changes and resolves once the screen is free. Both prompts use the native choice icon.

单蛇在储备行显示昨夜新吃的肉量和维持量缺口。蛇笼最多显示一行笼内合计。仅在吃到公共肉食或维持量不足时出现。 / A snake's reserve line shows last night's new meat intake and any maintenance shortfall. The cage shows one summary line when snakes ate shared meat or came up short.

## 同笼分食 / Shared cage feeding

- 每条蛇先用自己的可用储备。笼内肉食按扣除当晚消耗后的相对饱食度分配，先给最饿的蛇补一晚维持量，余粮才用来补饱食和成长。仍在消化鼠餐的蛇只从公共食物补维持缺口。 / Snakes use their own available reserves first. Shared meat covers up to one night of maintenance per snake, starting with the lowest relative fullness after nightly costs. Any food left can replenish fullness or fund growth. A snake still digesting prey can draw only for maintenance.
- 投料机可按量分配。散肉按整件吃，超出当下所需的热量保存在该蛇账本里。笼内专用槽和格子里的投料机均可供肉。 / Dispensers supply measured portions. Loose meat is eaten in whole units, with excess calories kept in the snake's ledger. Dispensers in the dedicated slot and cage grid both supply meat.

## 已包含的更新 / Included updates

- **淬毒成品保留原物的出售类别。** 普通 .22 每发用 0.5 mL，基础价由 20 升到 40 信用点。单件近战用 1.0 mL，满涂层为原武器增加 45 信用点基础价，涂层消耗后价格恢复。成交价依买家和原版议价规则计算。 / Coated items keep the original trade category. A .22 round uses 0.5 mL and rises from 20 to 40 base credits. A full 1.0 mL coating adds 45 base credits to an individual melee weapon until the coating is spent. Actual payouts follow each buyer's trade rules.
- **.22 首个否决可诊断。** 弹药加工入口现在按一次操作记录 `spray-ammo-entry`、`spray-ammo-reject` 和 `spray-ammo-result`，包含源/目标实例 ID、堆叠数、真实 `MaxNumRemove()`、枪内毒量和首个失败条件；预览日志只记录首个否决，不做每帧刷屏。 / The ammo entry now logs one `spray-ammo-entry`, `spray-ammo-reject` and `spray-ammo-result` per action, including source/target instance IDs, stack size, the real `MaxNumRemove()`, gun venom and the first failed condition. Preview logging records the first rejection only, without per-frame spam.
- **单发原位替换。** 喷枪把可移除的普通 .22 换为同格的一发淬毒弹。批量数量受原弹移除上限、成品落位容量和枪内毒量限制。 / A removable plain .22 is replaced with one coated round in the same cell. Batch size depends on the native removal limit, destination capacity, and available venom.
- **保留原版不可移除判定。** `MayRemove()`、父库存移除锁、非自有容器和枪内毒量不足仍会拒绝；失败不消耗原弹，也不扣枪内毒液。 / Native rejection rules are preserved: `MayRemove()`, parent remove lock, non-owned container and insufficient gun venom still reject. A rejection consumes neither the original round nor gun venom.
- **近战武器用喷枪淬毒。** 装好普通眼镜蛇毒的喷枪可以直接拖到/点选近战武器：只接受自有、当前可用作近战的物品（`MELEE_WEAPON` 类型或 `MELEE_WEAPON_TAG`，含武器态蛇杖），每次 1.0 mL，写入原武器实例的持久化涂层。 / A loaded ordinary-cobra spray gun can target a melee weapon directly: only owned items currently usable as melee (`MELEE_WEAPON` type or `MELEE_WEAPON_TAG`, including a snake in weapon form), 1.0 mL per coat, stored on the exact weapon instance.
- **一次合格命中消耗一次。** 首个实际接受 `xeno_toxin_attack` 的敌方目标消耗涂层。空挥、未命中和毒效未成功应用时保留涂层。 / The coating is consumed when the first eligible enemy accepts `xeno_toxin_attack`. It remains on a miss or if no target accepts the effect.
- **重复涂抹有提示。** 已有涂层时再次拖枪会提示“已经淬毒，剩余 1 次”，枪内毒液不变；枪内不足 1.0 mL 或目标不可用时也会给出对应失败提示。 / A repeated coat reports "already coated, 1 hit remaining" and spends no venom; less than 1.0 mL or an invalid target also reports the specific failure.
- **涂层显示与形态。** 武器 tooltip 显示 `已淬毒 1.00/1.00 mL · 剩余 1 次命中`。蛇杖恢复蛇形后涂层处于不可触发状态，同一实例回到武器形态后继续可用；死亡或离开自有库存时清除。 / The weapon tooltip shows `Coated 1.00/1.00 mL; 1 hit remaining`. A snake weapon keeps the coating while in animal form but cannot trigger it; the same instance resumes use in weapon form. Death or leaving owned inventory clears it.
- **喷枪提示同步。** 枪的描述和 tooltip 同时说明 `.22`（0.5 mL/发）与近战淬毒（1.0 mL/次）两种用途。 / The gun description and tooltip now state both `.22` (0.5 mL per round) and melee coating (1.0 mL per use).

## 安装 / Install

1. 关闭游戏。
2. 保留现装版本备份，将包内的 `snake_ranch` 整个目录放到 `Probably Stolen/Mods/snake_ranch`。
3. 只使用专门的测试档；不要在真实存档上第一次试这个包。

## 备份与回滚 / Backup and rollback

- 更新前把整个 `Probably Stolen/Mods/snake_ranch` 目录复制到 `snake_ranch.backup-<版本>`，不要只备份 DLL。
- 同时备份游戏存档目录（通常在系统的 `LocalLow\Questing Goose Studio\Probably Stolen`）；回滚时把 Mod 目录和存档一起恢复，避免新档被旧版读取。
- 回滚只替换整个 `snake_ranch` 目录，不要在旧目录里混放新旧两版文件。 / Copy the whole mod folder and the save folder before updating; restore both together when rolling back.

## 卸载 / Uninstall

1. **先备份（模组仍启用时）**：把整个存档目录（`LocalLow\Questing Goose Studio\Probably Stolen`）和当前 `snake_ranch` 目录各复制一份，回滚时两者一起恢复。 / Back up the whole save folder and the whole mod folder first, while the mod is still enabled; restore them together when rolling back.
2. **保持启用并疏散**：解开交配蛇球/交配载体，让蛇回到笼里；取出捕蛇夹里的模块；清空蛇笼、测试箱、测试夹具及它们的内层容器；把要保留的蛇、蛋、模块移进原版可收纳它们的库存（随身包、原版储藏、原版动物笼）。 / With the mod still enabled: release mating carriers, take modules out of catching kits, empty snake cages, test cases and test fixtures and any nested containers, and move snakes, eggs and modules into native inventories.
3. **另存“疏散档”**：疏散完成后另存一个新槽位，不要覆盖日常档；这一步必须在关闭游戏之前完成。 / Save the result as a separate "evacuated" slot, never over the daily save, before closing the game.
4. **关闭游戏，再移出模组**：退出游戏后，把 `Probably Stolen/Mods/snake_ranch` 整个目录移出 `Mods`（改名为 `snake_ranch.disabled` 无效，加载器仍会扫描到）；不要删除游戏本体或 `Mods` 下的其他 Mod。 / Quit the game, then move the whole `snake_ranch` folder out of `Mods` (renaming in place is not enough — the loader still scans it); do not delete the game itself or other mods.
5. 停用后第一次读档只读**疏散档的副本**，确认对象后直接退出，**不要保存**；不要过夜，不要进入会自动写盘的界面。 / After disabling, load only a copy of the evacuated slot, check the objects, then quit without saving; do not pass a night or open screens that autosave.
6. 若停用状态下已经手动保存、另存或被自动写入：立即停用该档，从第 1 步的备份恢复。停用期间写过的档，重新启用也找不回容器内的物品。 / If the save was written while disabled (manual save, save-as or autosave), stop using it and restore the step-3 backup; re-enabling cannot bring container contents back.
7. 误停用读档：在任何保存或过夜之前结束进程（任务管理器结束任务；不要点保存确认），重新启用模组，读没有被写入的原档。 / If the mod was disabled by mistake: kill the process before any save or night (Task Manager; do not confirm a save), re-enable the mod and load the untouched original.
8. 自定义物品在停用时会显示为未知物品，这是预期现象；容器里的物品能否保住，只取决于停用期间有没有写盘。 / Custom items show as unknown while disabled; whether container contents survive depends only on whether the save was written during that time.

测试停用流程时请只用独立存档副本；不要在日常档上第一次验证停用。 / Always test removal on a separate save copy, never on the daily save.

## 已知问题 / Known issues

- 蛇的妊娠/孵化进度与原版孕期标签的镜像仍在分阶段接入；界面上的孕期提示以当前版本实际显示为准。 / Snake pregnancy and hatching still bridge into the native pregnancy tags in stages; trust the tooltip shown by the installed build.
- 活体 Unity 场景中的交配球显示、检查员弹窗、多蛇共笼夜结、柜台实收和近战命中仍以离线测试为主，实际表现可能因存档和笼位布局不同。 / Live Unity visuals and payout edge cases are still primarily covered offline and can vary by save and cage layout.
- 若更新后出现异常，先按上面的“备份与回滚”整目录回滚，再附上 `Player.log` 和 `mod-audit.log` 反馈。 / If an update misbehaves, roll back the whole folder first, then report with `Player.log` and `mod-audit.log`.

## 兼容版本 / Compatibility

- 本包对应 Mod 版本见 `manifest.xml` 的 `ModVersion`；当前发布线为 `0.8.x`。
- 本包使用游戏内置模组加载器与 Harmony，包内为模组自己的程序集和资源，权限声明为空。
- `manifest.xml` 的 `GameVersions` 声明适用游戏版本 `0.46D`。游戏更新后先在新版本检查补丁绑定和扫描结果。 / The package uses the built-in mod loader and Harmony. The manifest targets game version `0.46D`. Check patch binding and scanner results on an updated game before continuing to use the mod.

## 范围 / Scope

此前的 0.7.19.1 已在游戏里验证 .22 点选、拖放及切肉刀涂层。本版交配蛇球的两夜流程、检查员对话、同笼分食和交易规则经过离线验证。Unity 中蛇球的实际显示、检查员弹窗、多蛇共笼夜结、柜台实收和近战命中仍待验证。 / The previous 0.7.19.1 build was playtested for .22 point-and-click and drag-and-drop, plus cleaver coating. The two-night mating lifecycle, inspection dialogue, shared feeding and trading have offline coverage. Live Unity mating visuals, the inspection prompt, shared feeding in the actual night cycle, in-game payouts and combat hits remain to be checked.
