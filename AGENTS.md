# Repository agent instructions

## Probably Stolen / Probably Translated

These instructions apply to work under `probably-stolen/` and to requests about its Korean translation pack, including work started from chat, Codex or Work.

**Before beginning any translation-related task, read these files in order (mandatory):**
1. [Translation context inventory](probably-stolen/translation-context/README.md)
2. [Common translation rules](probably-stolen/translation-context/COMMON_RULES.md)
3. [Shared terminology glossary](probably-stolen/translation-context/GLOSSARY.md)
4. [Localization audit rules](probably-stolen/LOCALIZATION_AUDIT_RULES.md), subject to the current completion gate and latest explicit user instructions.
5. The relevant mod-specific context linked from the inventory. If none exists, review the source and existing translation first and create a context file when working on that mod.

**Before release or website work, read [the current project workflow](probably-stolen/PROJECT_WORKFLOW_KO.md) and [the Steam update-log template](probably-stolen/STEAM_UPDATE_LOG_TEMPLATE.md).** In particular: no numbering before mod titles by default; mirror final Steam wording into per-mod site history; use an original cover image when a mod has no screenshots.

**Current shared terminology (2026-11-30):** use the user-selected Korean Translation workshop 3828896687 v1.0.11 (`probably-stolen/mods/3828896687/Data/ko.tsv`, `ko_hardcoded.tsv`) and the current glossary migration table. Historical mod context terminology does not override it. Preserve distinct mod-specific objects and general descriptions.

Do not rely solely on conversation memory, earlier assistant output, or existing translated values. Always check the current repository sources. For a chat agent accessing GitHub via a connector rather than a checked-out repository, explicitly fetch this AGENTS.md and the linked documents before translation.

The user requires direct reading of each source string and context-sensitive translation. No bulk automatic translation. Automated file comparison, key extraction and format validation are allowed. Preserve identifiers, placeholders, formatting and numeric meaning. Distinguish verified information from assumptions and do not claim in-game testing unless performed.

**Translation quality gate (2026-11-29):** Meaning/context validation and technical integrity validation are separate mandatory checks. Existing Korean text, a prior completion report, and successful CSV/placeholder checks are not evidence of semantic accuracy. Follow the Common Rules' meaning/context workflow for new, updated and existing translations: establish the feature and context first; compare every in-scope string with the current source; cross-check related UI, items, manuals, dialogue and shared terminology; preserve conditions, quantities, exceptions and natural Korean; resolve discovered in-scope errors and re-read the final saved result before completing the task. On updates, check affected existing strings and remove obsolete source-version information. Do not substitute a future review for current quality checks.

Use `probably-stolen/mods/` as source mirror and `probably-stolen/번역 모드/Localization/` as translation destination unless the user specifies otherwise. Stack Storage uses `ko.csv` in the translation mod. JSON guidebooks for All Girls and More Girls belong to the separate compatibility mod, not the ordinary translation pack. Respect support exclusions in the inventory.

**Mandatory completion gate:** Follow the Common Rules' final acceptance checklist before marking any mod complete or delivering its CSV. Shared glossary terms are binding for the same referent; existing translations and historical mod-specific aliases cannot override them. Resolve all detected translation-standard violations in the same work cycle. Record the final source/target identifiers, reviewed ranges, actual evidence, and justified non-matches; do not label unfinished work complete. The minimum deliverable unit is one fully reviewed mod; internal batches are not final deliverables. A future QA pass is not a substitute for completing the current one.

**Batch release gate (2026-12-14):** Complete and validate every mod in the agreed update scope before applying the final CSVs or delivering the Steam update log or final completion report. Apply the changed CSVs directly to both [designated Localization folders](probably-stolen/STEAM_WORKSHOP_RELEASE_PATHS.md) and verify both against the final files; do not edit the Steam subscriber copy. Follow the [translation release workflow](probably-stolen/TRANSLATION_ROTATION_KO.md) and provide one consolidated update log. A ZIP is not part of the default workflow. An explicit request for a smaller batch is the only exception to the batch scope; the one-completed-mod minimum does not override it.

At the end of a translation task, record newly established terminology, character voice, context and technical exceptions in the corresponding context file. Do not change translation data or create deployment artifacts outside the requested scope. Explicit user instructions for the current task take precedence.

These instructions are scoped to Probably Stolen; they do not impose translation rules on unrelated projects in this repository.
