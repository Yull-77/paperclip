const test = require("node:test");
const assert = require("node:assert/strict");
const {
  APP_STORAGE_DIRECTORY,
  STORAGE_KEY,
  getImageExtension,
  isManagedScreenshotUri,
  isValidSavedScreenshot,
} = require("./screenshotStorageUtils");

test("uses MIME type to choose a safe image extension", () => {
  assert.equal(getImageExtension({ mimeType: "image/png" }), "png");
  assert.equal(getImageExtension({ mimeType: "image/jpeg" }), "jpg");
  assert.equal(getImageExtension({ mimeType: "image/heic" }), "heic");
});

test("falls back to filename extension and then jpg", () => {
  assert.equal(getImageExtension({ fileName: "market-shot.WEBP" }), "webp");
  assert.equal(getImageExtension({}), "jpg");
});

test("only recognizes files inside the app screenshot folder", () => {
  const root = "file:///app/documents/" + APP_STORAGE_DIRECTORY;
  assert.equal(isManagedScreenshotUri(root + "/chart.png", root), true);
  assert.equal(isManagedScreenshotUri("file:///app/documents/other/chart.png", root), false);
  assert.equal(isManagedScreenshotUri(root + "-other/chart.png", root), false);
});

test("validates versioned saved screenshot records", () => {
  assert.equal(isValidSavedScreenshot({
    version: 1,
    uri: "file:///app/documents/chart.png",
    savedAt: "2026-12-25T00:00:00.000Z",
  }), true);
  assert.equal(isValidSavedScreenshot({ version: 2, uri: "file:///x", savedAt: "x" }), false);
  assert.equal(isValidSavedScreenshot({ version: 1, uri: "https://example.com/a.png", savedAt: "x" }), false);
});

test("uses a stable storage key and directory name", () => {
  assert.equal(APP_STORAGE_DIRECTORY, "binary-intelligence-screenshots");
  assert.equal(STORAGE_KEY, "@binary-intelligence/saved-chart-screenshot/v1");
});
