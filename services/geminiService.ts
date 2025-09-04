import { GoogleGenAI, Modality } from '@google/genai';
import type { ImageData } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = (base64: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64,
      mimeType,
    },
  };
};

async function editImageWithPrompt(prompt: string, image: ImageData): Promise<string> {
    const imagePart = fileToGenerativePart(image.base64, image.mimeType);
    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
            parts: [imagePart, textPart],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
    }

    throw new Error('API未能返回編輯後的圖片。');
}

export async function removeObject(image: ImageData, mask: ImageData): Promise<string> {
    const imagePart = fileToGenerativePart(image.base64, image.mimeType);
    const maskPart = fileToGenerativePart(mask.base64, mask.mimeType);
    const textPart = { 
        text: "You are an expert photo restoration AI. Your task is to perform inpainting. The user has provided an image and a corresponding mask image. You must remove the object or area from the first image that is indicated by the white region in the second (mask) image. Fill the removed area with a plausible background that seamlessly blends with the surrounding pixels. Do not alter any other part of the image. The final output must only be the edited image." 
    };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
            parts: [imagePart, maskPart, textPart],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
    }

    throw new Error('API未能返回編輯後的圖片。');
}

export async function detailedAdjust(prompt: string, image: ImageData, mask: ImageData): Promise<string> {
    const imagePart = fileToGenerativePart(image.base64, image.mimeType);
    const maskPart = fileToGenerativePart(mask.base64, mask.mimeType);
    const textPart = { 
        text: `You are an expert photo editing AI (Generative Fill). The user has provided an image, a mask, and a text prompt. Your task is to modify ONLY the area of the image indicated by the white region in the mask. The modification should follow the user's text prompt: "${prompt}". Blend the changes seamlessly with the surrounding image. Do not alter any area outside the mask. The final output must only be the edited image.`
    };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
            parts: [imagePart, maskPart, textPart],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });
    
    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
    }

    throw new Error('API未能返回編輯後的圖片。');
}

export async function expandImage(image: ImageData): Promise<string> {
    const prompt = "You are an expert photo editing AI. Your task is to perform 'outpainting'. Expand the canvas of this image, intelligently filling in the new areas to match the existing content, style, lighting, and shadows. Make the expansion look natural and seamless. Do not change the original image content. The final image should be larger than the original.";
    return editImageWithPrompt(prompt, image);
}

export async function blurBackground(image: ImageData): Promise<string> {
    const prompt = "You are an expert photo editing AI. Your task is to create a depth-of-field effect. Identify the main subject(s) in this photo and apply a professional-looking background blur (bokeh effect). Keep the main subject(s) sharp and in focus. The transition between the subject and the blurred background should be smooth and natural. Do not alter the subject itself.";
    return editImageWithPrompt(prompt, image);
}

export async function sharpenImage(image: ImageData): Promise<string> {
    const prompt = "Enhance this image by increasing its sharpness, clarity, and resolution. Remove any blurriness, noise, or compression artifacts to make it look high-definition. Do not change the content of the image.";
    return editImageWithPrompt(prompt, image);
}

export async function colorizeImage(image: ImageData): Promise<string> {
    const prompt = "Colorize this black and white or grayscale image. Add natural, realistic, and vibrant colors. Ensure the colors are contextually and historically appropriate for the subjects and the environment depicted in the photo. Do not change the content of the image.";
    return editImageWithPrompt(prompt, image);
}

export async function removeGrain(image: ImageData): Promise<string> {
    const prompt = "Remove grain, noise, and digital artifacts from this image. Smooth out the textures while preserving important details and sharpness. Do not change the content of the image.";
    return editImageWithPrompt(prompt, image);
}

export async function repairScratches(image: ImageData): Promise<string> {
    const prompt = "Repair any scratches, dust, cracks, tears, and other physical damage on this photo. Reconstruct the damaged areas to blend seamlessly with the rest of the image. Do not change the content, colors, or overall composition of the image.";
    return editImageWithPrompt(prompt, image);
}

export async function enhanceQuality(image: ImageData): Promise<string> {
    const prompt = "Significantly enhance the quality and resolution of this image. Add fine details, sharpen edges, and create a high-definition (HD) look. Do not change the content of the image.";
    return editImageWithPrompt(prompt, image);
}

export async function enhanceLighting(image: ImageData): Promise<string> {
    const prompt = "Improve the lighting and exposure of this photo. Balance the highlights and shadows, increase dynamic range, and enhance the overall brightness and contrast to make the image look professionally lit. Do not change the content of theimage.";
    return editImageWithPrompt(prompt, image);
}

export async function removeWatermark(image: ImageData): Promise<string> {
    const prompt = "You are an expert photo restoration AI. Your primary task is to identify and completely remove any watermarks from this image. This includes text, logos, stamps, or date imprints. After removing the watermark, you must intelligently reconstruct the underlying area so that it blends seamlessly with the surrounding image. The final output should be a clean, watermark-free version of the original photo.";
    return editImageWithPrompt(prompt, image);
}

export async function mergeImages(prompt: string, image1: ImageData, image2: ImageData): Promise<string> {
  const imagePart1 = fileToGenerativePart(image1.base64, image1.mimeType);
  const imagePart2 = fileToGenerativePart(image2.base64, image2.mimeType);
  
  const textPart = {
    text: `基於這兩張圖片和以下指令，創建一張新的合成圖片。指令: ${prompt}`,
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image-preview',
    contents: {
      parts: [imagePart1, imagePart2, textPart],
    },
    config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      const base64ImageBytes: string = part.inlineData.data;
      return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
    }
  }

  throw new Error('API未能返回合成圖片。');
}

export async function generateInteractiveScene(prompt: string, image1: ImageData, image2?: ImageData): Promise<string> {
    const imagePart1 = fileToGenerativePart(image1.base64, image1.mimeType);
    // FIX: Explicitly type `parts` to allow both image and text parts, resolving a TypeScript inference error.
    const parts: ({ inlineData: { data: string; mimeType: string; } } | { text: string })[] = [imagePart1];

    if (image2) {
        const imagePart2 = fileToGenerativePart(image2.base64, image2.mimeType);
        parts.push(imagePart2);
    }
    
    const textPart = {
        text: `將耶穌基督的形象與提供的照片（一張或兩張）結合，並遵循以下指令來創作一幅神聖的場景。指令：${prompt}`,
    };
    parts.push(textPart);

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
            parts: parts,
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
    }

    throw new Error('API未能返回互動場景圖片。');
}

export async function generateImageFromText(prompt: string): Promise<string> {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/png',
          aspectRatio: '1:1',
        },
    });

    const base64ImageBytes: string | undefined = response.generatedImages?.[0]?.image.imageBytes;

    if (!base64ImageBytes) {
        throw new Error('API未能返回圖片。');
    }

    return `data:image/png;base64,${base64ImageBytes}`;
}