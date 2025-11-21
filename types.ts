export enum TradeSignal {
  BUY = 'BUY',
  SELL = 'SELL',
  HOLD = 'HOLD',
  WAIT = 'WAIT'
}

export enum Sentiment {
  BULLISH = 'BULLISH',
  BEARISH = 'BEARISH',
  NEUTRAL = 'NEUTRAL'
}

export interface AnalysisResult {
  symbol: string;
  sentiment: Sentiment;
  signal: TradeSignal;
  confidence: number;
  timeframe: string;
  patterns: string[];
  supportLevels: string[];
  resistanceLevels: string[];
  indicators: {
    name: string;
    interpretation: string;
  }[];
  strategy: string;
  reasoning: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  fill?: string;
}

export type SubscriptionStatus = 'TRIAL' | 'ACTIVE' | 'EXPIRED';

export interface User {
  id: string;
  email: string;
  password?: string; // Store password for mock authentication
  name: string;
  referralCode: string;
  earnings: number;
  referredBy?: string;
  referralCount: number;
  subscriptionStatus: SubscriptionStatus;
  trialEndsAt: string; // ISO Date string
  subscriptionEndsAt?: string; // ISO Date string
}

export type AuthView = 'LOGIN' | 'REGISTER' | 'NONE';
export type AppView = 'ANALYSIS' | 'MARKETS' | 'EDUCATION';