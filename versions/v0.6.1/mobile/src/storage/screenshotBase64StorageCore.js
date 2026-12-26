const ACTIVE_SLOT_KEY = "@binary-intelligence/screenshot/base64/active/v1";
const SLOT_KEYS = {
  a: "@binary-intelligence/screenshot/base64/slot-a/v1",
  b: "@binary-intelligence/screenshot/base64/slot-b/v1",
};
const DATA_URI_PREFIX = "data:image/jpeg;base64,";

function getBase64ByteLength(value) {
  if (
    typeof value !== "string" ||
    value.length === 0 ||
    value.length % 4 !== 0 ||
    !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)
  ) {
    throw new Error("The selected image did not provide valid JPEG Base64 data.");
  }
  const padding = value.endsWith("==") ? 2 : value.endsWith("=") ? 1 : 0;
  return (value.length / 4) * 3 - padding;
}

function isPositiveNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function createRecord(asset, timestamp) {
  if (!asset || typeof asset !== "object") {
    throw new Error("A selected image is required.");
  }
  const base64 = asset.base64;
  const fileSize = getBase64ByteLength(base64);
  const width = isPositiveNumber(asset.width) ? Math.round(asset.width) : null;
  const height = isPositiveNumber(asset.height) ? Math.round(asset.height) : null;

  return {
    version: 1,
    base64,
    fileName: "chart-" + timestamp + ".jpg",
    originalFileName: typeof asset.fileName === "string" && asset.fileName ? asset.fileName : null,
    mimeType: "image/jpeg",
    originalMimeType: typeof asset.mimeType === "string" ? asset.mimeType : null,
    width,
    height,
    fileSize,
    savedAt: new Date(timestamp).toISOString(),
    storage: "async-storage-base64",
  };
}

function parseRecord(rawValue) {
  if (typeof rawValue !== "string" || rawValue.length === 0) return null;
  try {
    const record = JSON.parse(rawValue);
    if (!record || typeof record !== "object") return null;
    const fileSize = getBase64ByteLength(record.base64);
    if (
      record.version !== 1 ||
      typeof record.savedAt !== "string" ||
      typeof record.fileName !== "string" ||
      record.mimeType !== "image/jpeg" ||
      record.fileSize !== fileSize ||
      (record.width !== null && !isPositiveNumber(record.width)) ||
      (record.height !== null && !isPositiveNumber(record.height))
    ) {
      return null;
    }
    return record;
  } catch {
    return null;
  }
}

function toPublicScreenshot(record) {
  return {
    uri: DATA_URI_PREFIX + record.base64,
    fileName: record.fileName,
    originalFileName: record.originalFileName,
    mimeType: record.mimeType,
    originalMimeType: record.originalMimeType,
    width: record.width,
    height: record.height,
    fileSize: record.fileSize,
    savedAt: record.savedAt,
    storage: record.storage,
  };
}

function createScreenshotBase64Storage(options) {
  const keyValueStore = options && options.keyValueStore;
  const now = options && options.now ? options.now : () => Date.now();
  if (
    !keyValueStore ||
    typeof keyValueStore.getItem !== "function" ||
    typeof keyValueStore.setItem !== "function" ||
    typeof keyValueStore.removeItem !== "function"
  ) {
    throw new Error("Screenshot storage requires an AsyncStorage-compatible key-value adapter.");
  }

  async function readActiveSlot() {
    const active = await keyValueStore.getItem(ACTIVE_SLOT_KEY);
    return active === "a" || active === "b" ? active : null;
  }

  async function loadSavedScreenshot() {
    const activeSlot = await readActiveSlot();
    if (!activeSlot) return null;
    const rawValue = await keyValueStore.getItem(SLOT_KEYS[activeSlot]);
    const record = parseRecord(rawValue);
    return record ? toPublicScreenshot(record) : null;
  }

  async function saveScreenshot(asset) {
    const timestamp = now();
    const record = createRecord(asset, timestamp);
    const previousActiveSlot = await readActiveSlot();
    const nextActiveSlot = previousActiveSlot === "a" ? "b" : "a";
    const nextSlotKey = SLOT_KEYS[nextActiveSlot];
    let activePointerWriteAttempted = false;

    try {
      await keyValueStore.setItem(nextSlotKey, JSON.stringify(record));
      const stagedRecord = parseRecord(await keyValueStore.getItem(nextSlotKey));
      if (!stagedRecord || stagedRecord.base64 !== record.base64 || stagedRecord.savedAt !== record.savedAt) {
        throw new Error("The new screenshot could not be verified in local storage.");
      }

      activePointerWriteAttempted = true;
      await keyValueStore.setItem(ACTIVE_SLOT_KEY, nextActiveSlot);
      if (await keyValueStore.getItem(ACTIVE_SLOT_KEY) !== nextActiveSlot) {
        throw new Error("The new screenshot could not be activated in local storage.");
      }
    } catch (error) {
      if (activePointerWriteAttempted) {
        try {
          if (previousActiveSlot) {
            await keyValueStore.setItem(ACTIVE_SLOT_KEY, previousActiveSlot);
          } else {
            await keyValueStore.removeItem(ACTIVE_SLOT_KEY);
          }
        } catch {
          // Preserve the original error and do not delete the previous slot.
        }
      }
      try {
        await keyValueStore.removeItem(nextSlotKey);
      } catch {
        // The staging slot remains inactive; preserve the original error.
      }
      throw error;
    }

    const inactiveSlot = nextActiveSlot === "a" ? "b" : "a";
    try {
      await keyValueStore.removeItem(SLOT_KEYS[inactiveSlot]);
    } catch {
      // The verified active record is safe. Any inactive orphan can be cleaned later.
    }
    return toPublicScreenshot(record);
  }

  async function removeSavedScreenshot() {
    await keyValueStore.removeItem(ACTIVE_SLOT_KEY);
    if (await keyValueStore.getItem(ACTIVE_SLOT_KEY) !== null) {
      throw new Error("The saved screenshot reference could not be removed.");
    }

    let dataCleared = true;
    for (const slotKey of [SLOT_KEYS.a, SLOT_KEYS.b]) {
      try {
        await keyValueStore.removeItem(slotKey);
        if (await keyValueStore.getItem(slotKey) !== null) dataCleared = false;
      } catch {
        dataCleared = false;
      }
    }
    return { recordRemoved: true, dataCleared };
  }

  return { saveScreenshot, loadSavedScreenshot, removeSavedScreenshot };
}

module.exports = {
  ACTIVE_SLOT_KEY,
  SLOT_KEYS,
  DATA_URI_PREFIX,
  getBase64ByteLength,
  createScreenshotBase64Storage,
};
