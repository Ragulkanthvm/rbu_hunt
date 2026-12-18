import { useState } from 'react';
import {
  ArrowRight,
  Check,
  FileCheck2,
  FileDown,
  Globe,
  Kanban,
  MessageSquareText,
  Mic,
  UserCheck,
  X,
} from 'lucide-react';
import { BEFORE_AFTER_ITEMS, DELIVERABLES } from '../data/huntData';

interface DeliverablesAndBeforeAfterProps {
  onOpenChecklist: () => void;
}

export function DeliverablesAndBeforeAfter({
  onOpenChecklist,
}: DeliverablesAndBeforeAfterProps) {
  const [activeTab, setActiveTab] = useState<'resume' | 'linkedin' | 'confidence'>('resume');
  const activeComparison =
    BEFORE_AFTER_ITEMS.find((item) => item.id === activeTab) ?? BEFORE_AFTER_ITEMS[0];

  const getDeliverableIcon = (id: string) => {
    switch (id) {
      case 'ats-resume':
        return FileCheck2;
      case 'linkedin-profile':
        return UserCheck;
      case 'portfolio-outline':
        return Globe;
      case 'app-tracker':
        return Kanban;
      case 'business-english':
        return MessageSquareText;
      default:
        return Mic;
    }
  };

  return (
    <section id="programs" className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* What You Get: Asymmetric Deliverable Bento */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wide text-[#0f6d82]">
              Tangible Career Assets
            </div>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
              What you walk away with
            </h2>
            <p className="mt-3 text-base text-slate-600">
              No vague lectures. Every phase ends with real documents, scripts, and feedback logs
              you own and reuse.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenChecklist}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[#0f6d82] bg-[#0f6d82] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0b5364] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0f6d82]"
          >
            <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Preview Free Resume Checklist PDF</span>
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
          {DELIVERABLES.map((item, idx) => {
            const Icon = getDeliverableIcon(item.id);
            const spanClass =
              idx === 0 || idx === 5 ? 'md:col-span-6' : 'md:col-span-6 lg:col-span-3';
            return (
              <div
                key={item.id}
                className={`${spanClass} flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>{item.phase}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#0f6d82]">{item.metricBadge}</span>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0f6d82] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B192C] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3 text-xs font-semibold text-[#0B192C]">
                  Deliverable: <span className="font-normal text-slate-600">{item.artifactName}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Before & After Transformation Comparator */}
        <div className="mt-16 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold tracking-wide text-[#0f6d82]">
                Measurable Transformation
              </div>
              <h2 className="font-display mt-1 text-balance text-2xl font-bold tracking-tight text-[#0B192C] sm:text-3xl">
                Before Hunt vs. After Hunt
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
              role="tablist"
              aria-label="Before and After transformation areas"
            >
              {BEFORE_AFTER_ITEMS.map((item) => {
                const isActive = item.id === activeTab;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(item.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0f6d82] ${
                      isActive
                        ? 'bg-[#0f6d82] text-white'
                        : 'text-slate-600 hover:text-[#0B192C]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeComparison.id}
            className="animate-reveal-up mt-6 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {/* Before Column */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-500">Before</span>
                <span className="font-mono text-xs font-semibold text-rose-700 tabular-nums">
                  {activeComparison.beforeMetric}
                </span>
              </div>
              <h3 className="font-display mt-2 text-lg font-bold text-[#0B192C]">
                {activeComparison.beforeTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {activeComparison.beforePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After Column */}
            <div className="rounded-xl border border-[#0B192C] bg-[#0B192C] p-6 text-white">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#47C4D8]">After Hunt</span>
                <span className="font-mono text-xs font-semibold text-emerald-300 tabular-nums">
                  {activeComparison.afterMetric}
                </span>
              </div>
              <h3 className="font-display mt-2 text-lg font-bold text-white">
                {activeComparison.afterTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {activeComparison.afterPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#47C4D8]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-white/10">
                <a
                  href="#readiness-quiz"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#47C4D8] hover:text-white transition-colors"
                >
                  <span>Check where you stand right now</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
