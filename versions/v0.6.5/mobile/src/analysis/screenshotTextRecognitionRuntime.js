import {
  buildTextRecognitionReport,
  buildTextRecognitionUnavailableReport,
} from "./screenshotTextRecognition";

export async function recognizeScreenshotText(imageUri, sourceWidth, sourceHeight) {
  if (typeof imageUri !== "string" || !imageUri.trim()) {
    return buildTextRecognitionUnavailableReport("invalid_input","A local screenshot URI is required for OCR.",sourceWidth,sourceHeight);
  }
  try {
    const nativeOcr = await import("expo-ocr-kit");
    if (!nativeOcr || typeof nativeOcr.recognizeText !== "function") {
      return buildTextRecognitionUnavailableReport("native_module_unavailable","The native OCR API is unavailable. Use a development build containing expo-ocr-kit.",sourceWidth,sourceHeight);
    }
    const result = await nativeOcr.recognizeText(imageUri);
    return buildTextRecognitionReport(result,sourceWidth,sourceHeight);
  } catch (error) {
    const message = error && typeof error.message === "string" ? error.message : "Native OCR recognition failed.";
    const unavailable = /Native module ['"]ExpoOcrKit['"] is not available|Expo Go|native module.*not available/i.test(message);
    return buildTextRecognitionUnavailableReport(unavailable?"native_module_unavailable":"recognition_failed",message,sourceWidth,sourceHeight);
  }
}
