# Testing journal

Append-only test evidence. Include exact command, branch/commit, platform, environment, result, and limitations.

## TEST-0004 — v0.3.1 Expo Go UI preview

**Date:** 2026-12-25  
**Source branch:** `candidate/v0.3.1-expo-go-preview`  
**Result:** IMPLEMENTED, NOT VERIFIED at the time of this entry.

- App source and dependency manifest updated for the preview-only build.
- `expo-file-system` and AsyncStorage are not included in this preview package.
- Screenshot picker uses `expo-image-picker ~58.0.10`.
- Automated CI test and iOS export: pending.
- Physical iPhone runtime, photo permission, selection, preview, and removal: pending user/device check.
- Persistence after closing app: intentionally not included in v0.3.1; remains part of v0.3.0 acceptance.

## TEST-0001 — v0.3.0 automated CI validation

**Date:** 2026-12-25  
**Source branch:** `candidate/v0.3.0-persistent-screenshot`  
**Workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51795263473  
**Recorded result:** Success.

- Dependency installation: passed.
- Unit tests: 9 passed, 0 failed.
- Expo iOS JavaScript bundling/export: passed.

**Limit:** This is automated CI evidence only. It does not prove the physical iPhone filesystem flow, Snack runtime operation, or successful restore after force-close.

## TEST-0002 — Snack runtime error reported by user

**Date:** 2026-12-25  
**Candidate source:** v0.3.0  
**Platform:** iPhone / Expo Snack preview  
**Result:** FAIL.

**Observed symptom:** Runtime/bundler reported it could not resolve `expo-file-system`.

**Follow-up diagnostics:** Snack SDK publication created Snack projects and reported registered dependencies with no missing-dependency entry. This was not an app runtime test and does not close the issue.

**Status:** Open; see KI-0001.

## TEST-0003 — Physical iPhone persistence sequence

**Date:** Not yet recorded  
**Status:** NOT RUN / BLOCKED by KI-0001.

Required:
- Select a chart screenshot.
- Confirm save status.
- Force-close and relaunch app.
- Confirm restore.
- Replace screenshot and confirm latest item restores.
- Clear screenshot and confirm it remains cleared after relaunch.

## Test report template

New test runs must be added using `journals/templates/TEST-REPORT.md`.
