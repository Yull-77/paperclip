# Binary Intelligence

An iPhone-first chart-analysis application built around two separate existing analytical systems:
- **Binary Indicator Lab** — existing indicator and signal logic.
- **Интеллект700** — analytical context, scenarios and dangerous-market-state analysis.

## Current candidate

- Latest development candidate: **v0.5.5**.
- Branch: `candidate/v0.5.5-high-res-line-regression`.
- Base: v0.5.4 at e8890ccd9860d1cfb1161503a98766ba5e8492f7.
- Expo SDK 58; iOS build 21.
- Screenshot selection and local persistence lifecycle were physically verified on iPhone in v0.4.7; that foundation is carried forward.
- Screenshot Vision uses a 512-side default grid (capped at 512; decoded raster capped at 1024), local pixel metrics, unconfirmed chart-region geometry proposals and unconfirmed horizontal/vertical line candidates.
- v0.5.5 adds a synthetic high-resolution regression for line-candidate retention and removes duplicate version-test invocation from the npm script.
- No candles, OHLC, confirmed grid/axes, labels, indicators, instrument/timeframe or market structure are recognized.
- Both analytical engines remain separate and disconnected. All trade outputs remain disabled.

## Verification

Local Screenshot Vision Core harness: 12/12 PASS on Node.js 22.16.0. Full mobile suite, Expo export, Snack publication and physical iPhone review remain pending. GitHub Actions probes on both ubuntu-latest and ubuntu-24.04 failed before allocating a runner.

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
