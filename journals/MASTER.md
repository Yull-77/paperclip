# Binary Intelligence — master journal

Last updated: 2026-12-26

## Current development candidate — v0.5.5 RGB candle-shape geometry candidates

- Branch: `candidate/v0.5.5-candle-shape-candidates`
- Base: v0.5.4 at 2e42f0929fdf38cd8ed5db3074ad6a6615333780.
- App/package: 0.5.5; iOS build 21; Expo SDK 58.
- Adds RGB-aware geometry proposals for colored, narrow vertical forms with a wider multi-row body and optional upper/lower extensions inside the first unconfirmed chart-region candidate.
- Emits full/body coordinates in original-image pixels, sampled body color, geometry measurements, and provenance. Every result is `candidate_only`, `confidence: null`, `direction: null`.
- UI displays up to six candidates and states that direction is unknown. Monochrome/hollow candles may not be detected.
- Synthetic regression cases added for colored body/wick-like forms, monochrome grid rejection, and no-chart-region behavior. A focused source-level smoke harness passed (4 colored candidates; 0 monochrome candidates; no-chart case unavailable; trade output disabled). The repository test suite itself remains pending.
- Automated tests/iOS export/Snack remain blocked before execution by GitHub runner allocation (`runner_id=0`, no steps); physical iPhone checks and labelled real-image validation remain pending. Snack publication is pending.
- No BUY/SELL, OHLC, market-object confirmation, engine integration, or trading logic changed. `main` unchanged; no promotion.

## Preserved candidates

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
