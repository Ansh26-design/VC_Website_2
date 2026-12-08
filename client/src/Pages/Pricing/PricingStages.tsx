import React, { useState } from 'react';
import { logAnalyticsEvent } from '../../GoogeAnalytics';

interface StageItem {
  id: string;
  stageLabel: string;
  name: string;
  skuRange: string;
  scope: string;
  timeline: string;
  terms: string;
  leadsTo: string;
}

const stages: StageItem[] = [
  {
    id: 'proof-twin',
    stageLabel: 'Stage 1',
    name: 'Proof Twin',
    skuRange: '1–3 hero SKUs',
    scope: '1–3 hero SKUs',
    timeline: '5–7 business days',
    terms: 'Complimentary for qualified top-25 accounts with an executive sponsor',
    leadsTo: 'A first lit space of your own fixture, ready to review.',
  },
  {
    id: 'founding-pilot',
    stageLabel: 'Stage 2',
    name: 'Founding Pilot',
    skuRange: '25–100 SKUs',
    scope: '25–100 SKUs with bounded spaces and render pack',
    timeline: '3–5 weeks',
    terms: 'Fixed pilot fee, 100% credited to roll-out when signed within 90 days of readout',
    leadsTo: 'KPI readout with your executive sponsor and a clear roll-out case.',
  },
  {
    id: 'core-catalog',
    stageLabel: 'Stage 3',
    name: 'Core Catalog',
    skuRange: '100–400 SKUs',
    scope: '100–400 SKUs across primary fixture families',
    timeline: '6–8 weeks',
    terms: 'One-time catalog build plus annual platform, SSO, roles and included credits',
    leadsTo: 'Live web embed and shared approval rooms across your sales network.',
  },
  {
    id: 'full-brand',
    stageLabel: 'Stage 4',
    name: 'Full Brand',
    skuRange: '400–1,000 SKUs',
    scope: '400–1,000 SKUs across your complete brand portfolio',
    timeline: '8–12 weeks (staged cadence)',
    terms: 'SKU-band catalog build plus annual platform with expanded space suite',
    leadsTo: 'Full-catalog digital showroom for reps, agents and specifiers.',
  },
  {
    id: 'global-enterprise',
    stageLabel: 'Stage 5',
    name: 'Global Enterprise',
    skuRange: '1,000+ SKUs',
    scope: '1,000+ SKUs, multi-brand catalogs and bespoke spaces',
    timeline: 'Phased enterprise sprints',
    terms: 'Custom multi-brand build, enterprise SLA and written price lock',
    leadsTo: 'Global roll-out across brands, regions and distribution channels.',
  },
];

export const PricingStages: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = stages[activeIndex];

  const handleSelectStage = (index: number) => {
    setActiveIndex(index);
    logAnalyticsEvent('button_click', {
      button_name: `pricing_stage_select_${stages[index].id}`,
      button_type: 'stage_tab',
      stage_name: stages[index].name,
      page_path: typeof window !== 'undefined' ? window.location.pathname : '/pricing',
    });
  };

  return (
    <section className="pricing-stages-section">
      <div className="pricing-container">
        <div className="pricing-section-head">
          <h2 className="pricing-heading">
            <span className="pricing-accent-text">Five stages,</span> from first
            proof to global roll-out
          </h2>
          <p className="pricing-subheading">
            Your SKU count decides the stage. Every stage states its scope, its
            timeline and what it leads to, so your team can plan and defend the
            decision.
          </p>
        </div>

        {/* 5 Stage Selector Cards */}
        <div
          className="pricing-stages-tabs"
          role="tablist"
          aria-label="Roll-out stages"
        >
          {stages.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`stage-panel-${stage.id}`}
                id={`stage-tab-${stage.id}`}
                onClick={() => handleSelectStage(idx)}
                className={`pricing-stage-tab ${isActive ? 'is-active' : ''}`}
              >
                <span className="pricing-stage-tab-eyebrow">
                  {stage.stageLabel}
                </span>
                <span className="pricing-stage-tab-name">{stage.name}</span>
                <span className="pricing-stage-tab-sku">{stage.skuRange}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Details Panel */}
        <div
          className="pricing-stage-detail-card"
          role="tabpanel"
          id={`stage-panel-${activeStage.id}`}
          aria-labelledby={`stage-tab-${activeStage.id}`}
        >
          <div className="pricing-stage-detail-header">
            <h3 className="pricing-stage-detail-title">{activeStage.name}</h3>
            <span className="pricing-stage-detail-counter">
              Stage {activeIndex + 1} of {stages.length}
            </span>
          </div>

          <div className="pricing-stage-detail-grid">
            <div className="pricing-stage-detail-col">
              <span className="pricing-stage-detail-label">Scope</span>
              <p className="pricing-stage-detail-value">{activeStage.scope}</p>
            </div>

            <div className="pricing-stage-detail-col">
              <span className="pricing-stage-detail-label">Timeline</span>
              <p className="pricing-stage-detail-value">
                {activeStage.timeline}
              </p>
            </div>

            <div className="pricing-stage-detail-col">
              <span className="pricing-stage-detail-label">Terms</span>
              <p className="pricing-stage-detail-value">{activeStage.terms}</p>
            </div>

            <div className="pricing-stage-detail-col">
              <span className="pricing-stage-detail-label">
                What it leads to
              </span>
              <p className="pricing-stage-detail-value">
                {activeStage.leadsTo}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
