# Binary Intelligence — mobile app

Candidate version: **v0.2.0**  
Framework: **Expo SDK 58 / React Native 0.88**  
Platforms: iOS and Android

## Current scope

- Select, preview, and remove a chart screenshot from the device library.
- Build a local structured observation record containing image filename, MIME type, dimensions, and file size when supplied by the platform.
- Flag missing or small image dimensions for manual review; this is not a visual-quality verdict.
- Keep Binary Indicator Lab and Интеллект700 as separate, unconnected placeholders.
- Explicitly state which market data cannot be recovered from image metadata alone.
- Keep BUY / SELL / WAIT disabled until both analytical engines are integrated and verified.

## Not implemented in v0.2.0

- Computer vision, OCR, candle or price-level recognition.
- Binary Indicator Lab integration.
- Интеллект700 integration.
- Combined decision logic, trading signals, server, account system, or persistent analysis history.

## Checks

The candidate branch also has a GitHub Actions workflow that installs dependencies, runs the tests, and bundles the iOS JavaScript on a cloud runner after each candidate-branch push.

Run the pure metadata helper tests locally with:

```sh
npm test
```

These tests do not validate the Expo app on a physical iPhone. Device launch and image-picker permission still require a separate iPhone test.

## Version rule

Do not overwrite files under `../versions/`. Every code iteration gets a new version snapshot and a matching root `CHANGELOG.md` entry. Candidate work stays off `main` until the user explicitly approves promotion.
