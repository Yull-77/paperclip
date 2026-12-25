# Persistent screenshot storage — v0.4.0

## Goal

Persist the latest selected chart screenshot locally on the iPhone and restore it after a full app restart. This stage does not inspect the image or generate a trade signal.

## Files and layers

- mobile/src/storage/screenshotStorageCore.js — storage state machine that depends on injected file and key-value adapters.
- mobile/src/storage/screenshotStorage.js — Expo SDK 58 / AsyncStorage implementation.
- mobile/src/storage/screenshotStorageUtils.js — storage key, app-managed directory, extension and record validation.
- mobile/src/storage/screenshotStorageCore.test.js — deterministic tests for save, restore, replace, failed writes, stale files and clear.
- mobile/src/storage/analysisHistoryStorageCore.js — local versioned analysis-history storage scaffold.
- mobile/src/storage/analysisHistoryStorage.js — AsyncStorage adapter.

## Save transaction

1. Accept only a local file:// URI from the image picker.
2. Read the previous versioned record.
3. Ensure the app-managed Documents directory exists.
4. Copy the source image to a uniquely named file inside that directory.
5. Verify the copied file exists and its URI is inside the managed directory.
6. Write the new versioned metadata record to AsyncStorage.
7. Only after the new metadata write succeeds, attempt to remove the previous managed image.

If copying or writing the record fails, the new copy is removed where possible and the prior saved record remains intact. A prior file cleanup failure does not invalidate the newly committed record.

## Restore

On startup, parse and validate the record, ensure its URI is inside the app-managed directory and verify that the file exists. Invalid or stale records are removed; no missing image is presented as successfully restored.

## Clear

Remove the saved reference and then delete only the image whose URI is inside the app-managed directory. If file deletion fails after metadata has been removed, return a warning status rather than claiming full cleanup.

## Analysis history scaffold

A versioned AsyncStorage envelope supports list/append/remove/clear. Entries require an ID and creation timestamp. The UI does not yet create analysis entries because image recognition and analytical engines are not implemented.

## Privacy

Screenshot bytes and metadata remain in app-private local device storage. No screenshot is uploaded to GitHub, Snack, analytics or a project backend. App uninstall may remove app-private data.

## Verification

Automated tests cover the pure storage logic using an in-memory adapter. They do not prove physical filesystem behavior. Device testing after a full force-close/reopen is mandatory.
