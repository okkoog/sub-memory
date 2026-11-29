# Integrated Chips: Compatibility Notes

This document explains **how a third-party mod's chip must be written so that this mod can recognize it, absorb it, and preserve its behavior after integration**.

> **In short: no reference to this mod, no reflection, and no extra capability is required.**
> If the item is registered the vanilla way and carries the vanilla protocol tags, this mod reads it directly at drag time; custom tags written on the chip are preserved and restored as well.

## 0. How recognition works

At the moment of a drag this mod reads **the tags on the dragged item itself**:

- no chip id whitelist;
- no calls into third-party mod APIs;
- no dependency on load order;
- This mod installs only three narrow Harmony prefixes, and each one engages only when this mod's integrated chips are involved:
  - `GameItem.MayTarget / CanTarget / Target`: bypass the vanilla desequencer chip's chip-swap hook that rejects reverse drags inside the same inventory;
  - `TooltipUseHelper.HasUseTooltip / HandleUseTooltip`: show the "already included" hint in the drag tooltip;
  - `MachineProgressHelper.CreateSourceItemDefaultTooltip`: keep this mod's chips from printing the vanilla work line twice.
  None of them modifies third-party chips or changes their drag decisions.

So "compatible" really means two things:

1. the item id is registered;
2. the item itself carries the protocol tags the vanilla machine understands.

On top of that, extra tags (upgrades, quality, tuning, custom state) automatically go through the "instance tag" channel.

## 1. Register the item id

Register the chip in the item directory from your `IMod`, like any mod item:

```csharp
ModHook.OnModItemDirectoryInit += directory =>
{
    directory.Add("my_mod.desequencer_chip", CreateMyDesequencerChip);
    directory.Add("my_mod.printer_chip", CreateMyPrinterChip);
};
```

Requirements:

- the chip id must be registered before the player drags it (`DirectoryMaster.Has<GameItem>(id)` is true);
- you do not need to tell this mod the id or register anything in this mod.

## 2. Authoring a desequencer chip

### Required tag

| tag | type | requirement |
|---|---|---|
| `DESEQUENCER_TARGET_ID_TAG` | string | Target item id; the target must be **registered**, of type `ACCESS_CARD`, and not `blank_keycard`. |

### Optional tags

| tag | type | default |
|---|---|---|
| `PROGRESS_ITEM_TAG` + `PROGRESS_ITEM_TARGET_TAG` | tag / int | Work amount; missing means 0 (the machine completes instantly). |

### Recommended code

```csharp
private static GameItem CreateMyDesequencerChip()
{
    GameItem item = ItemDirectory.CreateEmptyItem();
    item.SetSpriteAndShape("Items/items_tool", "my_module");
    item.name = "My Decoder Chip";
    item.unitValue = 100;

    // Target: a registered ACCESS_CARD, not blank_keycard
    item.ModifyTag("DESEQUENCER_TARGET_ID_TAG", s => s.Enable().SetString("my_keycard"));

    // Work amount (also writes PROGRESS_ITEM_TAG)
    MachineProgressHelper.InitProgressSourceItem(item, 100);

    // Optional: your own instance data (preserved by this mod)
    item.ModifyTag("MYMOD_CHIP_LEVEL_INT", s => s.Enable().SetInt(3));

    AudioHelper.InitSmallModule(item);
    return item;
}
```

Notes:

- no `MODULE` type and no "integrated chip" tag are required;
- do not pre-write `DESEQUENCER_TARGET_ID_TAG` on an **integrated chip**; this mod writes it per active entry;
- the vanilla chip-swap hook is not required; this mod does not depend on it.

## 3. Authoring a 3D printer chip

### Required tags

| tag | type | requirement |
|---|---|---|
| `PRINTER_CHIP_TAG` | tag | Admission tag for the vanilla printer chip slot. |
| `PROGRESS_ITEM_TAG` | tag | Job marker. |
| `PROGRESS_ITEM_TARGET_ITEM_ID_TAG` | string | Output item id; must be **registered**. |

### Recommended code

```csharp
private static GameItem CreateMyPrinterChip()
{
    GameItem item = ItemDirectory.CreateEmptyItem();
    item.SetSpriteAndShape("Items/items_tool", "my_printer_chip");
    item.name = "My Printer Chip";
    item.unitValue = 250;

    item.EnableTag("PRINTER_CHIP_TAG");

    // Output item + work amount + output count (last argument is the count)
    MachineProgressHelper.InitProgressSourceItem(item, 24, "my_printed_item", true, 2);

    // Materials: single / dual
    MachineProgressHelper.SetSingleAdditionalRequiredItem(item, "printer_plastic", 2);
    MachineProgressHelper.SetDualAdditionalRequiredItem(
        item,
        (itemID: "scrap_metal", count: 3),
        (itemID: "common_electronic", count: 1));

    // Required machine module (e.g. CNC)
    MachineProgressHelper.AddRequiredMachineTag(item, "CNC Module");

    AudioHelper.InitSmallModule(item);
    return item;
}
```

### Protocol tags that are saved and restored

The protocol snapshot saves every **enabled** tag on the source chip whose name starts with:

```text
PRINTER_*
PROGRESS_*
REQUIRED_*
```

Common ones:

```text
PRINTER_CHIP_TAG
PRINTER_MELEE_CHIP_TAG / PRINTER_FRAME_CHIP_TAG / PRINTER_GUN_PART_CHIP_TAG
PROGRESS_ITEM_TAG
PROGRESS_ITEM_TARGET_TAG                    // work amount
PROGRESS_ITEM_TARGET_ITEM_ID_TAG            // output item id
PROGRESS_ITEM_TARGET_ITEM_COUNT_TAG         // output count
PROGRESS_ITEM_USE_ADDITIONAL_ITEMS           // required materials
REQUIRED_ITEM_TYPE_COUNT_TAG
REQUIRED_ITEM_ID_<i> / REQUIRED_ITEM_COUNT_<i>
PROGRESS_ITEM_REQUIRED_MACHINE_TAG           // machine module, e.g. "CNC Module"
PROGRESS_ITEM_REQUIRED_MACHINE_TAG_COUNT
PROGRESS_ITEM_REQUIRED_MACHINE_TAG_<i>
```

Special types (melee / frame / gun part) use vanilla `FinishPrinting` for batch and quality logic; keeping the matching `PRINTER_*_CHIP_TAG` in the snapshot is enough.

## 4. Instance tags: preserving upgrades and custom changes

Besides protocol tags, the **other tags** on the source chip are stored in:

```text
PEN_PC_TAGS_<i>     // printer integrated chip
PEN_IC_TAGS_<i>     // desequencer integrated chip
```

### What is saved

- every tag except the exclusions below;
- for each tag: name, string/int/float/long/double/bool values, enabled state, display name (the default display name is omitted to keep the string small);
- mirrored onto the integrated chip when the entry becomes active, cleared when switching, and written back to the recreated source chip on unload.

### Exclusions (they describe the item's context, not the job)

```text
PEN_*                     // this mod's bookkeeping
PRINTER_* / PROGRESS_* / REQUIRED_* / DESEQUENCER_*   // protocol snapshot / machine logic
IS_OWNED_TAG              // ownership
LOCKED_TAG / PINNED_TAG   // lock / pin
CONTAINER_TAG             // container identity
CONFIGURE_TAG             // vanilla configuration entry
CONTRABAND_ITEM_TAG / CONTRABAND_LEVEL   // contraband context
BOUGHT_PRICE_TAG          // source chip's purchase price
STOLEN_TAG                // source chip's stolen state
ITEM_HIDDEN_TAG           // hidden state
```

### Gunsmith Plus example

The Gunsmith Plus tuner writes these onto the chip:

```text
GP_CHIP_LEVEL_INT
GP_CHIP_QUALITY_INT
GP_CHIP_VALUE_PCT_INT
GP_CHIP_BASE_COUNT_INT
GP_CHIP_EXTRA_PARTS_INT
GP_TUNER_PATH_INT
```

None of them is excluded, so they are saved and restored automatically — **no adapter code is needed**.

The same applies to your own upgrade mod:

```csharp
item.ModifyTag("MYMOD_CHIP_UPGRADE_INT", s => s.Enable().SetInt(2));
```

As long as it lives on the chip's own `state` tags (prefer `ModifyTag` / `EnableTag`), it is preserved.

### What is NOT saved

- `itemFeatures` (quality/condition feature objects);
- custom `name` / `shortDescription` / `flavorText`;
- `itemTypes`, `unitCount`;
- `modifiedState` data produced by parent container/machine state modifiers;
- this mod's `PEN_*` bookkeeping.

If your upgrade depends on those fields instead of tags, this mod cannot copy it.

## 5. Entry identity and absorption rules

- **Entry identity is the source chip id**;
- the same id keeps exactly one entry: dragging it again (even with a different upgrade level/quality/extra tags) shows **"This chip's data is already included"** and does **not** consume, replace or add an entry;
- the instance tags of the first absorbed chip stay forever;
- to replace an entry with an upgraded version: use **Unload** (recreates the first absorbed source chip), then absorb the upgraded one;
- two integrated chips never absorb each other;
- only player-owned chips are absorbed: the item needs `IS_OWNED_TAG`, and its ancestor containers must also belong to the player;
- if the source mod is uninstalled, its entries are purged on the next save load; when no entry is usable the integrated chip becomes inert and never feeds an invalid job to a machine.

## 6. Cases that are NOT recognized / are rejected

1. the item id is not registered;
2. a desequencer chip without `DESEQUENCER_TARGET_ID_TAG`, or whose target is not a registered `ACCESS_CARD`, is `blank_keycard`, or is not registered;
3. a printer chip without `PRINTER_CHIP_TAG`, `PROGRESS_ITEM_TAG` or `PROGRESS_ITEM_TARGET_ITEM_ID_TAG`, or whose output item is not registered;
4. items of type `MACHINE`, items with `CONTAINER_TAG`, or items with `DESEQUENCER_STATE_TAG` (a vanilla desequencer that has run a night carries target tags itself);
5. chips not owned by the player (counter/shelf/unowned containers);
6. items carrying `PEN_IC_COUNT` / `PEN_PC_COUNT` (the other integrated chip, including copies of this mod's items);
7. upgrade data written only into `itemFeatures` / custom name / `modifiedState`, not into `state` tags;
8. expecting "forced compatibility" through reflection, private-method hooks or extra permissions — this mod does not read those interfaces.

## 7. Storage and size

| entry type | size per entry |
|---|---|
| plain chip (no extra non-protocol tags) | about 0.5 KB |
| upgraded/custom-tag chip (e.g. Gunsmith Plus) | about 0.8–1.0 KB (one compact string) |

The same id always occupies one entry and never grows by repeated absorption. Duplicate same-id entries in old saves are merged on load; the first one is kept and the corresponding value is subtracted.

## 8. Compatibility checklist

1. the chip id is registered before dragging;
2. the vanilla protocol tags are present (1 for desequencer, 3 for printer);
3. the target/output item is registered at drag time;
4. the chip is owned by the player;
5. extra upgrade data lives in `state` tags on the chip;
6. the item is not a machine, a container, or a desequencer that has run a night;
7. test: absorb in both directions, switch, save/load, unload.

If these hold, this mod recognizes the chip. Its compatibility surface is only the vanilla tags and `MachineProgressHelper`; no reference to this mod's assembly is needed.
