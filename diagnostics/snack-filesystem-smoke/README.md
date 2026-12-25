# Expo SDK 58 — FileSystem Snack smoke test

Purpose: isolate the reported `Unable to resolve module expo-file-system` error from the full Binary Intelligence app.

This diagnostic Snack contains only:
- React Native UI;
- the SDK 58 `expo-file-system` import;
- a harmless check that the `File`, `Directory`, and `Paths` exports are present.

It does not read, write, upload, or delete user files. It does not contain either trading engine or any signal logic.

The publishing workflow records:
- whether Snack SDK classifies `expo-file-system` as preloaded for SDK 58;
- the dependency resolver result / bundle handle when applicable;
- missing dependencies and the generated Snack URL.

A successful GitHub workflow or Snack publication is not proof of iPhone runtime success. The app must still be opened in Expo Go on the physical iPhone and the visible module-load result recorded.
