const {
  STORAGE_KEY,
  isManagedScreenshotUri,
  isValidSavedScreenshot,
  getImageExtension,
} = require("./screenshotStorageUtils");

function createScreenshotStorage(options) {
  const keyValueStore = options.keyValueStore;
  const fileStore = options.fileStore;
  const now = options.now || (() => Date.now());
  const random = options.random || Math.random;

  if (!keyValueStore || !fileStore) {
    throw new Error("Screenshot storage requires key-value and file-store adapters.");
  }

  function makeManagedFileName(asset, timestamp) {
    const randomPart = random().toString(36).slice(2, 10) || "image";
    return "chart-" + timestamp + "-" + randomPart + "." + getImageExtension(asset);
  }

  function isManaged(uri) {
    return isManagedScreenshotUri(uri, fileStore.getDirectoryUri());
  }

  async function deleteManagedFile(uri) {
    if (!isManaged(uri)) return false;
    await fileStore.delete(uri);
    return true;
  }

  async function readPreviousRecord() {
    const rawValue = await keyValueStore.getItem(STORAGE_KEY);
    if (!rawValue) return null;

    try {
      const record = JSON.parse(rawValue);
      return isValidSavedScreenshot(record) && isManaged(record.uri) ? record : null;
    } catch {
      return null;
    }
  }

  async function saveScreenshot(asset) {
    if (!asset || typeof asset.uri !== "string" || !asset.uri.startsWith("file://")) {
      throw new Error("The selected image does not have a supported local file URI.");
    }

    const previousRecord = await readPreviousRecord();
    const timestamp = now();
    const fileName = makeManagedFileName(asset, timestamp);
    let copiedFile = null;

    await fileStore.ensureDirectory();

    try {
      copiedFile = await fileStore.copy(asset.uri, fileName);

      if (
        !copiedFile ||
        typeof copiedFile.uri !== "string" ||
        !isManaged(copiedFile.uri) ||
        !(await fileStore.exists(copiedFile.uri))
      ) {
        throw new Error("The screenshot copy could not be verified inside app storage.");
      }

      const savedFileSize =
        typeof copiedFile.size === "number" && copiedFile.size > 0
          ? copiedFile.size
          : typeof asset.fileSize === "number" && asset.fileSize > 0
            ? asset.fileSize
            : null;

      const record = {
        version: 1,
        uri: copiedFile.uri,
        fileName: typeof asset.fileName === "string" && asset.fileName
          ? asset.fileName
          : fileName,
        mimeType: typeof asset.mimeType === "string" ? asset.mimeType : null,
        width: typeof asset.width === "number" ? asset.width : null,
        height: typeof asset.height === "number" ? asset.height : null,
        fileSize: savedFileSize,
        savedAt: new Date(timestamp).toISOString(),
        storage: "app-documents",
      };

      await keyValueStore.setItem(STORAGE_KEY, JSON.stringify(record));

      if (previousRecord && previousRecord.uri !== record.uri) {
        try {
          await deleteManagedFile(previousRecord.uri);
        } catch {
          // The new metadata already points to a verified file. A failed old-file
          // cleanup leaves only an unreferenced file inside the app-managed folder.
        }
      }

      return record;
    } catch (error) {
      if (copiedFile && typeof copiedFile.uri === "string" && isManaged(copiedFile.uri)) {
        try {
          await fileStore.delete(copiedFile.uri);
        } catch {
          // Preserve the original save error.
        }
      }
      throw error;
    }
  }

  async function loadSavedScreenshot() {
    const rawValue = await keyValueStore.getItem(STORAGE_KEY);
    if (!rawValue) return null;

    let record = null;
    try {
      record = JSON.parse(rawValue);
    } catch {
      await keyValueStore.removeItem(STORAGE_KEY);
      return null;
    }

    if (
      !isValidSavedScreenshot(record) ||
      !isManaged(record.uri) ||
      !(await fileStore.exists(record.uri))
    ) {
      await keyValueStore.removeItem(STORAGE_KEY);
      return null;
    }

    return record;
  }

  async function removeSavedScreenshot() {
    const rawValue = await keyValueStore.getItem(STORAGE_KEY);
    await keyValueStore.removeItem(STORAGE_KEY);

    if (!rawValue) {
      return { recordRemoved: true, fileDeleted: true };
    }

    let record = null;
    try {
      record = JSON.parse(rawValue);
    } catch {
      return { recordRemoved: true, fileDeleted: true };
    }

    if (!isValidSavedScreenshot(record) || !isManaged(record.uri)) {
      return { recordRemoved: true, fileDeleted: true };
    }

    try {
      await fileStore.delete(record.uri);
      return { recordRemoved: true, fileDeleted: true };
    } catch {
      // The saved reference is gone, so the old image will not be restored.
      // Report the remaining app-private orphan accurately to the UI.
      return { recordRemoved: true, fileDeleted: false };
    }
  }

  return {
    saveScreenshot,
    loadSavedScreenshot,
    removeSavedScreenshot,
  };
}

module.exports = { createScreenshotStorage };
