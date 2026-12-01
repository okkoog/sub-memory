本次改动：v1.1.9 为兼容版，可同时用于游戏 0.46D 测试版与当前正式版；本版在 v1.1.8 基础上保留悬停体检提示；预过滤只在每晚净水器运行前处理一次，抽水后补入的新水留到下一晚再过滤，避免一晚两批水耗尽滤芯。药片投药逻辑不变（仍按每 3000 ml 1 片）。

Water Tower Plus / 水塔 Plus
===========================
Version 1.1.9 (0.46D + current stable compatible)

Compatibility note: this build targets the 0.46D beta API and probes the newer
GameItem.ReadTagInt helper at runtime, falling back to the tag reader when the
game build does not provide it. The same DLL therefore loads on both branches.

An independent, modified version of the "Water Tower" (水塔) mod by zhengyir.
Original mod: https://steamcommunity.com/sharedfiles/filedetails/?id=3834509812

Changes in this independent edition
-----------------------------------
- Configurable filter slots: 3-12, default 6. Open the game's Mod Settings
  for Water Tower Plus and change "Filter slots". New towers use the current
  value; existing towers resize when the setting is applied. If a tower holds
  more filter items than the new count, it keeps its current count instead of
  dropping items.
- The filter slots accept all of these: UV lamp, basic water filter, advanced
  water filter, hydroreed filter, a single water purification tablet, or a
  full bottle of water purification tablets.
- When the tower fills an empty purifier container, it doses the water with
  tablets from bottles or single tablets in the filter slots: at most
  2 tablets per 6 L (3000 ml per tablet), stopping early if a tablet no longer
  raises purity. The same bucket is not re-dosed while it stays in the
  purifier.
- Pre-filter target (default 90.0%): each tower window has a "Pre-filter >="
  slider. Set it to 0 to disable it. Each night, after filling empty purifier
  containers, the tower batch-filters every water container in the work area
  that is below the target. Each filter is checked immediately and the process
  stops as soon as the target is reached, so later filters are not wasted.
  The raw jug is no longer filtered as one large batch. A failed pre-filter no
  longer blocks filling. Water refilled after the nightly pull is left for the
  next night's pre-filter pass, so one night does not consume two batches of
  filter durability.
- Health checks on hover (new in 1.1.8): hover the Water Tower Plus item to see
  bold red warnings for:
  1) filter durability may be insufficient for all water containers;
  2) tablet supply may be insufficient for all water containers;
  3) pre-filter target is not set (0% = off);
  4) there are no filter items in the filter slots;
  5) one or more purifiers are unpowered or low on charge;
  6) the raw jug is below 25% of capacity;
  7) the clean jug is above 75% of capacity.
  Checks run at the start of each day, when the tower window is opened, and
  when tower or purifier contents change. They are not polled every frame.
- Water-quality summary on hover (orange text): shows the current pre-filter
  grade/value and the current target grade/value, with italic explanations.
  Grades: Pure water 99.9%+, Premium water 99.0-99.9%, Basic water 98.0-99.0%,
  Ghost water 96.0-98.0%, Rusty water 90.0-96.0%, Ditch water below 90.0%.
- 1.1.3 cleanup/UI fix: the output slot can no longer hold the manual, so only
  one manual slot is shown; duplicate generated manuals are removed on load.
  The pre-filter row also gets -0.1 / +0.1 buttons, and its default is 90.0%.
  Filter slots destroy any item that is not an allowed filter/tablet item
  (for example a stray water tank). The workspace is back to 20x18 and the
  window is eight rows tall for the close button.
- 1.1.4 filter-slot whitelist: UV, basic, advanced and hydroreed filters, plus
  single tablets and tablet bottles. A single tablet in a filter slot is
  consumed by the normal fill-time dosing logic.
- New identifiers (water_tower_plus, WATER_TOWER_PLUS_*), a separate
  WaterTowerPlus.dll, and its own item, upgrade, localization and icon keys.
  It can be installed alongside the original "Water Tower" mod.
- Towers placed by this edition use the water_tower_plus item ID. Towers from
  the original mod (or from earlier local purify_tower builds) are different
  items and are not converted automatically; empty and remove them before
  switching, or keep the original mod enabled for those saves.

Credits
-------
Original design and code: zhengyir
Independent edition and tablet automation: BlessedPoplar

Notes
-----
- Requires the base-game water trade network upgrade ("水资源交易" /
  WATER_TRADER) to unlock the tower through Wilde's services.
- Back up your save before switching from the original "Water Tower" mod.
