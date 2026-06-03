'use client';

import Image from 'next/image';
import { useImageColor } from '@/hooks/useImageColor';

interface DynamicBackgroundProps {
  albumImageUrl: string;
  children: React.ReactNode;
}

export default function DynamicBackground({ albumImageUrl, children }: DynamicBackgroundProps) {
  const { r, g, b } = useImageColor(albumImageUrl);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Album image fills the entire background */}
      <Image
        src={albumImageUrl}
        fill
        alt="Album background"
        className="object-cover object-center"
        priority
      />

      {/* Left-side shadow — uses a very dark tint of the album's dominant color instead of black.
          Keeps text readable while blending organically with the image. */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(to right,
            rgba(${Math.round(r * 0.12)}, ${Math.round(g * 0.12)}, ${Math.round(b * 0.12)}, 0.92) 0%,
            rgba(${Math.round(r * 0.15)}, ${Math.round(g * 0.15)}, ${Math.round(b * 0.15)}, 0.72) 30%,
            rgba(${Math.round(r * 0.1)},  ${Math.round(g * 0.1)},  ${Math.round(b * 0.1)},  0.25) 60%,
            transparent 100%
          )`,
        }}
      />

      {/* Dynamic color glow that radiates from the bottom — color extracted from album art */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{
          height: '60%',
          background: `radial-gradient(ellipse 100% 80% at 30% 100%, rgba(${r},${g},${b},0.6) 0%, transparent 60%)`,
        }}
      />

      {/* Subtle ambient glow on the left side (where player controls are) */}
      <div
        className="absolute inset-y-0 left-0 pointer-events-none"
        style={{
          width: '50%',
          background: `radial-gradient(ellipse 80% 50% at 0% 80%, rgba(${r},${g},${b},0.2) 0%, transparent 70%)`,
        }}
      />

      {/* Content sits above all overlay layers */}
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
