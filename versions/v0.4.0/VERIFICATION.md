# v0.4.0 verification record

**Candidate branch:** candidate/v0.4.0-persistent-screenshot  
**Baseline branch:** candidate/v0.3.5-cocoapods-workspace-fix  
**Baseline commit:** d87f4146456ae104ab160b671346cabce45c93b3  
**Package/app version:** 0.4.0  
**iOS build number:** 6  
**Expo SDK:** 58  
**Bundle identifier:** com.yull77.binaryintelligence

## Automated checks

Workflow: https://github.com/Yull-77/Binary-Intelligence/actions/runs/51842224807

- Dependency installation: PASS.
- Unit tests: PASS, 20 tests, 0 failures.
- Expo iOS JavaScript bundle/export: PASS.
- Bundle contained 625 modules.

## Expo Snack source publication

Workflow: https://github.com/Yull-77/Binary-Intelligence/actions/runs/51842336612

- Snack SDK installation: PASS.
- Snack saveAsync: PASS.
- Explicit dependencies supplied: expo-image-picker ~58.0.10, expo-file-system ~58.0.18, @react-native-async-storage/async-storage 2.2.0.
- Snack URL: https://snack.expo.dev/Sk8NQvN54OihPTVzQKlee

Important: publishing a Snack source bundle does not prove that the Snack runtime resolves native modules or that the app works on a physical device.

## Physical iPhone / Expo Go

- Open Snack on iPhone: NOT RUN by developer.
- Photos permission allow/deny behavior: NOT RUN.
- Select and preview screenshot: NOT RUN.
- Confirm persistent file copy: NOT RUN.
- Force-close and reopen; restore screenshot: NOT RUN.
- Replace saved screenshot: NOT RUN.
- Clear screenshot; force-close/reopen and confirm no restore: NOT RUN.
- Large image / cancelled picker / interrupted storage behavior: NOT RUN.

The user must test these flows on a physical iPhone. Do not close KI-0001 or KI-0002 until the relevant device tests pass and evidence is recorded.

## Analytical functionality

- Screenshot recognition: NOT IMPLEMENTED.
- Binary Indicator Lab adapter: NOT IMPLEMENTED.
- Интеллект700 adapter: NOT IMPLEMENTED.
- BUY / SELL / WAIT output: DISABLED.
- TradingView dependency: NONE.
- External market-data provider: NONE.

## Approval

Candidate only. main unchanged. Working release not changed. Explicit user approval is required for promotion.
