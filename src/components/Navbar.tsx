import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/careerLogic';

const NAV_LINKS = [
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#programs', label: 'Programs' },
  { href: '#success-stories', label: 'Success Stories' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const counsellingUrl = buildWhatsAppUrl(
    'Hi Hunt team! I visited the website and want to book my free career counselling session.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Hunt wordmark + RareBreed University brand lockup */}
        <a
          href="#top"
          aria-label="Hunt by RareBreed University home"
          className="inline-flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f6d82]"
        >
          <span className="font-display text-xl font-extrabold tracking-tight text-[#0B192C] whitespace-nowrap">
            Hunt
          </span>
          <span className="text-xs font-medium text-slate-400 select-none" aria-hidden="true">
            by
          </span>
          <img
            src="/src/assets/images/rarebreed_university_logo.svg"
            alt="RareBreed University"
            className="h-6 w-auto sm:h-7 object-contain shrink-0"
          />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-[#0B192C] hover:underline hover:underline-offset-8 decoration-[#0f6d82] decoration-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f6d82]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={counsellingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0f6d82] px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#0b5364] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C]"
          >
            Book Counselling
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B192C] md:hidden focus-visible:outline-2 focus-visible:outline-[#0f6d82]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B192C]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={counsellingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#0f6d82] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0b5364]"
            >
              Book Counselling on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
