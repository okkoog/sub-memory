using System;
using System.Collections.Generic;
using UnityEngine;

namespace AllGirlsKoreanBountiesCompat
{
    // Companion to the existing v1.0.8 readiness/ingot repair. Do not replace
    // guidebook/dialogue/liquid features. Access vanilla lists only after readiness.
    internal static class AllLabelCompatibility
    {
        private sealed class Owned
        {
            internal string Original;
            internal string Applied;
        }

        private static readonly Dictionary<ItemCondition, Owned> owned =
            new Dictionary<ItemCondition, Owned>();

        internal static IEnumerable<string> TranslationKeys
        {
            get
            {
                return new string[]
                {
                    "mech_condition_basewater",
                    "mech_condition_counterfeit",
                    "mech_condition_cut_product",
                    "mech_condition_dented",
                    "mech_condition_equip_excellent",
                    "mech_condition_equip_fair",
                    "mech_condition_equip_good",
                    "mech_condition_equip_new",
                    "mech_condition_equip_poor",
                    "mech_condition_expired",
                    "mech_condition_factory_sealed",
                    "mech_condition_fair_purity",
                    "mech_condition_free",
                    "mech_condition_fresh",
                    "mech_condition_functional",
                    "mech_condition_genuine",
                    "mech_condition_ghostwater",
                    "mech_condition_gutterflow",
                    "mech_condition_hidden",
                    "mech_condition_high_purity",
                    "mech_condition_high_quality_water",
                    "mech_condition_junk_grade",
                    "mech_condition_lab_pure",
                    "mech_condition_low_purity",
                    "mech_condition_near_pharma",
                    "mech_condition_non_expired",
                    "mech_condition_normal",
                    "mech_condition_open_box",
                    "mech_condition_perfect_purity",
                    "mech_condition_pharma_grade",
                    "mech_condition_pure_water",
                    "mech_condition_replica",
                    "mech_condition_rusted",
                    "mech_condition_rustwater",
                    "mech_condition_spoiled",
                    "mech_condition_stale",
                    "mech_condition_starch_grade",
                    "mech_condition_street_standard",
                    "mech_condition_stuck",
                    "mech_condition_unusable",
                    "mech_condition_very_fresh",
                    "mech_condition_very_high_purity",
                    "mech_condition_very_low_purity",
                    "mech_condition_wine_bucket_brew",
                    "mech_condition_wine_homebrew",
                    "mech_condition_wine_master_vintage",
                    "mech_condition_wine_production",
                    "mech_condition_wine_reserve",
                    "mech_condition_wine_undrinkable",
                };
            }
        }

        internal static void RepairReady(Dictionary<string, string> values)
        {
            if (values == null) return;
            int changed = 0;
            changed += Repair(ItemConditionList.conditionOpenBox, values, new[] { "mech_condition_open_box", "mech_condition_factory_sealed" });
            changed += Repair(ItemConditionList.conditionRusted, values, new[] { "mech_condition_hidden", "mech_condition_rusted" });
            changed += Repair(ItemConditionList.conditionDented, values, new[] { "mech_condition_dented", "mech_condition_hidden" });
            changed += Repair(ItemConditionList.conditionExpired, values, new[] { "mech_condition_expired", "mech_condition_non_expired" });
            changed += Repair(ItemConditionList.conditionIngotPurity, values, new[] { "mech_condition_perfect_purity", "mech_condition_very_high_purity", "mech_condition_high_purity", "mech_condition_fair_purity", "mech_condition_low_purity", "mech_condition_very_low_purity" });
            changed += Repair(ItemConditionList.conditionWaterPurity, values, new[] { "mech_condition_pure_water", "mech_condition_high_quality_water", "mech_condition_basewater", "mech_condition_ghostwater", "mech_condition_rustwater", "mech_condition_gutterflow" });
            changed += Repair(ItemConditionList.conditionFoodFreshness, values, new[] { "mech_condition_very_fresh", "mech_condition_fresh", "mech_condition_stale", "mech_condition_spoiled" });
            changed += Repair(ItemConditionList.conditionGenuineCigarette, values, new[] { "mech_condition_counterfeit", "mech_condition_genuine" });
            changed += Repair(ItemConditionList.conditionGenuineStamp, values, new[] { "mech_condition_counterfeit", "mech_condition_genuine" });
            changed += Repair(ItemConditionList.conditionGenuineInjector, values, new[] { "mech_condition_counterfeit", "mech_condition_expired", "mech_condition_unusable", "mech_condition_genuine" });
            changed += Repair(ItemConditionList.conditionModuleStuck, values, new[] { "mech_condition_normal", "mech_condition_stuck" });
            changed += Repair(ItemConditionList.conditionFree, values, new[] { "mech_condition_free", "mech_condition_normal" });
            changed += Repair(ItemConditionList.conditionEquipmentCondition, values, new[] { "mech_condition_equip_new", "mech_condition_equip_excellent", "mech_condition_equip_good", "mech_condition_equip_fair", "mech_condition_equip_poor" });
            changed += Repair(ItemConditionList.conditionReplica, values, new[] { "mech_condition_replica", "mech_condition_functional" });
            changed += Repair(ItemConditionList.conditionChemicalPurity, values, new[] { "mech_condition_lab_pure", "mech_condition_pharma_grade", "mech_condition_near_pharma", "mech_condition_street_standard", "mech_condition_cut_product", "mech_condition_junk_grade", "mech_condition_starch_grade" });
            changed += Repair(ItemConditionList.conditionWineQuality, values, new[] { "mech_condition_wine_master_vintage", "mech_condition_wine_reserve", "mech_condition_wine_production", "mech_condition_wine_homebrew", "mech_condition_wine_bucket_brew", "mech_condition_wine_undrinkable" });
            if (changed > 0)
                Debug.Log("[AllGirlsCompat] Repaired shared vanilla condition labels: " + changed);
        }

        private static int Repair(IEnumerable<ItemCondition> conditions,
            Dictionary<string, string> values, string[] allowedKeys)
        {
            if (conditions == null) return 0;
            int changed = 0;
            foreach (ItemCondition condition in conditions)
            {
                if (condition == null) continue;
                owned.TryGetValue(condition, out Owned state);
                if (state != null && !String.Equals(condition.display, state.Applied, StringComparison.Ordinal))
                {
                    owned.Remove(condition);
                    state = null;
                }
                string source = state == null ? condition.display : state.Original;
                foreach (string key in allowedKeys)
                {
                    // Exact failure string only. No guessing from identifiers,
                    // rewriting normal translations, or modifying actual condition values.
                    if (!String.Equals(source, "Translation Error '" + key + "' in Mechanic",
                        StringComparison.Ordinal)) continue;
                    if (!values.TryGetValue(key, out string translated) ||
                        String.IsNullOrWhiteSpace(translated) ||
                        translated == key ||
                        translated.StartsWith("Translation Error", StringComparison.Ordinal) ||
                        translated.StartsWith("No translation found", StringComparison.OrdinalIgnoreCase))
                        break;
                    if (state == null)
                    {
                        state = new Owned { Original = condition.display };
                        owned.Add(condition, state);
                    }
                    state.Applied = translated;
                    if (condition.display != translated)
                    {
                        condition.display = translated;
                        changed++;
                    }
                    break;
                }
            }
            return changed;
        }

        internal static void Disable()
        {
            foreach (var entry in owned)
            {
                if (entry.Key != null && entry.Key.display == entry.Value.Applied)
                    entry.Key.display = entry.Value.Original;
            }
            owned.Clear();
        }
    }
}
