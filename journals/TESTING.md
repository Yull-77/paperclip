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

