import React from 'react';

export const PhotoIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
  </svg>
);

export const UploadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
);

export const ExclamationTriangleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

export const SparklesIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2l4.444 1.11a1 1 0 01.444 1.889l-4.444 1.11-1.179 4.455a1 1 0 01-1.889-.444l1.179-4.455-4.444-1.11a1 1 0 01-.444-1.889l4.444-1.11L11.033 2.744A1 1 0 0112 2z" clipRule="evenodd" />
    </svg>
);

export const TrashIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
    </svg>
);

export const HeartIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
    </svg>
);

export const DownloadIcon: React.FC<{className?: string}> = ({className = "h-5 w-5"}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

export const WandIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v1.046a1 1 0 01-1.447.894l-1- .577a1 1 0 010-1.732l1-.577a1 1 0 01.747-.035zM4.6 3.046A1 1 0 015 4v1.046a1 1 0 01-1.447.894l-1-.577a1 1 0 010-1.732l1-.577a1 1 0 01.747-.035zM14 5a1 1 0 011 1v1.046a1 1 0 01-1.447.894l-1-.577a1 1 0 010-1.732l1-.577a1 1 0 01.447.838zM8.7 8.162a1 1 0 011.06.02l4.162 2.403a1 1 0 010 1.732l-4.162 2.403a1 1 0 01-1.06.02L4.538 12.4a1 1 0 010-1.732l4.162-2.403zM2 12a1 1 0 011 1v1.046a1 1 0 01-1.447.894l-1-.577a1 1 0 010-1.732l1-.577a1 1 0 01.447.838z" clipRule="evenodd" />
    </svg>
);

export const NoiseReductionIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 3a7 7 0 100 14 7 7 0 000-14zM3 10a7 7 0 017-7v14a7 7 0 01-7-7z" clipRule="evenodd" />
        <circle cx="5" cy="6" r="1" fill="rgba(0,0,0,0.3)" />
        <circle cx="7" cy="8" r="0.5" fill="rgba(0,0,0,0.3)" />
        <circle cx="4" cy="10" r="0.5" fill="rgba(0,0,0,0.3)" />
        <circle cx="8" cy="12" r="1" fill="rgba(0,0,0,0.3)" />
        <circle cx="5" cy="14" r="0.5" fill="rgba(0,0,0,0.3)" />
    </svg>
);

export const RevertIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM8.707 6.293a1 1 0 00-1.414 1.414L8.586 9H6a1 1 0 100 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L12.414 10l-3.707-3.707z" clipRule="evenodd" />
    </svg>
);

export const BandageIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M17.707 2.293a1 1 0 010 1.414l-14 14a1 1 0 01-1.414-1.414l14-14a1 1 0 011.414 0zM5 3a1 1 0 011-1h1a1 1 0 010 2H6a1 1 0 01-1-1zm3 3a1 1 0 011-1h1a1 1 0 010 2H9a1 1 0 01-1-1zm3 3a1 1 0 011-1h1a1 1 0 010 2h-1a1 1 0 01-1-1zm3 3a1 1 0 011-1h1a1 1 0 010 2h-1a1 1 0 01-1-1z" clipRule="evenodd" />
    </svg>
);

export const MagicBrushIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M17.25 2.25a.75.75 0 00-1.06 0l-9.5 9.5a.75.75 0 000 1.06l9.5 9.5a.75.75 0 001.06-1.06L8.31 12l8.94-8.94a.75.75 0 000-1.06z" />
        <path fillRule="evenodd" d="M2.25 5.25a3 3 0 013-3h10.5a3 3 0 013 3v10.5a3 3 0 01-3 3H5.25a3 3 0 01-3-3V5.25zm1.5 0a1.5 1.5 0 011.5-1.5h10.5a1.5 1.5 0 011.5 1.5v10.5a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5V5.25z" clipRule="evenodd" />
        <path d="M12 10a1 1 0 011-1h.01a1 1 0 110 2H13a1 1 0 01-1-1zm-3 0a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1zm-3 0a1 1 0 011-1h.01a1 1 0 110 2H7a1 1 0 01-1-1z" />
    </svg>
);

export const SunIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.121-3.536a1 1 0 010 1.414l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 0zM10 16a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM4.95 14.536L4.243 15.243a1 1 0 101.414 1.414l.707-.707a1 1 0 00-1.414-1.414zM2.828 10.95A1 1 0 014.243 9.536l.707.707a1 1 0 01-1.414 1.414l-.707-.707zm3.536-2.121a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414-1.414l-.707-.707z" clipRule="evenodd" />
    </svg>
);

export const WatermarkRemoveIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5.824C2.054 5.928 2 6.096 2 6.27v4.444c0 1.34.254 2.618.72 3.785c.446 1.107 1.127 2.112 2.006 2.923c.88.81 1.914 1.442 3.084 1.832C8.618 19.82 9.28 19.943 10 19.943c.72 0 1.382-.123 2.19-.488c1.17-.4 2.204-1.022 3.084-1.832c.88-.81 1.56-1.816 2.006-2.923c.466-1.167.72-2.445.72-3.785V6.27c0-.174-.054-.342-.166-.446A11.954 11.954 0 0110 1.944Z" clipRule="evenodd" />
    </svg>
);

export const EraserIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M15.962 2.264a2 2 0 00-2.828 0l-8.295 8.294a2 2 0 000 2.828l3.172 3.172a2 2 0 002.828 0l8.294-8.295a2 2 0 000-2.828l-3.171-3.171zM4 14.475l-1.732 1.732a1 1 0 001.414 1.414L5.414 16H4v-1.525zM14.55 3.679l1.768 1.768-8.294 8.294-1.768-1.768 8.294-8.294z" clipRule="evenodd" />
  </svg>
);

export const FlipHorizontalIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9 16.999V3H7v13.999h2zM3 10l4 4V6l-4 4zM17 10l-4-4v8l4-4z" />
  </svg>
);

export const FlipVerticalIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M3.001 9h14V7h-14v2zM10 17l4-4H6l4 4zM10 3l-4 4h8l-4-4z" />
  </svg>
);

export const ClearIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
  </svg>
);

export const GrayscaleIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M10 18a8 8 0 100-16 8 8 0 000 16z" />
    <path fillRule="evenodd" d="M10 2a8 8 0 100 16V2z" fill="#9CA3AF" clipRule="evenodd" />
  </svg>
);

export const ExpandIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5 2a1 1 0 00-1 1v2.586a1 1 0 001.707.707L8.414 4.586A8.001 8.001 0 0115.414 11.586L13.707 9.88a1 1 0 00-1.414 1.414l2.586 2.586A1 1 0 0015.586 15H13a1 1 0 100 2h5a1 1 0 001-1V5a1 1 0 10-2 0v2.586A10.002 10.002 0 004.586 4.586L2.293 2.293A1 1 0 00.879 3.707L3 5.828V5a1 1 0 00-2 0v5a1 1 0 102 0V6.414A7.962 7.962 0 015 5.05V13a1 1 0 102 0V5.05c.343-.13.676-.292 1-.472v7.128a1 1 0 102 0V4.586l1.707 1.707a1 1 0 001.414-1.414L11.414 3.172A8.001 8.001 0 015 2z" clipRule="evenodd" />
     <path d="M4 12a1 1 0 100 2h12a1 1 0 100-2H4z" />
  </svg>
);

export const BlurIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 5.293a1 1 0 011.414 0L10 8.586l3.293-3.293a1 1 0 111.414 1.414L11.414 10l3.293 3.293a1 1 0 01-1.414 1.414L10 11.414l-3.293 3.293a1 1 0 01-1.414-1.414L8.586 10 5.293 6.707a1 1 0 010-1.414z" clipRule="evenodd" />
        <circle cx="10" cy="10" r="8" fill="currentColor" fillOpacity="0.1" />
    </svg>
);

export const PencilScribbleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
        <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
    </svg>
);