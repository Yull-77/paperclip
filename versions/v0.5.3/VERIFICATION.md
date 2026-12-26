# v0.5.3 verification record

Branch: `candidate/v0.5.3-line-response-band-fix`  
Base: `candidate/v0.5.2-line-primitive-candidates` at 39dd567e6740e6f39fa1c016ed5031bd1faa0627.  
App/package: 0.5.3; iOS build 19; Expo SDK 58.

## Implemented
- Trim one sample from each side of a contrast response band with at least three samples.
- Require the resulting candidate line fragment to be 1–3 samples thick.
- Retain raw response-band sample count separately.
- Extend synthetic tests to require 1–3 sample candidate thickness and at least one 2-sample horizontal/vertical synthetic line.
- Correct app/package/Expo version and iOS build metadata.
- Correct workflow to target the exact candidate branch and workflow file path.

## Manual synthetic reasoning check
For the 256×256 synthetic grid used by the test, the 2-sample grid stripe generated a 4-sample contrast response band. Trimming one sample at each edge yields a 2-sample line candidate. The independent numeric simulation found horizontal and vertical runs at the expected 24-sample spacing. This is a design-level synthetic simulation, not execution of the repository's Node test suite.

## Automated validation
- Version test: pending actual runner execution.
- Full mobile test suite: pending.
- Expo iOS export: pending.
- Snack dependency preflight/publication: pending.

GitHub Actions runner allocation previously failed before any command ran. A green/failed source-level test result is not available until actual job steps execute.

## Device and real-image evaluation
- Physical iPhone decode and UI review: pending.
- Real chart and non-chart labelled set: pending.
- False-positive/coverage measurements: pending.
- Stage 2 persistence regression: pending.

No line is classed as grid, axis, wick or body. Recognition fields remain not implemented/null and trade outputs disabled. Candidate only; no main promotion.
