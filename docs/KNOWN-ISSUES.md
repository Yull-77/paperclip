# Known issues and blockers

Last reviewed: 2026-12-25

## KI-0001 — Expo Snack runtime cannot resolve expo-file-system

**Status:** Open / not fixed  
**First reported:** 2026-12-25  
**Affected candidate:** v0.3.0 screenshot persistence  
**Observed symptom:** The user opened the published Snack on iPhone and shared a red runtime error stating it could not resolve `expo-file-system`.

**What is known:**
- The v0.3.0 application imports the modern `Directory`, `File`, and `Paths` API from `expo-file-system`.
- `mobile/package.json` declares `expo-file-system` as an SDK 58-compatible dependency.
- Snack SDK diagnostics previously reported an empty missing-dependency list, and Snack IDs were successfully created.
- A successful Snack save/publish does not prove that its runtime bundler installed and resolved native modules.
- The actual runtime error has not been reproduced and fixed with a passing iPhone test.
- A separate v0.3.1 preview omits FileSystem/AsyncStorage, but this does not resolve the v0.3.0 issue.

**Required investigation:**
1. Confirm Expo SDK 58 dependency compatibility and the exact package API.
2. Compare Snack's resolved dependency graph with the app package manifest.
3. Inspect the runtime bundle error and package resolver logs.
4. Test a minimal isolated project using the same SDK and filesystem API.
5. Determine whether the failure is dependency registration, Snack runtime limitation, version mismatch, or API mismatch.
6. Preserve persistent screenshot saving in v0.3.0; do not treat its omission from the separate preview as a fix.
7. Verify the original persistence flow on a physical iPhone before closing this issue.

**Acceptance:** The persistent-storage candidate opens without a module-resolution error in the target iPhone runtime; select/save/force-close/reopen/restore/delete tests pass. Update this issue with evidence and close it only after those checks.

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

**Acceptance:** A versioned observation schema, labelled validation set, and measured accuracy before use as engine input.

## KI-0005 — Market-data augmentation is not designed

**Status:** Not started  
**Reason:** Screenshot metadata cannot supply exact OHLC/tick history or hidden indicator values. No authoritative market-data provider or synchronization contract has been approved.

## KI-0006 — v0.3.1 preview is session-only

**Status:** Intentional preview limitation  
**Reason:** The v0.3.1 Expo Go preview stores the selected image in application memory only and does not restore it after closing the app. The persistent implementation remains in v0.3.0.

**Acceptance:** No persistence acceptance applies to the preview. Complete and verify persistence against v0.3.0 after KI-0001 is resolved.
