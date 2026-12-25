# Binary Intelligence v0.3.4 — iPhone installer candidate

Status: candidate; not promoted to `main`.

## Purpose

A follow-up native iOS build candidate for v0.3.3. It applies a targeted Xcode build setting to avoid the missing CocoaPods module-map dependency scan seen under Xcode 27.

## Changes from v0.3.3

- App/package version bumped to 0.3.4; iOS build number set to 4.
- The iOS IPA build passes `SWIFT_ENABLE_EXPLICIT_MODULES=NO` to Xcode.
- Retains the Expo SDK 58 / React Native 0.88 app, bundle identifier, and existing UI.
- Adds a separate immutable snapshot and workflow.

The setting is a build-tool compatibility workaround. It does not change app analytical or screenshot logic.

## App behavior retained

- Select, preview, and remove a screenshot in the current session.
- Screenshot is not persisted after the app closes.
- Binary Indicator Lab and Интеллект700 remain separate and disconnected.
- No screenshot recognition, market-data reconstruction, combined decision, or BUY / SELL / WAIT signal output.

## Installation

If the workflow succeeds, its unsigned IPA must be signed and installed through Sideloadly on Windows with the user's own Apple ID. See `INSTALL-WINDOWS.md`.

A free Apple signing profile expires after 7 days. Sideloadly offers automatic refresh, subject to the device being reachable from the computer.

## Verification requirements

A successful macOS workflow proves compilation and IPA packaging, not that the app runs on a physical iPhone. The user must still test first launch, Photos permission, screenshot selection, preview, and removal. This candidate must not be promoted until the user approves it.
