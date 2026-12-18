import { useState } from 'react';
import {
  CheckCircle2,
  FileDown,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/huntData';
import { buildWhatsAppUrl, calculateReadinessScore } from '../utils/careerLogic';

interface CareerReadinessQuizProps {
  onOpenChecklist: () => void;
}

export function CareerReadinessQuiz({ onOpenChecklist }: CareerReadinessQuizProps) {
  const [answers, setAnswers] = useState<Record<string, { points: number; phaseRef: string; label: string }>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUIZ_QUESTIONS.length;

  const handleSelectOption = (option: { label: string; points: number }) => {
    const updated = {
      ...answers,
      [currentQuestion.id]: {
        points: option.points,
        phaseRef: currentQuestion.phaseRef,
        label: option.label,
      },
    };
    setAnswers(updated);

    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIdx(0);
    setShowResult(false);
  };

  const result = calculateReadinessScore(answers);
  const quizWhatsAppUrl = buildWhatsAppUrl(
    `Hi Hunt team! I scored ${result.score}/100 (${result.band}) on the Career Readiness Quiz. My priority gap is ${result.priorityPhase}. I would like to book my free counselling call.`
  );

  return (
    <section id="readiness-quiz" className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-[#0B192C] p-6 text-white sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#47C4D8]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Free 60-Second Diagnostic</span>
              </div>
              <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
                Career Readiness Quiz
              </h2>
            </div>

            <div className="font-mono text-xs text-slate-300 tabular-nums">
              {showResult
                ? 'Score Calculated'
                : `Question ${currentIdx + 1} of ${QUIZ_QUESTIONS.length}`}
            </div>
          </div>

          {!showResult ? (
            <div className="mt-6">
              {/* Progress bar */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#0f6d82] transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              <div className="mt-6">
                <div className="text-xs font-medium text-[#47C4D8]">
                  {currentQuestion.phaseRef}
                </div>
                <h3 className="font-display mt-1 text-xl font-bold text-white sm:text-2xl">
                  {currentQuestion.prompt}
                </h3>

                <div className="mt-5 space-y-3">
                  {currentQuestion.options.map((option) => {
                    const isPicked = answers[currentQuestion.id]?.label === option.label;
                    return (
                      <button
                        key={option.label}
                        type="button"
                        onClick={() => handleSelectOption(option)}
                        className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#47C4D8] ${
                          isPicked
                            ? 'border-[#47C4D8] bg-[#0f6d82]/40 text-white'
                            : 'border-white/15 bg-white/5 text-slate-200 hover:border-white/35 hover:bg-white/10'
                        }`}
                      >
                        <span className="text-sm font-medium">{option.label}</span>
                        <span className="font-mono text-xs text-slate-400 whitespace-nowrap shrink-0">
                          {option.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white disabled:opacity-40"
                >
                  Previous
                </button>

                {allAnswered && (
                  <button
                    type="button"
                    onClick={() => setShowResult(true)}
                    className="rounded-lg bg-[#0f6d82] px-4 py-2 text-xs font-semibold text-white hover:bg-[#13859e]"
                  >
                    View My Readiness Score
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="animate-reveal-up mt-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="rounded-xl border border-white/15 bg-white/5 p-5 text-center md:col-span-4">
                  <div className="text-xs font-semibold text-[#47C4D8]">Readiness Score</div>
                  <div className="font-display mt-2 text-5xl font-extrabold text-white tabular-nums">
                    {result.score}
                    <span className="text-xl text-slate-400">/100</span>
                  </div>
                  <div className="mt-2 font-display text-base font-bold text-[#47C4D8]">
                    {result.band}
                  </div>
                  <div className="mt-2 text-xs text-slate-300">
                    Top priority: {result.priorityPhase}
                  </div>
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-display text-xl font-bold text-white">{result.headline}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{result.summary}</p>

                  <div className="mt-4">
                    <div className="text-xs font-semibold text-[#47C4D8]">
                      Your Immediate Next-Step Action Items
                    </div>
                    <ul className="mt-2 space-y-2">
                      {result.actionItems.map((action) => (
                        <li key={action} className="flex items-start gap-2 text-xs text-slate-200">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#47C4D8]"
                            aria-hidden="true"
                          />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={quizWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0f6d82] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#13859e] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Send Score & Book Call on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenChecklist}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 whitespace-nowrap"
                  >
                    <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Download ATS Checklist PDF</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Retake Quiz</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
