# Binary Intelligence — master journal

Last updated: 2026-12-26

## Current development candidate — v0.5.4 higher-resolution Screenshot Vision grid

- Branch: `candidate/v0.5.4-higher-resolution-vision-grid`
- Base: v0.5.3 at a8f8f46002ab1c8e302d09d258d06f1bd796aca4.
- App/package: 0.5.4; iOS build 20; Expo SDK 58.
- Raises default analysis grid from a maximum side of 256 to 512 while retaining the 1024-pixel decoded-raster cap and 512-grid cap.
- New synthetic regression test expects 473 × 512 samples for a 473 × 1024 portrait analysis raster.
- App displays actual sampling-grid dimensions.
- Existing chart-region and visual-line candidates remain unconfirmed with null confidence; no candle or market-object classification.
- Automated tests/iOS export/Snack and physical-device performance validation remain pending because prior runner allocation attempts failed before any steps.
- `main` unchanged; no promotion.

## Preserved candidates

- v0.5.4: higher-resolution analysis grid; validation pending.
- v0.5.3: line response-band thickness refinement; validation pending.
- v0.5.2: horizontal/vertical visual line candidates; preserved.
- v0.5.1: version metadata synchronization; preserved.
- v0.5.0: chart-region geometry proposals; preserved.
- v0.4.9: pure-JS JPEG pixel decoder; preserved.
- v0.4.8: Skia pixel foundation; preserved.
- v0.4.7: screenshot persistence; primary Stage 2 physical iPhone acceptance complete.
- All earlier snapshots remain available.

## Journal 5100 status

- Stage 2: complete on v0.4.7 candidate (physical-device lifecycle evidence in TEST-0017).
- Stage 3.1: bounded local JPEG pixel metrics and unconfirmed visual-detail regions implemented.
- Stage 3.2: geometry-based chart-region proposals implemented; unconfirmed.
- Stage 3.3 foundation: horizontal/vertical contrast-line primitives implemented in v0.5.2 and refined in v0.5.3; remain unconfirmed.
- Stage 3.3 support: v0.5.4 raises sampling detail to preserve more thin image features for later recognition.
- Remaining Stage 3: actual candle-body/wick/direction recognition, price/time scales, grid, labels, visible indicators, instrument/timeframe, image-quality interpretation and structured observations with provenance/confidence. Each needs separate validation.
- Binary Indicator Lab and Интеллект700 remain separate and unconnected. No trade instructions enabled.

## Main project constraints

1. Keep both analytical systems separate.
2. Preserve original engine logic and source provenance.
3. Screenshot recognition does not invent signals or hidden market data.
4. Missing and uncertain data remains explicit.
5. Every code change receives a new version and immutable snapshot.
6. Do not promote a candidate to main without explicit approval.
7. Journals are chronological; corrections are dated addenda.

## Navigation

- Rules: `agents.md`
- Plan: `journals/5100.md`
- Development: `journals/DEVELOPMENT.md`
- Testing: `journals/TESTING.md`
- Work queue: `docs/WORK-QUEUE.md`
- Known issues: `docs/KNOWN-ISSUES.md`
- Version history: `CHANGELOG.md`, `versions/README.md`
