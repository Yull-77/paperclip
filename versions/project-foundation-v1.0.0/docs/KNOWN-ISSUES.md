# Known issues and blockers

Last reviewed: 2026-12-25

## KI-0001 — Expo Snack runtime cannot resolve expo-file-system

**Status:** Open / not fixed  
**First reported:** 2026-12-25  
**Affected candidate:** v0.3.0 screenshot persistence  
**Observed symptom:** The user opened the published Snack on iPhone and shared a red runtime error stating that the module `expo-file-system` could not be resolved.

**What is known:**
- The v0.3.0 application imports the modern `Directory`, `File`, and `Paths` API from `expo-file-system`.
- `mobile/package.json` declares `expo-file-system` as an SDK 58-compatible dependency.
- Snack SDK publication diagnostics reported an empty missing-dependency list, and Snack IDs were successfully created.
- A successful Snack save/publish does not prove that its runtime bundler installed and resolved native modules.
- The error has not been reproduced and fixed with a passing iPhone runtime test.

**Required investigation:**
1. Confirm Expo SDK 58 dependency compatibility and the exact package API.
2. Compare Snack's resolved dependency graph with the app package manifest.
3. Inspect the runtime bundle error and package resolver logs.
4. Test a minimal isolated project using the same SDK and filesystem API.
5. Determine whether the failure is missing dependency registration, Snack runtime limitation, version mismatch, or module API mismatch.
6. Preserve persistent screenshot saving; do not remove it as a workaround.
7. Publish a new candidate Snack only after the actual runtime test succeeds.

**Acceptance:** The app opens without a module-resolution error in the target iPhone runtime; select/save/force-close/reopen/restore/delete tests pass. Update this issue with evidence and close it only after those checks.

## KI-0002 — v0.3.0 persistence not yet verified on physical iPhone

**Status:** Open  
**Reason:** Automated tests and iOS bundling passed, but actual save/restore/delete behavior after a full app restart has not been recorded as tested on a physical device.

**Acceptance:** Complete Level E tests in `docs/TEST-STRATEGY.md` and record device/build details.

## KI-0003 — Analytical engines are not connected

**Status:** Planned / not started  
**Reason:** The current app shows disconnected placeholders for Binary Indicator Lab and Интеллект700. Their source versions and formal app adapter contracts have not yet been imported/reviewed in this repository.

**Acceptance:** Separate adapter implementation, explicit source provenance, parity fixtures, and passing independent regression tests for each engine.

## KI-0004 — Screenshot visual recognition is not implemented

**Status:** Not started  
**Reason:** v0.2/v0.3 only record image metadata. Candles, levels, patterns, labels, and indicators are not recognized.

**Acceptance:** A versioned observation schema, labelled validation set, measured accuracy, and traceable observations before use as engine input.

## KI-0005 — Market-data augmentation is not designed

**Status:** Not started  
**Reason:** Screenshot metadata cannot supply exact OHLC/tick history or hidden indicator values. No authoritative market-data provider or synchronization contract has been approved.

**Acceptance:** A documented source, licensing, freshness, timestamp/timezone, gap, and data-quality contract.
