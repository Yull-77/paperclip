# Persistent Screenshot Storage — v0.3.0

## Purpose

Keep the most recently selected chart screenshot available after the app is closed and reopened. This stage does not perform chart recognition or trading analysis.

## Storage model

- Image bytes are copied into the app's private Documents directory under `binary-intelligence-screenshots/`.
- A single AsyncStorage record stores the file URI, filename, MIME type, image dimensions, file size when available, save timestamp, and record version.
- The previous app-managed screenshot is removed only after a new image copy and metadata write both succeed.
- Startup validates the record, verifies the saved file still exists, then restores the image.
- Clear action removes the metadata and deletes only a file whose URI is inside the app-managed screenshot directory.

## Failure handling

- If image copy fails, the persistent record is not replaced.
- If metadata write fails, the newly copied file is deleted and the error is surfaced.
- If the saved file is missing or its record is invalid, the stale record is removed and no image is shown as restored.
- The UI does not claim persistence when save fails.

## Scope and privacy

This version stores data locally on the device. There is no server upload, cloud sync, or cross-device transfer. App uninstall may remove local app data.

## Verification status

Pure helper tests are part of the automated test suite. File-system behavior and restart restoration must still be tested in Expo Go on a physical iPhone.
