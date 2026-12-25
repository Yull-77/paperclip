# v0.3.3 verification record

- Baseline: `candidate/v0.3.2-expo-go-preview-fix`
- Baseline commit: `b3dde8ca6a251a1c535537fccbeb8a642745c972`
- Candidate branch: `candidate/v0.3.3-iphone-installer`
- Version purpose: standalone iOS IPA packaging and Sideloadly installation path.
- App logic changes: no analytical logic changes; visible version updated only.
- Unit tests: pending GitHub Actions.
- Expo config validation: pending GitHub Actions.
- Native Xcode Release build: pending.
- IPA packaging and checksum: pending.
- Sideloadly install on physical iPhone: pending user test.
- App launch / Photos permission / choose / preview / remove: pending user test.
- Signature: IPA is intentionally unsigned in CI; Sideloadly must sign it on Windows.
- Apple ID credentials: never stored in repository or workflow.
- `main`: unchanged; no promotion.
