# Aquaculture and Breeding

[Guide index](README.md)

## Farming & Storage

### Prepare the Environment First

Before farming, check the terminal fish file to confirm diet, growth stage, water need, and nocturnal waste. The system reuses the vanilla growth, feeding, water quality, and breeding base flow; each species' specific parameters differ.

| Factor | Actual meaning | Advice |
|---|---|---|
| Space | Whether fish and offspring physically fit | Leave room for growth changes and spawning |
| Water | Satisfy the fish's current-stage need | Fill the tank with water first, then place fish in slots |
| Filtration | Pollution-handling capacity | A bigger tank cannot replace stronger filtration |
| Food | Sustain growth and breeding | Provide edible feed by diet |
| Power | Equipment functioning | Check power and battery regularly |

The large ecological farming device's display spec is 24×4 tiles with 4 filter slots, supporting expansion and power-saving upgrades; it costs 2,000 credits and comes with an empty 60 L tank installed when purchased from Willy or the terminal. Old tanks only update capacity on load, keeping existing water, not auto-filling. Actual device state follows the current panel.

Do not calculate capacity only by juvenile size. A fish's weight, water use, and waste may change after entering a new stage, and adult age does not equal maximum weight. For example, black fish's current adult node is 13 development days; small yellow croaker and sardine are 4 development days; actual nights elapsed also depend on feeding and growth speed.

### Source, Grade & Breeding

Fish grown from eggs with a preserved source can show as farmed; fish obtained at sea are wild; old-save fish with unknown source are not forcibly recognized. Source and species participate in processing, research, and pricing, so do not treat same-named old fish meat as known-source samples.

Whole-fish grade is fixed at first catch; fillet main meat inherits grade; At hatching, each egg has a 25% chance to rise one grade, a 50% chance to stay at the mother’s grade, and a 25% chance to drop one grade. Rolls beyond the grade limits keep her grade. Fry from one egg share a grade, and old eggs without a recorded mother’s grade still hatch at grade 4. Sea fish spawn at the species' adult stage; traits are applied only at first catch. Each collected fish grants 10 fishing XP; max level requires 9500 XP.

Breeding normally requires an adult male and female in the same tank, with food and environmental needs met; overnight there is a chance of spawning. Two adult fish do not guarantee daily spawn, and high grade cannot substitute for water and food conditions.

Golden Fish and Blue Crystal Fish have dedicated artwork for both ordinary and fertilized roe. The native auto-butcher collects only unfertilized roe when roe collection is enabled and output space is available; fertilized roe is retained. This does not change their breeding-rate configuration or guarantee spawning.

### Standard Farmed Fish Quick Reference & Profit Positioning

"Adult node" below is the development-day threshold of the normal growth sequence, not a promise of calendar days. "Breeding" indicates whether the species is configured with standard breeding ability; having the ability still requires vanilla environment, food, and pairing. Great white shark, Emperor red-armor crab, and mechanical fish are not in this standard markup table.

| Species | Diet | Adult node (dev days) | Breeding | Main-growth markup cap |
|---|---|---:|---:|---:|
| Black fish | Carnivore | 13 | Yes | 4× |
| Small yellow croaker | Omnivore | 4 | Yes | 2× |
| Large yellow croaker | Carnivore | 7 | Yes | 3.5× |
| Sardine | Herbivore | 4 | Yes | 1× |
| Water-purifier fish | Omnivore | 14 | Yes | 1× |
| Volcanic fish | Carnivore | 13 | Yes | 1.5× |
| Glow fish | Carnivore | 14 | Yes | 1× |
| Glass fish | Omnivore | 12 | Yes | 1× |
| Swordfish | Carnivore | 15 | Yes | 1× |
| Rainbow fish | Omnivore | 11 | Yes | 1× |
| Goldfish | Omnivore | 18 | No | 1× |
| Blue crystal fish | Omnivore | 18 | No | 1× |
| Red-tail fish | Carnivore | 12 | Yes | 3.4× |
| Mouse fish | Omnivore | 7 | Yes | 2.4× |
| Ferrite jellyfish | Carnivore | 11 | Yes | 1× |
| Wu Zhi Qi | Omnivore | 11 | Yes | 3× |
| Star dolphin | Carnivore | 8 | Yes | 3.2× |
| Goldfish (金鱼) | Omnivore | 8 | Yes | 1.8× |
| Rahn's Nightmare | Carnivore | 13 | Yes | 1.4× |
| Luo Fu Ling | Herbivore | 15 | No | 1× |
| Muspel's Son | Carnivore | 13 | Yes | 1.6× |
| Space rocket fish | Carnivore | 10 | Yes | 2.8× |
| Neolon | Omnivore | 15 | No | 1× |

Markup accumulates step by step from new weight actually fed in the farming device — it is not granted instantly upon placing the fish in the tank. Weight recovered after prior loss does not earn again; live fish and the meat filleted from it share one farming-progress ledger to avoid double-markup. After reaching the main-growth cap, new weight in the adult-to-elder stage can still earn tail markup at a lower rate, up to half the main-stage extra markup.

For example, black fish's main-growth markup goes from 1× stepwise up to 4×; with the tail stage fully earned, the theoretical cap is 5.5×. Swordfish's configured cap is 1×, positioned toward large meat and feed supply rather than chasing high-profit fish via farming premium. These multipliers describe only the farming-markup layer; absolute profit still depends on weight, grade, base price, per-piece rounding, feed and equipment cost, and does not equal daily net profit.

"Farmed / wild" is a source label; the label from egg growth is separate from actual feeding-weight markup. Do not infer from the label alone that a fish has earned full markup.

### Freezer & Worms

The freezer stores food and live fish. A live fish's physiological state pauses when placed inside and resumes when taken out, so it is suitable for temporarily holding breeders or samples; while paused it cannot be treated as an active farm tank.

The worm breeding box accepts worms, fish meat, and fish offal. Fish meat and offal convert to box stored-reserve overnight by real calories, consumed only when live worms are present. Materials still lying in slots are not yet spendable built-in reserve.

Juvenile worms need sufficiently-fed nights to grow; adult worms can be cut by existing operations or paired to breed. Check age, satiety, and space prompts; dead worms cannot be used as live breeders.

The box uses the native black machine panel with an 18×16 input grid (288 cells); adults occupy 3×2 and juveniles 2×1. Each box saves its own adult and juvenile retention settings: 0–12 adults and 0–24 juveniles, or Unlimited for either group. Zero processes all living worms of that stage; Unlimited retains all living worms of that stage.

After overnight growth and breeding, all dead worms and living worms above these limits are processed together into one non-stacking 2×2 **Worm Mash Feed** (`gf_worm_mash`) in the box’s separate 8×6 output grid. Dead worms are processed even when living retention is Unlimited. If no 2×2 output space is available, the selected worms are preserved and no mash is produced; clear output space for a later night. The portion’s calories and value sum the actual worms consumed (adult baseline 500 kcal / 15 credits; juvenile baseline 100 kcal / 10 credits).

Worm Mash Feed is ordinary, non-canned meat accepted by carnivorous and omnivorous fish. Direct tank feeding consumes the whole portion, so using a native food dispenser’s meat reserve is recommended. It has no industrial-feed tag and does not use industrial feed’s partial direct-feeding behavior or splitting operation.

Two feed buttons produce industrial feed and industrial meat feed respectively. Each craft consumes 1 surviving adult worm and 5000 kcal stored reserve, producing one 5000 kcal feed, delivered to warehouse or main inventory with suitable space. When output cannot fit or crafting fails, preserve and restore inputs. Industrial meat feed is an independent meat food item, used per vanilla feed mechanics, and cannot be split.

## Selective breeding

Keep one adult female and one eligible male of the same species in a separate tank to choose the parents. When several males qualify, a father is chosen at random at fertilization.

Each newly caught fish or newly separated juvenile rolls its four base attributes once within its species ranges. Fixed pedigree bonuses are added after the roll and totals can exceed 100. Roe and fry groups preview the resulting ranges. The two parents contribute 2/4/8 points each for a one-, two-, or three-star factor. Each grandparent contributes 1/2/4 points. The fish’s own factor appears before the parentheses, followed by its mother’s and father’s factors in that order. Fish and roe already present before this update retain their previous attribute rules.

## Reference tables and values

### 1. Fish Species, Defined Weight & Base Price

The current catalog has 33 species: 25 biological fish (including two large hunt targets and black fish) and 8 mechanical fish. So 33 is the catalog count and cannot be called "33 ordinary fishing targets".

The "defined weight range" below is the base config range, not the farming weight cap, nor a promised final catch weight with traits. Biological fish enter native growth and first-trait processing during voyages; large, fat, giant, and specific nodes change results. "Base sprite footprint" uses the current sprite definition; growth stage, rotation, old-save compatibility, and temporary hold shape can change actual footprint.

For an ordinary whole fish with no other modifiers, the base value is approximately `floor(weight g × per-kg base price ÷ 1000)`. For example, a 1000 g black fish is 100, not that all black fish sell for a fixed 100.

| Species | Category | Defined weight range g | Whole-fish base price /kg | Base sprite footprint |
|---|---|---|---|---|
| Small yellow croaker | Biological | 50–200 | 30 | 2×1 |
| Large yellow croaker | Biological | 300–2000 | 45 | 3×2 |
| Sardine | Biological | 50–150 | 35 | 2×1 |
| Water-purifier fish | Biological | 400–1200 | 90 | 4×2 |
| Volcanic fish | Biological | 500–1500 | 70 | 3×2 |
| Glow fish | Biological | 1500–4000 | 55 | 3×3 |
| Glass fish | Biological | 100–400 | 480 | 2×1 |
| Great white shark | Hunt target | 50000–100000 | 30 | 6×2 |
| Emperor red-armor crab | Hunt target | 25000–50000 | 60 | 6×4 |
| Swordfish | Biological | 4000–15000 | 12 | 12×2 |
| Rainbow fish | Biological | 300–900 | 200 | 2×2 |
| Goldfish | Biological | 300–1000 | 450 | 4×2 |
| Blue crystal fish | Biological | 500–1500 | 300 | 3×3 |
| Red-tail fish | Biological | 1000–3000 | 75 | 5×2 |
| Mouse fish | Biological | 200–800 | 100 | 3×2 |
| Big-eye fish | Mechanical | 600–1000 | 188 | 2×2 |
| Electric clam | Mechanical | 800–1200 | 150 | 3×2 |
| Kelp cable | Mechanical | 400–800 | 233 | 2×2 |
| Energy fish | Mechanical | 1200–1800 | 107 | 2×3 |
| Copper-wire eel | Mechanical | 600–1000 | 175 | 2×2 |
| Chip puffer | Mechanical | 700–1100 | 172 | 2×2 |
| Chip crab | Mechanical | 500–900 | 214 | 2×2 |
| Pearl shell | Mechanical | 400–600 | 310 | 2×2 |
| Ferrite jellyfish | Biological | 600–1000 | 81 | 2×3 |
| Wu Zhi Qi | Biological | 1800–3200 | 80 | 3×2 |
| Star dolphin | Biological | 400–800 | 75 | 2×2 |
| Goldfish (金鱼) | Biological | 150–450 | 100 | 2×2 |
| Rahn's Nightmare | Biological | 1800–3000 | 75 | 3×2 |
| Luo Fu Ling | Biological | 800–1600 | 350 | 4×4 |
| Muspel's Son | Biological | 1200–2400 | 108 | 4×3 |
| Space rocket fish | Biological | 800–1600 | 67 | 3×2 |
| Neolon | Biological | 1200–2400 | 278 | 4×4 |
| Black fish | Farm supply | 800–4000 | 100 | 6×2 |

The swordfish adult base shape is 12×2 (2×12 when rotated); the voyage hold uses a temporary shrunken shape, restored on return; old swordfish compatibility shapes do not change original age, health, etc. Mechanical fish follow the mechanical dismantling route and do not apply the biological growth and filleting tables below.

### 2. Six-Stage Growth & Farming Physiology

The six columns are always in the order **roe / fry / juvenile / sub-adult / adult / elder**. "Stage start" is the native development-age threshold; actual calendar days elapsed depend on food and growth speed. "Stage weight" is the growth-curve node, not a daily automatically-granted weight gain.

Adult does not equal immediately earning full farming markup. Look at development age and weight first, then the actual feeding-weight ledger in Chapter 3.

#### 2.1 Stage Start: Development Days

| Species | Roe | Fry | Juvenile | Sub-adult | Adult | Elder | Aging-risk start |
|---|---|---|---|---|---|---|---|
| Small yellow croaker | 0 | 1 | 2 | 3 | 4 | 18 | 30 |
| Large yellow croaker | 0 | 1 | 2 | 4 | 7 | 26 | 42 |
| Sardine | 0 | 1 | 2 | 3 | 4 | 16 | 26 |
| Water-purifier fish | 0 | 1 | 3 | 7 | 14 | 28 | 44 |
| Volcanic fish | 0 | 1 | 3 | 7 | 13 | 30 | 46 |
| Glow fish | 0 | 1 | 3 | 7 | 14 | 36 | 60 |
| Glass fish | 0 | 1 | 4 | 7 | 12 | 36 | 50 |
| Great white shark | 0 | 4 | 12 | 28 | 50 | 90 | 130 |
| Emperor red-armor crab | 0 | 3 | 10 | 24 | 45 | 85 | 125 |
| Swordfish | 0 | 1 | 4 | 8 | 15 | 40 | 64 |
| Rainbow fish | 0 | 1 | 4 | 7 | 11 | 30 | 46 |
| Goldfish | 0 | 2 | 4 | 8 | 18 | 48 | 68 |
| Blue crystal fish | 0 | 2 | 4 | 8 | 18 | 46 | 66 |
| Red-tail fish | 0 | 1 | 2 | 6 | 12 | 30 | 46 |
| Mouse fish | 0 | 1 | 2 | 5 | 7 | 22 | 36 |
| Ferrite jellyfish | 0 | 1 | 3 | 7 | 11 | 32 | 50 |
| Wu Zhi Qi | 0 | 1 | 3 | 7 | 11 | 32 | 50 |
| Star dolphin | 0 | 1 | 3 | 6 | 8 | 26 | 42 |
| Goldfish (金鱼) | 0 | 1 | 2 | 4 | 8 | 22 | 36 |
| Rahn's Nightmare | 0 | 1 | 4 | 7 | 13 | 34 | 54 |
| Luo Fu Ling | 0 | 2 | 4 | 8 | 15 | 42 | 61 |
| Muspel's Son | 0 | 1 | 3 | 7 | 13 | 32 | 50 |
| Space rocket fish | 0 | 1 | 3 | 6 | 10 | 28 | 44 |
| Neolon | 0 | 1 | 4 | 8 | 15 | 40 | 59 |
| Black fish | 0 | 1 | 3 | 7 | 13 | 28 | 42 |

After reaching the aging-risk start, the native daily age settlement has a 50% natural-death check; it is not "dies on that day", nor does it mean death cannot occur earlier from health, food, or environment problems. The freezer pauses related life activities and cannot revive dead fish.

#### 2.2 Stage Weight: g

| Species | Roe | Fry | Juvenile | Sub-adult | Adult | Elder |
|---|---|---|---|---|---|---|
| Small yellow croaker | 1 | 3 | 12 | 30 | 125 | 200 |
| Large yellow croaker | 1 | 6 | 65 | 180 | 1150 | 2000 |
| Sardine | 1 | 2 | 10 | 28 | 125 | 150 |
| Water-purifier fish | 1 | 7 | 90 | 220 | 800 | 1200 |
| Volcanic fish | 1 | 8 | 110 | 300 | 1000 | 1500 |
| Glow fish | 1 | 12 | 320 | 900 | 2750 | 4000 |
| Glass fish | 1 | 3 | 20 | 60 | 250 | 400 |
| Great white shark | 1 | 100 | 3000 | 18000 | 75000 | 100000 |
| Emperor red-armor crab | 1 | 60 | 1250 | 8000 | 37500 | 50000 |
| Swordfish | 1 | 20 | 800 | 2300 | 9500 | 15000 |
| Rainbow fish | 1 | 4 | 55 | 170 | 600 | 900 |
| Goldfish | 1 | 5 | 60 | 180 | 650 | 1000 |
| Blue crystal fish | 1 | 8 | 100 | 300 | 1000 | 1500 |
| Red-tail fish | 1 | 10 | 220 | 600 | 2000 | 3000 |
| Mouse fish | 1 | 4 | 40 | 120 | 500 | 800 |
| Ferrite jellyfish | 1 | 10 | 150 | 350 | 800 | 1000 |
| Wu Zhi Qi | 1 | 14 | 400 | 1100 | 2500 | 3200 |
| Star dolphin | 1 | 6 | 85 | 240 | 600 | 800 |
| Goldfish (金鱼) | 1 | 3 | 30 | 90 | 300 | 450 |
| Rahn's Nightmare | 1 | 15 | 420 | 1000 | 2400 | 3000 |
| Luo Fu Ling | 1 | 7 | 150 | 460 | 1200 | 1600 |
| Muspel's Son | 1 | 12 | 260 | 720 | 1800 | 2400 |
| Space rocket fish | 1 | 8 | 180 | 480 | 1200 | 1600 |
| Neolon | 1 | 9 | 240 | 700 | 1800 | 2400 |
| Black fish | 1 | 8 | 120 | 650 | 2400 | 4000 |

#### 2.3 Stage Water Need: ml

| Species | Roe | Fry | Juvenile | Sub-adult | Adult | Elder |
|---|---|---|---|---|---|---|
| Small yellow croaker | 20 | 30 | 70 | 150 | 250 | 450 |
| Large yellow croaker | 40 | 100 | 270 | 670 | 1200 | 2000 |
| Sardine | 20 | 30 | 50 | 100 | 180 | 300 |
| Water-purifier fish | 50 | 140 | 330 | 890 | 1500 | 2200 |
| Volcanic fish | 40 | 100 | 270 | 650 | 1300 | 2000 |
| Glow fish | 50 | 130 | 700 | 1750 | 3500 | 5000 |
| Glass fish | 30 | 70 | 180 | 470 | 600 | 900 |
| Great white shark | 100 | 500 | 900 | 4000 | 10000 | 15000 |
| Emperor red-armor crab | 90 | 320 | 580 | 2530 | 6500 | 10000 |
| Swordfish | 150 | 380 | 900 | 2250 | 4500 | 7000 |
| Rainbow fish | 40 | 110 | 300 | 750 | 1400 | 2100 |
| Goldfish | 60 | 160 | 420 | 1020 | 1800 | 2700 |
| Blue crystal fish | 70 | 170 | 520 | 1150 | 2300 | 3400 |
| Red-tail fish | 50 | 120 | 550 | 1290 | 2400 | 3600 |
| Mouse fish | 20 | 60 | 140 | 320 | 600 | 1000 |
| Ferrite jellyfish | 50 | 120 | 400 | 900 | 1000 | 1500 |
| Wu Zhi Qi | 50 | 120 | 710 | 1660 | 3000 | 4300 |
| Star dolphin | 40 | 90 | 240 | 550 | 1000 | 1500 |
| Goldfish (金鱼) | 20 | 40 | 110 | 250 | 450 | 750 |
| Rahn's Nightmare | 50 | 130 | 710 | 1640 | 3000 | 4500 |
| Luo Fu Ling | 60 | 150 | 570 | 1260 | 2400 | 3500 |
| Muspel's Son | 40 | 120 | 520 | 1190 | 2300 | 3400 |
| Space rocket fish | 30 | 80 | 350 | 830 | 1600 | 2400 |
| Neolon | 50 | 140 | 640 | 1550 | 3000 | 4400 |
| Black fish | 40 | 100 | 350 | 1000 | 2400 | 4000 |

#### 2.4 Nocturnal Power Generation

The following are fish **power generation** parameters, not consumption. Unlisted species are 0 in all six stages; they take effect only under native farming settlement conditions and cannot be treated as carried power just from the fish name.

| Species | Roe | Fry | Juvenile | Sub-adult | Adult | Elder |
|---|---|---|---|---|---|---|
| Glow fish | 0 | 0 | 1 | 4 | 6 | 4 |
| Ferrite jellyfish | 0 | 0 | 0 | 0 | 4 | 6 |

#### 2.5 Diet, Energy & Health

Maintenance coefficient is kcal per 100 g reference weight per night; growth coefficient is kcal per 1 g gained. Native maintenance uses the age-corresponding reference weight, with elder-stage maintenance multiplied by 0.5. Raw energy budget = maintenance budget + growth budget; feeding is further affected by conversion efficiency, diet, and available food, so do not treat this table as a fixed daily feed-deduction table.

| Species | Diet | Maint. coeff | Growth coeff | Conv. eff. | Hunger cap | Health cap | Meat-growth accel |
|---|---|---|---|---|---|---|---|
| Small yellow croaker | Omnivore | 1.2 | 1.05 | 93% | 250 | 90 | 10% |
| Large yellow croaker | Carnivore | 1.6 | 1.2 | 92% | 1200 | 110 | 20% |
| Sardine | Herbivore | 1 | 0.95 | 96% | 250 | 80 | 0% |
| Water-purifier fish | Omnivore | 1.2 | 1.2 | 84% | 900 | 115 | 10% |
| Volcanic fish | Carnivore | 2.5 | 1.3 | 78% | 1000 | 125 | 20% |
| Glow fish | Carnivore | 1.8 | 1.2 | 28% | 2200 | 120 | 20% |
| Glass fish | Omnivore | 1.2 | 1.4 | 65% | 250 | 60 | 5% |
| Great white shark | Carnivore | 0.55 | 1.2 | 82% | 8850 | 250 | 20% |
| Emperor red-armor crab | Omnivore | 0.6 | 1.5 | 72% | 5850 | 300 | 10% |
| Swordfish | Carnivore | 0.8 | 0.85 | 86% | 6500 | 145 | 20% |
| Rainbow fish | Omnivore | 1.4 | 1.25 | 74% | 350 | 85 | 10% |
| Goldfish | Omnivore | 1.8 | 1.5 | 62% | 900 | 105 | 10% |
| Blue crystal fish | Omnivore | 1.8 | 1.45 | 66% | 1100 | 110 | 10% |
| Red-tail fish | Carnivore | 2.6 | 1.2 | 87% | 1800 | 135 | 30% |
| Mouse fish | Omnivore | 1 | 1.1 | 90% | 400 | 105 | 10% |
| Ferrite jellyfish | Carnivore | 0.8 | 1 | 72% | 800 | 65 | 10% |
| Wu Zhi Qi | Omnivore | 1.6 | 1.25 | 85% | 2200 | 185 | 20% |
| Star dolphin | Carnivore | 2.2 | 1.1 | 85% | 700 | 130 | 15% |
| Goldfish (金鱼) | Omnivore | 1 | 1 | 91% | 400 | 90 | 5% |
| Rahn's Nightmare | Carnivore | 1.6 | 1.3 | 80% | 1800 | 145 | 30% |
| Luo Fu Ling | Herbivore | 2.4 | 1.4 | 67% | 550 | 80 | 0% |
| Muspel's Son | Carnivore | 1.8 | 1.3 | 77% | 1600 | 140 | 25% |
| Space rocket fish | Carnivore | 2.8 | 0.9 | 88% | 1200 | 110 | 30% |
| Neolon | Omnivore | 2.6 | 1.35 | 70% | 1400 | 95 | 10% |
| Black fish | Carnivore | 1.8 | 1.1 | 92% | 2200 | 140 | 20% |

#### 2.6 Water Quality & Breeding

Pollution and purification coefficients are ml per 100 g per night parameters. Breeding rate is the configured percentage after entering qualified native breeding checks; it still requires suitable adult male/female, satiety and environment, and product space. "Satiety threshold" is the proportion of the capacity the current satiety must reach; "hatch group" is the fry-group parameter for native fertilized eggs, not a fixed nightly spawn count. A breeding rate of 0 cannot auto-obtain hatchable eggs via that group parameter. Golden Fish and Blue Crystal Fish now have dedicated artwork for both ordinary and fertilized roe. The native auto-butcher collects only unfertilized roe when roe collection is enabled and output space is available; fertilized roe is retained. This does not change the breeding rates in this table.

| Species | Pollution coeff | Purification coeff | Sewage sensitivity | Breeding rate | Satiety threshold | Hatch group |
|---|---|---|---|---|---|---|
| Small yellow croaker | 0.35 | 0 | 0.8 | 40% | 50% | 4 |
| Large yellow croaker | 0.65 | 0 | 1 | 32% | 60% | 3 |
| Sardine | 0.3 | 0 | 1 | 44% | 50% | 6 |
| Water-purifier fish | 0.35 | 8 | Immune | 20% | 65% | 2 |
| Volcanic fish | 0.5 | 0 | 0.45 | 24% | 60% | 3 |
| Glow fish | 0.6 | 0 | 1 | 20% | 75% | 2 |
| Glass fish | 0.3 | 0 | 1.8 | 20% | 70% | 2 |
| Great white shark | 0.12 | 0 | 1 | 0% | 100% | 1 |
| Emperor red-armor crab | 0.18 | 0 | 0.8 | 0% | 100% | 1 |
| Swordfish | 0.16 | 0 | 1.05 | 20% | 70% | 2 |
| Rainbow fish | 0.4 | 0 | 1.4 | 20% | 65% | 2 |
| Goldfish | 0.7 | 0 | 1.3 | 0% | 100% | 1 |
| Blue crystal fish | 0.35 | 0 | 1.5 | 0% | 100% | 1 |
| Red-tail fish | 0.8 | 0 | 1 | 20% | 65% | 3 |
| Mouse fish | 0.45 | 0 | Immune | 32% | 55% | 4 |
| Ferrite jellyfish | 0.25 | 0 | 1.2 | 20% | 70% | 2 |
| Wu Zhi Qi | 0.6 | 0 | 0.8 | 20% | 60% | 3 |
| Star dolphin | 0.65 | 0 | 0.65 | 24% | 65% | 3 |
| Goldfish (金鱼) | 0.4 | 0 | 0.9 | 28% | 55% | 3 |
| Rahn's Nightmare | 0.9 | 0 | 1.1 | 20% | 70% | 2 |
| Luo Fu Ling | 0.6 | 0 | 1.8 | 0% | 75% | 1 |
| Muspel's Son | 0.85 | 0 | 0.35 | 20% | 65% | 3 |
| Space rocket fish | 0.8 | 0 | 1.1 | 28% | 60% | 4 |
| Neolon | 0.65 | 0 | 1.4 | 0% | 75% | 1 |
| Black fish | 0.65 | 0 | 1.8 | 24% | 65% | 2 |

Neolon also has an independent edible-egg mechanism: nocturnal egg quality parameter 120 g, egg-load ratio 15%, per-gram egg energy parameter 2.5 kcal; full/early egg-harvest health-cost parameters 20%/30%; re-grow egg health-ratio threshold 90%. This surgical egg-harvest chain and hatchable fertilized eggs are different mechanisms; do not treat harvested edible eggs as a fry source.

### 3. Farming Markup & Profit Calculation

#### 3.1 Which Growth Earns Markup

New-high weight actually produced by eating feed in the farming device enters the markup ledger. Simply placing in a tank, editing items, changing containers, or recovering previously-lost weight does not earn growth rewards again.

Fish grown from eggs can show a "farmed" source label; fish obtained at sea show "wild". The source label and the internal weight ledger are separate; new weight a wild fish genuinely farms later is still handled by the current ledger rules. Old eggs missing the new source marker cannot be inferred to have shown the farmed label just from price.

Let:

- `Main window = max(1, adult-node g − juvenile-node g)`; tail window = elder-node g − adult-node g.
- `Main extra markup = (main cap multiplier − 1) × recorded main growth / main window`.
- `Tail extra markup = (main cap multiplier − 1) × 0.5 × recorded tail growth / tail window`; 0 if no tail window.
- `Current multiplier = 1 + main extra markup + tail extra markup`.

The code floors each segment in basis points (1/10000). When neither window has earned enough new weight, you cannot apply the full multiplier.

#### 3.2 Markup & Meat Price for All 23 Ordinary Fish

Main-meat base price is per kg of real meat weight, different from whole-fish base price. Display keeps 6 decimals; calculation uses the full decimals in source. The two bosses go through separate large-game rules and are not in this 23-fish price table.

| Species | Main window g | Tail window g | Main cap multiplier | Theoretical cap incl. tail | Main-meat base price /kg |
|---|---|---|---|---|---|
| Small yellow croaker | 113 | 75 | 2 | 2.5 | 85.000000 |
| Large yellow croaker | 1085 | 850 | 3.5 | 4.75 | 54.460094 |
| Sardine | 115 | 25 | 1 | 1 | 85.000000 |
| Water-purifier fish | 710 | 400 | 1 | 1 | 76.305221 |
| Volcanic fish | 890 | 500 | 1.5 | 1.75 | 42.726348 |
| Glow fish | 2430 | 1250 | 1 | 1 | 52.671181 |
| Glass fish | 230 | 150 | 1 | 1 | 85.000000 |
| Swordfish | 8700 | 5500 | 1 | 1 | 7.135307 |
| Rainbow fish | 545 | 300 | 1 | 1 | 41.176471 |
| Goldfish | 590 | 350 | 1 | 1 | 68.062827 |
| Blue crystal fish | 900 | 500 | 1 | 1 | 65.430752 |
| Red-tail fish | 1780 | 1000 | 3.4 | 4.6 | 75.112669 |
| Mouse fish | 460 | 300 | 2.4 | 3.1 | 117.525773 |
| Ferrite jellyfish | 650 | 200 | 1 | 1 | 72.445019 |
| Wu Zhi Qi | 2100 | 700 | 3 | 4 | 88.706366 |
| Star dolphin | 515 | 200 | 3.2 | 4.3 | 93.511450 |
| Goldfish (金鱼) | 270 | 150 | 1.8 | 2.2 | 157.142857 |
| Rahn's Nightmare | 1980 | 600 | 1.4 | 1.6 | 68.750000 |
| Luo Fu Ling | 1050 | 400 | 1 | 1 | 371.644295 |
| Muspel's Son | 1540 | 600 | 1.6 | 1.9 | 95.439189 |
| Space rocket fish | 1020 | 400 | 2.8 | 3.7 | 74.912892 |
| Neolon | 1560 | 600 | 1 | 1 | 265.527066 |
| Black fish | 2280 | 1600 | 4 | 5.5 | 68.750000 |

#### 3.3 Live / Dead / Main-Meat Price Differences

Live fish first computes the base value from real weight and whole-fish unit price, then multiplies the earned farming multiplier; dead whole fish and dried whole fish no longer use this live-fish farming markup. Filleted main meat inherits the corresponding farming progress, source, and grade — you cannot take the marked-up live fish's total price as the main-meat base and multiply again.

The current per-cut main-meat quote core is:

`floor(cut real grams × per-species meat price × grade coefficient × current farming multiplier ÷ 1000)`.

Crystallization adds its modifier separately. Each cut is rounded separately, then summed. Fish offal is not main meat and does not auto-apply the main-meat price table.

#### 3.4 Adult Live Fish Uniform Reference

The following only computes the whole-fish base quote for "adult-node weight, grade 4, no trait, unaffected by market". The right column additionally assumes the main-stage markup is fully earned, excluding tail. They are two quote scenarios, not guaranteed income for every fish farmed from egg to adult, nor filleting income or daily net profit.

| Species | Adult dev days | Adult node g | Quote without farming markup | Main-stage fully earned quote |
|---|---|---|---|---|
| Small yellow croaker | 4 | 125 | 3 | 6 |
| Large yellow croaker | 7 | 1150 | 51 | 178 |
| Sardine | 4 | 125 | 4 | 4 |
| Water-purifier fish | 14 | 800 | 72 | 72 |
| Volcanic fish | 13 | 1000 | 70 | 105 |
| Glow fish | 14 | 2750 | 151 | 151 |
| Glass fish | 12 | 250 | 120 | 120 |
| Swordfish | 15 | 9500 | 114 | 114 |
| Rainbow fish | 11 | 600 | 120 | 120 |
| Goldfish | 18 | 650 | 292 | 292 |
| Blue crystal fish | 18 | 1000 | 300 | 300 |
| Red-tail fish | 12 | 2000 | 150 | 510 |
| Mouse fish | 7 | 500 | 50 | 120 |
| Ferrite jellyfish | 11 | 800 | 64 | 64 |
| Wu Zhi Qi | 11 | 2500 | 200 | 600 |
| Star dolphin | 8 | 600 | 45 | 144 |
| Goldfish (金鱼) | 8 | 300 | 30 | 54 |
| Rahn's Nightmare | 13 | 2400 | 180 | 252 |
| Luo Fu Ling | 15 | 1200 | 420 | 420 |
| Muspel's Son | 13 | 1800 | 194 | 310 |
| Space rocket fish | 10 | 1200 | 80 | 224 |
| Neolon | 15 | 1800 | 500 | 500 |
| Black fish | 13 | 2400 | 240 | 960 |

Using black fish as an example: juvenile 120 g, adult 2400 g, main window 2280 g, main cap 4×. Upon earning 1140 g of effective new weight, the main multiplier is about 2.5×; fully earning the main stage is 4×, and fully earning the tail stage reaches 5.5×. A grade-4, no-trait, 2400 g live fish has base value 240; with a complete main-stage ledger, the formula quote is 960. Farming cost is not yet deducted.

When choosing a farming route, compare separately: target fish's adult time, water use, footprint, maintenance and growth feed, live-fish price, actual main-meat yield, by-products, and breeding. Swordfish's main markup cap is 1×, its advantage lying in meat supply, offal, and feed use; high whole-fish-unit-price species like glass fish also cannot use whole-fish per-kg price as meat price.

### 5. Farming Equipment & Worms

#### 5.1 Large Circulating Farming Device

- Initial interior 24×4; width and height can each be upgraded 4 times, max 28×8.
- Let width upgrades = W, height = H, efficiency = E; W/H range 0–4, E range 0–12.
- Per-night power: `max(1, 10 + 2W + 3H − 2E)`.
- Initial 10 power; full-size with no efficiency 30; full-size with 12 efficiency 6; initial-size with 5 efficiency upgrades reaches the 1-power floor.
- New devices include an installed, empty 60 L tank. Existing tanks retain their water on load, 4 filter slots. Device power, fish generation, water, and water quality settle separately — checking one item does not guarantee stable operation.

#### 5.2 Worms, Stored Feed & Industrial Feed

| Item | Current value / rule |
|---|---|
| Box input / separate output | 18×16 (288 cells) / 8×6, native black machine panel |
| Adult / juvenile footprint | 3×2 / 2×1 |
| Saved retention per box | Adults 0–12; juveniles 0–24; each may instead be Unlimited (`-1`) |
| Juvenile / adult worm defined price | 10 / 15 |
| Juvenile / adult food calories | 100 / 500 kcal |
| Adult condition | 2 growth nights with feeding and space met |
| Lifespan age threshold | 12 days; unmet growth still increments age |
| Live worm nightly maintenance | 10 kcal each; individuals reaching death processing no longer count |
| Breeding | At night-start, two adult, surviving, fed worms form a pair, producing 2–4 juveniles |
| Juvenile breeding cost | 125 kcal extra each; product space must satisfy whole-group placement |
| Adult worm cutting | One worm cut into 3 juveniles; container must fit all products |
| Normal / industrial meat feed craft | Each consumes 1 live adult worm + 5000 kcal box reserve, produces one 5000 kcal feed |
| Industrial meat feed | Meat food, can feed and merge with same type, cannot split |

The box accepts worms and recognizable fish meat, offal, and other materials — not live fish in the input area. Stored food converts to box reserve in the night processing chain only when live worms are present; "already placed a piece of meat" is not "reserve instantly increased". Reserve cap 10¹² kcal.

After overnight growth and breeding, all dead worms plus excess living adults and juveniles are converted together into one **Worm Mash Feed** (`gf_worm_mash`), occupying 2×2 with no stacking in the separate 8×6 output. Retention limits apply only to living worms: zero selects all living worms of that stage; Unlimited (`-1`) selects none of that stage, while all dead worms remain eligible. If output cannot fit, no selected worms are consumed and no mash is produced.

Mash calories and value are the sums of the actual worms consumed, including their current calorie tags and values; baseline adults contribute 500 kcal and 15 credits each, juveniles 100 kcal and 10 credits each. For example, two baseline adults plus three baseline juveniles yield one 1300 kcal, 60-credit portion. It is ordinary non-canned meat accepted by carnivorous and omnivorous fish. Direct tank feeding consumes the whole portion; use a native dispenser’s meat reserve to manage large portions. Mash has no industrial-feed tag and does not inherit industrial feed’s partial direct feeding or splitting.

The 5000 kcal for feed comes from built-in reserve; the adult worm is a separate consumption condition — its own 500 kcal cannot substitute for the 5000. These two manual-button products still go to the original warehouse/main-inventory delivery flow, rather than the mash output grid. Generation and placement failures follow existing transactions; do not judge delivery just because the button was clicked.

### Selective breeding

Keep one adult female and one eligible male of the same species in a separate tank to choose the parents. When several males qualify, a father is chosen at random at fertilization.

Each newly caught fish or newly separated juvenile rolls its four base attributes once within its species ranges. Fixed pedigree bonuses are added after the roll and totals can exceed 100. Roe and fry groups preview the resulting ranges. The two parents contribute 2/4/8 points each for a one-, two-, or three-star factor. Each grandparent contributes 1/2/4 points. The fish’s own factor appears before the parentheses, followed by its mother’s and father’s factors in that order. Fish and roe already present before this update retain their previous attribute rules.

Rainbow fish carry the luxury tag.
