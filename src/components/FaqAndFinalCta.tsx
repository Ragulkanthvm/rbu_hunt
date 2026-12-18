import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileDown,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  LINKEDIN_URL,
  PARENT_BRAND_URL,
  SUPPORT_EMAIL,
} from '../data/huntData';
import {
  buildWhatsAppUrl,
  generateNextStepChecklist,
  validateLeadForm,
  type LeadFormErrors,
} from '../utils/careerLogic';

interface FaqAndFinalCtaProps {
  onOpenChecklist: () => void;
}

export function FaqAndFinalCta({ onOpenChecklist }: FaqAndFinalCtaProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('');
  const [goal, setGoal] = useState('');
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [submittedPlan, setSubmittedPlan] = useState<{
    actionItems: string[];
    whatsappUrl: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateLeadForm({ name, email, phone, status, goal });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const actionItems = generateNextStepChecklist(status, goal);
    const whatsappUrl = buildWhatsAppUrl(
      `Hi Hunt team! My name is ${name.trim()} (${status}). Email: ${email.trim()}, Phone: ${phone.trim()}. My goal: ${goal.trim()}. I want to start my step-by-step career plan.`
    );
    setSubmittedPlan({ actionItems, whatsappUrl });
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Hi RareBreed University! I have a question about the Hunt Career Program.'
  );

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <div className="text-xs font-semibold tracking-wide text-[#0f6d82]">
              Common Questions
            </div>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Clear, direct answers before you book your counselling call.
            </p>
          </div>

          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-[#0f6d82]"
                  >
                    <span className="font-display text-base font-bold text-[#0B192C] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0f6d82]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA & Lead Form */}
      <section id="enroll" className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 rounded-2xl border border-slate-200 bg-[#0B192C] p-6 text-white sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="text-xs font-semibold tracking-wide text-[#47C4D8]">
                Start Your First Milestone
              </div>
              <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Stop guessing your next move. Build your job-ready path today.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Share your current status and target role. You will receive an immediate 3-step
                action list and a direct WhatsApp link to our counselling team at +91 6374520633.
              </p>

              <div className="mt-6 space-y-2.5 text-sm text-slate-200">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#47C4D8] shrink-0" aria-hidden="true" />
                  <span>712+ learners guided · 2,000+ resumes built</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#47C4D8] shrink-0" aria-hidden="true" />
                  <span>Learnings Till Achievement across all 5 phases</span>
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onOpenChecklist}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download Free ATS Resume Checklist PDF</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {!submittedPlan ? (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl bg-white p-6 text-[#0B192C] sm:p-7"
                >
                  <h3 className="font-display text-xl font-bold text-[#0B192C]">
                    Request Your Free Career Roadmap & Counselling Call
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Takes 30 seconds. Your details stay private with RareBreed University.
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lead-name" className="block text-xs font-semibold text-[#0B192C]">
                        Full Name
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Karthikeyan S."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0f6d82] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="lead-email" className="block text-xs font-semibold text-[#0B192C]">
                        Email Address
                      </label>
                      <input
                        id="lead-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0f6d82] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="lead-phone" className="block text-xs font-semibold text-[#0B192C]">
                        WhatsApp / Phone Number
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0f6d82] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="lead-status" className="block text-xs font-semibold text-[#0B192C]">
                        Current Status
                      </label>
                      <select
                        id="lead-status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0f6d82] focus:outline-none"
                      >
                        <option value="">Select your current status</option>
                        <option value="Fresh Graduate">Fresh Graduate</option>
                        <option value="Final-Year Student">Final-Year Student</option>
                        <option value="Career Switcher">Career Switcher</option>
                        <option value="Working Professional">Working Professional</option>
                        <option value="Job Seeker (Career Gap)">Job Seeker (Career Gap)</option>
                      </select>
                      {errors.status && (
                        <p className="mt-1 text-xs text-rose-600">{errors.status}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="lead-goal" className="block text-xs font-semibold text-[#0B192C]">
                      Your Target Role or Career Goal
                    </label>
                    <input
                      id="lead-goal"
                      type="text"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="e.g. Junior Data Analyst, Java Developer, Operations Associate"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0f6d82] focus:outline-none"
                    />
                    {errors.goal && (
                      <p className="mt-1 text-xs text-rose-600">{errors.goal}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f6d82] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0b5364] focus-visible:outline-2 focus-visible:outline-[#0B192C]"
                  >
                    <span>Generate My Next-Step Plan & Continue to WhatsApp</span>
                  </button>
                </form>
              ) : (
                <div className="animate-reveal-up rounded-2xl bg-white p-6 text-[#0B192C] sm:p-7">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Profile Prepared for {name}</span>
                  </div>
                  <h3 className="font-display mt-2 text-xl font-bold text-[#0B192C]">
                    Your Next-Step Action Items
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {submittedPlan.actionItems.map((item, i) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <span className="mt-0.5 font-mono text-xs font-bold text-[#0f6d82] tabular-nums">
                          0{i + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={submittedPlan.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0f6d82] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0b5364]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Open WhatsApp with My Summary</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedPlan(null)}
                      className="rounded-xl border border-slate-200 px-4 py-3 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#0B192C] py-12 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="font-display text-xl font-extrabold text-white">
                Hunt <span className="font-normal text-slate-400">by RareBreed University</span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                A structured 5-phase career readiness system taking graduates, switchers, and
                professionals from unprepared to job-ready and hired.
              </p>
            </div>

            <div className="md:col-span-4">
              <div className="text-xs font-semibold tracking-wide text-white">Contact & Support</div>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#47C4D8] shrink-0" aria-hidden="true" />
                    <span>{SUPPORT_EMAIL}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#47C4D8] shrink-0" aria-hidden="true" />
                    <span>WhatsApp: +91 6374520633</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <div className="text-xs font-semibold tracking-wide text-white">Connect</div>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Linkedin className="h-4 w-4 text-[#47C4D8] shrink-0" aria-hidden="true" />
                    <span>RareBreed University on LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PARENT_BRAND_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 text-[#47C4D8] shrink-0" aria-hidden="true" />
                    <span>rarebreed-university.co.in</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <div>© {new Date().getFullYear()} RareBreed University. All rights reserved.</div>
            <div className="flex items-center gap-4">
              <a href="#how-it-works" className="hover:text-white">
                Program Phases
              </a>
              <a href="#pricing" className="hover:text-white">
                Enrollment
              </a>
              <a href="#faq" className="hover:text-white">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Compact WhatsApp Quick Enquiry Button (respects <=15% mobile sticky cap) */}
      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Hunt Counselling Desk"
        className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#0f6d82] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#0b5364] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C]"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    </>
  );
}
