import React, { useState, useRef, useCallback } from 'react';
import type { ImageData } from '../types';
import { UploadIcon } from './Icons';
import { useTranslations } from '../i18n';

interface ImageUploaderProps {
  onImageUpload: (data: ImageData) => void;
  title: string;
}

const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, title }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useTranslations();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            console.error("無法取得 canvas context");
            return;
          }
          
          ctx.drawImage(img, 0, 0, width, height);
          
          // 使用原始檔案的 mime 類型，並為 jpeg 設置壓縮品質
          const resizedDataUrl = canvas.toDataURL(file.type, 0.95);
          const base64String = resizedDataUrl.split(',')[1];
          
          setImagePreview(resizedDataUrl);
          onImageUpload({ base64: base64String, mimeType: file.type });
        };
        if (e.target?.result) {
            img.src = e.target.result as string;
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <div 
      className="w-full aspect-video bg-gray-700/50 rounded-lg border-2 border-dashed border-gray-600 flex flex-col items-center justify-center text-center p-4 cursor-pointer hover:border-cyan-500 hover:bg-gray-700 transition-colors duration-300 relative overflow-hidden"
      onClick={handleClick}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />
      {imagePreview ? (
        <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <>
          <UploadIcon />
          <p className="mt-2 font-semibold text-gray-300">{title}</p>
          <p className="text-xs text-gray-500">{t.imageUploaderCTA}</p>
        </>
      )}
    </div>
  );
};
