export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  type: 'text' | 'image' | 'audio';
  timestamp: Date;
  metadata?: MessageMetadata;
  imageUrl?: string;
}

export interface MessageMetadata {
  products?: Product[];
  analysis?: AnalysisParameter[];
  confidence?: number;
  recommendationType?: string;
  tags?: string[];
  infographic?: InfographicData;
  highlights?: string[];
}

export interface UserProfile {
  name?: string;
  skinType?: string;
  concerns: string[];
  sensitivities: string[];
  goals: string[];
  environment?: string;
  notes?: string;
}

export interface InfographicData {
  title: string;
  data: Array<{
    label: string;
    value: string | number;
    color?: string;
  }>;
  type?: 'bar' | 'list' | 'grid';
}

export interface Product {
  name: string;
  price: string;
  ingredients: string;
  skinType: string;
  usage: string;
}

export interface AnalysisParameter {
  parameter: string;
  value: number;
  maxValue: number;
}

export interface UserSession {
  sessionId: string;
  userId?: string;
  name?: string;
  age?: number;
  skinIssue?: string;
  lastAnalysis?: any;
  lastProducts?: Product[];
}

export interface WebhookPayload {
  sessionId: string;
  chatInput?: string;
  imageInput?: string;
  user: string;
  timestamp: string;
  source: string;
  type: 'text' | 'image';
  useTestUrl: boolean;
  profile?: UserProfile;
}

export interface WebhookResponse {
  output: string;
  products?: Product[];
  analysis?: AnalysisParameter[];
  metadata?: MessageMetadata;
}

export type Theme = 'light' | 'dark';
export type Language = 'id' | 'en';

export interface QuickReplyOption {
  id: string;
  label: string;
  icon: string;
  action: string;
}
