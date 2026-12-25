# Binary Intelligence v0.4.0 — persistent screenshot foundation

**Status:** candidate; not promoted to main.  
**Base app candidate:** candidate/v0.3.5-cocoapods-workspace-fix at d87f4146456ae104ab160b671346cabce45c93b3.  
**Product plan:** journals/5100.md.  
**Implementation scope:** journal 5100, Stage 2 — app foundation and local screenshot persistence.

## Included

- Expo SDK 58 / React Native 0.88 app.
- Select a chart screenshot from the iPhone photo library.
- Copy the selected image to the app-private Documents directory.
- Store versioned file metadata in AsyncStorage.
- Restore the saved image after the app reopens.
- Replace the saved image only after a new file copy is verified and metadata is written successfully.
- Remove the saved metadata and app-managed image on clear.
- Validate that restore/delete operations only use files inside the app-managed screenshot directory.
- Preserve the prior saved screenshot if copying or metadata persistence for a replacement fails.
- Add a testable analysis-history storage core and adapter scaffold. No history records are generated until future analysis exists.
- Publish an Expo Snack candidate with explicit SDK 58 dependencies for FileSystem and AsyncStorage.

## Explicitly excluded

- Screenshot recognition, OCR or candle extraction.
- Binary Indicator Lab or Интеллект700 integration.
- BUY / SELL / WAIT outputs.
- Market-data feed, cloud storage, remote image upload or paid AI services.
- Any change to the source Pine Script.

## Data and privacy

The app stores screenshot bytes and metadata on the device in app-private storage. The Snack publishing workflow publishes demo source code only; it does not upload user screenshots. The code does not add a backend, analytics or cloud sync.

## Verification

See VERIFICATION.md. Automated unit tests and iOS JavaScript export passed in GitHub Actions. Snack source publication passed with explicit dependencies. Physical-device persistence and runtime resolution still require testing on the user's iPhone.

The app version remains a candidate. Promotion requires explicit user approval.
