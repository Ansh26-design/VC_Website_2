import React from 'react';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import { PricingHero } from './PricingHero';
import { PricingStages } from './PricingStages';
import { PricingDrivers } from './PricingDrivers';
import { PricingPilotGuarantee } from './PricingPilotGuarantee';
import { PricingStakeholderFAQ } from './PricingStakeholderFAQ';
import { PricingBriefingSection } from './PricingBriefingSection';
import './Pricing.css';

const PricePage: React.FC = () => {
  useDocumentMetadata(ROUTES_METADATA['/pricing']);

  return (
    <main className="pricing-page-wrapper">
      {/* 1. Hero Section & Investment Structure Card */}
      <PricingHero />

      {/* 2. Five Interactive Roll-Out Stages */}
      <PricingStages />

      {/* 3. Five Investment Drivers & Summary Cards */}
      <PricingDrivers />

      {/* 4. Founding Pilot 100% Credit Guarantee */}
      <PricingPilotGuarantee />

      {/* 5. Stakeholder Q&A Grid */}
      <PricingStakeholderFAQ />

      {/* 6. Book a 45-min briefing (shared form) */}
      <PricingBriefingSection />
    </main>
  );
};

export default PricePage;
