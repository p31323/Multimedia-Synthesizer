export interface ImageData {
  base64: string;
  mimeType: string;
}

export interface HistoryItem {
  id: string;
  type: 'image';
  url: string;
  prompt: string;
  timestamp: number;
}