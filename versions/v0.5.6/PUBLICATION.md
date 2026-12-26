# v0.5.6 publication record

Status: PENDING.

No exact v0.5.6 Snack URL is available yet. Do not use a Snack link from v0.5.5 or any earlier version.

After the v0.5.6 publish workflow completes successfully:
1. Record the exact URL returned for v0.5.6.
2. Open that Snack on the physical iPhone in Expo Go.
3. Use real chart screenshots with horizontal/diagonal indicator overlays and record coordinate alignment, false positives, missed candles, latency and memory behaviour in `journals/TESTING.md`.

Snack publication alone is not device verification.

## Publication attempt update — 2026-12-26

- Workflow run: https://github.com/Yull-77/Binary-Intelligence/actions/runs/51920850632
- A rerun of the latest `validate-and-publish` job was requested and accepted by GitHub.
- The latest job again completed with failure before any workflow step (`steps=[]`); no job log artifact was available.
- Dependency installation, `npm test`, Expo iOS export, Snack dependency validation and `Snack.saveAsync` did not execute.
- **Status remains PENDING. No v0.5.6 Snack URL exists in this publication record.**
- The older v0.4.7 URL is not a substitute and must not be used to test v0.5.6.
- See `journals/TESTING.md`, TEST-0031.

