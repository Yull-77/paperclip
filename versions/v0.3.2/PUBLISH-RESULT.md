# v0.3.2 Expo Snack publication result

- Version: Binary Intelligence v0.3.2 Preview.
- Source branch: `candidate/v0.3.2-expo-go-preview-fix`.
- Source commit used for Snack publication: `1f1d4d5d006a05555ab51b31881875f3b147f097`.
- Expo Snack ID: `VvDUWsq01ncuyfDKAMaxH`.
- Expo Snack URL: https://snack.expo.dev/VvDUWsq01ncuyfDKAMaxH
- Expo SDK: 58.0.0.
- Declared Snack dependency: `expo-image-picker ~58.0.10`.
- Publication method: Snack SDK `saveAsync({ ignoreUser: true })`; this avoided the previously hanging `getStateAsync()` dependency-wait stage.
- GitHub Actions publication workflow: https://github.com/Yull-77/Binary-Intelligence/actions/runs/51823041987
- Publication result: SUCCESS. The `saveAsync` call returned a Snack ID and URL.
- Separate app validation workflow: https://github.com/Yull-77/Binary-Intelligence/actions/runs/51822933941
- Automated result: SUCCESS — dependency installation, unit tests, and iOS JavaScript export all passed.

## What this does and does not prove

This confirms that the v0.3.2 source was saved as a Snack and that the automated iOS JavaScript export passed. It does not prove the app has been opened on a physical iPhone in Expo Go. Runtime launch, Photos permission, image selection, preview, and removal still require device verification.

The preview is session-only: a selected screenshot remains in app memory for the current session and is not restored after closing the app. The v0.3.0 persistent-storage candidate remains intact, separate, and unpromoted.
