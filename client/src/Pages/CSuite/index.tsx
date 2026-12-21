import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import {
  Box,
  ShieldCheck,
  BarChart3,
  Atom,
  CircleX,
  Infinity as InfinityIcon,
  Clock,
  Store,
  AlertTriangle,
  Hourglass,
} from 'lucide-react';
import Container from '../../Components/UI/Container';
import Button from '../../Components/UI/Button/Button';
import { ASSETS_URL } from '../../Common/constants';
import type { RootState } from '../../Redux/Store';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import { CSUITE_ROLES, roleFromPath, type CsuiteRoleId } from '../../Common/csuiteRoles';
import './CSuite.css';
import { logAnalyticsEvent } from '../../GoogeAnalytics';

type BenefitItem = {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
};

const csuiteBenefits: BenefitItem[] = [
  {
    id: 'sales-cycle',
    icon: <Box size={22} strokeWidth={1.8} />,
    title: 'Shorter sales cycle',
    description: 'Decisions reached in shared sessions, not serial handoffs',
  },
  {
    id: 'spec-retention',
    icon: <ShieldCheck size={22} strokeWidth={1.8} />,
    title: 'Higher spec retention',
    description: 'Conviction built early keeps your fixture in the order',
  },
  {
    id: 'cost-to-sell',
    icon: <BarChart3 size={22} strokeWidth={1.8} />,
    title: 'Lower cost to sell',
    description: 'Less spend on showrooms, samples & travel',
  },
  {
    id: 'differentiation',
    icon: <Atom size={22} strokeWidth={1.8} />,
    title: 'Differentiation beyond price',
    description: "An experience competitors can't put in a PDF",
  },
  {
    id: 'fewer-returns',
    icon: <CircleX size={22} strokeWidth={1.8} />,
    title: 'Fewer returns',
    description: 'Buyers see the lit result before they commit',
  },
  {
    id: 'future-proof',
    icon: <InfinityIcon size={22} strokeWidth={1.8} />,
    title: 'Future-Proof 3D',
    description: 'Standards-based assets across web, native & AR',
  },
];

const businessProblemCards: BenefitItem[] = [
  {
    id: 'spec-substitution',
    icon: <AlertTriangle size={20} strokeWidth={1.8} />,
    title: 'Specs get substituted',
    description:
      'At bid stage, an unproven lighting design makes it easier for competitors to replace your specified product.',
  },
  {
    id: 'mockup-cost',
    icon: <Store size={20} strokeWidth={1.8} />,
    title: 'Costly mock-ups & samples',
    description:
      'Physical mock-ups, sample kits, showrooms and travel add cost to every project.',
  },
  {
    id: 'slow-approvals',
    icon: <Clock size={20} strokeWidth={1.8} />,
    title: 'Slow approvals',
    description:
      'Designers, owners, contractors and reps review too late or not at all — putting the spec and margin at risk.',
  },
];

type CauseEffectItem = {
  id: string;
  icon: React.ReactNode;
  costCenter: string;
  headline: string;
  logic: string;
};

const causeEffectRows: CauseEffectItem[] = [
  {
    id: 'bid-prep',
    icon: <Clock size={16} strokeWidth={2} />,
    costCenter: 'Bid Preparation Time',
    headline: 'Catalog3D + Design',
    logic: 'Drag-and-drop full catalog with true fidelity means specs are assembled once, reused, not rebuilt per bid',
  },
  {
    id: 'sample-cost',
    icon: <Store size={16} strokeWidth={2} />,
    costCenter: 'Sample & Showroom Cost',
    headline: 'Space + Photometry',
    logic: 'CAD-grade digital twins with AGi32/Radiance lighting calculations replace physical sample walkthroughs',
  },
  {
    id: 'rework',
    icon: <AlertTriangle size={16} strokeWidth={2} />,
    costCenter: 'Rework from Mis-Specification',
    headline: 'Collaborate3D',
    logic: 'Multi-stakeholder, real-time sessions mean designer/client/builder align on the same model before anything is ordered',
  },
  {
    id: 'approval-delay',
    icon: <Hourglass size={16} strokeWidth={2} />,
    costCenter: 'Approval Delay',
    headline: 'Approvals',
    logic: 'Photoreal renders + documented sign-off compress the review loop into one shared workflow instead of serial handoffs',
  },
];



const CSuite = () => {
  const location = useLocation();
  const roleInUrl = roleFromPath(location.pathname);
  const [activeId, setActiveId] = useState<CsuiteRoleId>(roleInUrl ?? 'cro');
  // Metadata follows the tab once the URL names a role (deep link or tab switch).
  const [urlRole, setUrlRole] = useState<CsuiteRoleId | null>(roleInUrl);
  useDocumentMetadata(ROUTES_METADATA[urlRole ? `/c-suite/${urlRole}` : '/c-suite']);

  const dark = useSelector((state: RootState) => state.themeSlice.dark);
  const tabsRef = useRef<HTMLElement>(null);
  const activeRole = CSUITE_ROLES.find((r) => r.id === activeId) ?? CSUITE_ROLES[0];

  // /c-suite/<role>: open that tab and bring it into view.
  useEffect(() => {
    if (!roleInUrl) return;
    const t = window.setTimeout(() => {
      const el = tabsRef.current;
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 16, behavior: 'auto' });
    }, 60);
    return () => window.clearTimeout(t);
  }, [roleInUrl]);

  // Preload the five role images so switching tabs never flickers.
  useEffect(() => {
    const imgs = CSUITE_ROLES.map((r) => {
      const img = new Image();
      img.src = r.image;
      return img;
    });
    return () => imgs.forEach((img) => (img.src = ''));
  }, []);

  const selectRole = (id: CsuiteRoleId) => {
    logAnalyticsEvent('button_click', {
      button_name: `csuite_tab_${id}`,
      button_type: 'engagement_control',
      page_path: window.location.pathname,
    });
    setActiveId(id);
    setUrlRole(id);
    window.history.replaceState(window.history.state, '', `/c-suite/${id}`);
  };

  return (
    <main className={`csuite ${dark ? 'csuite--dark' : 'csuite--light'}`}>
      <Container>
        <section className="csuite-tabs-section" ref={tabsRef} id="roles">
          <h1 className="csuite-section-title text-center">What Spaces365 means for your role</h1>
          <div className="csuite-tabs-container">
            <div className="csuite-sidebar" role="tablist" aria-orientation="vertical" aria-label="Executive role">
              {CSUITE_ROLES.map((role) => (
                <button
                  key={role.id}
                  id={`csuite-tab-${role.id}`}
                  type="button"
                  role="tab"
                  aria-selected={role.id === activeId}
                  aria-controls="csuite-role-panel"
                  className={`csuite-sidebar-btn ${role.id === activeId ? 'is-active' : ''}`}
                  onClick={() => selectRole(role.id)}
                >
                  {role.label}
                </button>
              ))}
            </div>

            <div className="csuite-card-wrapper">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRole.id}
                  id="csuite-role-panel"
                  role="tabpanel"
                  aria-labelledby={`csuite-tab-${activeRole.id}`}
                  className={`csuite-leader-card csuite-leader-card--${activeRole.id}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <div className="csuite-card-content">
                    <div className="csuite-card-details">
                      <p className="csuite-card-eyebrow">For the {activeRole.label}</p>
                      <h2 className="csuite-card-line">{activeRole.line}</h2>
                      <ul className="csuite-detail-list">
                        {activeRole.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <Link
                        to={`/book-demo?role=${activeRole.id}`}
                        className="csuite-role-cta"
                        onClick={() =>
                          logAnalyticsEvent('button_click', {
                            button_name: `csuite_cta_${activeRole.id}`,
                            button_type: 'cta',
                            page_path: window.location.pathname,
                          })
                        }
                      >
                        Book a 45-min briefing
                      </Link>
                    </div>
                    <div className="csuite-card-image-container">
                      <img
                        src={activeRole.image}
                        alt={activeRole.imageAlt}
                        className="csuite-card-image"
                        width={960}
                        height={805}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Crawler & AI accessible fallback for all five roles */}
            <div className="seo-crawler-fallback" aria-hidden="true">
              <h3>Spaces365 by executive role</h3>
              {CSUITE_ROLES.map((role) => (
                <article key={role.id}>
                  <h4>
                    {role.label}: {role.line}
                  </h4>
                  <ul>
                    {role.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <a href={`/c-suite/${role.id}`}>Spaces365 for {role.label}s</a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Container>

      {/* Business problem */}
      <section className="csuite-business-problem-section">
        <Container>
          <header className="csuite-business-problem-header">
            <span className="csuite-business-problem-badge">
              <span aria-hidden="true" /> THE BUSINESS PROBLEM
            </span>
            <h2 className="csuite-business-problem-title">
              Every lost spec is lost margin.
            </h2>
            <p className="csuite-business-problem-subtitle">
              Lighting is still sold through 2D PDFs, sample kits and long approval loops.
              <br />
              Each one costs money — and gives the competitor a chance to swap you out.
            </p>
          </header>

          <div className="csuite-business-problem-grid">
            {businessProblemCards.map((item, index) => (
              <article key={item.id} className="csuite-business-problem-card">
                <span className="csuite-business-problem-number">
                  0{index + 1}
                </span>
                <div className="csuite-business-problem-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="csuite-business-problem-card-title">{item.title}</h3>
                <p className="csuite-business-problem-card-description">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Why It Matters to the C-Suite Section */}
      <section className="csuite-why-matters-section">
        <Container>
          <div className="csuite-why-matters-header">
            <h2 className="csuite-why-matters-title text-center">
              Why it matters to the C-suite
            </h2>
            <p className="csuite-why-matters-subtitle text-center">
              Transform customer experiences into predictable growth, accelerated pipelines, and
              distinct market authority.
            </p>
          </div>

          <div className="csuite-benefits-grid">
            {csuiteBenefits.map((item) => (
              <div key={item.id} className="csuite-benefit-card">
                <div className="csuite-benefit-icon-badge">
                  {item.icon}
                </div>
                <h3 className="csuite-benefit-title">{item.title}</h3>
                <p className="csuite-benefit-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How Spaces365 Is Designed to Address Each (Cause & Effect) Section */}
      <section className="csuite-cause-effect-section">
        <Container>
          <div className="csuite-cause-effect-header text-center">
            <span className="csuite-cause-effect-badge">CAUSE &amp; EFFECT</span>
            <h2 className="csuite-cause-effect-title">
              How Spaces365 is designed to address each
            </h2>
            <p className="csuite-cause-effect-subtitle">
              A direct, cause-and-effect map — not a stats claim.
            </p>
          </div>

          <div className="csuite-cause-effect-table-wrapper">
            <div className="csuite-cause-effect-table">
              <div className="csuite-cause-effect-table-head">
                <div className="csuite-cause-effect-col-head cost-center-head">
                  COST CENTER
                </div>
                <div className="csuite-cause-effect-col-head logic-head">
                  SPACES365 CAPABILITY &amp; LOGIC
                </div>
              </div>
              <div className="csuite-cause-effect-table-body">
                {causeEffectRows.map((row) => (
                  <div key={row.id} className="csuite-cause-effect-row">
                    <div className="csuite-cause-effect-col cost-center-col">
                      <div className="csuite-cause-effect-icon-badge">
                        {row.icon}
                      </div>
                      <span className="csuite-cause-effect-cost-name">{row.costCenter}</span>
                    </div>
                    <div className="csuite-cause-effect-col logic-col">
                      <h4 className="csuite-cause-effect-headline">{row.headline}</h4>
                      <p className="csuite-cause-effect-logic-text">{row.logic}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </Container>
      </section>

      <Container>
        <section
          className="csuite-cta"
          style={{ backgroundImage: `url(${ASSETS_URL.CSUITE_CTA})` }}
        >
          <div className="csuite-cta__overlay" />
          <div className="csuite-cta__content">
            <h2 className="csuite-cta__title">
              See your own luminaires in a lit space.
            </h2>
            <Button
              type="button"
              varient="primary"
              url={`/book-demo?role=${activeRole.id}`}
              className="csuite-cta__btn"
            >
              Book a 45-min briefing
            </Button>
          </div>
        </section>
      </Container>
    </main>
  );
};

export default CSuite;
