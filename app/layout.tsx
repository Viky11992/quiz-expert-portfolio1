import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Quiz Expert — 3D Interactive Agency | AI Systems, Web & Academic Synthesis',
  description:
    'Quiz Expert is a premier digital agency delivering Custom Chatbot Development, AI Integrations, Workflow Automations, Full-Stack Web Development, and Elite Student Paper & Assignment Consultation.',
  keywords: [
    'Quiz Expert',
    'Custom Chatbots',
    'AI Automation',
    'Web Development',
    'AI Integration',
    'Student Paper Help',
    'Assignment Help',
    'Content Writing',
    '3D Portfolio'
  ],
  authors: [{ name: 'Quiz Expert Agency' }],
  openGraph: {
    title: 'Quiz Expert — AI Systems, Web Engineering & Academic Solutions',
    description:
      'Explore the interactive 3D Neural Hub showcasing Quiz Expert’s 6 core pillars of digital and academic mastery.',
    type: 'website'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full dark antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#030712] text-zinc-100 selection:bg-cyan-500 selection:text-black">
        {children}
      </body>
    </html>
  );
}
