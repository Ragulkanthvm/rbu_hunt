import { Check, Lock, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { COMPARISON_ROWS, PRICING_TIERS } from '../data/huntData';
import { buildWhatsAppUrl } from '../utils/careerLogic';

interface TrustAndPricingProps {
  onOpenQuiz: () => void;
}

export function TrustAndPricing({ onOpenQuiz }: TrustAndPricingProps) {
  return (
    <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Trust & Transparency Block */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#0f6d82]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Honest Expectations</span>
            </div>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-[#0B192C] sm:text-3xl">
              Transparency before you enroll
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              We want the right learners in Hunt—people ready to follow a proven system step by
              step, without false promises.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Who this is for / NOT for */}
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <h3 className="font-display text-base font-bold text-[#0B192C]">
                Who Hunt is built for
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>Freshers, non-metro graduates, & domain switchers wanting structure</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>Candidates willing to spend ~4 hrs/week practicing English & outreach</span>
                </li>
              </ul>

              <h4 className="font-display mt-5 text-sm font-bold text-slate-700">
                Who it is NOT for
              </h4>
              <ul className="mt-2 space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" aria-hidden="true" />
                  <span>Anyone looking for paid backdoor placements or fake experience letters</span>
                </li>
                <li className="flex items-start gap-2">
                  <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" aria-hidden="true" />
                  <span>Anyone unwilling to show up for mock rounds and rewrite drafts</span>
                </li>
              </ul>
            </div>

            {/* What we provide vs What depends on you */}
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <h3 className="font-display text-base font-bold text-[#0B192C]">
                Our Commitment vs. Your Effort
              </h3>
              <div className="mt-3 space-y-3 text-sm">
                <div>
                  <div className="text-xs font-semibold text-[#0f6d82]">What Hunt provides</div>
                  <p className="mt-1 text-slate-700">
                    ATS resume & LinkedIn overhaul, portfolio outline, weekly Business English
                    feedback, referral scripts, and mock interview scorecards until achievement.
                  </p>
                </div>
                <div className="border-t border-slate-200 pt-3">
                  <div className="text-xs font-semibold text-[#0B192C]">What depends on you</div>
                  <p className="mt-1 text-slate-600">
                    Completing weekly target applications, applying feedback after mock rounds, and
                    attending interviews honestly.
                  </p>
                </div>
              </div>
            </div>

            {/* Privacy & Data Safety */}
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-[#0B192C]" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-[#0B192C]">
                  Privacy & Data Safety
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Your resume, phone number, and mock interview recordings are used strictly for your
                mentoring sessions inside RareBreed University.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                We never sell student contact details to third-party marketing lists or spam you
                with unrelated course ads.
              </p>
            </div>
          </div>
        </div>

        {/* Pricing & Enrollment Options */}
        <div id="pricing" className="mt-16 scroll-mt-24">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wide text-[#0f6d82]">
              Program Enrollment
            </div>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
              Clear options. Learnings till achievement.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Start free with the Career Readiness Check-In, or enroll directly in the guided
              system that fits your stage.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => {
              const tierWhatsAppUrl = buildWhatsAppUrl(
                `Hi Hunt team! I want to get started with the "${tier.name}" (${tier.priceLabel}) option. Please share the next step.`
              );

              return (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                    tier.featured
                      ? 'border-[#0B192C] bg-[#0B192C] text-white'
                      : 'border-slate-200 bg-white text-[#0B192C]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold">{tier.name}</h3>
                      <span
                        className={`text-xs font-semibold ${
                          tier.featured ? 'text-[#47C4D8]' : 'text-slate-500'
                        }`}
                      >
                        {tier.cadence}
                      </span>
                    </div>

                    <div className="mt-4 font-display text-4xl font-extrabold tracking-tight tabular-nums">
                      {tier.priceLabel}
                    </div>
                    <p
                      className={`mt-2 text-sm ${
                        tier.featured ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {tier.audience}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-current/10 pt-5">
                      {tier.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              tier.featured ? 'text-[#47C4D8]' : 'text-[#0f6d82]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className={tier.featured ? 'text-slate-100' : 'text-slate-700'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    {tier.id === 'free' ? (
                      <button
                        type="button"
                        onClick={onOpenQuiz}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0f6d82] bg-white px-5 py-3.5 text-sm font-semibold text-[#0f6d82] transition-colors hover:bg-[#0f6d82] hover:text-white focus-visible:outline-2 focus-visible:outline-[#0f6d82]"
                      >
                        <span>{tier.ctaLabel}</span>
                      </button>
                    ) : (
                      <a
                        href={tierWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#47C4D8] ${
                          tier.featured
                            ? 'bg-[#0f6d82] text-white hover:bg-[#13859e]'
                            : 'bg-[#0f6d82] text-white hover:bg-[#0b5364]'
                        }`}
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{tier.ctaLabel}</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Comparison Table */}
          <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-4">Program Feature</th>
                  <th className="px-5 py-4 text-center tabular-nums">Starter (Free)</th>
                  <th className="px-5 py-4 text-center tabular-nums">Core (₹5,999)</th>
                  <th className="px-5 py-4 text-center text-[#0B192C] tabular-nums">
                    Complete (₹7,999)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-medium text-[#0B192C]">{row.feature}</td>
                    <td className="px-5 py-3.5 text-center">
                      {row.free ? (
                        <Check
                          className="mx-auto h-4 w-4 text-emerald-600"
                          aria-label="Included in Starter"
                        />
                      ) : (
                        <span className="text-slate-300" aria-label="Not included">
                          —
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      {row.core ? (
                        <Check
                          className="mx-auto h-4 w-4 text-emerald-600"
                          aria-label="Included in Core"
                        />
                      ) : (
                        <span className="text-slate-300" aria-label="Not included">
                          —
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-center bg-[#0B192C]/[0.02]">
                      {row.complete ? (
                        <Check
                          className="mx-auto h-4 w-4 text-[#0f6d82]"
                          aria-label="Included in Complete"
                        />
                      ) : (
                        <span className="text-slate-300" aria-label="Not included">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
