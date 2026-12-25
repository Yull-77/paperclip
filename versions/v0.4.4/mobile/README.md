# Binary Intelligence — mobile app

Candidate version: **v0.4.0**  
Framework: **Expo SDK 58 / React Native 0.88**  
Target: **iPhone / iOS**  
Bundle identifier: `com.yull77.binaryintelligence`

## Current scope

- Select a chart screenshot from the device photo library.
- Copy the image into the app-private Documents directory.
- Save a versioned metadata record in local AsyncStorage.
- Restore the saved screenshot after the app is reopened.
- Replace the previous screenshot only after the new file and metadata are verified.
- Clear the saved metadata and app-managed image.
- Display image metadata only; chart recognition is not implemented.
- Keep Binary Indicator Lab and Интеллект700 separate and disconnected.
- Keep BUY / SELL / WAIT disabled.

## Local data handling

Screenshot bytes and metadata stay on the device in app-private storage. There is no screenshot upload, cloud sync, analytics or remote processing. Removing the screenshot removes its saved reference and attempts to delete only the managed app-private file. App uninstall may remove local app data.

An analysis-history storage scaffold is included for later stages. It does not yet receive analysis records because there is no screenshot recognition or analytical output.

## Expo Go preview

Snack candidate: Expo Snack link will be recorded after verified dependency resolution.

The Snack workflow explicitly lists Expo SDK 58 dependencies:
- expo-image-picker ~58.0.10
- expo-file-system ~58.0.18
- @react-native-async-storage/async-storage 2.2.0

Snack source publication and iOS JavaScript export passed. Physical iPhone runtime, Photos permissions, persistent save/restart/restore, replacement and clear still require testing.

## Checks

Run the unit suite with `npm test`. Current automated result: 20 tests passed, 0 failed. The test suite uses in-memory adapters for storage-core logic; it does not verify physical iOS filesystem persistence.

## Not implemented in v0.4.0

- OCR/computer vision or candle/level recognition.
- Binary Indicator Lab integration.
- Интеллект700 integration.
- Trading signals or combined decision logic.
- Market-data feeds, server upload or multi-device history.

## Version rule

Do not overwrite files under `../versions/`. Every code iteration gets a new version snapshot and a matching root `CHANGELOG.md` entry. Candidate work stays off `main` until the user explicitly approves promotion.
