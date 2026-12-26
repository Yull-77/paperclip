# Binary Intelligence

An iPhone-first chart-analysis application built around two separate existing analytical systems:
- **Binary Indicator Lab** — existing indicator and signal logic.
- **Интеллект700** — analytical context, scenarios and dangerous-market-state analysis.

## Current candidate

- Latest development candidate: **v0.5.4**.
- Branch: `candidate/v0.5.4-higher-resolution-vision-grid`.
- Base: v0.5.3 at a8f8f46002ab1c8e302d09d258d06f1bd796aca4.
- Expo SDK 58; iOS build 20.
- Screenshot selection and local persistence lifecycle were physically verified on iPhone in v0.4.7; that persistence foundation is carried forward.
- Screenshot Vision measures pixel properties, proposes unconfirmed chart-region geometry and unconfirmed horizontal/vertical contrast fragments.
- v0.5.4 raises the default sampling grid from 256 to 512 per side (still capped at 512); decoded screenshot raster remains capped at 1024.
- No candles, OHLC, scales, confirmed grid/axes, labels, indicators, instrument/timeframe or market structure are yet recognized.
- Both analytical engines remain separate and disconnected. Trade outputs remain disabled.

## Verification

A new regression test checks 473 × 1024 → 473 × 512 sampling. Repository test execution, Expo export, Snack publication, physical iPhone performance and labelled-image validation remain pending.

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
