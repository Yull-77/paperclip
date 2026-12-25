# v0.3.1 preview verification record

- Source baseline: `project/foundation-v1.0.0`, which contains the v0.3.0 app implementation and the project governance documents.
- Application candidate branch: `candidate/v0.3.1-expo-go-preview`.
- Scope: Expo Go preview of UI and screenshot selection only.
- Dependency change: remove `expo-file-system` and AsyncStorage from this preview bundle; retain SDK 58 and `expo-image-picker ~58.0.10`.
- Automated tests: pending CI run.
- Expo iPhone runtime: pending physical-device check.
- Screenshot selection/preview/removal on a physical iPhone: not yet verified.
- Persistence: intentionally not included in this preview; original v0.3.0 persistent implementation remains preserved and KI-0001 stays open.
- Analytical engine integrations, visual recognition, combined decisions, and trading signals: not implemented.
