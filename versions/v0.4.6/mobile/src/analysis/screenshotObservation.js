const MIN_RECOMMENDED_SHORT_SIDE_PX = 480;

function isPositiveNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function formatFileSize(bytes) {
  if (!isPositiveNumber(bytes)) return "не указан";
  if (bytes < 1024) return `${Math.round(bytes)} Б`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} МБ`;
}

function buildScreenshotObservation(asset) {
  const safeAsset = asset && typeof asset === "object" ? asset : {};
  const width = isPositiveNumber(safeAsset.width) ? Math.round(safeAsset.width) : null;
  const height = isPositiveNumber(safeAsset.height) ? Math.round(safeAsset.height) : null;
  const dimensionsAvailable = width !== null && height !== null;
  const shortSidePx = dimensionsAvailable ? Math.min(width, height) : null;

  let resolutionStatus = "dimensions_missing";
  let resolutionNote = "Размеры изображения не переданы системой. Проверь исходный скриншот вручную.";

  if (dimensionsAvailable && shortSidePx < MIN_RECOMMENDED_SHORT_SIDE_PX) {
    resolutionStatus = "review_resolution";
    resolutionNote =
      `Короткая сторона изображения меньше ${MIN_RECOMMENDED_SHORT_SIDE_PX} px. Это предварительный флаг для ручной проверки, а не автоматический вывод о качестве графика.`;
  } else if (dimensionsAvailable) {
    resolutionStatus = "dimensions_recorded";
    resolutionNote =
      "Размеры файла зафиксированы. Читаемость свечей, подписей и индикаторов ещё не проверялась.";
  }

  return {
    schemaVersion: "0.2.0",
    source: {
      type: "device_image_library",
      fileName: typeof safeAsset.fileName === "string" ? safeAsset.fileName : null,
      mimeType: typeof safeAsset.mimeType === "string" ? safeAsset.mimeType : null,
      width,
      height,
      fileSizeBytes: isPositiveNumber(safeAsset.fileSize) ? safeAsset.fileSize : null,
    },
    checks: {
      dimensionsAvailable,
      shortSidePx,
      minimumRecommendedShortSidePx: MIN_RECOMMENDED_SHORT_SIDE_PX,
      resolutionStatus,
      resolutionNote,
    },
    recognition: {
      status: "not_implemented",
      candles: null,
      priceLevels: null,
      indicatorValues: null,
    },
    unavailableFromImageMetadataAlone: [
      "exact_ohlc",
      "tick_history",
      "hidden_indicator_values",
    ],
  };
}

module.exports = {
  buildScreenshotObservation,
  formatFileSize,
  MIN_RECOMMENDED_SHORT_SIDE_PX,
};
