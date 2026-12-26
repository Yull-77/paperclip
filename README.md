# Binary Intelligence

An iPhone-first chart-analysis application built around two independent existing analytical systems:
- **Binary Indicator Lab** — existing indicator and signal logic.
- **Интеллект700** — analytical context, scenarios and dangerous-market-state analysis.

## Current candidate

- Latest development candidate: **v0.5.1**.
- Branch: `candidate/v0.5.1-version-sync-fix`.
- Base: v0.5.0 at 690870df42ef810c357e0e00c6f367d1ddf9b01c.
- Expo SDK 58; iOS build 17.
- Screenshot selection, local persistence and restore/replace/clear lifecycle were verified on a physical iPhone in v0.4.7; that persistence implementation is carried forward.
- Screenshot Vision currently measures local pixel properties and proposes unconfirmed chart-region geometry only.
- Candle, OHLC, scales, grid, labels, visible indicators, instrument/timeframe and market-structure recognition are not yet implemented.
- Binary Indicator Lab and Интеллект700 remain separate and disconnected. Trade outputs remain disabled.
- v0.5.1 corrects stale visible version labels and adds version-synchronization regression coverage.

## Project rules

Read `agents.md` before code changes. The detailed implementation plan is `journals/5100.md`. Every code change receives a new version and immutable snapshot under `versions/`; old versions are never overwritten or deleted. Candidate work is not promoted to `main` without explicit user approval.

## Verification

The v0.5.0 GitHub Actions jobs and their reruns failed before runner assignment (`runner_id=0`, no steps). This does not establish a source-code test failure. v0.5.1 automated tests and iOS export must be recorded separately when a runner executes them. Physical iPhone verification is also separate from CI.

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
