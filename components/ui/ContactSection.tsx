'use client';

import { useState } from 'react';
import { sound } from '@/lib/audio';
import { FAQS } from '@/lib/data';
import {
  Send,
  MessageSquare,
  Mail,
  Shield,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Lock
} from 'lucide-react';

export function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'tech',
    service: 'Custom Chatbot Development',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playSuccess();
    setFormSubmitted(true);
  };

  const handleWhatsApp = () => {
    sound.playClick();
    const text = encodeURIComponent(
      `Hello Quiz Expert team! I would like to inquire about working together on a project.`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 px-4 sm:px-6 z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>Connect With Quiz Expert</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Ready to Engineer Your Solution?
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2">
            Get an answer within 15 minutes. Whether you are building an AI ecosystem or submitting an urgent academic assignment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Direct Inquiry Form */}
          <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-cyan-500/30 shadow-2xl backdrop-blur-xl">
            <h3 className="text-xl font-bold text-white mb-1">
              Direct Project Submission
            </h3>
            <p className="text-xs font-mono text-zinc-400 mb-6">
              Encrypted inquiry • Instant notification dispatch
            </p>

            {formSubmitted ? (
              <div className="p-8 rounded-2xl bg-cyan-950/40 border border-cyan-500/50 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-400 text-cyan-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">Inquiry Received!</h4>
                <p className="text-xs font-mono text-zinc-300">
                  A Quiz Expert specialist will review your requirements and reply to{' '}
                  <span className="text-cyan-400">{formData.email}</span> within 15 minutes.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1.5 uppercase">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Alex Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1.5 uppercase">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="alex@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1.5 uppercase">
                    Service Sector
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                  >
                    <option value="Custom Chatbot Development">Custom Chatbot Development (RAG / Multi-Platform)</option>
                    <option value="AI Integration">AI Integration & Infrastructure</option>
                    <option value="AI Automation">AI Workflow Automation (n8n / Agents)</option>
                    <option value="Full-Stack Web Development">Full-Stack Web Development (3D / Next.js)</option>
                    <option value="Student Paper & Assignment Help">Student Paper & Assignment Help (Undergrad / Master's / PhD)</option>
                    <option value="Content Writing & Quiz Engineering">Content Writing & Quiz Engineering</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1.5 uppercase">
                    Project Details / Instructions
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your project, deadlines, tech requirements or academic guidelines..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-500 font-mono resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:flex-1 py-3 px-5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/30 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Project Brief</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="w-full sm:w-auto py-3 px-4 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-mono text-xs flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Quick WhatsApp</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 pt-2">
                  <Lock className="w-3.5 h-3.5 text-zinc-400" />
                  <span>100% Confidentiality & Non-Disclosure Agreement (NDA) Protected</span>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: FAQs Accordion */}
          <div className="space-y-4">
            <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-cyan-400" />
                <span>Frequently Asked Questions</span>
              </h3>
              <p className="text-xs font-mono text-zinc-400 mb-6">
                Direct answers regarding Quiz Expert services, privacy, and workflows.
              </p>

              <div className="space-y-3">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-zinc-800/80 rounded-2xl overflow-hidden bg-zinc-900/40 transition-colors"
                    >
                      <button
                        onClick={() => {
                          sound.playClick();
                          setOpenFaq(isOpen ? null : idx);
                        }}
                        className="w-full p-4 text-left flex items-center justify-between text-xs font-semibold text-white hover:text-cyan-300 transition-colors"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-cyan-400 shrink-0 ml-2" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-zinc-500 shrink-0 ml-2" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 text-xs font-mono text-zinc-300 leading-relaxed border-t border-zinc-800/60 pt-3">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Contact Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-950/40 to-cyan-950/40 border border-indigo-500/30 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase text-indigo-300 font-bold">
                  Direct Line
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Need a customized Enterprise or Academic contract?
                </p>
              </div>
              <button
                onClick={handleWhatsApp}
                className="shrink-0 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono text-xs font-bold transition-all"
              >
                Chat Direct
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
