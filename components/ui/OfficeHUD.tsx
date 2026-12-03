'use client';

import { sound } from '@/lib/audio';

interface OfficeHUDProps {
  activeStation: string;
  onSelectStation: (stationId: string) => void;
}

export function OfficeHUD({ activeStation, onSelectStation }: OfficeHUDProps) {
  const isOverview = activeStation === 'overview';

  return (
    <>
      {/* ── BOTTOM: Active station indicator pill ── */}
      {!isOverview && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 pointer-events-auto animate-fadeIn">
          <button
            onClick={() => {
              sound.playClick();
              onSelectStation('overview');
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-zinc-950/90 border border-zinc-700 hover:border-cyan-500/50 text-xs font-mono text-zinc-300 hover:text-white backdrop-blur-xl shadow-xl transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span>← Back to Full Office</span>
          </button>
        </div>
      )}
    </>
  );
}
