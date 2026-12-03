'use client';

import { ServiceItem } from '@/lib/types';
import { sound } from '@/lib/audio';
import {
  X,
  CheckCircle,
  Clock,
  DollarSign,
  Send,
  MessageSquare,
  ShieldCheck,
  Bot
} from 'lucide-react';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenQuote: () => void;
  onOpenChatWithTopic: (topic: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onOpenQuote,
  onOpenChatWithTopic
}: ServiceDetailModalProps) {
  if (!service) return null;

  const handleWhatsApp = () => {
    sound.playClick();
    const text = encodeURIComponent(
      `Hello Quiz Expert! I am inquiring about your service: ${service.name}. Could you share more details and a quote?`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-zinc-950 border border-cyan-500/30 p-5 sm:p-8 shadow-2xl shadow-cyan-950/60">
        
        {/* Glow ambient background element */}
        <div
          className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: service.color }}
        />

        {/* Close Button */}
        <button
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <span
            className="px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: `${service.color}15`,
              color: service.color,
              border: `1px solid ${service.color}35`
            }}
          >
            {service.badge}
          </span>
          <span className="text-xs font-mono text-zinc-400">
            Sector: {service.category === 'tech' ? 'AI & Engineering' : 'Academic & Research'}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
          {service.name}
        </h3>
        <p className="text-sm font-mono text-zinc-400 mt-1 mb-4">
          {service.subtitle}
        </p>

        <p className="text-sm text-zinc-300 leading-relaxed mb-6">
          {service.summary}
        </p>

        {/* Deliverables List */}
        <div className="mb-6">
          <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>Guaranteed Deliverables:</span>
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {service.deliverables.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-zinc-300 p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800"
              >
                <div
                  className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                  style={{ backgroundColor: service.color }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Chips */}
        <div className="mb-6">
          <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
            Standards & Technologies:
          </h4>
          <div className="flex flex-wrap gap-2">
            {service.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-zinc-900 border border-zinc-800 text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & Turnaround metadata */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-zinc-400 uppercase">Estimated Starting</p>
              <p className="text-base font-bold text-white font-mono">{service.startingPrice}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-zinc-400 uppercase">Turnaround Time</p>
              <p className="text-base font-bold text-white font-mono">{service.deliveryTime}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={() => {
              onClose();
              onOpenQuote();
            }}
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/30 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Request Precise Quote</span>
          </button>

          <button
            onClick={handleWhatsApp}
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenChatWithTopic(`Tell me about your ${service.name} service`);
            }}
            className="w-full sm:w-auto p-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-indigo-300 text-xs font-mono flex items-center justify-center gap-1.5"
            title="Ask QuizBot AI about this service"
          >
            <Bot className="w-4 h-4" />
            <span className="sm:hidden">Ask QuizBot</span>
          </button>
        </div>
      </div>
    </div>
  );
}
