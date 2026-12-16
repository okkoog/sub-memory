# Fish Processing

[Guide index](README.md)

## Filleting & By-products

Filleting splits meat by the species' calorie tiers — not all fish cut into the same size. Configuration is based on meat weight per 100 kcal, with actual meat tiers defined per species; for example, some fish use 400/300/200/100 kcal four tiers, others may have larger tiers. Do not read 100 kcal as meaning all cuts are fixed at 100 kcal.

The system allocates calories from large to small tiers; remaining calories reaching 25 kcal are kept as fish offal; a remainder below 25 kcal produces no offal. Fillet main meat preserves source and grade. Each produced cut has its own calories and grid footprint; this version no longer provides the old meat-combining flow.

By-products are counted independently by whole-fish weight: quantity = floor(fish weight ÷ grams per unit), unrelated to how many cuts were produced. Currently 23 ordinary biological fish have per-species fillet tiers; 12 of them have extra by-product rules. Great white shark and Emperor red-armor crab go through their own decomposition flows.

| Species | By-product | Whole-fish weight per unit |
|---|---|---:|
| Water-purifier fish | Purification sac | 800 g |
| Volcanic fish | Heat gland | 1000 g |
| Glow fish | Conductive tendon | 2750 g |
| Glass fish | Transparent fish membrane | 250 g |
| Swordfish | Swordfish rostrum | 9500 g |
| Goldfish | Gold | 650 g |
| Blue crystal fish | Ice crystal | 1000 g |
| Red-tail fish | Red-tail fin | 2000 g |
| Muspel's Son | Heat gland | 1800 g |
| Rahn's Nightmare | Nightmare sac | 2400 g |
| Neolon | Spectral wing membrane | 1800 g |
| Ferrite jellyfish | Ferrite granule | 800 g |

Chinese by-product names should follow the item's actual display. Unlisted species should not be assumed to have these materials by similar appearance. Whole-fish and meat prices now have per-species adjustments; when evaluating processing profit, compare the same fish's actual whole-fish quote, all products, and time — do not apply the old uniform unit price.

## Drying

Place a recipe-supported fish into the drying rack and wait the days shown on the rack. Different fish have independent recipes; unsupported fish will not start just by being placed. After a day advance, completed fish may show as pending conversion; open the rack to complete conversion.

The new flow preserves the fish's body weight and energy; "sale-yield base" is used only for pricing and does not mean actual body and calories shrink proportionally. Finished products carry a dried marker and cannot be dried again or filleted again. Decide before drying if you need meat or by-products.

Base price is computed from sale-yield weight and the recipe's per-kg price, then crystallize and grade modifiers are applied. Crystallization corresponds to 1.5×; grades 4, 3, 2, 1, special correspond to 1, 1.1, 1.25, 1.5, 2× respectively. These are price modifiers, not extra meat or by-products.

## Canned Fish

### Canning & Methods

Double-click a small or large empty can to load whole fish or fish meat. The small can interior is 4×3, the large 6×4; how much fits is limited first by shape and grid.

You can add no seasoning, or choose one of salt, spicy, or oil routes. Up to 2 portions of the same route per can; salt, chili, and fish oil cannot be mixed into multiple methods. Salt and super salt belong to the salt route; chili and blazing chili to the spicy route; fish oil to the oil route.

### Quality & Price

| Scoring item | Rule |
|---|---|
| Base score | Highest base among all fish ingredients: whole fish 1, fish meat 2; counted once |
| Suitability | Fish ingredients matching the method add by count, not total weight |
| Seasoning | Adds by portion count, capped by the two-portion seasoning limit |
| Mixed fish | Mixing different species −1 |
| Final quality | Clamped to 1–5 |

The salt route suits water-purifier fish, glass fish, rainbow fish, blue crystal fish, Luo Fu Ling, Neolon, ferrite jellyfish, etc.; the spicy route includes black fish, mouse fish, great white shark, swordfish, Emperor red-armor crab, volcanic fish, Muspel's Son, red-tail fish, Wu Zhi Qi, Rahn's Nightmare, etc.; remaining species are mostly the oil route, and vanilla fish also have their own mapping. Unknown-source old fish meat does not guess species suitability.

Finished value uses the base value of the empty can and all input materials, multiplied by the quality coefficient: grades 1–5 are 1.1, 1.2, 1.3, 1.4, 1.5×, then rounded. Small empty can base value 5, large 10. Whether adding expensive material to gain a grade is worth it requires comparing actual input, not just the quality number.

### Processing & Can Rack

Newly produced canned fish carries the processed-food tag. A finished batch valued strictly above 1,000 also receives the luxury-item tag. Existing cans retain their tags.


Once curing starts, the material window locks, with a base processing time of 2 days; the can rack accelerates, check completion via the interface progress. Prepare output space that fits the product; when it cannot fit, the source can is kept and can be retried per the flow.

Cans are meat food and can be placed into existing can racks. Storage no longer ages them for value, so indefinite placement does not indefinitely appreciate. Old sealed cans are only kept as placeholders for old saves, no longer used under the old merchandise/processing play.

### Canned Calculation Example

Two pieces of ordinary fish meat suitable for the current route, plus one matching seasoning: fish meat base 2 + two-piece suitability 2 + seasoning 1 = 5 points. Using meat unsuitable for the route loses those two suitability points; mixing another species deducts 1 more. If the empty can and all materials total 100 in value, a grade-5 can's processed value is 150, and storage time does not increase this number.

## Container Printing

Pay 300 credits at Willie's processing service to unlock container printing, and receive 1 container printer. After unlocking, the corresponding equipment becomes purchasable; once you have the printer you can use it with no further gate.

Drag a battery into the designated battery slot; each craft consumes 4 power and produces 1 item. You can print small empty cans, large empty cans, worm breeding boxes, and empty syringes. Check remaining power and output space before printing; on low power or no fit, no resources should be consumed. If the first free gift fails to deliver, handle pending or recovery prompts first.

## Processing Station

Double-click the processing station to open its panel, place the recipe's materials into the input slots, and craft. The full 58-recipe table is in chapter 9 of the [reference tables](#recipes).

Matching rule: the material types must exactly match a recipe (extra, missing, or unrelated materials will not match), and each material only needs to reach the recipe's minimum count — it does not have to equal it exactly. With surplus materials you can craft multiple outputs at once: the plus/minus buttons around the count box switch freely between 1 and 10 portions regardless of current stock; the check against materials happens when you click start, and a mismatched recipe or insufficient materials shows a notice instead of failing silently. The station only accepts the material forms a recipe names — for example, the fish meat mash recipes take whole small yellow croakers or sardines, while most advanced recipes take fish organs and processed materials such as conductive tendons, heat glands, and purification sacs; a whole fish of another kind will not match.

Above the count selector there is a note-style manual slot where the processing manual can be placed; clicking the manual in the slot opens the illustrated recipe book (50 visible recipes across 14 pages before advanced-bait research; 58 recipes across 16 pages after completing Willie’s advanced-bait task, browsed by category). The manual also works without being slotted — just double-click the book itself.

## Processing and manuals in 2.6.3

- The processing station uses the vanilla genuine Immunivax factory. Its effect follows the vanilla Sentinel requirement.
- Performance modules use the vanilla random-effect factory. Outputs in one batch share a roll. Start a separate batch for a new roll.
- The processing manual and A Veteran’s Experience display a placeholder if a glyph is unavailable. The processing manual's category buttons use the manual font, and the station panel labels follow the game language.

## Reference tables and values

### 4. Fixed-Calorie Filleting & By-products

#### 4.1 23-Fish Four-Tier Calorie Budget

Each ordinary biological fish currently has large/normal/small/tiny four tiers, 92 tiers total, all multiples of 100. They are the **calorie budget deducted at decomposition**, not fixed grams. Total cuttable meat takes the fish's actual meat amount: allocate and deduct from large to small in order, with a remainder reaching 25 kcal kept as offal and below 25 kcal producing none.

The same product ID can hold different cuts' actual calories, weight, and sprite; this version does not restore the old meat-combining mechanism.

| Species | Large kcal | Normal kcal | Small kcal | Tiny kcal |
|---|---|---|---|---|
| Small yellow croaker | 400 | 300 | 200 | 100 |
| Large yellow croaker | 1800 | 700 | 300 | 200 |
| Sardine | 400 | 300 | 200 | 100 |
| Water-purifier fish | 1400 | 600 | 300 | 200 |
| Volcanic fish | 2100 | 900 | 500 | 300 |
| Glow fish | 1200 | 500 | 200 | 100 |
| Glass fish | 500 | 300 | 200 | 100 |
| Swordfish | 13400 | 5400 | 2700 | 1400 |
| Rainbow fish | 1000 | 400 | 200 | 100 |
| Goldfish | 1300 | 600 | 300 | 200 |
| Blue crystal fish | 2000 | 800 | 400 | 200 |
| Red-tail fish | 2900 | 1100 | 500 | 300 |
| Mouse fish | 600 | 300 | 200 | 100 |
| Ferrite jellyfish | 900 | 400 | 200 | 100 |
| Wu Zhi Qi | 2900 | 1100 | 500 | 300 |
| Star dolphin | 700 | 300 | 200 | 100 |
| Goldfish (金鱼) | 500 | 300 | 200 | 100 |
| Rahn's Nightmare | 2600 | 1000 | 400 | 200 |
| Luo Fu Ling | 1500 | 600 | 300 | 200 |
| Muspel's Son | 2100 | 800 | 400 | 200 |
| Space rocket fish | 1300 | 500 | 200 | 100 |
| Neolon | 2300 | 900 | 400 | 200 |
| Black fish | 3300 | 1300 | 600 | 300 |

Swordfish retains an extra food compensation: the filleted meat and offal final food calories are 2× the table allocation budget, with real grams not doubled; dried swordfish also has corresponding compensation. Do not deduct the original meat amount again with the doubled food calories, nor double the farming price directly.

Weight is allocated by the proportion of cumulative allocated calories to the fish's total meat amount, with cumulative rounding; total allocation does not exceed the fish's real grams. For example, with total meat 1050 kcal and tiers 400/300/200/100, you get two 400 and one 200, with 50 as offal — not a fixed "cut one large meat" then stop.

#### 4.2 12 By-product Thresholds

Each rule computes independently by whole-fish weight: `count = floor(original grams ÷ threshold)`, not by cut count, and one by-product's deducted weight is not subtracted from another threshold. Below threshold is 0 units.

| Source fish | Product | Whole-fish g per unit |
|---|---|---|
| Water-purifier fish | Purification sac | 800 |
| Volcanic fish | Heat gland | 1000 |
| Glow fish | Conductive tendon | 2750 |
| Glass fish | Transparent fish membrane | 250 |
| Swordfish | Swordfish rostrum | 9500 |
| Goldfish | Gold | 650 |
| Blue crystal fish | Ice crystal | 1000 |
| Red-tail fish | Red-tail fin | 2000 |
| Muspel's Son | Heat gland | 1800 |
| Rahn's Nightmare | Nightmare sac | 2400 |
| Neolon | Spectral wing membrane | 1800 |
| Ferrite jellyfish | Ferrite granule | 800 |

For example, 2750 g glow fish produces 1 conductive tendon by threshold, 5500 g produces 2; a 9500 g swordfish produces 1 rostrum. The fish-skin slot is zeroed in this mod's ordinary-fish route. Great white shark and Emperor red-armor crab still follow their own proportional decomposition and placement transactions — do not force the 92-tier ordinary-fish table onto them; shark meat and correctly-sourced crab meat can enter the corresponding can and worm-box processing chains.

<a id="recipes"></a>

### 9. Canning, Drying, Printing & Processing Recipes

#### Permanent Qualification & Equipment

| Item | Cost / qty | Note |
|---|---:|---|
| Container printing qualification | 300 credits | Permanent unlock, plus 1 printer; keep pending if no space |
| Farming qualification | 650 credits | Grants 2 roe, 5 worms; new unlock adds a worm box; old records not re-granted |
| Additional printer | 400 credits | After printing unlock, 1 per week |
| Large farming device (includes empty 60 L tank) | 2,000 credits | After farming unlock, 1 per week |

Weekly limits are divided by game-day ÷ 7, each device counted separately. Printing produces 1 item per craft; small empty can, large empty can, worm box, and empty syringe each consume 4 power.

#### Canning

Newly produced canned fish carries the processed-food tag. A finished batch valued strictly above 1,000 also receives the luxury-item tag. Existing cans retain their tags.


Small empty can interior 4×3, large 6×4; both process 2 days and consume the empty can. An in-progress empty can placed directly in the can rack shortens 1 extra day at sleep settlement, finishing as early as the next day; at most one acceleration per day, not retroactive for time off-rack.

Score = clamp 1–5 of [base score + suitable-fish count + seasoning count − mixed-fish penalty]. Pure whole fish base 1; with usable meat, take the highest base 2; mixed fish −1. Suitability counts by piece, not weight. At most 2 seasoning portions, and only one method. No seasoning → suitability bonus 0.

Material total = sum of all materials' native value × count + small can 5 / large can 10; finished price = material total × (1 + score ÷ 10), rounded to integer (half away from zero). Thus scores 1–5 are 1.1/1.2/1.3/1.4/1.5×.

| Method | Seasoning | Suitable species |
|---|---|---|
| Salt-cured | Salt, super salt | Vanilla graft tilapia (graft_tilapia), water-purifier fish, glass fish, rainbow fish, blue crystal fish, Luo Fu Ling, Neolon, ferrite jellyfish |
| Spicy | Chili, blazing chili | Vanilla tilapia, vanilla gutter tilapia (gutter_tilapia), black fish, mouse fish, great white shark, swordfish, Emperor red-armor crab, volcanic fish, Muspel's Son, red-tail fish, Wu Zhi Qi, Rahn's Nightmare |
| Oil-marinated | Fish oil | Vanilla sturgeon, eel, electric eel, and other species not in the two groups above |
| No suitability | — | Mixed meat |

#### Drying Full Table

Yield only computes sale-purpose output; actual body weight and calories do not shrink by yield. Sale yield grams = original weight × yield, rounded and at least 1 g; base value = yield grams × per-kg unit price ÷ 1000 (integer truncation). Crystallization adds 50% first, then grade multiplier: grade 4 = 1.00, 3 = 1.10, 2 = 1.25, 1 = 1.50, special = 2.00.

| Species | Days | Sale yield | Credits/kg |
|---|---:|---:|---:|
| Swordfish (unicorn) | 4 | 70% | 15 |
| Rainbow fish | 2 | 30% | 200 |
| Water-purifier fish | 3 | 30% | 200 |
| Volcanic fish | 1 | 80% | 125 |
| Glow fish | 3 | 60% | 92 |
| Glass fish | 1 | 10% | 2400 |
| Sardine | 1 | 80% | 55 |
| Large yellow croaker | 2 | 80% | 60 |
| Small yellow croaker | 1 | 80% | 45 |
| Goldfish | 4 | 50% | 225 |
| Blue crystal fish | 4 | 45% | 150 |
| Red-tail fish | 4 | 55% | 205 |
| Mouse fish | 2 | 80% | 130 |
| Goldfish (金鱼) | 1 | 80% | 110 |
| Star dolphin | 2 | 60% | 110 |
| Space rocket fish | 2 | 70% | 70 |
| Wu Zhi Qi | 3 | 80% | 63 |
| Muspel's Son | 1 | 80% | 60 |
| Rahn's Nightmare | 3 | 40% | 95 |
| Luo Fu Ling | 4 | 50% | 480 |
| Neolon | 4 | 40% | 550 |
| Ferrite jellyfish | 2 | 30% | 180 |

#### Processing Station Instant Recipes: 58 in Current Config

Place only the listed materials; extra mixed materials will not match. Material types must exactly match the recipe, and each material only needs to reach the minimum count listed — it does not have to equal it exactly; with surplus materials you can freely select 1–10 portions, and the check and deduction happen together when you click start, with a notice on mismatched recipe or insufficient materials. Each craft returns the corresponding configured product; if the product carries a native stack count, the actual product governs. Advanced-bait recipes require the corresponding research qualification first. The in-game manual hides those eight recipes until Willie’s advanced-bait task is complete: 50 recipes on 14 pages before the unlock, 58 on 16 pages after it. The complete reference below retains all 58 recipes and marks the gated entries.

| Product | Input materials (count) | Qualification |
|---|---|---|
| Gun part (gun_part) | `nuts_metal` ×1 + `flux_agent` ×1 | Base |
| Common electronic (common_electronic) | `wire` ×1 + `scrap_metal` ×1 | Base |
| Smelling salt (smelling_salt) | `caffeine_pill` ×1 | Base |
| Taser (tazer) | Conductive tendon ×1 + `wire` ×2 | Base |
| "Pulse Guard" stun gun (stun_gun) | `tazer` ×1 + Conductive tendon ×1 + `wire` ×1 + `common_electronic` ×1 | Base |
| Flashbang (flashbang_grenade) | Heat gland ×1 + `flux_agent` ×2 + `scrap_metal` ×1 | Base |
| Restricted chemical (restricted_chemical) | Heat gland ×1 + `wine_bottle` ×1 + `flux_agent` ×1 | Base |
| Immunity injector (large_purple_injector) | Purification sac ×1 + `blood_bag` ×1 + `rubbing_alcohol` ×1 | Base |
| Surgery tool kit (surgery_tool) | Swordfish rostrum ×1 + `common_medical` ×1 + `nuts_metal` ×1 + `gun_part` ×1 | Base |
| Neuroactive perfume (neuroactive_perfume) | Transparent fish membrane ×1 + `common_chemical` ×1 + `wine_berry` ×1 | Base |
| Synapse injector (black_injector) | `blue_blood_bag` ×1 + `rubbing_alcohol` ×1 | Base |
| Eternal Revitalizer Essence (skincare_cream) | `blue_blood_bag` ×1 + Purification sac ×1 + Transparent fish membrane ×1 | Base |
| Advanced water filter (water_filter_adv) | `water_filter` ×3 + Purification sac ×3 | Base |
| Water purifier (portable_water_purifier) | Purification sac ×2 + `metal_ingot` ×1 + `common_electronic` ×1 + `wire` ×2 + `nuts_metal` ×2 | Base |
| Water quality scanner (aquascan) | `water_filter` ×1 + `water_test_container` ×1 + `common_electronic` ×1 + `scrap_metal` ×2 | Base |
| Energy cell (energy_credit) | Conductive tendon ×1 + `common_electronic` ×1 | Base |
| Energy cell Type 2 (energy_credit_ext) | `energy_credit` ×1 + Conductive tendon ×2 | Base |
| Self-charging energy cell (energy_credit_breeder) | Conductive tendon ×3 + `energy_credit_ext` ×1 + `common_electronic` ×1 + `wire` ×1 | Base |
| Advanced turbo booster (turbo_booster_adv) | `turbo_booster` ×1 + Red-tail fin ×1 + `common_electronic` ×1 + `metal_ingot` ×1 | Base |
| Stun baton (stun_baton) | `energy_credit` ×1 + Conductive tendon ×1 + `scrap_metal` ×1 | Base |
| Flashlight (flashlight) | Conductive tendon ×1 + `scrap_metal` ×1 | Base |
| Blue blood (blue_blood_bag) | Transparent fish membrane ×2 + `blood_bag` ×3 | Base |
| UV lamp (uv_filter) | Transparent fish membrane ×1 + `glass_shard` ×1 + `common_electronic` ×1 | Base |
| Flux agent (advanced_flux_agent) | Heat gland ×5 + `flux_agent` ×15 | Base |
| Nightingale salve (salve) | `rubbing_alcohol` ×1 + Fish oil ×3 | Base |
| Performance module (system_module_performance) | `system_module_corrupt` ×1 + `system_module_ruined` ×1 | Base |
| Bottled water small (small_bottled_water) | `mini_bottle` ×2 | Base |
| Bottled water standard (bottled_water) | `small_bottled_water` ×2 | Base |
| Bottled water large (large_bottled_water) | `bottled_water` ×2 | Base |
| Decompose large water (bottled_water) | `large_bottled_water` ×1 | Base |
| Decompose standard water (small_bottled_water) | `bottled_water` ×1 | Base |
| Decompose small water (mini_bottle) | `small_bottled_water` ×1 | Base |
| Scratch card (scratcher_stack) | Transparent fish membrane ×1 | Base |
| Nightmare dust (nightmare_dust) | `dream_dust` ×1 + Super salt ×1 + `caffeine_pill` ×1 | Base |
| Mouse droppings ball | `feces_small` ×5 | Base |
| Fish meat mash (small yellow croaker) | Small yellow croaker ×3 | Base |
| Fish meat mash (sardine) | Sardine ×3 | Base |
| Glazed bait | `glass_shard` ×3 | Base |
| Flash bait | `wire` ×1 + `common_electronic` ×1 | Base |
| Random material (table:material) | `junk` ×5 | Base |
| Random tool (table:tool) | `junk` ×5 + `common_electronic` ×1 | Base |
| Random medical (table:medical) | `bandage_item` ×1 + `topical_bandage_item` ×1 + `hemostatic_bandage_item` ×1 | Base |
| Random makeshift item (table:makeshift_weapon) | `glass_shard` ×5 + `scrap_metal` ×1 | Base |
| Random tier-1 module (table:t1module) | `system_module_corrupt` ×1 + `scrap_metal` ×1 | Base |
| Random tier-2 module (table:t2module) | `system_module_corrupt` ×2 + `wire` ×1 | Base |
| Wine bottle remake (wine_bottle) | `empty_beer_bottle` ×2 | Base |
| Random packaged food (table:packed_food) | `feces_small` ×5 + `small_morsel` ×1 | Base |
| Durable mouse droppings ball | Mouse droppings ball ×1 + `feces_small` ×5 | Advanced bait research |
| Strong mouse droppings ball | Mouse droppings ball ×1 + Salt ×3 | Advanced bait research |
| Durable fish meat mash | Fish meat mash ×1 + Fish oil ×1 | Advanced bait research |
| Strong fish meat mash | Fish meat mash ×1 + Heat gland ×1 | Advanced bait research |
| Durable glazed bait | Glazed bait ×1 + `glass_shard` ×3 | Advanced bait research |
| Strong glazed bait | Glazed bait ×1 + Transparent fish membrane ×1 | Advanced bait research |
| Durable flash bait | Flash bait ×1 + `common_electronic` ×1 | Advanced bait research |
| Strong flash bait | Flash bait ×1 + Conductive tendon ×1 | Advanced bait research |
| Nightmare dust (Nightmare sac) | Nightmare sac ×1 | Base |
| Neuroactive perfume (Spectral wing membrane) | Spectral wing membrane ×1 + Purification sac ×1 + `rubbing_alcohol` ×1 | Base |
| Energy cell (Ferrite granule) | Ferrite granule ×1 + `common_electronic` ×1 | Base |

Supplemental example: 2 pieces of same-route suitable meat + 1 same-method seasoning = score 2 + 2 + 1 = 5; 2 whole fish with the same config = 1 + 2 + 1 = 4. A 5-score can with material base value plus empty can = 105 yields a product rounded away from zero from 157.5 → 158. Mixing different fish deducts 1, but each piece matching the chosen method still counts suitability separately; there is no "unsuitable deducts 1 more" rule.

Using no seasoning (plain/water route) still forms a valid base score, but gets no suitability bonus; same-species meat with no seasoning is base 2. Super salt and blazing chili belong to the corresponding method's seasoning; current ordinary processing is uniformly 2 days, not restoring the old aging-based appreciation. Finished value is fixed at this batch's processing; later storage does not continue to appreciate.

The processing table keeps backtick-wrapped vanilla material IDs for accurate cross-reference with the vanilla catalog, avoiding mistranslating unverified names into another item. Random-table products are not a guaranteed named item.

### Processing and manuals in 2.6.3

- The processing station uses the vanilla genuine Immunivax factory. Its effect follows the vanilla Sentinel requirement.
- Performance modules use the vanilla random-effect factory. Outputs in one batch share a roll. Start a separate batch for a new roll.
- The processing manual and A Veteran’s Experience display a placeholder if a glyph is unavailable. The processing manual's category buttons use the manual font, and the station panel labels follow the game language.
