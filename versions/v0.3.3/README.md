# Binary Intelligence v0.3.3 — iPhone installer candidate

Status: candidate; not promoted to `main`.

## Purpose

Package the existing v0.3.2 session-only Expo UI as a standalone iOS application rather than requiring Expo Go.

## Changes from v0.3.2

- Bumped app and package version to 0.3.3.
- Set a stable iOS bundle identifier: `com.yull77.binaryintelligence`.
- Updated the visible version label.
- Added a GitHub Actions workflow on the Xcode 27 macOS runner.
- Generate the native iOS project with Expo Prebuild, compile an unsigned Release app, and package it as an IPA.
- Upload the IPA, SHA-256 checksum, and Windows installation guide as a 14-day workflow artifact.
- No Apple signing credentials or account passwords are stored in GitHub.

## Unchanged app behavior

- Select, preview, and remove a screenshot in the current session.
- Screenshot is not persisted after the app closes.
- Binary Indicator Lab and Интеллект700 remain separate and disconnected.
- No screenshot recognition, market-data reconstruction, combined decision, or BUY / SELL / WAIT signal output.

## Installation

The IPA is unsigned and is not installed by tapping it on the iPhone. Sign and install it through Sideloadly on Windows with the user's own Apple ID. See `INSTALL-WINDOWS.md`.

A free Apple signing profile expires after 7 days. Sideloadly offers an automatic refresh feature, subject to the device being reachable from the computer.

## Verification requirements

A successful macOS workflow proves compilation and IPA packaging, not that the app runs on a physical iPhone. The user must still test first launch, Photos permission, screenshot selection, preview, and removal. The candidate must not be promoted until the user approves it.
