import { Search, Settings, MoreHorizontal, ChevronDown } from 'lucide-react';
import type { User } from '@/lib/types';

interface NavbarProps {
  user: User;
}

export default function Navbar({ user }: NavbarProps) {
  return (
    <header className="h-14 bg-black/90 flex items-center px-6 gap-5 shrink-0 z-50">
      <SpotifyLogo />

      <nav className="flex items-center gap-0.5">
        <button className="px-3 py-1.5 text-[11px] font-bold tracking-widest text-zinc-400 hover:text-white transition-colors uppercase">
          Your Library
        </button>
        <button className="px-3 py-1.5 text-[11px] font-bold tracking-widest text-white flex items-center gap-1 uppercase">
          Playlists <ChevronDown className="w-3 h-3" />
        </button>
      </nav>

      <div className="flex-1" />

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500 pointer-events-none" />
        <input
          type="text"
          placeholder="Search"
          className="bg-zinc-800/80 text-sm text-white placeholder:text-zinc-500 rounded-full pl-9 pr-4 py-1.5 w-44 outline-none border border-transparent focus:border-zinc-600 transition-all focus:w-52"
        />
      </div>

      <div className="flex items-center gap-3">
        <button className="text-zinc-400 hover:text-white transition-colors p-1 rounded-full hover:bg-zinc-800">
          <Settings className="w-4 h-4" />
        </button>
        <button className="text-zinc-400 hover:text-white transition-colors p-1 rounded-full hover:bg-zinc-800">
          <MoreHorizontal className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 ml-1 cursor-pointer group">
          <div className="w-7 h-7 rounded-full bg-[#1DB954] flex items-center justify-center shrink-0">
            <span className="text-[11px] font-black text-black select-none">{user.avatarInitial}</span>
          </div>
          <span className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors max-w-[110px] truncate">
            {user.name}
          </span>
        </div>
      </div>
    </header>
  );
}

function SpotifyLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-7 h-7 shrink-0 fill-[#1DB954]"
      aria-label="Spotify"
      role="img"
    >
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}
