import {
  CareService,
  Specialist,
  TestimonialStory,
  TriagePrompt,
} from '../types/studio';

export const CARE_SERVICES: CareService[] = [
  {
    id: 'breathwork-clarity',
    title: 'Mindful Breathwork & Focus',
    shortLabel: 'Guided Breathwork',
    durationMin: 45,
    price: 115,
    category: 'Nervous System',
    description:
      'Structured respiratory pacing and vagal-tone grounding designed to quiet mental noise and sharpen cognitive focus.',
    checklist: [
      'Paced breathing protocol tailored to your daily stress baseline',
      'Real-time autonomic regulation techniques for workdays',
      'Personalized 7-day audio & breath cadence guide',
      'Direct follow-up calibration note from your specialist',
    ],
    accentTone: 'sage',
  },
  {
    id: 'sleep-recovery',
    title: 'Deep Sleep & Recovery Reset',
    shortLabel: 'Sleep & Recovery',
    durationMin: 50,
    price: 130,
    category: 'Circadian Care',
    description:
      'Restorative evening wind-down mapping and somatic decompression to rebuild deep sleep continuity.',
    checklist: [
      'Evening cortisol decompression & down-regulation routine',
      'Circadian light and rest timing tailored to your schedule',
      'Guided somatic body-scan sequence for faster sleep onset',
      'Two-week sleep continuity check-in included',
    ],
    accentTone: 'forest',
  },
  {
    id: 'somatic-assessment',
    title: 'Initial Somatic Assessment',
    shortLabel: 'Somatic Intake',
    durationMin: 60,
    price: 145,
    category: 'Foundational Care',
    description:
      'A comprehensive 60-minute clinical intake mapping tension patterns, stress triggers, and a structured 4-week care plan.',
    checklist: [
      'Full review of your submitted client intake & baseline metrics',
      'Guided somatic tension & emotional regulation mapping',
      'Clear 4-week session roadmap with measurable milestones',
      'Priority matching with your dedicated Sylva clinician',
    ],
    accentTone: 'moss',
  },
  {
    id: 'integrative-coaching',
    title: 'Clarity & Integrative Coaching',
    shortLabel: 'Clinical Session',
    durationMin: 60,
    price: 160,
    category: 'Ongoing Support',
    description:
      'Evidence-led weekly or biweekly clinical sessions blending mindfulness-based cognitive strategies with calm accountability.',
    checklist: [
      'Structured cognitive reframing for high-pressure seasons',
      'Adaptive stress-recovery adjustments based on weekly check-ins',
      'Actionable daily boundaries without rigid scheduling',
      'Continuous care notes synced to your client record',
    ],
    accentTone: 'amber',
  },
];

export const SPECIALISTS: Specialist[] = [
  {
    id: 'dr-maya-lin',
    name: 'Dr. Maya Lin',
    credentials: 'PsyD',
    role: 'Lead Somatic Clinician',
    specialty: 'Burnout recovery & cognitive clarity',
    availabilityNote: 'Mon–Fri · Studio & Remote',
    initials: 'ML',
    palette: {
      bg: '#DCE7BD',
      ring: '#496B42',
      text: '#142318',
    },
  },
  {
    id: 'julian-mercer',
    name: 'Julian Mercer',
    credentials: 'LMFT',
    role: 'Integrative Therapist',
    specialty: 'Sleep architecture & emotional pacing',
    availabilityNote: 'Tue–Sat · Studio & Remote',
    initials: 'JM',
    palette: {
      bg: '#EED7BA',
      ring: '#B86A3B',
      text: '#2B1B10',
    },
  },
  {
    id: 'sora-takahashi',
    name: 'Sora Takahashi',
    credentials: 'MS, NBC-HWC',
    role: 'Breathwork & Recovery Director',
    specialty: 'Autonomic breathwork & daily rhythm',
    availabilityNote: 'Mon–Thu · Studio & Remote',
    initials: 'ST',
    palette: {
      bg: '#D0DFC8',
      ring: '#2C4E31',
      text: '#102315',
    },
  },
];

export const INTAKE_GOAL_OPTIONS: string[] = [
  'Stress & Burnout Relief',
  'Sleep Continuity',
  'Focus & Cognitive Clarity',
  'Emotional Regulation',
  'Somatic Tension Release',
  'Life Transition Support',
];

export const TRIAGE_PROMPTS: TriagePrompt[] = [
  {
    id: 'burnout',
    clientName: 'Sara Ali',
    question: 'My thoughts keep racing after work—where should I begin?',
    practitionerName: 'Dr. Maya Lin, PsyD',
    reply:
      'We start with a 60-minute Somatic Assessment to map your evening cortisol curve and introduce a 12-minute decompression ritual before dinner.',
    followUpFocus: 'Evening decompression & cognitive clarity',
    recommendedServiceId: 'somatic-assessment',
    goalTag: 'Stress & Burnout Relief',
  },
  {
    id: 'sleep',
    clientName: 'Anjum Jagan',
    question: 'I wake up around 3 AM feeling alert even when exhausted.',
    practitionerName: 'Julian Mercer, LMFT',
    reply:
      'That pattern points to fragmented recovery cycles. Our Deep Sleep Reset rebuilds your pre-sleep nervous system transition in two structured sessions.',
    followUpFocus: 'Circadian down-regulation & sleep onset',
    recommendedServiceId: 'sleep-recovery',
    goalTag: 'Sleep Continuity',
  },
  {
    id: 'focus',
    clientName: 'Lina Lindstrom',
    question: 'Can I build calmer focus without overhauling my entire schedule?',
    practitionerName: 'Sora Takahashi, NBC-HWC',
    reply:
      'Yes. Mindful Breathwork & Focus fits into 8-minute midday resets, pairing respiratory pacing with clear priority anchors between meetings.',
    followUpFocus: 'Midday breathwork & sustained attention',
    recommendedServiceId: 'breathwork-clarity',
    goalTag: 'Focus & Cognitive Clarity',
  },
];

export const TESTIMONIAL_STORIES: TestimonialStory[] = [
  {
    id: 'story-1',
    indexLabel: '01',
    quote:
      'As an emergency physician, I struggled to switch off after long shifts. Sylva matched my intake profile to a structured evening routine that lowered my resting tension within three weeks.',
    author: 'Dr. Philip Deibel',
    role: 'Attending Physician, Northside Medical',
    outcome: 'Sleep onset improved from 48 min to 14 min over 4 weeks',
    tone: 'sage',
  },
  {
    id: 'story-2',
    indexLabel: '02',
    quote:
      'Booking my first session took under two minutes, and Dr. Lin already had my stress baseline mapped before we spoke. Every session feels calm, grounded, and practical.',
    author: 'Lara Streen',
    role: 'Principal Product Architect, Atelier Nord',
    outcome: 'Consistent 4-session focus cadence over 3 months',
    tone: 'amber',
  },
  {
    id: 'story-3',
    indexLabel: '03',
    quote:
      'The intake sliders helped me articulate burnout patterns I could never put into words. Combining breathwork sessions with Julian’s sleep pacing changed my mornings completely.',
    author: 'Marcus Chen',
    role: 'Creative Director, Studio Verve',
    outcome: 'Reduced midday overwhelm across Q3–Q4 studio launches',
    tone: 'forest',
  },
];

export const TIME_SLOTS: string[] = [
  '09:00',
  '10:30',
  '12:00',
  '14:00',
  '15:30',
  '17:00',
];
