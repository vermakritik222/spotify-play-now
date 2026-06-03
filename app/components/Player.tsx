'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Shuffle, SkipBack, Play, Pause,
  SkipForward, Repeat, Volume2, VolumeX,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Track } from '@/lib/types';

interface PlayerProps {
  track: Track;
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = Math.floor(totalSeconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function SeekBar({
  value,
  max,
  onChange,
  className,
}: {
  value: number;
  max: number;
  onChange: (v: number) => void;
  className?: string;
}) {
  const pct = max > 0 ? (value / max) * 100 : 0;

  return (
    <input
      type="range"
      min={0}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className={cn('seek-bar', className)}
      style={{
        background: `linear-gradient(to right, #1DB954 ${pct}%, rgba(255,255,255,0.2) ${pct}%)`,
      }}
    />
  );
}

export default function Player({ track }: PlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(25);
  const [volume, setVolume] = useState(75);
  const [muted, setMuted] = useState(false);
  const [shuffled, setShuffled] = useState(false);
  const [repeat, setRepeat] = useState(0);

  const currentSec = Math.round((progress / 100) * track.durationSec);

  return (
    <div className="shrink-0 flex flex-col items-center gap-2.5 py-3">
      {/* Row 1: Track info */}
      <div className="flex items-center gap-3 w-[940px]">
        <div className="relative w-11 h-11 rounded shrink-0 overflow-hidden">
          <Image src={track.coverUrl} fill alt={track.title} className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-white truncate leading-tight">{track.title}</p>
          <p className="text-[11px] text-zinc-400 truncate leading-tight mt-0.5">{track.artist}</p>
        </div>
      </div>

      {/* Row 2: Progress bar — wide */}
      <div className="flex items-center gap-2 w-[940px]">
        <span className="text-[10px] text-zinc-400 w-7 text-right shrink-0 tabular-nums">
          {formatTime(currentSec)}
        </span>
        <SeekBar value={progress} max={100} onChange={setProgress} className="flex-1" />
        <span className="text-[10px] text-zinc-400 w-7 shrink-0 tabular-nums">
          {formatTime(track.durationSec)}
        </span>
      </div>

      {/* Row 3: Playback controls + volume */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setShuffled(!shuffled)}
          className={cn(
            'transition-colors',
            shuffled ? 'text-[#1DB954]' : 'text-zinc-400 hover:text-[#1DB954]',
          )}
          aria-label="Shuffle"
        >
          <Shuffle className="w-4 h-4" />
        </button>
        <button className="text-zinc-400 hover:text-[#1DB954] transition-colors" aria-label="Previous">
          <SkipBack className="w-4 h-4 fill-current" />
        </button>
        <button
          onClick={() => setPlaying(!playing)}
          className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-[#1DB954] transition-colors"
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? (
            <Pause className="w-4 h-4 fill-black text-black" />
          ) : (
            <Play className="w-4 h-4 fill-black text-black ml-0.5" />
          )}
        </button>
        <button className="text-zinc-400 hover:text-[#1DB954] transition-colors" aria-label="Next">
          <SkipForward className="w-4 h-4 fill-current" />
        </button>
        <button
          onClick={() => setRepeat((r) => (r + 1) % 3)}
          className={cn(
            'transition-colors',
            repeat > 0 ? 'text-[#1DB954]' : 'text-zinc-400 hover:text-[#1DB954]',
          )}
          aria-label="Repeat"
        >
          <Repeat className="w-4 h-4" />
        </button>

        <div className="w-px h-4 bg-white/15 mx-1" />

        {/* Volume */}
        <button
          onClick={() => setMuted(!muted)}
          className="text-zinc-400 hover:text-[#1DB954] transition-colors"
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted || volume === 0 ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
        </button>
        <SeekBar
          value={muted ? 0 : volume}
          max={100}
          onChange={(v) => { setVolume(v); setMuted(false); }}
          className="w-20"
        />
      </div>
    </div>
  );
}
