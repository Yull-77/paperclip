# Isolated Expo Snack FileSystem test

This branch exists only to isolate the SDK 58 `expo-file-system` module-resolution failure.

The diagnostic app imports only:
- `File`
- `Directory`
- `Paths`

It does not import the user's screenshot picker, AsyncStorage, persistence code, Binary Indicator Lab, or Интеллект700. It does not access personal files or produce trading signals.

The GitHub Actions workflow also records Snack SDK's preload classification and the dependency resolver result before publishing the minimal Snack.

**Important:** a successful workflow proves dependency preparation and Snack publication only. It does not prove the app runs on the physical iPhone. The final acceptance check is opening the generated Snack on the user's iPhone and confirming the green module-loaded message without a red bundler error.
