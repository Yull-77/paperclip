# Binary Intelligence v0.6.4 — aspect-preserving screenshot sampling

Status: candidate snapshot; not promoted.
Baseline: candidate/v0.6.3-independent-ocr-pipeline at b8d81b151aff583f29f21c1d265db7353ab9d4b7.
Candidate: candidate/v0.6.4-aspect-preserving-sampling.

This immutable snapshot contains the complete mobile application source, dependencies, configuration, tests, README and verification record for v0.6.4.

## Change
Both Screenshot Vision and Super Vision Scanner resize the analysis sampling grid with one uniform scale factor. Portrait and landscape images retain their original aspect ratio while fitting the maximum sampling side. For example, 473 × 1024 becomes 237 × 512 at maxSide 512, not 473 × 512.

Sampling reports expose the scale and method. Original-image coordinate mapping remains normalized to the source frame.

## Limits
This correction fixes geometric distortion only. Chart-region recognition, semantic candle confirmation, price/time scale reading, OCR, engine integration and trade analysis are not completed by this change. Native OCR still requires an Expo development build. Device performance and real-chart recognition accuracy remain unverified.
