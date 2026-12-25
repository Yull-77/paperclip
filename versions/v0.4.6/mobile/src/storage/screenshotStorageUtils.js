const APP_STORAGE_DIRECTORY = "binary-intelligence-screenshots";
const STORAGE_KEY = "@binary-intelligence/saved-chart-screenshot/v1";

const MIME_EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/heif": "heif",
  "image/gif": "gif",
};

function getImageExtension(asset) {
  const mimeType = asset && typeof asset.mimeType === "string"
    ? asset.mimeType.toLowerCase()
    : "";
  if (MIME_EXTENSIONS[mimeType]) return MIME_EXTENSIONS[mimeType];

  const fileName = asset && typeof asset.fileName === "string"
    ? asset.fileName
    : "";
  const match = fileName.match(/\.([a-zA-Z0-9]{2,5})$/);
  if (match) return match[1].toLowerCase();

  return "jpg";
}

function isManagedScreenshotUri(uri, directoryUri) {
  if (typeof uri !== "string" || typeof directoryUri !== "string") return false;
  const directoryPrefix = directoryUri.endsWith("/") ? directoryUri : `${directoryUri}/`;
  return uri.startsWith(directoryPrefix);
}

function isValidSavedScreenshot(value) {
  return Boolean(
    value &&
    typeof value === "object" &&
    value.version === 1 &&
    typeof value.uri === "string" &&
    value.uri.startsWith("file://") &&
    typeof value.savedAt === "string"
  );
}

module.exports = {
  APP_STORAGE_DIRECTORY,
  STORAGE_KEY,
  getImageExtension,
  isManagedScreenshotUri,
  isValidSavedScreenshot,
};
