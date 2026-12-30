'use client';

import { useState } from 'react';
import { ChladniVisualizer } from '@/components/ChladniVisualizer';
import { DrumPads } from '@/components/DrumPads';
import { XylophoneKeys } from '@/components/XylophoneKeys';
import { SoundDetective } from '@/components/SoundDetective';

const TABS = [
  { id: 'instruments', label: 'Instruments', icon: '🎹' },
  { id: 'listen',      label: 'Listen',     icon: '👂' },
  { id: 'soundart',    label: 'Sound Art',  icon: '✦' },
] as const;

type TabId = (typeof TABS)[number]['id'];

function InstrumentsPanel() {
  const [instrument, setInstrument] = useState<'drums' | 'xylophone'>('drums');
  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-md md:max-w-2xl lg:max-w-4xl px-4 md:px-6">
      <div className="flex gap-2 p-1 rounded-[12px] bg-[#f0e6d6]">
        {[
          { id: 'drums' as const, label: 'Drums', icon: '🥁' },
          { id: 'xylophone' as const, label: 'Xylophone', icon: '🎵' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setInstrument(t.id)}
            className={`px-4 py-1.5 border-none rounded-[8px] font-bold text-[13px] cursor-pointer transition-all duration-100 active:scale-95 ${
              instrument === t.id
                ? 'bg-white text-[#1a1a2e] shadow-md'
                : 'bg-transparent text-[#8a7e70]'
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>
      {instrument === 'drums' ? <DrumPads /> : <XylophoneKeys />}
    </div>
  );
}

export default function MusicHubPage() {
  const [tab, setTab] = useState<TabId>('instruments');

  return (
    <div className="min-h-dvh flex flex-col items-center bg-[#FFF8F0] pb-24">
      {/* Tab bar — scrollable on mobile, iOS segmented control style */}
      <div className="flex gap-1.5 mt-5 mb-5 p-1 rounded-[14px] bg-[#f0e6d6] overflow-x-auto scrollbar-none w-[calc(100%-2rem)] max-w-2xl">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`shrink-0 px-3 py-2 md:px-5 md:py-2.5 border-none rounded-[10px] font-bold text-[13px] md:text-sm cursor-pointer transition-all duration-100 whitespace-nowrap active:scale-95 min-h-[44px] ${
              tab === t.id
                ? 'bg-white text-[#1a1a2e] shadow-md'
                : 'bg-transparent text-[#8a7e70]'
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Tab content — full width, each tab handles its own responsive layout */}
      <div className="w-full flex flex-col items-center">
        {tab === 'instruments' && <InstrumentsPanel />}
        {tab === 'listen' && <SoundDetective />}
        {tab === 'soundart' && <ChladniVisualizer />}
      </div>
    </div>
  );
}
