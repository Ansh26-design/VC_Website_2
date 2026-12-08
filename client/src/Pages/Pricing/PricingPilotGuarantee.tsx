import React from 'react';

const pilotPillars = [
  {
    title: 'Priced and bounded.',
    description:
      'A fixed SKU, space and render scope with a hard end date.',
  },
  {
    title: 'Agreed before kickoff.',
    description:
      'Your KPIs and a named executive sponsor, set at the start and reviewed at the readout.',
  },
  {
    title: 'Founding customer terms.',
    description:
      'Price lock for the length we agree in writing, and a direct voice in the roadmap.',
  },
  {
    title: 'Yours to keep.',
    description:
      'You own 100% of your digital twins, with IFC export and a mutual NDA from day one.',
  },
];

export const PricingPilotGuarantee: React.FC = () => {
  return (
    <section className="pricing-pilot-section">
      <div className="pricing-container">
        <div className="pricing-pilot-outer-card">
          <div className="pricing-pilot-grid">
            {/* Left Column: Headline, Description, Giant 100% Stat */}
            <div className="pricing-pilot-left">
              <h2 className="pricing-pilot-title">
                The Founding Pilot is a
                <br className="pricing-pilot-br" /> down payment, not a cost
              </h2>

              <p className="pricing-pilot-desc">
                A scoped pilot proves value on your own fixtures. Sign within 90
                days of the readout and the full pilot fee is credited toward
                roll-out.
              </p>

              <div className="pricing-pilot-stat-block">
                <div className="pricing-pilot-stat">100%</div>
                <p className="pricing-pilot-stat-caption">
                  of the pilot fee credited to roll-out when signed within 90
                  days of readout.
                </p>
              </div>
            </div>

            {/* Right Column: 4 Stacked Pillar Cards */}
            <div className="pricing-pilot-right">
              {pilotPillars.map((pillar) => (
                <div key={pillar.title} className="pricing-pilot-item">
                  <div className="pricing-pilot-item-head">
                    <span className="pricing-pilot-dot" aria-hidden="true" />
                    <h3 className="pricing-pilot-item-title">{pillar.title}</h3>
                  </div>
                  <p className="pricing-pilot-item-desc">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
