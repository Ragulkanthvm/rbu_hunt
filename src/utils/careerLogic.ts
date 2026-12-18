import { WHATSAPP_NUMBER } from '../data/huntData';

export interface ReadinessResult {
  score: number;
  band: 'Foundation Builder' | 'Targeted Sprinter' | 'Interview Ready';
  headline: string;
  summary: string;
  priorityPhase: string;
  actionItems: string[];
  recommendedTier: 'Hunt Core (₹5,999)' | 'Hunt Complete (₹7,999)';
}

export interface LeadFormInput {
  name: string;
  email: string;
  phone: string;
  status: string;
  goal: string;
}

export interface LeadFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  status?: string;
  goal?: string;
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = WHATSAPP_NUMBER): string {
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function calculateReadinessScore(answers: Record<string, { points: number; phaseRef: string }>): ReadinessResult {
  const entries = Object.values(answers);
  const totalPoints = entries.reduce((sum, item) => sum + item.points, 0);
  const clampedScore = Math.max(0, Math.min(100, totalPoints));

  const lowestEntry = entries.reduce<{ points: number; phaseRef: string } | null>((lowest, current) => {
    if (!lowest || current.points < lowest.points) {
      return current;
    }
    return lowest;
  }, null);

  const priorityPhase = lowestEntry?.phaseRef ?? 'Phase 01 · Foundation';

  if (clampedScore < 50) {
    return {
      score: clampedScore,
      band: 'Foundation Builder',
      headline: 'Start with a clean Foundation before sending more applications.',
      summary:
        'Right now, fragmented resumes or unclear role targeting are blocking callbacks. Fixing Phase 1–3 first will protect your confidence and double your shortlist rate.',
      priorityPhase,
      recommendedTier: 'Hunt Complete (₹7,999)',
      actionItems: [
        'Download the 18-point ATS Resume Checklist PDF and replace any multi-column template.',
        'Pick 2 realistic target roles aligned with your strengths instead of applying everywhere.',
        'Book a 15-minute WhatsApp check-in to map your Phase 1 starting plan.',
      ],
    };
  }

  if (clampedScore < 80) {
    return {
      score: clampedScore,
      band: 'Targeted Sprinter',
      headline: 'You have raw potential—now tighten tailoring, English, and referrals.',
      summary:
        'You have parts of the puzzle in place, but inconsistent tailoring or interview hesitation is costing you final rounds. Structured weekly feedback will convert applications into offers.',
      priorityPhase,
      recommendedTier: 'Hunt Complete (₹7,999)',
      actionItems: [
        'Customize your top 4 resume bullets for every specific Mid-MNC job description.',
        'Start tracking every outreach message and follow-up date in one Application Tracker.',
        'Run at least 2 recorded mock interview rounds with written feedback fixes.',
      ],
    };
  }

  return {
    score: clampedScore,
    band: 'Interview Ready',
    headline: 'Strong baseline—sharpen final-round polish and referral velocity.',
    summary:
      'Your core assets are solid. Focus on high-signal LinkedIn outreach, calm Business English under pressure, and salary negotiation readiness.',
    priorityPhase,
    recommendedTier: 'Hunt Core (₹5,999)',
    actionItems: [
      'Send 5 personalized LinkedIn referral notes to hiring managers each Friday.',
      'Rehearse concise 75-second STAR answers for behavioral and leadership questions.',
      'Prepare structured compensation and growth questions before final HR rounds.',
    ],
  };
}

export function validateLeadForm(input: LeadFormInput): { valid: boolean; errors: LeadFormErrors } {
  const errors: LeadFormErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const digitsOnlyPhone = input.phone.replace(/\D/g, '');
  const trimmedGoal = input.goal.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (digitsOnlyPhone.length < 10 || digitsOnlyPhone.length > 13) {
    errors.phone = 'Enter a valid 10-digit WhatsApp or mobile number.';
  }

  if (!input.status) {
    errors.status = 'Select your current career status.';
  }

  if (trimmedGoal.length < 5) {
    errors.goal = 'Share a short note on your target role or domain (min 5 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateNextStepChecklist(status: string, goal: string): string[] {
  const cleanGoal = goal.trim() || 'your target role';
  return [
    `Audit your current resume against the 18-point ATS checklist tailored for ${cleanGoal}.`,
    `Draft a 2-line LinkedIn headline signaling your strength as a ${status || 'candidate'} aiming for ${cleanGoal}.`,
    'Tap the WhatsApp button below to send your pre-filled profile summary and lock your first counselling check-in.',
  ];
}
