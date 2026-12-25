import React from 'react';

const stakeholderAnswers = [
  {
    role: 'CEO',
    question: 'Will this win us more specifications and bids?',
    answer:
      'The pilot is designed to answer this with your own data. We agree outcome KPIs with your sponsor before kickoff, then report against them at the readout.',
  },
  {
    role: 'CFO',
    question: 'What will it cost, when, and are there surprises?',
    answer:
      'The Founding Pilot is $9,500: 25 SKUs, 1 project, 30 days. After that, investment is a one-time catalog build, an annual platform fee and optional render packs. Project cost and subscription are shown separately, the pilot fee is credited in full to roll-out when you sign within 90 days of the readout, and founding customers receive a written price lock.',
  },
  {
    role: 'CRO and VP Sales',
    question: 'Will reps and agents actually use it?',
    answer:
      'Approvers and viewers are priced low or free, so agents and reps can join without a licence debate. Shared rooms let a designer and a specifier review the same lit space together.',
  },
  {
    role: 'CMO and Digital',
    question: 'Does it fit our site, brand and assets?',
    answer:
      'Spaces365 embeds in your existing web experience and you own 100% of your twins. Your catalog, your brand, your data.',
  },
  {
    role: 'CIO and Security',
    question: 'Is a young vendor safe, and what about lock-in?',
    answer:
      'Single sign-on, data privacy controls and IFC export are standard, and exit terms are written into the agreement. Your twins stay portable.',
  },
  {
    role: 'COO and Procurement',
    question: 'What about contract, timeline and support?',
    answer:
      'A mutual NDA comes first. The pilot runs on a fixed timeline with a defined conversion window, and support is scoped into each stage.',
  },
];

export const PricingStakeholderFAQ: React.FC = () => {
  return (
    <section className="pricing-faq-section">
      <div className="pricing-container">
        <div className="pricing-section-head pricing-section-head--compact">
          <h2 className="pricing-heading">
            Answers for every seat at the table
          </h2>
        </div>

        <div className="pricing-faq-grid">
          {stakeholderAnswers.map((item) => (
            <article key={item.role} className="pricing-faq-card">
              <span className="pricing-pill pricing-pill--blush pricing-faq-pill">
                {item.role}
              </span>
              <h3 className="pricing-faq-question">{item.question}</h3>
              <p className="pricing-faq-answer">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
