import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, FileDown, MessageCircle, Play } from 'lucide-react';
import {
  HERO_IMAGE,
  MID_MNC_COMPANIES,
  PARENT_BRAND_URL,
  TRUST_METRICS,
} from '../data/huntData';
import { buildWhatsAppUrl } from '../utils/careerLogic';
import { CompanyLogoMark } from './CompanyLogoMark';

interface HeroSectionProps {
  onOpenChecklist: () => void;
}

const TRAJECTORY_STAGES = [
  { phase: '01', shortLabel: 'Resume', label: 'ATS Resume & LinkedIn', progress: 22, status: 'Done in Week 1–2' },
  { phase: '02', shortLabel: 'Targets', label: 'Targeted Mid-MNC Pipeline', progress: 46, status: 'Done in Week 3–4' },
  { phase: '03', shortLabel: 'English', label: 'Business English Fluency', progress: 68, status: 'Weekly Live Drills' },
  { phase: '04', shortLabel: 'Mocks', label: 'Mock Interviews & Referrals', progress: 88, status: 'Round-by-Round Fix' },
  { phase: '05', shortLabel: 'Offer', label: 'Job Offer & Milestones', progress: 100, status: 'Till Achievement' },
];

export function HeroSection({ onOpenChecklist }: HeroSectionProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const timer = window.setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % TRAJECTORY_STAGES.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const primaryWhatsAppUrl = buildWhatsAppUrl(
    'Hi RareBreed University! I want to join the Hunt career program and book my free counselling session.'
  );

  const activeStage = TRAJECTORY_STAGES[activeStageIdx];

  return (
    <section id="top" className="relative scroll-mt-20 overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC]">
      {/* Subtle geometric grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(11,25,44,0.08) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600">
                <a
                  href={PARENT_BRAND_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0B192C] hover:text-[#0f6d82] transition-colors"
                >
                  RareBreed University
                </a>
                <span aria-hidden="true">·</span>
                <span>5-Phase Career System</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span className="hidden sm:inline">Learnings Till Achievement</span>
              </div>

              <h1
                className="font-display text-balance font-extrabold tracking-tight text-[#0B192C]"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)', lineHeight: 1.08 }}
              >
                From Job Search to Job Offer: A Step-by-Step Career Program
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Sending resumes with no replies, hesitating on English interview calls, or unsure
                which roles actually fit? Hunt builds your ATS resume, LinkedIn, Business English,
                and interview composure—one confirmed milestone at a time.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={primaryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#0f6d82] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#0b5364] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Book Free Counselling</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#0B192C] transition-colors duration-150 hover:border-[#0f6d82] hover:text-[#0f6d82] hover:bg-slate-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0f6d82]"
                >
                  <Play className="h-4 w-4 text-[#0f6d82] shrink-0" aria-hidden="true" />
                  <span>See how it works</span>
                </a>
              </div>

              <div className="mt-3.5">
                <button
                  type="button"
                  onClick={onOpenChecklist}
                  className="inline-flex items-center gap-2 rounded-lg py-1 text-left text-sm font-semibold text-[#0B192C] underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#0f6d82] hover:decoration-[#0f6d82] sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0f6d82]"
                >
                  <FileDown className="h-4 w-4 shrink-0 text-[#0f6d82]" aria-hidden="true" />
                  <span>Download Free 18-Point ATS Resume Checklist PDF</span>
                </button>
              </div>
            </div>

            {/* Interactive Career Journey Motion Strip inside Hero */}
            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <span className="text-xs font-semibold text-[#0B192C]">
                  Interactive Program Progression
                </span>
                <span className="font-mono text-xs font-semibold text-[#0f6d82] tabular-nums">
                  Phase {activeStage.phase} of 05 · {activeStage.status}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-5 gap-1.5" role="tablist" aria-label="Hero journey preview">
                {TRAJECTORY_STAGES.map((stage, idx) => {
                  const isActive = idx === activeStageIdx;
                  return (
                    <button
                      key={stage.phase}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStageIdx(idx)}
                      className={`rounded-lg px-2 py-2 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#0f6d82] ${
                        isActive
                          ? 'bg-[#0f6d82] text-white'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <div className="font-mono text-[11px] font-semibold tabular-nums">
                        {stage.phase}
                      </div>
                      <div className="mt-0.5 text-[11px] font-medium whitespace-nowrap">
                        {stage.shortLabel}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-[#0f6d82] shrink-0" aria-hidden="true" />
                  <span className="font-medium">{activeStage.label}</span>
                </div>
                <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100 sm:w-48">
                  <div
                    className="h-full rounded-full bg-[#0f6d82] transition-all duration-300"
                    style={{ width: `${activeStage.progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual Column: Photography + Interactive Career Orbit SVG */}
          <div className="relative flex flex-col lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-[#0B192C] min-h-[340px]">
              <img
                src={HERO_IMAGE}
                alt="Confident young Indian professional reviewing a structured career roadmap on her laptop at a sunlit modern office"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[28%_center] lg:h-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/90 via-[#0B192C]/25 to-transparent"
              />

              {/* Live SVG Path Overlay showing structured route */}
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-[#0B192C]/90 p-4 text-white backdrop-blur-md">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium text-slate-300">
                      Targeted Mid-MNC Readiness Path
                    </div>
                    <div className="mt-0.5 font-display text-base font-bold">
                      Fresh Graduates · Switchers · Working Pros
                    </div>
                  </div>
                  <div className="font-mono text-xs font-semibold text-[#47C4D8] tabular-nums whitespace-nowrap">
                    {activeStage.progress}% Ready
                  </div>
                </div>

                {/* Animated SVG trajectory line */}
                <svg
                  viewBox="0 0 360 36"
                  className="mt-3 h-8 w-full"
                  aria-hidden="true"
                >
                  <line
                    x1="12"
                    y1="18"
                    x2="348"
                    y2="18"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="2"
                  />
                  <line
                    x1="12"
                    y1="18"
                    x2="348"
                    y2="18"
                    stroke="#47C4D8"
                    strokeWidth="2.5"
                    className="animate-dash-travel"
                  />
                  {[12, 96, 180, 264, 348].map((cx, i) => (
                    <g key={cx}>
                      <circle
                        cx={cx}
                        cy="18"
                        r={i <= activeStageIdx ? 6 : 4}
                        fill={i <= activeStageIdx ? '#0f6d82' : '#1E293B'}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Trust Strip below Hero Split */}
        <div className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-3 sm:divide-x sm:divide-slate-200">
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="sm:px-6 first:sm:pl-2 last:sm:pr-2">
              <div className="font-display text-3xl font-extrabold tracking-tight text-[#0B192C] tabular-nums sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#0f6d82]">{metric.label}</div>
              <div className="mt-0.5 text-xs text-slate-500">{metric.context}</div>
            </div>
          ))}
        </div>

        {/* Mid-MNC Target Company Logos Marquee & Grid */}
        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-wide text-slate-500">
              Built for interviews at leading Mid-MNCs & Indian product firms
            </p>
            <span className="text-xs text-slate-400">
              Any domain · Tech, Operations, Analytics, Finance & Support
            </span>
          </div>

          <div className="relative overflow-hidden py-1">
            <div className="flex w-max gap-4 animate-marquee">
              {[...MID_MNC_COMPANIES, ...MID_MNC_COMPANIES].map((company, idx) => (
                <CompanyLogoMark key={`${company.id}-${idx}`} company={company} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
