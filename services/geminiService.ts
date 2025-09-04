import type { ImageData } from '../types';

// Helper function to call our new backend API
async function callApi(action: string, payload: object): Promise<string> {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ action, ...payload }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'API request failed');
  }

  const result = await response.json();
  return result.imageUrl;
}


export async function editImageWithPrompt(prompt: string, image: ImageData, action: string): Promise<string> {
    return callApi(action, { prompt, image });
}

export async function removeObject(image: ImageData, mask: ImageData): Promise<string> {
    return callApi('removeObject', { image, mask });
}

export async function detailedAdjust(prompt: string, image: ImageData, mask: ImageData): Promise<string> {
    return callApi('detailedAdjust', { prompt, image, mask });
}

export async function expandImage(image: ImageData): Promise<string> {
    return callApi('expandImage', { image });
}

export async function blurBackground(image: ImageData): Promise<string> {
    return callApi('blurBackground', { image });
}

export async function sharpenImage(image: ImageData): Promise<string> {
    return callApi('sharpenImage', { image });
}

export async function colorizeImage(image: ImageData): Promise<string> {
    return callApi('colorizeImage', { image });
}

export async function removeGrain(image: ImageData): Promise<string> {
    return callApi('removeGrain', { image });
}

export async function repairScratches(image: ImageData): Promise<string> {
    return callApi('repairScratches', { image });
}

export async function enhanceQuality(image: ImageData): Promise<string> {
    return callApi('enhanceQuality', { image });
}

export async function enhanceLighting(image: ImageData): Promise<string> {
    return callApi('enhanceLighting', { image });
}

export async function removeWatermark(image: ImageData): Promise<string> {
    return callApi('removeWatermark', { image });
}

export async function mergeImages(prompt: string, image1: ImageData, image2: ImageData): Promise<string> {
    return callApi('mergeImages', { prompt, image1, image2 });
}

export async function generateInteractiveScene(prompt: string, image1: ImageData, image2?: ImageData): Promise<string> {
    return callApi('generateInteractiveScene', { prompt, image1, image2 });
}

export async function generateImageFromText(prompt: string): Promise<string> {
    return callApi('generateImageFromText', { prompt });
}
