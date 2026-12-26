# Binary Intelligence — master journal

Last updated: 2026-12-26

## Current development candidate — v0.5.3 line response-band refinement

- Branch: `candidate/v0.5.3-line-response-band-fix`
- Base: v0.5.2 at 39dd567e6740e6f39fa1c016ed5031bd1faa0627.
- App/package: 0.5.3; iOS build 19; Expo SDK 58.
- Carries forward v0.5.2 pixel metrics, chart-region geometry proposals and unconfirmed horizontal/vertical contrast-line primitives.
- Refines thin-line geometry by trimming one sample from each edge of response bands with at least three samples.
- The final candidate thickness is limited to 1–3 samples; raw response-band width remains available as separate evidence.
- Synthetic test assertions were added; repository unit tests and iOS export are still unverified because GitHub runner assignment has not been available.
- Real-image labelled-set evaluation and physical iPhone review remain pending.
- Latest v0.5.3 mobile/ Snack CI runs and reruns failed before runner allocation (runner_id=0, no steps); exact cause remains unconfirmed. See TEST-0024 / KI-0013.
- `main` unchanged; no promotion.

## Preserved candidates

- v0.5.3: line response-band thickness refinement; validation pending.
- v0.5.2: horizontal/vertical visual line candidates; preserved unchanged.
- v0.5.1: version metadata synchronization; preserved.
- v0.5.0: chart-region geometry proposals; preserved unchanged.
- v0.4.9: pure-JS JPEG pixel decoder; preserved.
- v0.4.8: Skia pixel foundation; preserved.
- v0.4.7: screenshot persistence; primary Stage 2 physical iPhone acceptance complete.
- All prior snapshots and branches remain available for rollback.

## Journal 5100 status

- Stage 2: complete on v0.4.7 candidate (physical-device lifecycle evidence in TEST-0017).
- Stage 3.1: bounded local JPEG pixel metrics and unconfirmed visual-detail regions implemented.
- Stage 3.2: geometry-based chart-region proposals implemented in v0.5.0; unconfirmed.
- Stage 3.3 foundation: horizontal/vertical contrast-line candidates implemented in v0.5.2 and refined in v0.5.3; remain unconfirmed primitives.
- Remaining Stage 3: classify candle bodies/wicks/direction, price/time scales, grid, labels, visible indicators, instrument/timeframe and image quality; create structured observations with provenance and confidence/uncertainty. Each requires separate implementation and validation.
- Binary Indicator Lab and Интеллект700 remain separate and unconnected. No trade instructions are enabled.

## Main project constraints

1. Keep both analytical systems separate.
2. Preserve original engine logic and source provenance.
3. Screenshot recognition does not invent signals or hidden market data.
4. Missing and uncertain data remains explicit.
5. Every code change receives a new version and immutable snapshot.
6. Do not promote a candidate to main without the user's explicit approval.
7. Journals are chronological; corrections are dated addenda.

## Navigation

- Rules: `agents.md`
- Project plan: `journals/5100.md`
- Chronological development: `journals/DEVELOPMENT.md`
- Testing evidence: `journals/TESTING.md`
- Work queue: `docs/WORK-QUEUE.md`
- Known issues: `docs/KNOWN-ISSUES.md`
- Version history: `CHANGELOG.md`, `versions/README.md`
