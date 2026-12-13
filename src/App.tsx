import { useState } from 'react';
import { AboutFounder } from './components/AboutFounder';
import { ArticleModal } from './components/ArticleModal';
import { ContactHospitality } from './components/ContactHospitality';
import { FaqSection } from './components/FaqSection';
import { FloatingConcierge } from './components/FloatingConcierge';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InstitutionalManifesto } from './components/InstitutionalManifesto';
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
    <div className="min-h-screen bg-[#F7F4EF] text-[#1A1615]">
      <Header />

      <main>
        <Hero />
        <AboutFounder />
        <InstitutionalManifesto />
        <PracticeAreas onSelectArea={setSelectedArea} />
        <ProcessMethod />
        <LegalContent onSelectArticle={setSelectedArticle} />
        <TestimonialsBand />
        <FaqSection />
        <ContactHospitality />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      <FloatingConcierge />

      <PracticeModal area={selectedArea} onClose={() => setSelectedArea(null)} />
      <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
