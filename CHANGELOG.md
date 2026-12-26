## v0.5.5 — 2026-12-26 — High-resolution line-candidate regression

Status: separate candidate; not promoted to `main`.

- Base: v0.5.4 at e8890ccd9860d1cfb1161503a98766ba5e8492f7.
- Adds a synthetic 473 × 512 portrait regression test confirming chart-region geometry and both horizontal/vertical line candidates remain available at high resolution.
- Verifies all line outputs remain unconfirmed, candidate-only, confidence null; original-source coordinates remain bounded; candle/grid recognition remains null and trade signals disabled.
- Fixes duplicate `src/versionConsistency.test.js` entry in the npm test command.
- Synchronizes app/package metadata to 0.5.5 / iOS build 21.
- Local Screenshot Vision test harness passed 12/12 on Node.js 22.16.0 using the v0.5.4 core source carried forward; full mobile suite and Expo export pending.
- GitHub hosted runner allocation remains unavailable, including isolated `ubuntu-latest` and `ubuntu-24.04` probes.

## v0.5.4 — 2026-12-26 — Higher-resolution Screenshot Vision sampling grid

Status: separate candidate; not promoted to `main`.

- Base: v0.5.3 at a8f8f46002ab1c8e302d09d258d06f1bd796aca4.
- Raises the default pixel-analysis sampling side from 256 to 512; the existing 512-side cap remains.
- Keeps the decoded JPEG analysis raster bounded to 1024 × 1024 pixels.
- Adds a regression test expecting a 473 × 1024 portrait raster to use a 473 × 512 sampling grid (242,176 samples).
- Displays the effective sampling-grid dimensions in the app.
- No line/candlestick classification, trading or analytical engine behavior changed.
- Automated test execution, Expo export, Snack and physical iPhone performance checks: pending.

## v0.5.3 — 2026-12-26 — Line response-band thickness refinement

Status: separate candidate; not promoted to `main`.

- Base: v0.5.2 at 39dd567e6740e6f39fa1c016ed5031bd1faa0627.
- Corrects the synthetic edge case where a two-sample line produced a four-sample adjacent-contrast response band and was rejected by the 1–3 sample thickness filter.
- Trims one response sample at each edge for response bands of at least three samples, then validates resulting candidate thickness (1–3 samples).
- Preserves raw `responseBandSamples` separately from `thicknessSamples`.
- Adds regression assertions for the trimmed two-sample result.
- Keeps all lines unconfirmed; no grid/axis/wick/body classification.
- Automated, Snack and physical-device checks remain pending.

## v0.5.2 — 2026-12-26 — Stage 3.3 foundation: visual line primitive candidates

Status: separate candidate; not promoted to `main`.

- Base: v0.5.1 at a9c587daa3ee3a1fb0ba5ec95045db43721abf33.
- Adds local contrast-support scans for long, thin horizontal and vertical fragments inside the top chart-region geometry proposal.
- Emits orientation, normalized coordinates, original screenshot pixel bounds, support ratio and mean contrast.
- Every line remains `unconfirmed_visual_line_candidate`, `candidate_only`, `confidence: null`.
- No classification as grid, axis, candle wick/body or market structure; no candle/OHLC/scale/label/indicator/instrument/timeframe recognition.
- Adds synthetic line tests, no-chart-region negative test and version consistency coverage.
- Automated tests, iOS export, Snack and physical-device/labelled-set validation: pending.

## v0.5.1 — 2026-12-26 — Version metadata synchronization correction

Status: separate candidate; not promoted to `main`.

- Base: v0.5.0 commit 690870df42ef810c357e0e00c6f367d1ddf9b01c.
- Corrects the visible header version badge and footer from v0.4.9 to v0.5.1.
- Synchronizes app/package version metadata to 0.5.1 and increments iOS build number to 17.
- Adds a regression test asserting package/Expo version equality and both visible version labels.
- Does not alter screenshot decoding, region geometry, persistence, engine boundaries or signal behavior.
- v0.5.0 remains preserved unchanged; immutable snapshot: `versions/v0.5.1/`.
- Automated tests, Expo iOS export, Snack publication and physical-device checks: pending.

## v0.5.0 — 2026-12-26 — Stage 3.2 chart-region geometry candidates

- Base: v0.4.9 commit c631b4d27fe33fa66d76cc3f7fafb681b2473d6b; candidate branch only.
- Adds geometry-based proposals for large connected pixel-detail regions that may correspond to the chart plot area.
- Candidate output includes normalized and original-image pixel coordinates, geometric evidence and a ranking score.
- Every proposal remains `unconfirmed_candidate` / `candidate_only`; confidence remains null. Geometric score is not a probability or recognition confidence.
- No confirmed chart classification, candle/body/wick recognition, OHLC extraction, axes, labels, indicators, symbol/timeframe recognition or trade signals.
- Automated checks, labelled screenshot evaluation and physical iPhone validation remain pending.

## v0.4.9 — 2026-12-26 — Stage 3.1 pure-JS decoder correction

- Base v0.4.8 commit 92a86c27a1caa9d4b079d3db4e164892895a7a42.
- Replaces Skia with jpeg-js 0.4.4 + base64-js 1.5.1 after SDK58 Snack peer dependency failure.
- Keeps ImageManipulator downscale to 1024 px and 1,048,576-pixel decoded buffer guard.
- Relaxes coordinate test to assert overlap, not exact tile rounding.
- Prevents screenshot deletion while pixel analysis is active.
- Full chart recognition and trade signals remain unimplemented; automated/device validation pending.

## v0.4.8 — 2026-12-26 — Stage 3.1 Screenshot Vision pixel foundation

Status: separate candidate; not promoted to main.

- Base branch: candidate/v0.4.7-asyncstorage-base64-screenshot; base commit: 1b2107ad62a09410119590cb42f8fd9d37a2586a.
- App/package version 0.4.8; iOS build 14; Expo SDK 58.
- Adds bounded 1024 × 1024 max analysis copy using Expo ImageManipulator and RGBA pixel decode through Skia.
- Measures average luminance, luminance spread, P90–P10 contrast and edge density.
- Finds connected areas with local texture/edge activity, maps them to original-image coordinates, labels them unconfirmed candidate-only with confidence null.
- Chart/candle/OHLC/scale/label/indicator/instrument/timeframe recognition remains unimplemented.
- Original image and Stage 2 storage remain unchanged; pixel buffers are transient.
- Trade fields stay disabled; both analytical engines remain disconnected.
- Automated tests, Expo export, Snack publication and physical-device pixel-decoding tests pending.

## v0.4.7 — 2026-12-26 — AsyncStorage Base64 screenshot persistence

Status: separate candidate; not promoted to main.

Baseline:
- Branch: candidate/v0.4.6-snack-preloaded-dependency-manifest.
- Base commit: 2d946ee117b25a8fb3e7da5c900dd5f98e13cbea.
- App/package version: 0.4.7; iOS build number 13; bundle ID com.yull77.binaryintelligence.

Reason:
- The user tested v0.4.6 on a physical iPhone and again received Unable to resolve module 'expo-file-system.js' before the app UI loaded.
- v0.4.7 removes the application's FileSystem import and package dependency instead of repeating another manifest-only FileSystem fix.

Included:
- ImagePicker JPEG Base64 output at maximum quality, without crop, using the iOS compatible representation mode.
- Local AsyncStorage persistence of image data and versioned metadata.
- Preview using the JPEG Base64 data-URI form.
- Two-slot replacement: stage and verify the new record, switch and verify the active pointer, then clear the inactive slot.
- Rollback attempt to the prior active pointer if activation fails.
- Clear active reference and both local slots.
- Nine deterministic Base64 storage-core tests.
- Separate immutable snapshot under versions/v0.4.7/.

Tradeoff:
- Base64 increases stored payload size by about one-third versus the binary JPEG. Large-image and low-storage behavior require device testing.

Verification:
- Local isolated Base64 core tests: PASS — 9/9.
- Mobile validation: PASS — workflow 51849035308; 29 tests passed, 0 failed; iOS export passed with 606 modules.
- Snack dependency validation/publication: PASS — workflow 51849035333; https://snack.expo.dev/ZREfpHM3vs9GOETd7ieqQ.
- Physical iPhone: PASS — no FileSystem error; image selection, preview and save/read-back succeeded. Full Expo Go close/reopen restore: PASS. Replacement: PASS — new `chart-1798233846483.jpg`, JPEG 2268 × 4032, 4.86 MB, replaced the prior image and automatically restored after a full restart. A 4.86 MB larger-image smoke test passed. Clear after restart remains pending.

No screenshot recognition, engine integration or trading signal logic added. v0.4.5 and v0.4.6 remain preserved with physical-device errors documented. No promotion to main.

## v0.4.6 — 2026-12-26 — Register SDK 58 preloaded modules in Snack manifest

Status: separate candidate; not promoted to `main`.

Baseline:
- Branch: `candidate/v0.4.5-snack-preloaded-expo-modules`.
- Base commit: `c05199c1984eacba237079b455a5dfbd898c68c8`.
- App/package version: 0.4.6; iOS build number 12; bundle ID `com.yull77.binaryintelligence`.

User-reported v0.4.5 failure:
- Expo Go reported `Unable to resolve module 'expo-file-system.js'` at `src/storage/screenshotStorage.js`.
- The app UI did not start.

Root cause from Snack SDK source:
- SDK 58 marks FileSystem and AsyncStorage as bundled/preloaded modules.
- Snack SDK skips external resolution for those modules when marked preloaded.
- The saved Snack manifest is serialized from the SDK's dependency state.
- v0.4.5 omitted the two entries entirely. Preloaded status does not automatically add omitted dependency entries to the saved manifest.

v0.4.6 correction:
- Pass exact-version entries for FileSystem and AsyncStorage to Snack SDK.
- Assert these entries remain in the resulting SDK state with exact versions and no errors.
- Assert ImagePicker has an external bundle handle while the two SDK 58 modules do not.
- Publish the exact validated dependency state.
- Preserve screenshot persistence code and tests unchanged.
- No chart recognition, engine integration or signal logic added.

Verification:
- Snack dependency-state validation and source publication: PASS; workflow 51847684556; https://snack.expo.dev/AL8-CFcItJXsJPF6ttdCj.
- Mobile validation: PASS; workflow 51847684339; 20 unit tests passed, 0 failed; Expo iOS export passed with 625 modules.
- Physical iPhone / Expo Go: pending; the published v0.4.6 link has not yet been retested on-device.

Snapshot: `versions/v0.4.6/`.

## v0.4.5 — 2026-12-26 — Snack SDK 58 preloaded module correction

Status: separate candidate; not promoted to `main`.

Baseline:
- Branch: `candidate/v0.4.4-snackager-prebundle-verification`.
- Package/app version: 0.4.5; iOS build number 11; bundle ID `com.yull77.binaryintelligence`.

Purpose:
- Correct the user-reported Snack runtime error `Unable to fetch module expo-file-system@~58.0.18 for ios`.

Root cause:
- The package version 58.0.18 is valid for Expo SDK 58.
- SDK 58 Snack runtime preloads `expo-file-system` and AsyncStorage.
- v0.4.2 listed these preloaded modules as external Snackager dependencies, triggering unnecessary package fetching.
- v0.4.5 omits the two preloaded packages from the external dependency list and resolves only `expo-image-picker@58.0.10` through Snackager.

Verification:
- Mobile validation workflow 51845711955: PASS; 20 tests passed, 0 failed; iOS bundle exported (625 modules).
- Snack dependency preflight and publication workflow 51845521777: PASS; ImagePicker handle verified; SDK 58 preloaded modules reused.
- Snack: https://snack.expo.dev/hJzLRU_BEkrYYoBnASatx.
- Physical iPhone / Expo Go runtime: NOT YET TESTED.

Snapshot: `versions/v0.4.5/`.

## v0.4.4 — 2026-12-26 — Snackager pre-bundle verification candidate

Status: preserved diagnostic candidate; not promoted.

- Added a preflight that waited for Snack dependency resolution and required a bundle handle for FileSystem.
- Run 51845092851 failed because SDK 58 correctly exposes FileSystem as a preloaded module without a separate Snackager bundle handle.
- The failure was a false assumption in the preflight, not evidence that expo-file-system@58.0.18 was invalid.
- This candidate is preserved; the corrected model is v0.4.5.

## v0.4.3 — 2026-12-26 — Snack dependency-resolution diagnostic candidate

Status: preserved diagnostic candidate; not promoted.

- Added a dependency-resolution preflight and explicit version assertions.
- The workflow did not produce a usable published Snack; workflow/control-script issues were superseded by v0.4.4 and v0.4.5.
- No previous candidate was overwritten.

---
## v0.4.2 — 2026-12-26 — Snack version-guard correction

Status: separate candidate; not promoted to `main`.

Purpose:
- Correct the v0.4.1 Snack workflow, which stopped before publication because its hard-coded package version assertion still expected 0.4.0.

Included:
- App/package version 0.4.2; iOS build number 8.
- Corrected Snack workflow version guard for 0.4.2.
- Updated app version label/footer and immutable snapshot under `versions/v0.4.2/`.
- Persistent screenshot save/restore/replace/clear behavior and local analysis-history scaffold are carried forward unchanged from v0.4.0.

Verification:
- v0.4.2 Snack publication: PASS; workflow 51843418221; https://snack.expo.dev/PvYwyVhk4HRybJMvPnLlH.
- Mobile validation: PASS; workflow 51843639960; 20 tests passed, 0 failed; Expo iOS bundle exported (625 modules).
- Physical iPhone/Expo Go persistence flow: NOT RUN.

Snapshot: `versions/v0.4.2/`.

## v0.4.1 — 2026-12-26 — Candidate version synchronization

Status: preserved candidate; Snack validation failed before publication.

Included:
- Synchronized app/package version to 0.4.1 and iOS build number 7.
- Corrected visible version label/footer and retained the v0.4.0 persistence implementation.
- Immutable snapshot under `versions/v0.4.1/`.

Verification:
- Mobile validation: PASS; 20 tests and iOS JavaScript export.
- Snack publication: FAIL before save because the workflow still asserted package version 0.4.0.
- This was a workflow guard error; the failure did not come from the storage test suite.
- The correction is preserved separately in v0.4.2 rather than overwriting v0.4.1.

Snapshot: `versions/v0.4.1/`.

---
## v0.4.0 — 2026-12-26 — Local persistent screenshot foundation

Status: separate candidate; not promoted to `main`.

Baseline:
- App base: `candidate/v0.3.5-cocoapods-workspace-fix` at `d87f4146456ae104ab160b671346cabce45c93b3`.
- Work plan: `journals/5100.md`, Stage 2.
- Package/app version: 0.4.0; iOS build number 6; bundle ID `com.yull77.binaryintelligence`.

Included:
- Restored app-private screenshot persistence using Expo SDK 58 FileSystem and AsyncStorage.
- Startup restore, save, replace, clear and managed-directory path checks.
- Transaction-like replacement: new file and metadata are verified before the old saved file is removed; failure keeps the prior saved record.
- Honest deletion status if metadata clears but file cleanup fails.
- Separate analysis-history storage scaffold with a versioned local envelope.
- Separate Snack publication workflow that supplies FileSystem and AsyncStorage dependencies explicitly.
- Immutable source snapshot at `versions/v0.4.0/`.

Verification:
- GitHub Actions mobile validation: PASS; 20 unit tests, 0 failures; iOS JS bundle exported (625 modules).
- Expo Snack source save: PASS; project saved at https://snack.expo.dev/Sk8NQvN54OihPTVzQKlee.
- Physical iPhone / Expo Go runtime, Photos permission, persistence after full restart, replacement and deletion: NOT RUN.

Explicit exclusions:
- Screenshot recognition and chart analysis.
- Binary Indicator Lab and Интеллект700 adapters.
- BUY / SELL / WAIT outputs.
- Market-data feed, cloud sync or paid AI service.

Snapshot: `versions/v0.4.0/`.
Approval: candidate only; user approval is required before promotion.

---
## v0.3.5 — 2026-12-25 — CocoaPods workspace detection correction

Status: separate candidate; not promoted to `main`.

Purpose:
- Correct the workspace selection error found in v0.3.4 iOS build logs.

Evidence and changes:
- v0.3.4 passed npm install, unit tests, Expo config validation, Expo Prebuild, and workspace-discovery step.
- The Xcode log showed `Target 'BinaryIntelligence' ... (no dependencies)`, confirming the workflow selected the nested `project.xcworkspace` instead of the top-level CocoaPods workspace.
- v0.3.5 limits discovery to top-level `ios/*.xcworkspace`, rejects the project-internal workspace, and verifies `contents.xcworkspacedata`.
- Retains `SWIFT_ENABLE_EXPLICIT_MODULES=NO` from v0.3.4.
- App logic remains unchanged.

Native Xcode rebuild and IPA packaging: pending. Physical iPhone installation/runtime: pending.

Snapshot: `versions/v0.3.5/`.

## v0.3.4 — 2026-12-25 — Xcode Swift module scanning compatibility candidate

Status: separate candidate; not promoted to `main`.

Purpose:
- Correct the native iOS build failure first observed in the v0.3.3 Xcode 27 IPA attempt.

Included:
- App/package version 0.3.4 and iOS build number 4.
- Xcode build setting `SWIFT_ENABLE_EXPLICIT_MODULES=NO` added to the unsigned iOS compile command.
- All v0.3.3 screenshot UI and disconnected-engine behavior retained.
- Separate build workflow, immutable snapshot, and Windows install guide.

Evidence:
- v0.3.3 passed dependency installation, unit tests, Expo configuration validation, Expo Prebuild, and Xcode workspace detection.
- Xcode 27 Release compilation failed because Swift bridging-header dependency scanning could not find `EXConstants.modulemap`.
- The v0.3.4 retry is pending.

No Apple account credentials are stored in GitHub. Physical iPhone verification remains pending.

Snapshot: `versions/v0.3.4/`.

## v0.3.3 — 2026-12-25 — Standalone iPhone IPA candidate

Status: separate candidate; not promoted to `main`.

Purpose:
- Package the existing session-only v0.3.2 interface as a standalone iOS app for installation through Sideloadly on Windows.

Included:
- App/package version 0.3.3 and stable bundle identifier `com.yull77.binaryintelligence`.
- Visible app version label updated to v0.3.3.
- GitHub Actions workflow uses an Xcode 27 macOS runner to generate the native project, compile an unsigned Release app, and package an IPA.
- Workflow artifact includes the unsigned IPA, SHA-256 checksum, and Windows installation guide.
- No Apple account credentials or signing certificates are stored in GitHub.

Unchanged behavior:
- Screenshot remains session-only and is not restored after app closure.
- Binary Indicator Lab and Интеллект700 remain disconnected.
- Screenshot recognition and BUY / SELL / WAIT outputs remain disabled.

Limitations:
- The unsigned IPA must be signed and installed through Sideloadly; tapping it on iPhone will not install it.
- Free Apple signing expires after 7 days; auto-refresh requires the computer to be available and the iPhone reachable.
- Physical iPhone installation and flow verification remain pending until tested.

Snapshot: `versions/v0.3.3/`.

## v0.3.2 — 2026-12-25 — Expo Go preview status fix

Status: separate candidate preview; not promoted to `main` and not a replacement for v0.3.0.

Purpose:
- Correction-only follow-up to v0.3.1: render the live screenshot status value correctly in the empty-screen state and show the v0.3.2 preview version label.

Included:
- Screenshot selection, preview, metadata card, and remove flow.
- Separate disconnected UI cards for Binary Indicator Lab and Интеллект700.
- No analysis or trading signal output.
- Expo SDK 58 and `expo-image-picker ~58.0.10`; no FileSystem or AsyncStorage dependency in this preview bundle.

Preview-only limitation:
- The selected screenshot stays in app memory only and is not restored after the app closes.
- The persistent-storage v0.3.0 implementation remains preserved and is not replaced.

Snapshot: `versions/v0.3.2/`.
Automated verification: GitHub Actions unit tests and Expo iOS JavaScript export passed; Snack publication returned ID `VvDUWsq01ncuyfDKAMaxH`.
Physical iPhone / Expo Go verification remains pending.



### v0.4.7 physical-device acceptance addendum — 2026-12-26

- Delete confirmation on iPhone: PASS — app reported removal from app and local storage.
- Full Expo Go close/reopen after deletion: PASS — empty-state message returned; no image reappeared.
- Combined with prior physical tests, screenshot save/restore/replace/delete lifecycle acceptance is complete for candidate v0.4.7.
- Stage 2 primary acceptance from journal 5100 is complete on v0.4.7. The analysis-history storage is a prepared/tested scaffold and will be populated in later analysis stages.
- Maximum screenshot size and low-storage/memory-pressure limits remain unmeasured.
- No app code changed in this documentation update; v0.4.7 remains a candidate and is not promoted.
