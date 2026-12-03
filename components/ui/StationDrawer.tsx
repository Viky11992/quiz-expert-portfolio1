'use client';

import { SERVICES } from '@/lib/data';
import { ServiceItem } from '@/lib/types';
import { sound } from '@/lib/audio';
import {
  X,
  CheckCircle2,
  DollarSign,
  Clock,
  Send,
  MessageSquare,
  Bot,
  ArrowLeft,
  ChevronRight
} from 'lucide-react';

interface StationDrawerProps {
  activeStation: string;
  onClose: () => void;
  onOpenQuote: () => void;
  onOpenChatWithTopic: (topic: string) => void;
}

export function StationDrawer({
  activeStation,
  onClose,
  onOpenQuote,
  onOpenChatWithTopic
}: StationDrawerProps) {
  if (activeStation === 'overview') return null;

  const service = SERVICES.find(
    (s) => s.id === activeStation || (activeStation === 'custom-chatbots' && s.id === 'custom-chatbots')
  );

  if (!service) return null;

  const handleWhatsApp = () => {
    sound.playClick();
    const text = encodeURIComponent(
      `Hello Quiz Expert! I was exploring your 3D Virtual Office and I am interested in: ${service.name}. Can we discuss specs and a quote?`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <aside className="fixed inset-x-0 bottom-0 h-[56dvh] max-h-[82dvh] md:inset-x-auto md:top-20 md:right-6 md:bottom-6 md:h-auto md:max-h-none md:w-[390px] lg:w-[440px] z-40 flex flex-col rounded-t-3xl md:rounded-3xl bg-zinc-950/98 border-t md:border border-cyan-500/40 shadow-2xl shadow-black backdrop-blur-2xl overflow-hidden animate-fadeIn pb-safe">
      {/* Mobile Bottom-Sheet Drag Indicator */}
      <div className="md:hidden flex justify-center pt-2.5 pb-1 bg-zinc-900/60">
        <div className="w-10 h-1 rounded-full bg-zinc-700" />
      </div>

      {/* Top Header Bar */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-4 border-b border-zinc-800 bg-zinc-900/60">
        <button
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Office View</span>
        </button>

        <button
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Content Scroll Area */}
      <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
        
        {/* Station Badge */}
        <div className="flex items-center gap-2">
          <span
            className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider"
            style={{
              backgroundColor: `${service.color}15`,
              color: service.color,
              border: `1px solid ${service.color}35`
            }}
          >
            {service.badge}
          </span>
          <span className="text-[11px] font-mono text-zinc-400">
            Workstation Active
          </span>
        </div>

        {/* Title & Subtitle */}
        <div>
          <h3 className="text-2xl font-black text-white leading-tight">
            {service.name}
          </h3>
          <p className="text-xs font-mono text-zinc-400 mt-1">
            {service.subtitle}
          </p>
        </div>

        {/* Description with solid high-contrast background */}
        <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
          {service.summary}
        </div>

        {/* Deliverables Checklist */}
        <div>
          <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2.5 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Standard Deliverables:</span>
          </h4>
          <div className="space-y-2">
            {service.deliverables.map((d, i) => (
              <div
                key={i}
                className="flex items-start gap-2 text-xs text-zinc-300 p-2.5 rounded-xl bg-zinc-900/40 border border-zinc-800/80"
              >
                <div
                  className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                  style={{ backgroundColor: service.color }}
                />
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Chips */}
        <div>
          <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
            Tech & Academic Rigor:
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {service.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & Delivery Metadata */}
        <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-zinc-900/90 border border-zinc-800">
          <div>
            <span className="text-[10px] font-mono text-zinc-400 uppercase">Starting At</span>
            <p className="text-lg font-bold text-white font-mono">{service.startingPrice}</p>
          </div>
          <div>
            <span className="text-[10px] font-mono text-zinc-400 uppercase">Turnaround</span>
            <p className="text-lg font-bold text-white font-mono">{service.deliveryTime}</p>
          </div>
        </div>
      </div>

      {/* Drawer Action Buttons */}
      <div className="p-4 border-t border-zinc-800 bg-zinc-900/80 flex flex-col gap-2">
        <button
          onClick={() => {
            sound.playClick();
            onOpenQuote();
          }}
          className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 transition-all"
        >
          <Send className="w-4 h-4" />
          <span>Calculate Precise Quote</span>
        </button>

        <button
          onClick={handleWhatsApp}
          className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Chat Direct on WhatsApp</span>
        </button>
      </div>
    </aside>
  );
}
