# v0.3.4 verification record

- Baseline: `candidate/v0.3.3-iphone-installer`
- Baseline commit: `8ba528295d38a0fad92be942ef93893c1118d9f9`
- Candidate branch: `candidate/v0.3.4-ios-module-scan-fix`
- Build setting added: `SWIFT_ENABLE_EXPLICIT_MODULES=NO`.
- Unit tests: pending GitHub Actions.
- Expo config validation: pending GitHub Actions.
- Expo prebuild: v0.3.3 passed this stage.
- Xcode Release build: pending retry.
- IPA packaging and checksum: pending.
- Sideloadly install on physical iPhone: pending user test.
- App launch / Photos permission / choose / preview / remove: pending user test.
- Signature: IPA intentionally unsigned in CI; Sideloadly must sign it on Windows.
- Apple ID credentials: never stored in repository or workflow.
- `main`: unchanged; no promotion.
