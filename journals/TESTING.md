## TEST-0048 — v0.6.6 mixed-color / neutral chart-region regression

Date: 2026-12-27
Branch: candidate/v0.6.6-chart-region-monochrome-compat
Base commit: 86d115d1aea78b8b5bc58aea6106502923db0441

### Changes under test
- [ ] Red/green vertical feature clusters remain eligible.
- [ ] Three or more bright-neutral vertical candle structures can support a chart band when at least four vertical features are present.
- [ ] Wide horizontal controls remain excluded by component width/aspect and region-span requirements.
- [ ] Monochrome fixture must return a chart-region candidate and exactly four candle candidates.
- [ ] Full mobile test suite and Expo SDK 58 iOS JavaScript export.
- [ ] Candidate-specific Snack/device checks and real screenshot boundary validation.

### v0.6.5 prior CI result (preserved)
Workflow: 52007634284. Result: **70 passed / 2 failed**.
1. scans chromatic regions across the whole frame — expected the superseded processingMode string; scanner output used the new chart-region-first name.
2. detects four monochrome and colored filled/hollow candlestick geometries — did not propose a chart region because the four-feature fixture contained three neutral candles and only one green component. The initial feature-family gate was too strict for mixed neutral/chromatic candles.

The iOS export was skipped because the test step failed. This run is not recorded as passed.

---

## TEST-0047 — v0.6.5 chart-region localization and scoped candle scan

Date: 2026-12-27
Branch: candidate/v0.6.5-chart-region-localization
Base commit: 1bdce8fa6d4d2b7972b205af06c7b8b06e179362

### Added test coverage
- [ ] Positive synthetic screenshot: chart candles in a central band, colored header detail and broad green/red trade buttons below. Expect a chart-region candidate between the header and trade panel.
- [ ] Candle geometry candidates must all fall inside the selected chart band.
- [ ] Buttons-only negative screenshot must not create a chart region or candle candidates.
- [ ] Existing filled, hollow and colored candle fixtures must first localize a chart band, then find candle candidates within it.
- [ ] Existing full mobile test suite.
- [ ] Expo SDK 58 iOS JavaScript export.
- [ ] Candidate-specific Snack editor import/publication state and physical iPhone retest.
- [ ] Compare selected source-image rectangle with manually inspected chart boundaries on several real screenshots; measure false-positive and missed-region rates.

### Verification status
Regression tests have been added; execution is pending. A chart-region candidate is not semantic confirmation. No real-screenshot precision/recall or device-verification claim is made.

---

## TEST-0046 — v0.6.4 aspect-preserving sampling regression

Date: 2026-12-27
Branch: candidate/v0.6.4-aspect-preserving-sampling
Baseline commit: b8d81b151aff583f29f21c1d265db7353ab9d4b7

### Added automated coverage
- [ ] Execute Screenshot Vision portrait/landscape sampling test: 473 × 1024 → 237 × 512 and 1024 × 473 → 512 × 237 at maxSide 512.
- [ ] Execute Super Vision Scanner portrait/landscape sampling test: 473 × 1024 → 59 × 128 and 1024 × 473 → 128 × 59 at maxSide 128.
- [ ] Execute full mobile test suite.
- [ ] Execute Expo SDK 58 bundling/export.
- [ ] Open exact v0.6.4 Snack in Expo Go and repeat the screenshot scan.
- [ ] Compare chart/candle candidate locations against a manually labelled source screenshot; record false positives and missed candles.
- [ ] Verify native OCR separately in a development build (Expo Go does not contain the native OCR module).

### Verification status
Code and regression tests have been added. These tests have **not yet been executed** in this commit. No claim is made that chart-region or candle recognition has been solved. Physical iPhone verification and accuracy remain pending.

---

## TEST-0045 — v0.6.3 independent visual scan and asynchronous OCR task

Date: 2026-12-27
Branch: candidate/v0.6.3-independent-ocr-pipeline
Base commit: 07424bbe646925e3498baa0eec9edec93c839b6c

### Focused task-runner tests
Command: `node --test screenshotTextRecognitionTask.test.js`
Environment: Node.js v22.16.0.
Files were checked against committed Git blob SHA-1 values:
- Helper: `941a48e0cea0a0bf09daa51c5f184d288e5eefa0`
- Test: `d9d1bbecdf4c6d9a2703b7a784dfdefb68bbf6dc`

Result: **4/4 passed**
- [x] OCR task returns control independently while the OCR promise is still pending.
- [x] OCR error is isolated and the task finalizer runs.
- [x] Stale OCR work cannot publish a result after a newer scan begins.
- [x] Missing recognizer input is rejected.

### Pending
- [ ] Full repository npm test.
- [ ] Expo SDK 58 dependency resolution / expo prebuild and iOS export.
- [ ] Native iOS development build with expo-ocr-kit 0.1.4.
- [ ] Expo Go fallback on iPhone.
- [ ] Native OCR runtime on iPhone and timing/memory observation.
- [ ] Real labelled chart screenshots and OCR/category accuracy.
- [ ] End-to-end UI test proving the visual report renders before a deliberately delayed OCR result.

The container could not resolve the public GitHub host when attempting a local repository checkout, so a complete dependency install/build was not available in this session. This is an environment/network limitation, not a failed application build. No SDK 58 native compatibility claim is made.

---

## TEST-0044 — v0.6.2 native OCR adapter and candidate text mapping

Date: 2026-12-27
Branch: candidate/v0.6.2-on-device-ocr-and-label-mapping
Base commit: 0bb3bb8c3314b165f30c2b4608b9c0df3b532f18

### Added checks (execution pending)
- [ ] Price-edge numeric OCR candidate.
- [ ] Bottom time/date OCR candidate.
- [ ] Timeframe-label candidate.
- [ ] Indicator-label candidate.
- [ ] Symbol-like/instrument-label candidate.
- [ ] Source-pixel to normalized coordinate mapping.
- [ ] Clipping of out-of-image OCR bounds.
- [ ] Empty OCR result and explicit Expo Go native-module-unavailable status.
- [ ] Full repository npm test.
- [ ] Expo prebuild and iOS JavaScript/native dependency validation.
- [ ] Native iOS development build and on-device Apple Vision OCR.
- [ ] Expo Go fallback: pixel/geometric scan runs and OCR is explicitly unavailable.
- [ ] Physical iPhone runtime, latency and memory.
- [ ] Manually labelled real-chart text sample; OCR precision/recall and category classification accuracy.

### Known verification limits
- At initial candidate commit creation, the test file had not yet been executed. A subsequent isolated Node run is recorded below.
- Upstream expo-ocr-kit documentation explicitly excludes Expo Go and requires a development build. Actual app build compatibility with repository SDK 58 remains to be verified.
- The selected API returns text and bounding boxes but no confidence score. The adapter deliberately sets confidence=null.
- No accuracy claim is made for screenshot text, price/time axes, instrument, timeframe or indicator labels.

### Follow-up execution — 2026-12-27

- Executed: `node --test screenshotTextRecognition.test.js` in isolated Node.js v22.16.0.
- Result: **8/8 passed**.
- The temporary test harness files were verified against the exact Git blob SHA-1 values for the committed source: helper `a29098039bd295eb8977f705047433017da33b82`; tests `bc196cf72a60922d3386eca83a703bd542331634`.
- This confirms the pure JavaScript OCR result/coordinate/classification adapter only. It does not test the native OCR package, Expo bundling, the complete repository test suite, or iPhone behavior.

---

## TEST-0043 — v0.6.1 full-frame candle body and wick geometry

Date: 2026-12-27
Branch: candidate/v0.6.1-candlestick-geometry-recognition
Base commit: 99fa960f080d5b0d278e6d007c380c46876c4da8

### Source-level synthetic checks
The exact v0.6.1 scanner source and its updated scanner tests were executed through an isolated JavaScript V8 harness with a minimal Node test/assert shim.

- [x] Existing full-frame visual scan and coordinate mapping.
- [x] Three-level 16/32/64-pixel tile pyramid.
- [x] Whole-frame horizontal and vertical line fragments.
- [x] OCR remains unavailable; trading output remains outside scanner scope.
- [x] Deterministic scan and sample coverage accounting.
- [x] Four synthetic candlestick fixtures detected: two filled (one monochrome, one colored) and two hollow/outline.
- [x] Body bounds separated from full-form bounds and upper/lower wick bounds.
- [x] Candidate direction remains null; confidence remains null.
- [x] Flat image does not generate candle candidates.

Result: **9/9 source-level synthetic tests passed**.

### Synthetic performance observation
- Image: 512 × 512 RGBA synthetic grid.
- Full scanner run: 487 ms in the isolated V8 harness.
- This is one synthetic execution and not an iPhone/Expo Go benchmark. No device latency or memory claim is made.

### Not run / pending
- [ ] Repository Node test runner (`npm test`).
- [ ] Expo iOS export and bundling.
- [ ] Snack publication for this exact candidate commit.
- [ ] Physical iPhone / Expo Go runtime and performance.
- [ ] Real chart screenshots with manually labelled candle body/wick coordinates.
- [ ] Precision, recall, duplicate rate and false-positive rate on labelled real images.
- [ ] Validate filled/hollow detection across multiple chart themes, zoom levels and overlays.

No real-image recognition accuracy is claimed. No user-device verification is claimed.

---

## TEST-0042 — v0.6.0 Super Vision Scanner synthetic source checks

Date: 2026-12-27
Branch: candidate/v0.6.0-super-vision-scanner-foundation
Base commit: 142f2a463abff7eaa802ad5efa1300983c860331

Exact scanner source executed in an isolated JavaScript V8 harness against synthetic RGBA images.

- [x] Full-frame color segmentation and normalized/source coordinate mapping.
- [x] Multi-scale tile pyramid at 16/32/64 px.
- [x] Horizontal and vertical contrast fragments across the full frame.
- [x] OCR and semantic-recognition fields remain explicitly unavailable; trade analysis remains outside scanner scope.
- [x] Deterministic report and sampling-fraction accounting.

Result: 5/5 synthetic checks passed.

Not run / pending:
- [ ] Repository Node test suite (npm test).
- [ ] Expo iOS export and bundling.
- [ ] Snack publication for this exact commit.
- [ ] Physical iPhone / Expo Go runtime and performance.
- [ ] Labelled real-chart validation and measured precision/recall.

These synthetic checks do not establish recognition accuracy on real chart screenshots. No user-device verification is claimed.

---

## TEST-0041 — Full-resolution positive baseline on iPhone (1170 × 1217)

**Date:** 2026-12-26  
**App:** Binary Intelligence v0.5.6; iOS build 22; Expo SDK 58.  
**Application source:** `candidate/v0.5.6-candle-line-interference-fix`, commit `c2f303d65710a40eeaa1dc1ef2871651f89886d4`.  
**Device evidence:** user-provided screenshots IMG_0523.png–IMG_0528.png.

### Input and preprocessing
- [x] App-imported image: `chart-1798278307492.jpg`, 1170 × 1217 px, 474.7 KB (as displayed by the app).
- [x] Pixel analysis completed on iPhone.
- [x] Analysis copy: 984 × 1024 px.
- [x] Sampling grid: 512 × 512.
- [x] The chart visually matches the separately uploaded source `IMG_0483.jpeg` (1170 × 1217, 220,218 bytes, SHA-256 `a123ae45f944622750e93818be453b3003b1f9d3655fb80c673ed582afba295c`). Exact byte/pixel identity between the iPhone photo-library asset and the chat-uploaded copy is not established; file sizes differ.

### Observed image metrics
- [x] Contrast P90–P10: 19/255.
- [x] Edge activity: 2.6%.
- [x] Mean luminance: 39.13/255.
- [x] Chart-region candidates: 2.
  - Candidate 1: X=0, Y=0, 681 × 609 px; geometric score 0.634 (not a recognition probability).
  - Candidate 2: X=680, Y=708, 490 × 509 px; geometric score 0.503 (not a recognition probability).
- [x] Straight-line candidates: H=0, V=0.
- [x] Candle-shape candidates: **25**, all unconfirmed; direction unknown.
- [x] Visual-detail candidates: 3, all unconfirmed.
- [x] Both analytical engines remain disconnected; no BUY/SELL/WAIT or final decision was produced.

### Geometry observations from displayed examples
- Candidate 01: full 17 × 68 px; body 17 × 46 px.
- Candidate 02: full 15 × 94 px; body 15 × 27 px.
- Candidate 03: full 17 × 243 px; body 17 × 88 px.
- Candidate 04: full 17 × 116 px; body 17 × 89 px.
- Candidate 05: full 15 × 326 px; body 15 × 46 px.
- Candidate 06: full 19 × 376 px; body 19 × 61 px.

The very tall full-shape bounds of candidates 03, 05 and 06 may span multiple candles or other colored structures. These are geometry candidates only and must not be described as 25 correctly recognized individual candles. Manual labelled-coordinate evaluation remains required.

### Assessment
**POSITIVE BASELINE DETECTION — suitable to continue controlled overlays.** Unlike the reduced 404 × 419 preview set, this full-size run detects 25 candidate candle-like forms and 2 chart-region candidates. This creates a nonzero baseline for measuring candidate retention under controlled overlays.

The result does not yet validate precision/recall, candle identity, body/wick correctness, line suppression, or the v0.5.6 correction. The 25 candidates remain unconfirmed and several example bounding boxes are unusually tall.

### Corrected full-resolution overlay pack
A replacement test archive `BIL_full_resolution_tests_v2.zip` was prepared from the full-resolution chat-uploaded source. All five inputs are PNGs decoded from the same source image; only the designated overlay pixels differ. Because the app downsamples 1170 px to a 984 px analysis raster, source stroke widths were corrected to approximate target analysis widths:
- Baseline: no overlay.
- H1: 1 px source (~0.84 analysis px).
- H3: 4 px source (~3.36 analysis px).
- H4: 5 px source (~4.21 analysis px).
- D3: 4 px source (~3.36 analysis px).
This v2 pack supersedes the earlier full-resolution JPEG pack whose line widths were scaled too aggressively. Verify the v2 baseline once in the app before proceeding to H1, due to the unconfirmed byte identity of the app-imported and chat-uploaded source copies.

**No code changed. No application version or promotion.**
 
---

## TEST-0040 — Controlled line-interference run: diagonal 3 px overlay (D3)

**Date:** 2026-12-26  
**Variant:** `05_diagonal_3px.png` — cyan diagonal line, 3 px.  
**Device evidence:** user-provided iPhone screenshots IMG_0514.png–IMG_0517.png.  
**App:** Binary Intelligence v0.5.6; iOS build 22; Expo SDK 58.

### Observed app output
- [x] Image loaded: 404 × 419 px; JPEG; 123.1 KB.
- [x] Pixel analysis completed.
- [x] Analysis raster and sampling grid: 404 × 419.
- [x] Contrast P90–P10: 20/255.
- [x] Edge activity: 3.2%.
- [x] Mean luminance: 39.68/255.
- [x] Chart-region candidates: 0.
- [x] Straight-line candidates: H=0, V=0.
- [x] Candle-shape candidates: 0.
- [x] Visual-detail candidates: 1; only the full image region X=0, Y=0, 404 × 419 px remained.
- [x] Low-resolution review flag remains visible (short side below 480 px).

### Comparison against the baseline and horizontal overlays
- Contrast: baseline/H1/H3/H4 = 19/19/19/20; D3 = 20.
- Edge activity: baseline 2.9%; H1 3.1%; H3 3.1%; H4 3.1%; D3 3.2%.
- Mean luminance: baseline 38.57; H1 38.64; H3 38.78; H4 38.85; D3 39.68.
- Chart-region candidates: 0 in all five variants.
- Straight-line candidates: H=0/V=0 in all five variants.
- Candle-shape candidates: 0 in all five variants.
- Visual-detail candidates: baseline/H1/H3/H4 = 2; D3 = 1 (full-image region only).

### Assessment
**D3 executed; suppression effect not established.** The cyan diagonal stroke is visible in the input screenshot, but the application reports no straight-line candidate and zero candle-shape candidates. The baseline also returned zero chart-region and zero candle-shape candidates, so no variant demonstrates preservation of candle candidates. The reduction from two visual-detail regions to one is an unclassified geometry change, not proof that the diagonal line was correctly isolated or removed.

The image remains below the app's 480 px short-side review threshold. These measurements characterize the tested downsampled preview, not recognition accuracy on the original chart.

### Controlled preview test set conclusion
All five variants (baseline, H1, H3, H4, D3) completed analysis on the iPhone. All five returned zero chart-region and zero candle-shape candidates; all five reported H=0/V=0 straight-line candidates. This set does not validate the v0.5.6 line-interference correction because the baseline has no positive candle detections to preserve. A full-resolution, positive-detection baseline and labelled candle coordinates are required.

**No code changed. No application version or promotion.**
 
---

## TEST-0039 — Controlled line-interference run: horizontal 4 px overlay (H4)

**Date:** 2026-12-26  
**Variant:** `04_horizontal_4px.png` — magenta horizontal line, 4 px.  
**Device evidence:** user-provided iPhone screenshots IMG_0510.png–IMG_0513.png.  
**App:** Binary Intelligence v0.5.6; iOS build 22; Expo SDK 58.

### Observed app output
- [x] Image loaded: 404 × 419 px; JPEG; 112.1 KB.
- [x] Pixel analysis completed.
- [x] Analysis raster and sampling grid: 404 × 419.
- [x] Contrast P90–P10: 20/255.
- [x] Edge activity: 3.1%.
- [x] Mean luminance: 38.85/255.
- [x] Chart-region candidates: 0.
- [x] Straight-line candidates: H=0, V=0.
- [x] Candle-shape candidates: 0.
- [x] Visual-detail candidates: 2; full image 404 × 419 and second region X=336, Y=139, 68 × 140 px.
- [x] Low-resolution review flag remains visible (short side below 480 px).

### Comparison against baseline, H1 and H3
- Contrast: baseline 19, H1 19, H3 19, H4 20.
- Edge activity: baseline 2.9%, H1 3.1%, H3 3.1%, H4 3.1%.
- Mean luminance: baseline 38.57, H1 38.64, H3 38.78, H4 38.85.
- Chart-region candidates: 0 in all four variants.
- Straight-line candidates: H=0/V=0 in all four variants.
- Candle-shape candidates: 0 in all four variants.
- Visual-detail candidates: 2 in all four variants. H4 retained the H3 second detail region coordinates X=336,Y=139,68×140.

### Assessment
**H4 executed; suppression effect not established.** The 4 px magenta stroke is visible in the user-provided screenshot but no horizontal-line candidate was reported. The result is still zero chart-region and zero candle-shape candidates, matching the zero-candidate baseline. It therefore cannot establish that the line was excluded while candles were preserved.

The contrast metric increased from 19 to 20; edge activity remained at 3.1%; mean luminance increased to 38.85. These measurements describe image statistics only and do not establish detection quality. The second visual-detail region remains unclassified and is not evidence of a confirmed chart region.

### Remaining
- [ ] Run D3, the 3 px diagonal overlay.
- [ ] Obtain the original 1170 × 1217 chart image or another sufficiently detailed chart on which the baseline generates candle candidates.
- [ ] Repeat baseline and overlays using identical original pixels and settings; compare candidate geometry against manually labelled candles.

**No code changed. No application version or promotion.**
 
---

## TEST-0038 — Controlled line-interference run: horizontal 3 px overlay (H3)

**Date:** 2026-12-26  
**Variant:** `03_horizontal_3px.png` — magenta horizontal line, 3 px.  
**Device evidence:** user-provided iPhone screenshots IMG_0504.png–IMG_0508.png.  
**App:** Binary Intelligence v0.5.6; iOS build 22; Expo SDK 58.

### Observed app output
- [x] Image loaded: 404 × 419 px; JPEG; 112.2 KB.
- [x] Pixel analysis completed.
- [x] Analysis raster and sampling grid: 404 × 419.
- [x] Contrast P90–P10: 19/255.
- [x] Edge activity: 3.1%.
- [x] Mean luminance: 38.78/255.
- [x] Chart-region candidates: 0.
- [x] Straight-line candidates: H=0, V=0.
- [x] Candle-shape candidates: 0.
- [x] Visual-detail candidates: 2; full image 404 × 419 and second region X=336, Y=139, 68 × 140 px.
- [x] Low-resolution review flag remains visible (short side below 480 px).

### Comparison against TEST-0036 baseline and TEST-0037 H1
- Contrast: unchanged at 19/255 across all three.
- Edge activity: baseline 2.9%, H1 3.1%, H3 3.1%.
- Mean luminance: baseline 38.57, H1 38.64, H3 38.78.
- Chart-region candidates remain 0; straight-line candidates remain H=0/V=0; candle-shape candidates remain 0.
- Visual-detail candidates remain 2, but the second region's vertical extent differs: baseline X=336,Y=209,68×70; H1 X=336,Y=209,68×70; H3 X=336,Y=139,68×140.

### Assessment
**H3 executed; suppression effect not established.** The added 3 px magenta stroke is visibly present in the supplied screenshot, but no horizontal line candidate is reported. As with baseline and H1, the detector returns zero chart-region and zero candle-shape candidates. Therefore this zero-to-zero result cannot demonstrate that the 3 px stroke was correctly ignored while candle geometry was preserved.

The shift/expansion of the second visual-detail region (68×70 to 68×140) is an observed change worth tracking, but the region is explicitly unclassified and does not establish chart or candle detection. The input remains below the 480 px short-side review threshold.

### Remaining
- [ ] Run H4 and D3 with the same app build.
- [ ] Obtain the full original 1170 × 1217 chart image or another sufficiently detailed source on which baseline candle candidates are present.
- [ ] Repeat controlled overlays on a positive baseline and compare candidate geometry in source-image coordinates.

**No code changed. No application version or promotion.**
 
---

## TEST-0037 — Controlled line-interference run: horizontal 1 px overlay (H1)

**Date:** 2026-12-26  
**Variant:** `01_horizontal_1px.png` — magenta horizontal line, 1 px.  
**Device evidence:** user-provided iPhone screenshots IMG_0500.png–IMG_0503.png.  
**App:** Binary Intelligence v0.5.6; iOS build 22; Expo SDK 58.

### Observed app output
- [x] Image loaded: 404 × 419 px; JPEG; 112.2 KB.
- [x] Pixel analysis completed.
- [x] Analysis raster and sampling grid: 404 × 419.
- [x] Contrast P90–P10: 19/255.
- [x] Edge activity: 3.1%.
- [x] Mean luminance: 38.64/255.
- [x] Chart-region candidates: 0.
- [x] Straight-line candidates: H=0, V=0.
- [x] Candle-shape candidates: 0.
- [x] Visual-detail candidates: 2; same displayed regions as the baseline (full image 404 × 419 and second region X=336, Y=209, 68 × 70 px).
- [x] Low-resolution review flag remains visible (short side below 480 px).

### Comparison against TEST-0036 baseline
- Contrast: unchanged, 19/255.
- Edge activity: +0.2 percentage points (2.9% → 3.1%).
- Mean luminance: +0.07 (38.57 → 38.64).
- Chart regions, straight-line candidates, candle candidates and visual-detail count: unchanged (0, H0/V0, 0, and 2 respectively).

### Assessment
**H1 executed; suppression effect not established.** The added magenta horizontal line is visibly present in the supplied screenshot, but the app reports no horizontal-line candidate. The baseline already returned zero chart-region and candle-shape candidates, so this zero-to-zero comparison cannot establish that the line was excluded without losing candles. No positive candle baseline exists at this preview resolution.

The slight metric changes are consistent with adding a small number of pixels but do not establish detection or successful suppression. Treat the run as a recorded observation, not a pass for the line-interference fix.

### Remaining
- [ ] Run H3, H4 and D3 with the same app build.
- [ ] Obtain and test the original 1170 × 1217 chart image or another sufficiently detailed source where the baseline produces candle candidates.
- [ ] Confirm stable candle candidate counts and source-coordinate geometry while adding controlled overlays.

**No code changed. No application version or promotion.**
 
---

## TEST-0036 — Controlled line-interference run: baseline image (0px overlay)

**Date:** 2026-12-26  
**Variant:** `00_baseline_preview_crop.png` — no added line overlay.  
**Device evidence:** user-provided iPhone screenshots IMG_0495.png–IMG_0499.png.  
**App:** Binary Intelligence v0.5.6; iOS build 22; Expo SDK 58.

### Observed app output
- [x] Image loaded: 404 × 419 px; JPEG; 110.2 KB.
- [x] Pixel analysis completed.
- [x] Analysis raster and sampling grid: 404 × 419.
- [x] Contrast P90–P10: 19/255.
- [x] Edge activity: 2.9%.
- [x] Mean luminance: 38.57/255.
- [x] Chart-region candidates: 0.
- [x] Straight-line candidates: H=0, V=0.
- [x] Candle-shape candidates: 0.
- [x] Visual-detail candidates: 2 (full image 404 × 419; second region X=336, Y=209, 68 × 70 px).
- [x] App raised the low-resolution review flag because the short side is below 480 px.

### Assessment
**Baseline executed; unsuitable as a positive candle-detection baseline.** The input visibly contains a chart with candle bars, but v0.5.6 generated zero chart-region and zero candle-shape candidates for this reduced 404 × 419 crop. Therefore, candidate retention cannot yet be evaluated meaningfully on this image: subsequent overlay variants may also return zero simply because the baseline detector did not propose any candles. H=0/V=0 is only the detector's output for this specific image, not evidence that overlays were suppressed.

### Next comparison
Continue with horizontal 1 px, then 3 px and 4 px, and the 3 px diagonal variant. Compare each report to these baseline metrics, but keep all conclusions provisional. A full-resolution 1170 × 1217 source image is still required for a meaningful validation of candle candidate preservation.

**No code changed. No application version or branch promotion.**
 
---

## TEST-0035 — Controlled line-interference input set prepared (device execution pending)

**Date:** 2026-12-26  
**Target:** v0.5.6; source commit `c2f303d65710a40eeaa1dc1ef2871651f89886d4`.  
**Test branch mirror:** `snackpreview056`, commit `3c4d8777745578b28f5f5c4d57a07052e44bddbc`; source app files were verified blob-identical to the candidate.

### Source limitation
The full original chart file `chart-1798276679633.jpg` (reported by the app as 1170 × 1217) was not present among the conversation uploads. The available evidence is an app screenshot containing a downsampled preview of that chart. A 404 × 419 crop was extracted from this preview for a **preliminary**, reduced-resolution controlled test. It must not be treated as a full-resolution validation set.

### Prepared inputs
All variants share the same 404 × 419 baseline pixels; only the specified overlay pixels differ:
- `00_baseline_preview_crop.png`: no added overlay; SHA-256 `57e20b24fd182d7187af93f33d618db44f93d0fa3c00a78668dbe2651496dee8`.
- `01_horizontal_1px.png`: 1 px magenta horizontal stroke; 389 changed pixels; SHA-256 `1c58c8dac27e3572ef8fb907f98bcd7728001ef26719bb234eccc12696055d06`.
- `03_horizontal_3px.png`: 3 px magenta horizontal stroke; 1,167 changed pixels; SHA-256 `eacb6785765cdb8decdca1f5c6f19e1712a0644e33fc30e11a1501e04d4116c0`.
- `04_horizontal_4px.png`: 4 px magenta horizontal stroke; 1,556 changed pixels; SHA-256 `cc1dfdbdcf106db24063974463a9bdb4836f20864f903485bc1bb90f729d5dd8`.
- `05_diagonal_3px.png`: 3 px cyan diagonal stroke; 1,382 changed pixels; SHA-256 `5a5c1c1e9a15427038160d771811258011401fae4b70016d56c72280f4089624`.

The generated inputs are attached in the conversation ZIP `Binary_Intelligence_v0.5.6_controlled_test_set.zip`; chart image data is not committed to the public GitHub repository.

### Device run procedure
Import each PNG sequentially into the exact v0.5.6 app. Record for every image: chart-region candidate count and boxes; candle-shape candidate count; first six candidate coordinates and total-height/body-height values; H/V straight-line candidate counts; analysis dimensions/grid; runtime/errors. The baseline and every overlay must be evaluated with the same app version and settings.

### Status
**Prepared; device execution pending.** No app source or version changed. This reduced-resolution preview test is preliminary only. Full-resolution controlled validation requires the original 1170 × 1217 chart file. Do not mark v0.5.6's line-interference correction accepted on the basis of prepared fixtures or candidate counts alone.
 
---

## TEST-0034 — v0.5.6 iPhone runtime and real-image analysis smoke (partial pass)

**Date:** 2026-12-26  
**Application:** Binary Intelligence v0.5.6; iOS build 22; Expo SDK 58.  
**Application source:** `candidate/v0.5.6-candle-line-interference-fix`, commit `c2f303d65710a40eeaa1dc1ef2871651f89886d4`.  
**Snack import mirror:** branch `snackpreview056`, commit `3c4d8777745578b28f5f5c4d57a07052e44bddbc`; the eight app files at the mirror root were verified to have the same Git blob SHAs as their source files under `mobile/` in the v0.5.6 candidate.  
**Import method:** Snack editor URL using `files=` with six `CODE` entries sourced from public `raw.githubusercontent.com` URLs on `snackpreview056`. The user-provided screenshots show the application running, but do not expose a persistent saved Snack ID/direct share URL; that publication identifier remains unrecorded.

### Evidence supplied by the user
Six iPhone screenshots showing the v0.5.6 application with one imported chart screenshot and the completed Screenshot Vision result.

### Observed results
- [x] App interface rendered on the iPhone; version badge displayed `v0.5.6`.
- [x] A chart screenshot was present in the application: 1170 × 1217 px, JPEG, 397.3 KB.
- [x] The UI reported the screenshot as saved locally. This confirms the save operation's displayed success state only; a full app-restart persistence check was not shown in this evidence.
- [x] Screenshot metadata card rendered with dimensions, file size and MIME type.
- [x] Pixel analysis completed and displayed its report.
- [x] Analysis raster: 984 × 1024 px; sampling grid: 512 × 512.
- [x] Reported image metrics: contrast P90–P10 = 19/255; edge activity = 2.6%; mean brightness = 39.01/255.
- [x] Reported 2 unconfirmed chart-region candidates; 3 unconfirmed visual-detail candidates.
- [x] Reported 21 unconfirmed candle-shape candidates. The UI showed sample entries; all remained `НЕ ПОДТВЕРЖДЕНО` and direction remained `НЕ ОПРЕДЕЛЕНО`.
- [x] Straight-line candidate count in this particular image: H = 0, V = 0.
- [x] Both analytical engines remained labelled `НЕ ПОДКЛЮЧЕНО`; final decision remained unformed; BUY/SELL/WAIT were not produced.

### Assessment
**PARTIAL PASS — iPhone runtime and one real-image pixel-analysis pass are evidenced.** The screens show that the v0.5.6 app loads and its local image-analysis path completes on the tested iPhone. No application crash is visible in the supplied evidence.

This does **not** validate candle recognition accuracy or prove the line-interference correction against a labelled real chart. The image does not provide a controlled before/after overlay comparison. The H=0/V=0 line result is only the count for this one image, not proof that chart lines were correctly recognized or suppressed. The two chart-region proposals are broad, and several displayed candle candidate bounds have unusually large vertical extents relative to their bodies; these remain unconfirmed geometric proposals and require review against source-image pixels/labels.

### Still pending
- [ ] Record the persistent Snack ID/direct share URL, if a Snack was saved.
- [ ] Confirm app launch specifically through the saved Snack in Expo Go; the supplied in-app screenshots do not identify the Snack ID.
- [ ] Fully close and reopen Expo Go to verify screenshot restoration.
- [ ] Exercise image replacement and deletion on the current v0.5.6 candidate.
- [ ] Run controlled real-chart comparisons: baseline image, same image with horizontal colored overlay, and same image with diagonal colored overlay.
- [ ] Compare each candidate box against manually labelled candle bodies/wicks; measure false positives and missed candles.
- [ ] Review tall candle-shape candidates and broad chart-region candidates in original-image coordinates.
- [ ] Run full repository `npm test` and Expo iOS export; prior isolated Screenshot Vision harness result (16/16) does not replace these checks.

**Status:** iPhone runtime smoke = passed for the visible flow; real-image analysis = executed, quality not validated; full physical-device verification = pending; v0.5.6 acceptance and promotion = not granted. No application code changed by this test. `main` remains unchanged.
 
---

## TEST-0033 — v0.5.6 inline Snack URL method (blocked by URL length)

**Date:** 2026-12-26  
**Branch:** `candidate/v0.5.6-candle-line-interference-fix`  
**App/package:** 0.5.6; iOS build 22; Expo SDK 58.

- [x] Re-read the official Snack URL parameter documentation: `files` accepts a URL-encoded JSON object containing multiple inline `CODE` files.
- [x] Retrieved the six exact source files from the current v0.5.6 candidate branch and constructed the inline files URL with the exact dependency list and SDK version.
- [x] Calculated the complete generated URL length: 121,698 characters.
- [x] Checked the delivery constraint: `snack.expo.dev` is served via Cloudflare; Cloudflare documents a 32 KB URI limit and returns 414 for longer request URIs.
- [ ] URL opened as a working Snack editor draft.
- [ ] Persistent Snack ID/direct URL obtained.
- [ ] Candidate opened in Expo Go or tested on physical iPhone.

**Result:** the inline `files` route cannot be used for the current six-file source set as one URL because the encoded request exceeds the hosting edge's documented limit. The oversized address was not sent as a purported working test link.

**Historical correction:** the first successful published Snack recorded in TEST-0006 (v0.3.2) was created using `Snack.saveAsync({ ignoreUser: true })`; the journal does not record the inline-query method for that publication.

Direct `Snack.saveAsync` remains blocked by unavailable `api.expo.dev` DNS in this execution environment. No Runner was used. No app code/version or `main` change; no candidate promotion.

---

## TEST-0032 — v0.5.6 direct Expo Snack publication attempt (blocked before save)

**Date:** 2026-12-26  
**Branch:** `candidate/v0.5.6-candle-line-interference-fix`  
**Candidate source:** current v0.5.6 application source on the branch; app/package 0.5.6; iOS build 22; Expo SDK 58.

### Preparation review
- [x] Re-read the exact candidate `App.js` and its imports.
- [x] Identified the six required Snack source files: App.js, screenshotObservation.js, screenshotVisionCore.js, screenshotVisionRuntime.js, screenshotStorage.js and screenshotBase64StorageCore.js.
- [x] Inspected package manifest and recorded the five required non-runtime dependencies and versions.
- [x] Checked current official Expo Snack documentation for multi-file projects and persistent Snack saving.

### Publication result — BLOCKED
- [x] Attempted to reach the Expo publishing API from the available execution environment.
- [x] Environment result: DNS failure, `Could not resolve host: api.expo.dev`.
- [ ] Snack SDK `saveAsync()` completed.
- [ ] Snack ID / direct URL returned.
- [ ] v0.5.6 opened in Expo Go on physical iPhone.
- [ ] User-exercised device check and acceptance recorded.

**Boundary:** A Snack URL with editor query parameters is not treated as an equivalent substitute for a persistent, published, version-specific Snack link; it was not sent as a purported Expo Go handoff. GitHub Actions Runner was not used. No older Snack URL was reused.

**Status:** v0.5.6 source is prepared for Snack, but publication is blocked by unavailable outbound Expo connectivity in this session. Physical-device verification remains pending. No app code/version or `main` change.

## TEST-0031 — v0.5.6 Snack publication retry (failed before steps; device test not available)

**Date:** 2026-12-26  
**Branch:** `candidate/v0.5.6-candle-line-interference-fix`  
**App/package:** 0.5.6; iOS build 22  
**Workflow:** [GitHub Actions run 51920850632](https://github.com/Yull-77/Binary-Intelligence/actions/runs/51920850632)

### Retry result
- [x] Requested a rerun of the current failed `validate-and-publish` job (latest job id returned: `160529761329`).
- [x] GitHub accepted the rerun request.
- [x] Latest job result: `completed / failure`; the returned step list is empty (`steps=[]`) and no job log artifact was available.
- [ ] Dependency installation, full `npm test`, Expo iOS export, Snack dependency resolution and Snack publication did not execute.
- [ ] No exact v0.5.6 Snack URL was produced.
- [ ] Physical iPhone / Expo Go testing of v0.5.6 remains pending.

**Interpretation:** this retry did not reach application validation or Snack publishing. The result is an Actions job/runner infrastructure block, not a failing app test. The previously recorded `runner_id=0` / empty-runner failure remains the known cause from the earlier attempt; the retry exposed no new code-level failure.

**Status:** v0.5.6 remains implemented but not fully validated; Snack publication and device verification are blocked/pending. Do not use the older v0.4.7 Snack URL as a substitute.

## TEST-0030 — v0.5.6 Screenshot Vision core regression cases (isolated harness 16/16; repository CI blocked)

**Date:** 2026-12-26  
**Branch:** `candidate/v0.5.6-candle-line-interference-fix`  
**Source commit:** `839c91200053adc03bb47e10eb143cba8387c41e`  
**Workflow version-guard correction:** `6ae3839c381de1e11cfe4a8796c431e31a86b087`

### Exact Screenshot Vision test file in isolated compatibility harness
- [x] Loaded the current `screenshotVisionCore.js` source and the exact `screenshotVisionCore.test.js` contents from the candidate branch.
- [x] Executed all 16 synchronous test definitions through an isolated JavaScript harness implementing the test registration and strict assertion methods used by this test file.
- [x] Result: **16 passed, 0 failed**.
- [x] The three new line-interference tests passed: horizontal overlay, diagonal overlay, and line-only negative case.

**Important boundary:** this was not the repository's `node --test` process or full `npm test` command. It did not run tests from storage, observation, or version modules. It is a focused test-file compatibility execution only.

### GitHub Actions infrastructure — BLOCKED
- Corrected v0.5.6 workflow version/build guard matches package/Expo 0.5.6 and iOS build 22.
- Publish run `51920850632`, job `160527483036`: failed before first step with `runner_id=0`, empty runner name, zero steps.
- No repository `npm test`, Expo iOS export, Snack dependency resolution or Snack publication step executed in GitHub Actions.
- Physical iPhone/Expo Go and labelled real-chart validation remain pending.

**Status:** focused Screenshot Vision test file passed in the isolated harness; full repository test/build/publication and device verification remain unverified/blocked.

## TEST-0029 — v0.5.6 candle line-interference regression (source smoke passed; full validation pending)

**Date:** 2026-12-26  
**Branch:** `candidate/v0.5.6-candle-line-interference-fix`  
**Baseline:** v0.5.5 at 29b5b9e774845e855eee4c0b8cfa49f46ec39f5f.  
**App/package:** 0.5.6; iOS build 22; Expo SDK 58.

### Focused source smoke — PASS for listed synthetic scenarios
- [x] Baseline colored candle fixture: 4 unconfirmed candidates.
- [x] Horizontal colored overlay, 1-sample thickness: 4 candidates retained.
- [x] Horizontal colored overlay, 3-sample thickness: 4 candidates retained.
- [x] Horizontal colored overlay, 4-sample thickness: 4 candidates retained.
- [x] Diagonal colored overlay: 4 candidates retained.
- [x] Horizontal colored line without candle bodies: 0 candidates.
- [x] Candidate recognition confidence and direction remain null; trade output remains disabled.

These checks loaded the actual updated core source in an isolated JavaScript runtime. They are not the repository Node test suite.

### Required remaining checks
- [ ] Run `npm test` (now with the duplicate test path removed).
- [ ] Run Expo iOS export and Snack dependency validation/publication.
- [ ] Open the exact v0.5.6 Snack in Expo Go on the physical iPhone.
- [ ] Review real chart screenshots with overlays/indicators and monochrome/hollow candle styles.
- [ ] Measure real labelled-set false positives and missed candidates.
- [ ] Check coordinates, runtime latency, memory and screenshot persistence regression.

**Status:** Implemented; focused synthetic source smoke passed; full automated and device validation pending.
GitHub Actions runner allocation remains a separate infrastructure issue. No pass is claimed for commands that have not executed.

## TEST-0028 — v0.5.5 isolated Screenshot Vision smoke and runner allocation block

**Date:** 2026-12-26  
**Branch:** `candidate/v0.5.5-candle-shape-candidates`  
**Source commit:** `c5f3f6f8923a28c046179d8bc7984a65dcf12dd4`  
**Workflow correction commit:** `77afdf03e7b0b69d6b56c5e2d5ee7ad0f4c93f85`

### Isolated source smoke — PASS for the listed scenarios only
The actual `screenshotVisionCore.js` source was loaded and evaluated in an isolated JavaScript runtime. The source parsed successfully. Synthetic raster checks produced:
- Colored candle-like chart fixture: chart-region geometry candidate found; 4 candle-shape candidates emitted.
- Candidate metadata: `candidate_only`, `confidence: null`, `direction: null`, `directionStatus: unknown`.
- Monochrome grid fixture: chart-region geometry candidate found; 0 candle-shape candidates emitted.
- Non-chart texture fixture: no chart-region proposal; candle-shape status `unavailable_no_chart_region_candidate`.
- Trade output remained `disabled`; BUY and SELL remained null.

This was a focused source-level smoke harness. It was **not** the repository's `node --test` suite, Expo export, Snack publication, or a physical-device test.

### GitHub Actions infrastructure result — BLOCKED before execution
- Mobile candidate validation run `51919845675`, job `160524269768`: `ubuntu-latest`, `runner_id=0`, empty runner name, zero steps; failed before checkout/test execution.
- v0.5.5 publish workflow run `51919946642`, job `160524587738`: `ubuntu-latest`, `runner_id=0`, empty runner name, zero steps; failed before checkout, tests, iOS export, or Snack publication.
- Related runs `51919844160` and `51919945253` also failed without jobs.

**Conclusion:** the isolated geometry smoke scenarios above passed. Repository tests, platform export, Snack publication, and all physical-device checks remain pending/blocked; these Actions results are runner-allocation failures, not application-code test failures. No v0.5.5 Snack URL is available, so Expo Go device verification cannot yet begin.
## TEST-0027 — v0.5.5 RGB candle-shape candidates (validation pending)

**Date:** 2026-12-26  
**Branch:** `candidate/v0.5.5-candle-shape-candidates`  
**Baseline:** v0.5.4 at 2e42f0929fdf38cd8ed5db3074ad6a6615333780.  
**App/package:** 0.5.5; iOS build 21; Expo SDK 58.

### Added synthetic coverage
- [ ] Colored candle-like body with upper/lower extensions produces candidate-only geometry.
- [ ] Candidate body and full-shape bounds map into original-image pixels.
- [ ] Direction and recognition confidence remain null.
- [ ] Monochrome grid/line image does not produce color-based candle candidates.
- [ ] No chart-region candidate produces no candle-shape candidates.
- [ ] BUY/SELL fields remain disabled and both analytical engines remain disconnected.

### Automated and Expo checks
- [ ] Run the new Screenshot Vision synthetic tests.
- [ ] Run the full mobile unit suite.
- [ ] Run Expo dependency validation and iOS export.
- [ ] Publish the exact v0.5.5 source to a new Snack; do not reuse a previous-version Snack.
- [ ] Open that exact v0.5.5 Snack in Expo Go on the physical iPhone.
- [ ] Inspect multiple real chart screenshots with different candle colors and zoom levels.
- [ ] Inspect a non-chart image and a monochrome/hollow-candle chart.
- [ ] Compare detections with manual labels; measure missed candles and false candidates.
- [ ] Check runtime latency, memory behavior, screenshot persistence regression, and visible candidate coordinate alignment.
- [ ] Confirm no direction, OHLC, chart axes, labels, indicators, instrument/timeframe, or trading instructions are inferred.

**Status:** Implemented, not verified. No repository test command or physical-device run is claimed in this record. GitHub runner allocation is a separate infrastructure constraint; an Expo Go session will not replace automated test/export checks.

## TEST-0020 — v0.5.0 Stage 3.2 chart-region geometry candidate proposals

Branch: candidate/v0.5.0-chart-region-candidates; baseline: c631b4d27fe33fa66d76cc3f7fafb681b2473d6b.

- [ ] Pure vision-core tests, including synthetic chart-like region and full-frame-noise rejection.
- [ ] Full mobile unit suite.
- [ ] Expo iOS export.
- [ ] Snack dependency resolution/publication.
- [ ] Physical iPhone JPEG decode and candidate coordinate inspection against the original screenshot.
- [ ] Labelled real chart and non-chart screenshots; measure proposal coverage and false-candidate rate.
- [ ] Stage 2 screenshot save/restore/replace/clear regression.
- [ ] Confirm all chart candidates remain unconfirmed and no trade signals are exposed.

Prior v0.4.9 validation attempts: GitHub run 51896373474 and 51896373385 both terminated before job runner assignment (runner_id=0; no runner name, no workflow steps, no downloadable logs). This does not establish that npm tests or Expo export failed; those commands did not run. Re-run was accepted by GitHub but runner allocation failed again. Code/build status remains unverified.

Physical-device validation: NOT STARTED for v0.5.0.
## TEST-0019 — v0.4.9 Stage 3.1 decoder correction

Branch: candidate/v0.4.9-purejs-jpeg-pixel-decoder; base: 92a86c27a1caa9d4b079d3db4e164892895a7a42.

- [ ] Full mobile test suite.
- [ ] Expo iOS export.
- [ ] Snack dependency resolution/publication.
- [ ] Physical iPhone JPEG decode and memory/latency.
- [ ] Chart/non-chart samples; candidate coordinate inspection.
- [ ] Persistence lifecycle and clear guard regression.
- [ ] Confirm no chart/candle/OHLC claims or trade signals.

## TEST-0018 — v0.4.8 Stage 3.1 Screenshot Vision pixel foundation

**Date:** 2026-12-26  
**Branch:** candidate/v0.4.8-screenshot-vision-pixel-foundation  
**Base commit:** 1b2107ad62a09410119590cb42f8fd9d37a2586a

### Automated tests
- [ ] Vision core unit tests pass.
- [ ] Full mobile suite passes.
- [ ] Expo iOS JavaScript export passes.
- [ ] Snack dependency-state validation and publication pass.

### Physical iPhone / Expo Go
- [ ] v0.4.8 opens without module errors.
- [ ] Known chart screenshot passes ImageManipulator and Skia pixel decoding.
- [ ] Pixel metrics render.
- [ ] Candidate boxes are inspected against the real chart boundaries, while remaining candidate-only.
- [ ] A non-chart photograph is not labeled as a chart.
- [ ] The previous 2268 × 4032 source image completes bounded decode without memory failure.
- [ ] Stage 2 save/restore/replace/clear behavior remains unchanged.

### Semantic boundaries
- [ ] No chart/candle/OHLC/scale/label/indicator/instrument/timeframe output is fabricated.
- [ ] No BUY/SELL/WAIT fields are enabled.
- [ ] Neither analytical engine is imported or modified.
- [ ] No screenshot pixels are stored in GitHub or uploaded to a remote service.

Pure tests cover deterministic math only. They do not establish native Skia decoding or recognition usefulness on a physical iPhone.

## TEST-0017 — v0.4.7 deletion persists after full Expo Go restart

**Date:** 2026-12-26  
**Branch:** candidate/v0.4.7-asyncstorage-base64-screenshot  
**App version:** 0.4.7  
**Device:** user's physical iPhone; Expo Go / published v0.4.7 Snack  
**Evidence:** two user-provided screenshots, one immediately after removal and one after reopening.

### Steps and results

1. [x] Pressed «Убрать скриншот». App showed: «Скриншот удалён из приложения и локального хранилища.»
2. [x] The screenshot preview and file metadata disappeared; the empty-state picker screen was displayed.
3. [x] Fully closed Expo Go and reopened the same v0.4.7 Snack.
4. [x] The image remained absent. App showed: «Сохранённого скриншота пока нет.»
5. [x] No FileSystem error or app startup failure appeared.

**Result: PASS.** The removal of the active screenshot reference and local screenshot data persists across a full Expo Go process restart on the tested iPhone.

This completes the primary physical-device screenshot lifecycle for v0.4.7:
- select and preview;
- save and verify;
- close/reopen and restore;
- replace with a different image and restore the replacement;
- clear and verify absence after close/reopen.

### Stage 2 supporting foundation

- [x] Local analysis-history storage scaffold exists with list/append/remove/clear operations and versioned record validation.
- [x] Analysis-history storage tests are included in the 29-test mobile suite.
- [x] Expo SDK 58 dependency configuration, iOS JavaScript export and physical ImagePicker flow were checked.
- [x] The 4.86 MB / 2268 × 4032 JPEG passed the basic save/restore smoke test.

Limit: the history store is prepared but remains empty until later analysis stages generate records. No screenshot recognition or engine integration is claimed. Maximum image size, low-storage behavior and memory-pressure limits were not established.

TEST-0016's earlier "clear pending" note is superseded by this dated device result; its original chronology is retained.
## TEST-0016 — v0.4.7 AsyncStorage Base64 screenshot persistence (pending CI/device)

**Date:** 2026-12-26  
**Branch:** candidate/v0.4.7-asyncstorage-base64-screenshot  
**Base commit:** 2d946ee117b25a8fb3e7da5c900dd5f98e13cbea

### User-reported v0.4.6 result

The user opened v0.4.6 on a physical iPhone and again received Unable to resolve module 'expo-file-system.js'; the app UI did not start.

### v0.4.7 design

- App removes the expo-file-system import and package dependency.
- ImagePicker returns JPEG Base64; preview uses the documented JPEG data URI.
- AsyncStorage stores the Base64 string and metadata.
- Two-slot replacement verifies the staged record and active pointer before clearing the inactive slot.
- Local isolated storage-core test command: node --test screenshotBase64StorageCore.test.js.
- Local isolated result: 9 tests passed, 0 failed.

### Required CI and physical-device verification

- [x] Full mobile unit suite passes — 29 passed, 0 failed; workflow 51849035308.
- [x] Expo iOS JavaScript export passes — 606 modules; workflow 51849035308.
- [x] Snack state confirms ImagePicker external bundle and AsyncStorage SDK58 runtime module; FileSystem absent.
- [x] Snack source saves successfully — workflow 51849035333; https://snack.expo.dev/ZREfpHM3vs9GOETd7ieqQ.
### Physical iPhone / Expo Go — first-session evidence (user screenshots, 2026-12-26)

- [x] v0.4.7 UI opened on the iPhone; the previous red FileSystem module-resolution error is absent.
- [x] ImagePicker selection and in-app preview are displayed.
- [x] The selected image is reported as JPEG, 1170 × 2532 px, 1.42 MB.
- [x] The app displayed its successful local-save confirmation. In v0.4.7 this confirmation is only set after the storage core writes the Base64 record, reads it back, verifies it and confirms the active-slot pointer within the current session.
- [x] Force-close Expo Go completely and reopen v0.4.7; the previous screenshot reappeared automatically without selecting it again. User-provided iPhone evidence, 2026-12-26.
- [x] Replace the screenshot with a different image, fully close/reopen Expo Go, and confirm the new screenshot restores. User-provided iPhone evidence, 2026-12-26: new record `chart-1798233846483.jpg`, JPEG, 2268 × 4032 px, 4.86 MB; after restart the same image, filename and dimensions returned with the "Сохранённый скриншот восстановлен из памяти приложения." status.
- [ ] Clear the screenshot, force-close/reopen, and confirm it stays absent.
- [x] Larger-image smoke test: the 4.86 MB / 2268 × 4032 JPEG was saved and restored after a full restart. This confirms this sample size only; maximum size, low-storage and memory limits are not established.

Current result: startup, picker, preview, current-session save/read-back, restore after a full Expo Go close/reopen, replacement with a different image followed by full-restart restore, and a 4.86 MB large-image smoke test are confirmed on the iPhone. Clear across a full restart remains pending. The displayed content was used to test intake/storage only; chart recognition is not implemented.

The isolated in-memory core tests do not prove AsyncStorage persistence or Expo Go runtime. Do not close KI-0001/KI-0002 until physical-device evidence is recorded.

## TEST-0015 — v0.4.6 registered SDK 58 dependency manifest (pending)

**Date:** 2026-12-26  
**Branch:** `candidate/v0.4.6-snack-preloaded-dependency-manifest`  
**Base commit:** `c05199c1984eacba237079b455a5dfbd898c68c8`

### User-reported v0.4.5 result

The user opened the v0.4.5 Snack on a physical iPhone. Expo Go reported `Unable to resolve module 'expo-file-system.js'` during evaluation of `src/storage/screenshotStorage.js`. The app did not reach its UI.

### Root cause

Snack SDK source inspection showed that SDK 58 marks FileSystem and AsyncStorage as preloaded/bundled and skips external resolution for them. Its save payload still serializes dependencies from Snack SDK state. v0.4.5 omitted these entries, leaving app imports undeclared in the saved Snack manifest.

### v0.4.6 verification

- [x] Exact entries exist in Snack SDK state: ImagePicker 58.0.10, FileSystem 58.0.18, AsyncStorage 2.2.0.
- [x] ImagePicker external bundle handle is present.
- [x] FileSystem and AsyncStorage are manifest entries with no external bundle handles.
- [x] No missing peer dependencies or dependency errors were reported.
- [x] Snack source save succeeded: https://snack.expo.dev/AL8-CFcItJXsJPF6ttdCj (workflow 51847684556).
- [x] Mobile unit tests pass — 20 passed, 0 failed; workflow 51847684339.
- [x] Expo iOS JavaScript export passes — 625 modules; workflow 51847684339.
- [ ] Physical iPhone opens v0.4.6 without module-resolution errors.
- [ ] Photos picker, screenshot save/preview, full restart restore, replacement and clear pass.

A passing CI export or Snack save is not physical-device verification. Append evidence after actual workflow/device results are available.

## TEST-0014 — v0.4.5 SDK58 Snack preloaded module correction

**Date:** 2026-12-26  
**Branch:** `candidate/v0.4.5-snack-preloaded-expo-modules`  
**Base:** `candidate/v0.4.4-snackager-prebundle-verification`.

### User-reported runtime failure

The user shared iPhone screenshots of a red Snack runtime error:
`Unable to fetch module expo-file-system@~58.0.18 for ios`.

The stack reached `src/storage/screenshotStorage.js` while evaluating `App.js`; the UI never started.

### Root-cause evidence

- Expo SDK58 package manifest confirms `expo-file-system` version 58.0.18.
- Official Snack SDK58 module map lists both FileSystem and AsyncStorage as preloaded/bundled modules.
- Snack SDK's resolver does not create an external package bundle handle for a preloaded module.
- v0.4.2 had incorrectly listed the two preloaded modules as external dependencies.
- v0.4.4's required FileSystem handle check was therefore not valid; run 51845092851 failed because it treated an expected preloaded-module state as a failure.

### v0.4.5 checks

**Mobile workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51845711955  
**Result:** PASS.
- Dependencies installed.
- 20 tests passed, 0 failed.
- Expo iOS JavaScript export passed (625 modules).

**Snack workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51845521777  
**Result:** PASS.
- Snack SDK installed.
- `expo-image-picker@58.0.10` resolved with a pre-bundled handle.
- SDK58 FileSystem and AsyncStorage were left to the preloaded runtime.
- Snack source saveAsync passed.
- Published Snack: https://snack.expo.dev/hJzLRU_BEkrYYoBnASatx.

### Physical-device test still pending

The user must open the v0.4.5 Snack in Expo Go and verify:
1. The red FileSystem module-fetch error is gone.
2. The app displays its UI.
3. Photos permission and image picker work.
4. Screenshot selection and preview work.
5. Full app close/reopen restores the screenshot.
6. Replacement and clear work across a full app restart.

The Snack save/CI result is not a physical-device test. KI-0001 and KI-0002 remain open until the user confirms these steps.
## TEST-0013 — v0.4.2 final mobile validation result

**Date:** 2026-12-26  
**Branch:** `candidate/v0.4.2-persistent-screenshot`  
**Workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51843639960  
**Result:** PASS.

- Dependency installation: PASS.
- Unit tests: 20 passed, 0 failed.
- Expo iOS JavaScript bundle/export: PASS.
- Metro bundle size report: 625 modules.

The Snack publication run for the same candidate also passed: https://github.com/Yull-77/Binary-Intelligence/actions/runs/51843418221. Published Snack: https://snack.expo.dev/PvYwyVhk4HRybJMvPnLlH.

Physical iPhone / Expo Go runtime, Photos permission, local file persistence after full restart, replacement and clear remain NOT RUN. Automated checks do not establish device persistence.

## TEST-0012 — v0.4.2 corrected Snack publication and mobile verification

**Date:** 2026-12-26  
**Branch:** `candidate/v0.4.2-persistent-screenshot`  
**Base:** candidate/v0.4.1-persistent-screenshot.

Snack publication:
- Workflow: https://github.com/Yull-77/Binary-Intelligence/actions/runs/51843418221
- Result: PASS.
- Correct package-version assertion (0.4.2): PASS.
- Snack saveAsync: PASS.
- Explicit SDK 58 dependencies: expo-image-picker ~58.0.10, expo-file-system ~58.0.18, AsyncStorage 2.2.0.
- Snack: https://snack.expo.dev/PvYwyVhk4HRybJMvPnLlH.

Mobile validation:
- Workflow run: 51843639960.
- Status: pending final completion at time of entry.
- If successful, append the final conclusion and exact test count; do not infer it from the v0.4.0/v0.4.1 runs.

Physical-device checks:
- Expo Go runtime, photo picker, local save, full restart restore, replacement and clear: NOT RUN.

## TEST-0010 — v0.4.0 local screenshot persistence foundation

**Date:** 2026-12-26  
**Branch:** `candidate/v0.4.0-persistent-screenshot`  
**Baseline:** `candidate/v0.3.5-cocoapods-workspace-fix` at `d87f4146456ae104ab160b671346cabce45c93b3`.

### Automated mobile validation

**Workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51842224807  
**Run:** 51842224807  
**Result:** PASS.

- npm dependency installation: PASS.
- Unit tests: 20 passed, 0 failed.
- Expo iOS JavaScript bundle/export: PASS.
- Metro bundled 625 modules.

The test suite covered screenshot metadata, file extension and managed-path helpers, screenshot save/restore/replacement, failed metadata write preserving the previous screenshot, stale records, unsupported URI scheme, safe clearing, and analysis-history append/list/remove/clear/malformed-data handling.

### Snack source publication

**Workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51842336612  
**Run:** 51842336612  
**Result:** PASS.

- Snack SDK install: PASS.
- `saveAsync`: PASS.
- Explicitly supplied expo-file-system ~58.0.18 and @react-native-async-storage/async-storage 2.2.0.
- Snack: https://snack.expo.dev/Sk8NQvN54OihPTVzQKlee.

This confirms source publication only. It does not prove Snack runtime module resolution or iPhone filesystem behavior.

### Physical-device checks

All remain NOT RUN by developer:
- Open candidate in Expo Go on physical iPhone.
- Photos permission allow/deny.
- Select and preview a screenshot.
- Confirm saved file exists in app-private storage.
- Force-close app fully and reopen; verify restore.
- Replace screenshot; confirm new version restored.
- Clear screenshot; force-close/reopen and confirm no previous image returns.
- Large image and low-storage/interrupted-save behavior.

KI-0001 and KI-0002 remain open pending physical-device evidence.

## TEST-0009 — v0.3.4 workspace-selection failure and v0.3.5 correction

**Date:** 2026-12-25  
**Source branch:** `candidate/v0.3.4-ios-module-scan-fix`  
**Workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51825741156  
**Result:** UNIT TESTS / EXPO PREBUILD / WORKSPACE DISCOVERY PASSED; NATIVE BUILD FAILED.

The Xcode log showed:
- The selected workspace was `mobile/ios/BinaryIntelligence.xcodeproj/project.xcworkspace`.
- Xcode printed `Target 'BinaryIntelligence' in project 'BinaryIntelligence' (no dependencies)`.
- The Pods project was therefore excluded; generated Expo module maps were missing at compile time.
- `SWIFT_ENABLE_EXPLICIT_MODULES=NO` did not fix the actual root cause.

Follow-up:
- v0.3.5 was created with workspace discovery restricted to top-level `ios/*.xcworkspace`.
- It rejects a project-internal workspace and checks `contents.xcworkspacedata`.
- Retains the v0.3.4 explicit-modules compatibility setting as a harmless build setting.
- v0.3.5 build result: pending.

## TEST-0008 — v0.3.3 native iOS build failure and v0.3.4 fix attempt

**Date:** 2026-12-25  
**Source branch:** `candidate/v0.3.3-iphone-installer`  
**Commit:** `8ba528295d38a0fad92be942ef93893c1118d9f9`  
**Workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51825139277  
**Result:** UNIT TESTS AND EXPO PREBUILD PASSED; NATIVE XCODE BUILD FAILED.

Passed:
- Dependency installation.
- Existing unit tests.
- Expo configuration validation.
- Expo Prebuild and CocoaPods workspace generation.
- Xcode workspace/scheme detection.

Failure:
- Xcode 27 failed at Release compilation with Swift bridging header dependency scanning error:
  `module map file .../Release-iphoneos/EXConstants/EXConstants.modulemap not found`.
- IPA packaging and artifact upload were skipped.
- This is a build-system failure; it does not establish a runtime defect in the app code.

Follow-up:
- Created v0.3.4 as a separate candidate branch.
- Added `SWIFT_ENABLE_EXPLICIT_MODULES=NO` to the Xcode build invocation, a documented React Native workaround for builds using precompiled modules.
- v0.3.4 retry result: pending.
- Sideloadly signing/installation and physical iPhone checks: pending.

## TEST-0007 — v0.3.3 unsigned iPhone IPA workflow

**Date:** 2026-12-25  
**Branch:** `candidate/v0.3.3-iphone-installer`  
**Baseline commit:** `b3dde8ca6a251a1c535537fccbeb8a642745c972`  
**Workflow:** `.github/workflows/v0.3.3-iphone-ipa.yml`  
**Result at initial commit:** BUILD PENDING.

Planned checks:
- Install JavaScript dependencies and run existing unit tests.
- Validate Expo iOS bundle identifier and app version.
- Generate the native iOS project with `npx expo prebuild --platform ios --clean`.
- Compile Release for generic iOS with Xcode 27 and code signing disabled.
- Verify generated app metadata and executable.
- Package `Payload/*.app` into an unsigned `.ipa`, run `unzip -t`, and record SHA-256.
- Upload IPA, checksum, and Windows install guide as a 14-day workflow artifact.

Not verified:
- Sideloadly signing/installation with the user's Apple ID.
- First launch and iOS Photos permission on a physical iPhone.
- Screenshot selection, preview, and removal on the physical device.

The IPA is intentionally unsigned in CI. No Apple credentials are stored in GitHub. A successful CI build is not physical-device verification.

# Testing journal

Append-only test evidence. Include exact command, branch/commit, platform, environment, result, and limitations.

## TEST-0025 — v0.5.4 higher-resolution sampling grid

Branch: `candidate/v0.5.4-higher-resolution-vision-grid`; base commit: `a8f8f46002ab1c8e302d09d258d06f1bd796aca4`.

New checks, pending repository Node execution:
- A 473 × 1024 analysis raster defaults to gridWidth=473 and gridHeight=512.
- Sample count must equal 473 × 512 = 242,176.
- Existing max sampling side remains capped at 512 even if caller requests more.
- Version consistency: app/package 0.5.4, iOS build 20 and both UI labels.
- Full mobile unit suite and Expo iOS export.
- Snack dependency resolution/publication.
- Physical iPhone runtime/memory/latency and screenshot persistence regression.
- Compare candidate-line output at 256 vs 512 sampling against a labelled set of chart/non-chart screenshots.

Dimension calculation: old grid was 256 × 256 = 65,536; new portrait example is 473 × 512 = 242,176 (about 3.69× more samples). The arithmetic is deterministic; it is not a repository test result or a performance benchmark.


## TEST-0024 — 2026-12-26 GitHub-hosted runner allocation check (v0.5.3)

Candidate: `candidate/v0.5.3-line-response-band-fix`.

Mobile validation:
- Run: `51904003926`
- Job attempt 1: `160473796329`; attempt 2 after rerun: `160474579533`.
- Runner label: `ubuntu-latest`.
- Both attempts: `runner_id=0`, empty runner name, 0 steps, failed before checkout/install/test.

Snack publication:
- Run: `51904034682`
- Job attempt 1: `160473895899`; attempt 2 after rerun: `160474588769`.
- Runner label: `ubuntu-latest`.
- Both attempts: `runner_id=0`, empty runner name, 0 steps, failed before install/preflight/publication.

Run timestamps:
- Mobile created 2026-12-26 05:37:50 UTC; first job completed 05:37:58 UTC.
- Snack created 2026-12-26 05:38:09 UTC; first job completed 05:38:16 UTC.
- Rerun attempt 2 was also complete by 05:40:24 UTC.

GitHub Status API snapshot: `All Systems Operational`, no unresolved incidents, last updated 2026-12-26 03:14:16 UTC. This predates these runs. It does not prove the runner issue was global or account-specific.

Conclusion: the v0.5.3 test and Snack commands did not execute. This is not a test result and does not indicate application-code failure or success. Repository/account Actions settings and GitHub runner provisioning remain to be checked. See KI-0013.


## TEST-0023 — v0.5.3 line response-band thickness refinement

Branch: `candidate/v0.5.3-line-response-band-fix`; base commit: `39dd567e6740e6f39fa1c016ed5031bd1faa0627`.

Implemented assertions, pending actual Node test execution:
- For the synthetic two-sample horizontal/vertical grid, at least one candidate has `thicknessSamples === 2`.
- Final candidate thickness is 1–3 samples.
- Raw `responseBandSamples` is retained and not smaller than the output thickness.
- Candidate orientation, unconfirmed class, candidate-only status, null confidence and source pixel bounds remain checked.
- No-chart-region negative case remains checked.
- Full mobile suite and Expo iOS export.
- Snack dependency resolution/publication.
- Physical iPhone line candidate inspection and real chart/non-chart labelled-set evaluation.

Numeric design simulation: the synthetic grid's response bands produced two-sample horizontal/vertical runs after trimming. This does not count as execution of the repository's Node tests.


## TEST-0022 — v0.5.2 visual line primitive candidates

Branch: `candidate/v0.5.2-line-primitive-candidates`; base commit: `a9c587daa3ee3a1fb0ba5ec95045db43721abf33`.

Implemented checks, pending execution:
- Synthetic horizontal and vertical contrast-line candidates.
- Candidate status, null confidence, source pixel bounds and orientation assertions.
- Negative case when there is no chart-region geometry proposal.
- Recognition fields for grid lines and candle wicks remain null; trade signals remain disabled.
- Full mobile unit suite and Expo iOS export.
- Snack dependency resolution/publication.
- Physical iPhone line candidate review, Stage 2 persistence regression and labelled chart/non-chart sample review.

Prior runner state: v0.5.0 mobile and Snack jobs and their reruns returned runner_id=0 with empty steps. v0.5.1 mobile validation and its rerun likewise had no assigned runner. Those records are not source-code test results. Actual v0.5.2 command results will be added only after steps execute.


## TEST-0021 — v0.5.1 version synchronization and CI state

Branch: `candidate/v0.5.1-version-sync-fix`; base commit: `690870df42ef810c357e0e00c6f367d1ddf9b01c`.

- [ ] Version synchronization regression test.
- [ ] Full mobile unit suite.
- [ ] Expo iOS export.
- [ ] Snack dependency resolution/publication.
- [ ] Physical iPhone launch and v0.5.1 label inspection.
- [ ] Screenshot intake and Stage 2 persistence regression.
- [ ] Local Screenshot Vision decode and geometry-candidate review.

v0.5.0 CI evidence: mobile run 51898075594 (jobs 160454822304 / 160467919059) and Snack run 51898075651 (jobs 160454822361 / 160467926254). First attempts and reruns ended with `runner_id=0`, no runner name and empty steps. No npm install, unit test, Expo export or Snack preflight executed. This is a runner allocation blocker, not a failed test result.


## TEST-0006 — v0.3.2 automated validation and Snack publication

**Date:** 2026-12-25  
**Source branch:** `candidate/v0.3.2-expo-go-preview-fix`  
**App validation workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51822933941  
**Snack publication workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51823041987  
**Snack:** https://snack.expo.dev/VvDUWsq01ncuyfDKAMaxH  
**Result:** AUTOMATED CHECKS PASSED; PHYSICAL DEVICE CHECK PENDING.

App validation:
- Dependency installation: passed.
- Unit test step: passed.
- Expo iOS JavaScript export: passed.

Snack publication:
- Installed Snack SDK.
- Saved the v0.3.2 source with `saveAsync({ ignoreUser: true })`.
- Returned Snack ID `VvDUWsq01ncuyfDKAMaxH` and URL above.
- This path avoided waiting on the dependency-resolution `getStateAsync()` call that had hung in earlier diagnostics.

Not verified:
- Opening the Snack in Expo Go on a physical iPhone.
- iOS Photos permission and image picker interaction.
- Image preview/removal on the physical device.
- Screenshot persistence is intentionally not provided by this preview; the permanent-storage implementation remains v0.3.0.

The app and Snack source contain no connected analytics engine and do not generate BUY / SELL / WAIT signals.

## TEST-0005 — v0.3.2 Expo Go preview status correction

**Date:** 2026-12-25  
**Source branch:** `candidate/v0.3.2-expo-go-preview-fix`  
**Result:** IMPLEMENTED, NOT VERIFIED at the time of this entry.

- Corrected empty-state interpolation to display the current screenshot status.
- Version label and package version set to 0.3.2.
- FileSystem and AsyncStorage are absent from the preview dependency manifest.
- Unit tests and iOS export: pending dedicated CI workflow.
- Physical iPhone / Expo Go, picker permission, selection, preview, and remove flow: pending.
- Persistent storage is intentionally not part of v0.3.2; remains under v0.3.0.



## TEST-0048 result — v0.6.6 automated CI

Date: 2026-12-27
Tested code commit: 42d28074c94b3d2adf5462382a025f56b972ad70
Branch: candidate/v0.6.6-chart-region-monochrome-compat
GitHub Actions run: 52008067185

- Full mobile npm test suite: **72 passed, 0 failed** (Node.js 22.24.0).
- Expo SDK 58 iOS JavaScript export: **passed**.
- Dependency installation: passed.
- Snack direct publication/editor load: not verified.
- Physical iPhone re-scan of the chart screenshot: pending.
- Real screenshot chart-region/candle precision and false-positive rate: pending.
- Native OCR development build: pending; Expo Go remains without expo-ocr-kit native module.

The previous v0.6.5 failed run remains documented above and is not overwritten. v0.6.6 is an automated-checks-passed candidate, not device verified or promoted.
