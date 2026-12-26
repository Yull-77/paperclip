import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { toByteArray } from "base64-js";
import jpeg from "jpeg-js";

export const MAX_ANALYSIS_DIMENSION = 1024;
export const MAX_DECODED_PIXELS = MAX_ANALYSIS_DIMENSION * MAX_ANALYSIS_DIMENSION;

export async function createScreenshotRaster(sourceUri) {
  if (typeof sourceUri !== "string" || !sourceUri) throw new Error("A local screenshot URI is required.");
  const context = ImageManipulator.manipulate(sourceUri, { maxWidth: MAX_ANALYSIS_DIMENSION, maxHeight: MAX_ANALYSIS_DIMENSION });
  try {
    const imageRef = await context.renderAsync();
    try {
      const encoded = await imageRef.saveAsync({ format: SaveFormat.JPEG, compress: 0.95, base64: true });
      if (!encoded.base64) throw new Error("ImageManipulator did not return Base64 pixels.");
      const jpegBytes = toByteArray(encoded.base64);
      const decoded = jpeg.decode(jpegBytes, { useTArray: true, formatAsRGBA: true, maxResolutionInMP: 1.1, tolerantDecoding: false });
      if (!decoded || !decoded.data || !decoded.width || !decoded.height) throw new Error("JPEG decoder returned an invalid raster.");
      if (decoded.width * decoded.height > MAX_DECODED_PIXELS) throw new Error("Decoded analysis image exceeds the pixel safety limit.");
      if (decoded.data.length !== decoded.width * decoded.height * 4) throw new Error("Decoded JPEG did not return an RGBA buffer.");
      return { pixels: decoded.data, width: decoded.width, height: decoded.height };
    } finally { imageRef.release(); }
  } finally { context.release(); }
}
