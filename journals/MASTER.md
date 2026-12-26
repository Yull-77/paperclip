# Binary Intelligence — master journal

Last updated: 2026-12-26

## Current development candidate — v0.5.2 visual line primitive candidates

- Branch: `candidate/v0.5.2-line-primitive-candidates`
- Base: v0.5.1 at a9c587daa3ee3a1fb0ba5ec95045db43721abf33
- App/package: 0.5.2; iOS build 18; Expo SDK 58.
- v0.5.2 carries forward local JPEG pixel metrics and unconfirmed chart-region geometry proposals.
- Adds candidate-only horizontal and vertical contrast-line fragments inside the top-ranked chart-region geometry proposal.
- Each line has source and normalized coordinates, source pixel bounds, support ratio, mean contrast and explicit unconfirmed status.
- No fragment is called a grid line, axis, candle wick/body or market object.
- Synthetic line tests and no-region negative test are implemented; automated execution and physical iPhone/labelled-set checks remain pending.
- `main` unchanged; no promotion.

## Preserved candidates

- v0.5.2: visual line primitives; validation pending.
- v0.5.1: version metadata synchronization; preserved, validation blocked by GitHub runner allocation.
- v0.5.0: chart-region geometry proposals; preserved unchanged.
- v0.4.9: pure-JS JPEG pixel decoder; validation pending; preserved.
- v0.4.8: Skia pixel foundation; Snack peer dependency blocker; preserved.
- v0.4.7: screenshot persistence; primary Stage 2 physical iPhone acceptance complete.
- All prior snapshots and branches remain available for rollback.

## Journal 5100 status

- Stage 2: complete on v0.4.7 candidate (physical-device lifecycle evidence in TEST-0017).
- Stage 3.1: bounded local pixel metrics and unconfirmed visual-detail regions implemented in v0.4.8/v0.4.9; full validation pending.
- Stage 3.2: geometry-based chart-region proposals implemented in v0.5.0; unconfirmed and not a validated chart recognizer.
- Stage 3.3 foundation: horizontal/vertical local contrast-line primitives implemented in v0.5.2; they are not classified market objects and have not passed labelled-set evaluation.
- Remaining Stage 3: identify candle bodies/wicks/direction, price/time scales, grid, labels, visible indicators, instrument/timeframe, image quality and structured observations with provenance and confidence/uncertainty. These need separate increments and validation.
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
