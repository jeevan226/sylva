export type SessionFormat = 'in-person' | 'video';

export interface CareService {
  id: string;
  title: string;
  shortLabel: string;
  durationMin: number;
  price: number;
  category: string;
  description: string;
  checklist: string[];
  accentTone: 'sage' | 'amber' | 'forest' | 'moss';
}

export interface Specialist {
  id: string;
  name: string;
  credentials: string;
  role: string;
  specialty: string;
  availabilityNote: string;
  initials: string;
  palette: {
    bg: string;
    ring: string;
    text: string;
  };
}

export interface ClientIntakeData {
  fullName: string;
  email: string;
  phone: string;
  preferredContact: 'email' | 'phone' | 'video-intro';
  ageBracket: string;
  primaryGoals: string[];
  stressLevel: number;
  sleepQuality: number;
  energyRhythm: 'morning' | 'midday' | 'evening';
  priorExperience: 'first-time' | 'returning' | 'transitioning';
  preferredFormat: SessionFormat;
  notes: string;
  submittedAt?: string;
}

export interface BookingRecord {
  id: string;
  serviceId: string;
  serviceTitle: string;
  specialistId: string;
  specialistName: string;
  format: SessionFormat;
  dateISO: string;
  timeSlot: string;
  clientName: string;
  clientEmail: string;
  durationMin: number;
  price: number;
  createdAt: string;
}

export interface TestimonialStory {
  id: string;
  indexLabel: string;
  quote: string;
  author: string;
  role: string;
  outcome: string;
  tone: 'sage' | 'amber' | 'forest';
}

export interface TriagePrompt {
  id: string;
  clientName: string;
  question: string;
  practitionerName: string;
  reply: string;
  followUpFocus: string;
  recommendedServiceId: string;
  goalTag: string;
}
