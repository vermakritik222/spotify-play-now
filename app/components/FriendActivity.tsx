'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Settings } from 'lucide-react';
import { useImageColor } from '@/hooks/useImageColor';

interface SettingsSidebarProps {
  albumImageUrl: string;
  transitionEnabled: boolean;
  onToggleTransition: (val: boolean) => void;
  showDescription: boolean;
  onToggleDescription: (val: boolean) => void;
  showPlayer: boolean;
  onTogglePlayer: (val: boolean) => void;
}

export default function FriendActivity({ albumImageUrl, transitionEnabled, onToggleTransition, showDescription, onToggleDescription, showPlayer, onTogglePlayer }: SettingsSidebarProps) {
  const [isOpen, setIsOpen] = useState(true);
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (isOpen && sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isOpen]);
  const { r, g, b } = useImageColor(albumImageUrl);

  const dr = Math.round(r * 0.35);
  const dg = Math.round(g * 0.35);
  const db = Math.round(b * 0.35);

  return (
    <div
      ref={sidebarRef}
      className="absolute right-0 top-0 h-full z-20 flex flex-col transition-[width] duration-300 ease-in-out overflow-hidden"
      style={{
        width: isOpen ? '260px' : '28px',
        background: isOpen
          ? `linear-gradient(to right,
              transparent 0%,
              rgba(${dr},${dg},${db},0.12) 18%,
              rgba(${dr},${dg},${db},0.25) 45%,
              rgba(${dr},${dg},${db},0.30) 100%
            )`
          : `rgba(${dr},${dg},${db},0.18)`,
        backdropFilter: 'blur(40px) saturate(160%)',
        WebkitBackdropFilter: 'blur(40px) saturate(160%)',
        boxShadow: 'none',
      }}
    >
      {/* Toggle chevron */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-7 h-12 flex items-center justify-center text-white/50 hover:text-white/90 transition-colors"
        aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
      >
        {isOpen ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      {/* Content — whitespace-nowrap prevents text reflow during width animation */}
      <div
        className="flex flex-col h-full px-6 py-6 overflow-hidden whitespace-nowrap transition-opacity duration-100"
        style={{ opacity: isOpen ? 1 : 0, pointerEvents: isOpen ? 'auto' : 'none' }}
      >
        {/* Header */}
        <div className="flex items-center gap-2 mb-8">
          <Settings className="w-3.5 h-3.5 text-white/50" />
          <h3 className="text-[12px] font-bold text-white/70 tracking-widest uppercase">Settings</h3>
        </div>

        {/* Settings list */}
        <div className="flex flex-col gap-6">
          {/* Player transition toggle */}
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold text-white/80 tracking-wide">Player reveal</span>
            <span className="text-[10px] text-white/40">
              Show controls only on mouse movement
            </span>
            <div className="mt-1">
              <button
                onClick={() => onToggleTransition(!transitionEnabled)}
                className="relative w-10 h-5 rounded-full transition-colors duration-300 focus:outline-none"
                style={{
                  background: transitionEnabled
                    ? '#1DB954'
                    : 'rgba(255,255,255,0.15)',
                }}
                aria-label="Toggle player reveal transition"
              >
                <span
                  className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300"
                  style={{ transform: transitionEnabled ? 'translateX(20px)' : 'translateX(0)' }}
                />
              </button>
            </div>
          </div>
          {/* Player controls toggle */}
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold text-white/80 tracking-wide">Play controls</span>
            <span className="text-[10px] text-white/40">
              Show player controls on screen
            </span>
            <div className="mt-1">
              <button
                onClick={() => onTogglePlayer(!showPlayer)}
                className="relative w-10 h-5 rounded-full transition-colors duration-300 focus:outline-none"
                style={{ background: showPlayer ? '#1DB954' : 'rgba(255,255,255,0.15)' }}
                aria-label="Toggle play controls"
              >
                <span
                  className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300"
                  style={{ transform: showPlayer ? 'translateX(20px)' : 'translateX(0)' }}
                />
              </button>
            </div>
          </div>

          {/* Description toggle */}
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold text-white/80 tracking-wide">Song description</span>
            <span className="text-[10px] text-white/40">
              Show description below album title
            </span>
            <div className="mt-1">
              <button
                onClick={() => onToggleDescription(!showDescription)}
                className="relative w-10 h-5 rounded-full transition-colors duration-300 focus:outline-none"
                style={{
                  background: showDescription ? '#1DB954' : 'rgba(255,255,255,0.15)',
                }}
                aria-label="Toggle song description"
              >
                <span
                  className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300"
                  style={{ transform: showDescription ? 'translateX(20px)' : 'translateX(0)' }}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
