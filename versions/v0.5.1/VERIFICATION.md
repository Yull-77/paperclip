# v0.5.1 verification record

Branch: `candidate/v0.5.1-version-sync-fix`  
Base branch: `candidate/v0.5.0-chart-region-candidates`  
Base commit: 690870df42ef810c357e0e00c6f367d1ddf9b01c  
App/package: 0.5.1; iOS build 17; Expo SDK 58.

## Change scope
Version metadata synchronization only: stale header/footer labels are corrected and a regression test is added. Screenshot-analysis behavior is unchanged.

## Automated checks
- Version synchronization test: pending.
- Full mobile unit suite: pending.
- Expo iOS export: pending.
- Snack dependency preflight/publication: pending.

## Previous CI blocker — v0.5.0
GitHub Actions runs:
- Mobile validation: run 51898075594; first-attempt job 160454822304; rerun job 160467919059.
- Snack publication: run 51898075651; first-attempt job 160454822361; rerun job 160467926254.

Both jobs in both attempts returned `runner_id=0` and `steps=[]`. Thus no install, test, export or Snack command ran. This is not evidence of a code-level failure. Successful v0.4.7 jobs had assigned runners and completed their steps.

## Physical iPhone
- App launch and visible v0.5.1 labels: pending.
- Screenshot intake and Stage 2 persistence regression: pending.
- Screenshot Vision decode and candidate overlay inspection: pending.

## Behavioral boundaries
- v0.5.0 pixel metrics and geometry candidates are carried forward only.
- Chart-region recognition remains unconfirmed; candidate confidence remains null.
- Candle/OHLC/axis/label/indicator/instrument/timeframe recognition is not implemented.
- Both analytical engines remain disconnected; all trade outputs remain disabled.
- Candidate only; `main` unchanged. Promotion requires explicit user approval.
