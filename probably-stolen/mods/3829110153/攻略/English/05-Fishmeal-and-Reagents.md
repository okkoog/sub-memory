# Fishmeal and Reagents

[Guide index](README.md)

## Fishmeal & Reagents

### Making a base solution with the Blender

Attach a liquid container to the Blender and blend fish scraps with an eligible species origin. The base solution goes straight into the container and follows the game's capacity and overflow rules. Higher module tiers reduce extraction loss. Scraps from Purifier Fish make a good example for a single-effect detox reagent. The first equipment grant includes a Blender. Legacy grinders retain their inventories and previously queued output.

The five legacy dry powders can still be used. Loading an old save converts their weight and grade into native chemical components. Dissolving consumes the whole portion under the game's overflow rules. Base solutions can also be poured between containers.

### Mixing, balancing and filling

1. Put the container in the reagent station's base slot, select an amount and review the live preview of effect values, stability and side-effect tiers, then confirm to add it to the batch.
2. Add a more concentrated base when an effect is too weak. Add water to dilute an overly strong batch and check whether the effect drops a tier. For a dual-effect batch, establish the main effect first and add the second base in small amounts.
3. Choose a balancing target, review additive doses and the projected profile, then confirm. Measure additives per 10 mL of base before additives. Each complete A+B pair lowers its target adverse effect by one tier. Stabilizer uses a single treatment. See the in-game manual or the Detailed Stats Guide for pairs.
4. Supply empty syringes and power. Each syringe takes exactly 10 mL and uses one empty syringe and one charge. Any leftover solution stays in the station.
5. The filling panel shows the dose count, remainder and base price per syringe. Save successful formulas to history and supply the actual ingredients when repeating them. Recipe replay uses liquid stock and additives, with shortages shown in mL.

Heat the fish-scrap solution with alcohol at 40–60°C. Each 1 mL of residue converted consumes 10 mL of alcohol. Conversion pauses when alcohol runs short, and overheating above 60°C destroys active ingredients. Use the evaporator to remove the converted impurities, water and remaining alcohol. Cotton and standard filters pass the residue through, and the water purifier skips both forms.

The seven-page Reagent Manual includes a fish-scrap source page before the additive reference and walks through a Purifier Fish detox recipe and includes concentration and pricing references.

## Reference tables and values

### 10. Fishmeal & Reagent Full Stats

#### Species origins and the Blender

| Powder | All source species |
|---|---|
| Sedative nightmare | Rahn's Nightmare, Niorun, glass fish, blue crystal fish, goldfish |
| Repair blossom | Lofurin, large yellow croaker, mouse fish, small yellow croaker, sardine, black fish |
| Stimulant ember | Space rocket fish, glow fish, volcanic fish, red-tail fish, ferrite jellyfish |
| Purification spectral | Purifier Fish, rainbow fish, star dolphin |
| Fortify tide | Muspel's Son, Wu Zhi Qi, swordfish, goldfish, great white shark, Emperor red-armor crab |

The Blender processes the whole eligible stack. First calculate the dry-powder equivalent from the input weight and species yield. Then `floor(equivalent mg ÷ 3)` gives the component volume in µL. Most species yield 250 mg equivalent per gram of scraps. Great White Shark yields 10 mg per gram. The source grade splits the equivalent into active component and residue. Blender module tiers incur 35%, 20%, 10%, 5% or 0% extraction loss. The game's capacity and overflow rules determine what the container retains.

| Source grade | Active share | Active in 1 mL equivalent | Residue |
|---|---:|---:|---:|
| Grade 4 | 55% | 550 µL | 450 µL |
| Grade 3 | 70% | 700 µL | 300 µL |
| Grade 2 | 82% | 820 µL | 180 µL |
| Grade 1 | 92% | 920 µL | 80 µL |
| Special | 99% | 990 µL | 10 µL |

On load, legacy dry powder is converted into native components using the same weight and grade basis. Native dissolution consumes the whole portion. Pouring and filling use the components already present in the solution. Species origins and material value follow the retained components.

#### Effect concentration curve

Evaluate each active component separately. Let x be its volume in µL per 10 mL of finished liquid.

| x | Effect score before rounding |
|---|---|
| 0–1,000 µL | 0.04x |
| 1,000–1,500 µL | 40 + 0.05 × (x − 1,000) |
| 1,500–2,500 µL | 65 + 0.02 × (x − 1,500) |
| Over 2,500 µL | Capped at 85 |

Scores are rounded. Tiers are inactive below 20, I at 20–39, II at 40–64 and III at 65+. The unrounded curve reaches 20, 40 and 65 at 5%, 10% and 15% active concentration. The interface labels the strongest component weak below 10%, balanced from 10% through 25%, and strong above 25%. The positive effect caps at 25%, while overload can continue to increase adverse effects.

#### Additives and stabilizer

Use the base volume before adding additives. Each pair below lowers its target adverse effect by one tier per 10 mL of base.

| Target | A + B |
|---|---|
| Fatigue | Sugar 0.5 mL + protein 1 mL |
| Thirst | Sugar 0.5 mL + minerals 0.5 mL |
| Agitation | Dream Cap extract 0.5 mL + minerals 0.5 mL |
| Insomnia | Dream Cap extract 0.5 mL + protein 1 mL |
| Drowsiness | Caffeine 0.5 mL + sugar 0.5 mL |
| Nausea | Protein 1 mL + minerals 0.5 mL |

Up to four pairs apply per target. Tier I can be cleared. Shared additives follow the balancing priority, and each amount can be allocated once. Stabilizer uses a single treatment of 5 mL per 10 mL of base. Clearing Tier III fatigue in a 20 mL base needs three pairs, for 3 mL sugar and 6 mL protein.

The adverse-effect baseline uses the concentration before additives. Positive effects use the finished concentration. Additives occupy volume and can lower an effect tier. Fish-scrap residue passes through cotton and standard filters, and the water purifier skips both forms. Heat at 40–60°C with alcohol to convert it into volatile impurities. Each 1 mL converted consumes 10 mL of alcohol. Above 60°C, active ingredients are lost. The evaporator separates converted impurities, water and remaining alcohol. The solvent-recovery module can recover part of the remaining alcohol. Excess additives carry no extra adverse-effect penalty.

#### Fixed-dose filling and formula history

Each syringe takes 10 mL, one empty syringe and one charge, subject to inventory and output space. A 25 mL batch yields two doses with 5 mL left in the station. New syringes and the remainder use the pre-fill formula to evaluate effects. Adding new material recalculates the profile from the current composition. Repeating a saved formula uses liquid stocks and additives, with liquid shortages shown in mL.

#### Base price per syringe

`Base price = round(10 + 60 × combined effect weight × min(adverse factor, stability factor) × fill share)`. Fill share is actual volume divided by 10 mL, capped at 1. New syringes have a fill share of 1.

| Factor | Calculation |
|---|---|
| Effect weight | Inactive and tiers I, II and III have weights 0, 1, 2 and 3 |
| Multiple effects | Rank by score. Rank weights are 1, 0.35, 0.15, 0.05 and 0.05. Combined weight is capped at 1.6 times the highest tier weight |
| Adverse effects | Scores ≤0, 1–19, 20–39, 40–69 and ≥70 correspond to tiers 0–IV. Subtract 5% per summed tier, up to 30% |
| Stability | Factor 1.00 at 70+, 0.90 at 60–69 and 0.75 below 60 |

A stable, adverse-free full single-effect dose has a base price of 70, 130 or 190 for tiers I, II and III. A full Tier II dose with two summed adverse tiers and stability 55 has a base price of 10 + 120 × 0.75 = 100. Native quality and other sale modifiers can affect the final quote.

## Daily potion orders

Unfinished ordinary potion orders expire when you actually end the night. If Contact a potion customer is checked, a new order is generated for the next day. Opening the night screen does not refresh orders. Special potion story tasks retain their progress.

When a potion customer arrives, read the request and place one finished syringe on the counter. For fish exclusions, customers check the species listed under Ingredients. A potion with no recorded species is rejected. If you have no suitable potion, choose the refusal dialogue to end the visit and keep your stock.
