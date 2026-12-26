import AsyncStorage from "@react-native-async-storage/async-storage";

const {
  createScreenshotBase64Storage,
} = require("./screenshotBase64StorageCore");

const storage = createScreenshotBase64Storage({
  keyValueStore: {
    getItem: (key) => AsyncStorage.getItem(key),
    setItem: (key, value) => AsyncStorage.setItem(key, value),
    removeItem: (key) => AsyncStorage.removeItem(key),
  },
});

export const saveScreenshot = storage.saveScreenshot;
export const loadSavedScreenshot = storage.loadSavedScreenshot;
export const removeSavedScreenshot = storage.removeSavedScreenshot;
