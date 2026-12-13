import { useState } from 'react';
import { AboutFounder } from './components/AboutFounder';
import { ArticleModal } from './components/ArticleModal';
import { CaseTriage } from './components/CaseTriage';
import { ContactHospitality } from './components/ContactHospitality';
import { FaqSection } from './components/FaqSection';
import { FloatingConcierge } from './components/FloatingConcierge';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalContent } from './components/LegalContent';
import { PracticeAreas } from './components/PracticeAreas';
import { PracticeModal } from './components/PracticeModal';
import { PrivacyModal } from './components/PrivacyModal';
import { ProcessMethod } from './components/ProcessMethod';
import { TestimonialsBand } from './components/TestimonialsBand';
import type { LegalArticle, PracticeArea } from './data/siteContent';

export default function App() {
  const [selectedArea, setSelectedArea] = useState<PracticeArea | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<LegalArticle | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F1EA] text-[#14202C]">
      <Header />

      <main>
        <Hero />
        <TestimonialsBand />
        <PracticeAreas onSelectArea={setSelectedArea} />
        <CaseTriage />
        <AboutFounder />
        <ProcessMethod />
        <LegalContent onSelectArticle={setSelectedArticle} />
        <ContactHospitality />
        <FaqSection />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      <FloatingConcierge />

      <PracticeModal area={selectedArea} onClose={() => setSelectedArea(null)} />
      <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
