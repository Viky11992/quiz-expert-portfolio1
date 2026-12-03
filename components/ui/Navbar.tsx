'use client';

import { useEffect, useState } from 'react';
import { Volume2, VolumeX, Terminal, Sparkles, Menu, X, ArrowUpRight } from 'lucide-react';
import { sound } from '@/lib/audio';

interface NavbarProps {
  isVisible: boolean;
  onOpenChat: () => void;
  onOpenQuote: () => void;
}

export function Navbar({ isVisible, onOpenChat, onOpenQuote }: NavbarProps) {
  const [isMuted, setIsMuted] = useState(!sound.enabled);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const toggleSound = () => {
    const enabled = sound.toggleMute();
    setIsMuted(!enabled);
    if (enabled) sound.playClick();
  };

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Price Estimator', href: '#calculator' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      aria-hidden={!isVisible}
      inert={!isVisible}
      className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 py-3 sm:py-4 pt-safe transition-all duration-500 ease-out ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : '-translate-y-6 opacity-0 pointer-events-none'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-black/70 backdrop-blur-xl border border-cyan-500/20 shadow-2xl shadow-cyan-950/40">
        
        {/* Brand Identity */}
        <a
          href="#"
          className="flex items-center gap-3 group"
          onMouseEnter={() => sound.playHover()}
          onClick={() => sound.playClick()}
        >
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1px] shadow-lg shadow-cyan-500/30 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-black rounded-[11px] flex items-center justify-center">
              <span className="font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 text-base">
                QE
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-wider text-white text-base sm:text-lg">
                QUIZ EXPERT
              </span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                AGENCY
              </span>
            </div>
            <span className="text-[10px] font-mono text-zinc-400 -mt-0.5 hidden sm:inline">
              AI Systems & Academic Synthesis
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-mono tracking-wide text-zinc-300 hover:text-cyan-400 transition-colors py-1"
              onMouseEnter={() => sound.playHover()}
              onClick={() => sound.playClick()}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action Icons & CTA */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Audio Synth Toggle */}
          <button
            onClick={toggleSound}
            title={isMuted ? 'Enable UI Sound Synthesizer' : 'Mute UI Sound Synthesizer'}
            className="p-2 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </button>

          {/* Test Live Chatbot Button */}
          <button
            onClick={() => {
              sound.playClick();
              onOpenChat();
            }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/20 text-xs font-mono transition-all"
            onMouseEnter={() => sound.playHover()}
          >
            <Terminal className="w-3.5 h-3.5 text-indigo-400" />
            <span>QuizBot Terminal</span>
          </button>

          {/* Get Instant Quote Button */}
          <button
            onClick={() => {
              sound.playClick();
              onOpenQuote();
            }}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-medium text-xs tracking-wide shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            onMouseEnter={() => sound.playHover()}
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-200 shrink-0" />
            <span className="hidden min-[380px]:inline">Instant Quote</span>
            <span className="min-[380px]:hidden">Quote</span>
          </button>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-300 lg:hidden"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 p-4 rounded-2xl bg-black/95 backdrop-blur-2xl border border-cyan-500/20 shadow-2xl flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-between py-2 text-sm font-mono text-zinc-200 border-b border-zinc-900 hover:text-cyan-400"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-500" />
            </a>
          ))}
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChat();
              }}
              className="flex-1 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-mono text-xs text-center"
            >
              Open QuizBot
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="flex-1 py-2 rounded-xl bg-cyan-500 text-black font-semibold text-xs text-center"
            >
              Instant Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
