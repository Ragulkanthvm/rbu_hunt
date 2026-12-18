import { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Compass,
  FileText,
  MessageSquare,
  Target,
  TrendingUp,
} from 'lucide-react';
import { INTERVIEW_IMAGE, PROGRAM_PHASES } from '../data/huntData';

const TRACKER_SAMPLE = [
  { company: 'Zoho Corp', role: 'Support & Ops Analyst', status: 'Interview Scheduled' },
  { company: 'Freshworks', role: 'Associate Product Specialist', status: 'Referral Sent' },
  { company: 'LTIMindtree', role: 'Junior Data Associate', status: 'ATS Tailored' },
];

export function FivePhaseJourney() {
  const [activePhaseId, setActivePhaseId] = useState<number>(1);
  const [englishMode, setEnglishMode] = useState<'draft' | 'upgraded'>('upgraded');
  const [trackerRows, setTrackerRows] = useState(TRACKER_SAMPLE);

  const activePhase = PROGRAM_PHASES.find((p) => p.id === activePhaseId) ?? PROGRAM_PHASES[0];

  const getPhaseIcon = (id: number) => {
    switch (id) {
      case 1:
        return FileText;
      case 2:
        return Target;
      case 3:
        return MessageSquare;
      case 4:
        return Briefcase;
      default:
        return TrendingUp;
    }
  };

  const cycleTrackerStatus = (idx: number) => {
    const order = ['ATS Tailored', 'Referral Sent', 'Interview Scheduled', 'Offer Discussion'];
    setTrackerRows((prev) =>
      prev.map((row, i) => {
        if (i !== idx) return row;
        const nextIdx = (order.indexOf(row.status) + 1) % order.length;
        return { ...row, status: order[nextIdx] };
      })
    );
  };

  const renderPhaseInteractivePreview = () => {
    switch (activePhase.visualType) {
      case 'resume':
        return (
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="text-xs font-semibold text-[#0B192C]">
                Phase 01 Deliverable Preview · ATS Resume & LinkedIn
              </div>
              <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                ATS Parse: 94/100
              </span>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-lg bg-slate-50 p-3">
                <div className="font-semibold text-[#0B192C]">
                  Intake First: Background, Skills & Target Goal
                </div>
                <div className="mt-1 text-slate-600">
                  B.E. / B.Sc. / Career Switcher strengths mapped to clear target job titles.
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3">
                <div className="font-mono text-[11px] text-slate-500">
                  LINKEDIN HEADLINE FORMULA
                </div>
                <div className="mt-1 font-medium text-[#0B192C]">
                  Target Role | Core Tool 1, Tool 2, Tool 3 | Proven Outcome Project
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3">
                <div className="font-mono text-[11px] text-slate-500">
                  PORTFOLIO OUTLINE
                </div>
                <div className="mt-1 text-slate-700">
                  Project 1 (Problem + Metric) · Project 2 (Process / Code) · Live Link
                </div>
              </div>
            </div>
          </div>
        );

      case 'tracker':
        return (
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="text-xs font-semibold text-[#0B192C]">
                Interactive Application Tracker (Click status to cycle)
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                3 Active Roles
              </span>
            </div>
            <div className="mt-3 space-y-2.5">
              {trackerRows.map((row, idx) => (
                <div
                  key={row.company}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 px-3.5 py-2.5"
                >
                  <div>
                    <div className="text-xs font-bold text-[#0B192C]">{row.company}</div>
                    <div className="text-[11px] text-slate-500">{row.role}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => cycleTrackerStatus(idx)}
                    className="rounded-md bg-[#0f6d82] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#0b5364] focus-visible:outline-2 focus-visible:outline-[#0f6d82]"
                  >
                    {row.status}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'english':
        return (
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="text-xs font-semibold text-[#0B192C]">
                Weekly Business English Rewrite Drill
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setEnglishMode('draft')}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    englishMode === 'draft'
                      ? 'bg-white text-[#0B192C]'
                      : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  Common Draft
                </button>
                <button
                  type="button"
                  onClick={() => setEnglishMode('upgraded')}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    englishMode === 'upgraded'
                      ? 'bg-[#0B192C] text-white'
                      : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  Hunt Feedback
                </button>
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-[#0B192C]">
              {englishMode === 'draft' ? (
                <p className="text-slate-600">
                  "Sir actually I did one project in college on Excel and I am very hardworking and
                  looking for any good job in your company."
                </p>
              ) : (
                <p className="font-medium text-[#0B192C]">
                  "I built a sales tracking workbook in Excel that cut weekly reporting time by 35%.
                  I am looking to bring that same structured approach to your Operations team."
                </p>
              )}
            </div>
            <div className="mt-3 text-xs text-slate-500">
              {englishMode === 'draft'
                ? 'Feedback: Avoid "Sir actually" and vague claims. Lead with one concrete result.'
                : 'Result: Crisp, confident, 14 seconds spoken aloud with clear domain focus.'}
            </div>
          </div>
        );

      case 'interview':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img
              src={INTERVIEW_IMAGE}
              alt="One-on-one mock interview practice session with structured feedback notes"
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#0B192C]">
                <span>Round 2 Mock Review Scorecard</span>
                <span className="font-mono text-[#0f6d82] tabular-nums">Clarity +32% vs Round 1</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-600">
                Every mock round ends with specific answer fixes, LinkedIn referral targets for the
                week, and recorded pacing notes.
              </p>
            </div>
          </div>
        );

      default:
        return (
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="text-xs font-semibold text-[#0B192C]">
                Phase 05 Milestone Tracker · Learnings Till Achievement
              </div>
              <span className="font-mono text-xs font-semibold text-[#0f6d82] tabular-nums">
                5 / 5 Verified
              </span>
            </div>
            <div className="mt-4 space-y-2.5">
              {[
                'ATS Resume & Portfolio Signed Off',
                '20+ Targeted Mid-MNC Applications Logged',
                'Business English Spoken & Email Fluency Passed',
                '3+ Mock Interview Rounds Completed with Review',
                'Final Offer Review & First 90-Day Plan',
              ].map((milestone) => (
                <div key={milestone} className="flex items-center gap-2.5 text-xs text-[#0B192C]">
                  <CheckCircle2 className="h-4 w-4 text-[#0f6d82] shrink-0" aria-hidden="true" />
                  <span className="font-medium">{milestone}</span>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <section id="how-it-works" className="scroll-mt-20 border-b border-slate-200/80 bg-[#0B192C] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#47C4D8]">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>The 5-Phase Hunt Journey</span>
          </div>
          <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Every step confirmed before you move to the next
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Select any phase below to see what you actually build, practice, and walk away with.
          </p>
        </div>

        {/* Interactive 5-Phase Horizontal Stepper */}
        <div
          className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-5"
          role="tablist"
          aria-label="5-Phase Career Program Steps"
        >
          {PROGRAM_PHASES.map((phase) => {
            const Icon = getPhaseIcon(phase.id);
            const isActive = phase.id === activePhaseId;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePhaseId(phase.id)}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#47C4D8] ${
                  isActive
                    ? 'border-[#2d9cb3] bg-[#0f6d82] text-white'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    {phase.number}
                  </span>
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                </div>
                <div className="font-display mt-2 text-sm font-bold leading-snug">
                  {phase.shortTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Phase Detail + Interactive Deliverable Preview */}
        <div
          key={activePhase.id}
          className="animate-reveal-up mt-6 grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl font-bold text-white">{activePhase.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              {activePhase.subtitle}
            </p>

            <div className="mt-6">
              <div className="text-xs font-semibold tracking-wide text-[#47C4D8]">
                What you do in this phase
              </div>
              <ul className="mt-3 space-y-2.5">
                {activePhase.whatYouDo.map((step) => (
                  <li key={step} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#47C4D8]"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs font-semibold text-[#47C4D8]">What you walk away with</div>
              <p className="mt-1 text-sm font-medium text-white">{activePhase.walkAwayWith}</p>
              <p className="mt-2 text-xs text-slate-300">{activePhase.actionItem}</p>
            </div>
          </div>

          <div className="lg:col-span-6 text-[#0B192C]">
            {renderPhaseInteractivePreview()}
          </div>
        </div>
      </div>
    </section>
  );
}
