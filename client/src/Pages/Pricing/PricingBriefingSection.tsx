import React from 'react';
import BriefingForm from '../../Components/BriefingForm/BriefingForm';

const briefingSteps = [
  {
    step: 1,
    text: 'Tell us who you are and pick a weekday time. No catalog upload.',
  },
  {
    step: 2,
    text: 'We confirm your briefing time and prepare a first view of your SKU band.',
  },
  {
    step: 3,
    text: 'You leave with a recommended stage, a scope and the terms in writing.',
  },
];

/** Pricing page briefing: same form, fields, labels and submit label as /book-demo. */
export const PricingBriefingSection: React.FC = () => (
  <section id="executive-briefing" className="pricing-briefing-section">
    <div className="pricing-container">
      <div className="pricing-briefing-grid">
        {/* Left Column: Heading, Description, 3-Step Vertical Stepper */}
        <div className="pricing-briefing-left">
          <h2 className="pricing-briefing-title">
            Book a <span style={{ whiteSpace: 'nowrap' }}>30-min</span> briefing
          </h2>

          <p className="pricing-briefing-desc">
            We review your catalog ahead of time, so the conversation is about your numbers, not a demo script.
          </p>

          <ol className="pricing-briefing-steps">
            {briefingSteps.map((item, idx) => (
              <li key={item.step} className="pricing-briefing-step">
                <div className="pricing-step-track" aria-hidden="true">
                  <span className="pricing-step-badge">{item.step}</span>
                  {idx < briefingSteps.length - 1 && <span className="pricing-step-line" />}
                </div>
                <p className="pricing-step-text">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Right Column: the shared briefing form */}
        <div className="pricing-briefing-right">
          <div className="pricing-briefing-card">
            <BriefingForm source="pricing" />
          </div>
        </div>
      </div>
    </div>
  </section>
);
