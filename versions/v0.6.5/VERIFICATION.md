# v0.6.5 verification record

Date: 2026-12-27
Baseline commit: 1bdce8fa6d4d2b7972b205af06c7b8b06e179362
Candidate branch: candidate/v0.6.5-chart-region-localization

## Implemented
- Clustered vertical-feature chart-band candidate extraction.
- Broad horizontal button/control shapes excluded from the vertical-feature filter.
- Source-image coordinate mapping for the proposed chart band.
- Candle geometry pass scoped to the selected chart-band candidate.
- Explicit no-region state skips full-frame candle search.
- Synthetic chart-plus-controls positive case and controls-only negative case added.
- Existing monochrome/filled/hollow candle fixture updated to require chart-region localization first.
- App/package version 0.6.5; iOS build 28.
- Full immutable 27-file mobile source snapshot.

## Checks
- Focused scanner tests: pending CI.
- Full mobile npm test suite: pending CI.
- Expo SDK 58 iOS JavaScript export: pending CI.
- Snack direct publication/editor load: pending.
- Expo Go physical iPhone test with the same chart screenshot: pending.
- Real labelled screenshot precision/recall and false-positive rate: pending.
- Native OCR development build: pending.

No claim of confirmed chart recognition or physical-device verification is made. Candidate only; v0.6.4 and main remain unchanged.
