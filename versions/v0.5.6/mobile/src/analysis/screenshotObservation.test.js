const test = require("node:test");
const assert = require("node:assert/strict");
const {
  buildScreenshotObservation,
  formatFileSize,
} = require("./screenshotObservation");

test("records dimensions and metadata without claiming chart recognition", () => {
  const result = buildScreenshotObservation({
    fileName: "chart.png",
    mimeType: "image/png",
    width: 1170,
    height: 2532,
    fileSize: 1024 * 1024,
  });

  assert.equal(result.source.width, 1170);
  assert.equal(result.source.height, 2532);
  assert.equal(result.checks.resolutionStatus, "dimensions_recorded");
  assert.equal(result.recognition.status, "not_implemented");
  assert.equal(result.recognition.candles, null);
  assert.ok(result.unavailableFromImageMetadataAlone.includes("exact_ohlc"));
});

test("flags a small image for manual review without rejecting it", () => {
  const result = buildScreenshotObservation({ width: 320, height: 480 });

  assert.equal(result.checks.resolutionStatus, "review_resolution");
  assert.equal(result.source.width, 320);
  assert.equal(result.recognition.status, "not_implemented");
});

test("handles missing dimensions safely", () => {
  const result = buildScreenshotObservation({ fileName: "unknown.jpg" });

  assert.equal(result.checks.dimensionsAvailable, false);
  assert.equal(result.checks.resolutionStatus, "dimensions_missing");
  assert.equal(result.source.height, null);
});

test("formats file sizes and handles missing values", () => {
  assert.equal(formatFileSize(512), "512 Б");
  assert.equal(formatFileSize(1536), "1.5 КБ");
  assert.equal(formatFileSize(2 * 1024 * 1024), "2.00 МБ");
  assert.equal(formatFileSize(null), "не указан");
});
