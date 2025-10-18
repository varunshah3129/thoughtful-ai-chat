export interface QA {
  question: string;
  answer: string;
}

export interface AgentResponse {
  answer: string;
  source: 'hardcoded' | 'fallback';
  confidence: number;
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  source?: 'hardcoded' | 'fallback';
}
