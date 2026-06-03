import { Star } from 'lucide-react';
import type { Album } from '@/lib/types';

interface AlbumHeroProps {
  album: Album;
  showDescription: boolean;
}

export default function AlbumHero({ album, showDescription }: AlbumHeroProps) {
  return (
    <div className="max-w-[300px]">
      <h2 className="font-display text-[32px] font-bold text-white leading-tight mb-3 drop-shadow-lg tracking-tight">
        {album.title}
      </h2>

      <div className="flex items-center gap-0.5 mb-4">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < album.rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-white/15 text-white/15'
            }`}
          />
        ))}
      </div>

      <div
        style={{
          transition: 'opacity 0.35s ease, max-height 0.35s ease',
          maxHeight: showDescription ? '100px' : '0px',
          opacity: showDescription ? 1 : 0,
          overflow: 'hidden',
        }}
      >
        <p className="font-sans text-white/65 text-[12.5px] leading-[1.65] mb-0 line-clamp-3 font-light tracking-wide">
          {album.description}
        </p>
      </div>
    </div>
  );
}
