## Super Vision Scanner v0.6.6 — neutral candle-band compatibility candidate (2026-12-27)

- Candidate branch: candidate/v0.6.6-chart-region-monochrome-compat; baseline: candidate/v0.6.5-chart-region-localization at 86d115d1aea78b8b5bc58aea6106502923db0441.
- Allows a chart-region candidate from at least three bright-neutral vertical components with four or more total vertical features, while preserving distinct-X and band-size gates. Mixed red/green and larger same-color clusters remain supported. Wide horizontal buttons are still rejected.
- Fixes the stale scanner processing-mode assertion and requires the monochrome fixture to produce four candles, eliminating the prior vacuous pass.
- v0.6.5 initial test run: 70 passed, 2 failed; both causes are recorded in TEST-0047. v0.6.6 CI passed: 72/72 Node tests and successful Expo SDK 58 iOS JavaScript export. Snack/device retest and real-image precision remain pending.
- Immutable snapshot: versions/v0.6.6/. Candidate only; v0.6.5, v0.6.4, main and approved working version unchanged.

---

## Super Vision Scanner v0.6.5 — chart-region localization candidate (2026-12-27)

- Candidate branch: candidate/v0.6.5-chart-region-localization; baseline: candidate/v0.6.4-aspect-preserving-sampling at 1bdce8fa6d4d2b7972b205af06c7b8b06e179362.
- Adds a chart-band proposal stage using clustered narrow vertical chromatic/bright-neutral structures and rejects broad horizontal UI controls from the feature set.
- Candle geometry is evaluated only inside the proposed chart band. If no region is found, candle search does not run over the full screenshot.
- Region and candle results remain candidate-only; no direction, OHLC, signals or entry decisions are produced.
- Synthetic coverage includes a chart with header and bottom trade buttons, a buttons-only negative case, and monochrome/colored candle geometry. Full suite/device accuracy remain pending.
- Immutable snapshot: versions/v0.6.5/. Candidate only; v0.6.4, main and approved working version unchanged.

---

## Super Vision Scanner v0.6.4 — aspect-preserving sampling candidate (2026-12-27)

- Candidate branch: candidate/v0.6.4-aspect-preserving-sampling; baseline: candidate/v0.6.3-independent-ocr-pipeline at b8d81b151aff583f29f21c1d265db7353ab9d4b7.
- Corrects independent width/height capping in both pixel/geometric scan pipelines. Portrait and landscape frames use one uniform scale factor while fitting the configured maximum side.
- Regression tests added for 473 × 1024 and 1024 × 473 frames in both scanners.
- App/package version: 0.6.4; iOS build 27. Test execution, Expo export, Snack and physical iPhone retest remain pending.
- Immutable snapshot: versions/v0.6.4/. Candidate only; v0.6.3, main and approved working version unchanged.

---

## Super Vision Scanner v0.6.3 — independent OCR pipeline candidate (2026-12-27)

- Candidate branch: candidate/v0.6.3-independent-ocr-pipeline; baseline: candidate/v0.6.2-on-device-ocr-and-label-mapping at 07424bbe646925e3498baa0eec9edec93c839b6c.
- Separates the native OCR task from the full-frame pixel/geometric scanner. The visual pass no longer waits for OCR.
- OCR status and results update independently; an older OCR task cannot overwrite a newer screenshot's output.
- Four isolated Node.js 22.16.0 tests passed for asynchronous completion, error isolation, stale-task suppression and input validation.
- Full repository tests, Expo SDK 58 prebuild/native build, Snack/Expo Go fallback, native OCR runtime and physical iPhone verification remain pending.
- Immutable snapshot: versions/v0.6.3/. Candidate only; main and approved working version unchanged.

---

## Super Vision Scanner v0.6.2 — native OCR candidate status (2026-12-27)

- Candidate branch: candidate/v0.6.2-on-device-ocr-and-label-mapping; baseline: candidate/v0.6.1-candlestick-geometry-recognition at 0bb3bb8c3314b165f30c2b4608b9c0df3b532f18.
- Adds optional local OCR through expo-ocr-kit 0.1.4: Apple Vision on iOS, Google ML Kit on Android.
- Text results carry source-image pixel bounds, normalized coordinates, provenance and unverified status.
- Numeric edge labels, bottom time/date strings, timeframe patterns, symbol-like text and indicator labels are candidate classifications only.
- Native OCR is not available in Expo Go. The app explicitly reports this and preserves the existing pixel/geometric scan; development-build OCR verification remains pending.
- Automated tests, Expo export/prebuild, native iPhone build, real screenshot accuracy and device verification remain pending.
- Immutable snapshot: versions/v0.6.2/. Candidate only; main and approved working version unchanged.

---

## Super Vision Scanner v0.6.1 — candle geometry candidate status (2026-12-27)

- Candidate branch: candidate/v0.6.1-candlestick-geometry-recognition; baseline: candidate/v0.6.0-super-vision-scanner-foundation at 99fa960f080d5b0d278e6d007c380c46876c4da8.
- Added full-frame geometry proposals for candle bodies and possible upper/lower wick extensions.
- Filled, monochrome and hollow/outline fixture candles are represented separately; source coordinates map back to the original screenshot.
- Candidate output remains unconfirmed. Direction and OHLC are not inferred; no trade analysis is present in the scanner.
- Source-level synthetic tests: 9/9 passed. One 512 × 512 synthetic scan: 487 ms in isolated V8; not an iPhone benchmark.
- OCR, chart-region confirmation, time/price scale reading, indicator recognition, instrument/timeframe, real-chart labelled validation, Expo export and physical device verification remain pending.
- Immutable snapshot: versions/v0.6.1/. Candidate only; main and approved working version unchanged.

---

## Super Vision Scanner v0.6.0 — candidate status (2026-12-27)

- Candidate branch: candidate/v0.6.0-super-vision-scanner-foundation; baseline: candidate/v0.5.6-candle-line-interference-fix at 142f2a463abff7eaa802ad5efa1300983c860331.
- Purpose: independent visual perception only. No market interpretation, trade direction, signals or entry selection inside the scanner.
- Implemented foundation: full-frame uniform scan; 16/32/64 tile pyramid; chromatic connected-component candidates; horizontal/vertical line fragments; text-like region candidates; geometric relationships; source-coordinate mapping.
- App displays scan coverage, sample grid, candidate counts, scale activity and top chromatic components.
- OCR and semantic recognition of candles, wicks, axes, indicators, labels, instrument and timeframe: not implemented.
- Synthetic V8 checks: 5/5 passed. Repository Node suite, Expo export, Snack and physical iPhone verification: pending.
- Immutable snapshot: versions/v0.6.0/. Candidate only; main and approved working version unchanged.

---

## Full-resolution baseline result — 2026-12-26

- User's iPhone run of the 1170 × 1217 chart completed at 984 × 1024 analysis resolution and 512 × 512 sampling grid.
- Metrics: contrast 19/255; edge activity 2.6%; mean luminance 39.13/255.
- Output: 2 unconfirmed chart-region candidates, 25 unconfirmed candle-shape candidates, 0 horizontal/vertical straight-line candidates, and 3 unconfirmed visual-detail regions.
- This is a positive baseline compared with the 404 × 419 preview runs, which returned zero candle candidates. The controlled overlay comparison can now continue.
- The 25 results are not 25 confirmed candles. Several displayed full-shape boxes are unusually tall (243, 326 and 376 px), suggesting possible merged structures and requiring manual coordinate validation.
- The app-imported JPEG is reported as 474.7 KB; the visually matching chat-uploaded original is 220,218 bytes. Exact byte/pixel identity is not established. A corrected v2 test archive has been created; verify its baseline once before H1.
- See TEST-0041. No app code changed; no promotion.

---

## Controlled line-interference test set — all five runs completed (2026-12-26)

- Baseline, H1, H3, H4 and D3 were all opened and analyzed on the iPhone in v0.5.6 using the same 404 × 419 reduced preview crop.
- All five runs returned 0 chart-region candidates, 0 candle-shape candidates and H=0/V=0 straight-line candidates.
- Pixel metrics changed modestly with the overlays; D3 returned contrast 20/255, edge activity 3.2%, mean luminance 39.68/255, and one visual-detail candidate (full image only).
- **Conclusion: the controlled preview set does not validate line-interference suppression or candle preservation.** The baseline itself did not detect any chart/candle candidates, creating a zero-detection floor. D3's visual-detail count dropping from 2 to 1 is not a confirmed recognition result.
- All images are only 404 × 419; short side is below the app's 480 px review threshold. The original 1170 × 1217 chart was not available in the uploaded files.
- Next required evidence: original/high-resolution chart and a baseline that returns measurable candle candidates, followed by identical controlled overlays and labelled geometry comparison. See TEST-0036 through TEST-0040.
- No app code changed; no promotion.

---

## Controlled test — H4 result received (2026-12-26)

- H4 (4 px magenta horizontal stroke) ran at 404 × 419; contrast 20/255, edge activity 3.1%, mean luminance 38.85/255.
- App returned 0 chart-region candidates, 0 H/V line candidates, 0 candle-shape candidates and 2 visual-detail candidates. Second detail region remained X=336,Y=139,68×140.
- Baseline, H1, H3 and H4 all returned zero chart and candle candidates; therefore H4 cannot prove successful line suppression or candle preservation.
- D3 remains pending; full-resolution positive baseline remains necessary. See TEST-0039.

---

## Controlled test — H3 result received (2026-12-26)

- H3 (3 px magenta horizontal stroke) ran at 404 × 419; contrast 19/255, edge activity 3.1%, mean luminance 38.78/255.
- App returned 0 chart-region candidates, 0 H/V line candidates, 0 candle-shape candidates and 2 visual-detail candidates. Second detail region: X=336,Y=139,68×140, compared with X=336,Y=209,68×70 for baseline and H1.
- Baseline and H1 also returned 0 chart-region and candle-shape candidates, so H3's zero-to-zero result does not prove line suppression or candle preservation.
- H4 and D3 remain pending; full-resolution positive baseline remains necessary. See TEST-0038.

---

## Controlled test — H1 result received (2026-12-26)

- H1 (1 px magenta horizontal stroke) ran at 404 × 419; contrast 19/255, edge activity 3.1%, mean luminance 38.64/255.
- App returned 0 chart-region candidates, 0 H/V line candidates, 0 candle-shape candidates and 2 visual-detail candidates.
- Compared with baseline: edge activity +0.2 percentage points; mean luminance +0.07; all candidate counts unchanged.
- The line is visible in the uploaded image but no horizontal-line candidate was reported. Since baseline already returned zero chart/candle candidates, this zero-to-zero outcome cannot prove successful suppression or candle preservation. See TEST-0037.
- H3, H4 and D3 remain pending. Full-resolution baseline remains necessary.

---

## Controlled test — baseline result received (2026-12-26)

- Baseline preview crop (404 × 419): analysis completed; contrast 19/255, edge activity 2.9%, mean luminance 38.57/255.
- Baseline returned 0 chart-region candidates and 0 candle-shape candidates, despite visible candle bars in the chart image; H=0/V=0. Two visual-detail regions were reported.
- Since the baseline produces no candle candidates, candidate-retention comparison on the reduced image has a floor-effect limitation. Overlay runs remain useful for exploratory comparison only.
- The input triggered the low-resolution flag (short side <480 px). Full-resolution 1170 × 1217 source remains required for meaningful validation. See TEST-0036.

---

## Controlled v0.5.6 line-interference test preparation — 2026-12-26

- Prepared one baseline and four overlay variants from the only currently available chart preview crop (404 × 419); the full original chart image 1170 × 1217 is not available in the uploaded files.
- Inputs cover horizontal magenta strokes at 1, 3 and 4 px and a diagonal cyan stroke at 3 px. Each variant is pixel-identical to the same baseline except for its designed overlay.
- The set is attached in the conversation as `Binary_Intelligence_v0.5.6_controlled_test_set.zip`; no chart data was committed to GitHub.
- Device execution in the v0.5.6 app is pending. This is a preliminary low-resolution test only; final validation requires the full original chart image. See TEST-0035.

---

## Latest v0.5.6 iPhone test update — 2026-12-26

- User-provided iPhone screenshots show the v0.5.6 app rendering, loading a 1170 × 1217 JPEG and completing one pixel-analysis pass on a 984 × 1024 raster with a 512 × 512 grid.
- UI report: 2 unconfirmed chart-region candidates, 3 visual-detail candidates, 21 unconfirmed candle-shape candidates, straight-line candidates H=0/V=0. Direction is unknown; both analytical engines remain disconnected; no trade decision is produced.
- **Partial pass:** app runtime and one real-image analysis are evidenced. Recognition accuracy and the v0.5.6 line-interference correction are not yet validated on a labelled real chart or a controlled overlay comparison. Some candidate geometry appears too tall and chart-region proposals are broad; see TEST-0034.
- Screenshot local-save success is displayed, but close/reopen persistence, replacement and deletion on this exact candidate remain pending.
- Persistent Snack ID/direct share URL is not visible in the supplied evidence and remains unrecorded. The import mirror `snackpreview056` points to exact application blobs from source commit `c2f303d65710a40eeaa1dc1ef2871651f89886d4`.
- No app code changed; no promotion. Full `npm test`, Expo export, labelled-image evaluation and complete device acceptance remain pending.

---

## v0.5.6 Snack publication status — 2026-12-26

- Exact source set fetched from the candidate branch: six code files; SDK 58 and dependencies identified.
- Direct SDK save remains blocked by DNS resolution to `api.expo.dev`.
- The documented inline `files` query was assembled, but its 121,698-character URL exceeds Cloudflare's documented 32 KB URI ceiling; no working draft/persistent Snack URL was created.
- The first successful v0.3.2 publication is journaled as `Snack.saveAsync({ ignoreUser: true })`; earlier conversational attribution to inline `files` was incorrect.
- v0.5.6 remains unlaunched in Expo Go and not device-verified; no Runner, no app-code changes and no promotion.

# Binary Intelligence — master journal

Last updated: 2026-12-26

## Current development candidate — v0.5.6 candle line-interference correction

- Branch: `candidate/v0.5.6-candle-line-interference-fix`
- Base: v0.5.5 at 29b5b9e774845e855eee4c0b8cfa49f46ec39f5f.
- App/package: 0.5.6; iOS build 22; Expo SDK 58.
- Corrects candle-candidate false negatives caused by long horizontal colored lines and thin diagonal overlays. Long horizontal strokes are removed from the column-support mask; candidate columns require 3 vertically continuous chromatic samples.
- Source color samples remain intact. Candidate body/full-shape geometry, source coordinates, null confidence/direction and candidate-only semantics are preserved.
- Regression fixtures cover horizontal overlays of 1/3/4 samples, diagonal overlays, and a horizontal colored line without candle bodies.
- Focused source-level smoke: baseline=4, horizontal overlay thickness 1/3/4=4 each, diagonal overlay=4, horizontal-line-only=0. The exact Screenshot Vision core test file passed in an isolated JavaScript compatibility harness (16/16); this is not native Node/full npm test. GitHub workflow run 51920850632 remains blocked before steps by runner_id=0; full npm test, Expo export, Snack and physical-device verification remain pending.
- Direct Expo Snack publication was attempted from the available execution environment after confirming the v0.5.6 six-file source set and SDK dependencies; outbound DNS to `api.expo.dev` failed, so no Snack ID/URL was created. GitHub Actions Runner was not used. Snack publication and physical iPhone/Expo Go verification remain pending; see `versions/v0.5.6/PUBLICATION.md` and TEST-0032 in `journals/TESTING.md`.
- Also removes a duplicate version-consistency test entry from the npm test script.
- No BUY/SELL, OHLC, confirmed candle direction, engine integration or trading logic changed. `main` unchanged; no promotion.

## Preserved candidates

- v0.5.6: candle line-interference correction; validation pending.
- v0.5.5: RGB candle-shape geometry candidates; validation pending.
- v0.5.4: higher-resolution analysis grid; validation pending.
- v0.5.3: line response-band thickness refinement; validation pending.
- v0.5.2: horizontal/vertical visual line candidates; preserved.
- v0.5.1: version metadata synchronization; preserved.
- v0.5.0: chart-region geometry proposals; preserved.
- v0.4.9: pure-JS JPEG pixel decoder; preserved.
- v0.4.8: Skia pixel foundation; preserved.
- v0.4.7: screenshot persistence; primary Stage 2 physical iPhone acceptance complete.
- All earlier snapshots remain available.

## Journal 5100 status

- Stage 2: complete on v0.4.7 candidate (physical-device lifecycle evidence in TEST-0017).
- Stage 3.1: bounded local JPEG pixel metrics and unconfirmed visual-detail regions implemented.
- Stage 3.2: geometry-based chart-region proposals implemented; unconfirmed.
- Stage 3.3 foundation: horizontal/vertical contrast-line primitives implemented in v0.5.2 and refined in v0.5.3; remain unconfirmed.
- Stage 3.3 support: v0.5.4 raises sampling detail to preserve more thin image features for later recognition.
- Stage 3.4 first increment: v0.5.5 proposes colored candle-like body/wick geometry with source coordinates; candidates remain unconfirmed and direction is unknown.
- Stage 3.4 robustness correction: v0.5.6 suppresses long horizontal strokes from column support and requires vertical chromatic continuity to reduce interference from horizontal/diagonal chart overlays. Synthetic smoke passed for listed fixtures; repository/device/labelled-set validation pending.
- Remaining Stage 3: validate candidate precision/recall against labelled real screenshots; extend to monochrome/hollow candle styles only with evidence; then determine candle direction, price/time scales, grid, labels, visible indicators, instrument/timeframe, image-quality interpretation and complete structured observations with provenance/confidence.
- Binary Indicator Lab and Интеллект700 remain separate and unconnected. No trade instructions enabled.

## Default iPhone test workflow

- Primary manual delivery is a version-specific **Expo Snack URL** prepared from the exact candidate source commit.
- The user opens that URL directly in **Expo Go on the iPhone**. A computer or local Expo CLI workflow is not required for ordinary candidate previews and manual checks.
- Record the exact Snack URL, app version, branch and source commit. Never reuse an older Snack URL to claim a newer candidate was published or tested.
- Record publication, opening/launch, user-exercised physical-device testing and accepted device verification as separate states. Snack publication alone is not device verification.
- If publishing is blocked, investigate/report the Snack publication blocker; do not silently require the user to run a local build on a computer.

### Preferred Expo Snack handoff method — added 2026-12-26

- Use a Snack editor URL with `files=` containing URL-encoded JSON entries that point directly to public `raw.githubusercontent.com` files.
- Pin sources to the exact candidate commit; include the matching SDK/dependency versions and check the final URL length.
- Do not default to `@git` import links after the project-specific not-found failures.
- Treat the generated link as an import attempt only until the editor loads the expected files and Snack returns a saved/published Snack URL. Physical iPhone verification remains a separate step.

## Main project constraints

1. Keep both analytical systems separate.
2. Preserve original engine logic and source provenance.
3. Screenshot recognition does not invent signals or hidden market data.
4. Missing and uncertain data remains explicit.
5. Every code change receives a new version and immutable snapshot.
6. Do not promote a candidate to main without explicit approval.
7. Journals are chronological; corrections are dated addenda.

## Navigation

- Rules: `agents.md`
- Plan: `journals/5100.md`
- Development: `journals/DEVELOPMENT.md`
- Testing: `journals/TESTING.md`
- Work queue: `docs/WORK-QUEUE.md`
- Known issues: `docs/KNOWN-ISSUES.md`
- Version history: `CHANGELOG.md`, `versions/README.md`
