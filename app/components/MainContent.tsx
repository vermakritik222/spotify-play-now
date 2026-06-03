'use client';

import { useState, useEffect } from 'react';
import DynamicBackground from './DynamicBackground';
import AlbumHero from './AlbumHero';
import PlayerReveal from './PlayerReveal';
import FriendActivity from './FriendActivity';
import type { Album, Track } from '@/lib/types';

interface MainContentProps {
  album: Album;
  track: Track;
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function MainContent({ album, track }: MainContentProps) {
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  const [showPlayer, setShowPlayer] = useState(true);

  useEffect(() => {
    setTransitionEnabled(load('settings.transitionEnabled', true));
    setShowDescription(load('settings.showDescription', true));
    setShowPlayer(load('settings.showPlayer', true));
  }, []);

  useEffect(() => {
    localStorage.setItem('settings.transitionEnabled', JSON.stringify(transitionEnabled));
  }, [transitionEnabled]);

  useEffect(() => {
    localStorage.setItem('settings.showDescription', JSON.stringify(showDescription));
  }, [showDescription]);

  useEffect(() => {
    localStorage.setItem('settings.showPlayer', JSON.stringify(showPlayer));
  }, [showPlayer]);

  return (
    <div className="relative flex-1 overflow-hidden">
      <DynamicBackground albumImageUrl={album.imageUrl}>
        <div className="relative h-full">
          {/* Album info — left-aligned at 10% */}
          <div className="absolute" style={{ top: '32%', left: '10%' }}>
            <AlbumHero album={album} showDescription={showDescription} />
          </div>

          {/* Player — horizontally centered, pinned toward bottom */}
          <div
            className="absolute left-0 right-0 flex justify-center"
            style={{
              bottom: '12%',
              transition: 'opacity 0.35s ease, transform 0.35s ease',
              opacity: showPlayer ? 1 : 0,
              pointerEvents: showPlayer ? 'auto' : 'none',
              transform: showPlayer ? 'translateY(0)' : 'translateY(10px)',
            }}
          >
            <PlayerReveal track={track} transitionEnabled={transitionEnabled} />
          </div>
        </div>
      </DynamicBackground>

      <FriendActivity
        albumImageUrl={album.imageUrl}
        transitionEnabled={transitionEnabled}
        onToggleTransition={setTransitionEnabled}
        showDescription={showDescription}
        onToggleDescription={setShowDescription}
        showPlayer={showPlayer}
        onTogglePlayer={setShowPlayer}
      />
    </div>
  );
}
