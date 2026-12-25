# Binary Intelligence v0.3.5 — CocoaPods workspace detection candidate

Status: candidate; not promoted to `main`.

## Purpose

Correct the Xcode workspace selection bug found in the v0.3.4 build logs. The prior script selected `BinaryIntelligence.xcodeproj/project.xcworkspace` (the project-internal workspace) instead of the top-level CocoaPods workspace. Xcode consequently showed the app target as having no dependencies and could not find the generated Expo module maps.

## Changes from v0.3.4

- App/package version 0.3.5 and iOS build number 5.
- Workspace discovery is restricted to top-level `ios/*.xcworkspace`.
- The script rejects a workspace nested inside an `.xcodeproj` and validates `contents.xcworkspacedata`.
- The workspace and scheme listing is printed before compilation for auditability.
- Retains `SWIFT_ENABLE_EXPLICIT_MODULES=NO` as a build compatibility setting.
- No analytical or screenshot logic changes.

## App behavior retained

- Select, preview, and remove a screenshot in the current session only.
- No persistence after app closure.
- Binary Indicator Lab and Интеллект700 remain separate and disconnected.
- No screenshot recognition, market-data reconstruction, combined decision, or BUY / SELL / WAIT output.

## Installation

If the native build succeeds, the unsigned IPA is signed and installed through Sideloadly on Windows with the user's own Apple ID. See `INSTALL-WINDOWS.md`.

## Verification requirements

The GitHub Actions build must show the top-level CocoaPods workspace and dependencies in the scheme before a successful IPA build can be claimed. Physical iPhone installation, launch, Photos permission, selection, preview, and removal remain separate tests.
