# Binary Intelligence — master journal

Last updated: 2026-12-26

## Current development candidate — v0.5.5 high-resolution line regression

- Branch: `candidate/v0.5.5-high-res-line-regression`
- Base: v0.5.4 at e8890ccd9860d1cfb1161503a98766ba5e8492f7.
- App/package: 0.5.5; iOS build 21; Expo SDK 58.
- Carries forward the 512-side default analysis grid, 512 cap, and 1024-pixel decoded-raster cap.
- Adds a synthetic 473 × 512 portrait test confirming chart-region candidate and horizontal/vertical line-candidate coverage at high resolution.
- Fixes duplicate version-consistency test invocation in `npm test`.
- Local Screenshot Vision Core test harness: 12/12 PASS on Node.js 22.16.0; the carried-forward core file's Git blob SHA was verified against GitHub. This is not a full mobile-suite or Expo export result.
- GitHub Actions cannot allocate hosted runners in this repository at present; minimal diagnostic jobs for ubuntu-latest and ubuntu-24.04 both failed before any steps.
- v0.5.5 GitHub mobile/ Snack runs 51913321059 and 51913321121 again failed before runner allocation (runner_id=0, zero steps); see TEST-0028 / KI-0013.
- Physical iPhone/Expo Go validation and real labelled screenshot evaluation remain pending.
- `main` unchanged; no promotion.

## Preserved candidates

- v0.5.5: high-resolution line regression and test-script cleanup; local vision tests 12/12, full CI/device validation pending.
- v0.5.4: 512-side sampling grid; local vision tests 11/11, preserved.
- v0.5.3: line response-band thickness refinement; preserved.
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
- Stage 3.3 support: v0.5.4/v0.5.5 use a 512-side default sampling grid and test high-resolution line-candidate retention.
- Remaining Stage 3: actual candle-body/wick/direction recognition, price/time scales, grid, labels, visible indicators, instrument/timeframe, image-quality interpretation and structured observations with provenance/confidence. These require separate implementation and validation.
- Binary Indicator Lab and Интеллект700 remain separate and unconnected. No trade instructions enabled.

## Main project constraints

1. Keep both analytical systems separate.
2. Preserve original engine logic and source provenance.
3. Screenshot recognition does not invent signals or hidden market data.
4. Missing and uncertain data remains explicit.
5. Every code change receives a new version and immutable snapshot.
6. Do not promote a candidate to `main` without explicit approval.
7. Journals are chronological; corrections are dated addenda.

## Navigation

- Rules: `agents.md`
- Plan: `journals/5100.md`
- Development: `journals/DEVELOPMENT.md`
- Testing: `journals/TESTING.md`
- Work queue: `docs/WORK-QUEUE.md`
- Known issues: `docs/KNOWN-ISSUES.md`
- Version history: `CHANGELOG.md`, `versions/README.md`
