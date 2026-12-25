# Binary Intelligence v0.4.4 — Snackager pre-bundle verification diagnostic candidate

**Status:** preserved diagnostic candidate; not promoted to main.  
**Branch:** `candidate/v0.4.4-snackager-prebundle-verification`

## Purpose and contents

This candidate waited for Snack dependency resolution and incorrectly required an external bundle handle for expo-file-system. SDK58 Snack runtime preloads FileSystem and AsyncStorage, so no external handle is expected. It was superseded by v0.4.5.

App/package version 0.4.4; Expo SDK 58; app-private screenshot persistence carried forward from v0.4.0.

## Verification status

Snack workflow run 51845092851 failed at the handle check. This was an incorrect test assumption, not evidence that expo-file-system@58.0.18 is invalid. No Snack was published and no physical-device test was performed.

This version is preserved to maintain rollback and diagnostic history. Use v0.4.5 for the current dependency correction candidate, subject to physical iPhone verification.
