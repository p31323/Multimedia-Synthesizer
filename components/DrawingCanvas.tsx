import React, { useRef, useEffect, useState } from 'react';

interface DrawingCanvasProps {
  imageUrl: string;
  brushSize: number;
  onDrawingComplete: (dataUrl: string) => void;
}

export const DrawingCanvas: React.FC<DrawingCanvasProps> = ({ imageUrl, brushSize, onDrawingComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = imageUrl;
    image.onload = () => {
      const parent = canvas.parentElement;
      if (parent) {
        const parentRect = parent.getBoundingClientRect();
        
        const aspectRatio = image.naturalWidth / image.naturalHeight;
        let newWidth = parentRect.width;
        let newHeight = newWidth / aspectRatio;
        
        if (newHeight > parentRect.height) {
            newHeight = parentRect.height;
            newWidth = newHeight * aspectRatio;
        }

        canvas.width = newWidth;
        canvas.height = newHeight;
        setImageSize({ width: newWidth, height: newHeight });
        
        const context = canvas.getContext('2d');
        if (context) {
          context.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
    };
  }, [imageUrl]);

  const getCoordinates = (event: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    if ('touches' in event) {
      return {
        x: event.touches[0].clientX - rect.left,
        y: event.touches[0].clientY - rect.top,
      };
    }
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const startDrawing = (event: React.MouseEvent | React.TouchEvent) => {
    const coords = getCoordinates(event);
    if (!coords) return;

    const context = canvasRef.current?.getContext('2d');
    if (context) {
      context.beginPath();
      context.moveTo(coords.x, coords.y);
      setIsDrawing(true);
    }
  };

  const draw = (event: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const coords = getCoordinates(event);
    if (!coords) return;
    
    event.preventDefault();

    const context = canvasRef.current?.getContext('2d');
    if (context) {
      context.lineTo(coords.x, coords.y);
      context.strokeStyle = 'rgba(255, 0, 0, 0.5)';
      context.lineWidth = brushSize;
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.stroke();
    }
  };

  const stopDrawing = () => {
    const context = canvasRef.current?.getContext('2d');
    if (context) {
      context.closePath();
    }
    setIsDrawing(false);
    exportMask();
  };

  const exportMask = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
  
    // Create a new canvas to draw the final black and white mask
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = canvas.width;
    maskCanvas.height = canvas.height;
    const maskCtx = maskCanvas.getContext('2d');
  
    if (maskCtx) {
      // Fill with black
      maskCtx.fillStyle = 'black';
      maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
  
      // Set composite operation to draw the strokes in white
      maskCtx.globalCompositeOperation = 'destination-out';
      
      const tempCanvas = canvasRef.current;
      if (tempCanvas) {
        // Redraw strokes on a temporary canvas with white color
        const tempCtx = document.createElement('canvas').getContext('2d');
        if (tempCtx) {
            tempCtx.canvas.width = tempCanvas.width;
            tempCtx.canvas.height = tempCanvas.height;
            const originalContext = tempCanvas.getContext('2d');
            if (originalContext) {
                 // Create a white version of the drawing
                const imageData = originalContext.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
                const data = imageData.data;
                for (let i = 0; i < data.length; i += 4) {
                    // if there is any drawing (alpha > 0)
                    if (data[i + 3] > 0) {
                        data[i] = 255;     // R
                        data[i + 1] = 255; // G
                        data[i + 2] = 255; // B
                        data[i + 3] = 255; // A
                    }
                }
                tempCtx.putImageData(imageData, 0, 0);
            }
        }
        maskCtx.drawImage(tempCtx.canvas, 0, 0);
      }

      // We want the mask to be white on black background for the AI.
      // Current strokes are transparent on the maskCanvas due to destination-out.
      // We need to invert it.
      // 1. Draw the current maskCanvas onto itself with white color.
      maskCtx.globalCompositeOperation = 'source-over';
      maskCtx.fillStyle = 'white';
      maskCtx.drawImage(canvas, 0, 0);

      // 2. Then punch out the drawing with black.
      maskCtx.globalCompositeOperation = 'destination-in';
      maskCtx.drawImage(canvas, 0, 0);

      // 3. Finally, draw this on a black background
      const finalCanvas = document.createElement('canvas');
      finalCanvas.width = canvas.width;
      finalCanvas.height = canvas.height;
      const finalCtx = finalCanvas.getContext('2d');
      if (finalCtx) {
        finalCtx.fillStyle = 'black';
        finalCtx.fillRect(0, 0, finalCanvas.width, finalCanvas.height);
        finalCtx.drawImage(maskCanvas, 0, 0);
        onDrawingComplete(finalCanvas.toDataURL('image/png'));
      }
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
      onTouchStart={startDrawing}
      onTouchMove={draw}
      onTouchEnd={stopDrawing}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-crosshair"
      style={{ width: imageSize.width, height: imageSize.height }}
    />
  );
};
