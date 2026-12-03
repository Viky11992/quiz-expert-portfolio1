'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Terminal,
  Send,
  Sparkles,
  Bot,
  User,
  RotateCcw,
  CheckCircle,
  XCircle,
  HelpCircle,
  Minimize2,
  Maximize2,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '@/lib/audio';
import { ChatMessage } from '@/lib/types';

interface QuizBotTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

const PRESET_QUIZZES: Record<string, Array<{ q: string; opts: string[]; answer: number; exp: string }>> = {
  ai: [
    {
      q: 'What does RAG stand for in modern AI chatbot architectures?',
      opts: [
        'Rapid Automation & Generation',
        'Retrieval-Augmented Generation',
        'Recursive Agentic Gradient',
        'Reinforced Adaptive Guidance'
      ],
      answer: 1,
      exp: 'RAG (Retrieval-Augmented Generation) combines private vector database search with LLMs to provide factual, hallucination-free answers.'
    },
    {
      q: 'Which database type is optimal for high-speed AI semantic search?',
      opts: ['Relational SQL', 'Vector Database (e.g. Pinecone/Qdrant)', 'Graph DB only', 'Flat text CSV'],
      answer: 1,
      exp: 'Vector databases store embeddings and compute cosine similarity at scale in milliseconds.'
    },
    {
      q: 'What is the primary benefit of n8n/Make AI automation workflows?',
      opts: [
        'Eliminating manual data transfer across CRM, email, and APIs',
        'Replacing human workers entirely',
        'Speeding up internet bandwidth',
        'Formatting Word documents'
      ],
      answer: 0,
      exp: 'Workflow automations synchronize leads, customer tickets, and operations automatically without manual re-entry.'
    }
  ],
  academic: [
    {
      q: 'In APA 7th edition, how should three or more authors be cited in-text?',
      opts: [
        'List all authors every time',
        'First author followed by "et al." and the year',
        'Use only the first author’s initials',
        'Use footnotes instead of parenthetical citations'
      ],
      answer: 1,
      exp: 'APA 7th guidelines state that works with three or more authors use (Author et al., Year) right from the first citation.'
    },
    {
      q: 'What is the key difference between qualitative and quantitative methodology?',
      opts: [
        'Qualitative is never peer-reviewed',
        'Quantitative relies on numerical data and statistical testing; qualitative explores meanings and themes',
        'Quantitative does not require citations',
        'There is no difference'
      ],
      answer: 1,
      exp: 'Quantitative methodology tests hypotheses using numerical metrics and statistical inference, while qualitative analyzes non-numerical thematic data.'
    },
    {
      q: 'What constitutes verified academic integrity in research assistance?',
      opts: [
        'Copy-pasting Wikipedia summaries',
        '100% original synthesis, properly cited peer-reviewed literature, and zero plagiarism',
        'Using spinning software',
        'Translating non-English blogs'
      ],
      answer: 1,
      exp: 'Quiz Expert guarantees rigorous peer-reviewed citations, authentic empirical synthesis, and 0% plagiarism verified by Turnitin.'
    }
  ]
};

export function QuizBotTerminal({
  isOpen,
  onClose,
  initialPrompt
}: QuizBotTerminalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'bot',
      text: 'Greetings! I am QuizBot — the interactive AI representative for Quiz Expert. I can explain our AI engineering & web development services, estimate pricing for student assignments or custom software, or test your knowledge with a live quiz. What would you like to explore?',
      timestamp: 'Online'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState<{
    topic: string;
    index: number;
    score: number;
    questions: Array<{ q: string; opts: string[]; answer: number; exp: string }>;
    selectedAnswer: number | null;
    isAnswered: boolean;
  } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeQuiz, isTyping]);

  useEffect(() => {
    if (initialPrompt && isOpen) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt, isOpen]);

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    sound.playClick();
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // AI logic response simulation with domain heuristics
    setTimeout(() => {
      const lower = query.toLowerCase();
      let botResponse = '';

      if (lower.includes('quiz') || lower.includes('test me') || lower.includes('challenge')) {
        const topic = lower.includes('academic') || lower.includes('paper') ? 'academic' : 'ai';
        const questions = PRESET_QUIZZES[topic];
        setActiveQuiz({
          topic,
          index: 0,
          score: 0,
          questions,
          selectedAnswer: null,
          isAnswered: false
        });
        botResponse = `🎯 Launching interactive ${topic.toUpperCase()} Knowledge Challenge! Let's test your skills below:`;
      } else if (lower.includes('chatbot') || lower.includes('bot')) {
        botResponse = `🤖 Our Custom Chatbot Development service builds enterprise-grade conversational AI. We integrate OpenAI/Gemini models with RAG (Retrieval-Augmented Generation) connected to your private PDFs, docs, or SQL databases. We deploy bots directly to Web, WhatsApp, Telegram, and Discord with full CRM integrations. Pricing begins at $499 with turnaround in 5-10 days.`;
      } else if (lower.includes('assignment') || lower.includes('paper') || lower.includes('student') || lower.includes('thesis')) {
        botResponse = `📚 For student paper and assignment consultation: Quiz Expert offers 100% confidential research assistance, empirical methodology consulting (SPSS/R), and verified formatting (APA 7th, MLA, Harvard, IEEE). Every project is delivered with a Turnitin similarity report. Prices start at $45 per paper with urgent turnaround available within 24 hours.`;
      } else if (lower.includes('web') || lower.includes('website') || lower.includes('3d') || lower.includes('next.js')) {
        botResponse = `⚡ In Web Development, we engineer high-performance platforms using Next.js 15, React 19, Tailwind CSS, and WebGL/Three.js. We focus on sub-second page loads, Lighthouse scores >95, seamless animations, and integrated payment gateways like Stripe. Projects start at $799.`;
      } else if (lower.includes('automation') || lower.includes('n8n') || lower.includes('workflow')) {
        botResponse = `⚡ Our AI Automation pipelines connect your business tools (Gmail, Slack, HubSpot, QuickBooks, Notion) using autonomous agents and n8n/Make. We eliminate manual data entry and save our clients an average of 15-20 hours every week.`;
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('quote')) {
        botResponse = `💰 Here is our baseline transparent pricing:\n• Student Papers & Assignments: From $45 (turnaround 24h-7d)\n• Content Writing & SEO Quizzes: From $35 / 1,000 words\n• Custom Chatbot (RAG): From $499\n• AI Workflow Automation: From $399\n• Full-Stack / 3D Web Apps: From $799\n\nYou can also use our interactive Price Estimator right on the page for an instant custom calculation!`;
      } else {
        botResponse = `Thank you for asking about Quiz Expert! As a premier digital agency, we specialize in 6 core pillars: Custom Chatbots, AI Integration, AI Automation, Full-Stack Web Development, Student Paper & Assignment Help, and Technical Content Writing. Would you like a detailed price estimate or to test a live 3-question quiz?`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: botResponse,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
      sound.playHover();
    }, 850);
  };

  const handleQuizAnswer = (optIndex: number) => {
    if (!activeQuiz || activeQuiz.isAnswered) return;

    sound.playClick();
    const currentQ = activeQuiz.questions[activeQuiz.index];
    const isCorrect = optIndex === currentQ.answer;

    if (isCorrect) {
      sound.playSuccess();
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 }
      });
    }

    setActiveQuiz((prev) => ({
      ...prev!,
      selectedAnswer: optIndex,
      isAnswered: true,
      score: isCorrect ? prev!.score + 1 : prev!.score
    }));
  };

  const handleNextQuizQuestion = () => {
    if (!activeQuiz) return;
    sound.playClick();

    if (activeQuiz.index + 1 < activeQuiz.questions.length) {
      setActiveQuiz((prev) => ({
        ...prev!,
        index: prev!.index + 1,
        selectedAnswer: null,
        isAnswered: false
      }));
    } else {
      // Finished quiz!
      const finalScore = activeQuiz.score;
      const total = activeQuiz.questions.length;
      setActiveQuiz(null);

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-quiz-result-${Date.now()}`,
          sender: 'bot',
          text: `🎉 Challenge Complete! Your Score: ${finalScore} / ${total}. ${
            finalScore === total
              ? 'Flawless score! You have master-level intuition.'
              : 'Great effort! Quiz Expert is here to help you engineer or master any topic.'
          }`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="quizbot"
      className="fixed inset-2 sm:inset-auto sm:bottom-6 sm:right-6 z-50 sm:w-[460px] sm:h-[600px] sm:max-h-[85dvh] flex flex-col rounded-2xl sm:rounded-3xl bg-zinc-950/95 border border-cyan-500/40 shadow-2xl shadow-cyan-950/80 backdrop-blur-2xl overflow-hidden animate-fadeIn pb-safe"
    >
      {/* Terminal Cyber Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/90 border-b border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Bot className="w-4 h-4" />
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 absolute top-1 right-1 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-xs font-bold text-white tracking-wide">
                QuizBot AI Terminal
              </span>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                LIVE
              </span>
            </div>
            <p className="text-[10px] font-mono text-zinc-400">
              Interactive Representative & Quiz Engine
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              sound.playClick();
              setActiveQuiz(null);
              setMessages([
                {
                  id: 'reset',
                  sender: 'bot',
                  text: 'Terminal session refreshed. How may I assist your engineering or research project today?',
                  timestamp: 'Ready'
                }
              ]);
            }}
            title="Reset Terminal"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs font-mono">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'bot' && (
              <div className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}

            <div
              className={`max-w-[82%] p-3 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                m.sender === 'user'
                  ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white rounded-tr-none shadow-md shadow-cyan-950/40'
                  : 'bg-zinc-900/90 text-zinc-200 border border-zinc-800 rounded-tl-none'
              }`}
            >
              {m.text}
              <div
                className={`text-[9px] mt-1 text-right ${
                  m.sender === 'user' ? 'text-cyan-200' : 'text-zinc-500'
                }`}
              >
                {m.timestamp}
              </div>
            </div>

            {m.sender === 'user' && (
              <div className="w-6 h-6 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}

        {/* Live Interactive Quiz Box */}
        {activeQuiz && (
          <div className="p-3.5 rounded-2xl bg-zinc-900 border border-cyan-500/40 shadow-xl space-y-3 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="font-mono text-[11px] text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Question {activeQuiz.index + 1} of {activeQuiz.questions.length}</span>
              </span>
              <span className="text-[10px] font-mono text-zinc-400">
                Score: {activeQuiz.score}
              </span>
            </div>

            <p className="text-xs text-white font-semibold">
              {activeQuiz.questions[activeQuiz.index].q}
            </p>

            <div className="space-y-1.5">
              {activeQuiz.questions[activeQuiz.index].opts.map((opt, oIdx) => {
                const currentQ = activeQuiz.questions[activeQuiz.index];
                const isSelected = activeQuiz.selectedAnswer === oIdx;
                const isRight = oIdx === currentQ.answer;

                let btnStyle = 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-cyan-500/50';
                if (activeQuiz.isAnswered) {
                  if (isRight) {
                    btnStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-300';
                  } else if (isSelected) {
                    btnStyle = 'bg-red-950/60 border-red-500 text-red-300';
                  } else {
                    btnStyle = 'bg-zinc-950/40 border-zinc-800/40 text-zinc-600 opacity-60';
                  }
                }

                return (
                  <button
                    key={oIdx}
                    disabled={activeQuiz.isAnswered}
                    onClick={() => handleQuizAnswer(oIdx)}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs font-mono transition-all flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {activeQuiz.isAnswered && isRight && (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    )}
                    {activeQuiz.isAnswered && isSelected && !isRight && (
                      <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation & Next Button */}
            {activeQuiz.isAnswered && (
              <div className="pt-2 border-t border-zinc-800 space-y-2">
                <p className="text-[11px] text-zinc-400 italic">
                  💡 {activeQuiz.questions[activeQuiz.index].exp}
                </p>
                <button
                  onClick={handleNextQuizQuestion}
                  className="w-full py-2 rounded-xl bg-cyan-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-cyan-400 transition-colors"
                >
                  {activeQuiz.index + 1 < activeQuiz.questions.length ? 'Next Question' : 'View Results'}
                </button>
              </div>
            )}
          </div>
        )}

        {isTyping && (
          <div className="flex items-center gap-2 text-zinc-500 text-xs">
            <div className="w-6 h-6 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <span className="animate-pulse">QuizBot is computing response...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Action Suggestion Chips */}
      <div className="px-3 py-1.5 bg-zinc-950/80 border-t border-zinc-900 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {[
          'Quiz me on AI!',
          'Quiz me on Academic Research!',
          'Custom Chatbot pricing?',
          'Help with student assignment'
        ].map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(chip)}
            className="shrink-0 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-[10px] font-mono text-zinc-400 hover:text-cyan-300 transition-colors"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-3 bg-zinc-900/90 border-t border-zinc-800 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about AI, Web, Paper help or type 'quiz me'..."
          className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-500/60 font-mono"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="p-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:hover:bg-cyan-500 text-black font-bold transition-all"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
