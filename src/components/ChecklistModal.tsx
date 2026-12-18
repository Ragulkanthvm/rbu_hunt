import { useState } from 'react';
import { CheckSquare, FileDown, MessageCircle, Square, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/careerLogic';
import {
  ATS_CHECKLIST_SECTIONS,
  downloadResumeChecklistPdf,
} from '../utils/resumeChecklistPdf';

interface ChecklistModalProps {
  open: boolean;
  onClose: () => void;
}

export function ChecklistModal({ open, onClose }: ChecklistModalProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [downloaded, setDownloaded] = useState(false);

  if (!open) return null;

  const totalCount = ATS_CHECKLIST_SECTIONS.reduce((sum, s) => sum + s.items.length, 0);
  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  const toggleItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDownload = () => {
    downloadResumeChecklistPdf();
    setDownloaded(true);
  };

  const reviewUrl = buildWhatsAppUrl(
    `Hi Hunt team! I just downloaded the 18-Point ATS Resume Checklist (${completedCount}/${totalCount} checked) and want a quick resume review.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B192C]/70 p-4 backdrop-blur-sm"
    >
      <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <div className="text-xs font-semibold text-[#0f6d82]">
              Free Lead Magnet · Hunt by RareBreed University
            </div>
            <h2 id="checklist-modal-title" className="font-display mt-0.5 text-xl font-bold text-[#0B192C]">
              18-Point ATS Resume & Launch Checklist
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume checklist modal"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#0B192C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-4 py-3 text-xs">
            <span className="font-medium text-slate-700">
              Self-audit your current resume or download the clean PDF copy.
            </span>
            <span className="font-mono font-semibold text-[#0f6d82] tabular-nums">
              {completedCount} / {totalCount} Checked
            </span>
          </div>

          {ATS_CHECKLIST_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="font-display text-sm font-bold text-[#0B192C]">{section.title}</h3>
              <div className="mt-2 space-y-2">
                {section.items.map((item) => {
                  const key = `${section.title}-${item}`;
                  const isChecked = !!checkedItems[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleItem(key)}
                      className="flex w-full items-start gap-2.5 rounded-lg border border-slate-200/80 px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50"
                    >
                      {isChecked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#0f6d82]" aria-hidden="true" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      )}
                      <span className={isChecked ? 'line-through text-slate-400' : ''}>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0f6d82] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b5364]"
          >
            <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{downloaded ? 'Downloaded! Click to Download Again' : 'Download PDF Checklist'}</span>
          </button>

          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#0f6d82] bg-white px-4 py-2.5 text-sm font-semibold text-[#0f6d82] hover:bg-[#0f6d82] hover:text-white transition-colors"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Get Free Review on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
