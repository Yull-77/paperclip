# Binary Intelligence v0.3.2 — Expo Go preview

Status: separate candidate preview; not promoted.

This version is a correction-only successor to v0.3.1. It fixes the empty-screen status text so the app shows the live session status instead of rendering the variable name as literal text.

Features retained:
- Select a chart screenshot from the iPhone photo library.
- Preview and remove the selected screenshot.
- Display supplied image metadata and a conservative resolution note.
- Keep Binary Indicator Lab and Интеллект700 separate and visibly disconnected.
- Keep analysis and BUY / SELL / WAIT output disabled.

Preview-only limitation:
- The screenshot stays in app memory for the current session and is not persisted or restored after closing the app.
- This does not replace or modify the persistent-storage candidate v0.3.0. That original version remains preserved.

Runtime: Expo SDK 58; `expo-image-picker ~58.0.10`. No `expo-file-system` or AsyncStorage dependency.
