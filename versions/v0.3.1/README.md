# Binary Intelligence v0.3.1 — Expo Go preview

Status: candidate preview build; not promoted to `main`.

## Purpose
A separate, limited build so the iPhone interface and screenshot-picker flow can be previewed in Expo Go while the v0.3.0 Snack `expo-file-system` resolution issue remains unresolved.

## Included
- Russian-language Binary Intelligence app interface.
- Select a chart screenshot from the iPhone photo library.
- Preview and remove the selected screenshot.
- Display device-provided image metadata and conservative resolution notice.
- Separate, visibly disconnected placeholders for Binary Indicator Lab and Интеллект700.
- No BUY / SELL / WAIT output.

## Preview-only limitation
This build keeps the chosen image in application memory for the current session only. It does not copy the image to persistent app storage and does not restore it after the app is closed. This is an intentional limitation of this preview branch, not a change to or replacement of v0.3.0. The original persistent-storage candidate remains preserved on its own branch and in its immutable snapshot.

## Runtime
- Expo SDK 58
- React Native 0.88
- `expo-image-picker ~58.0.10`
- No `expo-file-system` or AsyncStorage dependency in the preview bundle.

No chart image is sent by the app to a server. A Snack URL is shareable by anyone who obtains it; do not put private chart screenshots or account information into the source or Snack.
