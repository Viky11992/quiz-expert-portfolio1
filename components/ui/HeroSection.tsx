'use client';

import { ArrowDown } from 'lucide-react';
import { sound } from '@/lib/audio';

interface HeroSectionProps {
  activeStation: string;
  onOpenQuote: () => void;
  onOpenChat: (prompt?: string) => void;
  onExploreService: (serviceId: string) => void;
}

export function HeroSection({
  activeStation,
  onOpenQuote,
  onOpenChat,
  onExploreService
}: HeroSectionProps) {
  const isOverview = activeStation === 'overview';

  return (
    <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-end p-4 sm:p-6 pb-safe">

      {/* Bottom Right: Quick Scroll Down Pill — only shows in overview */}
      <div
        className={`self-end transition-all duration-500 ${
          isOverview ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          onClick={() => {
            sound.playClick();
            const el = document.getElementById('agency-overview');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-[11px] sm:text-xs font-mono text-zinc-300 hover:text-white backdrop-blur-xl shadow-xl transition-all"
        >
          <span>Explore Pricing & Case Studies</span>
          <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 animate-bounce shrink-0" />
        </button>
      </div>
    </div>
  );
}
