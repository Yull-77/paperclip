# Binary Intelligence

An iPhone-first chart-analysis application built around two separate existing analytical systems:
- **Binary Indicator Lab** — existing indicator and signal logic.
- **Интеллект700** — analytical context, scenarios and dangerous-market-state analysis.

## Current candidate

- Latest development candidate: **v0.5.3**.
- Branch: `candidate/v0.5.3-line-response-band-fix`.
- Base: v0.5.2 at 39dd567e6740e6f39fa1c016ed5031bd1faa0627.
- Expo SDK 58; iOS build 19.
- Screenshot selection and local persistence lifecycle were physically verified on iPhone in v0.4.7; that persistence foundation is carried forward.
- Screenshot Vision measures local pixel properties, proposes unconfirmed chart-region geometry and extracts unconfirmed horizontal/vertical contrast fragments.
- v0.5.3 refines thickness measurement by trimming edge samples from a contrast response band; line type remains unclassified.
- No confirmed candles, OHLC, scales, grid, labels, visible indicators, instrument/timeframe or market structure are produced.
- Binary Indicator Lab and Интеллект700 remain separate and disconnected. Trade outputs are disabled.

## Verification

A numeric synthetic simulation showed that the test grid's two-sample horizontal and vertical lines produce two-sample candidates after response-band trimming. The repository's Node tests, Expo iOS export, Snack publication, physical iPhone review and labelled-image evaluation remain pending.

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
