'use client';

import { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import type { NavTab } from '@/lib/types';

interface BottomTabsProps {
  tabs: NavTab[];
}

export default function BottomTabs({ tabs }: BottomTabsProps) {
  const [activeTab, setActiveTab] = useState('new-releases');

  return (
    <div className="h-11 bg-black/95 border-t border-zinc-800/60 flex items-center px-4 shrink-0">
      {/* View toggle icons */}
      <div className="flex items-center gap-0.5 mr-3 shrink-0">
        <button className="p-1.5 text-zinc-500 hover:text-white transition-colors rounded">
          <LayoutGrid className="w-3.5 h-3.5" />
        </button>
        <button className="p-1.5 text-zinc-500 hover:text-white transition-colors rounded">
          <List className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Tab navigation */}
      <nav className="flex items-center gap-0 overflow-x-auto scrollbar-none flex-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              relative px-3 h-11 text-[10px] font-black tracking-widest whitespace-nowrap
              transition-colors border-b-2 -mb-px
              ${activeTab === tab.id
                ? 'text-white border-[#1DB954]'
                : 'text-zinc-500 border-transparent hover:text-zinc-300'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
