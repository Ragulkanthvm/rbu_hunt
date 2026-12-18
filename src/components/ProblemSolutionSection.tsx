import { useState } from 'react';
import { ArrowRight, AlertCircle, CheckCircle2, Layers } from 'lucide-react';
import { PAIN_POINTS, WORKSPACE_IMAGE } from '../data/huntData';

export function ProblemSolutionSection() {
  const [selectedPainId, setSelectedPainId] = useState(PAIN_POINTS[0].id);
  const activePain = PAIN_POINTS.find((p) => p.id === selectedPainId) ?? PAIN_POINTS[0];

  return (
    <section className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Problem Section: "Does this sound familiar?" */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="text-xs font-semibold tracking-wide text-[#0f6d82]">
              The Real Bottleneck
            </div>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
              Does this sound familiar?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Most capable graduates and professionals are not rejected for lack of effort. They get
              stuck because nobody connects resume, English, outreach, and mock practice into one
              clear order.
            </p>

            {/* Interactive Diagnosis Card */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-[#0B192C] p-6 text-white">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
                <span>Why it happens</span>
                <span className="font-mono font-semibold text-[#47C4D8]">{activePain.fixPhase}</span>
              </div>
              <h3 className="font-display mt-2 text-xl font-bold text-white">
                {activePain.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{activePain.symptom}</p>
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="text-xs font-semibold text-[#47C4D8]">Root cause</div>
                <p className="mt-1 text-sm text-slate-100">{activePain.rootCause}</p>
              </div>
            </div>
          </div>

          {/* Clickable 5 Relatable Pain Points */}
          <div className="lg:col-span-7">
            <div className="space-y-3" role="listbox" aria-label="Common job search challenges">
              {PAIN_POINTS.map((pain, idx) => {
                const isSelected = pain.id === selectedPainId;
                return (
                  <button
                    key={pain.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedPainId(pain.id)}
                    className={`group flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#0f6d82] ${
                      isSelected
                        ? 'border-[#0f6d82] bg-[#F8FAFC]'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold tabular-nums transition-colors ${
                          isSelected
                            ? 'bg-[#0f6d82] text-white'
                            : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <div className="font-display text-base font-bold text-[#0B192C]">
                          {pain.title}
                        </div>
                        <div className="mt-1 text-sm text-slate-600">{pain.symptom}</div>
                      </div>
                    </div>
                    <AlertCircle
                      className={`mt-1 h-4 w-4 shrink-0 transition-colors ${
                        isSelected ? 'text-[#0f6d82]' : 'text-slate-300'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Solution Overview: One Complete System */}
        <div className="mt-16 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0f6d82]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>One Complete System, Not Scattered Advice</span>
              </div>
              <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-[#0B192C] sm:text-3xl">
                Random YouTube tips will not fix a broken pipeline. Sequence does.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Instead of guessing what to fix each week, Hunt walks you through five connected
                phases. You confirm every deliverable—resume, LinkedIn, English fluency, outreach,
                and mock interview score—before advancing to the next stage.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  'Background & strengths mapped first',
                  'Role-tailored applications, never spray-and-pray',
                  'Weekly Business English speaking & writing feedback',
                  'Learnings Till Achievement until you get hired',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm text-[#0B192C]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0f6d82]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f6d82] hover:text-[#0b5364] transition-colors"
                >
                  <span>Explore all 5 phases interactively</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white">
                <img
                  src={WORKSPACE_IMAGE}
                  alt="Organized career workstation with printed ATS resume, laptop LinkedIn profile, and weekly milestone notebook"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#0B192C]">
                    Structured Weekly System
                  </span>
                  <span>Resume · LinkedIn · Tracker · Spoken English · Mock Rounds</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
