'use client';

import { sound } from '@/lib/audio';
import { ArrowUp, Terminal, Shield, Sparkles } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-zinc-900 bg-black py-10 sm:py-12 px-4 sm:px-6 z-10 text-xs font-mono text-zinc-500 pb-safe">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 text-center md:text-left">
        
        {/* Brand identity */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-white text-base tracking-wider">
              QUIZ EXPERT
            </span>
            <span className="px-1.5 py-0.5 rounded text-[9px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              AGENCY BRAND
            </span>
          </div>
          <p className="text-zinc-500 text-[11px]">
            AI Systems • Web Engineering • High-Precision Academic Synthesis
          </p>
        </div>

        {/* System online badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] text-zinc-300">SYSTEM STATUS: ALL CLUSTERS OPERATIONAL</span>
        </div>

        {/* Scroll to Top */}
        <div className="flex items-center gap-4">
          <p className="text-zinc-500 text-[11px]">
            © 2026 Quiz Expert. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            title="Scroll to Top"
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
