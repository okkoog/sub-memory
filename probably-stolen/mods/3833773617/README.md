# Adrian's QoL Tweaks

Enable **Adrian's QoL Tweaks** in the game's Mods menu and restart the game.

## Mod settings

The gear button beside this mod in the Mods menu offers a separate toggle for every feature. All default to on, and preferences apply to all saves. Turn off any overlapping feature, press **Apply**, then restart the game. Every toggle requires a full game restart, including DNA disc clearing and the toolbox storage restriction.

| Setting | Controls |
| --- | --- |
| Mouse keybind capture | Capturing and displaying extra mouse buttons in keybind options. Existing saved bindings remain usable when off. |
| Window snapping | Shift-drag snapping for UI and machine windows. |
| Storage tab shortcut | Next storage tab and its keybind option. The binding itself stays in Options > Keybinds. |
| Bulk dissolving | Dissolving soluble contents by dropping their container onto a liquid container. |
| Storage coordinator layouts | Record layout buttons and restoration of recorded positions, tabs and section layouts. Saved recordings are retained when off. |
| Group quick transfer | Modifier-click transfer of selected groups. |
| Larger feed dispenser inventory | The extra two inventory rows. **Before disabling, empty the bottom two rows of every dispenser and save.** |
| Learning Algorithm stat caps | Learning maximums in module tooltips. |
| Upright toolbox hotbar tools | Automatic vertical tool orientation, independently of extra storage. |
| Toolbox extra storage | Upgradeable toolbox storage and safe recovery described below. |
| Toolbox storage: tools only | Restricts the extra grid to vanilla toolbox-compatible items. Turn off for any player-owned item; hotbar restrictions stay vanilla. Existing stored non-tools remain removable if this is switched back on. |
| Collapsible sections | Collapsing machine/outside sections and recording/restoring their states with coordinator layouts. Saved preferences are retained when off. |
| Allow clearing DNA discs | The Clear DNA disc action. |

Disabled features do not install their patches after restarting, so another mod can provide its own behavior. Toolbox save recovery remains available with extra storage off until saved contents have been safely removed.

When **Toolbox extra storage** is off, saved contents are moved to the main inventory, back room, then front counter on loading. If there is no room or an item cannot move, it stays in a remove-only toolbox grid labelled **Remove stored tools**. Opening the toolbox retries the move; once empty, the extra grid disappears. Upright tools follow their separate toggle.

## Toolbox improvements

Enhances the existing toolbox item:

- Hotbar slots automatically orient items with their longer side vertical, including tools already in a saved toolbox.
- A normal inventory sits to the right of the nine hotbar slots. It starts at 3x5 and grows with the existing scrap upgrades.
- Extra storage uses player ownership checks and, by default, vanilla toolbox compatibility checks. Disable **Toolbox storage: tools only** to accept any player-owned item in the extra grid. The nine hotbar slots keep their vanilla restrictions. Items in extra storage have no numeral hotkeys and can rotate normally.
- Slot unlocking, hotkeys, toolbox prices and item definitions retain vanilla behavior.

| Scrap upgrades | Storage (width x height) |
| --- | --- |
| 0 | 3x5 |
| 1 | 3x7 |
| 2 | 4x7 |
| 3 | 4x9 |
| 4 | 5x9 |
| 5 | 5x11 |
| 6 | 6x11 |

Each scrap still unlocks its normal hotbar slot. Existing upgraded boxes receive the matching storage size, including after loading a save. Resizing keeps tool positions. If a tool from an earlier mod version occupies cells beyond the new size, those cells remain accessible until the tool is moved and the box is reopened.

Before disabling or removing QoL Tweaks, empty every toolbox's added storage grid into another inventory and save. Vanilla cannot restore that extra grid's contents.

## Collapsible sections

Click a machine section header to collapse its contents and shorten the title to its first letter. Click again to expand it. Power and note icon headers work too. The outside-shop inventory also supports collapsing ground, pocket and backpack sections.

Each machine remembers its layout; outside-inventory preferences are stored per save. Save normally to preserve them across restarts. Hidden inventories remain connected and keep processing normally. Existing Collapsible Sections preferences and coordinator recordings are retained.

## Replacing the standalone mods

QoL Tweaks 1.8.0 includes ToolBox+ and Collapsible Machine Sections. Disable/remove their standalone packages and restart with QoL Tweaks enabled before loading a save. Existing toolbox contents, upgrades and section preferences are retained. Keep QoL Tweaks enabled while recovering toolbox contents; switching its storage setting off is supported, but removing the entire mod requires emptying the added grid first. Do not enable the standalone copies alongside QoL Tweaks.

## Clear DNA data discs

Right-click a written DNA data disc and choose **Clear DNA disc** to make it blank and reusable. This erases its trait, rank and all remaining uses. The option appears only on DNA discs; it is disabled for blank discs, discs you do not own and locked discs (including those in a running DNA manipulator).

## Quick transfer selected items

Select a group with the game's selection box, then **Ctrl, Shift or Alt + left-click** any selected item to quick-transfer the group. Your configured quick-transfer bindings and the normal destination rules apply to every selected item. Items that cannot move stay in place; the selection clears after the transfer. Clicking an unselected item keeps the usual single-item behavior.

This combines mouse keybind capture, window snapping, a storage tab shortcut, bulk dissolving, toolbox improvements and collapsible sections in one mod. The original `mouse_keybinds` mod ID is retained so the game's existing enabled-mod setting continues to identify it. There is one DLL and one loader entry point. The retired standalone source projects have been removed. Previous installed packages are backed up outside `Mods` at `Modding/Archive/BeforeQoLMerge/Mods`; do not reinstall them alongside this mod.

## Auto feed dispenser inventory

Auto feed dispensers have a **6×6** inventory instead of 6×4. The extra two rows allow room for two 3×3 huge nutrifruit alongside a 2×2 hopper placed against an edge, helping auto blending continue during bulk insertion. Blending rules and calorie capacity stay the same.

Applies to new dispensers and existing dispensers when loading a save. Restart the game after updating. Before disabling or removing the mod, empty the added bottom two rows so every stored item fits within the original 6×4 grid.

## Storage coordinator layouts

Each vanilla storage coordinator preset has a **Record layout** button.

1. Add items using the coordinator's normal **Add item** button and set the preset keybind.
2. Use that key to open the preset's items.
3. Arrange their windows and select the desired storage tabs/pages.
4. Click **Record layout** for that preset in the coordinator.

When the preset next opens its items, all recorded windows move to their saved positions and switch to the recorded tabs, including windows already open. You can freely move windows and change tabs between uses; only clicking **Record layout** replaces the recording. Each preset keeps its own layout, even when it shares containers with another preset.

Positions are stored relative to screen dimensions and clamped to the current display when restored. Resolution, display mode and UI scale changes are accounted for; if a window is larger than the display, its title bar stays reachable. All preset items must be available, unlocked and open when recording; a failed recording leaves the previous layout intact. New items added afterward use vanilla behavior until you record again.

The shortcut retains vanilla toggling: if all available preset windows are already open, it closes them. If any are closed, it opens them and restores the layout. Presets sharing a key use vanilla's first-preset priority for shared items. Layouts are stored on the coordinator and saved with the game; disabling the mod leaves vanilla presets usable.

**Record layout** also includes each section's expanded/collapsed state, including sections on other storage tabs. Opening the preset restores those states before placing its windows. Record an existing preset again to include sections. Previously recorded section data remains compatible.

## Pinned items

Pinned items follow the base game's rules. QoLTweaks adds no pin protections or restrictions for containers holding pinned items.

## Learning Algorithm module stats

Modules with the **Learning Algorithm** trait show their saved learning maximum on each applicable stat line, for example **Performance +12% (Max: +60%)**. Stats that have not started growing show **0%** alongside their maximum. Any existing base-stat annotation is retained. The maximum is the learning cap, before temporary bonuses or penalties from other effects.

## Dissolve contents from storage

Drag a tablet bottle, bag, box or other storage container onto a liquid-container item and release to dissolve **all usable soluble items directly inside it** in one drop. Both nutrient and water-purification tablet bottles work, as do other items marked soluble by the game. Contents across all storage tabs are included.

The source container stays in place. Non-soluble items, nested containers and blocked contents remain inside. Empty containers do nothing. Normal liquid-to-liquid pouring keeps its original behavior.

Uses the game's normal chemistry, ownership and removal permissions. Full liquid containers displace existing liquid as each item dissolves, just as when adding the items individually. No new save data is required.

## Storage tab shortcut

Press **Tab** to select the next tab in the most recently opened or clicked tabbed storage window, wherever your cursor is. The last tab wraps to the first. Opening or clicking another tabbed storage makes it the target; closing it falls back to the previous visible tabbed storage. Unrelated windows do not change the target.

Rebind **Next storage tab (Adrian's QoL Tweaks)** in **Options > Keybinds**, then apply the options. The feature toggle is in the mod loader; the binding uses the game's keyed persistence and takes effect immediately. When updating from the version that also showed this binding in the mod loader, set any custom binding again once; the default is Tab. Typing, key capture and the options window suppress the shortcut. Storage without multiple tabs is ignored.

## Mouse keybinds

In the normal options/keybind menu, select an action's binding and press middle click or an extra mouse button. Apply/save the options as usual. Escape still cancels; left and right click cannot be captured. Keyboard rebinding still works.

Supports Unity's Mouse2 through Mouse6: middle click and Mouse 4-7 (usually including the two thumb buttons). A button must be exposed as a mouse button by your mouse driver. Wheel scrolling is not a button and is not supported. Existing built-in middle-click behavior still applies where the game uses it.

Bindings use the game's normal settings, conflict handling and save system. Saved mouse bindings remain usable without this mod; capturing new ones requires it. No dependencies are needed.

## Window snapping

Hold **Left Shift or Right Shift** while dragging a UI or machine window with the left mouse button. Within **12 screen pixels**, its edges snap against nearby open windows. Top/bottom and left/right edges also align for rows, columns and corners.

When several edges are in range, the initial snap favors the edge you are moving toward. Once captured, each axis keeps its target until your unsnapped drag position moves more than **18 screen pixels** away, or the target disappears or is no longer nearby. A closer competing edge cannot steal an existing snap.

You can slide along a snapped edge. Corners can use two different windows; pulling away on one axis releases just that axis. Release Shift to resume free movement on the next mouse movement. Release the mouse to leave the window at its snapped position. Windows remain independent.

Edges use each window's current dimensions on every drag update, including changes to machine UI size. Works with machine windows (`PixelWindow`) and standard UI/mod windows (`UIDragHandler`), including snapping between the two kinds. Resize handles, inventory drags and scrollbars are excluded, as are hidden and nested targets. Standard UI targets are collected at drag start; machine targets follow the live open-window list.

Uses screen pixels across UI scales and the letterbox dock, while retaining the game's normal window bounds and pixel rounding. Screen edges are not added as snap targets.

Development research, build/check commands and verification notes are centralized in [Knowledge](../../Modding/Knowledge/Mods/AdrianQoLTweaks/Notes.md).
