import React from 'react';

const drivers = [
  {
    name: 'Catalog',
    description:
      'SKU bands and three complexity classes: Standard, Modular and Complex. One build fee per band.',
    badge: 'One-time',
  },
  {
    name: 'Spaces',
    description:
      'Template, CAD/BIM and photo-reconstructed spaces. A set number is included in each stage; extra spaces come as packs.',
    badge: 'Annual + packs',
  },
  {
    name: 'Hosting and security',
    description:
      'Cloud-hosted with single sign-on and a fair-use band, bundled into the annual platform fee.',
    badge: 'Annual',
  },
  {
    name: 'Roles',
    description:
      'Designers are licensed. Approvers and viewers stay low-cost or free, so approvals spread across your sales network.',
    badge: 'Annual',
  },
  {
    name: 'Render credits',
    description:
      'Image, video and 3D Gaussian splat renders. Credits are included per stage; add-on packs cover peak seasons.',
    badge: 'Add-on packs',
  },
];

const summaryCards = [
  {
    title: 'One-time',
    description: 'Catalog build, priced by SKU band',
  },
  {
    title: 'Annual',
    description: 'Platform, hosting, roles and included credits',
  },
  {
    title: 'Optional',
    description: 'Extra spaces and render packs, only when you need them',
  },
];

export const PricingDrivers: React.FC = () => {
  return (
    <section className="pricing-drivers-section">
      <div className="pricing-container">
        <div className="pricing-section-head">
          <h2 className="pricing-heading">What shapes your investment</h2>
          <p className="pricing-subheading">
            Five drivers, in plain terms. You pay for the size of your catalog
            and the reach of your deployment, never for the number of people who
            need to approve a design.
          </p>
        </div>

        {/* Five Driver Rows */}
        <div className="pricing-drivers-list">
          {drivers.map((driver) => (
            <div key={driver.name} className="pricing-driver-row">
              <div className="pricing-driver-name">{driver.name}</div>
              <p className="pricing-driver-desc">{driver.description}</p>
              <div className="pricing-driver-badge-wrap">
                <span className="pricing-pill pricing-pill--blush">
                  {driver.badge}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Three Summary Cards */}
        <div className="pricing-summary-grid">
          {summaryCards.map((card) => (
            <div key={card.title} className="pricing-summary-card">
              <h3 className="pricing-summary-card-title">{card.title}</h3>
              <p className="pricing-summary-card-desc">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
