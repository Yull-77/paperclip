# Known issues and blockers

Last reviewed: 2026-12-26

## KI-0001 — Expo Snack runtime cannot resolve expo-file-system

**Status:** Resolved for v0.4.7 by removing the FileSystem dependency; legacy snapshots remain affected  
**First reported:** 2026-12-25  
**Affected candidate:** v0.3.0 screenshot persistence  
**Observed symptom:** The user opened the published Snack on iPhone and shared a red runtime error stating it could not resolve `expo-file-system`.

**What is known:**
- The v0.3.0 application imports the modern `Directory`, `File`, and `Paths` API from `expo-file-system`.
- `mobile/package.json` declares `expo-file-system` as an SDK 58-compatible dependency.
- Snack SDK diagnostics previously reported an empty missing-dependency list, and Snack IDs were successfully created.
- A successful Snack save/publish does not prove that its runtime bundler installed and resolved native modules.
- The actual runtime error has not been reproduced and fixed with a passing iPhone test.
- A separate v0.3.1 preview omits FileSystem/AsyncStorage, but this does not resolve the v0.3.0 issue.

**Required investigation:**
1. Confirm Expo SDK 58 dependency compatibility and the exact package API.
2. Compare Snack's resolved dependency graph with the app package manifest.
3. Inspect the runtime bundle error and package resolver logs.
4. Test a minimal isolated project using the same SDK and filesystem API.
5. Determine whether the failure is dependency registration, Snack runtime limitation, version mismatch, or API mismatch.
6. Preserve persistent screenshot saving in v0.3.0; do not treat its omission from the separate preview as a fix.
7. Verify the original persistence flow on a physical iPhone before closing this issue.



**2026-12-26 addendum — v0.4.0 investigation:** A separate candidate now explicitly declares `expo-file-system ~58.0.18` and `@react-native-async-storage/async-storage 2.2.0` in its Snack dependency manifest. The Snack source save passed at https://snack.expo.dev/Sk8NQvN54OihPTVzQKlee. This does not yet demonstrate that the user's Expo Go runtime resolves the modules; the issue stays open until the candidate is opened on the physical iPhone and the storage flow passes.

**Acceptance:** The persistent-storage candidate opens without a module-resolution error in the target iPhone runtime; select/save/force-close/reopen/restore/delete tests pass. Update this issue with evidence and close it only after those checks.



**2026-12-26 v0.4.2 addendum:** Mobile validation passed (20/20 unit tests and Expo iOS export) and Snack source publication passed with explicit SDK 58 storage dependencies. Published Snack: https://snack.expo.dev/PvYwyVhk4HRybJMvPnLlH. This does not close the issue: actual Expo Go runtime resolution on the physical iPhone is still unverified.


**2026-12-26 v0.4.5 root-cause correction:** The user supplied physical iPhone screenshots of the `Unable to fetch module expo-file-system@~58.0.18 for ios` error. Investigation confirmed that SDK58 Snack runtime preloads FileSystem and AsyncStorage; the package version 58.0.18 itself is valid. v0.4.5 no longer requests these modules as external Snackager packages and resolves only `expo-image-picker@58.0.10` externally. Mobile CI and Snack preflight/publication passed (20/20 tests, 625-module iOS export, published Snack https://snack.expo.dev/hJzLRU_BEkrYYoBnASatx). This is an implementation correction, but the issue remains OPEN until the user confirms the red error is gone on the physical iPhone and completes the image save/restart/restore/replace/clear tests.

**2026-12-26 v0.4.5 physical-device failure:** The user opened the v0.4.5 Snack on iPhone and received `Unable to resolve module 'expo-file-system.js'`. This confirms the v0.4.5 correction did not fix runtime resolution. The v0.4.6 candidate registers FileSystem and AsyncStorage in the saved Snack dependency manifest at exact versions while relying on SDK 58 to skip external bundles. v0.4.6 mobile validation passed (20/20 tests and 625-module iOS export), and its Snack dependency-state validation/publication passed at https://snack.expo.dev/AL8-CFcItJXsJPF6ttdCj. Physical-device verification remains pending. Keep KI-0001 open until the app starts on iPhone and the screenshot flow passes.

**2026-12-26 v0.4.6 publication update:** The corrected Snack dependency-manifest workflow passed. The published project is https://snack.expo.dev/AL8-CFcItJXsJPF6ttdCj. CI confirmed FileSystem 58.0.18 and AsyncStorage 2.2.0 remain in the saved dependency state as SDK 58 preloaded modules without external bundle handles, and ImagePicker 58.0.10 resolved externally. This is not physical-device verification. KI-0001 remains open pending iPhone startup and persistence tests.

**2026-12-26 v0.4.6 physical-device failure:** The user opened the v0.4.6 Snack on a physical iPhone and again received Unable to resolve module 'expo-file-system.js' before the app UI started. This confirms the dependency-manifest correction did not make FileSystem available in the runtime used on the device.

**v0.4.7 alternative implementation:** The new candidate removes the app's FileSystem import and dependency. It obtains JPEG Base64 from Expo ImagePicker and stores the image plus metadata in AsyncStorage. A two-slot replacement process verifies the staged record and active pointer before cleaning the prior slot. This is a new persistence backend, not proof of resolution: mobile CI, Snack publication and physical-device testing are still required. KI-0001 remains OPEN until the user sees the v0.4.7 interface and completes the screenshot lifecycle tests.

**2026-12-26 v0.4.7 update:** v0.4.7 removes the app's FileSystem import/dependency and instead uses ImagePicker JPEG Base64 with local AsyncStorage. Mobile CI passed (29/29 tests; iOS export 606 modules) and Snack dependency validation/publication passed: https://snack.expo.dev/ZREfpHM3vs9GOETd7ieqQ. The user confirmed on a physical iPhone that the UI opens, image selection/preview and local save work, the saved screenshot restores after a full close/reopen, and a different screenshot replaces the prior one and also restores after a full restart. A 4.86 MB / 2268 × 4032 JPEG passed a basic save/restore smoke test. Only clear-after-restart remains outstanding under KI-0002.

## KI-0002 — v0.3.0 persistence not yet verified on physical iPhone

**Status:** Open  
**Reason:** Automated tests and iOS bundling passed, but actual save/restore/delete behavior after a full app restart has not been recorded as tested on a physical device.

**Acceptance:** Complete Level E tests in `docs/TEST-STRATEGY.md` and record device/build details.



**2026-12-26 v0.4.2 automated checks:** 20 unit tests passed, the iOS JS bundle exported, and the Expo Snack source was published. These checks do not exercise the physical iPhone filesystem. The device acceptance steps remain open.
## KI-0003 — Analytical engines are not connected

**Status:** Planned / not started  
**Reason:** The current app shows disconnected placeholders for Binary Indicator Lab and Интеллект700. Their source versions and formal app adapter contracts have not yet been imported/reviewed in this repository.

**Acceptance:** Separate adapter implementation, explicit source provenance, parity fixtures, and passing independent regression tests for each engine.

## KI-0004 — Screenshot visual recognition is not implemented

**Status:** Not started  
**Reason:** v0.2/v0.3 only record image metadata. Candles, levels, patterns, labels, and indicators are not recognized.

**Acceptance:** A versioned observation schema, labelled validation set, and measured accuracy before use as engine input.

## KI-0005 — Market-data augmentation is not designed

**Status:** Not started  
**Reason:** Screenshot metadata cannot supply exact OHLC/tick history or hidden indicator values. No authoritative market-data provider or synchronization contract has been approved.

## KI-0006 — v0.3.1 preview is session-only

**Status:** Intentional preview limitation  
**Reason:** The v0.3.1 Expo Go preview stores the selected image in application memory only and does not restore it after closing the app. The persistent implementation remains in v0.3.0.

**Acceptance:** No persistence acceptance applies to the preview. Complete and verify persistence against v0.3.0 after KI-0001 is resolved.




**2026-12-26 v0.4.5 addendum:** The Snack dependency configuration has been corrected to use Expo SDK58 preloaded FileSystem/AsyncStorage modules. The new published Snack is https://snack.expo.dev/hJzLRU_BEkrYYoBnASatx. Automated checks passed; actual iPhone runtime/persistence remains pending.

## KI-0007 — v0.4.0 persistent screenshot flow not yet device-verified

**Status:** Open / physical-device check pending  
**Candidate:** `candidate/v0.4.0-persistent-screenshot`  
**Automated evidence:** 20/20 unit tests passed and Expo iOS JavaScript export passed in workflow 51842224807. Snack source publication passed in workflow 51842336612.

**Not yet verified on a physical iPhone:**
- Expo Go opens the v0.4.0 Snack without module-resolution errors.
- Photos permission and picker result.
- Copy into app-private Documents storage.
- Full force-close/reopen restores the saved screenshot.
- Replacement preserves only the new image after successful save.
- Clear removes the stored reference and managed file.
- Large image, cancellation and interrupted/low-storage behavior.

Do not mark persistence device-verified or close this issue until these checks are run and the device/build details are recorded in `journals/TESTING.md`.


**2026-12-26 v0.4.7 final physical-device acceptance:** The user pressed «Убрать скриншот» and the app confirmed removal from application and local storage. After fully closing Expo Go and reopening the same Snack, the app displayed «Сохранённого скриншота пока нет» and no image returned. Together with the recorded launch, save, restore and replacement tests, this completes the primary v0.4.7 screenshot persistence acceptance. KI-0001 is resolved for v0.4.7; legacy snapshots that still import FileSystem remain unchanged and can still exhibit their old issue. The separate v0.3.0 historical persistence check remains a legacy record and is not the active v0.4.7 candidate.


## KI-0008 — Screenshot Vision is currently a pixel-metric foundation only

**Status:** In progress  
**Candidate:** `candidate/v0.4.8-screenshot-vision-pixel-foundation`

v0.4.8 measures pixel luminance/contrast/edge activity and extracts connected visual-detail candidate regions. It does not identify charts, candles, bodies/wicks, OHLC, price/time scales, labels, indicators, instrument or timeframe. Photographs and app UI may also contain high-detail regions.

**Acceptance:** verify native pixel decoding on a physical iPhone using chart and non-chart images; inspect candidate boxes; then implement each recognition layer in separate tested increments. Every observation must keep source, coordinates, confidence (or explicit null) and status. No trade output may be generated by this vision layer.

## KI-0009 — v0.4.8 Skia Snack peer dependency failure

Mitigation in v0.4.9 replaces Skia with pure-JS JPEG decode. Automated and device validation pending.


## KI-002 — Chart-region geometry is candidate-only (v0.5.0)

The pixel-detail geometry heuristic proposes large textured regions but has not been evaluated on a labelled set of real chart and non-chart screenshots. It must not be presented as confirmed chart recognition or used as engine input. Candidate ranking scores are not calibrated probabilities or confidence values. Physical iPhone and labelled-sample validation remain required.


## KI-0010 — GitHub Actions runner allocation unavailable during v0.5.0 validation

**Status:** Open / external CI infrastructure blocker  
**Affected candidate:** v0.5.0 chart-region geometry proposals.

Both mobile validation and Snack publication runs (51898075594 and 51898075651) completed as failures before a runner was assigned. GitHub's job records show `runner_id=0`, an empty `steps` array, and no downloadable job logs. Re-running the failed jobs produced the same result. No dependency installation, unit test, Expo export or Snack publication command ran.

This evidence does not establish a source-code failure or success. Re-run the exact automated checks when a runner is available and record the actual step results. v0.5.1 includes a version synchronization regression test, but its CI remains pending until a runner executes it.


## KI-0011 — Visual line candidates are not classified market structures

**Status:** In progress / research validation pending  
**Candidate:** v0.5.2 line primitive candidates.

The current detector scans contrast support along rows and columns inside the first chart-region geometry proposal. Thin long runs may correspond to chart gridlines, separators, image edges, candle shadows or UI elements. The detector does not distinguish these classes.

Every output is explicitly `unconfirmed_visual_line_candidate`, `candidate_only`, with confidence null. It must not be used as a confirmed input to Market Understanding or either trading engine.

**Acceptance:** Run automated synthetic tests; inspect physical iPhone output; assemble manually labelled chart and non-chart screenshots; measure detection coverage and false-candidate rate; only then design separately validated grid/axis/wick/body classification.


## KI-0012 — Line response thickness is estimated on a downsampled grid

**Status:** In progress / automated and real-image validation pending  
**Candidates:** v0.5.2 and v0.5.3.

The detector measures contrast-response bands on the downsampled analysis grid (maximum 256 samples per side). A thin line can activate adjacent rows/columns on both edges. v0.5.3 trims one outer sample from each side when the response band has at least three samples and records the original band width separately.

This is a geometric heuristic. The 1–3 sample result is not a physical pixel thickness and cannot establish whether the source is a gridline, axis, candle wick or UI edge.

**Acceptance:** execute synthetic unit tests; compare coordinates and thickness against manually labelled source images at multiple scales, resolutions and contrast levels; quantify misses and false candidates; inspect on iPhone before downstream use.


## KI-0013 — GitHub Actions jobs terminate before hosted runner assignment

**Status:** Open / repository-account infrastructure investigation  
**Affected:** v0.5.0, v0.5.1 and v0.5.3 candidate validation and Snack publishing.

Latest v0.5.3 evidence:
- Mobile run 51904003926: job 160473796329; rerun job 160474579533.
- Snack run 51904034682: job 160473895899; rerun job 160474588769.
- Each job requested `ubuntu-latest`, returned `runner_id=0`, an empty runner name and zero executed steps.

The commands for dependency installation, tests, Expo export and Snack publication did not execute. The latest public GitHub Status snapshot checked at the time reported no unresolved incident, but its timestamp (03:14 UTC) preceded these runs (05:37–05:38 UTC). The exact cause remains unknown; do not classify this as an application-code failure.

Next diagnostic: verify repository Actions are enabled and inspect Settings → Actions → Runners / available hosted-runner capacity and usage; if the same zero-runner behavior persists, send the run IDs and job IDs to GitHub Support. Resume the full suite once a hosted or approved self-hosted runner actually executes the steps.


## KI-0014 — Higher-resolution sampling requires device performance and image-quality validation

**Status:** In progress / device and labelled-set checks pending  
**Candidate:** v0.5.4.

v0.5.4 raises the default per-side analysis sampling limit from 256 to 512. For a portrait analysis raster of 473 × 1024, the sampling grid grows from 256 × 256 (65,536 values) to 473 × 512 (242,176 values). This provides more local spatial detail for later work, but also increases per-pixel processing.

**Acceptance:**
- Execute the new synthetic sampling test and full test suite.
- Export and open on a physical iPhone.
- Measure analysis time and memory on small and large screenshots.
- Compare identical inputs at 256 and 512 sampling against a manually labelled chart/non-chart set.
- Confirm line geometry does not become less stable and no new false classification is introduced.
- Keep all extracted objects unconfirmed until measured recognition performance is adequate.


**2026-12-26 runner probe addendum:** Added minimal GitHub Actions workflows on `diagnostic/actions-runner-probe`, one using `ubuntu-latest` (run 51912083323, job 160499469818) and one using `ubuntu-24.04` (run 51912198047, job 160499831823). Both contained only an echo command and still failed with `runner_id=0`, empty runner name and zero steps. This confirms the blocker occurs before checkout, package install, tests or Expo. The exact cause remains unconfirmed; check repository Actions settings, account runner entitlement/usage and GitHub Support. Do not count these runs as application-code failures.



**2026-12-26 v0.5.5 runner update:** Mobile validation run 51913321059 / job 160503395963 and Snack publication run 51913321121 / job 160503396279 both requested `ubuntu-latest`, returned `runner_id=0` and no executed steps. The v0.5.5 local Screenshot Vision harness had already passed 12/12 on Node.js 22.16.0, but the full mobile suite, Expo export and Snack publication remain unverified. The minimal probes on both ubuntu-latest and ubuntu-24.04 also failed before steps; the issue is not resolved.
