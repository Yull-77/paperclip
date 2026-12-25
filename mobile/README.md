# Binary Intelligence — mobile app

Candidate version: **v0.4.7**  
Framework: **Expo SDK 58 / React Native 0.88**  
Target: **iPhone / iOS**  
Bundle identifier: com.yull77.binaryintelligence

## Current scope

- Select one chart screenshot from the device photo library.
- Request a JPEG Base64 representation from Expo ImagePicker at maximum quality, without crop.
- Keep the JPEG Base64 data and a versioned metadata record in local AsyncStorage.
- Restore the screenshot after the app is reopened.
- Replace the previous screenshot through a two-slot write: stage and verify the new record, switch the active pointer, then clean the inactive slot.
- If staging or active-pointer switching fails, preserve or restore the previous active screenshot.
- Clear the active reference and both local screenshot slots.
- Display image metadata only; chart recognition is not implemented.
- Keep Binary Indicator Lab and Интеллект700 separate and disconnected.
- Keep BUY / SELL / WAIT disabled.

## Local data handling

Screenshot data remains in the device's app-local AsyncStorage. The app does not upload screenshots, use cloud sync or send images to analytics/AI services. The stored image is JPEG Base64; Base64 adds roughly one-third to the encoded payload length and can increase memory use for large images. If a storage write fails, the previous active screenshot is intended to remain available.

The analysis-history storage scaffold remains separate and does not yet receive analysis records.

## Expo Snack dependencies

- expo-image-picker@58.0.10 — externally bundled by Snackager.
- @react-native-async-storage/async-storage@2.2.0 — provided by the SDK 58 Snack runtime.
- expo-file-system — not used or declared by the v0.4.7 app.

The publish workflow verifies the dependency state and checks that the app storage adapter contains no FileSystem import. Published v0.4.7 Snack: https://snack.expo.dev/ZREfpHM3vs9GOETd7ieqQ. Mobile CI passed (29 tests, iOS export 606 modules). Snack publication is not proof of physical-device runtime or persistence.

## Checks

Run npm test. The suite includes the prior metadata/history/storage-core tests plus nine Base64 persistence tests using a deterministic in-memory adapter. These tests do not replace actual iPhone testing.

## Not implemented in v0.4.7

- OCR/computer vision or candle/level recognition.
- Binary Indicator Lab integration.
- Интеллект700 integration.
- Trading signals or combined decision logic.
- Market-data feeds, server upload or multi-device history.

## Version rule

Do not overwrite files under ../versions/. Every code iteration receives a new version and immutable snapshot. Candidate work stays off main until the user explicitly approves promotion.
