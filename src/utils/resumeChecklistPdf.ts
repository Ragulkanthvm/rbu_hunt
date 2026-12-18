export interface ChecklistSection {
  title: string;
  items: string[];
}

export const ATS_CHECKLIST_SECTIONS: ChecklistSection[] = [
  {
    title: '01. ATS Structure & Parsing Hygiene',
    items: [
      'Use a clean single-column layout (never two-column tables or graphics bars).',
      'Export as a text-selectable PDF (never a scanned image or flattened Canva export).',
      'Stick to standard section titles: Summary, Skills, Experience, Projects, Education.',
      'Keep contact info in the body header (not inside Word headers/footers that parsers skip).',
      'Avoid skill-rating stars, progress bars, or percentage meters.',
    ],
  },
  {
    title: '02. Keyword & Role Tailoring',
    items: [
      'Mirror 8 to 12 exact hard-skill keywords from the target Mid-MNC job description.',
      'Lead your Summary with target role + years/domain + top 3 proven tools.',
      'Start every bullet with a strong action verb (Built, Automated, Reduced, Analyzed).',
      'Add measurable proof where possible (time saved, accuracy %, volume handled).',
      'Save a customized version per role: FirstName_LastName_TargetRole.pdf.',
    ],
  },
  {
    title: '03. LinkedIn & Portfolio Alignment',
    items: [
      'Match your LinkedIn Headline to your target role + core stack (not "Looking for job").',
      'Add 2 to 3 live proof artifacts in LinkedIn Featured (GitHub, Case Study, Sheet, Deck).',
      'Include your clean LinkedIn URL and portfolio link right below your name on the resume.',
      'Proofread aloud once to catch clunky phrasing before sending.',
    ],
  },
  {
    title: '04. Next-Step Action Plan (Hunt by RareBreed University)',
    items: [
      'Shortlist 5 roles matching 70%+ of your skills and log them in an Application Tracker.',
      'Practice a 75-second spoken self-introduction in calm Business English.',
      'Message +91 6374520633 on WhatsApp for your free 15-minute resume & roadmap review.',
      'Visit https://www.rarebreed-university.co.in/ to explore the 5-Phase Hunt Program.',
    ],
  },
];

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (char) => {
      if (char === '–' || char === '—') return '-';
      if (char === '’' || char === '‘') return "'";
      if (char === '“' || char === '”') return '"';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

/**
 * Generates a valid, clean 1-page PDF document in memory containing the
 * 18-point ATS Resume Checklist by Hunt (RareBreed University).
 */
export function buildResumeChecklistPdfBytes(): Uint8Array {
  const lines: { text: string; size: number; bold?: boolean; gapAfter?: number; indent?: number }[] = [
    { text: 'HUNT BY RAREBREED UNIVERSITY', size: 10, bold: true, gapAfter: 4 },
    { text: '18-Point ATS Resume & Career Launch Checklist', size: 18, bold: true, gapAfter: 6 },
    {
      text: 'Practical step-by-step audit before you submit your next Mid-MNC application.',
      size: 10,
      gapAfter: 14,
    },
  ];

  for (const section of ATS_CHECKLIST_SECTIONS) {
    lines.push({ text: section.title, size: 12, bold: true, gapAfter: 6 });
    for (const item of section.items) {
      lines.push({ text: `[ ] ${item}`, size: 9.5, gapAfter: 5, indent: 10 });
    }
    lines.push({ text: '', size: 6, gapAfter: 4 });
  }

  lines.push({
    text: 'Need 1-on-1 feedback? WhatsApp +91 6374520633 | studentsupport@rarebreed-university.co.in',
    size: 9,
    bold: true,
    gapAfter: 0,
  });

  const streamCommands: string[] = [
    '0.043 0.098 0.173 rg',
    '40 755 515 2 re f',
  ];

  let y = 735;
  for (const line of lines) {
    if (line.text) {
      const fontKey = line.bold ? '/F2' : '/F1';
      const x = 40 + (line.indent ?? 0);
      if (line.bold) {
        streamCommands.push('0.043 0.098 0.173 rg');
      } else {
        streamCommands.push('0.200 0.255 0.333 rg');
      }
      streamCommands.push(`BT ${fontKey} ${line.size} Tf ${x} ${y} Td (${escapePdfText(line.text)}) Tj ET`);
    }
    y -= line.size + (line.gapAfter ?? 4);
  }

  const contentStream = streamCommands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return new TextEncoder().encode(pdf);
}

export function downloadResumeChecklistPdf(): void {
  const bytes = buildResumeChecklistPdfBytes();
  const arrayBuffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Hunt-ATS-Resume-Checklist.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
