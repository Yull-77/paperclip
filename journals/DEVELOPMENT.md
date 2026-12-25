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

