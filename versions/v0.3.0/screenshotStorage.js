import AsyncStorage from "@react-native-async-storage/async-storage";
import { Directory, File, Paths } from "expo-file-system";
import {
  APP_STORAGE_DIRECTORY,
  STORAGE_KEY,
  getImageExtension,
  isManagedScreenshotUri,
  isValidSavedScreenshot,
} from "./screenshotStorageUtils";

function getStorageDirectory() {
  return new Directory(Paths.document, APP_STORAGE_DIRECTORY);
}

async function deleteManagedFile(uri) {
  const directory = getStorageDirectory();
  if (!isManagedScreenshotUri(uri, directory.uri)) return;

  const file = new File(uri);
  if (file.exists) file.delete();
}

export async function saveScreenshot(asset) {
  if (!asset || typeof asset.uri !== "string" || !asset.uri.startsWith("file://")) {
    throw new Error("The selected image does not have a supported local file URI.");
  }

  const previousValue = await AsyncStorage.getItem(STORAGE_KEY);
  let previousRecord = null;
  if (previousValue) {
    try {
      const parsed = JSON.parse(previousValue);
      if (isValidSavedScreenshot(parsed)) previousRecord = parsed;
    } catch {
      previousRecord = null;
    }
  }

  const directory = getStorageDirectory();
  directory.create({ idempotent: true, intermediates: true });

  const extension = getImageExtension(asset);
  const uniquePart = Math.floor(Math.random() * 1000000).toString(36);
  const fileName = `chart-${Date.now()}-${uniquePart}.${extension}`;
  const sourceFile = new File(asset.uri);
  const destinationFile = new File(directory, fileName);

  if (!sourceFile.exists) {
    throw new Error("The selected image file is no longer available.");
  }

  await sourceFile.copy(destinationFile);

  if (!destinationFile.exists) {
    throw new Error("The screenshot copy could not be verified.");
  }

  const fileInfo = destinationFile.info();
  const record = {
    version: 1,
    uri: destinationFile.uri,
    fileName: typeof asset.fileName === "string" ? asset.fileName : fileName,
    mimeType: typeof asset.mimeType === "string" ? asset.mimeType : null,
    width: typeof asset.width === "number" ? asset.width : null,
    height: typeof asset.height === "number" ? asset.height : null,
    fileSize: typeof fileInfo.size === "number"
      ? fileInfo.size
      : (typeof asset.fileSize === "number" ? asset.fileSize : null),
    savedAt: new Date().toISOString(),
    storage: "app-documents",
  };

  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch (error) {
    if (destinationFile.exists) destinationFile.delete();
    throw error;
  }

  if (previousRecord && previousRecord.uri !== record.uri) {
    try {
      await deleteManagedFile(previousRecord.uri);
    } catch {
      // The newly saved record remains valid; an old orphan can be cleaned later.
    }
  }

  return record;
}

export async function loadSavedScreenshot() {
  const rawValue = await AsyncStorage.getItem(STORAGE_KEY);
  if (!rawValue) return null;

  let record;
  try {
    record = JSON.parse(rawValue);
  } catch {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return null;
  }

  if (!isValidSavedScreenshot(record)) {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return null;
  }

  const directory = getStorageDirectory();
  if (!isManagedScreenshotUri(record.uri, directory.uri)) {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return null;
  }

  const file = new File(record.uri);
  if (!file.exists) {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return null;
  }

  return record;
}

export async function removeSavedScreenshot() {
  const rawValue = await AsyncStorage.getItem(STORAGE_KEY);
  await AsyncStorage.removeItem(STORAGE_KEY);

  if (!rawValue) return;

  try {
    const record = JSON.parse(rawValue);
    if (isValidSavedScreenshot(record)) {
      await deleteManagedFile(record.uri);
    }
  } catch {
    // Invalid or missing metadata is already removed from persistent storage.
  }
}
