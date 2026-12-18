export interface TrustMetric {
  value: string;
  numericTarget: number;
  suffix: string;
  label: string;
  context: string;
}

export interface CompanyLogo {
  id: string;
  name: string;
  sector: string;
  accentColor: string;
}

export interface PainPoint {
  id: string;
  title: string;
  symptom: string;
  rootCause: string;
  fixPhase: string;
}

export interface ProgramPhase {
  id: number;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  whatYouDo: string[];
  walkAwayWith: string;
  actionItem: string;
  visualType: 'resume' | 'tracker' | 'english' | 'interview' | 'outcome';
}

export interface DeliverableItem {
  id: string;
  phase: string;
  title: string;
  summary: string;
  artifactName: string;
  metricBadge: string;
}

export interface BeforeAfterItem {
  id: 'resume' | 'linkedin' | 'confidence';
  label: string;
  beforeTitle: string;
  beforePoints: string[];
  beforeMetric: string;
  afterTitle: string;
  afterPoints: string[];
  afterMetric: string;
}

export interface WeeklyDay {
  day: string;
  focus: string;
  duration: string;
  activity: string;
  deliverable: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  city: string;
  role: string;
  companyType: string;
  imagePath: string;
  before: string;
  change: string;
  outcome: string;
  quote: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceLabel: string;
  cadence: string;
  audience: string;
  ctaLabel: string;
  featured: boolean;
  highlights: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  phaseRef: string;
  options: {
    label: string;
    points: number;
    hint: string;
  }[];
}

export const WHATSAPP_NUMBER = '916374520633';
export const SUPPORT_EMAIL = 'studentsupport@rarebreed-university.co.in';
export const LINKEDIN_URL = 'https://in.linkedin.com/company/rarebreed-university';
export const PARENT_BRAND_URL = 'https://www.rarebreed-university.co.in/';

export const HERO_IMAGE = '/src/assets/images/hero_career_coaching_1797593485619.jpg';
export const INTERVIEW_IMAGE = '/src/assets/images/phase_interview_practice_1797593483959.jpg';
export const WORKSPACE_IMAGE = '/src/assets/images/program_workspace_motion_1797593484258.jpg';

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: '712+',
    numericTarget: 712,
    suffix: '+',
    label: 'Learners guided',
    context: 'Freshers, career switchers & non-metro graduates',
  },
  {
    value: '1,200+',
    numericTarget: 1200,
    suffix: '+',
    label: 'Mock interviews conducted',
    context: 'With round-by-round spoken & technical feedback',
  },
  {
    value: '2,000+',
    numericTarget: 2000,
    suffix: '+',
    label: 'Resumes built',
    context: 'ATS-formatted & tailored to specific job descriptions',
  },
];

export const MID_MNC_COMPANIES: CompanyLogo[] = [
  { id: 'zoho', name: 'Zoho Corp', sector: 'SaaS Product', accentColor: '#E11D48' },
  { id: 'freshworks', name: 'Freshworks', sector: 'Enterprise SaaS', accentColor: '#059669' },
  { id: 'ltimindtree', name: 'LTIMindtree', sector: 'IT Consulting', accentColor: '#1D4ED8' },
  { id: 'persistent', name: 'Persistent', sector: 'Digital Engineering', accentColor: '#EA580C' },
  { id: 'mphasis', name: 'Mphasis', sector: 'Cloud & Cognitive', accentColor: '#0F172A' },
  { id: 'hexaware', name: 'Hexaware', sector: 'Automation & Tech', accentColor: '#0284C7' },
  { id: 'coforge', name: 'Coforge', sector: 'Global Tech Services', accentColor: '#D97706' },
  { id: 'chargebee', name: 'Chargebee', sector: 'FinTech SaaS', accentColor: '#EA580C' },
];

export const PAIN_POINTS: PainPoint[] = [
  {
    id: 'no-replies',
    title: 'Sending 50+ resumes with zero callbacks',
    symptom: 'You apply on job portals every night, yet your inbox stays silent.',
    rootCause: 'Generic two-column templates fail ATS keyword filters before a recruiter ever sees them.',
    fixPhase: 'Fixed in Phase 01 & 02',
  },
  {
    id: 'english-hesitation',
    title: 'Freezing when asked to speak in English',
    symptom: 'You know the work in your head, but hesitate mid-sentence during HR calls.',
    rootCause: 'Nobody gave you weekly structured speaking drills with gentle, specific corrections.',
    fixPhase: 'Fixed in Phase 03',
  },
  {
    id: 'unclear-direction',
    title: 'Applying blindly to every open role',
    symptom: 'One day you apply for support, the next day data analytics, with no story linking them.',
    rootCause: 'You lack a mapped target-role list aligned with your genuine strengths and domain.',
    fixPhase: 'Fixed in Phase 02',
  },
  {
    id: 'invisible-linkedin',
    title: 'An empty or ignored LinkedIn profile',
    symptom: 'Recruiters search for candidates every day, but your profile never shows up in searches.',
    rootCause: 'Missing role keywords in your headline, unverified project proof, and zero outreach habits.',
    fixPhase: 'Fixed in Phase 01 & 04',
  },
  {
    id: 'interview-panic',
    title: 'Losing offers in the final interview rounds',
    symptom: 'You clear screening or assessments, then stumble on behavioral or domain questions.',
    rootCause: 'Practicing alone in your room never exposes blind spots—real round-by-round critique does.',
    fixPhase: 'Fixed in Phase 04 & 05',
  },
];

export const PROGRAM_PHASES: ProgramPhase[] = [
  {
    id: 1,
    number: '01',
    shortTitle: 'Foundation',
    title: '01. Foundation: Resume, LinkedIn & Portfolio',
    subtitle: 'We start by capturing your background, strengths, and career goals—then build your core assets properly.',
    whatYouDo: [
      'Complete a 1-on-1 background, skill inventory, and target-domain intake.',
      'Rewrite your resume into a clean, single-column ATS-readable layout with measurable bullet points.',
      'Optimize your LinkedIn headline, About section, Featured work, and searchable skill tags.',
      'Outline a proof-first portfolio tailored to your field (code, case studies, ops sheets, or designs).',
    ],
    walkAwayWith: 'An ATS-verified resume, a recruiter-ready LinkedIn profile, and a live portfolio outline.',
    actionItem: 'Next step: Audit your current resume against the 18-point ATS checklist.',
    visualType: 'resume',
  },
  {
    id: 2,
    number: '02',
    shortTitle: 'Targeted Applications',
    title: '02. Targeted Applications & Tracker',
    subtitle: 'Stop spraying generic resumes. Apply only where your profile has real shortlist potential.',
    whatYouDo: [
      'Shortlist 3 high-fit job titles matched to your actual strengths in any domain.',
      'Customize your summary, skills, and cover note for each specific job description.',
      'Log every application, referral, and follow-up date inside your structured Application Tracker.',
    ],
    walkAwayWith: 'A repeatable role-tailoring workflow and a live pipeline tracker with zero missed follow-ups.',
    actionItem: 'Next step: Map 10 mid-MNC openings that match at least 70% of your core skills.',
    visualType: 'tracker',
  },
  {
    id: 3,
    number: '03',
    shortTitle: 'Business English',
    title: '03. Business English & Workplace Communication',
    subtitle: 'Build clear, calm spoken and written English through weekly lessons and guided practice.',
    whatYouDo: [
      'Attend weekly structured lessons on spoken clarity, email etiquette, and interview phrasing.',
      'Practice answering common HR prompts aloud and writing concise recruiter follow-ups.',
      'Receive specific line-by-line feedback on tone, grammar, pacing, and filler words.',
    ],
    walkAwayWith: 'Natural speaking cadence for interviews and crisp written English for emails and Slack.',
    actionItem: 'Next step: Record a 60-second self-introduction and review your clarity score.',
    visualType: 'english',
  },
  {
    id: 4,
    number: '04',
    shortTitle: 'Networking & Interviews',
    title: '04. LinkedIn Outreach & Mock Interviews',
    subtitle: 'Get referred into Mid-MNCs and rehearse real interviews until anxiety turns into composure.',
    whatYouDo: [
      'Use tested, polite LinkedIn outreach scripts with weekly networking targets.',
      'Sit for realistic mock interviews (HR, domain/technical, and hiring manager rounds).',
      'Review recorded feedback and fix specific answer gaps immediately after every single round.',
    ],
    walkAwayWith: 'A steady referral engine and a round-by-round interview improvement log.',
    actionItem: 'Next step: Send 5 personalized connection notes to hiring managers this week.',
    visualType: 'interview',
  },
  {
    id: 5,
    number: '05',
    shortTitle: 'Outcome',
    title: '05. Outcome: Milestones & Job Offer',
    subtitle: 'We stay with you with learnings till achievement—closing skill gaps until the offer letter is signed.',
    whatYouDo: [
      'Track skill-learning milestones and final-round readiness on one scorecard.',
      'Compare job offers, prepare compensation questions, and plan your first 90 days.',
      'Keep practicing through weekly accountability check-ins until you accept your role.',
    ],
    walkAwayWith: 'Measurable skill proof, clear salary confidence, and a structured path to your signed offer.',
    actionItem: 'Next step: Lock your weekly milestone review and book your counselling call.',
    visualType: 'outcome',
  },
];

export const DELIVERABLES: DeliverableItem[] = [
  {
    id: 'ats-resume',
    phase: 'Phase 01',
    title: 'ATS-Friendly Resume System',
    summary: 'Single-column, keyword-calibrated resume engineered to pass automated screening and read cleanly in 6 seconds.',
    artifactName: 'Master + Role-Tailored PDF & DOCX',
    metricBadge: '92% avg ATS parse check',
  },
  {
    id: 'linkedin-profile',
    phase: 'Phase 01',
    title: 'Optimized LinkedIn Profile',
    summary: 'Searchable headline, narrative About section, experience bullets, and Featured proof that attract inbound recruiter views.',
    artifactName: 'Complete Profile Rewrite & Banner',
    metricBadge: 'Recruiter search ready',
  },
  {
    id: 'portfolio-outline',
    phase: 'Phase 01',
    title: 'Domain Portfolio Blueprint',
    summary: 'Structured 2–3 project showcase (GitHub, Notion, Case Study Deck, or Ops Dashboard) proving what you can actually build.',
    artifactName: '3-Project Proof Framework',
    metricBadge: 'Any domain supported',
  },
  {
    id: 'app-tracker',
    phase: 'Phase 02',
    title: 'Targeted Application Tracker',
    summary: 'Disciplined pipeline board tracking target companies, tailored resume versions, contact persons, and follow-up dates.',
    artifactName: 'Live Pipeline & Cover Note Kit',
    metricBadge: 'Zero lost follow-ups',
  },
  {
    id: 'business-english',
    phase: 'Phase 03',
    title: 'Weekly Business English Lab',
    summary: 'Weekly lessons covering spoken clarity, professional emails, STAR storytelling, and direct mentor corrections.',
    artifactName: 'Spoken + Written Drills',
    metricBadge: 'Weekly live feedback',
  },
  {
    id: 'mock-interviews',
    phase: 'Phase 04 & 05',
    title: 'Mock Interviews & Round Reviews',
    summary: 'Realistic simulated interviews with structured scorecards and concrete improvement action items after every round.',
    artifactName: 'Round Scorecard + Action Plan',
    metricBadge: 'Till achievement',
  },
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'resume',
    label: 'Resume Quality',
    beforeTitle: 'Before Hunt: Generic Portal Template',
    beforePoints: [
      'Two-column Canva graphic template that breaks ATS text parsers',
      'Vague duties like "Responsible for team work and project tasks"',
      'Same generic PDF sent to 60 unrelated job postings',
    ],
    beforeMetric: '38% ATS match · 0 callbacks',
    afterTitle: 'After Hunt: Role-Matched & Quantified',
    afterPoints: [
      'Clean single-column structure parsed 100% accurately by Workday & Naukri',
      'Action-result bullets: "Automated weekly Excel reporting, saving 4 hrs/week"',
      'Tailored top skills & summary matched directly to each target role',
    ],
    afterMetric: '91% ATS match · Consistent shortlists',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn Presence',
    beforeTitle: 'Before Hunt: Invisible & Incomplete',
    beforePoints: [
      'Headline only says "Fresher looking for opportunity" or "B.E. Graduate"',
      'Empty About section with zero industry keywords or projects',
      'Zero outbound connection messages sent to recruiters or peers',
    ],
    beforeMetric: '< 5 profile views / month',
    afterTitle: 'After Hunt: Searchable & Active',
    afterPoints: [
      'Keyword-rich headline: "Junior Data Analyst | SQL, Power BI, Python | Built 3 Ops Dashboards"',
      'Clear 3-paragraph story with pinned Featured portfolio links',
      'Weekly targeted outreach notes generating direct referral conversations',
    ],
    afterMetric: '4x–6x profile discovery',
  },
  {
    id: 'confidence',
    label: 'Interview & English',
    beforeTitle: 'Before Hunt: Hesitant & Unstructured',
    beforePoints: [
      'Rambling 4-minute answers to "Tell me about yourself"',
      'Switching awkwardly or pausing mid-sentence under pressure',
      'No idea why an interview went wrong after receiving a rejection email',
    ],
    beforeMetric: 'High interview anxiety',
    afterTitle: 'After Hunt: Composed & Structured',
    afterPoints: [
      'Crisp 75-second career pitch + STAR-method project walkthroughs',
      'Clear, natural Business English practiced through weekly voice & written feedback',
      'Specific improvement checklist fixed after every mock round',
    ],
    afterMetric: 'Ready for Mid-MNC panels',
  },
];

export const WEEKLY_SCHEDULE: WeeklyDay[] = [
  {
    day: 'Monday',
    focus: 'Direction & Targeting',
    duration: '45 mins',
    activity: 'Shortlist 5 high-fit Mid-MNC openings and align target resume keywords.',
    deliverable: '5 role-tailored applications logged',
  },
  {
    day: 'Wednesday',
    focus: 'Business English Clinic',
    duration: '60 mins',
    activity: 'Spoken clarity drills, email rewriting exercise, and STAR answer phrasing.',
    deliverable: 'Written + spoken feedback notes',
  },
  {
    day: 'Friday',
    focus: 'LinkedIn Outreach Sprint',
    duration: '45 mins',
    activity: 'Send personalized referral notes to hiring leads and follow up on open pipeline.',
    deliverable: 'Weekly networking target hit',
  },
  {
    day: 'Weekend',
    focus: 'Mock Interview & Review',
    duration: '60 mins',
    activity: 'Full simulated interview round followed by scorecard breakdown and next-week fixes.',
    deliverable: 'Updated milestone scorecard',
  },
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'karthikeyan',
    name: 'Karthikeyan Subramanian',
    city: 'Coimbatore, Tamil Nadu',
    role: 'Junior Data Analyst',
    companyType: 'Chennai FinTech Firm',
    imagePath: '/src/assets/images/story_karthikeyan_1797593488033.jpg',
    before: 'Applied to 70+ portals over 5 months with a college-format resume and heard nothing back.',
    change: 'Rebuilt his SQL & Power BI portfolio, switched to ATS resume formatting, and completed 6 mock rounds.',
    outcome: 'Shortlisted at 4 mid-sized companies and accepted a Junior Data Analyst offer in 9 weeks.',
    quote:
      'I always thought my degree marks were holding me back. Once Hunt helped me fix my resume structure and practice my project explanation in clear English, I started clearing HR screens within three weeks.',
  },
  {
    id: 'nandhini',
    name: 'Nandhini Balasubramanian',
    city: 'Madurai, Tamil Nadu',
    role: 'Operations Associate',
    companyType: 'Bengaluru SaaS Team',
    imagePath: '/src/assets/images/story_nandhini_1797593485119.jpg',
    before: 'Felt nervous speaking in English on phone interviews and struggled to explain a 1-year career gap.',
    change: 'Joined weekly Business English sessions, rewrote her LinkedIn story, and practiced gap-explanation scripts.',
    outcome: 'Cleared 3 interview rounds calmly and joined a Bengaluru SaaS operations team.',
    quote:
      'My biggest fear was speaking English on Zoom calls. The weekly Business English exercises and round-by-round mock feedback gave me calm sentences I could actually use without sounding memorized.',
  },
  {
    id: 'vigneshwaran',
    name: 'Vigneshwaran Murugesan',
    city: 'Trichy, Tamil Nadu',
    role: 'Associate Backend Engineer',
    companyType: 'Mid-MNC Tech Services',
    imagePath: '/src/assets/images/story_vigneshwaran_1797593487272.jpg',
    before: 'Wanted to switch from mechanical quality support into software engineering without a clear roadmap.',
    change: 'Mapped transferable engineering skills, shipped 2 clean backend projects, and ran targeted LinkedIn outreach.',
    outcome: 'Earned 2 referrals through LinkedIn outreach and secured his domain-switch offer.',
    quote:
      'Switching domains felt impossible when everyone told me to just keep grinding coding questions. Hunt gave me a step-by-step weekly system—from LinkedIn outreach to mock panel reviews—until I signed.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Career Starter',
    priceLabel: 'Free',
    cadence: '₹0 · Instant Access',
    audience: 'For learners testing their current readiness before committing.',
    ctaLabel: 'Start Free Check-In',
    featured: false,
    highlights: [
      '5-question Career Readiness Score & roadmap',
      'Downloadable 18-point ATS Resume Checklist PDF',
      '15-min WhatsApp career direction check-in',
      'Sample LinkedIn headline formula',
    ],
  },
  {
    id: 'core',
    name: 'Hunt Core',
    priceLabel: '₹5,999',
    cadence: 'Learnings Till Achievement',
    audience: 'For graduates and job seekers ready to build strong career assets and English fluency.',
    ctaLabel: 'Enroll in Core on WhatsApp',
    featured: false,
    highlights: [
      'Phases 1 to 3 complete guided execution',
      'ATS Resume overhaul + LinkedIn profile optimization',
      'Portfolio blueprint + Role-targeted cover notes',
      'Structured Application Tracker + weekly Business English clinics',
    ],
  },
  {
    id: 'complete',
    name: 'Hunt Complete',
    priceLabel: '₹7,999',
    cadence: 'Full 5-Phase System · Till Achievement',
    audience: 'For serious candidates & domain switchers wanting 1-on-1 mock interviews until offer.',
    ctaLabel: 'Enroll in Complete on WhatsApp',
    featured: true,
    highlights: [
      'Everything in Hunt Core (Phases 1–3)',
      'Phase 4: LinkedIn outreach scripts & weekly networking targets',
      'Unlimited 1-on-1 Mock Interviews with round-by-round scorecards',
      'Phase 5: Skill milestone tracking & offer negotiation guidance',
    ],
  },
];

export const COMPARISON_ROWS = [
  { feature: 'Career Readiness Quiz & ATS Checklist PDF', free: true, core: true, complete: true },
  { feature: '1-on-1 Background & Goal Intake', free: false, core: true, complete: true },
  { feature: 'ATS-Friendly Resume Rewrite & Tailoring', free: false, core: true, complete: true },
  { feature: 'LinkedIn Profile & Portfolio Blueprint', free: false, core: true, complete: true },
  { feature: 'Application Tracker & Cover Note Kit', free: false, core: true, complete: true },
  { feature: 'Weekly Business English Classes & Feedback', free: false, core: true, complete: true },
  { feature: 'LinkedIn Outreach Scripts & Weekly Targets', free: false, core: false, complete: true },
  { feature: 'Mock Interviews + Round-by-Round Reviews', free: false, core: false, complete: true },
  { feature: 'Learnings Till Achievement Milestone Support', free: false, core: true, complete: true },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'freshers',
    question: 'Is Hunt suitable for fresh graduates with zero work experience?',
    answer:
      'Yes. Over half of our learners are fresh graduates or final-year students. In Phase 1, we turn your academic projects, internships, certifications, and practical strengths into a clean ATS-friendly resume and starter portfolio so recruiters take your application seriously.',
  },
  {
    id: 'guarantee',
    question: 'Do you guarantee a job?',
    answer:
      'No—we never make false "100% job guarantee" promises. Getting hired depends on both our system and your weekly effort. What we do commit to is Learnings Till Achievement: we keep guiding your resume, English practice, outreach, and mock interview improvements until you hit your milestones and land your role.',
  },
  {
    id: 'duration',
    question: 'How long does the program take?',
    answer:
      'Hunt follows a "Learnings Till Achievement" model rather than a rigid expiry clock. Most learners complete the core Foundation, Application setup, and first mock rounds in 6 to 10 weeks alongside college or work, and continue weekly practice until they secure an offer.',
  },
  {
    id: 'english',
    question: 'What if my spoken or written English is weak right now?',
    answer:
      'That is exactly why Business English is a dedicated phase inside Hunt, not an afterthought. You get weekly practical lessons on how to introduce yourself, write clean emails, and answer interview questions clearly—with supportive, specific feedback every week.',
  },
  {
    id: 'switch-domains',
    question: 'Can I switch domains (e.g., non-IT to tech, or operations to analytics)?',
    answer:
      'Yes. Phase 1 begins by auditing your existing background and transferable strengths, then mapping 2–3 realistic target roles in your desired domain. We help you build proof projects and rewrite your narrative so hiring managers understand why your transition makes sense.',
  },
  {
    id: 'non-metro',
    question: 'I am from a tier-2 or tier-3 city. Will this work for Mid-MNC hiring?',
    answer:
      'Yes. Many Hunt learners join from cities like Coimbatore, Madurai, Trichy, Salem, and Erode. Mid-MNC recruiters care about clear communication, ATS-readable resumes, verifiable proof of work, and referral visibility—all four are built into the 5 phases.',
  },
  {
    id: 'time-commitment',
    question: 'How many hours per week do I need if I am currently working or studying?',
    answer:
      'Around 3.5 to 4.5 focused hours per week across 4 short blocks (Monday targeting, Wednesday English clinic, Friday LinkedIn outreach, and Weekend mock review). Every session ends with clear, bite-sized next-step action items.',
  },
  {
    id: 'whatsapp-counselling',
    question: 'What happens when I click Book Free Counselling on WhatsApp?',
    answer:
      'You connect directly with the Hunt counselling desk on WhatsApp (+91 6374520633). We ask 3 quick questions about your current status and target role, review your readiness score if you took the quiz, and walk you through your best starting step—zero high-pressure sales calls.',
  },
  {
    id: 'core-vs-complete',
    question: 'Should I choose Hunt Core (₹5,999) or Hunt Complete (₹7,999)?',
    answer:
      'Choose Hunt Core (₹5,999) if you mainly need your ATS resume, LinkedIn profile, portfolio blueprint, application tracker, and weekly Business English practice. Choose Hunt Complete (₹7,999) if you also want LinkedIn referral outreach targets and unlimited 1-on-1 mock interviews with round-by-round scorecards until you land an offer.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'resume-ats',
    prompt: '1. How is your current resume structured?',
    phaseRef: 'Phase 01 · Foundation',
    options: [
      { label: 'Single-column ATS format tailored with quantified outcomes', points: 20, hint: 'Strong baseline' },
      { label: 'Standard template, but I send the exact same file everywhere', points: 10, hint: 'Needs role tailoring' },
      { label: 'Graphic / two-column template or not updated recently', points: 4, hint: 'ATS risk' },
    ],
  },
  {
    id: 'role-clarity',
    prompt: '2. How clearly defined are your target job roles?',
    phaseRef: 'Phase 02 · Targeted Applications',
    options: [
      { label: 'I target 2–3 specific roles matched to my strengths and track them', points: 20, hint: 'Focused pipeline' },
      { label: 'I have a rough idea, but I apply to almost anything open', points: 10, hint: 'Scattered effort' },
      { label: 'I am unsure which roles fit my background right now', points: 4, hint: 'Needs role mapping' },
    ],
  },
  {
    id: 'english-confidence',
    prompt: '3. How comfortable are you in spoken and written Business English?',
    phaseRef: 'Phase 03 · Business English',
    options: [
      { label: 'Comfortable explaining projects and writing clear emails', points: 20, hint: 'Interview ready' },
      { label: 'Good at writing, but I hesitate or rush while speaking in HR calls', points: 11, hint: 'Needs spoken drills' },
      { label: 'I avoid English calls and struggle to structure interview answers', points: 4, hint: 'Priority clinic focus' },
    ],
  },
  {
    id: 'linkedin-networking',
    prompt: '4. What does your LinkedIn & outreach routine look like?',
    phaseRef: 'Phase 04 · Networking',
    options: [
      { label: 'Optimized headline + portfolio, and I message hiring teams weekly', points: 20, hint: 'Inbound + outbound active' },
      { label: 'I have an account, but rarely update it or message recruiters', points: 10, hint: 'Missing referrals' },
      { label: 'My profile is incomplete or dormant', points: 4, hint: 'Invisible to search' },
    ],
  },
  {
    id: 'mock-practice',
    prompt: '5. How do you prepare for actual interview rounds?',
    phaseRef: 'Phase 04 & 05 · Mock Reviews',
    options: [
      { label: 'I run structured mock interviews and track specific feedback fixes', points: 20, hint: 'High offer readiness' },
      { label: 'I read common questions online the night before an interview', points: 10, hint: 'Unchecked blind spots' },
      { label: 'I mostly wing it and hope the questions are familiar', points: 4, hint: 'High anxiety risk' },
    ],
  },
];
