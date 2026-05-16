'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface UseImageSequenceProps {
  basePath: string;
  frameCount: number;
  framePattern: (index: number) => string;
}

export const useImageSequence = ({ basePath, frameCount, framePattern }: UseImageSequenceProps) => {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const currentFrameRef = useRef(0);

  const preloadImages = useCallback(async () => {
    setIsLoaded(false);
    setLoadingProgress(0);
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    const loadPromises = Array.from({ length: frameCount }).map((_, i) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.src = `${basePath}${framePattern(i)}`;
        img.onload = () => {
          loadedCount++;
          setLoadingProgress(Math.floor((loadedCount / frameCount) * 100));
          resolve();
        };
        img.onerror = () => {
          console.error(`Failed to load image: ${img.src}`);
          loadedCount++;
          resolve(); // Still resolve to avoid hanging
        };
        loadedImages[i] = img;
      });
    });

    await Promise.all(loadPromises);
    setImages(loadedImages);
    setIsLoaded(true);
  }, [basePath, frameCount, framePattern]);

  const renderFrame = useCallback((index: number) => {
    if (!canvasRef.current || images.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = images[index];
    if (!img || img.width === 0) return;

    // Draw image to cover the canvas
    const canvasAspect = canvas.width / canvas.height;
    const imgAspect = img.width / img.height;
    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasAspect > imgAspect) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgAspect;
      offsetX = 0;
      offsetY = -(drawHeight - canvas.height) / 2;
    } else {
      drawWidth = canvas.height * imgAspect;
      drawHeight = canvas.height;
      offsetX = -(drawWidth - canvas.width) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    currentFrameRef.current = index;
  }, [images]);

  // Handle Resize
  const setCanvasSize = useCallback(() => {
    if (canvasRef.current) {
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      renderFrame(currentFrameRef.current);
    }
  }, [renderFrame]);

  useEffect(() => {
    window.addEventListener('resize', setCanvasSize);
    setCanvasSize();
    return () => window.removeEventListener('resize', setCanvasSize);
  }, [setCanvasSize]);


  useEffect(() => {
    preloadImages();
  }, [preloadImages]);

  return {
    canvasRef,
    loadingProgress,
    isLoaded,
    renderFrame,
    frameCount,
    setCanvasSize
  };
};
