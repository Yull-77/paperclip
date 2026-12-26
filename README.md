# Binary Intelligence

An iPhone-first chart-analysis application built around two separate existing analytical systems:

- **Binary Indicator Lab** — the existing indicator/signal logic.
- **Интеллект700** — analytical context, scenarios, and dangerous-market-state analysis.

The app is being developed incrementally. The two engines must remain independent and their original logic must be preserved. No trade signal is considered valid until required data and both engine integrations have been independently verified.

## Current status

- Latest application candidate: **v0.4.9** — Stage 3.1 Screenshot Vision pixel foundation (based on v0.4.7 persistence).
- Candidate branch: candidate/v0.4.9-purejs-jpeg-pixel-decoder.
- Baseline: candidate/v0.4.6-snack-preloaded-dependency-manifest at 2d946ee117b25a8fb3e7da5c900dd5f98e13cbea.
- v0.4.5 and v0.4.6 are preserved; the user reproduced Unable to resolve module expo-file-system.js on iPhone in both.
- v0.4.7 removes the application's FileSystem import and package dependency, stores JPEG Base64 locally with AsyncStorage, and keeps screenshot save/restore/replace/clear behavior.
- Automated mobile validation: PASS — 29 tests, 0 failures; iOS export 606 modules.
- Expo Snack: https://snack.expo.dev/ZREfpHM3vs9GOETd7ieqQ (dependency validation/publication passed).
- Physical iPhone runtime and persistence: pending.
- main remains unchanged; user approval is required for promotion.
- Full chart/candle/scale/label/indicator recognition, both engine integrations, combined decisions, and BUY / SELL / WAIT outputs are not implemented.

## Start here

1. Read [agents.md](agents.md) before changing anything.
2. Read [journals/MASTER.md](journals/MASTER.md) for the current project state.
3. Read [docs/PROJECT-CHARTER.md](docs/PROJECT-CHARTER.md) for the product scope.
4. Use [docs/DEVELOPMENT-ROADMAP.md](docs/DEVELOPMENT-ROADMAP.md) and [docs/WORK-QUEUE.md](docs/WORK-QUEUE.md) to choose the next task.
5. Check [docs/KNOWN-ISSUES.md](docs/KNOWN-ISSUES.md) and [journals/TESTING.md](journals/TESTING.md) before declaring a feature verified.

## Key documentation

| File | Purpose |
|---|---|
| `agents.md` | Mandatory project and agent rules |
| `journals/MASTER.md` | Current status and navigation |
| `journals/DEVELOPMENT.md` | Chronological development history |
| `journals/DECISIONS.md` | Durable project decisions |
| `journals/RESEARCH.md` | Research questions and findings |
| `journals/TESTING.md` | Test evidence and device verification |
| `docs/ARCHITECTURE.md` | Current architecture notes |
| `docs/INTERFACE-CONTRACTS.md` | Provisional independent engine contracts |
| `docs/DEVELOPMENT-ROADMAP.md` | Staged implementation plan |
| `docs/WORK-QUEUE.md` | Prioritized next work |
| `docs/KNOWN-ISSUES.md` | Open issues and acceptance criteria |
| `docs/TEST-STRATEGY.md` | Verification approach |
| `docs/PRIVACY-AND-DATA.md` | Data handling and security |
| `docs/RELEASE-AND-VERSIONING.md` | Version snapshots, branches, approvals |
| `CHANGELOG.md` | Version history |

## Mobile app

The Expo / React Native app is under `mobile/`. See [mobile/README.md](mobile/README.md) for setup, scope, and the iPhone installation route.

## Version and release policy

Every application code change receives a new version and a separate immutable snapshot under `versions/`. Old snapshots are never overwritten or deleted. Candidate branches remain separate from `main`; promotion requires explicit user approval.

## Important limitations

The app currently imports and displays a screenshot; it does not yet recognize candles or levels and does not run either analytical engine. It must not fabricate market data or trading signals.


## Current development candidate: v0.5.0

The next Screenshot Vision increment proposes unconfirmed chart-region geometry candidates using local pixel details. These are not confirmed chart recognition and are not market data. No candle/OHLC recognition or trade signals are enabled. See `versions/v0.5.0/VERIFICATION.md`.
