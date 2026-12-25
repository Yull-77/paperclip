# Known issues and blockers

Last reviewed: 2026-12-25

## KI-0001 — Expo Snack runtime cannot resolve expo-file-system

**Status:** Open / not fixed  
**First reported:** 2026-12-25  
**Affected candidate:** v0.3.0 screenshot persistence  
**Observed symptom:** The user opened the published Snack on iPhone and shared a red runtime error stating that the module `expo-file-system` could not be resolved.

**What is known:**
- The v0.3.0 application imports the modern `Directory`, `File`, and `Paths` API from `expo-file-system`.
- `mobile/package.json` declares `expo-file-system ~58.0.18`.
- Official Expo SDK 58 documentation recommends `~58.0.18`, lists Expo Go support, and documents the exact modern API import used by the app: https://docs.expo.dev/versions/v58.0.0/sdk/filesystem/
- Snack SDK documentation confirms that `getStateAsync()` waits for dependency resolution and that the resulting dependency object can expose a resolved `handle`: https://github.com/expo/snack/blob/main/docs/snack-sdk.md
- Snack SDK's `missingDependencies` report is a separate check for missing peer dependencies; its absence alone does not prove that a module is importable in the app runtime.
- The isolated minimal SDK 58 smoke-test workflow is prepared on `candidate/diagnostic-snack-sdk58-filesystem`, but no workflow run or device result has yet been recorded.
- The issue has not been reproduced and fixed with a passing iPhone runtime test.

- A first attempt at the minimal diagnostic passed environment setup but stayed in the dependency resolver/publication step; a five-minute workflow timeout and stage logs have now been added. This is not a fix and the issue remains open.

**Required investigation:**
1. Run the isolated minimal Snack test and inspect its SDK preload and dependency-resolver output.
2. Open the generated minimal Snack in Expo Go on the physical iPhone; record whether File, Directory, and Paths load.
3. If the minimal test passes, isolate the additional dependencies/files in the full v0.3.0 Snack and inspect resolver logs.
4. If the minimal test fails, investigate Snack runtime/SDK 58 package registration rather than changing app persistence code.
5. Preserve persistent screenshot saving; do not remove it as a workaround.
6. Publish a new full-app candidate Snack only after the actual runtime test succeeds.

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
