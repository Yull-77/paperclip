## 2026-12-26 — v0.4.9 decoder correction

v0.4.8 Snack dependency preflight identified missing Skia peer dependencies react-native-worklets and react-native-reanimated. v0.4.9 uses jpeg-js 0.4.4 and base64-js 1.5.1 pure JS after ImageManipulator creates a <=1024px JPEG. Decoder uses useTArray true, RGBA, 1.1 MP cap and strict decoding. Original image is unchanged. Physical iPhone performance remains unverified.

## 2026-12-26 — Screenshot Vision feasibility and initial pixel pipeline

Question: add local image-content inspection in Expo Go SDK58 without repeating module-resolution failures or sending screenshots to a remote service?

Evidence:
- Expo SDK58 ImageManipulator is included in Expo Go. Its bounded decode maxWidth/maxHeight downscales while decoding, and ImageRef.saveAsync({base64:true}) provides a reduced analysis copy.
- Expo SDK58 React Native Skia is included in Expo Go and exposes image decode and RGBA readPixels.
- Expo SDK58 Snack bundled module manifest lists expo-image-manipulator@~58.0.16 and @shopify/react-native-skia@2.14.0.

v0.4.8 design:
- Preserve original screenshot storage exactly; create a separate in-memory analysis copy with maximum dimension 1024.
- Compute deterministic luminance/contrast/edge metrics.
- Extract connected regions of local pixel activity only; candidates keep source-pixel coordinates, source and null confidence.
- Never label regions as chart, candle, level, label or indicator without later recognition/validation.
- No remote AI or image upload.

Limitations:
- Pixel metrics are not a chart detector or readability model.
- Photographs and app UI can create similar local detail.
- Native iPhone decoding, candidate usefulness and memory/latency require physical verification.

# Research journal

Append-only record of research questions, evidence, assumptions, and conclusions.

## R-0001 — Expo Snack module-resolution failure

**Date:** 2026-12-25  
**Question:** Why did the v0.3.0 Snack runtime fail to resolve `expo-file-system`?

**Evidence:**
- App source imports `Directory`, `File`, and `Paths` from `expo-file-system`.
- The mobile package manifest declares `expo-file-system` for its Expo SDK.
- Snack SDK diagnostics listed the dependency and returned no missing-dependency entries.
- The user still observed a bundler/runtime error for the package.

**Conclusion:** Cause is unresolved. A dependency being listed by Snack SDK is not proof that the actual runtime bundle resolves it. Candidate hypotheses include Snack dependency graph/installation behavior, version compatibility, package resolver constraints, and API/runtime mismatch.

**Next research:** Minimal reproducible Snack using the same SDK, isolate FileSystem import/API, inspect exact bundler logs, compare a package-resolved Expo project build. Do not remove persistence as a workaround.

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
