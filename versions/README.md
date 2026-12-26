# Immutable version snapshots

This directory stores immutable application and documentation baselines.

- Application code snapshots: `versions/vMAJOR.MINOR.PATCH/`.
- Significant project-governance/documentation snapshots: `versions/project-<name>-vMAJOR.MINOR.PATCH/`.

Version snapshots:
- `versions/v0.1.0/` — initial mobile foundation.
- `versions/v0.2.0/` — structured screenshot intake.
- `versions/v0.3.0/` — persistent screenshot-storage candidate.
- `versions/v0.3.1/` — separate session-only Expo Go UI preview; not a replacement for v0.3.0.
- `versions/v0.3.2/` — corrected session-only Expo Go UI preview; not a replacement for v0.3.0.
- `versions/v0.3.3/` — initial standalone iPhone IPA candidate; native Xcode build failed and remains preserved.
- `versions/v0.3.4/` — Swift module scanning workaround candidate; build failed because the wrong nested workspace was selected.
- `versions/v0.3.5/` — top-level CocoaPods workspace detection correction; build pending.
- `versions/v0.4.0/` — initial local persistent screenshot foundation; preserved.
- `versions/v0.4.1/` — version synchronization candidate; Snack version guard failed and is preserved.
- `versions/v0.4.2/` — corrected Snack workflow guard and synchronized app version; automated mobile verification pending, physical iPhone test pending.
- `versions/v0.4.3/` — Snack dependency-resolution diagnostic candidate; preserved.
- `versions/v0.4.4/` — Snackager pre-bundle check; preserved false requirement for external SDK58-preloaded FileSystem handle.
- `versions/v0.4.5/` — attempted SDK58 preloaded-module correction; user reproduced a FileSystem runtime-resolution failure on iPhone; preserved.
- `versions/v0.4.6/` — registers SDK58-preloaded FileSystem and AsyncStorage in the saved Snack manifest; Snack validation/publication and mobile CI (20 tests, 625-module iOS export) passed; physical iPhone verification pending.
- `versions/v0.4.7/` — removes the app's FileSystem import and uses JPEG Base64 + AsyncStorage with two-slot replacement; mobile CI passed (29 tests, 606-module iOS export) and Snack published; physical iPhone verification pending.
- `versions/project-foundation-v1.0.0/` — project governance/documentation baseline.

Never edit a historical snapshot in place and never delete one. A correction or improvement receives a new version directory. Each snapshot should include a README and a verification record. The current candidate and approval state are tracked in `journals/MASTER.md`.

- `versions/v0.4.8/` — Stage 3.1 bounded local RGBA pixel metrics and unconfirmed visual-detail candidates; chart/candle recognition and physical-device validation pending.

- `versions/v0.4.9/` — Stage 3.1 pure-JS JPEG decoder correction; validation pending.


## v0.5.0 — Screenshot Vision chart-region candidate proposals

- Branch: candidate/v0.5.0-chart-region-candidates
- Base: v0.4.9 at c631b4d27fe33fa66d76cc3f7fafb681b2473d6b
- Candidate-only geometry proposals; never treated as confirmed chart region or trade input.
- Immutable source snapshot: `versions/v0.5.0/`

- `versions/v0.5.1/` — corrects v0.5.0's stale visible version badge/footer, synchronizes Expo/package metadata to 0.5.1 (iOS build 17), and adds a version-parity regression test; automated/device checks pending.

- `versions/v0.5.2/` — adds unconfirmed horizontal/vertical visual-line primitive candidates inside the first chart-region geometry proposal; synthetic tests added, CI/device/labelled-sample validation pending.

- `versions/v0.5.3/` — refines horizontal/vertical line-candidate thickness by trimming adjacent-contrast response bands; synthetic numeric simulation passed, repository tests/CI/device evaluation pending.

- `versions/v0.5.4/` — raises default pixel-analysis sampling side from 256 to 512, adds 473 × 1024 sampling test, and displays actual grid size; tests/device performance validation pending.

- `versions/v0.5.5/` — adds candidate-only RGB candle-shape geometry proposals; direction remains unknown and all automated/device/labelled-set validation is pending.
- `versions/v0.5.6/` — corrects false negatives from long horizontal and thin diagonal colored overlays during candle-shape candidate detection; validation pending.

- versions/v0.6.2/ — local native OCR through expo-ocr-kit 0.1.4; text blocks and candidate mappings for axes, instrument, timeframe and indicator labels; Expo Go fallback explicit; native/device validation pending.

- versions/v0.6.3/ — separates full-frame visual scanning from background native OCR, adds a separate OCR state and stale-result suppression; focused task runner tests 4/4 passed, full Expo/native/device verification pending.
