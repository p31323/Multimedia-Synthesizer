import React, { useState, useEffect } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { Header } from './components/Header';
import { Spinner } from './components/Spinner';
import { History } from './components/History';
import { DrawingCanvas } from './components/DrawingCanvas';
import { 
  mergeImages, 
  generateImageFromText, 
  generateInteractiveScene, 
  sharpenImage, 
  colorizeImage, 
  removeGrain,
  repairScratches,
  enhanceQuality,
  enhanceLighting,
  removeObject,
  expandImage,
  blurBackground,
  detailedAdjust,
  removeWatermark
} from './services/geminiService';
import type { ImageData, HistoryItem } from './types';
import { useTranslations } from './i18n';
import { 
  PhotoIcon, 
  ExclamationTriangleIcon, 
  SparklesIcon, 
  HeartIcon, 
  DownloadIcon, 
  WandIcon, 
  NoiseReductionIcon, 
  RevertIcon,
  BandageIcon,
  MagicBrushIcon,
  SunIcon,
  EraserIcon,
  FlipHorizontalIcon,
  FlipVerticalIcon,
  ClearIcon,
  GrayscaleIcon,
  ExpandIcon,
  BlurIcon,
  PencilScribbleIcon,
  WatermarkRemoveIcon
} from './components/Icons';

type Mode = 'synthesize' | 'text-to-image' | 'jesus-interaction' | 'restore';
type DrawingAction = 'remove' | 'detail';

const dataUrlToImageData = (dataUrl: string): ImageData | null => {
    const parts = dataUrl.split(',');
    if (parts.length !== 2) return null;
    
    const meta = parts[0];
    const data = parts[1];
    
    const mimeMatch = meta.match(/:(.*?);/);
    if (!mimeMatch || !mimeMatch[1]) return null;
    
    return {
        base64: data,
        mimeType: mimeMatch[1]
    };
};

export default function App() {
  const { t } = useTranslations();
  const { styleOptions, jesusPrompts } = t;

  const [image1, setImage1] = useState<ImageData | null>(null);
  const [image2, setImage2] = useState<ImageData | null>(null);
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState(styleOptions[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [outputImage, setOutputImage] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>('synthesize');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  
  const [currentStage, setCurrentStage] = useState(1);
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [drawingAction, setDrawingAction] = useState<DrawingAction | null>(null);
  const [maskImage, setMaskImage] = useState<ImageData | null>(null);
  const [brushSize, setBrushSize] = useState(30);
  const [detailPrompt, setDetailPrompt] = useState('');

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('generationHistory');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("無法從 localStorage 載入歷史紀錄", error);
    }
  }, []);
  
  const resetForRestoreMode = (data: ImageData) => {
    setImage1(data);
    setOutputImage(null);
    setIsDrawingMode(false);
    setDrawingAction(null);
    setCurrentStage(1);
    setError(null);
  };

  useEffect(() => {
    setImage1(null);
    setImage2(null);
    setPrompt('');
    setIsDrawingMode(false);
    setDrawingAction(null);
    if (mode === 'restore') {
      setCurrentStage(1);
    }
    clearOutputs();
  }, [mode]);

  const addToHistory = (url: string, prompt: string) => {
    const newItem: HistoryItem = {
      id: `item-${Date.now()}`,
      type: 'image',
      url,
      prompt,
      timestamp: Date.now(),
    };
    
    let updatedHistory = [newItem, ...history].slice(0, 20);

    let success = false;
    while (!success && updatedHistory.length > 0) {
      try {
        localStorage.setItem('generationHistory', JSON.stringify(updatedHistory));
        success = true;
      } catch (e) {
        if (e instanceof DOMException && (e.name === 'QuotaExceededError' || e.code === 22)) {
          console.warn('LocalStorage quota exceeded. Removing the oldest history item to make space.');
          updatedHistory.pop(); 
        } else {
          console.error("無法儲存歷史紀錄至 localStorage", e);
          break; 
        }
      }
    }
    
    setHistory(updatedHistory);
  };

  const getFinalPrompt = () => {
    return style !== t.styleOptions[0] ? `${prompt} Style: ${style}` : prompt;
  };

  const clearOutputs = () => {
    setOutputImage(null);
    setError(null);
  };

  const handleMerge = async () => {
    if (!image1 || !image2 || !prompt) {
      setError(t.errorMerge);
      return;
    }
    clearOutputs();
    setIsLoading(true);
    setLoadingMessage(t.loadingSynthesize);

    try {
      const finalPrompt = getFinalPrompt();
      const result = await mergeImages(finalPrompt, image1, image2);
      setOutputImage(result);
      addToHistory(result, finalPrompt);
    } catch (err) {
      setError(err instanceof Error ? t.errorAPI(err.message) : t.errorGeneric);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const handleJesusInteraction = async () => {
    if (!image1 || !prompt) {
        setError(t.errorJesus);
        return;
    }
    clearOutputs();
    setIsLoading(true);
    setLoadingMessage(t.loadingInteract);

    try {
        const finalPrompt = getFinalPrompt();
        const result = await generateInteractiveScene(finalPrompt, image1, image2 ?? undefined);
        setOutputImage(result);
        addToHistory(result, finalPrompt);
    } catch (err) {
        setError(err instanceof Error ? t.errorAPI(err.message) : t.errorGeneric);
    } finally {
        setIsLoading(false);
        setLoadingMessage('');
    }
  };

  const handleGenerateImage = async () => {
    if (!prompt) {
      setError(t.errorTextToImage);
      return;
    }
    clearOutputs();
    setIsLoading(true);
    setLoadingMessage(t.loadingGenerate);

    try {
      const finalPrompt = getFinalPrompt();
      const result = await generateImageFromText(finalPrompt);
      setOutputImage(result);
      addToHistory(result, finalPrompt);
    } catch (err) {
      setError(err instanceof Error ? t.errorAPI(err.message) : t.errorGeneric);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };
  
  const handleRestoreOperation = async (
    operation: (image: ImageData, prompt?: string) => Promise<string>,
    loadingMsg: string,
    historyPrompt: string,
    errorMsgKey: string, // Not used, but kept for signature
    promptArg?: string
  ) => {
    if(isDrawingMode) {
      setIsDrawingMode(false);
      setDrawingAction(null);
    }
    const sourceImage = outputImage ? dataUrlToImageData(outputImage) : image1;

    if (!sourceImage) {
      setError(t.errorRestore);
      return;
    }
    
    setError(null);
    setIsLoading(true);
    setLoadingMessage(loadingMsg);

    try {
      const result = promptArg ? await operation(sourceImage, promptArg) : await operation(sourceImage);
      setOutputImage(result);
      addToHistory(result, historyPrompt);
    } catch (err) {
      setError(err instanceof Error ? `${t.errorAPI(err.message)}` : t.errorGeneric);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const handleSharpen = () => handleRestoreOperation(sharpenImage, t.loadingSharpen, t.historySharpen, 'sharpenFail');
  const handleColorize = () => handleRestoreOperation(colorizeImage, t.loadingColorize, t.historyColorize, 'colorizeFail');
  const handleRemoveGrain = () => handleRestoreOperation(removeGrain, t.loadingRemoveGrain, t.historyRemoveGrain, 'removeGrainFail');
  const handleRepairScratches = () => handleRestoreOperation(repairScratches, t.loadingRepairScratches, t.historyRepairScratches, 'repairScratchesFail');
  const handleEnhanceQuality = () => handleRestoreOperation(enhanceQuality, t.loadingEnhanceQuality, t.historyEnhanceQuality, 'enhanceQualityFail');
  const handleEnhanceLighting = () => handleRestoreOperation(enhanceLighting, t.loadingEnhanceLighting, t.historyEnhanceLighting, 'enhanceLightingFail');
  const handleExpandImage = () => handleRestoreOperation(expandImage, t.loadingExpand, t.historyExpand, 'expandFail');
  const handleBlurBackground = () => handleRestoreOperation(blurBackground, t.loadingBlur, t.historyBlur, 'blurFail');
  const handleRemoveWatermark = () => handleRestoreOperation(removeWatermark, t.loadingRemoveWatermark, t.historyRemoveWatermark, 'removeWatermarkFail');

  const handleDrawingExecute = async () => {
    const sourceImage = outputImage ? dataUrlToImageData(outputImage) : image1;
    if (!sourceImage || !maskImage) {
      setError(t.errorDrawing);
      return;
    }
    
    setIsDrawingMode(false);
    setError(null);
    setIsLoading(true);
    
    try {
      let result: string;
      if (drawingAction === 'remove') {
        setLoadingMessage(t.loadingRemoveObject);
        result = await removeObject(sourceImage, maskImage);
        addToHistory(result, t.historyRemoveObject);
      } else if (drawingAction === 'detail') {
        if (!detailPrompt.trim()) {
            setError(t.errorDetailPrompt);
            setIsLoading(false);
            setIsDrawingMode(true); // Re-open drawing mode
            return;
        }
        setLoadingMessage(t.loadingDetailedAdjust);
        result = await detailedAdjust(detailPrompt, sourceImage, maskImage);
        addToHistory(result, t.historyDetailedAdjust(detailPrompt));
      } else {
        throw new Error("Unknown drawing action");
      }
      setOutputImage(result);
    } catch (err) {
      setError(err instanceof Error ? t.errorAPI(err.message) : t.errorGeneric);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
      setMaskImage(null);
      setDrawingAction(null);
    }
  };

  const handleFlip = (direction: 'horizontal' | 'vertical') => {
    const imageToFlip = outputImage || (image1 ? `data:${image1.mimeType};base64,${image1.base64}` : null);
    if (!imageToFlip) return;
  
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
  
      if (direction === 'horizontal') {
        ctx.translate(img.width, 0);
        ctx.scale(-1, 1);
      } else {
        ctx.translate(0, img.height);
        ctx.scale(1, -1);
      }
      
      ctx.drawImage(img, 0, 0);
      const flippedDataUrl = canvas.toDataURL(image1?.mimeType || 'image/png');
      setOutputImage(flippedDataUrl);
      addToHistory(flippedDataUrl, direction === 'horizontal' ? t.historyFlipHorizontal : t.historyFlipVertical);
    };
    img.src = imageToFlip;
  };

  const handleGrayscale = () => {
    const imageToConvert = outputImage || (image1 ? `data:${image1.mimeType};base64,${image1.base64}` : null);
    if (!imageToConvert) return;

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
        data[i] = avg;     // red
        data[i + 1] = avg; // green
        data[i + 2] = avg; // blue
      }
      ctx.putImageData(imageData, 0, 0);
      const grayscaleDataUrl = canvas.toDataURL(image1?.mimeType || 'image/png');
      setOutputImage(grayscaleDataUrl);
      addToHistory(grayscaleDataUrl, t.historyGrayscale);
    };
    img.src = imageToConvert;
  };

  const handleResetEdits = () => {
    setOutputImage(null);
    setError(null);
    setIsDrawingMode(false);
    setDrawingAction(null);
  };

  const handleHistoryClick = (item: HistoryItem) => {
    clearOutputs();
    setIsDrawingMode(false);
    setDrawingAction(null);
    setOutputImage(item.url);
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('generationHistory');
    } catch (error) {
      console.error("Could not clear history from localStorage", error);
    }
  };

  const handleDownload = () => {
    if (!outputImage) {
      return;
    }
    const link = document.createElement('a');
    link.href = outputImage;
    const filename = `image-${Date.now()}.png`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const canMerge = image1 !== null && image2 !== null && prompt.trim() !== '';
  const canGenerateImage = prompt.trim() !== '';
  const canInteract = image1 !== null && prompt.trim() !== '';
  const canRestore = image1 !== null;
  const sourceImageUrlForRestore = outputImage || (image1 ? `data:${image1.mimeType};base64,${image1.base64}` : null);

  const modeButtonClasses = (isActive: boolean) => 
    `w-full flex items-center justify-center gap-2 text-center px-4 py-3 text-lg font-semibold transition-colors duration-300 focus:outline-none rounded-t-lg ${isActive ? 'bg-gray-800 text-cyan-400' : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/70 hover:text-white'}`;

  const StageButton: React.FC<{ stage: number; label: string }> = ({ stage, label }) => {
    const isActive = currentStage === stage;
    const isDone = currentStage > stage;
    return (
      <div className="flex items-center">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg ${isActive ? 'bg-cyan-500 text-white' : isDone ? 'bg-green-600 text-white' : 'bg-gray-600 text-gray-300'}`}>
          {isDone ? '✓' : stage}
        </div>
        <span className={`ml-3 font-semibold ${isActive ? 'text-cyan-400' : isDone ? 'text-gray-300' : 'text-gray-500'}`}>{label}</span>
      </div>
    );
  };
  
  const RestoreActionButton: React.FC<{ onClick: () => void; disabled: boolean; icon: React.ReactNode; label: string; color: string;}> = ({ onClick, disabled, icon, label, color }) => (
      <button onClick={onClick} disabled={disabled} className={`flex items-center justify-center gap-2 px-4 py-3 text-white font-semibold rounded-lg shadow-md ${color} disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:transform-none`}>
          {icon} {label}
      </button>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="bg-gray-800 rounded-2xl shadow-lg flex flex-col">
            <div className="flex border-b-2 border-gray-700/50">
              <button onClick={() => setMode('synthesize')} className={modeButtonClasses(mode === 'synthesize')}><PhotoIcon /> {t.modeSynthesize}</button>
              <button onClick={() => setMode('text-to-image')} className={modeButtonClasses(mode === 'text-to-image')}><SparklesIcon /> {t.modeTextToImage}</button>
              <button onClick={() => setMode('jesus-interaction')} className={modeButtonClasses(mode === 'jesus-interaction')}><HeartIcon /> {t.modeJesusInteraction}</button>
              <button onClick={() => setMode('restore')} className={modeButtonClasses(mode === 'restore')}><WandIcon /> {t.modeRestore}</button>
            </div>
            
            <div className="p-6 flex flex-col gap-6">
              {mode === 'synthesize' && (
                <>
                  <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-3">{t.uploadMedia}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ImageUploader key="synth-1" onImageUpload={(data) => setImage1(data)} title={t.imageUploaderTitle1} />
                    <ImageUploader key="synth-2" onImageUpload={(data) => setImage2(data)} title={t.imageUploaderTitle2} />
                  </div>
                  <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-3 mt-4">{t.uploadPrompt}</h2>
                  <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={t.promptPlaceholderSynth} className="w-full h-32 p-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-300"/>
                </>
              )}
              
              {mode === 'text-to-image' && (
                 <>
                  <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-3">1. {t.uploadPrompt}</h2>
                  <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={t.promptPlaceholderText} className="w-full h-32 p-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-300"/>
                </>
              )}

              {mode === 'jesus-interaction' && (
                <>
                  <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-3">{t.uploadMedia}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ImageUploader key="jesus-1" onImageUpload={(data) => setImage1(data)} title={t.imageUploaderTitleJesus1} />
                    <ImageUploader key="jesus-2" onImageUpload={(data) => setImage2(data)} title={t.imageUploaderTitleJesus2} />
                  </div>
                  <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-3 mt-4">2. {t.chooseAction}</h2>
                  <div className="flex flex-col gap-2">
                    {jesusPrompts.map((p, index) => (
                      <button 
                        key={index} 
                        onClick={() => setPrompt(p)}
                        className={`w-full text-left p-3 rounded-lg transition-colors duration-200 ${prompt === p ? 'bg-cyan-600 text-white font-semibold' : 'bg-gray-700 hover:bg-gray-600'}`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </>
              )}
              
              {mode === 'restore' && (
                <>
                  <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-3">{t.uploadMedia}</h2>
                  <div className="w-full">
                      <ImageUploader key="restore-1" onImageUpload={resetForRestoreMode} title={t.imageUploaderTitleRestore} />
                  </div>
                </>
              )}

              {mode !== 'restore' && (
                <>
                  <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-3 mt-4">{t.chooseStyle}</h2>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full p-3 bg-gray-700 border-2 border-gray-600 rounded-lg appearance-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-300"
                    style={{ background: 'url(\'data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23CBD5E0%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-13%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2013l128%20127.9c3.6%203.6%207.8%205.4%2013%205.4s9.4-1.8%2013-5.4L287%2095.2c3.5-3.5%205.4-7.8%205.4-13%200-5-1.9-9.4-5.4-13z%22%2F%3E%3C%2Fsvg%3E\') no-repeat right 1rem center/12px 12px', paddingRight: '2.5rem' }}
                  >
                    {styleOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-gray-800 text-white">{opt}</option>
                    ))}
                  </select>
                </>
              )}
              
              <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-3 mt-4">
                {mode === 'restore' ? t.executeAction : t.chooseAction}
              </h2>

              {mode === 'restore' && (
                <div className="space-y-6">
                    <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg">
                        <StageButton stage={1} label={t.stage1} />
                        <div className="flex-1 h-0.5 bg-gray-600 mx-4"></div>
                        <StageButton stage={2} label={t.stage2} />
                        <div className="flex-1 h-0.5 bg-gray-600 mx-4"></div>
                        <StageButton stage={3} label={t.stage3} />
                    </div>

                    {currentStage === 1 && (
                      <div className="p-4 bg-gray-700/50 rounded-lg space-y-4 animate-fade-in">
                          <h3 className="text-lg font-semibold text-gray-300">{t.stage1Desc}</h3>
                          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                              <RestoreActionButton onClick={() => handleFlip('horizontal')} disabled={isLoading || !canRestore} icon={<FlipHorizontalIcon />} label={t.flipHorizontal} color="bg-gray-600 hover:bg-gray-500" />
                              <RestoreActionButton onClick={() => handleFlip('vertical')} disabled={isLoading || !canRestore} icon={<FlipVerticalIcon />} label={t.flipVertical} color="bg-gray-600 hover:bg-gray-500" />
                              <RestoreActionButton onClick={handleGrayscale} disabled={isLoading || !canRestore} icon={<GrayscaleIcon />} label={t.grayscale} color="bg-gray-600 hover:bg-gray-500" />
                          </div>
                      </div>
                    )}

                    {currentStage === 2 && (
                      <div className="p-4 bg-gray-700/50 rounded-lg space-y-4 animate-fade-in">
                          <h3 className="text-lg font-semibold text-gray-300">{t.stage2Desc}</h3>
                          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                              <button onClick={() => { setIsDrawingMode(true); setDrawingAction('remove'); }} disabled={isLoading || !canRestore} className={`flex items-center justify-center gap-2 px-4 py-3 text-white font-semibold rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 disabled:transform-none disabled:bg-gray-600 disabled:cursor-not-allowed ${isDrawingMode && drawingAction === 'remove' ? 'bg-red-600 hover:bg-red-700' : 'bg-orange-600 hover:bg-orange-700'}`}>
                                  <EraserIcon /> {isDrawingMode && drawingAction === 'remove' ? t.inDrawingMode : t.removeObject}
                              </button>
                              <RestoreActionButton onClick={handleExpandImage} disabled={isLoading || !canRestore} icon={<ExpandIcon />} label={t.expandImage} color="bg-indigo-600 hover:bg-indigo-700" />
                              <RestoreActionButton onClick={handleSharpen} disabled={isLoading || !canRestore} icon={<WandIcon />} label={t.sharpenImage} color="bg-sky-600 hover:bg-sky-700" />
                              <RestoreActionButton onClick={handleEnhanceQuality} disabled={isLoading || !canRestore} icon={<MagicBrushIcon />} label={t.enhanceQuality} color="bg-teal-600 hover:bg-teal-700" />
                              <RestoreActionButton onClick={handleRemoveGrain} disabled={isLoading || !canRestore} icon={<NoiseReductionIcon />} label={t.removeGrain} color="bg-fuchsia-600 hover:bg-fuchsia-700" />
                          </div>
                      </div>
                    )}
                    
                    {currentStage === 3 && (
                        <div className="p-4 bg-gray-700/50 rounded-lg space-y-4 animate-fade-in">
                            <h3 className="text-lg font-semibold text-gray-300">{t.stage3Desc}</h3>
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                <RestoreActionButton onClick={handleColorize} disabled={isLoading || !canRestore} icon={<PhotoIcon />} label={t.colorizeImage} color="bg-rose-600 hover:bg-rose-700" />
                                <RestoreActionButton onClick={handleBlurBackground} disabled={isLoading || !canRestore} icon={<BlurIcon />} label={t.blurBackground} color="bg-purple-600 hover:bg-purple-700" />
                                <RestoreActionButton onClick={handleRepairScratches} disabled={isLoading || !canRestore} icon={<BandageIcon />} label={t.repairScratches} color="bg-green-600 hover:bg-green-700" />
                                <RestoreActionButton onClick={handleEnhanceLighting} disabled={isLoading || !canRestore} icon={<SunIcon />} label={t.enhanceLighting} color="bg-yellow-600 hover:bg-yellow-700" />
                                <RestoreActionButton onClick={handleRemoveWatermark} disabled={isLoading || !canRestore} icon={<WatermarkRemoveIcon />} label={t.removeWatermark} color="bg-pink-600 hover:bg-pink-700" />
                            </div>
                            <div className="pt-4 mt-4 border-t border-gray-600 space-y-3">
                                <h4 className="font-semibold text-gray-300">{t.advancedDetail}</h4>
                                 <textarea value={detailPrompt} onChange={(e) => setDetailPrompt(e.target.value)} placeholder={t.detailPromptPlaceholder} className="w-full h-20 p-2 bg-gray-600 border border-gray-500 rounded-lg focus:ring-2 focus:ring-cyan-500"/>
                                <button onClick={() => { setIsDrawingMode(true); setDrawingAction('detail'); }} disabled={isLoading || !canRestore || !detailPrompt.trim()} className={`w-full flex items-center justify-center gap-2 px-4 py-3 text-white font-semibold rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 disabled:transform-none disabled:bg-gray-600 disabled:cursor-not-allowed ${isDrawingMode && drawingAction === 'detail' ? 'bg-red-600 hover:bg-red-700' : 'bg-cyan-600 hover:bg-cyan-700'}`}>
                                    <PencilScribbleIcon /> {isDrawingMode && drawingAction === 'detail' ? t.marking : t.markArea}
                                </button>
                            </div>
                        </div>
                    )}
                    
                    <div className="flex justify-between items-center mt-4">
                      <button onClick={() => setCurrentStage(s => Math.max(1, s - 1))} disabled={currentStage === 1 || isLoading} className="px-6 py-2 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-500 disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors">
                        {t.previousStage}
                      </button>
                      {outputImage && !isDrawingMode && (
                           <button onClick={handleResetEdits} disabled={isLoading} className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors">
                               <RevertIcon /> {t.revertButton}
                           </button>
                      )}
                      <button onClick={() => setCurrentStage(s => Math.min(3, s + 1))} disabled={currentStage === 3 || isLoading || !canRestore} className="px-6 py-2 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors">
                        {t.nextStage}
                      </button>
                    </div>
                </div>
              )}

              {mode === 'synthesize' && (
                <div className="flex flex-col gap-4">
                  <button onClick={handleMerge} disabled={isLoading || !canMerge} className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:transform-none">
                    <PhotoIcon /> {t.synthesizeButton}
                  </button>
                </div>
              )}
              {mode === 'text-to-image' && (
                <button onClick={handleGenerateImage} disabled={isLoading || !canGenerateImage} className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:transform-none">
                  <SparklesIcon /> {t.generateButton}
                </button>
              )}
              {mode === 'jesus-interaction' && (
                  <button onClick={handleJesusInteraction} disabled={isLoading || !canInteract} className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-amber-600 text-white font-semibold rounded-lg shadow-md hover:bg-amber-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:transform-none">
                      <HeartIcon /> {t.interactButton}
                  </button>
              )}
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center min-h-[300px] lg:min-h-0">
            <h2 className="text-2xl font-bold text-cyan-400 self-start mb-4">{t.generateResult}</h2>
            <div className="w-full h-full relative flex items-center justify-center border-2 border-dashed border-gray-600 rounded-lg p-4 bg-black/20 min-h-[400px]">
              {isLoading ? (
                <div className="text-center">
                  <Spinner />
                  <p className="mt-4 text-lg animate-pulse">{loadingMessage}</p>
                </div>
              ) : error ? (
                <div className="text-center text-red-400">
                  <ExclamationTriangleIcon />
                  <p className="mt-2 font-semibold">{t.errorBoundaryTitle}</p>
                  <p>{error}</p>
                </div>
              ) : sourceImageUrlForRestore ? (
                <>
                  <img src={sourceImageUrlForRestore} alt="Generated" className="max-w-full max-h-[70vh] object-contain rounded-lg" />
                   {isDrawingMode && mode === 'restore' && (
                    <div className="absolute inset-0">
                      <DrawingCanvas
                        imageUrl={sourceImageUrlForRestore}
                        brushSize={brushSize}
                        onDrawingComplete={(dataUrl) => setMaskImage(dataUrlToImageData(dataUrl))}
                      />
                      <div className="absolute top-2 left-2 right-2 bg-black/60 p-2 rounded-lg flex items-center justify-between gap-4 text-white backdrop-blur-sm">
                          <div className='flex items-center gap-2'>
                            <label htmlFor="brushSize" className="font-semibold text-sm">{t.brushLabel}</label>
                            <input
                              id="brushSize"
                              type="range"
                              min="5"
                              max="100"
                              value={brushSize}
                              onChange={(e) => setBrushSize(parseInt(e.target.value))}
                              className="w-24"
                            />
                          </div>
                          <div className="flex gap-2">
                            <button onClick={handleDrawingExecute} disabled={!maskImage || isLoading} className="flex items-center gap-2 px-3 py-1 bg-green-600 rounded hover:bg-green-700 disabled:bg-gray-500 disabled:cursor-not-allowed text-sm">
                                <SparklesIcon /> {t.executeButton}
                            </button>
                             <button onClick={() => { setIsDrawingMode(false); setDrawingAction(null); }} className="px-3 py-1 bg-gray-600 rounded hover:bg-gray-700 text-sm">
                                {t.cancelButton}
                            </button>
                          </div>
                      </div>
                    </div>
                  )}
                  {!isDrawingMode && outputImage && (
                    <button 
                        onClick={handleDownload}
                        className="absolute top-4 right-4 bg-cyan-600 text-white p-3 rounded-full shadow-lg hover:bg-cyan-700 transition-colors duration-300 transform hover:scale-110"
                        aria-label={t.downloadAriaLabel}
                      >
                        <DownloadIcon />
                    </button>
                  )}
                </>
              ) : (
                <p className="text-gray-500">{t.resultPlaceholder}</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="mt-8">
            <History items={history} onItemClick={handleHistoryClick} onClear={handleClearHistory} />
        </div>
      </main>
    </div>
  );
}
