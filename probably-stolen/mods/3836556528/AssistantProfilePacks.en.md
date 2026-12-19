# Assistant Profile Packs

## Use the Appearance Workshop on Windows

Extract the `DesktopMaid` and `DesktopMaid.Workshop` folders side by side in the game’s `Mods` folder. If you already subscribe to the mod on Steam, extract only `DesktopMaid.Workshop` from the full ZIP. The game rejects mods containing standalone executable files.

Double-click the Pocket Watch and open **Settings → Assistant Profile Editor**. Click **Appearance Workshop (Windows) · Copy Folder Path**. Press Win+R, paste the path and press Enter. Double-click `DesktopMaid.AssetEditor.exe`. You can also find it in the game’s `Mods/DesktopMaid.Workshop` folder. The workshop requires the .NET 9 Desktop Runtime (x64). The in-game editor works independently.

The library shows built-in profiles, local profiles and add-ons found in the game and Steam Workshop folders. New standalone packs go to `ModData\desktopmaid\CompanionProfiles` under the data folder below. New add-ons go to the game's `Mods` folder. If the game is in another library, choose this folder manually. Follow the generated README to build the injector. Updates can overwrite edits to built-in or subscribed content.

## Create a profile in the game

Double-click your Pocket Watch, then select **Assistant Profile Editor**. Select a local profile, click **Copy Profile Folder**, and paste the path into your file manager's address bar to find its `profile.xml` and textures.

On Windows, press Win+R and enter the following path, then open `ModData\desktopmaid`.

```text
%USERPROFILE%\AppData\LocalLow\Questing Goose Studio\Probably Stolen
```

Put your PNGs or folders of numbered frames in `ModData\desktopmaid\CompanionImport` and choose them in the editor. Use the bundled Xiaoye profile's transparent 128 × 128 canvas as a reference and keep the feet and collar aligned. The editor saves profiles in `ModData\desktopmaid\CompanionProfiles`. Assistants already in the shop load the saved artwork when you reload the save.

## Create and share a pack by hand

Put each profile in its own folder. The folder name tells the mod where to look. The XML `id` tells save files which profile to use. Keep the same ID when sharing or moving an existing profile.

```text
CompanionProfiles/
  my_assistant/
    profile.xml
    actions.xml
    bindings.xml
    dialogues.xml
    naming.xml
    activities.xml
    Audio/
    Texture/
      stand.png
      flounder/
        01.png
        02.png
        03.png
```

Move the entire folder together. Put the following metadata in `profile.xml`. Name, default name, description and persona accept an optional `en` attribute.

```xml
<MaidProfile format="2" id="studio:my_assistant">
  <Name>Profile Name</Name>
  <DefaultName>Default Assistant Name</DefaultName>
  <Author>Author</Author>
  <Description>A short description of this appearance.</Description>
  <Persona>The assistant's personality and background.</Persona>
</MaidProfile>
```

`activities.xml`

```xml
<Activities>
  <Solo key="idle_sweep" allowed="true" />
  <Group key="grooming" allowed="false" />
</Activities>
```

`actions.xml`

```xml
<Poses>
  <Pose key="stand" path="Texture/stand.png" />
  <Pose key="lift" path="Texture/flounder" fps="10" />
  <Pose key="lift_hold" path="Texture/lift_hold.png" />
  <Pose key="head_nuzzle" path="Texture/head_nuzzle" fps="10" />
  <Pose key="get_up" path="Texture/get_up" fps="10" />
  <Pose key="eat" path="Texture/eat" fps="6" />
  <Pose key="drink" path="Texture/drink" fps="6" />
</Poses>
```

Use `bindings.xml` to map actions and events to text pools. Matching keys need no explicit mapping. Use a `Pose` here for captions and optional audio such as `Audio/hello.wav`.

```xml
<Bindings>
  <Bind key="pose/stand" pool="pose/stand" />
  <Pose key="stand" line-zh="在呢。" line-en="Here I am." />
</Bindings>
```

Use `Dialogue` as the root of `dialogues.xml` and `Names` as the root of `naming.xml` with one `Naming` per language. Only metadata and a standing pose are required. Legacy single-file packs still load. When migrating one, keep its full old ID including its prefix, such as `local:my_assistant`. The first usable copy wins in built-in, add-on, then external order.

- Use a globally unique `id` with one or two colon-separated parts. Each part accepts up to 64 letters, digits, hyphens or underscores.
- A profile needs `stand` to be available when opening a box. The other standard pose keys are `carry`, `fall`, `cry`, `sleep`, `confused`, `operate`, `frightened`, `point`, `head_touch`, `look_front`, `prone`, and `lift`. If a standard pose is missing, the profile uses its standing sprite, with the specific fallbacks below.
- `tired_stand` and `tired_carry` are optional when energy falls below 15%. Match the regular pose's canvas, feet, and carrying anchor. A missing tired pose falls back to the profile's regular pose.
- The optional walking cycles are `walk` (regular), `walk_full_control` (fully controlled), `walk_carry` (carrying), `walk_tired` (tired), and `walk_tired_carry` (tired and carrying). Draw them facing right with the standing pose's canvas and foot baseline. The game mirrors them for leftward movement. Carrying cycles should keep the existing grip clear for the item drawn by the game. If a tired cycle is missing, the game uses that character's corresponding ordinary cycle. A missing carrying cycle uses the carrying pose. Stopping returns the character to the matching stationary pose.
- `operate_machine` is an optional right-facing clip played after the assistant reaches a machine. Profiles without their own clip use `operate`.
- Draw the head on the right in the lying frames of `sleep` and `wake_up`. The opened case uses a single sprite at `TexturesOverride/Textures/Items/dm_box_bed.png`. Keep the pillow on the right so the bed and its occupant can rotate and mirror together. To replace the opening animation, use `TexturesOverride/Home/box_opening.png`, with 20 frames of 64 × 48 pixels arranged from left to right. Match the first and last frames to the closed case and opened bed sprites.
- Draw every frame of `lift` (collar pinch), `lift_dangle` (dangle from a finger), `lift_hold` (finger hold), and `lift_seated` (sit on a finger) facing left. The game uses the sprite's original orientation while the assistant is held. To update an older custom pack with right-facing sprites, flip the affected PNGs horizontally within their original canvases and keep the frame order.
- `lift_dangle` is for Friendly assistants who are not fully controlled. For a custom profile, place the grip at about 33% from the left and 57% from the bottom. Use multiple frames to animate leg swings or ear flicks. For the older `lift_hold` pose, place the grip about 31% from the left and 55% from the bottom.
- `lift_seated` is for fully controlled assistants sitting on a horizontal finger. For a custom profile, place the seat at about 51% from the left and 34% from the bottom. The game uses the first frame of an animated pose.
- `sales_sit` is for an assistant waiting on the back counter during a sale. Draw her facing the player with her knees pulled in and her seat and shoes at the standing pose's floor baseline. The pose keeps its original orientation. If absent, the game uses the profile's own forward-facing or standing sprite.
- `idle_sweep` and `idle_write` are optional idle poses. Include the broom touching the floor in the sweeping art and the notebook and pen in the writing art. Custom profiles can supply looping frames with the props drawn in. Face right and use the standing pose's foot position.
- Pair grooming uses `groom_sit` and `groom_brush`. Both source poses face right and use the same floor baseline. The seated assistant extends her tail to the left, and her partner reaches to the right with a small comb. A profile needs the corresponding pose to take that role.
- `head_nuzzle` is the optional expression and ear movement while nuzzling your hand. It falls back to the forward-facing pose. `get_up` is the optional animation after a fall when you let go, and `prone` is the still pose for the story collapse. Both fall back to the falling sprite.
- `head_nuzzle` and `get_up` play once per action. To replace individual frames of the bundled profile, use names such as `head_nuzzle_0.png` and `get_up_0.png` inside `TexturesOverride/Actors/`. The first frame has index zero.
- `eat` and `drink` are one-shot animations for eating a cookie and tilting back to drink. Both fall back to the equipment-operating pose. You can also override the bundled frames with names such as `eat_0.png` or `drink_0.png`.
- `traverse_reach`, `traverse_hang`, and `traverse_pull` are the rear-view jump, ledge hang, and pull-up poses. Downward landings use one clip, `traverse_land`. In `Texture/traverse_land/`, 01.png is standing, 02.png is a half crouch and 03.png is a full crouch. The default sequence is `1,2,3,2,1` at 12 fps. Packs can replace the frames, order and fps. Climbing onto a ledge still uses `traverse_back_stand`. Align traversal frames on a square canvas with a center-bottom origin. `traverse_dive` is the sideways dive and lands with `fall` and `get_up`. All these poses are optional and can be imported in the profile editor.
- Point a still pose at a PNG. Point an animated pose at a folder and number the frames `01.png`, `02.png`, and so on, up to `120.png`. Loading stops at the first missing frame. Use a square canvas up to 256 pixels wide and keep every frame of an animation the same size. Frame rates can range from 1 to 30, with a default of 10.
- Character details are stored with the profile so players can read and edit them.

### Configure optional activities

`Activities` is optional. Optional activities are allowed by default and still use the usual game conditions. Set `allowed="false"` to disable an activity or `allowed="true"` to explicitly allow it. If the same entry appears more than once, the last valid entry wins.

| Entry | Activities |
| --- | --- |
| `Solo` | `idle_sweep` sweep, `idle_write` write notes, `idle_hum` hum, `observe_device` look at a device while idle |
| `Group` | `grooming` pair grooming, `peer_conversation` casual conversation between assistants |

Both profiles must allow a group activity. With `grooming` disabled, the assistant skips both roles and the pack can omit the grooming sprites. Each profile defines its own activity settings. The table lists every configurable key. The game controls core actions such as sleep, collapse, carrying items, falling, head pats, traversal, and item pickup.

### Configure preset dialogue

Save the `Dialogue` element in `dialogues.xml`. Each `Pool` represents one pose or interaction. Add multiple bilingual `Line` entries to let the game pick a variant.

```xml
<Dialogue>
  <Pool key="event/greet">
    <Line zh="我在，老板。" en="I'm here, Boss." />
  </Pool>
  <Pool key="event/greet" state="liberated">
    <Line zh="嗯？我在这儿呢。" en="Hm? I'm right here." />
  </Pool>
  <Pool key="event/greet" state="full_control">
    <Line zh="已确认接触。待命。" en="Contact acknowledged. Standing by." />
  </Pool>
</Dialogue>
```

Use `pose/` followed by a pose key, such as `pose/idle_write`, for occasional pose captions. Use `event/` for interactions such as `carry_touch`, `wake`, `gift_receive`, `bed_accept`, and `negotiation_success`. For each key you author, provide an original-protocol pool with either no `state` or `state="initial"`. Add pools with `liberated` and `full_control` for the same key. The game prefers the current language and uses the original-protocol pool from the same appearance when that state's localized lines are absent. It checks English if the current language has no lines for the key. Missing interaction pools fall back to the shared presets. With AI dialogue generation enabled, supported poses and interactions prefer lines prepared for the individual assistant. Pose captions still require the matching pool. Explicit caption overrides and suppressed captions in `bindings.xml` are respected. A head pat reserves the caption for its response, so the transition pose does not add a second line.

### Share a pack

Place external packs under `ModData/desktopmaid/CompanionProfiles/<folder>`. An add-on declares a dependency on `desktopmaid` and supplies `CompanionProfiles/<folder>`. Call `DesktopMaid.ProfileRegistry.Register(modId, "folder")` from `IMod.OnEnable`, passing additional folder names as needed. Call `Unregister(modId)` on disable. Older add-on indexes remain supported.

```xml
<CompanionProfiles>
  <Profile directory="my_assistant" />
</CompanionProfiles>
```

Pawnshop Assistant scans these indexes in enabled mods. The bundled Xiaoye profile and profiles from other mods are read from their respective installation folders, while the editor manages local profiles. Profiles from mods and local profiles use separate ID namespaces, so they can share a name. An existing assistant keeps her profile ID. If the pack is unavailable, she uses the bundled default appearance until you enable the pack again.

A separate mod can add a `loc` attribute to `Name`, `DefaultName`, `Description`, and `Persona`, for example `<Name loc="profile_my_assistant_name">Profile Name</Name>`. Define those keys in the separate mod's `Localization/` tables. If no translated value can be resolved, the XML text is used. The default name is suggested when opening a box if the profile has no name presets.

Add an optional `Naming` element to define automatic Chinese nicknames, for example `<Naming minLength="2" maxLength="3" suffix="狐"><AIGuidance>Name her after a visual or personality trait.</AIGuidance><Preset>晚霞狐</Preset></Naming>`. The length includes the suffix. Omit `suffix` to allow any ending and add one `Preset` element per name. When AI is enabled and configured, it can suggest a name following `AIGuidance`. An invalid or failed response leaves the preset in place. Existing and player-entered names are kept.

The `TexturesOverride/Actors/` folder introduced in 0.1.12 still supports individual replacements for the bundled Xiaoye profile. Its source images are now under `CompanionProfiles/xiaoye/Texture`. Frames `flounder/01.png` through `flounder/05.png` correspond to the old `Actors/lift_0.png` through `Actors/lift_4.png`.

## Standalone translation mods

Pawnshop Assistant 0.29.0 and later support translations of bundled profiles, third-party profiles, and skill books. Give your mod its own ID and put `<Mod>desktopmaid</Mod>` under `<Prerequisites>` in `manifest.xml`. The template supplies the `IMod` assembly required by the game, so you can start by editing the data files. [Official modding guide](https://github.com/dragonpan2/probably-stolen-modding/blob/main/ModdingGuide.md#depending-on-another-mod)

Fill the second column of `Localization/ko.csv`. Use UTF-8 with no header. Leave entries blank to use the usual fallbacks. `source-text.csv` contains the source text for 10 bundled profiles and 100 skill books. To generate a template for another ID or language, run the command from the repository root with PowerShell 7 and the .NET SDK.

```powershell
./tools/New-DesktopMaidTranslationMod.ps1 -Id my_desktopmaid_ko -Locale ko -OutputDirectory ./dist -GameDir 'Path to Probably Stolen'
```

In `CompanionTranslations/index.xml`, add `<SkillBooks />` to translate skill books and `<Profile id="desktopmaid:winefox" />` for each profile. Use the full format 2 ID from `profile.xml`. To supply random names, add `<Naming locale="ko" minLength="2" maxLength="8"><Preset>Candidate name</Preset></Naming>` inside its `Profile` element. Use one `Preset` per name and an optional `AIGuidance` element. Profile authors can also use `Naming locale="ko"`, `Line ko="…"`, and `Pose line-ko="…"` in the naming, dialogue and binding files respectively.

| Example CSV key | Value |
| --- | --- |
| `desktopmaid.profile.desktopmaid:winefox.name` | Profile name. Also available as `default_name`, `description`, and `persona` |
| `desktopmaid.profile.desktopmaid:winefox.dialogue.pose/stand.full_control.1` | First standing line for the full-control state. Valid states are `initial`, `liberated`, and `full_control` |
| `desktopmaid.profile.desktopmaid:winefox.caption.stand` | Legacy `Pose` caption |
| `desktopmaid.skillbook.negotiation_01.title` | Title used by new and existing copies of the same edition |
| `desktopmaid.skillbook.negotiation_01.content` | Body of the same book. Use `\n\n` for a paragraph break |

The last segment of a dialogue key is the optional `Line` ID. If absent, use the line's position in its pool starting at 1. Keep published IDs stable. Quote values containing commas and double any quotes within them. Enable the pack and choose its language in game. Saved names and book edition IDs are preserved.
