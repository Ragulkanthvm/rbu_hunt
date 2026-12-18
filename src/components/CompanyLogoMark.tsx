import type { CompanyLogo } from '../data/huntData';

interface CompanyLogoMarkProps {
  company: CompanyLogo;
}

export function CompanyLogoMark({ company }: CompanyLogoMarkProps) {
  const renderIcon = () => {
    switch (company.id) {
      case 'zoho':
        return (
          <svg viewBox="0 0 36 24" className="h-6 w-9 shrink-0" aria-hidden="true">
            <rect x="1" y="3" width="8" height="18" rx="2" fill="#E11D48" />
            <rect x="10" y="3" width="8" height="18" rx="2" fill="#0284C7" />
            <rect x="19" y="3" width="8" height="18" rx="2" fill="#16A34A" />
            <rect x="28" y="3" width="7" height="18" rx="2" fill="#D97706" />
          </svg>
        );
      case 'freshworks':
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
            <path d="M14 2C20.627 2 26 7.373 26 14v10a2 2 0 0 1-2 2H14C7.373 26 2 20.627 2 14S7.373 2 14 2Z" fill="#059669" />
            <path d="M10 14.5l3 3 5.5-6" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        );
      case 'ltimindtree':
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
            <circle cx="14" cy="14" r="11" fill="#1D4ED8" />
            <path d="M9 18V10l5 4 5-4v8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        );
      case 'persistent':
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
            <polygon points="14,2 25,8.5 25,19.5 14,26 3,19.5 3,8.5" fill="#EA580C" />
            <circle cx="14" cy="14" r="4" fill="#FFFFFF" />
          </svg>
        );
      case 'mphasis':
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
            <rect x="3" y="4" width="22" height="20" rx="4" fill="#0B192C" />
            <path d="M8 18V10l6 5 6-5v8" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        );
      case 'hexaware':
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
            <polygon points="14,2 25,14 14,26 3,14" fill="#0284C7" />
            <rect x="10" y="10" width="8" height="8" rx="1" fill="#FFFFFF" />
          </svg>
        );
      case 'coforge':
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
            <circle cx="14" cy="14" r="11" fill="#D97706" />
            <path d="M17.5 10.5A5 5 0 1 0 17.5 17.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
            <rect x="3" y="3" width="22" height="22" rx="6" fill="#EA580C" />
            <path d="M9 14h10M14 9v10" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        );
    }
  };

  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 transition-transform duration-150 hover:-translate-y-0.5">
      {renderIcon()}
      <div className="leading-tight">
        <div className="font-display text-sm font-bold text-[#0B192C] whitespace-nowrap">
          {company.name}
        </div>
        <div className="text-[11px] text-slate-500 whitespace-nowrap">{company.sector}</div>
      </div>
    </div>
  );
}
