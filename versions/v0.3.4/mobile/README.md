# Binary Intelligence — mobile app

Candidate version: **v0.3.4**  
Framework: **Expo SDK 58 / React Native 0.88**  
Target: **iPhone / iOS 16.4+**  
Bundle identifier: `com.yull77.binaryintelligence`

## Current scope

- Standalone iOS app build from the existing v0.3.2 session-only interface.
- Select, preview, and remove a chart screenshot from the iPhone photo library.
- Display image metadata supplied by iOS.
- Keep Binary Indicator Lab and Интеллект700 separate and visibly disconnected.
- Keep BUY / SELL / WAIT disabled until both analytical engines are integrated and verified.
- Screenshot remains in app memory for the current session only; persistent storage is not part of this version.

## iPhone installation

This source builds an **unsigned IPA**. The IPA cannot be installed by tapping it on the iPhone. Use Sideloadly on Windows to sign it with your own Apple ID and install it over USB.

See [the Windows installation guide](../versions/v0.3.4/INSTALL-WINDOWS.md).

The free Apple signing profile expires after 7 days. Sideloadly offers automatic refresh, subject to the computer being available and the iPhone being reachable. A free Apple account is limited to three simultaneously sideloaded apps. See the [Sideloadly FAQ](https://sideloadly.io/faq.html).

## Checks

Run existing unit tests with `npm test`. The iOS IPA build is performed by the versioned GitHub Actions workflow on an Xcode 27 macOS runner. A successful build validates compilation and packaging only; app launch, Photos permission, selection, and removal still require a physical-iPhone test.

## Version rule

Do not overwrite files under `../versions/`. Every code iteration gets a new version snapshot and a matching root `CHANGELOG.md` entry. Candidate work stays off `main` until the user explicitly approves promotion.
