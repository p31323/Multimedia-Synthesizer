import React from 'react';
import type { HistoryItem } from '../types';
import { PhotoIcon, TrashIcon, DownloadIcon } from './Icons';
import { useTranslations } from '../i18n';

interface HistoryProps {
  items: HistoryItem[];
  onItemClick: (item: HistoryItem) => void;
  onClear: () => void;
}

export const History: React.FC<HistoryProps> = ({ items, onItemClick, onClear }) => {
  const { t } = useTranslations();
  
  if (items.length === 0) {
    return null;
  }

  const handleDownload = (e: React.MouseEvent, item: HistoryItem) => {
    e.stopPropagation(); // Stop the click from propagating to the parent div (onItemClick)
    const link = document.createElement('a');
    link.href = item.url;
    link.download = `synthesis-image-${item.id.slice(-6)}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-cyan-400">{t.historyTitle}</h2>
        <button 
          onClick={onClear} 
          className="flex items-center gap-2 px-3 py-1 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 disabled:bg-gray-600 transition-colors duration-300"
          aria-label={t.historyClearAria}
        >
          <TrashIcon />
          {t.historyClear}
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => onItemClick(item)}
            className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer shadow-md"
            aria-label={t.historyViewAria(item.prompt)}
          >
            <img src={item.url} alt={item.prompt} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <PhotoIcon />
              <p className="text-xs mt-1 line-clamp-3">{item.prompt}</p>
            </div>

            <button 
              onClick={(e) => handleDownload(e, item)}
              className="absolute top-2 right-2 bg-cyan-600 text-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 hover:bg-cyan-700 transition-all duration-300 transform-gpu translate-y-2 group-hover:translate-y-0"
              aria-label={t.historyDownloadAria}
            >
              <DownloadIcon />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
