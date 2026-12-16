# Unified Transit Hub

Every vanilla and modded night destination on one customizable transit screen.

### Features:
- 5 display styles: Line, Grid, List, Groups and Gallery
- Destination tags that you can add, rename and remove
- Favorite your frequent stops with the star on each card: they come first and are kept across all your saves
- Search and filter by mod, tag, or destination text
- Works with controller support mods
- Every part of the screen can be turned off

By default the UI stays close to vanilla: the Line layout with only search and favorites enabled. Pair it with [After Hours Options](https://steamcommunity.com/sharedfiles/filedetails/?id=3832002697) if you want more trips a night or other ways to customize your nights. All settings are under the gear button in the Mods menu.

### Tags:
Every place gets tags from a built-in list, its own mod, or what it is. Turn on Tag edit buttons in the settings to add, rename or remove tags with the ... button on each card.

### What's new in 1.0.4:
- Updated for version 1.0.1.5

## Mod compatibility
Should work with these mods:
- [Station Scavenging](https://steamcommunity.com/sharedfiles/filedetails/?id=3833525075)
- [Pen's QoL Tweaks](https://steamcommunity.com/sharedfiles/filedetails/?id=3829957165)
- [Maiden's Pawnshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3829696854)
- [Upper District Theft](https://steamcommunity.com/sharedfiles/filedetails/?id=3828902221): reached through its classic map button
- [Tarkov Traders](https://steamcommunity.com/sharedfiles/filedetails/?id=3832457715): its page arrows and wheel paging are replaced

Not compatible with these mods:
- [Outing Picker](https://steamcommunity.com/sharedfiles/filedetails/?id=3836453389): also rebuilds the destination screen

### For mod devs:
Your mod can tag its places with a few lines and no reference to this mod. Define a tags entry for your place from your OnEnable, and it appears in these settings under your section. Without this mod installed, the line does nothing, and players can still change the tags.
```
Config id: unified_transit_hub
Tag key: tags:<location id>
Tags: the built-in ids shop, scavenge, expedition, district, service, gambling, job, social, story, other, or any words of your own (comma separated, e.g. defaultTags = shop,Night Market)
Call: ModHelper.GetConfig(id).Define(key, defaultTags, section, () => label);
```
Built-in ids show in the player's language, your own words show as written, and the player's box stays empty while your declared tags apply.

---

Safe to add or remove on an existing save. Needs no permissions. English and Chinese.

If you like this mod, a rating is much appreciated.

## My other mods
+ [Better Merchants](https://steamcommunity.com/sharedfiles/filedetails/?id=3834518042): its night shops are listed and tagged Shop
+ [Water Expanded](https://steamcommunity.com/sharedfiles/filedetails/?id=3834513542)
+ [Brewing & Winemaking](https://steamcommunity.com/sharedfiles/filedetails/?id=3834518086)
+ [Grow Rack](https://steamcommunity.com/sharedfiles/filedetails/?id=3834513637)
+ [Fortune Aquarium](https://steamcommunity.com/sharedfiles/filedetails/?id=3834518140)
+ [Thieves Guild](https://steamcommunity.com/sharedfiles/filedetails/?id=3850883173)
+ [After Hours Options](https://steamcommunity.com/sharedfiles/filedetails/?id=3832002697)
+ [Point of No Return](https://steamcommunity.com/sharedfiles/filedetails/?id=3833834455)
+ [Automated Vending](https://steamcommunity.com/sharedfiles/filedetails/?id=3834513599)

If you find any bugs, compatibility issues, want the mod in your language, or want to request a feature, please comment or start a discussion!

**Found a bug? Please report it in the [Bug reports discussion](https://steamcommunity.com/workshop/filedetails/discussion/3836809715/574932244729416381/).**

Built with AI assistance.
