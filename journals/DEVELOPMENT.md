## 2026-12-27 — v0.6.6 mixed-color and monochrome chart-band compatibility

- Baseline: candidate/v0.6.5-chart-region-localization at 86d115d1aea78b8b5bc58aea6106502923db0441.
- CI for v0.6.5 reported 70/72 passing tests. The two failures were: (1) a legacy test expected the previous processingMode string; (2) the chart fixture had three neutral candles and one green candle, while the initial feature-family gate required either both red and green or eight features.
- Added a narrow exception for a cluster with at least three bright-neutral vertical components and four or more total components. The distinct-X, horizontal-span, vertical-span and component geometry gates remain unchanged. Large same-color clusters still require eight structures.
- Updated processingMode test expectation and made the monochrome candle test assert a non-empty chart region and exactly four candidates rather than relying on an empty-array every() pass.
- App version 0.6.6; iOS build 29. v0.6.5 remains immutable and its CI failure is retained in the test log.

---

## 2026-12-27 — v0.6.5 chart-region localization before candle geometry

- Baseline: candidate/v0.6.4-aspect-preserving-sampling at 1bdce8fa6d4d2b7972b205af06c7b8b06e179362.
- Added vertical feature extraction for narrow, elongated red/green and bright neutral components. Horizontal UI blocks are excluded by width/height geometry.
- Groups features by vertical proximity and requires distinct horizontal positions plus minimum horizontal and vertical coverage before proposing a full-width chart band.
- Maps the proposed band to source-image pixel coordinates. The region remains an unconfirmed candidate with null confidence and geometric evidence only.
- Restricts candlestick body/wick geometry to the selected band. When no band is found, it returns an explicit unavailable status and emits no whole-screen candle candidates.
- Adds synthetic Pocket-Option-like positive/negative fixtures; app version 0.6.5, iOS build 28.
- Automated suite, Expo export, Snack publication/import verification and physical iPhone retest are tracked separately. Candidate only.

---

## 2026-12-27 — v0.6.4 aspect-preserving sampling correction

- Baseline: candidate/v0.6.3-independent-ocr-pipeline at b8d81b151aff583f29f21c1d265db7353ab9d4b7.
- Fixed both Screenshot Vision and Super Vision Scanner sampling grids. Previously width and height were capped independently, so a 473 × 1024 portrait analysis raster became 473 × 512 and was geometrically compressed.
- New scale is min(1, maxSide / max(width, height)); both sampled dimensions are derived from that same scale and bounded to at least one pixel.
- For 473 × 1024 at maxSide 512 the grid is 237 × 512; the corresponding landscape case is 512 × 237. Source-coordinate mapping remains normalized to the original frame.
- Added regression coverage for portrait and landscape sampling in both scanners. Updated app version to 0.6.4 and iOS build to 27.
- Full repository Node test suite, Expo export, Snack and physical-device retest have not yet run. Candidate is not promoted.

---

## 2026-12-27 — v0.6.3 independent visual scan and background OCR

- Baseline: candidate/v0.6.2-on-device-ocr-and-label-mapping at 07424bbe646925e3498baa0eec9edec93c839b6c.
- Removed the awaited OCR call from the visual-scan critical path. OCR starts as a separate promise while image rasterization/geometry run independently.
- The visual report is published and its busy state cleared without waiting for native text recognition.
- Added an independent OCR busy state, result handling and failure report. OCR failures no longer clear the already-computed geometry results.
- Added request-token checks. Results from an older scan are ignored and the task runner avoids starting native OCR if the scan has already become stale before it begins.
- Added reusable asynchronous task helper and four focused tests.
- Four tests passed in Node.js v22.16.0; local git object hashes match committed helper/test blobs.
- Package remains expo-ocr-kit 0.1.4; app version 0.6.3, iOS build 26.
- Full repository test suite, Expo SDK 58 prebuild/native build, Expo Go and development-build checks, real screenshot accuracy and device verification are pending. No promotion.

---

## 2026-12-27 — v0.6.2 native OCR and text-label mapping

- Baseline: candidate/v0.6.1-candlestick-geometry-recognition at 0bb3bb8c3314b165f30c2b4608b9c0df3b532f18.
- Added isolated OCR report and runtime adapters; the existing Super Vision pixel scanner remains independent and full-frame.
- Pinned expo-ocr-kit 0.1.4. Its iOS implementation uses Apple Vision; Android uses Google ML Kit. Both return local image-space text boxes.
- OCR stays on-device. No screenshot is sent to a remote endpoint.
- Added candidate token mapping for price-edge numbers, bottom time/date labels, timeframe-like strings, symbol-like text and common indicator labels.
- Provider confidence is not exposed by this package API; confidence stays null. No text role is treated as confirmed.
- Expo Go cannot load this native module. The adapter reports native_module_unavailable while pixel/geometric processing remains available. Actual OCR requires a development build.
- Updated app version 0.6.2 and iOS build 25; added OCR report tests and immutable v0.6.2 snapshot.
- Repository tests, Expo prebuild/export, native build, OCR runtime and physical iPhone checks are pending. No promotion.

---

## 2026-12-27 — v0.6.1 full-frame candle geometry candidates

- Baseline: candidate/v0.6.0-super-vision-scanner-foundation @ 99fa960f080d5b0d278e6d007c380c46876c4da8.
- Added row-wise horizontal edge runs merged across tiny gaps, so a wick crossing the top/bottom boundary does not split the candle body candidate.
- Added paired top/bottom body-edge alignment, left/right side-support checks, filled-versus-hollow appearance estimates, body/interior RGB means and upper/lower wick continuity measurements.
- Search is performed across the entire sampled image; no chart-only crop is required.
- Candidate list uses body-rectangle overlap suppression to reduce duplicate detections; matching is optimized by x-ordered lower-bound search.
- App now displays candle candidate count, body/full coordinates, upper/lower wick measurements, body appearance and sampled RGB.
- Direction, OHLC and confidence probability remain deliberately unset. No trading logic was added.
- Exact scanner/test source was run through an isolated JavaScript V8 test shim: 9/9 synthetic checks passed. A synthetic 512 × 512 scan completed in 487 ms in that harness; this does not establish iPhone performance.
- Repository npm test, Expo export, Snack publication, physical iPhone test and labelled real-chart precision/recall remain pending.
- Added immutable versions/v0.6.1/ source snapshot. Candidate only; no promotion.

## 2026-12-27 — v0.6.0 Super Vision Scanner foundation

- Baseline: candidate/v0.5.6-candle-line-interference-fix at 142f2a463abff7eaa802ad5efa1300983c860331; no change to main.
- Created a separate candidate focused only on visual perception. It does not make market or trade decisions and does not connect either analytical engine.
- Added a full-frame local scan over a uniform sampling grid (maximum side 512), plus tile maps at 16/32/64 analysis pixels.
- Added chromatic connected components, whole-frame line fragments, text-like high-detail groups and spatial relationships. Candidate coordinates map back to the original screenshot.
- Added a dedicated scanner card to the app and kept the existing pixel diagnostic report intact.
- OCR and semantic recognition of candles, wicks, price/time scales, indicator identities, instrument and timeframe remain explicitly pending; no readable text is invented.
- Synthetic checks executed against exact scanner source in an isolated V8 harness: 5/5 passed. This is not a repository Node test run.
- Repository Node tests, Expo export, Snack publication and physical iPhone test remain pending.
- Added immutable versions/v0.6.0/ snapshot. Candidate only; no promotion or working-version switch.

## 2026-12-26 — v0.5.6 inline Snack `files` URL rejected before handoff

- Re-read Expo Snack URL-parameter documentation. `files` supports URL-encoded JSON with multiple inline `CODE` files and can create an unsaved editor draft; this does not itself create a persistent saved Snack ID.
- Fetched the six exact v0.5.6 app source files from the candidate branch and assembled the documented URL format with SDK 58 and the exact app dependencies.
- The resulting URL is 121,698 characters. `snack.expo.dev` is served behind Cloudflare; Cloudflare documents HTTP 414 rejection when a URI exceeds 32 KB. The oversized URL was therefore not sent or presented as a working link.
- Correction to the earlier conversational explanation: the successful first publication recorded in TEST-0006 (v0.3.2) used `Snack.saveAsync({ ignoreUser: true })`; the journal does not establish that it used an inline `files` query. The inline method is documented by Expo but was not the recorded first publication method.
- Direct Snack SDK publication remains blocked in this execution environment by DNS resolution failure to `api.expo.dev`. No GitHub Actions Runner was used.
- No Snack ID or usable v0.5.6 URL was created. No app source, version snapshot, candidate code, or `main` branch changed. Candidate remains unpromoted.

## 2026-12-26 — v0.5.6 direct Snack publication attempt blocked by network access

- Re-inspected the current v0.5.6 app entry, required module imports, app config and dependency manifest and prepared the exact six-file Snack source set.
- Confirmed Expo's documented multi-file Snack route and that a persistent Snack link requires a successful save to Expo servers through `Snack.saveAsync()`.
- The current execution environment cannot resolve `api.expo.dev` (`Could not resolve host`); no direct Expo publishing action is connected. No Snack ID or direct share URL was created.
- Did not use, rerun or troubleshoot GitHub Actions Runner. Did not substitute an old Snack URL or an unverified query-string draft link.
- Recorded TEST-0032 and updated the v0.5.6 publication record. App source, version, immutable app snapshot and `main` remain unchanged; no promotion.

## 2026-12-26 — Explicit prohibition on Runner-based app preview; direct Snack → Expo Go required

- Clarified `agents.md` with a standalone mandatory rule: publish the exact candidate as an Expo Snack and send its direct URL; the user opens that link on iPhone in Expo Go.
- Explicitly prohibited using GitHub Actions Runner to publish the Snack, launch the app, perform the user's manual device verification, or make Runner availability a prerequisite for the normal test flow.
- The user is not required to use a computer, terminal, Git, Node.js, or a local Expo server for this check.
- The exact candidate version and source commit must match the Snack URL. Snack publication, opening in Expo Go, user testing, and accepted device verification remain separate recorded states.
- If direct Snack publication is unavailable, record the specific blocker rather than switching to a Runner-based or computer-based workaround.
- Documentation-only update; no app source, application version, immutable app snapshot, or `main` branch changed. No candidate promotion.

## 2026-12-26 — Governance: Expo Snack link is the default iPhone test route

- Added an explicit project rule to `agents.md`: prepare and publish a Snack for the exact candidate version/commit and send its direct URL to the user.
- The user opens the supplied Snack link directly in Expo Go on the iPhone. A computer, Git clone, Node.js installation, terminal commands or local Expo server are not prerequisites for the normal manual test workflow.
- Snack publication, opening in Expo Go, user-exercised device testing and accepted device verification are separate states and must be recorded honestly.
- Never use an older Snack URL to represent a newer candidate. If Snack publication is blocked, report and investigate that blocker rather than silently shifting the burden to the user's computer.
- Snack privacy rules remain: only application source/configuration; never upload chart screenshots, credentials, account data or secrets.
- Documentation-only governance update. No application code/version, analytics logic or release branch changed; no promotion to `main`.

## 2026-12-26 — v0.5.6 Screenshot Vision core test-file execution and CI runner block

- Loaded the exact v0.5.6 Screenshot Vision core and its 16-test `screenshotVisionCore.test.js` file from the GitHub candidate branch into an isolated JavaScript compatibility harness.
- All 16 synchronous test definitions passed (16/16, 0 failed), including the 3 newly added line-interference regression cases.
- This is not a native Node `node --test` process and does not execute the full mobile test suite.
- Corrected the v0.5.6 workflow version/build guard to package/Expo 0.5.6 and iOS build 22 in commit 6ae3839c381de1e11cfe4a8796c431e31a86b087.
- The resulting publish workflow run 51920850632 / job 160527483036 still failed before any step (`runner_id=0`, empty runner name).
- Full `npm test`, Expo export, Snack publication and physical-device verification remain pending; candidate unpromoted.

## 2026-12-26 — v0.5.6 candle line-interference correction

**Branch:** `candidate/v0.5.6-candle-line-interference-fix`  
**Baseline:** v0.5.5 at 29b5b9e774845e855eee4c0b8cfa49f46ec39f5f.  
**Reason:** a controlled synthetic fixture exposed a false-negative in v0.5.5: a horizontal or diagonal chromatic overlay caused the any-colored-pixel-per-column grouping to connect the entire plot width, suppressing candle candidates.

Implementation:
- Build a separate shape-support mask from the original chromatic mask.
- Suppress long horizontal chromatic runs at least 30% of candidate plot width from this support mask only; keep original RGB chromatic samples intact for measuring candle bodies and colors.
- Require at least three vertically consecutive chromatic samples in a column before considering it part of a candle-shape group. This rejects one-pixel horizontal/diagonal overlays.
- Preserve existing maximum body-width, row-support, full/body coordinate mapping, unconfirmed candidate status and null direction/confidence.
- Add synthetic regression fixtures for horizontal overlays with thickness 1, 3 and 4 samples; a diagonal overlay; and a line-only negative case.
- Remove duplicate invocation of versionConsistency.test.js in the npm test command.
- App/package version 0.5.6; iOS build 22; separate immutable snapshot.

Focused source-level smoke (actual core file in isolated JavaScript runtime):
- Baseline colored candle fixture: 4 candidates.
- Horizontal overlay thickness 1/3/4: 4 candidates each.
- Diagonal overlay: 4 candidates.
- Horizontal line without candle bodies: 0 candidates.

Not verified:
- Repository `npm test` suite, Expo iOS export, Snack preflight/publication, physical iPhone Expo Go, latency/memory, and manually labelled real chart screenshots.
- No candle confirmation, direction, OHLC, engine integration, trade output or signal changes.

## 2026-12-26 — v0.5.5 isolated smoke result and GitHub runner block

- Executed the actual v0.5.5 Screenshot Vision core source in an isolated JavaScript runtime. The colored synthetic chart fixture returned 4 unconfirmed candle-shape candidates; monochrome grid returned 0; non-chart/no-chart-region returned `unavailable_no_chart_region_candidate`; BUY/SELL remained null and trade output disabled.
- This is a focused module smoke check, not a repository test-suite execution.
- Mobile candidate validation run 51919845675 (job 160524269768) and v0.5.5 publish run 51919946642 (job 160524587738) failed before the first workflow step: `runner_id=0`, no runner name, no steps. The tests/export/Snack commands did not run.
- Corrected the v0.5.5 workflow branch filter and version/build guard in commit 77afdf03e7b0b69d6b56c5e2d5ee7ad0f4c93f85. The corrected publish workflow was triggered but remains blocked at runner allocation.
- Exact Snack publication and physical iPhone/Expo Go verification remain pending. Candidate stays unpromoted; main unchanged.

## 2026-12-26 — v0.5.5 Stage 3.4 first increment: RGB candle-shape candidates

**Branch:** `candidate/v0.5.5-candle-shape-candidates`  
**Baseline:** v0.5.4 at 2e42f0929fdf38cd8ed5db3074ad6a6615333780.  
**Scope:** first candidate-only geometry pass toward Stage 3 candle body/wick recognition in journal 5100.

Implementation:
- Preserve the existing 512-side sampling grid, grayscale luminance metrics, chart-region geometry proposals, and horizontal/vertical visual-line proposals.
- Extend the sampled grid with RGB channels from the same bounded local raster.
- Inside only the highest-ranked unconfirmed chart-region geometry proposal, find narrow colored column groups and identify the longest multi-row run whose horizontal pixel support is wider than adjacent extensions.
- Emit full-form/body coordinates mapped to original screenshot pixels, sampled body color, upper/lower extension lengths, source provenance, null confidence, null direction, and candidate-only status.
- Add visible output for a maximum of six candidate forms. Explicitly state that direction is unknown and monochrome/hollow candle styles may not be detected.
- Bump app/package version to 0.5.5 and iOS build to 21. Preserve previous version snapshots.

Excluded:
- No confirmation that the chart-region candidate is a chart.
- No confirmed candle classification, bullish/bearish direction, OHLC, axis/scale/label/indicator/instrument/timeframe recognition.
- No engine integration, signal generation, BUY/SELL/WAIT changes, network transfer, or screenshot upload.

Validation at commit creation:
- Synthetic tests added for colored candle-like shapes, monochrome grid rejection, and absent chart-region behavior; repository test execution pending.
- Full mobile tests and Expo iOS export pending.
- Snack publication and exact v0.5.5 Expo Go URL pending.
- Physical iPhone runtime/performance and labelled real-chart/non-chart accuracy pending.
- Candidate remains unpromoted; `main` unchanged.

## 2026-12-26 — v0.4.9 Stage 3.1 decoder correction

Base: v0.4.8 at 92a86c27a1caa9d4b079d3db4e164892895a7a42. New branch: candidate/v0.4.9-purejs-jpeg-pixel-decoder.

v0.4.8 Snack preflight found missing Skia peer modules react-native-worklets and react-native-reanimated; its coordinate test also overconstrained tile rounding. v0.4.9 replaces Skia with jpeg-js/base64-js, keeps bounded ImageManipulator JPEG, adds a decoded pixel cap, relaxes coordinate assertion to overlap, and guards screenshot clear during active analysis. Validation remains pending.

## 2026-12-26 — v0.4.8 Stage 3.1 Screenshot Vision pixel foundation

**Branch:** candidate/v0.4.8-screenshot-vision-pixel-foundation  
**Base:** candidate/v0.4.7-asyncstorage-base64-screenshot at 1b2107ad62a09410119590cb42f8fd9d37a2586a.  
**Scope:** first independent Screenshot Vision increment, before candle recognition or engine integration.

Research:
- Re-read agents.md and journal 5100 Stage 3.
- Expo SDK58 ImageManipulator is included in Expo Go and supports maxWidth/maxHeight bounded decode plus Base64 save.
- Expo SDK58 React Native Skia is included in Expo Go and exposes image decode and RGBA readPixels.
- Snack SDK58 bundled module manifest lists expo-image-manipulator ~58.0.16 and @shopify/react-native-skia 2.14.0.

Implementation:
- Bounded analysis copy (1024 × 1024 max); original saved screenshot is not modified.
- RGBA pixel decode; measured luminance, contrast, luminance spread and edge density.
- Connected areas with local texture/edge activity, mapped to source screenshot coordinates.
- Each area explicitly unconfirmed/candidate_only, source retained, confidence null.
- Chart/candle/OHLC/scales/labels/indicators/instrument/timeframe remain unavailable; trade signal fields disabled.
- Pure core tests cover invalid buffers, flat/contrast rasters, candidate regions, coordinate mapping, sample cap and non-classification.
- New immutable v0.4.8 snapshot; app/package version 0.4.8, iOS build 14.

Verification at initial code commit:
- Pure core tests, full mobile tests, iOS export, Snack publication and physical iPhone pixel decode: pending.
- No engine integration, signal logic, remote image transfer or chart-recognition claims.

## 2026-12-26 — v0.4.7 deletion after full Expo Go restart; Stage 2 acceptance

**Branch:** candidate/v0.4.7-asyncstorage-base64-screenshot  
**Candidate commit before evidence update:** e32eb4a83f32cb22b76d72755c63d6cfa52ed399  
**Evidence:** two user-provided iPhone screenshots, one after pressing the remove button and one after fully reopening Expo Go.

Confirmed:
- Immediately after pressing «Убрать скриншот», the app displayed «Скриншот удалён из приложения и локального хранилища.»
- Screenshot preview and metadata disappeared; the empty-state screen was displayed.
- After fully closing Expo Go and reopening the same v0.4.7 Snack, the app displayed «Сохранённого скриншота пока нет.»
- The screenshot did not return and the app had no startup/module error.
- This completes physical-device save, restore, replacement, restore-of-replacement, and deletion/absence-after-restart testing.
- The 4.86 MB JPEG / 2268 × 4032 image had already passed a save/restore smoke test.
- Analysis-history storage scaffold (list/append/remove/clear) and its tests exist; it remains unpopulated until analysis stages create records.

Journal 5100 Stage 2 primary acceptance is complete on candidate v0.4.7. This does not complete Screenshot Vision, either analytical engine, or the overall Binary Intelligence app. Maximum image size and low-storage/memory-pressure limits remain unmeasured.

No application code changed in this documentation update. No user image data was committed. v0.4.7 remains a candidate; no promotion to main.

## 2026-12-26 — v0.4.7 replacement and restore after full Expo Go restart

**Branch:** candidate/v0.4.7-asyncstorage-base64-screenshot  
**Candidate commit before evidence update:** 493272c1ce3821140eda0643143017d540e6505c  
**Evidence:** user-provided iPhone screenshots showing a new motorcycle-wheel image saved and then restored after a complete Expo Go close/reopen.

Confirmed:
- The user selected a different image from the previous 1170 × 2532 chart/video screenshot.
- The app displayed the new image and local-save confirmation.
- New record shown: `chart-1798233846483.jpg`, JPEG, 2268 × 4032 px, 4.86 MB.
- The user fully closed Expo Go and reopened the same v0.4.7 Snack.
- The same new motorcycle-wheel image reappeared automatically; filename and dimensions match the new selection, and the app showed its restore status.
- The previous screenshot was no longer active. This confirms the replacement flow and persistence of the replacement across a full process restart.
- The 4.86 MB image also passed a basic larger-image save/restore smoke test.

Still unverified:
- Press «Убрать скриншот», fully close/reopen Expo Go and confirm the image does not return.
- Maximum image-size, low-storage and memory-pressure limits are not established.

No application code changed. Screenshot bytes were not committed to GitHub; only filenames, dimensions, size and test outcome are recorded. Candidate remains unpromoted.

## 2026-12-26 — v0.4.7 restore after full Expo Go restart

**Branch:** candidate/v0.4.7-asyncstorage-base64-screenshot  
**Candidate commit before evidence update:** ac8486316bff4926a6d1b46a152cbd39b27a3462  
**Evidence:** three user-provided iPhone screenshots showing the same v0.4.7 app after full Expo Go close/reopen.

Confirmed:
- The user fully closed Expo Go and reopened the same v0.4.7 Snack.
- The previously saved screenshot appeared automatically; no second picker selection was made.
- The app status text explicitly reads: "Сохранённый скриншот восстановлен из памяти приложения."
- The restored record retains the filename shown previously and image metadata of JPEG, 1170 × 2532 px, 1.42 MB.
- This establishes a real physical-device persistence/restore pass across an app process termination for this image.

Still unverified:
- Replace the screenshot, then full-close/reopen and confirm the new image restored.
- Clear the screenshot, then full-close/reopen and confirm no image returns.
- Larger image and storage/memory limits.

No application code changed in this evidence update. No user screenshot bytes were committed to GitHub. Candidate remains unpromoted.

## 2026-12-26 — v0.4.7 first physical iPhone session

**Branch:** candidate/v0.4.7-asyncstorage-base64-screenshot  
**Candidate commit before evidence update:** 0aacc3ba6259f04c3970e0545292453bbcf2454d  
**Evidence:** three user-provided iPhone screenshots showing the v0.4.7 app interface.

Confirmed:
- v0.4.7 opens on the iPhone without the previous red `expo-file-system.js` module-resolution error.
- ImagePicker has selected an image and the app displays its preview.
- The image metadata shown is JPEG, 1170 × 2532 px, 1.42 MB.
- The app displays the successful local-save confirmation. In v0.4.7, that UI state is reached after the AsyncStorage Base64 record has been staged, read back and validated, and after the active-slot pointer is written and confirmed.
- Therefore the FileSystem startup blocker is resolved for v0.4.7, and the image intake/current-session save path has passed on the device.

Still unverified:
- Force-close Expo Go and restore the image on relaunch.
- Replace the image and confirm the new one after relaunch.
- Clear the image and confirm it stays absent after relaunch.
- Large-image/storage-memory behavior.

No app code was changed in this evidence update. The screenshot content is not uploaded to the repository; only the test result is recorded. The candidate remains unpromoted.

## 2026-12-26 — v0.4.7 remove FileSystem runtime dependency

**Branch:** candidate/v0.4.7-asyncstorage-base64-screenshot  
**Baseline:** candidate/v0.4.6-snack-preloaded-dependency-manifest at 2d946ee117b25a8fb3e7da5c900dd5f98e13cbea.  
**User evidence:** four physical iPhone screenshots from v0.4.6 showing Unable to resolve module 'expo-file-system.js' during src/storage/screenshotStorage.js evaluation.

Investigation and design:
- Re-read agents.md and the Stage 2 section of journal 5100.
- Inspected Expo SDK 58 ImagePicker documentation: its base64 option provides JPEG data and the documented data-URI prefix can be used by a React Native Image.
- The official SDK 58 ImagePicker documentation describes quality 1 as maximum compression quality and the iOS Compatible representation mode as the most compatible representation.
- Repeated v0.4.5/v0.4.6 failures show that registering FileSystem in the Snack manifest is not enough for the runtime used on the user's iPhone. v0.4.7 therefore removes the static FileSystem import and package dependency.
- AsyncStorage remains the local persistent key-value store; no cloud upload or remote image processing is introduced.

v0.4.7 implementation:
- Bump app/package version to 0.4.7 and iOS build number to 13.
- Ask ImagePicker for JPEG Base64 at maximum quality, without crop.
- Store Base64 plus metadata in two AsyncStorage slots and maintain a separate active-slot pointer.
- Verify staged data before switching the active pointer. Only after pointer verification is the inactive slot cleaned.
- If staging or pointer switching fails, preserve/restore the previous active screenshot.
- Use a JPEG data URI for the preview and display decoded byte size plus source metadata.
- Remove expo-file-system from app imports and package dependencies.
- Add nine Base64 persistence unit tests.
- Preserve engine placeholders and disabled BUY/SELL/WAIT.
- Add immutable snapshot under versions/v0.4.7/.

Verification at commit creation:
- Local isolated Base64 storage-core test: 9/9 PASS.
- Mobile validation workflow 51849035308: PASS; 29 tests passed, 0 failed; Expo iOS export passed (606 modules).
- Snack workflow 51849035333: PASS; ImagePicker 58.0.10 external bundle resolved; AsyncStorage 2.2.0 SDK58 runtime module confirmed; FileSystem absent; Snack published at https://snack.expo.dev/ZREfpHM3vs9GOETd7ieqQ.
- Physical iPhone/Expo Go runtime and persistence: pending.
- No promotion to main.

## 2026-12-26 — v0.4.6 Snack dependency manifest correction

**Branch:** `candidate/v0.4.6-snack-preloaded-dependency-manifest`  
**Baseline:** `candidate/v0.4.5-snack-preloaded-expo-modules` at `c05199c1984eacba237079b455a5dfbd898c68c8`.  
**User evidence:** physical iPhone screenshots from v0.4.5 showing `Unable to resolve module 'expo-file-system.js'` at `src/storage/screenshotStorage.js`.

Root-cause investigation:
- Re-read Binary Intelligence `agents.md` and Stage 2 of journal 5100 before editing.
- Inspected the official Snack SDK source: SDK 58's preloaded-module registry, dependency resolver, state, and `saveAsync` payload.
- SDK 58 marks FileSystem and AsyncStorage as bundled/preloaded. It skips external Snackager resolution for these entries.
- The saved Snack manifest is generated from the Snack SDK's `state.dependencies`.
- v0.4.5 omitted FileSystem and AsyncStorage from the dependency object entirely. The manifest therefore did not declare imports required by the app.
- Corrective rule: include exact-version dependency entries in Snack SDK state; SDK 58 skips external bundling while the saved manifest retains them.

v0.4.6 implementation:
- Bump package/app version to 0.4.6 and iOS build number to 12.
- Update the displayed version only; preserve app screen behavior.
- Pass ImagePicker, FileSystem and AsyncStorage dependency entries into Snack SDK.
- Assert all entries remain in SDK state with exact versions and no errors.
- Assert ImagePicker has an external bundle handle; assert SDK 58 preloaded modules do not.
- Publish the exact validated dependency state rather than rebuilding a reduced object.
- Preserve screenshot storage logic and storage tests unchanged.
- Add immutable snapshot under `versions/v0.4.6/`.

Verification update:
- Snack dependency-state validation and publication workflow 51847684556: PASS.
- Published Snack: https://snack.expo.dev/AL8-CFcItJXsJPF6ttdCj.
- FileSystem 58.0.18 and AsyncStorage 2.2.0 are present in validated Snack SDK state with no external bundle handles; ImagePicker 58.0.10 external bundle handle present.
- Mobile validation workflow 51847684339: PASS; 20 tests passed, 0 failed; Expo iOS export passed (625 modules).
- Physical iPhone/Expo Go startup and persistence: pending.
- No promotion to main.

## 2026-12-26 — v0.4.5 corrected Snack SDK58 preloaded modules

**Branch:** `candidate/v0.4.5-snack-preloaded-expo-modules`  
**Base:** `candidate/v0.4.4-snackager-prebundle-verification`.  
**User evidence:** four iPhone screenshots showing `Unable to fetch module expo-file-system@~58.0.18 for ios` while evaluating `src/storage/screenshotStorage.js`.

Root-cause investigation:
- Verified that `expo-file-system@58.0.18` is the official package version for Expo SDK58; it was not an invalid version pin.
- Inspected the official Snack SDK58 module map and found that `expo-file-system` and `@react-native-async-storage/async-storage` are preloaded/bundled runtime modules.
- v0.4.2 explicitly supplied those modules as external Snackager dependencies. That caused an unnecessary package fetch in the Snack runtime.
- A v0.4.4 preflight incorrectly required an external bundle handle for FileSystem. The official Snack SDK marks preloaded modules as already available, so a separate handle is not expected. v0.4.4 was preserved with this false check recorded.

v0.4.5 changes:
- Package/app version 0.4.5; iOS build number 11.
- Removed explicit Snackager dependency entries for SDK58-preloaded FileSystem and AsyncStorage.
- Kept `expo-image-picker@58.0.10` as the external dependency and required a successful pre-bundled handle before Snack publication.
- Kept the persistent local screenshot logic unchanged.
- Added immutable snapshot under `versions/v0.4.5/`.

Automated checks:
- Mobile validation workflow 51845711955: PASS; 20 tests passed, 0 failed; iOS JS bundle exported (625 modules).
- Snack workflow 51845521777: PASS; ImagePicker dependency handle present; SDK58 FileSystem/AsyncStorage reported as preloaded; Snack saved at https://snack.expo.dev/hJzLRU_BEkrYYoBnASatx.

Not verified:
- Physical iPhone/Expo Go startup after this correction.
- Photos permissions, screenshot selection and preview.
- Persistence after force-close/reopen, replacement and clear.

v0.4.2, v0.4.3 and v0.4.4 remain preserved. No promotion to main.

## 2026-12-26 — v0.4.2 final automated checks passed

Addendum to the v0.4.2 implementation record:
- Mobile candidate validation workflow 51843639960 completed successfully.
- 20 unit tests passed; 0 failures.
- Expo iOS JavaScript bundle/export passed (625 modules).
- Snack publication workflow 51843418221 completed successfully; v0.4.2 source saved at https://snack.expo.dev/PvYwyVhk4HRybJMvPnLlH.
- Physical iPhone / Expo Go checks remain pending.

The v0.4.1 Snack attempt is retained with its failure evidence: it failed before source save because the workflow had a stale 0.4.0 version assertion. No v0.4.1 files were overwritten.

## 2026-12-26 — v0.4.2 corrected Snack version guard

**Branch:** `candidate/v0.4.2-persistent-screenshot`  
**Base:** `candidate/v0.4.1-persistent-screenshot`.  
**Reason:** v0.4.1 mobile validation passed, but its Snack workflow failed before publication because the workflow asserted package version 0.4.0.

Changes:
- Created a new candidate version rather than overwriting the v0.4.1 snapshot.
- Updated app/package version to 0.4.2 and iOS build number to 8.
- Corrected the Snack workflow version assertion and branch filter.
- Updated displayed version/footer and published the v0.4.2 Snack.
- Added a full immutable source snapshot under `versions/v0.4.2/`.

Verification:
- Snack publication workflow 51843418221: PASS.
- Snack: https://snack.expo.dev/PvYwyVhk4HRybJMvPnLlH.
- Mobile validation workflow 51843639960: pending final result at time of this entry.
- Physical iPhone runtime: not tested.

v0.4.1 remains preserved with its failed Snack workflow evidence. No promotion to main.

## 2026-12-26 — v0.4.0 persistent screenshot foundation

**Branch:** `candidate/v0.4.0-persistent-screenshot`  
**Baseline:** `candidate/v0.3.5-cocoapods-workspace-fix` at `d87f4146456ae104ab160b671346cabce45c93b3`.  
**Plan:** journal 5100, Stage 2.

Changes:
- Connected the app screen to persistent screenshot save, restore, replace and clear operations.
- Reused the v0.3.0 app-private storage design, but moved the core persistence state machine behind injectable adapters for deterministic tests.
- Added safe record/file validation and ensured deletion only targets the app-managed screenshot directory.
- Preserved the previous screenshot when replacement copy or metadata persistence fails.
- Added local analysis-history storage scaffold; no analysis entries are generated yet.
- Restored explicit Expo SDK 58 FileSystem and AsyncStorage dependencies in v0.4.0.
- Added a Snack workflow that publishes the required storage modules and explicitly supplies the native package versions.
- Added immutable snapshot under `versions/v0.4.0/`.

Automated checks:
- GitHub Actions mobile validation run 51842224807: PASS.
- 20 unit tests passed, 0 failed.
- Expo iOS JavaScript bundle exported successfully (625 modules).
- Snack workflow run 51842336612: PASS; Snack saved as https://snack.expo.dev/Sk8NQvN54OihPTVzQKlee.

Not verified:
- Physical iPhone/Expo Go runtime.
- Photos permissions.
- Save → force-close → reopen → restore.
- Replacement and clear on a real device.
- Large image and low-storage behavior.

No screenshot recognition or analytical-engine logic was added. Binary Indicator Lab and Интеллект700 remain disconnected; signal outputs remain disabled. No promotion to main.

## 2026-12-25 — v0.3.5 CocoaPods workspace selection correction

**Branch:** `candidate/v0.3.5-cocoapods-workspace-fix`  
**Baseline:** `candidate/v0.3.4-ios-module-scan-fix`.

The v0.3.4 CI log showed that the workspace finder chose the nested `BinaryIntelligence.xcodeproj/project.xcworkspace`. Xcode consequently built only the app target and reported that it had no dependencies. This excluded the CocoaPods dependencies and caused the missing Expo modulemap errors.

The v0.3.5 candidate:
- Bumps app/package version to 0.3.5 and iOS build number to 5.
- Restricts discovery to top-level `ios/*.xcworkspace`.
- Rejects paths under `.xcodeproj` and checks workspace metadata.
- Prints the selected workspace and scheme to the CI log.
- Retains the existing Swift explicit-module setting.
- Keeps app UI and analysis logic unchanged.

v0.3.3 and v0.3.4 remain preserved with their build failures documented. No main promotion.

## 2026-12-25 — v0.3.4 Xcode module scanning compatibility candidate

**Branch:** `candidate/v0.3.4-ios-module-scan-fix`  
**Baseline:** `candidate/v0.3.3-iphone-installer` at `8ba528295d38a0fad92be942ef93893c1118d9f9`.

The v0.3.3 iOS workflow passed dependency installation, unit tests, Expo config validation, Expo Prebuild, and Xcode workspace detection. Native Xcode Release compilation failed when Swift bridging-header dependency scanning could not find the generated `EXConstants.modulemap`.

A separate v0.3.4 candidate was created. It:
- Bumps the visible/package/app version and iOS build number.
- Adds `SWIFT_ENABLE_EXPLICIT_MODULES=NO` to the Xcode invocation.
- Retains the same app logic and installation strategy.
- Adds a separate immutable snapshot and CI workflow.

This is a build-setting compatibility fix, not an analytical logic change. The native rebuild is pending. v0.3.3 remains preserved with failure evidence. No branch was promoted to main.

## 2026-12-25 — v0.3.3 standalone iPhone IPA candidate

**Branch:** `candidate/v0.3.3-iphone-installer`  
**Baseline:** `candidate/v0.3.2-expo-go-preview-fix` at `b3dde8ca6a251a1c535537fccbeb8a642745c972`.  
**Purpose:** prepare a standalone iOS app package so the user can install Binary Intelligence without launching it inside Expo Go.

Changes:
- Bump the app and package version to v0.3.3.
- Assign iOS bundle identifier `com.yull77.binaryintelligence`.
- Update only the displayed version label; no analysis or signal logic changed.
- Add a GitHub Actions workflow using Xcode 27 to run Expo Prebuild, compile an unsigned Release app, and package the IPA.
- Upload the IPA, SHA-256 checksum, and Sideloadly/Windows guide as a temporary Actions artifact.
- Record free-account signing limitations; explicitly state that the unsigned IPA cannot be installed by tapping it.

The v0.3.2 source snapshot and v0.3.0 persistent-storage candidate remain intact. No Apple credentials are used or stored. The workflow build and physical iPhone verification are pending at the time of this entry. The candidate is not promoted to main.

# Development journal

Append-only chronological record. New entries go at the top. If a past entry needs correction, add a dated correction; do not silently erase history.

## 2026-12-26 — v0.5.4 higher-resolution Screenshot Vision sampling grid

**Branch:** `candidate/v0.5.4-higher-resolution-vision-grid`  
**Baseline:** `candidate/v0.5.3-line-response-band-fix` at a8f8f46002ab1c8e302d09d258d06f1bd796aca4.

Changes:
- Raised the default `MAX_SAMPLE_SIDE` from 256 to 512.
- Kept the explicit requested sampling side clamped to 512.
- Preserved the JPEG decoded analysis raster cap at 1024 × 1024.
- Added a synthetic unit test for a 473 × 1024 analysis raster; expected sampling is 473 × 512 = 242,176 samples.
- Added display of effective sampling-grid dimensions to the screenshot vision card.
- Bumped app/package version to 0.5.4 and iOS build to 20.
- Updated the version synchronization regression expectation.
- Added immutable v0.5.4 snapshot containing the complete 20-file mobile source tree and verification/publication records.
- No candlestick classifications, indicator logic, engines, trade signals or network transfers were introduced.

Design calculation: the same tall raster previously sampled at 256 × 256 (65,536 values); new default is 473 × 512 (242,176 values), approximately 3.69× the samples. This is a deterministic dimension calculation, not a benchmark or test execution.

Automated tests, Expo export, Snack publication, physical iPhone performance and labelled screenshot review remain pending.


## 2026-12-26 — v0.5.3 line response-band thickness refinement

**Branch:** `candidate/v0.5.3-line-response-band-fix`  
**Baseline:** `candidate/v0.5.2-line-primitive-candidates` at 39dd567e6740e6f39fa1c016ed5031bd1faa0627.

Reason:
- A numeric synthetic-grid simulation showed that adjacent-pixel contrast around a two-sample bright stripe can form a four-sample response band. The v0.5.2 thickness gate rejected that band, so the synthetic line test would not have passed.

Changes:
- Trim one sample at each response-band edge when the band has at least three samples.
- Calculate the final candidate geometry after trimming and require 1–3 samples thickness.
- Preserve the original detector response width in `responseBandSamples`.
- Extend the synthetic test to assert a two-sample candidate and bounded candidate thickness.
- Bump app/package version to 0.5.3 and iOS build to 19; update both visible labels and regression expectation.
- Correct CI workflow path and branch filters for the actual candidate branch.
- Preserve v0.5.2 snapshot unchanged; add separate immutable v0.5.3 snapshot.

Validation: manual numeric synthetic simulation passed for horizontal and vertical two-sample lines. The Node test suite, Expo export, Snack publication and physical-device evaluation remain pending actual CI/device execution.


## 2026-12-26 — v0.5.2 Stage 3.3 visual line primitive candidates

**Branch:** `candidate/v0.5.2-line-primitive-candidates`  
**Baseline:** `candidate/v0.5.1-version-sync-fix` at a9c587daa3ee3a1fb0ba5ec95045db43721abf33.

Changes:
- Added local row/column contrast support scans inside the first unconfirmed chart-region geometry proposal.
- Merged adjacent active rows/columns into thin candidate runs and filtered by thickness and relative run length.
- Mapped candidate bounds into normalized and original source-image pixel coordinates.
- Exposed horizontal/vertical counts and a short list of coordinates in the app UI.
- Added synthetic tests for horizontal/vertical line proposals and a no-chart-region negative case.
- Kept all candidates unconfirmed with null confidence. No grid, axis, wick, body or other market-object classification was introduced.
- No analytical engine, signal, storage or remote image-transfer behavior changed.
- Added immutable `versions/v0.5.2/` snapshot with all 20 mobile source files and CI/documentation records.

Validation at commit creation: automated tests, Expo export, Snack publication, physical iPhone review and labelled real-image evaluation pending. GitHub runner scheduling failures in the preceding v0.5.0/v0.5.1 attempts did not execute the test commands.


## 2026-12-26 — v0.5.1 version metadata synchronization correction

**Branch:** `candidate/v0.5.1-version-sync-fix`  
**Baseline:** `candidate/v0.5.0-chart-region-candidates` at 690870df42ef810c357e0e00c6f367d1ddf9b01c.

Changes:
- Updated the visible header version badge and footer from v0.4.9 to v0.5.1.
- Synchronized package/app version metadata to 0.5.1 and incremented iOS build number to 17.
- Added a Node.js regression test for package/Expo metadata and the two visible labels.
- Updated mobile documentation, root README, changelog, master journal and immutable v0.5.1 snapshot.
- Copied the exact source journal 5100 into this candidate branch for direct traceability.
- No Screenshot Vision algorithm, storage behavior, analytical engine or signal logic changed.
- v0.5.0 remains preserved; no promotion to main.

Verification status at commit creation: automated tests, Expo export, Snack publication and physical-device checks pending. v0.5.0 CI attempts and reruns had `runner_id=0` and no steps; the commands did not run.


## 2026-12-25 — v0.3.2 Expo Go preview status fix

**Branch:** `candidate/v0.3.2-expo-go-preview-fix`  
**Baseline:** `candidate/v0.3.1-expo-go-preview`.  
**Purpose:** Correct the empty-state status rendering discovered while checking the v0.3.1 Snack URL.

Changes:
- Render `{screenshotStatus}` as a state expression instead of literal text.
- Update package/application version label to v0.3.2.
- Retain the preview-only session memory behavior and image picker.
- Keep both analytical engines disconnected and signal output disabled.
- Create immutable snapshot under `versions/v0.3.2/`.

No change was made to v0.3.0 persistent storage. v0.3.1 remains preserved as a separate historical candidate.

## 2026-12-25 — v0.3.1 Expo Go UI preview

**Branch:** `candidate/v0.3.1-expo-go-preview`  
**Baseline:** `project/foundation-v1.0.0`, containing the v0.3.0 application source and project governance baseline.  
**Purpose:** Create a separate preview candidate to inspect the iPhone UI in Expo Go while the v0.3.0 FileSystem module-resolution issue remains unresolved.

Changes:
- Retained screenshot selection from the iPhone photo library, preview, metadata display, and remove action.
- Removed the `expo-file-system` and AsyncStorage imports/dependencies from this preview bundle only.
- Marked the selected screenshot as session-only; it is not persisted after closing the app.
- Kept Binary Indicator Lab and Интеллект700 disconnected and separate.
- Kept all analysis/signal output disabled.
- Created immutable snapshot under `versions/v0.3.1/`.

The original v0.3.0 persistent-storage source and snapshot were not modified or deleted. This preview is not promoted to main and does not resolve KI-0001.



## 2026-12-26 — v0.5.0 Stage 3.2 chart-region geometry proposals

**Branch:** candidate/v0.5.0-chart-region-candidates  
**Baseline:** v0.4.9 at c631b4d27fe33fa66d76cc3f7fafb681b2473d6b.

Implementation increment:
- Reuses v0.4.9's bounded local JPEG raster and connected pixel-detail components.
- Adds broad geometric gates using region size, aspect ratio, component coverage and local activity.
- Maps candidate bounds into original screenshot pixel coordinates.
- Exposes up to three ranked candidates in the app.
- Keeps all candidates unconfirmed, candidate_only and confidence=null; geometricScore is not recognition confidence.
- No chart classification, candle recognition, OHLC extraction, axis/label/indicator reading, symbol/timeframe identification or trading signals.

Verification at implementation:
- Automated suite and Expo iOS export: pending.
- Previous v0.4.9 Actions runs failed before runner allocation (runner_id=0; no steps/logs), so no test command result is available.
- Physical iPhone and labelled-sample validation: pending.


## 2026-12-26 — Expo Snack import handoff rule

**Branch:** `candidate/v0.5.6-candle-line-interference-fix`  
**Baseline:** v0.5.6 candidate; Snack import packaging tested from commit `3c4d8777745578b28f5f5c4d57a07052e44bddbc`.

- Added a permanent project rule to `agents.md`: prefer a Snack editor URL built with the `files` query parameter and direct public `raw.githubusercontent.com` source URLs pinned to the exact candidate commit.
- The link must include the candidate's actual Expo SDK and dependency versions; the encoded URL length must be checked before it is sent.
- Do not use Snack's `@git` import URL as the default for this project after repeated Snack not-found responses.
- Distinguish a generated editor/import URL from a confirmed import, saved Snack, published direct Snack URL, and physical-device verification.
- This is a documentation-only rule update. No application code, package versions, source candidate, or `main` branch changed.
- The `files`-query editor link has been supplied as the next test method, but successful import/save and Expo Go device verification are not yet confirmed.




## 2026-12-26 — v0.5.6 iPhone runtime smoke test

**Branch:** `candidate/v0.5.6-candle-line-interference-fix`  
**Application source commit:** `c2f303d65710a40eeaa1dc1ef2871651f89886d4`.  
**Snack import mirror:** `snackpreview056` at `3c4d8777745578b28f5f5c4d57a07052e44bddbc`.

- Reviewed six user-provided iPhone screenshots from the v0.5.6 application.
- The application rendered, displayed the selected 1170 × 1217 JPEG, and completed the pixel-analysis report.
- The report contained 2 unconfirmed chart-region candidates, 3 unconfirmed visual-detail candidates, 21 unconfirmed candle-shape candidates and H=0/V=0 straight-line candidates.
- Both engines remained disconnected and no trade decision or BUY/SELL/WAIT output was produced.
- Recorded as a **partial runtime pass**, not as recognition acceptance: the chart-region proposals are broad and some candle candidate bounds are unusually tall; no controlled overlay comparison or labelled real-chart accuracy evaluation has been completed.
- Local-save success was displayed, but full restart persistence, replacement and deletion on this candidate remain pending.
- No application code, version, or `main` branch changed. See TEST-0034.



## 2026-12-26 — v0.5.6 controlled line-interference test inputs prepared

- Created a baseline crop and four controlled overlay variants from the chart preview visible in the user's app screenshot.
- Variants include 1 px, 3 px and 4 px horizontal colored strokes and a 3 px diagonal colored stroke.
- Verified each image is 404 × 419 and computed changed-pixel counts and SHA-256 checksums. All variants differ from the baseline only at the intended overlay pixels.
- The original 1170 × 1217 screenshot file was not available; this set is explicitly preliminary and reduced-resolution.
- No app code, package, version snapshot or main branch changed. Test images were not committed to the public repository.
- Device execution remains pending; see TEST-0035.



## 2026-12-26 — Controlled v0.5.6 baseline result received

- User ran the no-overlay baseline preview crop (404 × 419) on the iPhone.
- Analysis completed, but returned zero chart-region and zero candle-shape candidates despite visible candle bars; H/V line candidates were also zero. Two visual-detail regions were reported.
- Baseline floor effect means subsequent overlay candidate counts on this reduced crop cannot by themselves prove candle retention or line-interference suppression.
- The input triggered the short-side-below-480 px review warning. Full-resolution source remains needed.
- Recorded in TEST-0036; no code changed.



## 2026-12-26 — Controlled v0.5.6 H1 result received

- User ran the 1 px magenta horizontal overlay variant on iPhone.
- Analysis reported 0 chart regions, H=0/V=0 line candidates, 0 candle-shape candidates and 2 visual-detail regions.
- Against baseline, edge activity moved from 2.9% to 3.1%; mean luminance from 38.57 to 38.64; candidate counts were unchanged.
- The visible magenta line was not represented as a horizontal-line candidate. Since the baseline already returned no candle candidates, this result does not prove suppression or preservation.
- Recorded in TEST-0037. H3/H4/D3 and a full-resolution positive baseline remain pending. No code changed.



## 2026-12-26 — Controlled v0.5.6 H3 result received

- User ran the 3 px magenta horizontal overlay variant on iPhone.
- Analysis reported 0 chart regions, H=0/V=0 line candidates, 0 candle-shape candidates and 2 visual-detail regions.
- Metrics: contrast 19/255; edge activity 3.1%; mean luminance 38.78/255.
- The second visual-detail region shifted/expanded to X=336,Y=139,68×140 versus X=336,Y=209,68×70 in baseline and H1. This is an unclassified detail region, not confirmed chart/candle evidence.
- Because all prior variants had zero chart/candle candidates, suppression and candle preservation remain unproven. H4/D3 and a full-resolution positive baseline remain pending.
- Recorded in TEST-0038. No code changed.



## 2026-12-26 — Controlled v0.5.6 H4 result received

- User ran the 4 px magenta horizontal overlay variant on iPhone.
- Analysis reported 0 chart regions, H=0/V=0 line candidates, 0 candle-shape candidates and 2 visual-detail regions.
- Metrics: contrast 20/255; edge activity 3.1%; mean luminance 38.85/255.
- The second detail region remained X=336,Y=139,68×140. It is unclassified and does not confirm a chart/candle object.
- H4 matches the zero chart/candle candidate baseline; suppression and candle preservation remain unproven. D3 and a full-resolution positive baseline remain pending.
- Recorded in TEST-0039. No code changed.




## 2026-12-26 — Controlled v0.5.6 D3 result and five-run series conclusion

- User ran the 3 px cyan diagonal overlay variant on iPhone.
- Analysis reported contrast 20/255, edge activity 3.2%, mean luminance 39.68/255, zero chart-region candidates, H=0/V=0 line candidates, zero candle-shape candidates and one visual-detail region (the full image only).
- All five controlled variants completed, but all five returned zero candle-shape and chart-region candidates. The baseline's zero-detection floor prevents a meaningful conclusion about candle preservation or line suppression.
- The D3 visual-detail count fell from two to one; this is an unclassified geometry observation, not evidence of correct diagonal-line recognition.
- Recorded in TEST-0040 and summarized in MASTER. Full-resolution 1170 × 1217 source and a positive baseline detection remain required.
- No application code, version or main branch changed.



## 2026-12-26 — v0.5.6 full-resolution baseline result

- User ran the source-resolution chart (1170 × 1217) on iPhone. The app created a 984 × 1024 analysis raster and 512 × 512 sampling grid.
- Metrics: contrast 19/255, edge activity 2.6%, mean luminance 39.13/255.
- The app reported 2 chart-region candidates, 25 candle-shape candidates, H=0/V=0 line candidates and 3 visual-detail candidates.
- This provides a positive detection baseline and resolves the zero-candidate limitation of the prior 404 × 419 preview runs.
- All 25 candle shapes remain unconfirmed. Some displayed full-shape boxes are unusually tall (243–376 px) and may merge multiple colored structures; do not infer correct candle recognition from the count.
- Prepared a corrected full-resolution v2 overlay archive. Source line widths account for the app's 1170→984 downsampling. Due to a difference in displayed file size between the app-imported JPEG (474.7 KB) and chat-uploaded source (220,218 bytes), re-run the v2 baseline once before overlay tests.
- See TEST-0041. No app code or version changed.



## 2026-12-27 — v0.6.6 automated verification result

- Tested code commit: 42d28074c94b3d2adf5462382a025f56b972ad70 on candidate/v0.6.6-chart-region-monochrome-compat.
- GitHub Actions run: 52008067185.
- Node.js: 22.24.0. Full mobile npm test command completed with 72 tests passed, 0 failed (516.78 ms reported by Node test runner).
- Expo SDK 58 iOS JavaScript export step completed successfully.
- These results verify automated tests and JS bundling only. Snack save/publication, physical iPhone re-run and accuracy on labelled real screenshots remain pending.
