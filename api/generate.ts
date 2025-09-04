// @ts-nocheck
// Note: Vercel serverless functions have specific request/response formats.
// This example is simplified for conceptual understanding. In a real Vercel
// environment, you'd use the Vercel Function signature `(req, res) => {}`.
// However, for this platform, we define it as an async function that the
// environment will wrap.

import { GoogleGenAI, Modality } from '@google/genai';

// This function will be executed on the server, where process.env.API_KEY is secure
async function handler(request) {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  
  try {
    // Explicitly check for the API key on the server.
    if (!process.env.API_KEY) {
      throw new Error("Server Error: API_KEY is not configured in the Vercel environment variables.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const body = await request.json();
    const { action } = body;

    const fileToGenerativePart = (base64, mimeType) => ({
      inlineData: { data: base64, mimeType },
    });
    
    const editImageWithPrompt = async (prompt, image) => {
        const imagePart = fileToGenerativePart(image.base64, image.mimeType);
        const textPart = { text: prompt };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: { parts: [imagePart, textPart] },
            config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            }
        }
        throw new Error('API failed to return an edited image.');
    };

    let imageUrl;

    switch (action) {
      case 'generateImageFromText': {
        const { prompt } = body;
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: { numberOfImages: 1, outputMimeType: 'image/png', aspectRatio: '1:1' },
        });
        const base64ImageBytes = response.generatedImages?.[0]?.image.imageBytes;
        if (!base64ImageBytes) throw new Error('API failed to return an image.');
        imageUrl = `data:image/png;base64,${base64ImageBytes}`;
        break;
      }
      
      case 'mergeImages': {
        const { prompt, image1, image2 } = body;
        const imagePart1 = fileToGenerativePart(image1.base64, image1.mimeType);
        const imagePart2 = fileToGenerativePart(image2.base64, image2.mimeType);
        const textPart = { text: `Based on these two images and the following instruction, create a new composite image. Instruction: ${prompt}` };
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: { parts: [imagePart1, imagePart2, textPart] },
            config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                break;
            }
        }
        if (!imageUrl) throw new Error('API failed to return a merged image.');
        break;
      }

      case 'generateInteractiveScene': {
        const { prompt, image1, image2 } = body;
        const parts = [fileToGenerativePart(image1.base64, image1.mimeType)];
        if (image2) {
            parts.push(fileToGenerativePart(image2.base64, image2.mimeType));
        }
        parts.push({ text: `Combine the image of Jesus Christ with the provided photo(s) and follow this instruction to create a divine scene. Instruction: ${prompt}` });

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: { parts },
            config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                break;
            }
        }
        if (!imageUrl) throw new Error('API failed to return an interactive scene.');
        break;
      }

      case 'removeObject':
      case 'detailedAdjust': {
        const { image, mask, prompt } = body;
        const imagePart = fileToGenerativePart(image.base64, image.mimeType);
        const maskPart = fileToGenerativePart(mask.base64, mask.mimeType);
        let text;
        if (action === 'removeObject') {
            text = "You are an expert photo restoration AI. Your task is to perform inpainting. The user has provided an image and a corresponding mask image. You must remove the object or area from the first image that is indicated by the white region in the second (mask) image. Fill the removed area with a plausible background that seamlessly blends with the surrounding pixels. Do not alter any other part of the image. The final output must only be the edited image.";
        } else {
            text = `You are an expert photo editing AI (Generative Fill). The user has provided an image, a mask, and a text prompt. Your task is to modify ONLY the area of the image indicated by the white region in the mask. The modification should follow the user's text prompt: "${prompt}". Blend the changes seamlessly with the surrounding image. Do not alter any area outside the mask. The final output must only be the edited image.`;
        }
        const textPart = { text };
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: { parts: [imagePart, maskPart, textPart] },
            config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
        });
        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                break;
            }
        }
        if (!imageUrl) throw new Error('API failed to return an edited image.');
        break;
      }
      
      // Cases for single image edits
      case 'sharpenImage':
        imageUrl = await editImageWithPrompt("Enhance this image by increasing its sharpness, clarity, and resolution. Remove any blurriness, noise, or compression artifacts to make it look high-definition. Do not change the content of the image.", body.image);
        break;
      case 'colorizeImage':
        imageUrl = await editImageWithPrompt("Colorize this black and white or grayscale image. Add natural, realistic, and vibrant colors. Ensure the colors are contextually and historically appropriate for the subjects and the environment depicted in the photo. Do not change the content of the image.", body.image);
        break;
      case 'removeGrain':
        imageUrl = await editImageWithPrompt("Remove grain, noise, and digital artifacts from this image. Smooth out the textures while preserving important details and sharpness. Do not change the content of the image.", body.image);
        break;
      case 'repairScratches':
        imageUrl = await editImageWithPrompt("Repair any scratches, dust, cracks, tears, and other physical damage on this photo. Reconstruct the damaged areas to blend seamlessly with the rest of the image. Do not change the content, colors, or overall composition of the image.", body.image);
        break;
      case 'enhanceQuality':
        imageUrl = await editImageWithPrompt("Significantly enhance the quality and resolution of this image. Add fine details, sharpen edges, and create a high-definition (HD) look. Do not change the content of the image.", body.image);
        break;
      case 'enhanceLighting':
        imageUrl = await editImageWithPrompt("Improve the lighting and exposure of this photo. Balance the highlights and shadows, increase dynamic range, and enhance the overall brightness and contrast to make the image look professionally lit. Do not change the content of theimage.", body.image);
        break;
      case 'expandImage':
        imageUrl = await editImageWithPrompt("You are an expert photo editing AI. Your task is to perform 'outpainting'. Expand the canvas of this image, intelligently filling in the new areas to match the existing content, style, lighting, and shadows. Make the expansion look natural and seamless. Do not change the original image content. The final image should be larger than the original.", body.image);
        break;
      case 'blurBackground':
        imageUrl = await editImageWithPrompt("You are an expert photo editing AI. Your task is to create a depth-of-field effect. Identify the main subject(s) in this photo and apply a professional-looking background blur (bokeh effect). Keep the main subject(s) sharp and in focus. The transition between the subject and the blurred background should be smooth and natural. Do not alter the subject itself.", body.image);
        break;
      case 'removeWatermark':
        imageUrl = await editImageWithPrompt("You are an expert photo restoration AI. Your primary task is to identify and completely remove any watermarks from this image. This includes text, logos, stamps, or date imprints. After removing the watermark, you must intelligently reconstruct the underlying area so that it blends seamlessly with the surrounding image. The final output should be a clean, watermark-free version of the original photo.", body.image);
        break;
      
      default:
        throw new Error(`Unknown action: ${action}`);
    }

    return new Response(JSON.stringify({ imageUrl }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in API function:', error);
    return new Response(JSON.stringify({ error: error.message || 'An internal server error occurred' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

// This is the entry point for the serverless function.
export default handler;