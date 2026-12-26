## Inline Snack URL method reviewed — 2026-12-26

- Retrieved all six v0.5.6 source files from the exact candidate branch and assembled the official `files` query format with SDK 58 and exact dependencies.
- Generated URL length: 121,698 characters.
- Snack's domain is behind Cloudflare; Cloudflare documents a 32 KB URI ceiling (414 beyond that). The oversized request was not sent. No Snack draft or persistent ID was created.
- Expo documents `files` for multi-file inline Snacks, but this URL is too large for this endpoint. The earlier successful v0.3.2 publication was recorded as `Snack.saveAsync({ ignoreUser: true })`, not inline query publication.
- `Snack.saveAsync` is still blocked by the current environment's DNS failure for `api.expo.dev`.

**Status:** no v0.5.6 Snack URL. No old Snack URL reused. No app source or version changed; no Runner; no promotion.

# v0.5.6 publication record

Status: PENDING.

No exact v0.5.6 Snack URL is available yet. Do not use a Snack link from v0.5.5 or any earlier version.

After a direct v0.5.6 Snack publication completes:
1. Record the exact Snack URL, app version, branch and source commit.
2. Send the direct Snack URL to the user for opening in Expo Go on iPhone.
3. Record physical-device results using real chart screenshots with horizontal/diagonal indicator overlays, including coordinate alignment, false positives, missed candles, latency and memory behaviour in `journals/TESTING.md`.

Snack publication alone is not device verification.

## Publication attempt update — 2026-12-26

- Workflow run: https://github.com/Yull-77/Binary-Intelligence/actions/runs/51920850632
- A rerun of the latest `validate-and-publish` job was requested and accepted by GitHub.
- The latest job again completed with failure before any workflow step (`steps=[]`); no job log artifact was available.
- Dependency installation, `npm test`, Expo iOS export, Snack dependency validation and `Snack.saveAsync` did not execute.
- **Status remains PENDING. No v0.5.6 Snack URL exists in this publication record.**
- The older v0.4.7 URL is not a substitute and must not be used to test v0.5.6.
- See `journals/TESTING.md`, TEST-0031.


## Direct Snack publication attempt — 2026-12-26 (blocked by unavailable Expo network access)

- Re-read the exact v0.5.6 candidate source from branch `candidate/v0.5.6-candle-line-interference-fix` and inspected the app entry imports, storage/vision modules, app config and package manifest.
- Prepared the Snack source manifest: `App.js`, `src/analysis/screenshotObservation.js`, `src/analysis/screenshotVisionCore.js`, `src/analysis/screenshotVisionRuntime.js`, `src/storage/screenshotStorage.js`, and `src/storage/screenshotBase64StorageCore.js`.
- Confirmed the dependency set from the candidate manifest: Expo SDK 58, `expo-image-picker@~58.0.10`, `expo-image-manipulator@~58.0.16`, `@react-native-async-storage/async-storage@2.2.0`, `jpeg-js@0.4.4`, and `base64-js@1.5.1` (React/React Native are supplied by the Expo runtime).
- Reviewed the official Expo Snack SDK and URL-parameter documentation. A persistent Snack URL requires saving the source to Expo servers; the documented SDK path is `Snack.saveAsync()`.
- Direct publish attempt could not reach `api.expo.dev`: the execution environment returned DNS failure, `Could not resolve host: api.expo.dev`. No connected direct Expo Snack publishing action is available in this session.
- **No Snack was saved; no Snack ID or direct URL was returned.** A query-string editor URL was not substituted because it is not a confirmed persistent publication and has not been verified as the agreed one-tap Expo Go handoff.
- GitHub Actions Runner was not started or rerun. No computer/local-Expo setup was requested from the user.
- No app source, package manifest, application version, version snapshot or `main` branch changed. The v0.5.6 candidate remains unpromoted; Expo Go device test remains pending.

**Status:** Snack publication BLOCKED by unavailable direct network access to Expo from this execution environment. Do not report v0.5.6 as published or device-verified until a real Snack URL exists and the user opens/tests it in Expo Go.
