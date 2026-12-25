import AsyncStorage from "@react-native-async-storage/async-storage";
import { Directory, File, Paths } from "expo-file-system";

const {
  APP_STORAGE_DIRECTORY,
  isManagedScreenshotUri,
} = require("./screenshotStorageUtils");
const {
  createScreenshotStorage,
} = require("./screenshotStorageCore");

function getStorageDirectory() {
  return new Directory(Paths.document, APP_STORAGE_DIRECTORY);
}

const storage = createScreenshotStorage({
  keyValueStore: {
    getItem: (key) => AsyncStorage.getItem(key),
    setItem: (key, value) => AsyncStorage.setItem(key, value),
    removeItem: (key) => AsyncStorage.removeItem(key),
  },
  fileStore: {
    getDirectoryUri: () => getStorageDirectory().uri,
    ensureDirectory: () => {
      getStorageDirectory().create({ idempotent: true, intermediates: true });
    },
    async copy(sourceUri, fileName) {
      const directory = getStorageDirectory();
      directory.create({ idempotent: true, intermediates: true });

      const sourceFile = new File(sourceUri);
      if (!sourceFile.exists) {
        throw new Error("The selected image file is no longer available.");
      }

      const destinationFile = new File(directory, fileName);
      await sourceFile.copy(destinationFile);

      if (!destinationFile.exists) {
        throw new Error("The screenshot copy could not be verified.");
      }

      return {
        uri: destinationFile.uri,
        size: destinationFile.size,
      };
    },
    exists: (uri) => new File(uri).exists,
    async delete(uri) {
      const directory = getStorageDirectory();
      if (!isManagedScreenshotUri(uri, directory.uri)) return;
      const file = new File(uri);
      if (file.exists) file.delete();
    },
  },
});

export const saveScreenshot = storage.saveScreenshot;
export const loadSavedScreenshot = storage.loadSavedScreenshot;
export const removeSavedScreenshot = storage.removeSavedScreenshot;
