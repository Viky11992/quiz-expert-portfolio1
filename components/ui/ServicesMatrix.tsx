'use client';

import { useState } from 'react';
import { SERVICES } from '@/lib/data';
import { ServiceCategory, ServiceItem } from '@/lib/types';
import { sound } from '@/lib/audio';
import {
  Bot,
  Cpu,
  Zap,
  Globe,
  GraduationCap,
  FileText,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Clock
} from 'lucide-react';

interface ServicesMatrixProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenQuote: () => void;
}

const ICON_MAP: Record<string, any> = {
  Bot,
  Cpu,
  Zap,
  Globe,
  GraduationCap,
  FileText
};

export function ServicesMatrix({
  onSelectService,
  onOpenQuote
}: ServicesMatrixProps) {
  const [filter, setFilter] = useState<ServiceCategory>('all');

  const filteredServices = SERVICES.filter((s) => {
    if (filter === 'all') return true;
    return s.category === filter;
  });

  return (
    <section id="services" className="relative py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-transparent via-black/80 to-black z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-3">
              <span>Quiz Expert Service Matrix</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Six Pillars of Digital & Academic Mastery
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl">
              From enterprise LLM infrastructure and autonomous workflows to top-tier academic research and verified assignment consulting.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 p-1.5 rounded-xl bg-zinc-900/90 border border-zinc-800 backdrop-blur-md self-start md:self-auto">
            {(
              [
                { label: 'All Services', val: 'all' },
                { label: 'AI & Engineering', val: 'tech' },
                { label: 'Academic & Content', val: 'academic' },
              ] as const
            ).map((item) => (
              <button
                key={item.val}
                onClick={() => {
                  sound.playClick();
                  setFilter(item.val);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  filter === item.val
                    ? 'bg-cyan-500 text-black font-bold shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const Icon = ICON_MAP[service.icon] || Bot;
            return (
              <div
                key={service.id}
                onMouseEnter={() => sound.playHover()}
                className="group relative flex flex-col justify-between p-6 rounded-2xl bg-zinc-950/90 border border-zinc-800/80 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-950/40 transition-all duration-300 backdrop-blur-xl"
              >
                {/* Glow accent bar at top */}
                <div
                  className="absolute top-0 left-6 right-6 h-[2px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: service.color }}
                />

                <div>
                  {/* Card Header: Icon + Category Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center p-2.5 transition-transform group-hover:scale-110"
                      style={{
                        backgroundColor: `${service.color}15`,
                        color: service.color,
                        border: `1px solid ${service.color}35`
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: `${service.color}15`,
                        color: service.color,
                        border: `1px solid ${service.color}30`
                      }}
                    >
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 mt-1 mb-3">
                    {service.subtitle}
                  </p>

                  <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                    {service.summary}
                  </p>

                  {/* Deliverables List */}
                  <div className="space-y-2 mb-6">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                      Key Deliverables:
                    </p>
                    {service.deliverables.map((d, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2
                          className="w-3.5 h-3.5 mt-0.5 shrink-0"
                          style={{ color: service.color }}
                        />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech / Standard Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {service.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Starting Price & Inspect / Order CTA */}
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase">
                      Starting At
                    </span>
                    <span className="font-mono font-bold text-white text-base">
                      {service.startingPrice}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      sound.playClick();
                      onSelectService(service);
                    }}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-cyan-500 hover:text-black text-zinc-200 border border-zinc-700 hover:border-cyan-400 text-xs font-mono transition-all group-hover:scale-105"
                  >
                    <span>Inspect Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
