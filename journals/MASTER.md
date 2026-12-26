# Binary Intelligence — master journal

Last updated: 2026-12-26

## Current development candidate — v0.5.1 version synchronization correction

- Branch: `candidate/v0.5.1-version-sync-fix`
- Base: v0.5.0 at 690870df42ef810c357e0e00c6f367d1ddf9b01c
- App/package: 0.5.1; iOS build 17; Expo SDK 58.
- Corrects the on-screen header badge and footer to show v0.5.1.
- Adds automated regression coverage for app/package/Expo version consistency.
- Screenshot Vision behavior is carried forward unchanged from v0.5.0: pixel metrics and unconfirmed chart-region geometry proposals only.
- Full v0.5.0 CI attempts and reruns did not obtain a runner (`runner_id=0`, no steps). v0.5.1 tests/export/publication remain pending.
- Physical iPhone validation of v0.5.1 remains pending.
- `main` unchanged; no promotion.

## Preserved candidates

- v0.5.0: chart-region geometry proposals; preserved unchanged.
- v0.4.9: pure-JS JPEG pixel decoder; validation pending; preserved.
- v0.4.8: Skia pixel foundation; Snack peer dependency blocker; preserved.
- v0.4.7: screenshot persistence; primary Stage 2 physical iPhone acceptance complete.
- All prior snapshots and branches remain available for rollback.

## Journal 5100 status

- Stage 2: complete on v0.4.7 candidate (physical-device lifecycle evidence in TEST-0017).
- Stage 3.1: bounded local pixel metrics and unconfirmed visual-detail regions implemented in v0.4.8/v0.4.9; complete validation remains pending.
- Stage 3.2: geometry-based chart-region candidates implemented in v0.5.0; still unconfirmed and not a validated chart recognizer.
- Remaining Stage 3: candle bodies/wicks/direction, price/time scales, grid, labels, visible indicators, instrument/timeframe identification, image-quality interpretation and structured observations with provenance and confidence.
- Next increments must remain isolated and tested. No market values or visual classes may be invented.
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
