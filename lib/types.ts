export type ServiceCategory = 'tech' | 'academic' | 'all';

export interface ServiceItem {
  id: string;
  name: string;
  subtitle: string;
  category: 'tech' | 'academic';
  icon: string;
  badge: string;
  color: string; // Tailwind glow / accent color
  position: [number, number, number]; // 3D orbit coordinates
  summary: string;
  deliverables: string[];
  techStack: string[];
  startingPrice: string;
  deliveryTime: string;
  ctaText: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: 'tech' | 'academic';
  categoryLabel: string;
  client: string;
  metric: string;
  metricLabel: string;
  description: string;
  tags: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  interactivePayload?: {
    type: 'quiz' | 'quote' | 'service_link';
    data?: any;
  };
}
