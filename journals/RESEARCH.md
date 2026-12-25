# Research journal

Append-only record of research questions, evidence, assumptions, and conclusions.

## R-0001 addendum — Resolver step did not return in first attempts

The first isolated workflow runs passed setup and Snack SDK installation but remained in the resolver/publish step without exposing a result. Added a five-minute step timeout and before/after logs around `getStateAsync()` and `saveAsync()`. This does not establish whether Snack's resolver is failing or just slow; the cause remains unresolved. Next evidence must come from the timeout-adjusted run logs and then physical iPhone runtime.

## R-0001 — Expo Snack module-resolution failure

**Date:** 2026-12-25  
**Question:** Why did the v0.3.0 Snack runtime fail to resolve `expo-file-system`?

**Evidence reviewed on 2026-12-25:**
- App source imports `Directory`, `File`, and `Paths` from `expo-file-system`.
- The mobile package manifest declares `expo-file-system ~58.0.18`.
- Official Expo SDK 58 documentation (modified 2026-12-04) recommends `~58.0.18`, lists iOS/Android/Expo Go support, and documents the same modern API import used by v0.3.0: https://docs.expo.dev/versions/v58.0.0/sdk/filesystem/
- Snack SDK documentation states that `getStateAsync()` waits for dependency-resolution operations and that resolved dependencies may expose a `handle`: https://github.com/expo/snack/blob/main/docs/snack-sdk.md
- Snack SDK state documentation separates resolved `dependencies` from `missingDependencies` and notes that SDK-preloaded packages may be omitted from the dependency list: https://github.com/expo/snack/blob/main/docs/snack-sdk-api/README.md
- Earlier Snack diagnostics listed dependencies and showed no missing-dependency entries, but the user still observed the runtime module error.

**Updated conclusion:** The current evidence does not point to an incorrect SDK 58 FileSystem package version or an unsupported modern API import. It also does not prove the Snack runtime can load the package. The actual failure may still be in Snack dependency registration/preloading, resolver bundle generation, or client runtime integration; no one hypothesis is confirmed.

**Next experiment:** Run the minimal isolated test on `candidate/diagnostic-snack-sdk58-filesystem`. The test logs Snack's SDK 58 preload classification, dependency resolver state/handle, and publishes an app that imports only File, Directory, and Paths. The workflow has not yet produced an observed run result, and the physical iPhone runtime has not been checked.

**Decision:** Do not downgrade the dependency, swap to the legacy API, or remove persistent storage without evidence. Keep KI-0001 open.

## R-0002 — Screenshot visual recognition

**Question:** Can chart candles, wicks, price/time axes, levels, overlays, and labels be reliably extracted from user screenshots?

**Status:** Not researched to completion.

**Required evidence:** Labelled screenshots, held-out validation set, per-element error rates, coordinate calibration, behavior under zoom/theme/overlay changes, and explicit uncertainty representation.

## R-0003 — Market-data augmentation

**Question:** Which exact engine inputs cannot be recovered from screenshot pixels and require sourced market data?

**Status:** Not researched to completion.

**Required evidence:** Inspect both authoritative engine sources first; map each required field to a provider/source, timestamp, timezone, freshness policy, licensing, and missing-data behavior.

## R-0004 — Engine source contracts

**Question:** What are the exact inputs, outputs, warm-up requirements, and edge cases of Binary Indicator Lab and Интеллект700?

**Status:** Not researched to completion in this repository.

**Required evidence:** Authoritative source files, approved source versions, original journals/specifications, and parity fixtures. Never infer exact semantics from product names or UI copy.
