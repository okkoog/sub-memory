# Fishing and Voyages

[Guide index](README.md)

## Voyage Guide

### Prep & Supplies

Before sailing, check ship status, power, available supplies, fishing gear, bait, and fish-hold space in order. The prep page's actual carried state is authoritative — having something in the shop warehouse does not mean it will be usable this voyage.

The rod is for fishing operations; nets and other tools are used per scene prompts. High-tier goals may be constrained by story, intel, and gear simultaneously. When preparing repair, resupply, and emergency materials, leave margin for the round trip; do not spend all power and supplies reaching the target.

### Time, Sea State & Map

The voyage map is 19×15 tiles; the voyage is timed from 18:00, and you should return by 04:00 the next day at latest, with a single cap of 600 game minutes. Only one formal voyage per night; closing the interface does not mean you've safely returned. The ordinary fish hold starts at 6×6 and can grow via ship upgrades. Ordinary salvage resources refresh on a 2-day cycle; fixed terrain, exploration state, and resource refresh are different records — refresh does not mean all terrain and loot reset at once.

Navigation, search, and other actions advance voyage time. Time is not a background number to ignore: natural disturbance does not grow in the first 240 minutes; after 240 minutes it gains a base 5 per 30 minutes, 8 after 360 minutes, and 12 after 480 minutes, further modified by sea state and other factors. A calm night multiplies natural growth by 0.7. Linguan has its own disturbance growth rules.

These numbers describe base growth, not a guaranteed safe countdown. Sea state, travel method, events, and ship status all change your actual situation. Reassess when you see risk prompts rather than waiting until a fixed minute to return.

| Map info | How to use |
|---|---|
| Discovered nodes | View currently reachable positions and connection routes |
| Fish spots | Act after checking available gear, bait, and target conditions |
| Hunt targets | Track using current position and movement clues, reserving resources for pursuit |
| Floating debris, wrecks, etc. | Choose search or salvage, bearing the corresponding time and risk |
| Ports | View current executable options: resupply, services, return |
| Key rooms | Blood Key Room on Aurora, Life Key Room on Canopy, and Mechanical Key Room on Foundry. Check the matching key and entrance requirements before entering |

Discovering a location does not mean you can cross obstacles to enter directly. A key-room mark on the map also does not mean the entrance has been cleared.

### Fishing & Tension

Enter a fish spot and choose a fishing method from current options. While fighting the fish after casting, watch both the fish's state and tension, adjusting with the reeling, relaxing, and other actions the interface provides. Chasing speed while constantly pushing tension into the danger zone loses controllable margin; being too conservative also consumes time.

Different fish, spots, and gear change choices and fight behavior — a "keep pressing the same button" universal solution does not apply. Get familiar with state changes using ordinary fish before challenging king fish. Before a fish is successfully collected, do not treat it as already loaded into the hold.

While dragging an item in the cargo hold, press Q or E, or right-click to rotate it.

### Salvage supplies and integrations

Version 2.5.2 added 43 vanilla items to the salvage pool: 1 green, 17 blue, 13 purple, 2 gold, 5 red and 5 pink. Saved loot batches retain their contents. Newly generated batches can draw the added items.

| Color | Added vanilla supplies |
|---|---|
| Green | Beis premium vanilla ice cream |
| Blue | 14 damaged music cassettes; the pink, alternate pink and pure-white injectors |
| Purple | 7 pristine music cassettes; flashbang, smoke grenade, Liquid Luck, both livestock serums and rare electronics |
| Gold | Chemistry equipment module; melee batch-printing module |
| Red | Disposable battery, CNC module, negative-trait filter, positive-trait filter and gene stabilizer |
| Pink | Precision extraction module, self-refilling neuroactive perfume, uncapped neural core, hypertech electronics and hypertech energy unit |

With the electronics integration enabled, the allowlist contains 28 products, including the 12 additions below. The PC integration retains its 80 existing entries: eight component families, five tiers, and intact/broken variants. Their icons now resolve through the native item-sprite resolver and its cache, including the PC integration’s 80 items.

| Added electronics | Color | Eligible locations |
|---|---|---|
| Apple 16 Pro; Samsung S25 Ultra | Purple | Drifting crate, wreck |
| Xiaomi 15 Ultra; Huawei Mate 70 Pro; Redmagic 10 Pro | Red | Wreck, ghost ship, hidden exit |
| Soldering iron | Green | Debris, abandoned boat, platform |
| Rare repair kit | Green | Debris, drifting crate, abandoned boat, platform, wreck |
| Fine repair kit | Blue | Debris, drifting crate, abandoned boat, platform, wreck |
| Advanced and classified repair kits | Blue | Platform, wreck, ghost ship |
| Generic phone mainboard | Green | Floating debris, debris, abandoned boat, wreck |
| Brand phone mainboard | Green | Debris, wreck, ghost ship |

Colors follow item value and occupied area, with fixed-color overrides taking priority. The five new pink items use pink for both selection and display. Actual linked-item creation and drops still require individual in-game testing.

### Hunt, Salvage & Return

Hunting requires keeping up with the target's actions and position changes; when planning routes, account for search, engagement, and return to port together. Salvage may likewise require multiple actions; search progress does not mean all materials are obtained.

The formal fish hold is this voyage's cargo space. Picked-up items take grid space and shape; when space is tight, reorganize first, then decide what to keep. Use the matching key directly from the formal hold to enter its room. Keys brought home go into the equipment library and are carried automatically on later voyages. The first entry for each batch consumes one key. You can re-enter during that batch without spending another key. They cannot be sold or transferred to the shop backpack.

Before returning, confirm the actual operation conditions the port provides, and process crates, fish hold, and pending items after completing the return. Do not assume rewards are in shop inventory just because you saw a reward prompt at sea. If the distress beacon trigger condition is met, rescue automatically consumes a beacon and escorts you back, settling the hold as a normal return; the beacon is an emergency measure — still actively manage your return.

## Scavenging Fishing Trait

"Simple Scavenging Fishing" is a separate 2-point starting trait. After choosing it and carrying suitable gear, you can attempt fishing in the corresponding scavenging flow.

| Item | Simple Scavenging Fishing | Formal voyage |
|---|---|---|
| Entry | Starting trait & scavenging flow | Ship unlock, prep & sailing |
| Catch | Fixed 50% per round | Affected by spot, choice, and fight flow |
| Failure | Execute vanilla scavenging | Handled per current voyage action result |
| Fish pool | Differs by odd/even day; some fish gated by intel | Varies by planet, location, and unlock conditions |

Linguan and Caststar fish still require the corresponding intel; king fish still require story and advanced gear. Choosing the trait does not cancel voyages, nor does it mean scavenging can unconditionally obtain all fish.

## Reference tables and values

### 6. Fishing XP, Grade & Traits

Each collected fish grants 10 XP; max level 9500 XP. If relying solely on this collection count, you need 950 fish. The grade column is the actual player display name: grade 4, 3, 2, 1, special correspond to 1.00/1.10/1.25/1.50/2.00× price coefficients. At hatching, each egg has a 25% chance to rise one grade, a 50% chance to stay at the mother’s grade, and a 25% chance to drop one grade. Rolls beyond the grade limits keep her grade. Fry from one egg share a grade, and old eggs without a recorded mother’s grade still hatch at grade 4.

| Fishing level | Cumulative XP | Grade 4 | Grade 3 | Grade 2 | Grade 1 | Special |
|---|---|---|---|---|---|---|
| 0 | 0 | 100% | 0% | 0% | 0% | 0% |
| 1 | 200 | 100% | 0% | 0% | 0% | 0% |
| 2 | 500 | 90% | 10% | 0% | 0% | 0% |
| 3 | 900 | 75% | 23% | 2% | 0% | 0% |
| 4 | 1400 | 58% | 30% | 10% | 2% | 0% |
| 5 | 2050 | 40% | 33% | 20% | 6% | 1% |
| 6 | 2900 | 25% | 30% | 28% | 14% | 3% |
| 7 | 4000 | 14% | 23% | 32% | 24% | 7% |
| 8 | 5400 | 7% | 15% | 28% | 35% | 15% |
| 9 | 7200 | 3% | 9% | 20% | 40% | 28% |
| 10 | 9500 | 1% | 4% | 15% | 40% | 40% |

First-catch traits apply only once, not repeatedly amplified by reloading: Fat multiplies the then weight target by 1.25, Giant by 1.60, both capped by the species' elder weight; Scarred deducts 35% of then health; Pregnant only works for species supporting the egg mechanism, adjusting female/adult and current egg load. Crystallization adds 50% to the price layer, then grade modifier applies.

Grade is not the can's 1–5 score, nor the powder's three effect tiers. A fish's age, grade, source label, and farming markup are saved separately — seeing "grade 4" does not mean the fish is adult or has 4× farming profit.

### 7. Voyage, Gear, Bait & Ship

The four formal-voyage fishing gears all have a base hook rate of 60%, then node, bait, and sea-state modifiers apply.

The starting trait "simple fishing" still has an out-of-shop scavenging entry: with the trait and usable gear, it prefers the highest-tier carried tool and judges a fishing attempt at 50%, with the fish pool further limited by date etc. Bait changes relevant species weights, not turning this 50% into voyage probability; failure consumes the corresponding bait and continues vanilla scavenging, success replaces this product with the catch. This entry and the voyage 60% are two separate judgments.

| Gear | Defined value | Footprint | Base catch | Use difference |
|---|---:|---:|---:|---|
| Simple fishing rod | 100 | 1×4 | 1 | Entry single hook |
| Double-hook rod | 500 | 1×5 | 2 | Success = base 2 fish per cast |
| Carbon-fiber rod | 1000 | 1×6 | 1 | Expands usable fish pool |
| Fishing net | 2000 | 2×2 | 3 | Uses carbon-fiber pool, each fish drawn independently |

Table values are item definition values, not all shop transaction prices. The net's three fish are not three independent 60% checks: it first generates multiple candidates for one cast, then judges the cast's hook, then possibly enters the fight. Do not calculate this as "one fish guaranteed per cast". Carbon-fiber and net listing are also gated by Willie's fish-research storyline.

#### Bait Reference Table

Double-click bait to transfer into the voyage equipment library. Normal, durable, and strong versions target the same effect, differing in durability and bonus magnitude. Success-rate bonuses are percentage points: e.g., 60% + 25 points is 85%, not 75%.

| Bait | Condition | Normal: dur/bonus | Durable: dur/bonus | Strong: dur/bonus |
|---|---|---|---|---|
| Mouse droppings ball | Blood fish shadow | 15 / +25 pts | 30 / +25 pts | 10 / +50 pts |
| Fish meat mash | Normal spots, excl. blood & giant shadows | 15 / +25 pts | 30 / +25 pts | 10 / +50 pts |
| Glazed bait | Giant fish shadow | 15 / +25 pts | 30 / +25 pts | 10 / +50 pts |
| Flash bait | Chest check after successful catch | 15 / +15 pts | 30 / +15 pts | 10 / +30 pts |

Flash bait does not increase this cast's hook rate; it raises the conditional probability after a successful hook. Suppose a case has 60% hook rate and 20% chest rate after success; the whole-cast chest probability is 12%; this 20% is only an illustration, not a confirmed chest base value. Actual per-cast bait use is "1 + location extra wear + this-cast extra wear", so 15 durability cannot be written as "usable for 15 casts". Growth-sourced durability bonus also adds on top of item base durability.

#### How This-Cast Hook Rate Works

Current cast order: 60% base, add location and consecutive-catch modifiers, add applicable bait, add node/sea-state modifiers; if this cast's candidates contain any biological giant fish, subtract 15 points; finally, if the force engine is on, subtract 20 points and clamp the result to 5%–100%. This is only hook probability; fish needing a fight still must pass tension operation — hook rate is not final hold rate.

| Condition | Hook-rate modifier | Other effect |
|---|---:|---|
| Point pressure 0–2 | 0 | Fish abundant |
| Point pressure 3–5 | −25 pts | Fish startled |
| Point pressure 6+ | −50 pts | Fish sparse |
| News fish school | +10 pts | Still stacks other rules |
| Dense fish school | 0 | Base +1 fish; +2 disturbance if pressure <3, else +4 |
| Deep-sea nest | 0 | Rare weight ×3; +5 disturbance |
| Blood fish shadow | −15 pts | Weight ×1.5; +5 disturbance |
| Giant fish shadow | −35 pts | Forced giant, weight ×1.5; +8 disturbance |
| Storm | −10 pts | Weight ×1.15 again |
| Red tide | 0 | Rare weight ×1.5 |
| Migration | +5 pts | No extra weight multiplier |

Storm, red tide, and migration take effect in order — only one at a time in this segment. Disturbance reaching 75 gives weight ×1.10; reaching 90 gives rare weight ×1.5 again. "Weight ×3" is not the final rare rate tripled directly; final probability also depends on the total weight of other candidates in the pool. Hot-spring areas add 2 extra disturbance, but blood and giant nodes subsequently override node disturbance — do not unconditionally add all text. Cave areas also add 10 to trait bonus; trait bonus by disturbance: 0–24 → 0, 25–49 → 5, 50–74 → 10, 75–89 → 15, 90–100 → 20.

At an ordinary spot, no pressure and other modifiers, no giant candidate, force engine off, ordinary fish-meat mash turns 60% into 85%, strong can reach the 100% cap. If the force engine is on, the two examples become 65% and 90%. The giant shadow's −35 and the −15 after generating a giant candidate are two different steps — do not subtract only the former. Consecutive catch and specific sea areas produce extra values; the examples hold only when those modifiers are zero.

#### Ship Upgrade Per-Level Prices & Effects

Level 0 is the initial state. Prices below are the one-time cost to go from the previous level to that level; the cumulative column helps budget. Hull, hold, and engine are at the dock; chart at research-station base research; silence at anomaly research in applicable natural sea areas.

| Item | Level | This cost | Cumulative | Value after |
|---|---:|---:|---:|---|
| Hull | 0 | — | 0 | Durability cap 10 |
| Hull | 1 | 120 | 120 | Durability cap 14 |
| Hull | 2 | 300 | 420 | Durability cap 18 |
| Hull | 3 | 650 | 1070 | Durability cap 22 |
| Hold | 0 | — | 0 | 6×6, 36 tiles |
| Hold | 1 | 200 | 200 | 7×6, 42 tiles |
| Hold | 2 | 400 | 600 | 8×6, 48 tiles |
| Hold | 3 | 600 | 1200 | 9×6, 54 tiles |
| Hold | 4 | 1000 | 2200 | 10×6, 60 tiles |
| Engine | 0 | — | 0 | 15 min per tile |
| Engine | 1 | 200 | 200 | 13 min per tile |
| Engine | 2 | 400 | 600 | 10 min per tile |
| Engine | 3 | 700 | 1300 | 8 min per tile |
| Engine | 4 | 1100 | 2400 | 5 min per tile |
| Chart | 0 | — | 0 | Reveal radius 2 tiles |
| Chart | 1 | 500 | 500 | Reveal radius 3 tiles |
| Chart | 2 | 1000 | 1500 | Reveal radius 4 tiles |
| Silence | 0 | — | 0 | Anomaly growth multiplier 1.0 |
| Silence | 1 | 200 | 200 | Multiplier 0.9 when on |
| Silence | 2 | 450 | 650 | Multiplier 0.8 when on |

Engine time is 15 − level × 2.5, then rounded away from zero (half away), so level 1 is 13 minutes and level 3 is 8 minutes. Hold tile count is planar area; whether long items fit still depends on actual shape and placement. Chart distance is the sum of horizontal and vertical steps, revealing a diamond; the selectable investigate distance is reveal radius + 1, capped at 5 tiles, i.e., initial 3, level-1 4, level-2 5. Normal ship movement only allows one adjacent tile up/down/left/right.

The force engine is a separate device priced 1000, not a fifth level of the permanent engine upgrade. When on, it saves 1 more minute per tile, so levels 0–4 become 14, 12, 9, 7, 4 minutes; the cost is −20 points hook rate, +20 points hunt-appearance rate, and +10 extra disturbance per hour in natural sea areas. It suits travel; turn it off before fishing to avoid the hook penalty. Silence also requires confirming the switch after purchase; when off, the level is kept but disturbance reduction does not apply.

#### Scheduling Search & Risk Within 600 Minutes

The voyage time cap is 600 game minutes. With 18:00 as the voyage start, 600 minutes corresponds to 04:00 the next day. Some interface drawing code retains an old 18:00–02:00 comment; follow the 600-minute actual timing rule. Ordinary salvage resource cycle is 2 days, computed by days-since-start divided by 2 — not every return refreshing all crates.

Search charges by whole seconds of real progress: each complete search second deducts 5 game minutes. Search quality tiers 0 and 1 need 1 second (5 min); tiers 2 and 3 need 2 seconds (10 min); higher tiers need 3 seconds (15 min). Mid-progress is charged by segment — do not record every complete search as 5 minutes. The ordinary fishing interface shows 30 minutes, using the searchlight shows 25 minutes; movement, search, and other services all count toward the return budget.

Natural disturbance base growth: voyage minutes 0–239 → 0; 240–359 → +5 per 30 min; 360–479 → +8 per 30 min; 480+ → +12 per 30 min. A calm night multiplies by 0.7 first, then by the silence multiplier, then adds force-engine extra growth and the prior sub-1 remainder, flooring down; remaining decimals are kept. Disturbance clamps to 0–100. Example: late-stage 30-min base 12, level-2 silence becomes 9.6 — do not round off 0.6 each segment; accumulated remainders eventually become integer disturbance. The force engine's extra is added after the silence multiplier; do not claim silence also cuts it by 20%.

| Disturbance | Anomaly-incident base probability | Hunt-appearance base probability |
|---|---:|---:|
| 0–24 | 0% | 10% |
| 25–49 | 12% | 20% |
| 50–74 | 30% | 35% |
| 75–89 | 50% | 50% |
| 90–100 | 75% | 70% |

The two columns are different judgments, not a guarantee of two things at once. Natural voyages schedule incident checks by 30 minutes, but there are also node and event entry points; do not write it simply as "one fixed draw per tile moved". Hunt base value adds 20 points after enabling the force engine, clamped to 0–100%. Underwater-impact branch damage: disturbance <50 deducts 1, 50–89 deducts 3, 90+ deducts 5; not all incidents necessarily deduct this value.

#### Tension Operation & Hunt

Each round's new tension = current tension + fish's round force + player operation force, clamped to 0–100. The three operations' forces are −25, +15, +30. The safe target zone is 30–70; the system suggestion picks the option closest to 50 among those that can land in this zone. When you see the fish surge upward, still look at current tension and actual force — do not memorize a fixed rotation.

| Fish weight | Base success targets | Base reaction time |
|---|---:|---:|
| Under 500 g | 2 | 4.5 s |
| 500–1999 g | 3 | 4 s |
| 2000–4999 g | 4 | 3.5 s |
| 5000 g+ | 5 | 3 s |

Rare or giant fish reaction time is reduced by 0.5 s, minimum 2.5 s. This is the ordinary weight rule; hunt battles set their own targets — do not apply the table to assume all bosses need only 5. Small yellow croaker and sardine still have giant-trait fight exemption; Linguan fish also use a fight threshold of per-kg base price strictly greater than 100.

On a hunt encounter, having no usable harpoon triggers a predator attack. Formally starting battle first consumes 1 harpoon durability, so failure should not be treated as a free trial. Harpoon cap 3; obtained from the ghost ship and brought back in the formal hold to enter the equipment library; each repair costs 150 at the dock for 1 point. Safe harbor clears the current encounter. A successful predator still has collection and loading steps — winning does not mean it is in your backpack.

The distress beacon auto-consumes 1 in the implemented fatal-impact rescue entry. If the hull has dropped to 0, rescue first restores it to 1, then processes a successful return, settling the hold as a normal return. This is not the same trigger as returning to port yourself, and cannot be generalized to "all failure causes auto-save cargo". Life, blood, and other keys and hidden exits have their own entries and inventory conditions; this section has not completed per-item verification of the corresponding drop and consumption chains, so it does not fabricate key drop rates, pity rounds, or hidden reward counts.

#### Salvage supplies and integrations

Version 2.5.2 added 43 vanilla items to the salvage pool: 1 green, 17 blue, 13 purple, 2 gold, 5 red and 5 pink. Saved loot batches retain their contents. Newly generated batches can draw the added items.

| Color | Added vanilla supplies |
|---|---|
| Green | Beis premium vanilla ice cream |
| Blue | 14 damaged music cassettes; the pink, alternate pink and pure-white injectors |
| Purple | 7 pristine music cassettes; flashbang, smoke grenade, Liquid Luck, both livestock serums and rare electronics |
| Gold | Chemistry equipment module; melee batch-printing module |
| Red | Disposable battery, CNC module, negative-trait filter, positive-trait filter and gene stabilizer |
| Pink | Precision extraction module, self-refilling neuroactive perfume, uncapped neural core, hypertech electronics and hypertech energy unit |

With the electronics integration enabled, the allowlist contains 28 products, including the 12 additions below. The PC integration retains its 80 existing entries: eight component families, five tiers, and intact/broken variants. Their icons now resolve through the native item-sprite resolver and its cache, including the PC integration’s 80 items.

| Added electronics | Color | Eligible locations |
|---|---|---|
| Apple 16 Pro; Samsung S25 Ultra | Purple | Drifting crate, wreck |
| Xiaomi 15 Ultra; Huawei Mate 70 Pro; Redmagic 10 Pro | Red | Wreck, ghost ship, hidden exit |
| Soldering iron | Green | Debris, abandoned boat, platform |
| Rare repair kit | Green | Debris, drifting crate, abandoned boat, platform, wreck |
| Fine repair kit | Blue | Debris, drifting crate, abandoned boat, platform, wreck |
| Advanced and classified repair kits | Blue | Platform, wreck, ghost ship |
| Generic phone mainboard | Green | Floating debris, debris, abandoned boat, wreck |
| Brand phone mainboard | Green | Debris, wreck, ghost ship |

Colors follow item value and occupied area, with fixed-color overrides taking priority. The five new pink items use pink for both selection and display. Actual linked-item creation and drops still require individual in-game testing.

## Exploring the ghost ship

Buy ghost ship information from Elias in the old fishing village for 1,000 credits. The wreck has three decks. Reveal every item on the current deck to go deeper. You can leave cargo behind and revisit explored decks before withdrawing. Withdrawal costs 15 minutes and triggers a disturbance check. If you leave safely, disturbance falls by 10 and the site closes.

An eligible deck rolls once for a harpoon at 30%. Revisiting that deck does not reroll it. Leave a 1×6 space in the hold and bring the harpoon back to add it to your equipment. It has three durability points. Repairs cost 1,500 credits per point at the dock.

## Other destinations

On the canopy planet, buy ruin intelligence from Elias in the forest fishing village for 1,000 credits. The drowned ruins appear during forest unrest. On the mechanical planet the corresponding site is a reactor warehouse. Harpoons do not spawn there.

## Return note

Open the return note to read whether you brought anything home, what ended the trip, whether you were rescued and whether any goods still await collection in the return crate.
