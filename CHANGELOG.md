## v0.6.0 — 2026-12-27 — Super Vision Scanner full-frame foundation

Status: separate candidate; not promoted to main.

- Base: v0.5.6 at 142f2a463abff7eaa802ad5efa1300983c860331.
- Adds a separate local visual-perception module scanning the entire image field, not only a proposed chart crop.
- Builds spatial tile maps at 16, 32 and 64 analysis pixels; records luminance variation, edge density, chromatic density and source-image coordinates.
- Adds chromatic connected-component candidates, full-frame horizontal/vertical contrast candidates, text-like high-detail regions and geometric relationships between candidate bounds.
- Adds a dedicated Super Vision Scanner panel in the app. Existing Screenshot Vision diagnostics remain separate.
- Every detected shape remains an unconfirmed candidate with null confidence. No candle, indicator or text identity is fabricated.
- OCR, semantic candle/wick/axis/indicator recognition and instrument/timeframe extraction remain unimplemented. Trading analysis is explicitly outside scanner scope.
- Adds six deterministic synthetic Node test cases. Scanner source passed 5/5 isolated V8 synthetic checks; repository Node test suite, Expo export, Snack publication and physical iPhone verification remain pending.
- Adds immutable versions/v0.6.0/ source snapshot and verification record. Existing versions and main remain unchanged.

## v0.5.6 — 2026-12-26 — Candle candidate line-interference correction

Status: separate candidate; not promoted to `main`.

- Base: v0.5.5 at 29b5b9e774845e855eee4c0b8cfa49f46ec39f5f.
- Fixes the v0.5.5 false-negative found when a continuous chromatic line occupied every chart x-column and suppressed all candle candidates.
- Long horizontal chromatic strokes (at least 30% of the candidate plot width) are removed from the column-support mask only; source RGB samples remain intact for body measurements and color reporting.
- Candidate columns now require at least three vertically continuous chromatic samples, preventing one-pixel horizontal and diagonal lines from being interpreted as candle-body columns.
- Keeps body/overall geometry, original-image coordinate mapping, null confidence/direction and candidate-only semantics.
- Adds regression cases for 1-, 3- and 4-sample horizontal overlays, diagonal overlays, and a horizontal colored line with no candle bodies.
- Removes a duplicate `src/versionConsistency.test.js` invocation from the mobile test script.
- Synthetic source-level smoke: 4 candle candidates retained under horizontal/diagonal overlays; 0 candidates from a line-only fixture. Repository test suite, Expo export, Snack and physical-device checks remain pending.

## v0.5.5 — 2026-12-26 — RGB candle-shape geometry candidates

Status: separate candidate; not promoted to `main`.

- Base: v0.5.4 at 2e42f0929fdf38cd8ed5db3074ad6a6615333780.
- Adds sampled RGB channels to the bounded 512-side analysis grid, retaining luminance metrics and the 1024 × 1024 decoded-raster cap.
- Adds a local geometry proposal pass inside the first unconfirmed chart-region candidate. It looks for narrow colored column groups with a wider multi-row body and optional upper/lower extensions.
- Emits full-shape and body coordinates mapped to the original screenshot, sampled body color, geometry measurements, source provenance, `confidence: null`, `direction: null`, and `candidate_only` status.
- Displays up to six candidate shapes with an explicit unknown-direction disclaimer.
- Adds synthetic tests for colored candle-like geometry, monochrome grid rejection, no-chart-region behavior, and disabled trade output.
- Does not confirm candles, determine bullish/bearish direction, read OHLC/scales/labels/indicators, identify an instrument/timeframe, or connect either analytical engine.
- Automated suite, Expo export, Snack publication, physical iPhone runtime/performance, and labelled real-chart validation: pending. Runner failures before execution remain infrastructure blockers, not code-test results.

