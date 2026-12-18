import { useState } from 'react';
import { Calendar, Clock, MessageCircle, Quote } from 'lucide-react';
import { SUCCESS_STORIES, WEEKLY_SCHEDULE } from '../data/huntData';
import { buildWhatsAppUrl } from '../utils/careerLogic';

export function WeeklyCadenceAndStories() {
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const activeDay = WEEKLY_SCHEDULE[selectedDayIdx];

  const storiesWhatsAppUrl = buildWhatsAppUrl(
    'Hi Hunt team! I saw the learner stories and want to map a similar plan for my background.'
  );

  return (
    <section id="success-stories" className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* How a Week Looks */}
        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#0f6d82]">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Manageable Weekly Rhythm</span>
              </div>
              <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-[#0B192C] sm:text-3xl">
                How a week looks in Hunt
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Built around college classes or a full-time job. Follow four focused 45–60 minute
                blocks each week—with <strong>Learnings Till Achievement</strong> until you land
                your role.
              </p>

              <div className="mt-5 flex items-center gap-3 text-xs font-medium text-[#0B192C]">
                <Clock className="h-4 w-4 text-[#0f6d82] shrink-0" aria-hidden="true" />
                <span>~3.5 hours / week total · Self-paced + weekly mentor feedback</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="tablist" aria-label="Weekly schedule days">
                {WEEKLY_SCHEDULE.map((item, idx) => {
                  const isSelected = idx === selectedDayIdx;
                  return (
                    <button
                      key={item.day}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedDayIdx(idx)}
                      className={`rounded-xl border px-3 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#0f6d82] ${
                        isSelected
                          ? 'border-[#0f6d82] bg-[#0f6d82] text-white'
                          : 'border-slate-200 bg-white text-[#0B192C] hover:border-slate-300'
                      }`}
                    >
                      <div className="font-display text-sm font-bold">{item.day}</div>
                      <div
                        className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                          isSelected ? 'text-[#CBEFF5]' : 'text-slate-500'
                        }`}
                      >
                        {item.duration}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                key={activeDay.day}
                className="animate-reveal-up mt-4 rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#0B192C]">
                    {activeDay.day}: {activeDay.focus}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#0f6d82] tabular-nums">
                    {activeDay.duration}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{activeDay.activity}</p>
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-700">
                  <span className="font-semibold text-[#0B192C]">Weekly output:</span>{' '}
                  {activeDay.deliverable}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-wide text-[#0f6d82]">
                Learner Outcomes
              </div>
              <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
                Real learners from Tamil Nadu who fixed the process
              </h2>
              <p className="mt-3 text-base text-slate-600">
                From tier-2 campuses and career gaps to clear communication and Mid-MNC offers.
              </p>
            </div>

            <a
              href={storiesWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-[#0f6d82] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0b5364] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Discuss Your Background</span>
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SUCCESS_STORIES.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <img
                      src={story.imagePath}
                      alt={`${story.name}, ${story.role}`}
                      referrerPolicy="no-referrer"
                      className="h-16 w-16 shrink-0 rounded-full border border-slate-200 object-cover"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0B192C]">
                        {story.name}
                      </h3>
                      <div className="text-xs font-semibold text-[#0f6d82]">{story.role}</div>
                      <div className="text-xs text-slate-500">
                        {story.companyType} · {story.city}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 relative">
                    <Quote
                      className="h-5 w-5 text-slate-300 mb-2"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed text-slate-700">"{story.quote}"</p>
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs">
                  <div>
                    <span className="font-semibold text-slate-500">Before:</span>{' '}
                    <span className="text-slate-700">{story.before}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-500">What changed:</span>{' '}
                    <span className="text-slate-700">{story.change}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#0f6d82]">Outcome:</span>{' '}
                    <span className="font-semibold text-[#0B192C]">{story.outcome}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
