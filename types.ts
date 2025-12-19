export enum ViewState {
  LANDING = 'LANDING',
  AUTH = 'AUTH',
  ONBOARDING = 'ONBOARDING',
  APP = 'APP',
  COACH = 'COACH', 
  DASHBOARD = 'DASHBOARD',
  TEMPLATES = 'TEMPLATES',
  PRICING = 'PRICING',
  SETTINGS = 'SETTINGS',
  LEGAL = 'LEGAL'
}

export enum ToneType {
  CALM = 'Calm & Constructive',
  EMPATHETIC = 'Empathetic & Loving',
  ASSERTIVE = 'Firm but Kind',
  PROFESSIONAL = 'Neutral & Objective'
}

export enum SubscriptionTier {
  FREE = 'FREE',
  PREMIUM = 'PREMIUM', // Individual ($8.99)
  COUPLES = 'COUPLES'  // Couples ($14.99)
}

export type SubscriptionRole = 'OWNER' | 'MEMBER' | null;

export interface Memory {
  id: string;
  content: string; 
  category: 'Boundary' | 'Preference' | 'Trigger' | 'Fact';
  dateAdded: Date;
}

export interface PartnerInsightState {
  currentMood: string;
  unmetNeedCategory: string;
  suggestedActionForPartner: string;
  lastUpdated: Date;
}

export interface DailyQuestion {
  id: string;
  text: string;
  category: 'Deep' | 'Fun' | 'Growth' | 'Reflection';
  date: string;
  myAnswer?: string;
  partnerAnswer?: string;
}

export interface RelationshipProfile {
  id?: string;
  partnerName: string;
  yearsTogether: number;
  relationshipStatus?: string;
  
  userAgeRange?: string;
  userGender?: string;
  userOrientation?: string;
  
  hasChildren?: boolean;
  parentingSituation?: string[];
  parentingImpact?: number;
  parentingSatisfaction?: number;
  
  anniversary?: string;
  partnerBirthday?: string;
  
  partnerCommunicationStyle: 'Direct' | 'Avoidant' | 'Anxious' | 'Secure';
  conflictTopics: string[];
  relationshipGoal: string;
  
  commitmentLevel?: number; 
  urgencyLevel?: number; 
  previousTherapy?: string;

  memories: Memory[];
  
  relationshipId?: string;
  partnerState?: PartnerInsightState;
  myPublicState?: PartnerInsightState;
  
  activeDailyQuestion?: DailyQuestion;
}

export interface AppSettings {
  zeroKnowledgeMode: boolean;
  partnerLinked: boolean;
  subscriptionTier: SubscriptionTier;
  subscriptionRole: SubscriptionRole; // NEW: Tracks if user pays (OWNER) or is invited (MEMBER)
  onboardingCompleted: boolean;
  profile?: RelationshipProfile;
}

export interface MessageAnalysis {
  originalScore: number; 
  detectedEmotions: string[];
  unmetNeeds: string[]; 
  constructiveScore: number;
  critique: string;
}

export interface RewrittenResult {
  original: string;
  rewritten: string;
  tone: ToneType;
  analysis: MessageAnalysis;
  extractedMemory?: {
    content: string;
    category: 'Boundary' | 'Preference' | 'Trigger' | 'Fact';
  };
  timestamp: Date;
}

export interface MediationResult {
  coreIssue: string;
  myPerspective: string;
  partnerPerspective: string;
  solution: string;
  fairnessScore: number;
}

export interface WingmanInsight {
  partnerMood: string; 
  hiddenSubtext: string; 
  suggestedMove: string; 
  draftReply: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'me' | 'partner' | 'coach';
  timestamp: Date;
  isRewritten?: boolean; 
  originalText?: string;
  analysis?: MessageAnalysis;
  mediation?: MediationResult;
}

export interface Template {
  id: string;
  title: string;
  situation: string;
  content: string;
  category: 'Conflict' | 'Boundaries' | 'Appreciation' | 'Needs';
  isPremium: boolean;
}