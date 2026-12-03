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
      {/* ── Active station indicator pill (top-left on mobile above bottom sheet, bottom-center on md+) ── */}
      {!isOverview && (
        <div className="absolute top-4 left-4 md:top-auto md:bottom-6 md:left-1/2 md:-translate-x-1/2 z-40 pointer-events-auto animate-fadeIn">
          <button
            onClick={() => {
              sound.playClick();
              onSelectStation('overview');
            }}
            className="flex items-center gap-2 px-3.5 py-2 md:px-4 rounded-2xl bg-zinc-950/90 border border-zinc-700 hover:border-cyan-500/50 text-[11px] sm:text-xs font-mono text-zinc-300 hover:text-white backdrop-blur-xl shadow-xl transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span>← Back to Full Office</span>
          </button>
        </div>
      )}
    </>
  );
}
