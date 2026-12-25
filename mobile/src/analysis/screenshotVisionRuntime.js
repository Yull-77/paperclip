import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { AlphaType, ColorType, Skia } from "@shopify/react-native-skia";

export const MAX_ANALYSIS_DIMENSION = 1024;

export async function createScreenshotRaster(sourceUri) {
  if (typeof sourceUri !== "string" || !sourceUri) throw new Error("A local screenshot URI is required.");
  const context = ImageManipulator.manipulate(sourceUri,{
    maxWidth:MAX_ANALYSIS_DIMENSION,
    maxHeight:MAX_ANALYSIS_DIMENSION,
  });
  try {
    const imageRef = await context.renderAsync();
    try {
      const encoded = await imageRef.saveAsync({format:SaveFormat.JPEG,compress:0.95,base64:true});
      if (!encoded.base64) throw new Error("ImageManipulator did not return Base64 pixels.");
      const data = Skia.Data.fromBase64(encoded.base64);
      const image = Skia.Image.MakeImageFromEncoded(data);
      if (!image) throw new Error("Skia could not decode the bounded analysis image.");
      try {
        const width=image.width(), height=image.height();
        const pixels=image.readPixels(0,0,{
          width,height,colorType:ColorType.RGBA_8888,alphaType:AlphaType.Unpremul,
        });
        if (!pixels) throw new Error("Skia did not return RGBA pixels.");
        return {pixels,width,height};
      } finally {
        image.dispose();
      }
    } finally {
      imageRef.release();
    }
  } finally {
    context.release();
  }
}
