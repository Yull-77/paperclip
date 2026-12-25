# Binary Intelligence — mobile app

Candidate version: **v0.1.0**  
Framework: **Expo SDK 58 / React Native 0.88**  
Platforms: iOS and Android

## Current scope

This is the first app foundation. It currently supports:
- selecting a chart screenshot from the device library;
- previewing and removing the selected screenshot;
- showing the two future analysis engines as separate modules;
- making it explicit that no trading signal is calculated yet.

The following are **not implemented in v0.1.0**:
- chart recognition or candle extraction;
- Binary Indicator Lab integration;
- Интеллект700 integration;
- combined decision logic or BUY / SELL / WAIT output;
- server, account system, or analysis history.

## Run locally

1. Install Node.js 22.13.x or newer on the supported Node.js release lines.
2. Open a terminal in this `mobile` folder.
3. Run `npm install`.
4. Run `npx expo start`.
5. Scan the QR code using a compatible Expo Go app on the iPhone.

Do not install a beta Expo SDK for this candidate. The project is pinned to stable SDK 58.

## Version rule

Do not overwrite files under `../versions/`. Every accepted code iteration must receive a new version snapshot and a matching entry in the root `CHANGELOG.md`. The candidate branch must not replace the working `main` branch without explicit user approval.
