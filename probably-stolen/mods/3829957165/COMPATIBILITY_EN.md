# Compatibility Notes for Other Mods

This document lists the interfaces other mods must use or avoid so custom items, tools, machines, and seed slots are recognized correctly.

Do not reference this mod's assembly from another mod. Use tags, panel roles, or the public vanilla methods below.

| Interface | Purpose |
|---|---|
| `PEN_MOD_QOL_BOXSELECT_EXCLUDE` | Exclude an item from box-selection batching |
| `PowerHelper.CanDrawPowerSource` / `DrawPowerSource` | Automatic battery replacement |
| `WINE_YEAST_REUSABLE_TAG` | Identify a custom yeast bioreactor |
| `WINE_INGREDIENT_TAG` / `WINE_YEAST_TAG` | Wine preview ingredient and yeast recognition |
| `MachineryPanel.role = "seed"` and variants | Identify additional hydroponic seed slots |

---

## 1. Exclude an Item from Box-Selection Batching

Add this item tag:

```csharp
PEN_MOD_QOL_BOXSELECT_EXCLUDE
```

```csharp
item.EnableTag("PEN_MOD_QOL_BOXSELECT_EXCLUDE", false);
```

With the tag, this mod will not treat the item as a box-selection batch tool and will not take over its box-selection behavior.

This is an item tag, not transient UI state. Ensure it exists when the item is created and when it is rebuilt after loading a save.

It only affects box-selection batching. It does not change:

- normal single-item use;
- `MayTarget` / `CanTarget` / `Target`;
- liquid-container behavior;
- automatic battery replacement.

Do not add this tag to ordinary batteries, liquids, or labels.

---

## 2. Automatic Battery Replacement

When another mod's machine or tool consumes power through these public methods, this mod's automatic battery replacement can recognize the power path and replace the battery when needed:

```csharp
PowerHelper.CanDrawPowerSource(GameItem gameItem, int amount)
PowerHelper.DrawPowerSource(GameItem gameItem, int amount)
```

Both methods must be used:

- `CanDrawPowerSource` checks whether enough power is available;
- `DrawPowerSource` actually consumes power.

Calling only one of them, or writing directly to:

```text
power_source_item_energy
```

is not recognized as a replaceable power path.

After a replacement, the old battery may leave its slot and later draw calls may be redirected to the new battery. Do not cache the old `GameItem` long-term. Re-read `parentInventory` / `childItem`, and allow multiple Draw calls within one cycle.

Do not bypass these interfaces by writing the energy tag directly; that will not trigger low-power replacement.

---

## 3. Yeast Bioreactor

This mod identifies bioreactors only by:

```text
WINE_YEAST_REUSABLE_TAG
```

A fixed identifier is no longer required.

For a custom bioreactor, keep:

```text
WINE_YEAST_TAG
WINE_YEAST_REUSABLE_TAG
WINE_YEAST_POWER_INT
```

and continue to call:

```csharp
WineHelper.InitInfiniteYeast(item, power);
```

This mod uses the tag for:

- equipment behavior attachment;
- save-load repair;
- wine-bottle targeting;
- box-selection batching;
- wine preview.

---

## 4. Wine Ingredient/Yeast Preview

Ingredient recognition:

```text
WINE_INGREDIENT_TAG
```

Yeast recognition:

```text
WINE_YEAST_TAG
or WINE_YEAST_POWER_INT
```

The target bottle must have:

```text
WINE_CONTAINER_TAG
WINE_CONTAINER_STATE == 0
```

The preview appends tooltip text only when dragging onto a wine bottle:

```text
RichTextGenerator.InsertItemInOtherItem
RichTextGenerator.UseItemOnOtherItem
```

It is controlled by:

```text
wine_preview
```

### Score Sources

| Source | Use |
|---|---|
| Bottle `WINE_SCORE_INT` | Base score |
| Ingredient `BERRY_CONDITION_INT` | Quality score of each `WINE_INGREDIENT_TAG` ingredient |
| Number of ingredients already in the bottle | Bonus when reaching two ingredients |
| `WINE_YEAST_TAG` / `WINE_YEAST_ILLEGAL_TAG` | Yeast and illegal-yeast bonuses |
| `WineHelper.GetWaterQualityScore(bottle)` | Water-quality score |
| Bioreactor preview | Bonus for yeast supplied by a bioreactor when no yeast is present |

When previewing a newly added ingredient, this mod also reads that ingredient's:

```text
BERRY_CONDITION_INT
```

Negative condition values are corrected using vanilla rules.

The preview only uses these values to build tooltip text. It does not write or modify those tags, and does not change vanilla fermentation checks, ingredient/yeast consumption, bottle state, or water requirements.

---

## 5. Additional Hydroponic Seed Slots

This mod finds seed slots by `MachineryPanel.role`.

### Allowed Role Format

`MachineryPanel.role` must contain a token in one of these forms:

```text
seed
seed<digits>
```

Tokens are separated by `_` or `-`; matching is case-insensitive.

Allowed examples:

```text
seed
seed2
seed_2
seed_extra
mod_hydro_seed2
```

Not allowed:

```text
seedling
seeds
```

`seed` is not a prefix match. Only these are recognized as seed slots:

```text
token == seed
token == seed + only digits
```

### Replant Source and Targets

Source:

```text
role == "output"
```

Targets:

```text
all empty seed-type slots
```

Rules:

- at most one seed per empty slot;
- occupied slots are not overwritten;
- the same seed is not moved into multiple slots in a row;
- perennial crops keep their original seed;
- if no role matches, fall back to vanilla `GetInputSlot` / `GetOutputSlot`.

### Adding a Seed Slot

```csharp
MachineryPanel panel = new MachineryPanel(
    label,
    new GameSlotInventory(),
    "seed2");
```

After the panel is added to a `MachineryPanelRow`, this mod recognizes it by role.
