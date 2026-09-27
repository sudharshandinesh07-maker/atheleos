export type StatusType = 'stable' | 'monitor' | 'attention';

export type LoadTrend = 'up' | 'down' | 'stable';

export interface DayMetric {
  date: string;
  day: string;
  readiness: number; // 0-100
  trainingLoad: number; // 0-100
  recovery: number; // 0-100
  sleepHours: number; // hours e.g. 7.4
  fatigue: number; // 1-10
  soreness: number; // 1-10
  stress: number; // 1-10
}

export interface Athlete {
  id: string; // e.g. "ATH001"
  name: string;
  position: string;
  jerseyNumber: number;
  status: StatusType;
  statusReason: string;
  readiness: number;
  readinessDelta: number; // e.g. -12
  trainingLoad: number;
  trainingLoadDelta: number; // e.g. +18
  sleepHours: number;
  sleepDelta: number; // e.g. -0.8
  fatigue: number;
  fatigueDelta: number; // e.g. +2
  lastCheckIn: string;
  history7D: DayMetric[];
  history14D: DayMetric[];
  history30D: DayMetric[];
  timeline: {
    time: string;
    title: string;
    description: string;
    type: 'checkin' | 'alert' | 'load' | 'recovery';
  }[];
  notes: string;
}

export interface Signal {
  id: string;
  athleteId: string;
  athleteName: string;
  type: 'readiness' | 'trainingLoad' | 'sleep' | 'fatigue';
  direction: 'up' | 'down';
  deltaText: string;
  timeAgo: string;
  status: StatusType;
}

export interface AttentionItem {
  id: string;
  athleteId: string;
  athleteName: string;
  position: string;
  status: StatusType;
  title: string;
  description: string;
  metricImpact: string;
  urgency: 'high' | 'medium';
}

export interface AIConversationMessage {
  id: string;
  sender: 'coach' | 'ai';
  text: string;
  timestamp: string;
  evidence?: {
    trainingLoadDelta: string;
    readinessDelta: string;
    sleepDelta: string;
    fatigueDelta: string;
  };
  explanation?: string;
  suggestedReview?: string[];
  actionLink?: {
    label: string;
    route: string;
  };
}

export interface CheckInSubmission {
  athleteId: string;
  date: string;
  fatigue: number;
  sleepQuality: number;
  soreness: number;
  stress: number;
  readiness: number;
  computedReadiness: number;
}
