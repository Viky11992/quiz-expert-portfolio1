'use client';

import { useEffect, useRef, useState } from 'react';
import { OfficeContainer } from '@/components/3d/office/OfficeContainer';
import { Navbar } from '@/components/ui/Navbar';
import { HeroSection } from '@/components/ui/HeroSection';
import { OfficeHUD } from '@/components/ui/OfficeHUD';
import { ServicesMatrix } from '@/components/ui/ServicesMatrix';
import { QuoteCalculator } from '@/components/ui/QuoteCalculator';
import { CaseStudies } from '@/components/ui/CaseStudies';
import { ContactSection } from '@/components/ui/ContactSection';
import { Footer } from '@/components/ui/Footer';
import { ServiceDetailModal } from '@/components/ui/ServiceDetailModal';
import { StationDrawer } from '@/components/ui/StationDrawer';
import { QuizBotTerminal } from '@/components/ui/QuizBotTerminal';
import { ServiceItem } from '@/lib/types';
import { SERVICES, BRAND } from '@/lib/data';
import { sound } from '@/lib/audio';

export default function Home() {
  const [activeStation, setActiveStation] = useState<string>('overview');
  const [selectedModalService, setSelectedModalService] = useState<ServiceItem | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInitialPrompt, setChatInitialPrompt] = useState<string>('');
  const [showNavbar, setShowNavbar] = useState(false);
  const officeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateNavbarVisibility = () => {
      const officeHeight = officeRef.current?.offsetHeight ?? 0;
      setShowNavbar(officeHeight > 0 && window.scrollY >= officeHeight * 0.88);
    };

    updateNavbarVisibility();
    window.addEventListener('scroll', updateNavbarVisibility, { passive: true });
    window.addEventListener('resize', updateNavbarVisibility);

    const observer =
      typeof ResizeObserver !== 'undefined' && officeRef.current
        ? new ResizeObserver(updateNavbarVisibility)
        : null;
    if (observer && officeRef.current) {
      observer.observe(officeRef.current);
    }

    return () => {
      window.removeEventListener('scroll', updateNavbarVisibility);
      window.removeEventListener('resize', updateNavbarVisibility);
      observer?.disconnect();
    };
  }, []);

  const handleOpenChat = (prompt?: string) => {
    sound.playClick();
    if (prompt) setChatInitialPrompt(prompt);
    setIsChatOpen(true);
  };

  const handleScrollToQuote = () => {
    sound.playClick();
    const el = document.getElementById('calculator');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectStation = (stationId: string) => {
    sound.playClick();
    setActiveStation(stationId);
  };

  return (
    <main className="relative min-h-screen w-full bg-[#070a13] text-zinc-100 selection:bg-cyan-500 selection:text-black">
      
      {/* Floating HUD Navbar (Always on top) */}
      <Navbar
        isVisible={showNavbar}
        onOpenChat={() => handleOpenChat()}
        onOpenQuote={handleScrollToQuote}
      />

      {/* ========================================================================= */}
      {/* 1. THE 3D VIRTUAL AGENCY OFFICE HERO STAGE (100dvh - Unobscured View)     */}
      {/* ========================================================================= */}
      <section ref={officeRef} className="relative h-[100dvh] min-h-[500px] w-full overflow-hidden">
        
        {/* Full-Screen 3D Office Canvas */}
        <OfficeContainer
          activeStation={activeStation}
          onSelectStation={handleSelectStation}
        />

        {/* Minimal Hero HUD Overlay (Top-Left Badge & Scroll Button) */}
        <HeroSection
          activeStation={activeStation}
          onOpenQuote={handleScrollToQuote}
          onOpenChat={() => handleOpenChat('Tell me about Quiz Expert capabilities')}
          onExploreService={(id) => handleSelectStation(id)}
        />

        {/* 3D Workstation Navigation Switcher (Bottom-Left) */}
        <OfficeHUD
          activeStation={activeStation}
          onSelectStation={handleSelectStation}
        />

        {/* Selected 3D Workstation Service Details Drawer */}
        <StationDrawer
          activeStation={activeStation}
          onClose={() => handleSelectStation('overview')}
          onOpenQuote={handleScrollToQuote}
          onOpenChatWithTopic={(topic) => handleOpenChat(topic)}
        />
      </section>

      {/* ========================================================================= */}
      {/* 2. THE DOCUMENTATION, SPECS & PRICING SECTIONS (Revealed on Scroll)        */}
      {/* ========================================================================= */}
      <div id="agency-overview" className="relative z-10 bg-[#070a13] border-t border-zinc-800">
        
        {/* Agency Summary & Stats Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-6 sm:pb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-zinc-950/80 border border-zinc-800 shadow-2xl">
            {BRAND.stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col border-l-2 border-cyan-500/40 pl-3 sm:pl-4 py-1"
              >
                <span className="font-mono font-black text-xl sm:text-3xl text-white">
                  {stat.value}
                </span>
                <span className="text-[11px] sm:text-xs text-zinc-400 font-mono mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Dual-Path Quote Estimator */}
        <QuoteCalculator />

        {/* 6 Services Matrix Cards (For full reading & comparison) */}
        <ServicesMatrix
          onSelectService={(s) => {
            sound.playClick();
            // Scroll back to office and focus this station!
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(() => {
              handleSelectStation(s.id);
            }, 400);
          }}
          onOpenQuote={handleScrollToQuote}
        />

        {/* Proven Case Studies & Deliverables */}
        <CaseStudies />

        {/* Contact Form & FAQs */}
        <ContactSection />

        {/* Global Footer */}
        <Footer />
      </div>

      {/* Detailed Modal if triggered */}
      <ServiceDetailModal
        service={selectedModalService}
        onClose={() => setSelectedModalService(null)}
        onOpenQuote={handleScrollToQuote}
        onOpenChatWithTopic={(topic) => handleOpenChat(topic)}
      />

      {/* Live "QuizBot" Interactive AI Terminal */}
      <QuizBotTerminal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        initialPrompt={chatInitialPrompt}
      />
    </main>
  );
}
