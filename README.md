# Binary Intelligence

An iPhone-first chart-analysis application built around two separate existing analytical systems:
- **Binary Indicator Lab** — existing indicator and signal logic.
- **Интеллект700** — analytical context, scenarios and dangerous-market-state analysis.

## Current candidate

- Latest development candidate: **v0.5.2**.
- Branch: `candidate/v0.5.2-line-primitive-candidates`.
- Base: v0.5.1 at a9c587daa3ee3a1fb0ba5ec95045db43721abf33.
- Expo SDK 58; iOS build 18.
- Screenshot selection and local persistence lifecycle were physically verified on iPhone in v0.4.7; that persistence foundation is carried forward.
- Screenshot Vision measures local pixel properties, proposes unconfirmed chart-region geometry and now extracts unconfirmed long horizontal/vertical contrast fragments.
- These fragments are not classified as chart gridlines, axes, candle wicks or bodies.
- Candle/OHLC/scale/grid/label/indicator/instrument/timeframe recognition remains incomplete.
- Binary Indicator Lab and Интеллект700 remain separate and disconnected. All trade outputs remain disabled.

## Verification

v0.5.2 adds synthetic horizontal/vertical line tests and a no-chart-region negative test. Automated execution, Expo iOS export, Snack publication, physical-device review and labelled-image evaluation remain pending. Earlier GitHub Actions attempts for v0.5.0/v0.5.1 did not acquire runners and did not execute tests.

## Project rules

Read `agents.md` before code changes. The detailed implementation plan is `journals/5100.md`. Every code change receives a new version and immutable snapshot under `versions/`; old versions are never overwritten or deleted. Candidate work is not promoted to `main` without explicit user approval.

## Key documentation

- `agents.md` — mandatory project rules.
- `journals/5100.md` — full staged implementation plan.
- `journals/MASTER.md` — current state.
- `journals/DEVELOPMENT.md` — chronological development.
- `journals/TESTING.md` — automated and device evidence.
- `docs/WORK-QUEUE.md` — prioritized work.
- `docs/KNOWN-ISSUES.md` — blockers.
- `CHANGELOG.md` — version history.
- `mobile/README.md` — mobile implementation scope.
