import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Role = 'startup' | 'mentor' | 'admin';
export type Profile = {
  uid: string; email: string; displayName: string; role: Role; mbti: string; bio: string;
  startupName: string; industry: string; stage: string; description: string; businessPlan: string; website: string;
  verificationScore: number;
};
export type Mentor = { id: string; displayName: string; expertise: string; mbti: string; bio: string; source?: string; sessions: number; successRate: number; capacity: number; location?: string; };
export type Grant = { id: string; name: string; amount: number; status: 'Draft' | 'Verified' | 'Approved' | 'Disbursed'; milestone: string; createdAt: string; };
export type Relationship = { id: string; startupId: string; mentorId: string; healthScore: number; status: 'active' | 'paused' | 'concluded'; lastEngagement: string; notes: string[]; };

export const defaultProfile: Profile = {
  uid: 'demo-founder',
  email: 'founder@nodex.local',
  displayName: 'ENTJ Founder',
  role: 'startup',
  mbti: 'ENTJ',
  bio: 'Building an AI-enabled ecosystem linkage platform for scalable startup support.',
  startupName: 'Nodex Labs',
  industry: 'Fintech / AI Infrastructure',
  stage: 'MVP',
  description: 'Nodex automates participant verification, mentor matching, cohort assignment and engagement tracking for public innovation ecosystems.',
  businessPlan: 'Build an intelligent graph where startups, mentors, grants, programmes and engagements are reusable objects. Use Gemini-style reasoning to recommend mentors, verify nodes, generate reports, and improve future matching from engagement history.',
  website: 'https://nodex.local',
  verificationScore: 88,
};

export const demoMentors: Mentor[] = [
  { id: 'm-sarah', displayName: 'Sarah Chen', expertise: 'Fintech & Regulatory Strategy', mbti: 'INTJ', bio: 'Former financial services VP focused on SEA market entry, compliance, and capital-readiness.', sessions: 42, successRate: 91, capacity: 4, location: 'Singapore' },
  { id: 'm-marcus', displayName: 'Dr. Marcus Tan', expertise: 'AI / Deeptech Product Architecture', mbti: 'INTP', bio: 'Technical founder and advisor for AI startups moving from research prototype to commercial product.', sessions: 38, successRate: 88, capacity: 3, location: 'Kuala Lumpur' },
  { id: 'm-elena', displayName: 'Elena Rodriguez', expertise: 'SaaS GTM & Scaling', mbti: 'ENFJ', bio: 'Go-to-market strategist for scale-up programmes and ecosystem accelerators.', sessions: 61, successRate: 94, capacity: 5, location: 'Remote' },
  { id: 'm-ahmad', displayName: 'Ahmad Zaki', expertise: 'Product, Grants & Unit Economics', mbti: 'ESTP', bio: 'Mentor for milestone design, commercialization, and grant deployment readiness.', sessions: 35, successRate: 86, capacity: 2, location: 'Malaysia' },
  { id: 'm-aisha', displayName: 'Aisha Rahman', expertise: 'Cohort Design & Founder Operations', mbti: 'ENFP', bio: 'Programme operator helping public agencies scale mentoring workflows and engagement tracking.', sessions: 57, successRate: 90, capacity: 4, location: 'Malaysia' },
];

export const glossary = [
  { term: 'Node', meaning: 'A reusable ecosystem actor or entity, such as startup, mentor, agency, grant, programme or cohort participant.' },
  { term: 'Relationship Object', meaning: 'A first-class record that tracks a connection between nodes, including status, health, engagement history and outcomes.' },
  { term: 'Behavioral Core', meaning: 'A 12-question MBTI-style assessment that creates a behavioral signature used for mentor-founder communication matching.' },
  { term: 'Neural Matching', meaning: 'The recommendation workflow that combines domain fit, behavioral fit and historical success signals to rank mentors.' },
  { term: 'Verification Agent', meaning: 'A workflow that checks whether the founder profile, venture details and evidence are sufficient before grants or matching.' },
  { term: 'Engagement Telemetry', meaning: 'Session and milestone signals that help Nodex learn which relationships are active, healthy and reusable.' },
  { term: 'Grant Workflow', meaning: 'A simple staged pipeline from Draft to Verified, Approved and Disbursed for ecosystem funding coordination.' },
];

export function getStore<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } as T : fallback;
  } catch { return fallback; }
}
export function getArrayStore<T>(key: string, fallback: T[]): T[] {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
export const setStore = (key: string, value: unknown) => localStorage.setItem(key, JSON.stringify(value));
export const getProfile = () => getStore<Profile>('nodex.profile', defaultProfile);
export const saveProfile = (p: Profile) => setStore('nodex.profile', p);
export const getMentors = () => getArrayStore<Mentor>('nodex.mentors', demoMentors);
export const saveMentors = (m: Mentor[]) => setStore('nodex.mentors', m);
export const getGrants = () => getArrayStore<Grant>('nodex.grants', []);
export const saveGrants = (g: Grant[]) => setStore('nodex.grants', g);
export const getRelationships = () => getArrayStore<Relationship>('nodex.relationships', []);
export const saveRelationships = (r: Relationship[]) => setStore('nodex.relationships', r);

export function uid(prefix = 'id') { return `${prefix}-${Math.random().toString(36).slice(2, 9)}-${Date.now().toString(36)}`; }

export function calculateMatches(profile: Profile, mentors: Mentor[]) {
  const industry = `${profile.industry} ${profile.businessPlan} ${profile.description}`.toLowerCase();
  return mentors.map((m) => {
    const words = m.expertise.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
    const domainHits = words.filter((w) => industry.includes(w)).length;
    const domain = Math.min(42, 24 + domainHits * 7);
    const behavioral = profile.mbti && m.mbti
      ? (profile.mbti[0] !== m.mbti[0] ? 11 : 7) + (profile.mbti[1] === m.mbti[1] ? 7 : 4) + (profile.mbti[2] === m.mbti[2] ? 8 : 5) + (profile.mbti[3] !== m.mbti[3] ? 6 : 4)
      : 14;
    const historical = Math.round((m.successRate || 85) * 0.28);
    const capacity = m.capacity > 0 ? 5 : -8;
    const confidence = Math.max(35, Math.min(98, domain + behavioral + historical + capacity));
    return {
      mentorId: m.id,
      confidence,
      reasons: [
        `Domain fit: ${m.expertise} maps to ${profile.industry || 'the selected venture domain'}.`,
        `Behavioral fit: ${profile.mbti || 'Unset'} founder profile compared with ${m.mbti || 'unknown'} mentor style.`,
        `Historical signal: ${m.sessions}+ sessions with ${m.successRate}% successful programme outcomes.`,
      ],
      compatibility: `${m.displayName} is recommended because they can reduce coordination friction, translate domain knowledge into milestones, and strengthen grant-readiness for ${profile.startupName || 'this venture'}.`,
    };
  }).sort((a, b) => b.confidence - a.confidence);
}

export function buildStrategicReport(profile: Profile, topMentor?: Mentor) {
  return `NODEX STRATEGIC ECOSYSTEM REPORT\n\nVenture: ${profile.startupName}\nDomain: ${profile.industry}\nStage: ${profile.stage}\nFounder Behavioral Signature: ${profile.mbti || 'Unset'}\nVerification Score: ${profile.verificationScore}%\n\nWhat Nodex is doing:\n1. Converts ecosystem actors into reusable nodes.\n2. Converts mentor-startup connections into relationship objects.\n3. Uses behavioral and domain signals to rank mentor fit.\n4. Tracks grant and engagement workflows so past data improves future matching.\n\nRecommended next action: ${topMentor ? `Start a mentorship relationship with ${topMentor.displayName}.` : 'Run the Neural Matching engine.'}\n`;
}
