# Binary Intelligence — mobile app

Candidate version: **v0.3.0**  
Framework: **Expo SDK 58 / React Native 0.88**  
Platforms: iOS and Android

## Current scope

- Select, preview, and remove a chart screenshot from the device library.
- Copy the selected image into the app's persistent Documents directory.
- Store the local file URI and metadata in AsyncStorage.
- Restore the saved image after the app is reopened.
- Remove both the stored metadata and the app-managed image when the user clears the selected screenshot.
- Build a local structured observation record with filename, MIME type, dimensions, and file size when available.
- Keep Binary Indicator Lab and Интеллект700 separate and unconnected.
- Keep BUY / SELL / WAIT disabled until both analytical engines are integrated and verified.

## Data storage and privacy

The screenshot and its metadata are stored locally inside this app's private device storage. This version does not upload the image to a server or to GitHub. Removing the selected screenshot removes the app-managed copy and its saved metadata. Uninstalling the app may remove its local data.

## Not implemented in v0.3.0

- Computer vision, OCR, candle or price-level recognition.
- Binary Indicator Lab integration.
- Интеллект700 integration.
- Combined decision logic, trading signals, server sync, or multi-device history.

## Checks

Run metadata and storage-helper tests with:

```sh
npm test
```

The GitHub Actions validation completed successfully: dependencies installed, all 9 unit tests passed, and the iOS JavaScript bundle exported. Actual file copying, app restart restoration, and removal still require verification in Expo Go on a physical iPhone.

## Version rule

Do not overwrite files under `../versions/`. Every code iteration gets a new version snapshot and a matching root `CHANGELOG.md` entry. Candidate work stays off `main` until the user explicitly approves promotion.
