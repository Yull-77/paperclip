## v0.6.6 — 2026-12-27 — Mixed-color and monochrome chart-band compatibility

Status: separate candidate; not promoted to main.

- Base: v0.6.5 at 86d115d1aea78b8b5bc58aea6106502923db0441.
- Relaxes only the feature-family gate for a proposed chart band: mixed red/green clusters remain accepted; groups with at least three bright-neutral vertical components are now also accepted; large same-color clusters still require at least eight structures.
- Retains the minimum count, distinct-X, horizontal-span and vertical-span requirements, plus the width/height filter that excludes broad horizontal controls.
- Fixes the stale processing-mode expectation in the test suite and makes the monochrome geometry test non-vacuous by requiring four candle candidates.
- App/package version 0.6.6; iOS build 29. v0.6.5 remains a preserved candidate with its original test result.
- Automated checks passed in GitHub Actions on the v0.6.6 code commit: 72/72 Node tests; Expo SDK 58 iOS JavaScript export succeeded. Snack/device retest and real screenshot accuracy remain pending.
- Adds immutable versions/v0.6.6/ snapshot. v0.6.5, v0.6.4 and main remain unchanged.

## v0.6.5 — 2026-12-27 — Chart-region localization before candle geometry

Status: separate candidate; not promoted to main.

- Base: v0.6.4 at 1bdce8fa6d4d2b7972b205af06c7b8b06e179362.
- Adds a chart-region proposal stage to Super Vision Scanner. It groups narrow, elongated red/green and bright-neutral vertical pixel structures across the image, requiring multiple distinct x positions and meaningful horizontal/vertical coverage.
- Broad horizontal colored controls are not eligible vertical features. The detected candidate is a full-width vertical band, mapped back to original screenshot pixels.
- The candlestick-geometry pass now runs only inside that candidate band. If no chart band is found, full-frame candle search is skipped rather than returning UI controls as candle candidates.
- Supports both chromatic candles and bright neutral / hollow candle shapes at the visual-feature stage. Candidate region and candles remain unconfirmed, with null confidence; geometric score is not probability.
- Adds a synthetic Pocket-Option-like frame test with header details and wide green/red trading buttons, a no-chart/buttons-only negative test, and chart-region assertions for existing monochrome candle fixtures.
- App/package version 0.6.5; iOS build 28. Existing v0.6.4 aspect-preserving sampling retained.
- Actual precision/recall on user screenshots, Snack publication/opening, Expo Go retest and physical iPhone performance remain unverified until separately recorded.
- Adds immutable versions/v0.6.5/ snapshot. v0.6.4, earlier snapshots and main remain unchanged.

## v0.6.4 — 2026-12-27 — Aspect-preserving screenshot sampling

Status: separate candidate; not promoted to main.

- Base: v0.6.3 at b8d81b151aff583f29f21c1d265db7353ab9d4b7.
- Fixes sampling distortion in both Screenshot Vision and Super Vision Scanner. The previous implementation independently capped width and height, compressing tall images vertically.
- Both scanners now fit the complete image inside the configured maximum side using one uniform scale factor and center-sample the resulting aspect-preserving grid.
- A 473 × 1024 analysis image now samples as 237 × 512 (scale 0.5), rather than the distorted 473 × 512 grid. A 1024 × 473 image samples as 512 × 237.
- Sampling reports expose the applied scale and identify the aspect-preserving method.
- Adds portrait/landscape regression tests to both scanner suites and updates the app/package version to 0.6.4 (iOS build 27).
- This corrects pixel geometry only. It does not yet confirm chart boundaries, candle identities, price/time scales, OCR or trading signals. Real-chart precision/recall and physical-device performance remain unverified.
- Adds immutable versions/v0.6.4/ snapshot. v0.6.3 and main remain unchanged.

## v0.6.3 — 2026-12-27 — Independent visual scan and background OCR

Status: separate candidate; not promoted to main.

- Base: v0.6.2 at 07424bbe646925e3498baa0eec9edec93c839b6c.
- Separates OCR execution from the pixel/geometric screenshot scan. The visual map is committed as soon as its own pass finishes and is not blocked by a slow or failed OCR call.
- Adds independent OCR busy/result state and UI status.
- Adds an asynchronous OCR task coordinator with error isolation, finalization and stale-request suppression.
- A new screenshot invalidates older OCR callbacks; a stale job cannot overwrite the latest scan state.
- Keeps expo-ocr-kit 0.1.4 and existing local-only OCR behavior. No screenshot upload or remote service is introduced.
- Adds four Node.js task-runner tests; 4/4 passed in Node.js v22.16.0, matching the exact committed helper/test blobs.
- App/package version: 0.6.3; iOS build number: 26.
- Full repository npm test, Expo SDK 58 prebuild/native build, Snack, native OCR runtime and physical iPhone verification remain pending.
- Adds immutable versions/v0.6.3/ snapshot. v0.6.2 and main remain unchanged.

## v0.6.2 — 2026-12-27 — Local native OCR and candidate label mapping

Status: separate candidate; not promoted to main.

- Base: v0.6.1 at 0bb3bb8c3314b165f30c2b4608b9c0df3b532f18.
- Adds pinned expo-ocr-kit 0.1.4 as an on-device OCR adapter (Apple Vision on iOS; Google ML Kit on Android).
- Adds OCR blocks, source-image pixel coordinates, normalized coordinates, provenance and explicit unverified status.
- Adds candidate categorization for price-edge numbers, bottom time/date labels, indicator-name tokens, symbol-like instrument labels and timeframe labels.
- OCR remains local; there is no screenshot upload or remote OCR service.
- Expo Go does not include this native module. The scanner reports native_module_unavailable and continues pixel/geometric processing; actual OCR requires a development build.
- The package API does not expose a confidence value through this adapter. No confidence is invented; label roles stay candidate-only.
- Eight isolated Node tests for the pure OCR report layer passed (Node v22.16.0; exact committed helper/test blob hashes verified). Full repository npm test, Expo prebuild/native build, OCR runtime and device checks remain pending.
- Adds immutable versions/v0.6.2/ snapshot. v0.6.1 and main remain unchanged.

## v0.6.1 — 2026-12-27 — Full-frame candlestick body and wick geometry candidates

Status: separate candidate; not promoted to main.

- Base: v0.6.0 at 99fa960f080d5b0d278e6d007c380c46876c4da8.
- Adds a full-frame candle-geometry pass that does not require a previously selected chart crop.
- Finds paired horizontal body-edge runs, checks their alignment and vertical side support, and estimates possible wick extensions along the body centerline.
- Supports filled, monochrome and hollow/outline body appearances using local contrast and geometric evidence.
- Emits separate full-form, body, upper-wick and lower-wick coordinates mapped to source-image pixels.
- Stores sampled body/interior color, geometric measurements, provenance and candidate-only status. Direction, OHLC and confidence probability remain unassigned.
- Updates the app to display candle-geometry candidates and their visual measurements.
- Adds three synthetic regression tests; source-level synthetic harness: 9/9 checks passed. A single synthetic 512 × 512 run measured 487 ms in isolated V8, not on iPhone.
- OCR, semantic confirmation, labels, scales, indicator identity, instrument/timeframe, repository Node test run, Expo export, Snack and device verification remain pending.
- Adds immutable versions/v0.6.1/ source snapshot and verification record. v0.6.0 and main remain unchanged.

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

