'use client';

import { useState, useEffect } from 'react';

export interface RGB {
  r: number;
  g: number;
  b: number;
}

// Fallback: deep green extracted from the Champagne Talk album art
const FALLBACK: RGB = { r: 22, g: 90, b: 48 };

export function useImageColor(src: string): RGB {
  const [color, setColor] = useState<RGB>(FALLBACK);

  useEffect(() => {
    if (!src) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const size = 64;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);

        let r = 0, g = 0, b = 0, count = 0;
        for (let i = 0; i < data.length; i += 16) {
          const pr = data[i], pg = data[i + 1], pb = data[i + 2];
          const brightness = (pr + pg + pb) / 3;
          // Skip very dark (shadow) and very bright (white) pixels
          if (brightness > 25 && brightness < 230) {
            r += pr; g += pg; b += pb; count++;
          }
        }

        if (count > 0) {
          setColor({
            r: Math.round(r / count),
            g: Math.round(g / count),
            b: Math.round(b / count),
          });
        }
      } catch {
        // CORS or canvas error — keep fallback color
      }
    };
  }, [src]);

  return color;
}
