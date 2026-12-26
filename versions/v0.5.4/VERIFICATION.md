# v0.5.4 verification record

Branch: `candidate/v0.5.4-higher-resolution-vision-grid`  
Base: `candidate/v0.5.3-line-response-band-fix` at a8f8f46002ab1c8e302d09d258d06f1bd796aca4.  
App/package: 0.5.4; iOS build 20; Expo SDK 58.

## Implemented
- Default `MAX_SAMPLE_SIDE`: 256 → 512.
- Existing explicit `maxSampleSide` remains clamped at 512.
- Decoded JPEG maximum remains 1024 pixels per side / 1,048,576 pixels.
- New unit test expects a 473 × 1024 image to use a 473 × 512 sampling grid.
- UI displays the actual sampled grid dimensions.
- App/package versions and iOS build number synchronized to 0.5.4 / 20.
- Version-consistency regression test updated.

## Deterministic dimension calculation
For width=473, height=1024, maxSide=512:
- gridWidth = min(473, 512) = 473.
- gridHeight = min(1024, 512) = 512.
- sampledPixelCount = 473 × 512 = 242,176.
- Previous default: 256 × 256 = 65,536.
- Sample-count ratio: about 3.69×.

This checks the sampling-grid dimensions mathematically. It is not execution of the repository Node test suite.

## Automated validation
- New sampling resolution test: pending execution.
- Full mobile test suite: pending execution.
- Expo iOS export: pending execution.
- Snack dependency preflight/publication: pending execution.

GitHub hosted-runner allocation has repeatedly failed before checkout/install/test steps in prior candidate versions. v0.5.4 must not be called tested until workflow steps actually execute.

## Physical / labelled-set validation
- Physical iPhone decode, runtime performance and UI display: pending.
- Compare 256 vs 512 sampling on the same labelled screenshots: pending.
- Confirm thin details are retained without unacceptable latency/memory: pending.
- False-candidate rate on chart and non-chart images: pending.
- Screenshot persistence regression: pending.

No candle/market recognition or signal generation was introduced. Candidate only; `main` unchanged.
