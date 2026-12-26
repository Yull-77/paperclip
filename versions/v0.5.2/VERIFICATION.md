# v0.5.2 verification record

Branch: `candidate/v0.5.2-line-primitive-candidates`  
Base branch: `candidate/v0.5.1-version-sync-fix`  
Base commit: a9c587daa3ee3a1fb0ba5ec95045db43721abf33  
App/package: 0.5.2; iOS build 18; Expo SDK 58.

## Implementation scope
Stage 3.3 foundation: detect long, thin horizontal/vertical contrast fragments inside the first unconfirmed chart-region geometry proposal. Each item carries source pixel and normalized coordinates, orientation, contrast support and explicit unconfirmed status.

## Static source checks
- package/app versions synchronized to 0.5.2: implemented.
- iOS build number 18: implemented.
- header badge and footer labels synchronized to v0.5.2: implemented.
- version consistency regression test added: implemented, not executed.
- line primitive candidates integrated into screenshot analysis report: implemented, not executed.
- UI shows candidate counts and sample line bounds: implemented, not device-verified.

## Automated checks
- Line primitive synthetic tests: pending execution.
- Full mobile unit suite: pending execution.
- Expo iOS export: pending execution.
- Snack dependency preflight/publication: pending execution.

## Device / labelled-data checks
- Physical iPhone pixel decode and line overlay review: not verified.
- Comparison with manually labelled real chart screenshots: not performed.
- False-candidate rate on menus, text, separators, photos and non-chart screenshots: not measured.
- Screenshot persistence regression on v0.5.2: pending.

## Semantic limits
No line is called a grid line, axis, wick or body. Candle/OHLC, scale, label, visible indicator, symbol and timeframe recognition remain unimplemented. No analytical engine integration or trading output is enabled.

GitHub runner allocation has repeatedly returned runner_id=0 with empty step lists for v0.5.0/v0.5.1 attempts; those attempts did not execute commands. v0.5.2 automated checks must be reported from actual executed steps.
