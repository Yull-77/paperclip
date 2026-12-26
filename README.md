# Binary Intelligence

iPhone-first screenshot application with independent visual perception and separate analytical systems.

## Current development candidate

- v0.6.0 — Super Vision Scanner foundation.
- Branch: candidate/v0.6.0-super-vision-scanner-foundation.
- Base: v0.5.6 at 142f2a463abff7eaa802ad5efa1300983c860331.
- Local full-frame scan with 16/32/64-pixel tile maps, chromatic components, full-frame line candidates, text-like regions and geometric candidate relationships.
- Observations remain visual candidates with coordinates and provenance. Unavailable semantic recognition is never invented.
- OCR and confirmed recognition of candles, wicks, axes, indicators, labels, instrument and timeframe are still pending.
- The scanner does not produce market analysis or trade signals.

## Separate systems

Binary Indicator Lab and Интеллект700 remain independent analytical engines. Neither is connected to Super Vision Scanner in this version. The scanner output is a visual evidence map only.

## Verification status

Five synthetic source checks passed in an isolated JavaScript V8 harness. The repository Node suite, Expo export, Snack publication, physical iPhone runtime and labelled real-chart validation remain pending. This candidate is not promoted to main.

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
