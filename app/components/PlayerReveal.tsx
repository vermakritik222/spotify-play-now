'use client';

import { useState, useEffect, useRef } from 'react';
import Player from './Player';
import type { Track } from '@/lib/types';

export default function PlayerReveal({ track, transitionEnabled }: { track: Track; transitionEnabled: boolean }) {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!transitionEnabled) return;

    const show = () => {
      setVisible(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setVisible(false), 3000);
    };

    window.addEventListener('mousemove', show);
    return () => {
      window.removeEventListener('mousemove', show);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [transitionEnabled]);

  const shown = !transitionEnabled || visible;

  return (
    <div
      style={{
        transition: 'opacity 0.45s ease, transform 0.45s ease',
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : 'translateY(14px)',
      }}
    >
      <Player track={track} />
    </div>
  );
}
