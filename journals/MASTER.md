# Binary Intelligence — master journal

Last updated: 2026-12-26

## Current development candidate — v0.5.0 chart-region geometry proposals

- Branch: candidate/v0.5.0-chart-region-candidates
- Base: v0.4.9 at c631b4d27fe33fa66d76cc3f7fafb681b2473d6b
- App/package 0.5.0; iOS build 16; Expo SDK58.
- Adds unconfirmed chart-region geometry proposals to Screenshot Vision.
- Candidates use connected pixel-detail regions, broad size/aspect/coverage gates, and source-image coordinate mapping.
- Geometric ranking is not confidence; every candidate is marked unconfirmed/candidate_only.
- Chart recognition, candle/OHLC, axes, labels, visible indicators, instrument/timeframe and trade signals remain unavailable.
- v0.4.9 GitHub Actions attempts failed before runner assignment (runner_id=0; no steps/logs); code test/build status was not established.
- v0.5.0 automated tests, iOS export, labelled-sample evaluation and physical iPhone decode remain pending.
- main unchanged; no promotion.

## Preserved candidates

- v0.4.9: pure-JS JPEG pixel decoder; validation pending; preserved.
- v0.4.8: Skia pixel foundation; Snack peer dependency blocker; preserved.
- v0.4.7: screenshot persistence; primary Stage 2 physical iPhone acceptance complete.
- Prior versions and branches are retained; see CHANGELOG.md and versions/.

## Journal 5100 status

- Stage 2: complete on v0.4.7 candidate (device lifecycle evidence in TEST-0017).
- Stage 3.1: bounded local pixel metrics and unconfirmed visual-detail regions implemented in v0.4.8/v0.4.9; automated/device validation pending.
- Stage 3.2: geometry-based chart-region candidates implemented in v0.5.0; still unconfirmed and not a validated chart recognizer.
- Remaining Stage 3: candle bodies/wicks/direction, price/time scales, grid/labels/visible indicators, instrument/timeframe identification, image quality, and structured observations with provenance and confidence.
- Binary Indicator Lab and Интеллект700 remain separate and unconnected. No trade instructions are enabled.

## Main project constraints

1. Keep both analytical systems separate.
2. Preserve original engine logic and source provenance.
3. Screenshot recognition does not invent signals or hidden market data.
4. Missing and uncertain data remains explicit.
5. Every code change receives a new version and immutable snapshot.
6. Do not promote a candidate to main without explicit user approval.
7. Journals are chronological; corrections are dated addenda.

## Navigation

- Rules: agents.md
- Project plan: journals/5100.md (branch project/journal-5100-visual-bil-plan)
- Roadmap: docs/DEVELOPMENT-ROADMAP.md
- Architecture: docs/ARCHITECTURE.md
- Contracts: docs/INTERFACE-CONTRACTS.md
- Testing: journals/TESTING.md
