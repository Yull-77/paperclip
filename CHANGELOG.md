## v0.3.2 — 2026-12-25 — Expo Go preview status fix

Status: separate candidate preview; not promoted to `main` and not a replacement for v0.3.0.

Purpose:
- Correction-only follow-up to v0.3.1: render the live screenshot status value correctly in the empty-screen state and show the v0.3.2 preview version label.

Included:
- Screenshot selection, preview, metadata card, and remove flow.
- Separate disconnected UI cards for Binary Indicator Lab and Интеллект700.
- No analysis or trading signal output.
- Expo SDK 58 and `expo-image-picker ~58.0.10`; no FileSystem or AsyncStorage dependency in this preview bundle.

Preview-only limitation:
- The selected screenshot stays in app memory only and is not restored after the app closes.
- The persistent-storage v0.3.0 implementation remains preserved and is not replaced.

Snapshot: `versions/v0.3.2/`.
Automated verification: GitHub Actions unit tests and Expo iOS JavaScript export passed; Snack publication returned ID `VvDUWsq01ncuyfDKAMaxH`.
Physical iPhone / Expo Go verification remains pending.

