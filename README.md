# Binary Intelligence

iPhone-first screenshot application with independent visual perception and separate analytical systems.

## Current development candidate

- v0.6.1 — Super Vision Scanner candle-geometry recognition.
- Branch: candidate/v0.6.1-candlestick-geometry-recognition.
- Base: v0.6.0 at 99fa960f080d5b0d278e6d007c380c46876c4da8.
- Scans the full screenshot and constructs multi-scale visual maps.
- Adds full-frame geometric candidates for filled and hollow candlestick bodies, plus possible upper/lower wick extensions.
- Candidate bodies include source-image coordinates, body appearance, sampled color, geometric support and provenance.
- All candle findings remain unconfirmed candidates; no confidence probability or market direction is invented.
- OCR, price/time scale reading, indicator identity, instrument and timeframe recognition remain pending.
- The scanner does not produce market analysis or trade signals.

## Separate systems

Binary Indicator Lab and Интеллект700 remain independent analytical engines. Neither is connected to Super Vision Scanner in this version. The scanner output is a visual evidence map only.

## Verification status

Nine source-level synthetic tests passed in an isolated JavaScript V8 harness. One synthetic 512 × 512 full scan completed in 487 ms in that harness; this is not an iPhone performance benchmark. Repository Node test suite, Expo export, Snack publication, physical iPhone runtime and labelled real-chart validation remain pending. This candidate is not promoted to main.

## Project rules

Read agents.md before code changes. The detailed implementation plan is journals/5100.md. Every code change receives a new version and immutable snapshot under versions/; old versions are never overwritten or deleted. Candidate work is not promoted to main without explicit user approval.

## Key documentation

- agents.md — mandatory project rules.
- journals/5100.md — full staged implementation plan.
- journals/MASTER.md — current status.
- journals/DEVELOPMENT.md — chronological implementation activity.
- journals/TESTING.md — automated and device evidence.
- docs/WORK-QUEUE.md — prioritized implementation queue.
- docs/KNOWN-ISSUES.md — blockers.
- CHANGELOG.md — version history.
- mobile/README.md — mobile implementation scope.
