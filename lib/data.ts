import { ServiceItem, CaseStudy } from './types';

export const BRAND = {
  name: 'Quiz Expert',
  tagline: 'Architecting Next-Gen AI Systems & High-Precision Research',
  subtitle: 'Full-spectrum digital innovation agency: Custom Chatbots, AI Automations, Full-Stack Web Development, and Elite Academic Assignment Consultation.',
  stats: [
    { value: '99.4%', label: 'Academic Distinction Rate' },
    { value: '150+', label: 'AI Bots & Web Platforms Deployed' },
    { value: '< 15min', label: 'Average Response Time' },
    { value: '100%', label: 'Human-Verified & Original Work' }
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-chatbots',
    name: 'Custom Chatbot Development',
    subtitle: 'RAG Knowledge-Base Agents & Multi-Platform Bots',
    category: 'tech',
    icon: 'Bot',
    badge: 'Flagship AI',
    color: '#06b6d4', // Cyan
    position: [3.8, 1.2, 0],
    summary: 'Tailor-engineered AI conversational agents powered by Gemini, Claude, and OpenAI with proprietary RAG (Retrieval-Augmented Generation) trained on your private documents.',
    deliverables: [
      'Multi-channel: Web widget, WhatsApp, Telegram & Discord',
      'Vector DB search over PDFs, Notion, docs & databases',
      'Automated appointment booking and CRM lead capture',
      'Admin analytics dashboard & human agent handoff'
    ],
    techStack: ['Python', 'LangChain', 'FastAPI', 'Next.js', 'Pinecone / Qdrant', 'OpenAI / Gemini'],
    startingPrice: '$499',
    deliveryTime: '5 - 10 Days',
    ctaText: 'Build Custom Bot'
  },
  {
    id: 'ai-integration',
    name: 'AI Integration & Infrastructure',
    subtitle: 'Infusing Multi-Modal AI into Existing Systems',
    category: 'tech',
    icon: 'Cpu',
    badge: 'Enterprise AI',
    color: '#8b5cf6', // Violet
    position: [2.2, -1.8, 2.5],
    summary: 'Upgrade your existing software, mobile apps, or internal tools with state-of-the-art AI capabilities including vision, audio transcription, semantic search, and predictive models.',
    deliverables: [
      'Custom LLM API orchestration & streaming responses',
      'Semantic search and vector retrieval architecture',
      'Vision analysis & automated document parsing',
      'Local model deployment (Ollama / vLLM) for data privacy'
    ],
    techStack: ['Next.js', 'FastAPI', 'PyTorch', 'Hugging Face', 'Docker', 'AWS / Cloudflare'],
    startingPrice: '$699',
    deliveryTime: '7 - 14 Days',
    ctaText: 'Integrate AI'
  },
  {
    id: 'ai-automation',
    name: 'AI Workflow Automation',
    subtitle: 'End-to-End Autonomous Business Pipelines',
    category: 'tech',
    icon: 'Zap',
    badge: 'Efficiency',
    color: '#ec4899', // Pink
    position: [-2.2, -1.8, 2.5],
    summary: 'Eliminate repetitive manual operations with intelligent autonomous agents. Connect email, CRMs, social media, and internal databases with self-healing AI workflows.',
    deliverables: [
      'Autonomous research & web data extraction agents',
      'Automated email classification, reply & lead routing',
      'n8n / Make.com / Zapier enterprise orchestration',
      'Scheduled self-updating reports & data synchronization'
    ],
    techStack: ['n8n', 'Make', 'Python Agents', 'Webhooks', 'Supabase', 'REST APIs'],
    startingPrice: '$399',
    deliveryTime: '3 - 7 Days',
    ctaText: 'Automate Workflows'
  },
  {
    id: 'web-development',
    name: 'Full-Stack Web Development',
    subtitle: 'High-Performance 3D & Modern Web Applications',
    category: 'tech',
    icon: 'Globe',
    badge: 'Engineering',
    color: '#3b82f6', // Blue
    position: [-3.8, 1.2, 0],
    summary: 'Cutting-edge web engineering built on Next.js, React, and Three.js. Ultra-fast page loads, fluid 3D micro-interactions, responsive architecture, and airtight security.',
    deliverables: [
      'Interactive 3D WebGL experiences & landing portals',
      'Full-stack SaaS platforms with auth & billing (Stripe)',
      'Sub-second Lighthouse scores (>95/100 performance)',
      'SEO-optimized architecture with dynamic metadata'
    ],
    techStack: ['Next.js 15', 'React 19', 'Three.js / R3F', 'Tailwind CSS', 'PostgreSQL / Supabase'],
    startingPrice: '$799',
    deliveryTime: '7 - 21 Days',
    ctaText: 'Start Web Project'
  },
  {
    id: 'paper-assignments',
    name: 'Student Paper & Assignment Help',
    subtitle: 'High-Rigor Academic Consultation & Research',
    category: 'academic',
    icon: 'GraduationCap',
    badge: 'Scholarly Excellence',
    color: '#f59e0b', // Amber/Gold
    position: [-1.9, 2.4, -2.2],
    summary: 'Comprehensive academic research guidance, paper structuring, empirical analysis, and formatting assistance across undergraduate, master’s, and postgraduate levels.',
    deliverables: [
      'Thesis & dissertation literature reviews & methodology',
      'Rigorous academic formatting (APA 7th, MLA 9, Chicago, IEEE, Harvard)',
      'Plagiarism-free guarantee with Turnitin-verified similarity reports',
      'Direct one-on-one consultation with subject-matter specialists'
    ],
    techStack: ['APA / MLA / Chicago', 'LaTeX', 'Turnitin Certified', 'SPSS / R Analysis', 'Peer-Reviewed Sources'],
    startingPrice: '$45 / paper',
    deliveryTime: '24h - 7 Days',
    ctaText: 'Get Assignment Help'
  },
  {
    id: 'content-writing',
    name: 'Content Writing & Quiz Engineering',
    subtitle: 'Technical Whitepapers, SEO Copy & Exam Mastery',
    category: 'academic',
    icon: 'FileText',
    badge: 'Precision Synthesis',
    color: '#10b981', // Emerald
    position: [1.9, 2.4, -2.2],
    summary: 'High-impact technical writing, engaging educational content, interactive quiz bank design, and authority-building articles crafted with subject depth and clarity.',
    deliverables: [
      'Curated examination question banks & interactive quizzes',
      'Technical whitepapers & developer documentation',
      'Rank-ready SEO blog articles & research briefs',
      'Editing, proofreading, and voice-toning for maximum authority'
    ],
    techStack: ['Technical SEO', 'Markdown / MDX', 'Curriculum Design', 'Grammar Precision', 'Grammarly Premium'],
    startingPrice: '$35 / 1k words',
    deliveryTime: '24h - 4 Days',
    ctaText: 'Request Content'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ai-ecommerce-bot',
    title: 'Omnichannel AI Customer Concierge',
    category: 'tech',
    categoryLabel: 'Custom Chatbot & AI Integration',
    client: 'Apex Retail Group',
    metric: '78%',
    metricLabel: 'Routine Tickets Resolved Automatically',
    description: 'Engineered a multi-lingual AI chatbot integrated with Shopify and WhatsApp API, trained on 1,200+ inventory specs and handling 4,500+ customer inquiries daily.',
    tags: ['Next.js', 'Gemini AI', 'WhatsApp Business API', 'Pinecone', 'FastAPI']
  },
  {
    id: 'fintech-automation',
    title: 'Autonomous Invoice & Reconciliation Pipeline',
    category: 'tech',
    categoryLabel: 'AI Automation',
    client: 'Vanguard Capital Partners',
    metric: '18 hrs/wk',
    metricLabel: 'Manual Accounting Hours Saved',
    description: 'Designed an autonomous n8n agent workflow that extracts structured data from multi-currency PDF invoices, verifies tax IDs, and syncs directly with QuickBooks and Slack alerts.',
    tags: ['n8n', 'Python OCR', 'OpenAI Vision', 'QuickBooks API', 'Slack Webhooks']
  },
  {
    id: 'masters-thesis-consult',
    title: 'Renewable Grid Economics Literature Review & Model',
    category: 'academic',
    categoryLabel: 'Academic Paper Consulting',
    client: 'Master of Science Candidate (Imperial College)',
    metric: 'First-Class',
    metricLabel: 'Distinction Grade Awarded (84%)',
    description: 'Provided end-to-end research synthesis, empirical data structuring in SPSS, and comprehensive peer-reviewed literature benchmarking for a 14,000-word dissertation.',
    tags: ['Dissertation Consulting', 'SPSS Statistics', 'APA 7th', 'Turnitin 0% AI/Plag']
  },
  {
    id: 'ai-interactive-web',
    title: '3D Interactive SaaS Web Platform',
    category: 'tech',
    categoryLabel: 'Full-Stack Web Development',
    client: 'NeuralFlow AI',
    metric: '98 / 100',
    metricLabel: 'Lighthouse Performance Score',
    description: 'Developed an immersive WebGL-powered product showcase with React Three Fiber, interactive node graph editor, Stripe subscriptions, and sub-second page transitions.',
    tags: ['Next.js 15', 'Three.js / R3F', 'Tailwind CSS', 'Stripe', 'Supabase']
  }
];

export const FAQS = [
  {
    q: 'What is Quiz Expert?',
    a: 'Quiz Expert is a premier digital agency that brings together cutting-edge tech engineering (Custom Chatbots, AI Integration, Workflow Automation, and Web Development) with high-rigor academic consultation (Paper/Assignment assistance, technical writing, and quiz engineering).'
  },
  {
    q: 'How does the Live Chatbot demo work?',
    a: 'Our built-in QuizBot terminal demonstrates our AI integration expertise in real-time. You can talk to it, test its capabilities, get instant cost estimates, or ask it to generate an interactive 3-question quiz on any topic right in your browser!'
  },
  {
    q: 'Is student paper and assignment help confidential and original?',
    a: '100% confidential and verified. Every assignment consultation provides completely original, plagiarism-free research, structured according to your university formatting guidelines (APA, MLA, Harvard, IEEE) with comprehensive similarity verification.'
  },
  {
    q: 'Can you build a custom chatbot that connects to our internal databases?',
    a: 'Yes! We specialize in enterprise RAG pipelines that safely connect to your internal PDFs, Notion pages, PostgreSQL databases, or CRM systems without leaking confidential business information.'
  }
];
