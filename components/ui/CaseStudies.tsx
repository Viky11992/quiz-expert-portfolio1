'use client';

import { CASE_STUDIES } from '@/lib/data';
import { sound } from '@/lib/audio';
import { Trophy, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-16 sm:py-24 px-4 sm:px-6 z-10 bg-black/60">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Demonstrated Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Case Studies & Proven Deliverables
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2">
            Real outcomes engineered for global enterprises, startups, and top-tier university scholars.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.id}
              onMouseEnter={() => sound.playHover()}
              className="p-6 sm:p-8 rounded-3xl bg-zinc-950/90 border border-zinc-800/90 hover:border-cyan-500/40 transition-all duration-300 backdrop-blur-xl flex flex-col justify-between group shadow-xl"
            >
              <div>
                {/* Category & Client Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-cyan-400">
                    {study.categoryLabel}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    Client: {study.client}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {study.title}
                </h3>

                <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                  {study.description}
                </p>

                {/* Highlight Metric Pill */}
                <div className="my-6 p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-2xl sm:text-3xl font-black font-mono text-cyan-400">
                      {study.metric}
                    </span>
                    <p className="text-xs font-mono text-zinc-400 mt-0.5">
                      {study.metricLabel}
                    </p>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-cyan-400/80" />
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-900">
                {study.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg text-[10px] font-mono bg-zinc-900 border border-zinc-800/80 text-zinc-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
