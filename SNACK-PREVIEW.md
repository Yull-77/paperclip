# Expo Snack import mirror — v0.5.6

This branch is a packaging mirror for importing the exact Binary Intelligence v0.5.6 candidate into Expo Snack.

- Application source branch: `candidate/v0.5.6-candle-line-interference-fix`
- Application source commit: `c2f303d65710a40eeaa1dc1ef2871651f89886d4`
- Application version: `0.5.6`
- Expo SDK: `58`
- iOS build number: `22`

The files placed at the repository root are byte-identical Git blobs copied from the `mobile/` project at the source commit. No application logic, dependencies, version, or configuration was changed. This branch only places the app entry point, manifest, Expo config, and its six required source modules at the repository root so a repository-root importer can resolve them.

Required files:
- `App.js`
- `app.json`
- `package.json`
- `src/analysis/screenshotObservation.js`
- `src/analysis/screenshotVisionCore.js`
- `src/analysis/screenshotVisionRuntime.js`
- `src/storage/screenshotStorage.js`
- `src/storage/screenshotBase64StorageCore.js`

This is not a published Snack and is not device verification. Record a Snack URL only after Snack itself returns or confirms one. The source candidate and `main` remain unchanged.
