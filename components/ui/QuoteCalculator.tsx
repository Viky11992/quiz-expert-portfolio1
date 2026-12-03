'use client';

import { useState } from 'react';
import { sound } from '@/lib/audio';
import {
  Calculator,
  GraduationCap,
  Cpu,
  Clock,
  CheckCircle2,
  Send,
  MessageSquare,
  ShieldCheck,
  FileCheck2
} from 'lucide-react';

export function QuoteCalculator() {
  const [activeTab, setActiveTab] = useState<'academic' | 'tech'>('academic');

  // Academic Calculator State
  const [academicLevel, setAcademicLevel] = useState<'undergrad' | 'masters' | 'phd'>('undergrad');
  const [wordCount, setWordCount] = useState<number>(2000);
  const [deadlineDays, setDeadlineDays] = useState<number>(3);
  const [formatStyle, setFormatStyle] = useState<string>('APA 7th');
  const [needPlagiarismReport, setNeedPlagiarismReport] = useState<boolean>(true);

  // Tech Calculator State
  const [projectType, setProjectType] = useState<string>('Custom Chatbot (RAG)');
  const [complexity, setComplexity] = useState<'mvp' | 'standard' | 'enterprise'>('standard');
  const [features, setFeatures] = useState<string[]>([
    'Vector Database & RAG',
    'Web & WhatsApp Channel'
  ]);

  // Pricing formula for Academic
  const calculateAcademicPrice = () => {
    const ratePer1000 = academicLevel === 'undergrad' ? 22 : academicLevel === 'masters' ? 32 : 45;
    let base = (wordCount / 1000) * ratePer1000;

    // Urgency multiplier
    if (deadlineDays === 1) base *= 1.6; // 24h rush
    else if (deadlineDays === 2) base *= 1.35;
    else if (deadlineDays >= 7) base *= 0.9; // 10% discount for relaxed turnaround

    if (needPlagiarismReport) base += 10;
    return Math.round(base);
  };

  // Pricing formula for Tech
  const calculateTechPrice = () => {
    let base = 499;
    if (projectType === 'AI Workflow Automation') base = 399;
    if (projectType === 'Full-Stack 3D Web App') base = 799;
    if (projectType === 'AI Integration / LLM Pipeline') base = 699;

    const tierMultiplier = complexity === 'mvp' ? 0.75 : complexity === 'standard' ? 1.0 : 1.65;
    const addOnTotal = features.length * 120;

    return Math.round(base * tierMultiplier + addOnTotal);
  };

  const academicPrice = calculateAcademicPrice();
  const techPrice = calculateTechPrice();

  const handleWhatsAppAcademic = () => {
    sound.playClick();
    const text = encodeURIComponent(
      `Hello Quiz Expert! I calculated a quote on your portfolio:\n• Service: Academic Paper Assistance\n• Level: ${academicLevel.toUpperCase()}\n• Word Count: ${wordCount} words\n• Deadline: ${deadlineDays} day(s)\n• Format: ${formatStyle}\n• Estimated Total: $${academicPrice}\nI would like to lock in this price and proceed!`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleWhatsAppTech = () => {
    sound.playClick();
    const text = encodeURIComponent(
      `Hello Quiz Expert! I calculated a tech project quote on your portfolio:\n• Project: ${projectType}\n• Tier: ${complexity.toUpperCase()}\n• Selected Add-ons: ${features.join(', ')}\n• Estimated Total: $${techPrice}\nI would like to schedule a technical consultation!`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const toggleFeature = (feat: string) => {
    sound.playClick();
    setFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  return (
    <section id="calculator" className="relative py-16 sm:py-24 px-4 sm:px-6 z-10">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Quote Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Transparent Pricing in Real-Time
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2">
            Calculate estimated turnaround and costs for academic research consultations or technical AI engineering.
          </p>

          {/* Dual Category Toggle */}
          <div className="mt-8 inline-flex p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800">
            <button
              onClick={() => {
                sound.playClick();
                setActiveTab('academic');
              }}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-mono text-xs font-semibold transition-all ${
                activeTab === 'academic'
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Academic & Student Help</span>
            </button>

            <button
              onClick={() => {
                sound.playClick();
                setActiveTab('tech');
              }}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-mono text-xs font-semibold transition-all ${
                activeTab === 'tech'
                  ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>AI & Web Engineering</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Academic Estimator */}
        {activeTab === 'academic' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-amber-500/20 shadow-2xl backdrop-blur-xl">
            <div className="lg:col-span-2 space-y-6">
              {/* Academic Level */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Academic Level:
                </label>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {(
                    [
                      { id: 'undergrad', label: 'Undergraduate' },
                      { id: 'masters', label: "Master's / Postgrad" },
                      { id: 'phd', label: 'PhD / Doctoral' }
                    ] as const
                  ).map((lvl) => (
                    <button
                      key={lvl.id}
                      onClick={() => {
                        sound.playClick();
                        setAcademicLevel(lvl.id);
                      }}
                      className={`py-2.5 px-3 rounded-xl text-xs font-mono transition-all border ${
                        academicLevel === lvl.id
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Word Count Slider */}
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-zinc-400 uppercase tracking-wider">Word Count:</span>
                  <span className="text-amber-300 font-bold text-sm">{wordCount.toLocaleString()} words</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="10000"
                  step="250"
                  value={wordCount}
                  onChange={(e) => setWordCount(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-600 mt-1">
                  <span>500 words (~2 pages)</span>
                  <span>5,000 words</span>
                  <span>10,000 words (~Dissertation)</span>
                </div>
              </div>

              {/* Deadline Days */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Turnaround Deadline:
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { days: 1, label: '24h Rush' },
                    { days: 2, label: '48h Priority' },
                    { days: 3, label: '3 Days' },
                    { days: 7, label: '7+ Days' }
                  ].map((d) => (
                    <button
                      key={d.days}
                      onClick={() => {
                        sound.playClick();
                        setDeadlineDays(d.days);
                      }}
                      className={`py-2 px-2 rounded-xl text-xs font-mono border text-center transition-all ${
                        deadlineDays === d.days
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Citation Style */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Citation / Formatting Style:
                </label>
                <div className="flex flex-wrap gap-2">
                  {['APA 7th', 'MLA 9th', 'Chicago / Turabian', 'IEEE', 'Harvard'].map((style) => (
                    <button
                      key={style}
                      onClick={() => {
                        sound.playClick();
                        setFormatStyle(style);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                        formatStyle === style
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Price Output Box */}
            <div className="p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                  Calculated Estimate
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-black font-mono text-white">
                    ${academicPrice}
                  </span>
                  <span className="text-xs font-mono text-amber-400">USD</span>
                </div>
                <p className="text-xs text-zinc-400 mt-2 font-mono">
                  {wordCount} words • {deadlineDays}d turnaround • {formatStyle}
                </p>

                <div className="mt-6 space-y-2 border-t border-zinc-800 pt-4 text-xs font-mono text-zinc-300">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Turnitin 0% Plagiarism Report</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Peer-Reviewed Academic Sources</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Free Iterative Revisions</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <button
                  onClick={handleWhatsAppAcademic}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Lock In Quote on WhatsApp</span>
                </button>
                <p className="text-[10px] text-zinc-500 text-center font-mono">
                  Guaranteed confidential consultation
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Tech & AI Estimator */}
        {activeTab === 'tech' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-cyan-500/20 shadow-2xl backdrop-blur-xl">
            <div className="lg:col-span-2 space-y-6">
              {/* Project Type */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  System Architecture:
                </label>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {[
                    'Custom Chatbot (RAG)',
                    'AI Workflow Automation',
                    'Full-Stack 3D Web App',
                    'AI Integration / LLM Pipeline'
                  ].map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        sound.playClick();
                        setProjectType(type);
                      }}
                      className={`p-3 rounded-xl text-xs font-mono text-left border transition-all ${
                        projectType === type
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Complexity Tier */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Project Scope & Complexity:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'mvp', label: 'MVP Prototype', desc: 'Core proof of concept' },
                      { id: 'standard', label: 'Standard Production', desc: 'Production ready' },
                      { id: 'enterprise', label: 'Enterprise Suite', desc: 'High scale & SLA' }
                    ] as const
                  ).map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => {
                        sound.playClick();
                        setComplexity(tier.id);
                      }}
                      className={`p-3 rounded-xl text-left border transition-all ${
                        complexity === tier.id
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <p className="text-xs font-mono">{tier.label}</p>
                      <p className="text-[10px] text-zinc-500 mt-0.5">{tier.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-on Features */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Integrated Capabilities:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Vector Database & RAG',
                    'Web & WhatsApp Channel',
                    'Stripe Payment & Subscriptions',
                    'Admin Analytics Dashboard',
                    'Multi-Modal Vision / Audio',
                    '3D WebGL / Three.js UI'
                  ].map((feat) => {
                    const isChecked = features.includes(feat);
                    return (
                      <button
                        key={feat}
                        onClick={() => toggleFeature(feat)}
                        className={`p-2.5 rounded-xl text-xs font-mono text-left border flex items-center justify-between transition-all ${
                          isChecked
                            ? 'bg-cyan-500/10 border-cyan-500 text-cyan-300'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                        }`}
                      >
                        <span>{feat}</span>
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Price Output Box */}
            <div className="p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                  Calculated Estimate
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-black font-mono text-white">
                    ${techPrice}
                  </span>
                  <span className="text-xs font-mono text-cyan-400">USD</span>
                </div>
                <p className="text-xs text-zinc-400 mt-2 font-mono">
                  {projectType} • {complexity.toUpperCase()} Tier
                </p>

                <div className="mt-6 space-y-2 border-t border-zinc-800 pt-4 text-xs font-mono text-zinc-300">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Full Source Code Ownership</span>
                  </div>
                  <div className="flex items-center gap-2 text-cyan-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Production Cloud Deployment</span>
                  </div>
                  <div className="flex items-center gap-2 text-cyan-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>30-Day Post-Launch Support</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <button
                  onClick={handleWhatsAppTech}
                  className="w-full py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/30 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Book Technical Discovery</span>
                </button>
                <p className="text-[10px] text-zinc-500 text-center font-mono">
                  Includes free architecture review
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
