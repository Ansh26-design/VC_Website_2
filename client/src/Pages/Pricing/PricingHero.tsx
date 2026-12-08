import React from 'react';
import { logAnalyticsEvent } from '../../GoogeAnalytics';

const investmentItems = [
  {
    label: 'Catalog build, scoped to your SKU band',
    badge: 'One-time',
  },
  {
    label: 'Platform, hosting, SSO and roles',
    badge: 'Annual',
  },
  {
    label: 'Render credits, with add-on packs',
    badge: 'As needed',
  },
];

export const PricingHero: React.FC = () => {
  const handleScrollToBriefing = () => {
    logAnalyticsEvent('button_click', {
      button_name: 'pricing_hero_book_briefing_btn',
      button_type: 'scroll_navigation',
      page_path: typeof window !== 'undefined' ? window.location.pathname : '/pricing',
    });
    const el = document.getElementById('executive-briefing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pricing-hero">
      <div className="pricing-container">
        <div className="pricing-hero-grid">
          {/* Left Column: Headline, Description, Primary CTA */}
          <div className="pricing-hero-left">
            <h1 className="pricing-hero-title">
              Priced to your
              <br className="pricing-hero-br" /> catalog. Proven
              <br className="pricing-hero-br" /> before you scale.
            </h1>

            <p className="pricing-hero-desc">
              Spaces365 turns your lighting catalog into approved, specifiable
              lit spaces. See exactly how investment is built, what each stage
              delivers, and how pilot spend carries into roll-out, before your
              first conversation with us.
            </p>

            <button
              type="button"
              onClick={handleScrollToBriefing}
              className="pricing-cta-btn"
            >
              Book a 45-minute executive briefing
            </button>
          </div>

          {/* Right Column: How your investment is built */}
          <div className="pricing-hero-right">
            <div className="pricing-investment-card">
              <h2 className="pricing-investment-card-title">
                How your investment is built
              </h2>

              <div className="pricing-investment-rows">
                {investmentItems.map((item) => (
                  <div key={item.label} className="pricing-investment-row">
                    <span className="pricing-investment-label">
                      {item.label}
                    </span>
                    <span className="pricing-pill pricing-pill--neutral">
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pricing-investment-highlight">
                <span className="pricing-investment-highlight-label">
                  Pilot fee, credited in full to roll-out
                </span>
                <span className="pricing-pill pricing-pill--accent">
                  100% credit
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
