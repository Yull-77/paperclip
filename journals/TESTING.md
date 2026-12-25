# Testing journal

Append-only test evidence. Include exact command, branch/commit, platform, environment, result, and limitations.

## TEST-0005 — Resolver timeout safeguard

**Date:** 2026-12-25  
**Branch:** `candidate/diagnostic-snack-sdk58-filesystem`  
**Commit:** `c43300b1a5e410a7ac452871bf3c864ed846165f`  
**Result:** Workflow updated; post-change Actions run pending observation.

Added a five-minute timeout to the resolver/publication step and explicit stage logs before and after dependency resolution/publication. No app source was changed. This provides a bounded failure result but is not evidence that module import or iPhone runtime now works.

## TEST-0004 — Isolated Snack SDK 58 FileSystem diagnostic

**Date:** 2026-12-25  
**Branch:** `candidate/diagnostic-snack-sdk58-filesystem`  
**Workflow file:** `.github/workflows/snack-filesystem-smoke.yml`  
**Status:** NOT RUN / no workflow run returned by the current GitHub Actions lookup.

The diagnostic app imports only `File`, `Directory`, and `Paths` from `expo-file-system`. It does not access personal files, import screenshot persistence, or include trading logic. The workflow is designed to record SDK preload classification and dependency-resolution state before publishing a Snack.

**Limit:** No dependency-resolution pass, Snack publication result, or physical iPhone runtime result is recorded. This test cannot close KI-0001 until it actually runs and the generated app is opened on device.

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
