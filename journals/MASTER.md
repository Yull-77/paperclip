# Binary Intelligence — master journal

Last updated: 2026-12-26

## Current development candidate — v0.5.6 candle line-interference correction

- Branch: `candidate/v0.5.6-candle-line-interference-fix`
- Base: v0.5.5 at 29b5b9e774845e855eee4c0b8cfa49f46ec39f5f.
- App/package: 0.5.6; iOS build 22; Expo SDK 58.
- Corrects candle-candidate false negatives caused by long horizontal colored lines and thin diagonal overlays. Long horizontal strokes are removed from the column-support mask; candidate columns require 3 vertically continuous chromatic samples.
- Source color samples remain intact. Candidate body/full-shape geometry, source coordinates, null confidence/direction and candidate-only semantics are preserved.
- Regression fixtures cover horizontal overlays of 1/3/4 samples, diagonal overlays, and a horizontal colored line without candle bodies.
- Focused source-level smoke: baseline=4, horizontal overlay thickness 1/3/4=4 each, diagonal overlay=4, horizontal-line-only=0. The exact Screenshot Vision core test file passed in an isolated JavaScript compatibility harness (16/16); this is not native Node/full npm test. GitHub workflow run 51920850632 remains blocked before steps by runner_id=0; full npm test, Expo export, Snack and physical-device verification remain pending.
- Also removes a duplicate version-consistency test entry from the npm test script.
- No BUY/SELL, OHLC, confirmed candle direction, engine integration or trading logic changed. `main` unchanged; no promotion.

## Preserved candidates

- v0.5.6: candle line-interference correction; validation pending.
- v0.5.5: RGB candle-shape geometry candidates; validation pending.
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
- Stage 3.4 first increment: v0.5.5 proposes colored candle-like body/wick geometry with source coordinates; candidates remain unconfirmed and direction is unknown.
- Stage 3.4 robustness correction: v0.5.6 suppresses long horizontal strokes from column support and requires vertical chromatic continuity to reduce interference from horizontal/diagonal chart overlays. Synthetic smoke passed for listed fixtures; repository/device/labelled-set validation pending.
- Remaining Stage 3: validate candidate precision/recall against labelled real screenshots; extend to monochrome/hollow candle styles only with evidence; then determine candle direction, price/time scales, grid, labels, visible indicators, instrument/timeframe, image-quality interpretation and complete structured observations with provenance/confidence.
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
