# Hunt by RareBreed University

Landing site for the Hunt 5-phase career readiness program (React 19 + Vite + Tailwind CSS 4).

## Run locally

    npm install
    npm run dev       # http://localhost:3000
    npm test          # unit tests for readiness score, lead validation, WhatsApp URL, PDF
    npm run lint      # type-check
    npm run build     # production build in dist/
    npm run preview

No API keys or backend are required. The lead form validates input, shows a personalised
3-step plan, and hands the lead off to WhatsApp (+91 6374520633) via a pre-filled message.
Contact details live in `src/data/huntData.ts`.
