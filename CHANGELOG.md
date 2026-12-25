## v0.3.1 — 2026-12-25 — Expo Go UI preview

Status: separate candidate preview; not promoted to `main` and not a replacement for v0.3.0.

Purpose:
- Provide a Snack/Expo Go preview of the iPhone UI and screenshot selection flow while the v0.3.0 `expo-file-system` runtime issue remains unresolved.

Included:
- Existing screenshot selection, preview, metadata card, and remove flow.
- Separate disconnected UI cards for Binary Indicator Lab and Интеллект700.
- Explicit guardrail that no analysis or trading signal is generated.
- SDK 58 dependency set with `expo-image-picker ~58.0.10`.

Preview-only limitation:
- The selected screenshot remains in app memory only and is not restored after the app closes.
- `expo-file-system` and AsyncStorage are omitted from this preview bundle only.
- The complete v0.3.0 persistent-storage implementation remains preserved on its original branch and immutable snapshot.

Snapshot: `versions/v0.3.1/`.
Verification: automated and physical iPhone checks pending at the time this entry was created.

