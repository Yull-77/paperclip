# Binary Intelligence v0.4.8 verification

**Candidate branch:** candidate/v0.4.8-screenshot-vision-pixel-foundation  
**Base branch:** candidate/v0.4.7-asyncstorage-base64-screenshot  
**Base commit:** 1b2107ad62a09410119590cb42f8fd9d37a2586a  
**App/package version:** 0.4.8  
**iOS build number:** 14  
**Expo SDK:** 58  
**Bundle identifier:** com.yull77.binaryintelligence

## Scope: Stage 3.1 only

- Bounded analysis copy through Expo ImageManipulator (maximum dimension 1024 px).
- RGBA decode through React Native Skia.
- Pure pixel metric calculations and connected visual-detail candidate regions.
- Map candidate boxes back to original image coordinates.
- No chart classification, candle/candle body/wick, OHLC, scales, labels, visible indicators, instrument/timeframe or engine outputs.
- No BUY/SELL/WAIT and no network image upload.

## Automated verification

- Pure Screenshot Vision tests: PENDING.
- Full mobile test suite: PENDING.
- Expo iOS JavaScript export: PENDING.
- Snack dependency validation and publication: PENDING.

## Physical iPhone / Expo Go

NOT YET VERIFIED:
1. Open v0.4.8 Snack; confirm original v0.4.7 screenshot lifecycle still works.
2. Select a known chart screenshot; confirm pixel metrics render.
3. Inspect if a candidate rectangle corresponds to the visible chart area; it remains candidate-only.
4. Select a non-chart photograph and confirm no chart label is emitted.
5. Test a large source image (including 2268 × 4032); inspect memory and latency.

Automated math tests, iOS export and Snack publication do not prove native device pixel decoding or recognition accuracy.

## Exclusions
Candle/OHLC extraction; scales and labels; indicator recognition; instrument/timeframe inference; Market Understanding; Binary Indicator Lab and Интеллект700; shared decision; learning/memory; trade signals; remote AI/cloud.

Candidate only. main unchanged; promotion requires explicit user approval.
