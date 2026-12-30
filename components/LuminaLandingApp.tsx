'use client';

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import BenefitsSection from './BenefitsSection';
import ServicesSection from './ServicesSection';
import ProcessSection from './ProcessSection';
import ProjectsSection from './ProjectsSection';
import SimulatorSection from './SimulatorSection';
import AboutSection from './AboutSection';
import TestimonialsSection from './TestimonialsSection';
import FaqSection from './FaqSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';
import PrivacyModal from './PrivacyModal';
import type { PropertyType } from './LuminaData';

export default function LuminaLandingApp() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [contactPropertyType, setContactPropertyType] =
    useState<PropertyType>('Residencial');
  const [contactBill, setContactBill] = useState('');

  const handleSelectService = (type: PropertyType) => {
    setContactPropertyType(type);
  };

  const handleRequestEvaluation = (data: {
    bill: string;
    propertyType: PropertyType;
  }) => {
    setContactPropertyType(data.propertyType);
    setContactBill(data.bill);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Navbar />

        <main className="flex-1">
          <HeroSection />
          <BenefitsSection />
          <ServicesSection onSelectService={handleSelectService} />
          <ProcessSection />
          <ProjectsSection />
          <SimulatorSection onRequestEvaluation={handleRequestEvaluation} />
          <AboutSection />
          <TestimonialsSection />
          <FaqSection />
          <ContactSection
            propertyType={contactPropertyType}
            onPropertyTypeChange={setContactPropertyType}
            bill={contactBill}
            onBillChange={setContactBill}
          />
        </main>

        <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
        <FloatingWhatsApp />
        <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      </div>
    </MotionConfig>
  );
}
