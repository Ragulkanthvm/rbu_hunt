import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { FivePhaseJourney } from './components/FivePhaseJourney';
import { DeliverablesAndBeforeAfter } from './components/DeliverablesAndBeforeAfter';
import { WeeklyCadenceAndStories } from './components/WeeklyCadenceAndStories';
import { TrustAndPricing } from './components/TrustAndPricing';
import { CareerReadinessQuiz } from './components/CareerReadinessQuiz';
import { FaqAndFinalCta } from './components/FaqAndFinalCta';
import { ChecklistModal } from './components/ChecklistModal';

export default function App() {
  const [checklistOpen, setChecklistOpen] = useState(false);

  const scrollToQuiz = () => {
    const el = document.getElementById('readiness-quiz');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B192C]">
      <Navbar />

      <main>
        <HeroSection onOpenChecklist={() => setChecklistOpen(true)} />
        <ProblemSolutionSection />
        <FivePhaseJourney />
        <DeliverablesAndBeforeAfter onOpenChecklist={() => setChecklistOpen(true)} />
        <WeeklyCadenceAndStories />
        <TrustAndPricing onOpenQuiz={scrollToQuiz} />
        <CareerReadinessQuiz onOpenChecklist={() => setChecklistOpen(true)} />
        <FaqAndFinalCta onOpenChecklist={() => setChecklistOpen(true)} />
      </main>

      <ChecklistModal open={checklistOpen} onClose={() => setChecklistOpen(false)} />
    </div>
  );
}
