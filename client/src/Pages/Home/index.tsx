import { useEffect, useRef, useState, TouchEvent, Fragment, type ReactNode } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Container from '../../Components/UI/Container';
import Button from '../../Components/UI/Button/Button';
import { ASSETS_URL } from '../../Common/constants';
import { logAnalyticsEvent } from '../../GoogeAnalytics';
import type { RootState } from '../../Redux/Store';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import GaussianSplatViewer from '../../Components/GaussianSplatViewer/GaussianSplatViewer';
import Spaces365Problem from './Spaces365Problem';
import Spaces365Solution from './Spaces365Solution';
import Spaces365Why from './Spaces365Why';
import Spaces365Plan from './Spaces365Plan';
import { HiTrophy, HiBolt, HiBanknotes, HiShieldCheck } from 'react-icons/hi2';
import './Home.css';

/* ----------------------------------------------------------------------------
 * Data
 * ------------------------------------------------------------------------- */

type HowWorksStep = {
  id: string;
  number: string;
  theme: 'orange' | 'blue' | 'green';
  title: string;
  subtitle: string;
  image: string;
  includes: string[];
  outcome: string;
};




const StepCheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '16px', height: '16px', flexShrink: 0 }}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const howItWorksSteps: HowWorksStep[] = [
  {
    id: 'capture-spaces',
    number: '01',
    theme: 'orange',
    title: 'Capture existing spaces',
    subtitle: 'Turn photos, plans, and BIM data into digital twins.',
    image: ASSETS_URL.SPACES365_INTRO_4,
    includes: [
      'No CAD required: Reconstructed from pictures (AI)',
      'CAD / BIM Import',
      'Digital Twin Creation',
      'Existing Building Capture'
    ],
    outcome: 'Start projects in hours, not weeks.'
  },
  {
    id: 'validate-installation',
    number: '02',
    theme: 'orange',
    title: 'Validate before installation',
    subtitle: 'Simulate lighting performance using your luminaires and IES data.',
    image: ASSETS_URL.SPACES365_INTRO_2,
    includes: [
      'Interactive 3D Lighting Experience',
      'AGi32 & Radiance Export',
      'Luminaire Catalog in 3D',
      'Photorealistic Visualization',
      'Photometric Simulation'
    ],
    outcome: 'Faster approvals. Fewer revisions.'
  },
  {
    id: 'align-stakeholder',
    number: '03',
    theme: 'orange',
    title: 'Align every stakeholder',
    subtitle: 'Collaborate with architects, consultants, contractors, and clients in one workspace.',
    image: ASSETS_URL.SPACES365_INTRO_5,
    includes: [
      'Real-Time Collaboration',
      'Image & Video Generation',
      'Shared Project Reviews',
      'Approval Workflows',
      'Annotations & Comments'
    ],
    outcome: 'Shorter sales cycles. Higher win rates.'
  }
];

type WhySlide = {
  id: string;
  number: number;
  title: string;
  benefit: string;
  feature: string;
  images: string[];
  imageClassName?: string;
};

const whySlides: WhySlide[] = [
  {
    id: 'commercial-lighting',
    number: 1,
    title: 'Commercial retrofit',
    feature: 'AI-driven 3D reconstruction straight from site photos.',
    benefit: 'Capture high-margin renovation share — no CAD or mock-ups needed.',
    images: [ASSETS_URL.SOLUTIONS_COMMERCIAL_RETROFIT],
  },
  {
    id: 'residential-lighting',
    number: 2,
    title: 'Residential new construction',
    feature: 'Interactive 3D layouts with effortless drag-and-drop placement.',
    benefit: 'Scale revenue per plot and upsell buyers into premium packages.',
    images: [ASSETS_URL.SOLUTIONS_RESIDENTIAL_NEW],
    imageClassName: 'home-what-card__image--residential',
  },
  {
    id: 'reduce-waste',
    number: 3,
    title: 'Reduce waste and returns',
    feature: 'Photorealistic pre-visualization catches spec errors before fabrication.',
    benefit: 'Cuts costly returns and rework across every project type you run.',
    images: [ASSETS_URL.SOLUTIONS_WASTE],
  },
];

const heroBullets = [
  { prefix: '', text: 'Win more specs' },
  { prefix: '', text: 'Faster approvals' },
  { prefix: '', text: 'Cut sample & mockup costs' },
];

const complianceItems = [
  { id: 'ala', name: 'American Lighting Association', logo: ASSETS_URL.COMPLIANCE_ALA },
  { id: 'cie', name: 'International Commission on Illumination', logo: ASSETS_URL.COMPLIANCE_CIE, subtitle: 'Compliance' },
  { id: 'ies', name: 'Illuminating Engineering Society', logo: ASSETS_URL.COMPLIANCE_IES, subtitle: 'Compliance' },
];

type VideoRecord = { id: string; label: string; title: string; videoUrl: string; videoId: string; thumbnailUrl: string };

const khronosVideos: VideoRecord[] = [
  { id: 'concept', label: 'Concept', title: 'An Introduction to Khronos 3D Commerce', videoUrl: 'https://www.youtube-nocookie.com/embed/6JsbJ9SZjrQ', videoId: '6JsbJ9SZjrQ', thumbnailUrl: 'https://img.youtube.com/vi/6JsbJ9SZjrQ/maxresdefault.jpg' },
  { id: 'roi', label: 'ROI', title: '3D Commerce – ROI Explained', videoUrl: 'https://www.youtube-nocookie.com/embed/2S5WAgK3dpg', videoId: '2S5WAgK3dpg', thumbnailUrl: 'https://img.youtube.com/vi/2S5WAgK3dpg/hqdefault.jpg' },
];

const HERO_OVERVIEW_VIDEO_URL = 'https://www.youtube.com/embed/9zyGZCFw6T0?autoplay=1';
const COMMERCIAL_VIDEO_URL = 'https://www.youtube.com/embed/t4_1jCIE_E0?autoplay=1';
const COMMERCIAL_EXPLAINER_VIDEO_URL = 'https://www.youtube.com/embed/jdbg-mdF7jo?autoplay=1';
const RESIDENTIAL_OVERVIEW_VIDEO_URL = 'https://www.youtube.com/embed/9zyGZCFw6T0?autoplay=1';
const HERO_EXPLAINER_VIDEO_URL = 'https://www.youtube.com/embed/eT0dsmGpl9w?autoplay=1';
const STREET_LIGHTING_VIDEO_URL = 'https://www.youtube.com/embed/k6MutXnAeK0?autoplay=1';
const STREET_LIGHTING_EXPLAINER_VIDEO_URL = 'https://www.youtube.com/embed/WG_Oth8sDBU?autoplay=1';

/* ----------------------------------------------------------------------------
 * Shared bits
 * ------------------------------------------------------------------------- */

const trackHomepageButtonClick = (
  buttonName: string,
  section: string,
  params?: Record<string, string | number | boolean | undefined>,
) => {
  logAnalyticsEvent('homepage_button_click', {
    button_name: buttonName,
    section,
    page_path: window.location.pathname,
    ...params,
  });
};

const useImagePreload = (sources: string[]) => {
  useEffect(() => {
    const imgs = sources.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    return () => {
      imgs.forEach((img) => {
        img.src = '';
      });
    };
  }, [sources]);
};

const useSwipe = (onSwipeLeft: () => void, onSwipeRight: () => void) => {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: TouchEvent) => {
    touchEndX.current = null;
    touchEndY.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
    touchStartY.current = e.targetTouches[0].clientY;
  };

  const onTouchMove = (e: TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const onTouchEnd = () => {
    if (
      touchStartX.current === null ||
      touchStartY.current === null ||
      touchEndX.current === null ||
      touchEndY.current === null
    ) {
      return;
    }

    const diffX = touchStartX.current - touchEndX.current;
    const diffY = touchStartY.current - touchEndY.current;

    if (Math.abs(diffX) > Math.abs(diffY)) {
      if (Math.abs(diffX) > minSwipeDistance) {
        if (diffX > 0) {
          onSwipeLeft();
        } else {
          onSwipeRight();
        }
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  return { onTouchStart, onTouchMove, onTouchEnd };
};

/* ----------------------------------------------------------------------------
 * Hero
 * ------------------------------------------------------------------------- */

const Hero = ({
  onPlayVideo,
}: {
  onPlayVideo: (url: string, title?: string) => void;
}) => {
  const navigate = useNavigate();

  return (
    <Container>
      <section className="home-hero">
        <div className="home-hero__media">
          <GaussianSplatViewer variant="hero" />
        </div>
        <div className="home-hero__text">
          <h1 className="home-hero__title">
            Your luminaires, <span className="home-hero__title-accent">lit</span> in your
            <br />
            customer&apos;s space.
          </h1>
          <ul className="home-hero__bullets">
            {heroBullets.map((bullet, idx) => (
              <li key={idx} className="home-bullet">
                <svg className="home-hero__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="8 12.5 11 15.5 16 9.5" />
                </svg>
                <span>
                  {bullet.prefix && (
                    <strong className="home-bullet__prefix">{bullet.prefix} &ndash; </strong>
                  )}
                  {bullet.text}
                </span>
              </li>
            ))}
          </ul>
          <div className="home-hero__actions">
            <button
              type="button"
              className="home-btn home-btn--primary"
              onClick={() => {
                trackHomepageButtonClick('Book a 30-min briefing', 'hero', { destination: '/book-demo' });
                navigate('/book-demo');
              }}
            >
              Book a 30-min briefing
            </button>
            <button
              type="button"
              className="home-btn home-btn--primary"
              onClick={() => {
                trackHomepageButtonClick('Watch a 2-min overview', 'hero');
                onPlayVideo(HERO_OVERVIEW_VIDEO_URL, 'Watch a 2-min overview');
              }}
            >
              Watch a 2-min overview
            </button>
            {/* <button
              type="button"
              className="home-hero__video"
              onClick={() => {
                trackHomepageButtonClick('Watch explainer video', 'hero');
                onPlayVideo(HERO_EXPLAINER_VIDEO_URL, 'Residential New Construction Explainer Video');
              }}
            >
              <span className="home-hero__video-play">▶</span>
              <span>Watch explainer video</span>
            </button> */}
          </div>
        </div>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * Outcomes Section (Tabbed Market Segments)
 * ------------------------------------------------------------------------- */

type OutcomeSegmentId = 'street-outdoor' | 'commercial' | 'residential';

type OutcomeSegmentTab = {
  id: OutcomeSegmentId;
  tabLabel: string;
  badgePill: string;
  badgeText: string;
  heading: string[];
  description: string;
  thumbnail: string;
  videoUrl: string;
  explainerVideoUrl?: string;
  explainerVideoTitle?: string;
  items: {
    title: string;
    description: string;
  }[];
};

const OUTCOMES_TABS: OutcomeSegmentTab[] = [
  {
    id: 'residential',
    tabLabel: 'Residential',
    badgePill: 'B2C',
    badgeText: 'Sell to consumers',
    heading: ['Sell the room, not the fixture.'],
    description:
      '',
    thumbnail: ASSETS_URL.OUTCOMES_THUMB_3,
    videoUrl: RESIDENTIAL_OVERVIEW_VIDEO_URL,
    explainerVideoUrl: HERO_EXPLAINER_VIDEO_URL,
    explainerVideoTitle: 'Residential New Construction Explainer Video',
    items: [
      {
        title: 'Higher conversion',
        description:
          'Interactive 3D lets shoppers explore products in real-world context.',
      },
      {
        title: 'Fewer returns',
        description:
          'Accurate size, finish and lighting set the right expectations before purchase.',
      },
      {
        title: 'One asset, every channel',
        description:
          'One 3D twin powers your website, retail, apps and AR.',
      },
    ],
  },
  {
    id: 'commercial',
    tabLabel: 'Commercial',
    badgePill: 'B2B',
    badgeText: 'Sell to specifiers',
    heading: ['Win the spec before the RFP closes.'],
    description:
      '',
    thumbnail: ASSETS_URL.OUTCOMES_THUMB_2,
    videoUrl: COMMERCIAL_VIDEO_URL,
    explainerVideoUrl: COMMERCIAL_EXPLAINER_VIDEO_URL,
    explainerVideoTitle: 'Commercial Explainer Video',
    items: [
      {
        title: 'Win specs',
        description: 'Accurate project twins put your SKUs on approved plans.',
      },
      {
        title: 'Faster approvals',
        description:
          'Photorealistic renders and walkthroughs speed up stakeholder decisions.',
      },
      {
        title: 'Equip every rep',
        description:
          'One accurate twin gives every rep consistent visuals and quotes across your channel.',
      },
    ],
  },
  {
    id: 'street-outdoor',
    tabLabel: 'Street & Outdoor',
    badgePill: 'B2G',
    badgeText: 'Win public-sector approvals',
    heading: ['Every street. Every outdoor space.', 'Lit. Approved.'],
    description:
      '',
    thumbnail: ASSETS_URL.OUTCOMES_THUMB_1,
    videoUrl: STREET_LIGHTING_VIDEO_URL,
    explainerVideoUrl: STREET_LIGHTING_EXPLAINER_VIDEO_URL,
    explainerVideoTitle: 'Street Lighting Explainer Video',
    items: [
      {
        title: 'Specs a council can defend',
        description:
          'Show your luminaires in real streetscapes and outdoor settings before the RFP closes.',
      },
      {
        title: 'Catch concerns earlier',
        description:
          'Visualize glare, light spill and color temperature before installation.',
      },
      {
        title: 'Faster sign-off',
        description:
          'One shared view streamlines reviews across city, utility and DOT teams.',
      },
    ],
  },
];

const OutcomeTabIcon = ({ id }: { id: OutcomeSegmentId }) => {
  if (id === 'street-outdoor') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 21V6a3 3 0 0 1 3-3h6" />
        <path d="M13 3h5l1 3h-7l1-3Z" />
        <path d="M4 21h4" />
        <path d="M14 9v1.5" />
        <path d="M17 9l.8 1.4" />
        <path d="M11 9l-.8 1.4" />
      </svg>
    );
  }
  if (id === 'commercial') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="3" width="10" height="18" rx="1" />
        <path d="M14 9h6v12h-6" />
        <path d="M7 7h1" />
        <path d="M10 7h1" />
        <path d="M7 11h1" />
        <path d="M10 11h1" />
        <path d="M7 15h1" />
        <path d="M10 15h1" />
        <path d="M17 13h1" />
        <path d="M17 17h1" />
      </svg>
    );
  }
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 13 15 13 15 22" />
    </svg>
  );
};

export const OutcomesSection = ({
  onPlayVideo,
}: {
  onPlayVideo?: (url: string, title?: string) => void;
}) => {
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState<OutcomeSegmentId>('residential');
  const [isPlaying, setIsPlaying] = useState(false);

  const activeTab = OUTCOMES_TABS.find((t) => t.id === activeId) || OUTCOMES_TABS[0];

  const handleSelectTab = (id: OutcomeSegmentId) => {
    setActiveId(id);
    setIsPlaying(false);
    trackHomepageButtonClick(`Outcomes Tab - ${id}`, 'outcomes');
  };

  return (
    <Container>
      <section className="home-outcomes">
        <div className="home-outcomes__header">
          <span className="home-outcomes__eyebrow">OUTCOMES</span>
          <h2 className="home-outcomes__title">
            One platform. Every lighting market segment.
          </h2>
          <p className="home-outcomes__subtitle">
            Show buyers your luminaires in their own space, and help them decide sooner.
          </p>
        </div>

        <div className="home-outcomes__card" data-segment={activeId}>
          <div className="home-outcomes__tabs" role="tablist" aria-label="Lighting market segments">
            {OUTCOMES_TABS.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`home-outcomes__tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelectTab(tab.id)}
                >
                  <OutcomeTabIcon id={tab.id} />
                  <span>{tab.tabLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="home-outcomes__body">
            {/* Left Media / Video Player */}
            <div className="home-outcomes__media">
              {isPlaying ? (
                <iframe
                  className="home-outcomes__iframe"
                  src={activeTab.videoUrl}
                  title={`${activeTab.tabLabel} video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div
                  className="home-outcomes__video-preview"
                  onClick={() => {
                    trackHomepageButtonClick(`Outcomes Play Video - ${activeTab.id}`, 'outcomes');
                    setIsPlaying(true);
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Play ${activeTab.tabLabel} video`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setIsPlaying(true);
                    }
                  }}
                >
                  <img
                    src={activeTab.thumbnail}
                    alt={activeTab.tabLabel}
                    className="home-outcomes__video-thumb"
                  />
                  <div className="home-outcomes__play-btn" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFFFFF">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <div className="home-outcomes__scrubber" aria-hidden="true">
                    <svg
                      className="home-outcomes__scrubber-play"
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      fill="#FFFFFF"
                    >
                      <path d="M6 4v16l14-8z" />
                    </svg>
                    <div className="home-outcomes__scrubber-track">
                      <div className="home-outcomes__scrubber-fill" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Text Content */}
            <div className="home-outcomes__content">
              <div className="home-outcomes__badge-row">
                <span className="home-outcomes__badge-pill">{activeTab.badgePill}</span>
                <span className="home-outcomes__badge-text">{activeTab.badgeText}</span>
              </div>

              <h3 className="home-outcomes__heading">
                {activeTab.heading.map((line, idx) => (
                  <Fragment key={idx}>
                    {line}
                    {idx < activeTab.heading.length - 1 && <br />}
                  </Fragment>
                ))}
              </h3>

              <p className="home-outcomes__desc">{activeTab.description}</p>

              <div className="home-outcomes__list">
                {activeTab.items.map((item) => (
                  <div key={item.title} className="home-outcomes__item">
                    <h4 className="home-outcomes__item-title">{item.title}</h4>
                    <p className="home-outcomes__item-desc">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="home-outcomes__cta-wrap">
                {activeTab.explainerVideoUrl ? (
                  <>
                    <button
                      type="button"
                      className="home-outcomes__cta-btn"
                      onClick={() => {
                        trackHomepageButtonClick(
                          `Watch a 2-min overview - Outcomes (${activeTab.id})`,
                          'outcomes'
                        );
                        setIsPlaying(false);
                        onPlayVideo?.(activeTab.videoUrl, 'Watch a 2-min overview');
                      }}
                    >
                      Watch a 2-min overview
                    </button>
                    <button
                      type="button"
                      className="home-outcomes__cta-btn"
                      onClick={() => {
                        trackHomepageButtonClick(
                          `Watch explainer video - Outcomes (${activeTab.id})`,
                          'outcomes'
                        );
                        setIsPlaying(false);
                        onPlayVideo?.(
                          activeTab.explainerVideoUrl!,
                          activeTab.explainerVideoTitle || 'Explainer Video'
                        );
                      }}
                    >
                      Watch explainer video
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="home-outcomes__cta-btn"
                    onClick={() => {
                      trackHomepageButtonClick(
                        `Book a 30-min briefing - Outcomes (${activeTab.id})`,
                        'outcomes',
                        { destination: '/book-demo' }
                      );
                      navigate('/book-demo');
                    }}
                  >
                    Book a 30-min briefing
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * Exterior Lighting Section
 * ------------------------------------------------------------------------- */

/* ----------------------------------------------------------------------------
 * Business case (CEO & CFO) + 30-day pilot banner
 * ------------------------------------------------------------------------- */

const BUSINESS_CASE_BENEFITS = [
  {
    id: 'win',
    Icon: HiTrophy,
    title: 'Win more projects.',
    description: 'Specifiers see your luminaires in their own space before they decide.',
  },
  {
    id: 'close',
    Icon: HiBolt,
    title: 'Close faster.',
    description: 'One shared 3D view replaces email loops.',
  },
  {
    id: 'spend',
    Icon: HiBanknotes,
    title: 'Spend less.',
    description: 'Digital review replaces physical mock-ups and samples.',
  },
  {
    id: 'risk',
    Icon: HiShieldCheck,
    title: 'Reduce risk.',
    description: 'Glare, light spill and compliance are checked before installation.',
  },
];

export const BusinessCaseSection = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <section className="home-business-case">
        <div className="home-business-case__panel">
          <div className="home-business-case__content">
            <h2 className="home-business-case__title">The business case</h2>
            <p className="home-business-case__lead">
              Be the manufacturer whose luminaires buyers can see, test and approve first.
            </p>

            <div className="home-business-case__grid">
              {BUSINESS_CASE_BENEFITS.map((benefit) => (
                <article key={benefit.id} className="home-business-case__card">
                  <span className="home-business-case__icon" aria-hidden="true">
                    <benefit.Icon />
                  </span>
                  <h3 className="home-business-case__card-title">{benefit.title}</h3>
                  <p className="home-business-case__card-desc">{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="home-pilot-banner">
          <div className="home-pilot-banner__badge" aria-hidden="true">
            <span className="home-pilot-banner__badge-number">30</span>
            <span className="home-pilot-banner__badge-label">DAY PILOT</span>
          </div>
          <div className="home-pilot-banner__copy">
            <p className="home-pilot-banner__headline">
              Start with a 30-day Founding Pilot on your own catalog.
            </p>
            <p className="home-pilot-banner__subtext">
              The pilot fee is fully credited to your roll-out.
            </p>
          </div>
          <button
            type="button"
            className="home-pilot-banner__btn"
            onClick={() => {
              trackHomepageButtonClick('Book a 30-min briefing - Pilot Banner', 'pilot_banner', {
                destination: '/book-demo',
              });
              navigate('/book-demo');
            }}
          >
            Book a 30-min briefing
          </button>
        </div>
      </section>
    </Container>
  );
};

const EXTERIOR_LIGHTING_ITEMS = [
  {
    title: 'See it before you install',
    description: 'Your luminaires placed on the real site.',
  },
  {
    title: 'Check the light',
    description: 'Glare, light spill and color temperature visualized.',
  },
  {
    title: 'Sign off faster',
    description: 'Owner, designer and city review one shared view.',
  },
];

export const ExteriorLightingSection = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <section className="home-outcomes home-exterior">
        <div className="home-outcomes__header">
          <span className="home-outcomes__eyebrow">EXTERIOR LIGHTING</span>
          <h2 className="home-outcomes__title">
            Every exterior. Lit before it is installed.
          </h2>
        </div>

        <div className="home-outcomes__card home-exterior__card" data-segment="street">
          <div className="home-outcomes__body home-exterior__body">
            <div className="home-outcomes__media home-exterior__media">
              <img
                src={ASSETS_URL.EXTERIOR_LIGHTING_IMG}
                alt="Every exterior. Lit before it is installed."
                className="home-exterior__img"
                loading="lazy"
              />
            </div>

            <div className="home-outcomes__content home-exterior__content">
              <h3 className="home-exterior__heading">
                Facades, pathways, landscape and streets,
                <br />
                shown on your customer&apos;s own site with your
                <br />
                luminaires.
              </h3>

              <div className="home-outcomes__list home-exterior__list">
                {EXTERIOR_LIGHTING_ITEMS.map((item) => (
                  <div key={item.title} className="home-outcomes__item">
                    <h4 className="home-outcomes__item-title">{item.title}</h4>
                    <p className="home-outcomes__item-desc">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="home-outcomes__cta-wrap">
                <button
                  type="button"
                  className="home-outcomes__cta-btn"
                  onClick={() => {
                    trackHomepageButtonClick(
                      'Book a 30-min briefing - Exterior Lighting',
                      'exterior_lighting',
                      { destination: '/book-demo' }
                    );
                    navigate('/book-demo');
                  }}
                >
                  Book a 30-min briefing
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * Stats Section
 * ------------------------------------------------------------------------- */

export const StatsSection = () => {
  const stats = [
    {
      id: 1,
      number: '+94%',
      description: 'Higher conversion on product pages with 3D and AR than static images alone.',
      translation: 'Every page becomes closer, not just a catalog.',
      bgImage: ASSETS_URL.HOME_STATS_BG_1,
    },
    {
      id: 2,
      number: '-40%',
      description: 'Fewer returns and spec-change disputes when buyers see fixtures accurately, in context.',
      translation: "Recover margin, not rework.",
      bgImage: ASSETS_URL.HOME_STATS_BG_2,
    },
    {
      id: 3,
      number: '$41.6B',
      description: 'US lighting-fixture industry at stake in 2025 — still largely sold on flat assets.',
      translation: "Lighting is stuck in 2D—be the first to move.",
      bgImage: ASSETS_URL.HOME_STATS_BG_3,
    },
  ];

  return (
    <Container>
      <section className="home-stats">
        <div className="home-stats__header">
          <h2 className="home-stats__title">
            An enterprise-grade,{' '}
            <img src={ASSETS_URL.IMAGE_3D_COMMERCE} alt="3DCommerce" className="home-stats__logo" />
            -compliant platform for web, native and AR.
          </h2>
        </div>

        <div className="home-stats__grid">
          {stats.map((item) => (
            <div
              key={item.id}
              className="home-stats__card"
            >
              <div className="home-stats__card-bg">
                <img src={item.bgImage} alt="" loading="lazy" />
              </div>

              <div className="home-stats__card-content">
                <div className="home-stats__number">
                  {item.number}
                </div>
                <p className="home-stats__description">
                  {item.description}
                </p>
                <div className="home-stats__translation">
                  {item.translation}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="home-stats__footnote">
          Aggregated industry data synthesized from Shopify, ThreeKit, Harvard Business Review, Grand View Research, Mordor Intelligence, FactMR and SNS Insider (2024–2026). Definitions and scopes vary by source.
        </p>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * The Problem Section
 * ------------------------------------------------------------------------- */

export const ProblemSection = () => {
  const problems = [
    {
      id: 'lost-bids',
      title: 'Lost bids',
      description:
        'Competitors who can show — not just tell — win the specification and capture client buy-in every time.',
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#14213D"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="9.5" y1="12.5" x2="14.5" y2="17.5" />
          <line x1="14.5" y1="12.5" x2="9.5" y2="17.5" />
        </svg>
      ),
    },
    {
      id: 'slow-approvals',
      title: 'Slow approvals',
      description:
        'Approval cycles stretched by endless spec revisions, manual calculations, and long email chains.',
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#14213D"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="13" r="8" />
          <path d="M12 9v4l2 2" />
          <path d="M5 3 2 6" />
          <path d="m22 6-3-3" />
          <path d="M6.38 18.7 4 21" />
          <path d="M17.64 18.67 20 21" />
        </svg>
      ),
    },
    {
      id: 'costly-rework',
      title: 'Costly rework',
      description:
        "Returns and rework from mismatched on-site expectations that static paper documents can't prevent.",
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#14213D"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 8 8 12 12 16" />
          <line x1="16" y1="12" x2="8" y2="12" />
        </svg>
      ),
    },
  ];

  return (
    <Container>
      <section className="home-problem">
        <div className="home-problem__header">
          <span className="home-problem__eyebrow">THE PROBLEM</span>
          <h2 className="home-problem__title">
            Lighting sales is still stuck in{' '}
            <span className="home-problem__highlight">PDFs and guesswork</span>
          </h2>
          <p className="home-problem__subtitle">
            Static sheets cannot communicate the true behavior of light, leading to slow conversions and friction at every touchpoint.
          </p>
        </div>

        <div className="home-problem__grid">
          {problems.map((card) => (
            <div key={card.id} className="home-problem__card">
              <div className="home-problem__icon-badge">{card.icon}</div>
              <h3 className="home-problem__card-title">{card.title}</h3>
              <p className="home-problem__card-desc">{card.description}</p>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * What is Spaces365
 * ------------------------------------------------------------------------- */

const howWorksImageSources = howItWorksSteps.map((s) => s.image);

export const WhatIsSpaces365 = () => {
  const isMobile = useSelector((state: RootState) => state.mobileSlice.isMobile);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleIncludes = (id: string) => {
    setExpandedId((prev) => {
      if (isMobile) {
        return prev === id ? null : id;
      } else {
        return prev === 'collapsed' ? null : 'collapsed';
      }
    });
  };

  useImagePreload(howWorksImageSources);

  const getOutcomeIcon = (id: string) => {
    if (id === 'capture-spaces') {
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="10" y1="2" x2="14" y2="2" />
          <line x1="12" y1="14" x2="15" y2="11" />
          <circle cx="12" cy="14" r="8" />
        </svg>
      );
    }
    if (id === 'validate-installation') {
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 11 2 2 4-4" />
        </svg>
      );
    }
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20h18" />
        <path d="M5 16h2v4H5z" />
        <path d="M11 11h2v9h-2z" />
        <path d="M17 6h2v14h-2z" />
        <path d="M4 12l6-5 6 3 4-5" />
        <path d="M17 5h4v4" />
      </svg>
    );
  };

  return (
    <section className="home-section">
      <div className="home-section__header">
        <h2 className="home-section__title">How Spaces365 works</h2>
        <p className="home-section__subtitle">
          How We Close the Gap — Without Adding to Your Stack
        </p>
      </div>
      <Container>
        <div className="how-works-band">
          <div className="how-works__grid">
            {howItWorksSteps.map((step, idx) => {
              const isExpanded = isMobile ? expandedId === step.id : expandedId !== 'collapsed';
              return (
                <Fragment key={step.id}>
                  <article className={`how-works-card how-works-card--${step.theme}`}>
                    <div className="how-works-card__header">
                      <span className="how-works-card__number">{step.number}</span>
                      <h3 className="how-works-card__heading">{step.title}</h3>
                    </div>

                    <div className="how-works-card__frame">
                      <img src={step.image} alt={step.title} loading="lazy" />
                    </div>

                    <div className="how-works-card__includes">
                      <div
                        className={`how-works-card__includes-header is-clickable ${!isExpanded ? 'is-collapsed' : ''}`}
                        onClick={() => toggleIncludes(step.id)}
                      >
                        <h4 className="how-works-card__includes-title" style={{ margin: 0 }}>Includes</h4>
                        <span className={`how-works-card__includes-chevron ${isExpanded ? 'is-open' : ''}`}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </span>
                      </div>
                      <motion.div
                        initial={false}
                        animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                      >
                        <ul className="how-works-card__includes-list">
                          {step.includes.map((item, i) => (
                            <li key={i} className="how-works-card__includes-item">
                              <StepCheckIcon />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </div>

                    <div className="how-works-card__outcome">
                      <div className="how-works-card__outcome-icon">
                        {getOutcomeIcon(step.id)}
                      </div>
                      <div className="how-works-card__outcome-content">
                        <span className="how-works-card__outcome-label">OUTCOME</span>
                        <p className="how-works-card__outcome-text">{step.outcome}</p>
                      </div>
                    </div>
                  </article>

                  {idx < howItWorksSteps.length - 1 && (
                    <div className="how-works__connector">
                      <ArrowRightIcon />
                    </div>
                  )}
                </Fragment>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

/* ----------------------------------------------------------------------------
 * Why Spaces365
 * ------------------------------------------------------------------------- */

const whyImageSources = whySlides.flatMap((s) => s.images);

const WHY_CARD_IMAGE_INTERVAL_MS = 4000;

const useCompactWhyLayout = () => {
  const [isCompact, setIsCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 900px)');
    const onChange = (event: MediaQueryListEvent) => setIsCompact(event.matches);

    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return isCompact;
};

const WhyCardImageCycle = ({
  images,
  title,
  imageClassName,
}: {
  images: string[];
  title: string;
  imageClassName?: string;
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, WHY_CARD_IMAGE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <div className="home-what-card__frame">
      <img
        key={images.length > 1 ? activeIndex : images[0]}
        src={images[activeIndex]}
        alt={`${title} ${activeIndex + 1}`}
        loading="lazy"
        className={[images.length > 1 ? 'home-what-card__image--cycle' : '', imageClassName ?? ''].filter(Boolean).join(' ')}
      />
    </div>
  );
};

const WhySpaces365Card = ({ slide }: { slide: WhySlide }) => (
  <article
    className="home-what-card"
    data-segment={/commercial|residential|street/.test(slide.id) ? slide.id : undefined}
  >
    <WhyCardImageCycle images={slide.images} title={slide.title} imageClassName={slide.imageClassName} />
    <div className="home-what-card__header">
      <span className="home-what-card__number">{slide.number}</span>
      <h3 className="home-what-card__heading">{slide.title}</h3>
    </div>
    <div className="home-what-card__details">
      <p className="home-what-card__label">Feature:</p>
      <p className="home-what-card__feature">{slide.feature}</p>
      <p className="home-what-card__label">Benefit:</p>
      <p className="home-what-card__feature">{slide.benefit}</p>
    </div>
  </article>
);

export const WhySpaces365 = () => {
  const isCompact = useCompactWhyLayout();
  const perView = isCompact ? 1 : 3;
  const maxIndex = Math.max(0, whySlides.length - perView);
  const [index, setIndex] = useState(0);
  const activeIndex = Math.min(index, maxIndex);

  useImagePreload(whyImageSources);

  const prev = () => {
    setIndex((current) => Math.max(0, current - 1));
  };
  const next = () => {
    setIndex((current) => Math.min(maxIndex, current + 1));
  };
  const swipeHandlers = useSwipe(next, prev);

  return (
    <section className="home-section">
      <div className="home-section__header">
        <h2 className="home-section__title">Why Spaces365</h2>
        <p className="home-section__subtitle">
          Built For Every Lighting Growth Segment.
        </p>
      </div>
      <Container>
        <div className={`home-what${isCompact ? ' home-what--carousel' : ''}`}>
          {isCompact ? (
            <>
              <div className="home-what__viewport" {...swipeHandlers}>
                <div
                  className="home-what__track"
                  style={{ transform: `translateX(-${activeIndex * (100 / perView)}%)` }}
                >
                  {whySlides.map((slide) => (
                    <div
                      key={slide.id}
                      className="home-what__slide"
                      style={{ flexBasis: `${100 / perView}%` }}
                    >
                      <WhySpaces365Card slide={slide} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="home-what__controls">
                <button
                  type="button"
                  className="home-what__arrow home-what__arrow--prev"
                  onClick={prev}
                  disabled={activeIndex === 0}
                  aria-label="Previous"
                >
                  ‹
                </button>
                <div className="home-what__dots" aria-label="Slide navigation">
                  {whySlides.map((slide, dotIndex) => (
                    <button
                      key={slide.id}
                      type="button"
                      className={`home-what__dot${dotIndex === activeIndex ? ' home-what__dot--active' : ''}`}
                      aria-label={`Go to ${slide.title}`}
                      aria-pressed={dotIndex === activeIndex}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="home-what__arrow home-what__arrow--next"
                  onClick={next}
                  disabled={activeIndex === maxIndex}
                  aria-label="Next"
                >
                  ›
                </button>
              </div>
            </>
          ) : (
            <div className="home-what__grid">
              {whySlides.map((slide) => (
                <WhySpaces365Card key={slide.id} slide={slide} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

/* ----------------------------------------------------------------------------
 * Compliance strip
 * ------------------------------------------------------------------------- */

const ComplianceStrip = () => (
  <div className="home-compliance">
    <div className="home-compliance__row">
      {complianceItems.map((item) => (
        <div key={item.id} className="home-compliance__item">
          <img src={item.logo} alt={item.name} />
          {item.subtitle && <span className="home-compliance__subtitle">{item.subtitle}</span>}
        </div>
      ))}
    </div>
  </div>
);

/* ----------------------------------------------------------------------------
 * Khronos video section
 * ------------------------------------------------------------------------- */

const KhronosVideo = () => {
  const [activeId, setActiveId] = useState(khronosVideos[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const active = khronosVideos.find((v) => v.id === activeId)!;

  const handleTabChange = (id: string) => {
    setActiveId(id);
    setIsPlaying(false);
  };

  return (
    <div className="home-spaces-card home-khronos-card">
      <div className="home-khronos__logos">
        <img src={ASSETS_URL.HOME_KHRONOSORG_LOGO} alt="khronos.org" />
        <img src={ASSETS_URL.HOME_KHRONOS_LOGO} alt="3DCommerce" />
      </div>
      <div className="home-khronos__tabs">
        {khronosVideos.map((video) => (
          <button
            key={video.id}
            type="button"
            className={`home-khronos__tab ${activeId === video.id ? 'is-active' : ''}`}
            onClick={() => handleTabChange(video.id)}
          >
            {video.label}
          </button>
        ))}
      </div>
      <div className="home-khronos__frame">
        {isPlaying ? (
          <iframe
            src={`${active.videoUrl}?autoplay=1`}
            title={active.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <div
            className="home-khronos__placeholder"
            onClick={() => {
              trackHomepageButtonClick('Khronos Play Video', 'khronos_video', {
                item_id: active.id,
                video_title: active.title,
              });
              setIsPlaying(true)
            }
            }
            style={{ cursor: 'pointer', position: 'relative', width: '100%', height: '100%' }}
          >
            <img
              src={active.thumbnailUrl}
              alt={active.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                img.src = `https://img.youtube.com/vi/${active.videoId}/hqdefault.jpg`;
              }}
            />
            <div className="home-khronos__play-overlay">
              <div className="home-khronos__play-btn">
                <svg viewBox="0 0 24 24" width="30" height="30" fill="#FFFFFF">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ----------------------------------------------------------------------------
 * FAQ Section
 * ------------------------------------------------------------------------- */

type FaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
};

type FaqGroup = {
  category: string;
  items: FaqItem[];
};

const faqGroups: FaqGroup[] = [
  {
    category: 'Questions we hear most',
    items: [
      {
        id: 'faq-pilot-cost',
        question: 'What does a pilot cost and what do we get in 30 days?',
        answer: (
          <>
            Your own products become photometrically accurate 3D models in a real project space.
            The pilot fee is credited in full to roll-out. See the{' '}
            <Link
              to="/pricing"
              className="home-faq__card-link"
              onClick={() =>
                trackHomepageButtonClick('Pricing page - FAQ', 'faq', { destination: '/pricing' })
              }
            >
              Pricing page
            </Link>
            .
          </>
        ),
      },
      {
        id: 'faq-formats',
        question: 'Which file formats do you support?',
        answer:
          'IFC from Revit/BIM, IES photometric files (LM-63), product photos (JPG/PNG/WEBP/HEIC), and GLB catalog assets. You can also export AGi32 packages (ZIP) and bring results back as DXF. Upload exported IFC from Revit (File → Export → IFC).',
      },
      {
        id: 'faq-turnaround',
        question: 'What is the turnaround time?',
        answer:
          'Radiance lighting calculations typically finish in minutes. Photo-to-space reconstruction and interactive photorealistic walkthrough renders can take up to a day or two. IFC conversion runs asynchronously in the background; exact timing depends on model size.',
      },
      {
        id: 'faq-accuracy',
        question: 'How accurate are the photometrics?',
        answer:
          'Illuminance is calculated from IES data with LBNL Radiance against DOE/IES-style targets (GO / CONDITIONAL / NO-GO). You can also validate the same scene in AGi32 and compare results side by side.',
      },
      {
        id: 'faq-platform',
        question: 'Web or native?',
        answer:
          'Spaces365 runs in the browser on WebGPU (Chrome/Firefox on PC, laptop, or tablet). Collaborate and share rooms online without installing a desktop app. Photorealistic image, video, and interactive photorealistic walkthroughs are available from the same scene.',
      },
      {
        id: 'faq-cost-general',
        question: 'How much does it cost?',
        answer: 'Contact us for current plans by SKUs and spaces.',
      },
      {
        id: 'faq-security',
        question: 'How is my data secured?',
        answer:
          'Your catalogs and scenes stay private to your account. Sign-in uses Keycloak SSO (Google federation optional), with role-based access for designers, analysts, sales agents, and clients. Uploads for photo reconstruction are used only to rebuild that space.',
      },
      {
        id: 'faq-street-outdoor',
        question: 'Can we see the energy, maintenance and lifecycle cost impact of our street and outdoor lighting choices before you spend a single dollar on installation?',
        answer:
          'Yes. You can compare luminaire options side by side for the same road or site, with projected energy consumption, number of fixtures needed, and long-term maintenance impact. Leadership sees which design delivers the required light levels at the lowest total cost, so budgets are approved on evidence rather than estimates, and over-specification or costly rework is avoided.',
      },
      {
        id: 'faq-exterior-lighting',
        question: 'How does this reduce risk and speed up approvals for municipalities, utilities and large outdoor projects?',
        answer:
          'Instead of waiting for a pilot installation, stakeholders review realistic visual previews on actual roads and sites, along with measured photometric data. This shortens approval cycles, reduces disputes over glare and dark spots, and gives decision-makers one clear, shareable package: visuals, data and compliance. The result is faster sign-off, fewer on-site surprises, and more confidence in every lighting investment.',
      },
    ],
  },
  {
    category: 'Questions executives ask first',
    items: [
      {
        id: 'faq-exec-accuracy',
        question: 'Is it accurate?',
        answer:
          'Light is calculated from IES data using Radiance, with optional AGi32 as an independent oracle check. Method, GO/NO-GO criteria, and heat-map overlays are available in Photometry.',
      },
      {
        id: 'faq-exec-ownership',
        question: 'Who owns our data?',
        answer:
          'You do. Scenes, catalogs, and CAD imports remain under your account. Export in open formats (including IFC) and request deletion when needed.',
      },
      {
        id: 'faq-exec-timeline',
        question: 'How long to start?',
        answer:
          'You can open a catalog template or start a guest session immediately. Full pilot onboarding (catalog + SSO) is confirmed at kickoff — typically days from catalog share.',
      },
      {
        id: 'faq-exec-cost',
        question: 'What does it cost?',
        answer:
          'Plans scale by catalog SKUs, spaces, and seats. Ask for current pilot and Growth/Enterprise options.',
      },
      {
        id: 'faq-exec-agents',
        question: 'Does it work for agents and distributors?',
        answer:
          'Yes. Sales-agent roles can design and present in shared rooms; invite collaborators by email and move from the showroom into checkout when ready.',
      },
    ],
  },
];

export const HomeFaqSection = () => {
  const [activeTab, setActiveTab] = useState<'hear-most' | 'executives'>('hear-most');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-pilot-cost': true,
    'faq-exec-accuracy': true,
  });

  const toggleFaq = (id: string, question: string) => {
    setOpenIds((prev) => {
      const nextOpen = !prev[id];
      logAnalyticsEvent('button_click', {
        button_name: `home_faq_toggle_${id}`,
        button_type: 'engagement_control',
        page_path: window.location.pathname,
        action: nextOpen ? 'open' : 'close',
        question,
      });
      return {
        ...prev,
        [id]: nextOpen,
      };
    });
  };

  return (
    <Container>
      <section className="home-faq" id="faq">
        <div className="home-faq__header">
          <span className="home-faq__eyebrow">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="home-faq__title">
            Everything you need <span className="home-faq__title-accent">to know</span>
          </h2>
          <p className="home-faq__subtitle">
            Clear answers on file formats, calculation accuracy, turnaround times, and enterprise security.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="home-faq__tabs">
          <button
            type="button"
            className={`home-faq__tab ${activeTab === 'hear-most' ? 'is-active' : ''}`}
            onClick={() => {
              setActiveTab('hear-most');
              logAnalyticsEvent('button_click', {
                button_name: 'home_faq_tab_hear_most',
                button_type: 'tab',
                page_path: window.location.pathname,
              });
            }}
          >
            {/* <span className="home-faq__tab-icon">⚡</span> */}
            <span>Questions We Hear Most</span>
            <span className="home-faq__tab-count">{faqGroups[0].items.length}</span>
          </button>

          <button
            type="button"
            className={`home-faq__tab ${activeTab === 'executives' ? 'is-active' : ''}`}
            onClick={() => {
              setActiveTab('executives');
              logAnalyticsEvent('button_click', {
                button_name: 'home_faq_tab_executives',
                button_type: 'tab',
                page_path: window.location.pathname,
              });
            }}
          >
            {/* <span className="home-faq__tab-icon">💼</span> */}
            <span>Questions Executives Ask First</span>
            <span className="home-faq__tab-count">{faqGroups[1].items.length}</span>
          </button>
        </div>

        {/* FAQ Cards: Both tabs rendered into DOM for complete SEO & AI accessibility */}
        <div className="home-faq__content">
          <div className="home-faq__groups">
            {faqGroups.map((group, groupIdx) => {
              const isGroupActive =
                (groupIdx === 0 && activeTab === 'hear-most') ||
                (groupIdx === 1 && activeTab === 'executives');
              return (
                <div
                  key={groupIdx}
                  className="home-faq__group"
                  style={{ display: isGroupActive ? 'block' : 'none' }}
                  aria-hidden={!isGroupActive}
                >
                  <div className="home-faq__list">
                    {group.items.map((item, itemIdx) => {
                      const isOpen = !!openIds[item.id];
                      const itemNumber = (itemIdx + 1).toString().padStart(2, '0');
                      return (
                        <div
                          key={item.id}
                          className={`home-faq__card ${isOpen ? 'is-open' : ''}`}
                        >
                          <button
                            type="button"
                            className="home-faq__card-head"
                            onClick={() => toggleFaq(item.id, item.question)}
                            aria-expanded={isOpen}
                          >
                            <div className="home-faq__card-left">
                              <span className="home-faq__card-number">{itemNumber}</span>
                              <h4 className="home-faq__card-question">{item.question}</h4>
                            </div>
                            <div className={`home-faq__card-toggle ${isOpen ? 'is-open' : ''}`}>
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <polyline points="6 9 12 15 18 9" />
                              </svg>
                            </div>
                          </button>

                          <motion.div
                            className="home-faq__card-body"
                            initial={false}
                            animate={{
                              height: isOpen ? 'auto' : 0,
                              opacity: isOpen ? 1 : 0,
                            }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div className="home-faq__card-answer-wrap">
                              <p className="home-faq__card-answer">{item.answer}</p>
                            </div>
                          </motion.div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * New CTA banner
 * ------------------------------------------------------------------------- */

export const NewCtaBanner = () => {
  return (
    <Container>
      <section
        className="home-new-cta"
        style={{ backgroundImage: `url(${ASSETS_URL.SOLUTIONS_FOOTER})` }}
      >
        <div className="home-new-cta__overlay" />
        <div className="home-new-cta__content">
          <h2 className="home-new-cta__title">
            See your own luminaires in a lit space.
          </h2>
          <Button
            type="button"
            varient="primary"
            url="/book-demo"
            className="home-new-cta__btn"
            onClick={() => {
              trackHomepageButtonClick('Book a 30-min briefing - CTA Banner', 'cta_banner', { destination: '/book-demo' });
            }}
          >
            Book a 30-min briefing
          </Button>
        </div>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * Microsoft for Startups
 * ------------------------------------------------------------------------- */

const MicrosoftBanner = () => {
  const isMobile = useSelector((state: RootState) => state.mobileSlice.isMobile);
  return (
    <div className="home-microsoft">
      <img
        src={isMobile ? ASSETS_URL.HOME_MICROSOFT_MOBILE : ASSETS_URL.HOME_MICROSOFT}
        alt="VisCommerce joins Microsoft for Startups exclusive program"
        loading="lazy"
      />
    </div>
  );
};

/* ----------------------------------------------------------------------------
 * Trust & Standards Section (Consolidated Scrollable View)
 * ------------------------------------------------------------------------- */

const TrustAndStandardsSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const targetRef = useRef<HTMLDivElement>(null);
  const isMobile = useSelector((state: RootState) => state.mobileSlice.isMobile);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    let newIndex = 0;
    if (latest > 0.33 && latest <= 0.66) {
      newIndex = 1;
    } else if (latest > 0.66) {
      newIndex = 2;
    }
    if (newIndex !== activeTab) {
      setActiveTab(newIndex);
    }
  });

  const tabs = [
    { label: isMobile ? 'Standards' : 'Standards & Compliance', id: 'standards' },
    { label: isMobile ? 'Khronos' : 'Khronos 3D Demos', id: 'khronos' },
    { label: isMobile ? 'Microsoft' : 'Microsoft for Startups', id: 'microsoft' },
  ];

  const handleTabClick = (index: number) => {
    setActiveTab(index);
    const container = targetRef.current;
    if (container) {
      const rect = container.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const totalScrollable = container.offsetHeight - window.innerHeight;
      const targetScroll = scrollTop + rect.top + (index / (tabs.length - 1)) * totalScrollable;

      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div
      ref={targetRef}
      className="home-trust-scroll-container is-sticky-layout"
    >
      <div className="home-trust-sticky-wrapper">
        <Container>
          <div className="home-section__header home-trust-header">
            <h2 className="home-section__title">Open standards. No <span style={{ whiteSpace: 'nowrap' }}>lock-in</span>. You own your twins.</h2>
          </div>

          <div className="home-trust-tabs-container">
            <div className="home-trust-tabs">
              {tabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`home-trust-tab ${activeTab === idx ? 'is-active' : ''}`}
                  onClick={() => handleTabClick(idx)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="home-trust-slider-wrapper">
            <motion.div
              className="home-trust-slider"
              style={{ y }}
            >
              <div className="home-trust-slide">
                <ComplianceStrip />
              </div>
              <div className="home-trust-slide">
                <KhronosVideo />
              </div>
              <div className="home-trust-slide">
                <MicrosoftBanner />
              </div>
            </motion.div>
          </div>
        </Container>
      </div>
    </div>
  );
};

/* ----------------------------------------------------------------------------
 * Video modal
 * ------------------------------------------------------------------------- */

const VideoModal = ({
  videoUrl,
  title = 'Spaces365 video',
  onClose,
}: {
  videoUrl: string;
  title?: string;
  onClose: () => void;
}) => {
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      ref={backdropRef}
      className="home-modal"
      onClick={(e) => {
        if (e.target !== backdropRef.current) return;
        onClose();
      }}
      role="presentation"
    >
      <div className="home-modal__body">
        <button
          type="button"
          className="home-modal__close"
          onClick={() => {
            onClose();
          }}
          aria-label="Close video"
        >
          ×
        </button>
        <div className="home-modal__frame">
          <iframe
            src={videoUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
};

/* ----------------------------------------------------------------------------
 * Spaces365 Features Slider
 * ------------------------------------------------------------------------- */

interface FeatureSlide {
  id: string;
  number: string;
  tabLabel: string;
  heading: string;
  description: string;
  pills: string[];
  isDouble?: boolean;
  leftMedia?: {
    image: string;
    points: string[];
  };
  rightMedia?: {
    image: string;
    points: string[];
  };
  image?: string;
}

const featureSlides: FeatureSlide[] = [
  {
    id: 'develop-space',
    number: '01',
    tabLabel: 'Space',
    heading: 'Your space, built to scale',
    description:
      'Start from photos or CAD files and get a true-to-size 3D space your buyers can actually walk through.',
    pills: ['AI reconstruction', 'CAD grade', 'BIM / IFC support'],
    isDouble: true,
    leftMedia: {
      image: ASSETS_URL.FEATURES_IMG_1,
      points: ['No CAD required', 'Street & Outdoor, Residential, Commercial etc.'],
    },
    rightMedia: {
      image: ASSETS_URL.FEATURES_IMG_1_5,
      points: ['CAD grade', 'From CAD (BIM, IFC etc.)'],
    },
  },
  {
    id: 'experience-luminaires',
    number: '02',
    tabLabel: 'Catalog3D',
    heading: 'Your catalog, as digital twins',
    description:
      'Each twin is built from your product data: shape, size, materials and light output.',
    pills: ['3D digital twin', 'IES profiles', 'CCT support'],
    image: ASSETS_URL.FEATURES_IMG_2,
  },
  {
    id: 'lighting-design',
    number: '03',
    tabLabel: 'Design',
    heading: 'Place light where it belongs',
    description:
      'Drag luminaires into the room, then move, rotate, and tune them with realistic shadows and reflections.',
    pills: ['Drag and drop', 'Realistic shadows', 'Cove, accent, and task'],
    image: ASSETS_URL.FEATURES_IMG_3,
  },
  {
    id: 'collaborate3d',
    number: '04',
    tabLabel: 'Collaborate3D',
    heading: 'Everyone in the same scene',
    description:
      'Designers, buyers, and owners review the same 3D space, live or on their own time, and settle trade-offs faster.',
    pills: ['Multi-stakeholder', 'Real-time', 'Asynchronous'],
    image: ASSETS_URL.FEATURES_IMG_4,
  },
  {
    id: 'photometry',
    number: '05',
    tabLabel: 'Photometry',
    heading: 'Calculations on industry-standard engines',
    description:
      'Calculations you can trust, built on industry-standard engines, with compliance checked as you design.',
    pills: ['AGi32', 'Radiance', 'Standards compliance'],
    image: ASSETS_URL.FEATURES_IMG_5,
  },
  {
    id: 'approvals',
    number: '06',
    tabLabel: 'Approvals',
    heading: 'From render to signature',
    description:
      'Share photorealistic images, video, and interactive walkthroughs that clients can approve in one step.',
    pills: ['Photoreal images and video', 'Walkthroughs', 'Sign-offs'],
    image: ASSETS_URL.FEATURES_IMG_6,
  },
];

const FeatureTabIcon = ({ id }: { id: string }) => {
  switch (id) {
    case 'develop-space':
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="12 2.27 12 12 20.73 16.96" />
          <line x1="12" y1="12" x2="3.27" y2="16.96" />
        </svg>
      );
    case 'experience-luminaires':
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      );
    case 'lighting-design':
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="5 9 2 12 5 15" />
          <polyline points="9 5 12 2 15 5" />
          <polyline points="15 19 12 22 9 19" />
          <polyline points="19 9 22 12 19 15" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <line x1="12" y1="2" x2="12" y2="22" />
        </svg>
      );
    case 'collaborate3d':
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'photometry':
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 15m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
          <path d="M13.45 13.55L15.5 9.5" />
          <path d="M6.4 20a9 9 0 1 1 11.2 0Z" />
        </svg>
      );
    case 'approvals':
    default:
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 20h16" />
          <path d="M6 16c1.5-4 3-8 4.5-8s1 4.5 2.5 4.5 2-2.5 3-2.5 1 2 2.5 2" />
        </svg>
      );
  }
};

const SpacesFeaturesSection = () => {
  const [index, setIndex] = useState(0);

  const activeCard = featureSlides[index];

  return (
    <Container>
      <section className="home-features">
        <div className="home-features__header">
          <h2 className="home-features__title">
            Six steps from an empty room to
            <br />a signed-off lighting plan.
          </h2>
        </div>

        <div className="home-features__card">
          <div className="home-features__layout">
            {/* Left Sidebar Tabs */}
            <div
              className="home-features__sidebar"
              role="tablist"
              aria-label="Spaces365 steps"
            >
              {featureSlides.map((slide, tabIdx) => {
                const isActive = tabIdx === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`home-features__tab${isActive ? ' is-active' : ''}`}
                    onClick={() => {
                      setIndex(tabIdx);
                      trackHomepageButtonClick(
                        `Features Tab - ${slide.tabLabel}`,
                        'features_section'
                      );
                    }}
                  >
                    <span className="home-features__tab-icon">
                      <FeatureTabIcon id={slide.id} />
                    </span>
                    <span className="home-features__tab-label">{slide.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Content Panel */}
            <div className="home-features__panel" role="tabpanel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCard.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="home-features__panel-inner"
                >
                  <div className="home-features__panel-top">
                    <h3 className="home-features__panel-heading">
                      {activeCard.heading}
                    </h3>
                    <p className="home-features__panel-desc">
                      {activeCard.description}
                    </p>
                    <div className="home-features__pills">
                      {activeCard.pills.map((pill) => (
                        <span key={pill} className="home-features__pill">
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="home-features__panel-media">
                    {activeCard.isDouble ? (
                      <div className="home-features__double-grid">
                        <div className="home-features__double-col">
                          <div className="home-features__double-img-wrap">
                            <img
                              src={activeCard.leftMedia?.image}
                              alt={`${activeCard.tabLabel} - AI reconstruction`}
                              className="home-features__double-img"
                              loading="eager"
                            />
                          </div>
                          <ul className="home-features__bullets">
                            {activeCard.leftMedia?.points.map((pt, i) => (
                              <li key={i} className="home-features__bullet-item">
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="home-features__double-col">
                          <div className="home-features__double-img-wrap">
                            <img
                              src={activeCard.rightMedia?.image}
                              alt={`${activeCard.tabLabel} - CAD import`}
                              className="home-features__double-img"
                              loading="eager"
                            />
                          </div>
                          <ul className="home-features__bullets">
                            {activeCard.rightMedia?.points.map((pt, i) => (
                              <li key={i} className="home-features__bullet-item">
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`home-features__single-img-wrap home-features__single-img-wrap--${activeCard.id}`}
                      >
                        <img
                          src={activeCard.image}
                          alt={activeCard.heading}
                          className="home-features__single-img"
                          loading="eager"
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Crawler & AI Accessible Feature List */}
        <div className="seo-crawler-fallback" aria-hidden="true">
          <h3>Six steps from an empty room to a signed-off lighting plan</h3>
          <ul>
            {featureSlides.map((slide) => (
              <li key={slide.id}>
                <h4>
                  {slide.number} {slide.tabLabel} — {slide.heading}
                </h4>
                <p>{slide.description}</p>
                <ul>
                  {slide.pills.map((pill) => (
                    <li key={pill}>{pill}</li>
                  ))}
                  {slide.leftMedia?.points.map((pt, i) => (
                    <li key={`l-${i}`}>{pt}</li>
                  ))}
                  {slide.rightMedia?.points.map((pt, i) => (
                    <li key={`r-${i}`}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * Industry Use Cases
 * ------------------------------------------------------------------------- */

const IndustrySplitImage: React.FC<{
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
}> = ({
  beforeImage,
  afterImage,
  beforeAlt = 'Before comparison',
  afterAlt = 'After comparison',
}) => {
    return (
      <div className="home-use-case-split">
        {/* Before Image (Full image on left) */}
        <div className="home-use-case-split__col">
          <img
            src={beforeImage}
            alt={beforeAlt}
            className="home-use-case-split__img"
            draggable={false}
            loading="lazy"
          />
        </div>

        {/* After Image (Full image on right) */}
        <div className="home-use-case-split__col">
          <img
            src={afterImage}
            alt={afterAlt}
            className="home-use-case-split__img"
            draggable={false}
            loading="lazy"
          />
        </div>

        {/* Vertical Divider Line */}
        <div className="home-use-case-split__line" />

        {/* Center Handle Badge */}
        <div className="home-use-case-split__handle" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#14213D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 3 12 9 6" />
            <polyline points="15 6 21 12 15 18" />
          </svg>
        </div>
      </div>
    );
  };

export const IndustryUseCases = () => {
  return (
    <Container>
      <section className="home-use-cases">
        <div className="home-use-cases__header">
          <span className="home-use-cases__eyebrow">INDUSTRY USE CASES</span>
          <h2 className="home-use-cases__title">
            See the transformation. Feel the impact.
          </h2>
        </div>

        <div className="home-use-cases__container">
          <div className="home-use-cases__grid">
            {/* Card 1: Commercial Retrofit */}
            <div className="home-use-case-card" data-segment="commercial">
              <IndustrySplitImage
                beforeImage={ASSETS_URL.USECASE_SEC3_IMG_1}
                afterImage={ASSETS_URL.USECASE_SEC3_IMG_2}
                beforeAlt="Commercial Retrofit Before"
                afterAlt="Commercial Retrofit After"
              />

              <div className="home-use-case-card__content">
                <div className="home-use-case-card__title-row">
                  <div className="home-use-case-card__icon-badge">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#14213D"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                      <path d="M10 6h4" />
                      <path d="M10 10h4" />
                      <path d="M10 14h4" />
                      <path d="M10 18h4" />
                    </svg>
                  </div>
                  <h3 className="home-use-case-card__title">
                    Commercial retrofit
                  </h3>
                </div>

                <p className="home-use-case-card__tagline">
                  Static mockups can't sell a renovation vision.
                </p>

                <p className="home-use-case-card__description">
                  Reimagine existing spaces and maximize value before a single wall comes down.
                </p>

                <div className="home-use-case-card__metrics">
                  <div className="home-use-case-card__metric">
                    <div className="home-use-case-card__metric-header">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#14213D"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
                        <polyline points="17 18 23 18 23 12" />
                      </svg>
                      <h4 className="home-use-case-card__metric-title">Lower costs</h4>
                    </div>
                    <span className="home-use-case-card__metric-subtitle">
                      Cut rework and downtime
                    </span>
                  </div>

                  <div className="home-use-case-card__metric">
                    <div className="home-use-case-card__metric-header">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#14213D"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <h4 className="home-use-case-card__metric-title">Faster turnaround</h4>
                    </div>
                    <span className="home-use-case-card__metric-subtitle">
                      Faster approvals
                    </span>
                  </div>

                  <div className="home-use-case-card__metric">
                    <div className="home-use-case-card__metric-header">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#14213D"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <polyline points="9 12 11 14 15 10" />
                      </svg>
                      <h4 className="home-use-case-card__metric-title">Higher ROI</h4>
                    </div>
                    <span className="home-use-case-card__metric-subtitle">
                      Value before build
                    </span>
                  </div>
                </div>

                <div className="home-use-case-card__footer-pill">
                  <div className="home-use-case-card__footer-star">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="#FFFFFF"
                      stroke="#FFFFFF"
                      strokeWidth="1"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <span className="home-use-case-card__footer-text">
                    Perfect for: <strong>offices, retail, hospitality, healthcare</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2: Residential New Construction */}
            <div className="home-use-case-card" data-segment="residential">
              <IndustrySplitImage
                beforeImage={ASSETS_URL.USECASE_SEC3_IMG_3}
                afterImage={ASSETS_URL.USECASE_SEC3_IMG_4}
                beforeAlt="Residential New Construction Before"
                afterAlt="Residential New Construction After"
              />

              <div className="home-use-case-card__content">
                <div className="home-use-case-card__title-row">
                  <div className="home-use-case-card__icon-badge">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#14213D"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                  </div>
                  <h3 className="home-use-case-card__title">
                    Residential new construction
                  </h3>
                </div>

                <p className="home-use-case-card__tagline">
                  Buyers can't commit to what they can't see.
                </p>

                <p className="home-use-case-card__description">
                  Build better from the ground up, with buyers confident before construction starts.
                </p>

                <div className="home-use-case-card__metrics">
                  <div className="home-use-case-card__metric">
                    <div className="home-use-case-card__metric-header">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#14213D"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                      <h4 className="home-use-case-card__metric-title">Visualize early</h4>
                    </div>
                    <span className="home-use-case-card__metric-subtitle">
                      Vision to life
                    </span>
                  </div>

                  <div className="home-use-case-card__metric">
                    <div className="home-use-case-card__metric-header">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#14213D"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="9 11 12 14 22 4" />
                        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                      </svg>
                      <h4 className="home-use-case-card__metric-title">Faster approvals</h4>
                    </div>
                    <span className="home-use-case-card__metric-subtitle">
                      Win sign-off fast
                    </span>
                  </div>

                  <div className="home-use-case-card__metric">
                    <div className="home-use-case-card__metric-header">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#14213D"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                      <h4 className="home-use-case-card__metric-title">Premium appeal</h4>
                    </div>
                    <span className="home-use-case-card__metric-subtitle">
                      Attract more buyers
                    </span>
                  </div>
                </div>

                <div className="home-use-case-card__footer-pill">
                  <div className="home-use-case-card__footer-star">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="#FFFFFF"
                      stroke="#FFFFFF"
                      strokeWidth="1"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <span className="home-use-case-card__footer-text">
                    Perfect for: <strong>custom homes, gated communities, villas, apartments</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * Interactive Use Cases Section (Light every space, your way)
 * ------------------------------------------------------------------------- */

type UseCaseProject = 'commercial' | 'residential' | 'street';
type UseCaseStage = 'new' | 'retrofit';
type UseCaseDrawings = 'cad' | 'no-cad';
type UseCaseSetting = 'indoor' | 'outdoor';

type UseCaseComboContent = {
  status: string;
  heading: string;
  description: string;
  pills: string[];
  image: string;
};

const USE_CASE_IMAGES: Record<`${UseCaseProject}_${UseCaseStage}_${UseCaseDrawings}`, string> = {
  'commercial_new_cad': ASSETS_URL.USECASE_COMMERCIAL_NEW_CAD,
  'commercial_new_no-cad': ASSETS_URL.USECASE_COMMERCIAL_NEW_NO_CAD,
  'commercial_retrofit_cad': ASSETS_URL.USECASE_COMMERCIAL_RETROFIT_CAD,
  'commercial_retrofit_no-cad': ASSETS_URL.USECASE_COMMERCIAL_RETROFIT_NO_CAD,
  'residential_new_cad': ASSETS_URL.USECASE_RESIDENTIAL_NEW_CAD,
  'residential_new_no-cad': ASSETS_URL.USECASE_RESIDENTIAL_NEW_NO_CAD,
  'residential_retrofit_cad': ASSETS_URL.USECASE_RESIDENTIAL_RETROFIT_CAD,
  'residential_retrofit_no-cad': ASSETS_URL.USECASE_RESIDENTIAL_RETROFIT_NO_CAD,
  'street_new_cad': ASSETS_URL.USECASE_STREET_NEW_CAD,
  'street_new_no-cad': ASSETS_URL.USECASE_STREET_NEW_NO_CAD,
  'street_retrofit_cad': ASSETS_URL.USECASE_STREET_RETROFIT_CAD,
  'street_retrofit_no-cad': ASSETS_URL.USECASE_STREET_RETROFIT_NO_CAD,
};

const USE_CASE_COMBOS: Record<string, Omit<UseCaseComboContent, 'image'>> = {
  'commercial_new_cad_indoor': {
    status: 'READY FOR PILOT',
    heading: 'Light the building before it is built.',
    description:
      "Specifiers place your luminaires in the architect's model, and the owner signs off the finished lighting before ceilings close.",
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'commercial_new_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Light the facade before the first fixture ships.',
    description:
      'Preview night-time lighting for towers and plazas, and check illuminance and glare before a pole is ordered.',
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'commercial_new_no-cad_indoor': {
    status: 'READY FOR PILOT',
    heading: 'Light the building before it is built.',
    description:
      "Specifiers place your luminaires in the architect's model, and the owner signs off the finished lighting before ceilings close.",
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'commercial_new_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Light the facade before the first fixture ships.',
    description:
      'Preview night-time lighting for towers and plazas, and check illuminance and glare before a pole is ordered.',
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'commercial_retrofit_cad_indoor': {
    status: 'READY FOR PILOT',
    heading: 'Show the upgrade without a site survey.',
    description:
      'Facility owners see the new lighting in the room they already occupy, with the standards checked.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'commercial_retrofit_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Prove the retrofit before the lift arrives.',
    description:
      'Replace harsh legacy fixtures on screen first. Owners compare before and after at night.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'commercial_retrofit_no-cad_indoor': {
    status: 'READY FOR PILOT',
    heading: 'Show the upgrade without a site survey.',
    description:
      'Facility owners see the new lighting in the room they already occupy, with the standards checked.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'commercial_retrofit_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Prove the retrofit before the lift arrives.',
    description:
      'Replace harsh legacy fixtures on screen first. Owners compare before and after at night.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'residential_new_cad_indoor': {
    status: 'DEMO-READY',
    heading: 'Let buyers choose their lighting before the walls close.',
    description:
      "Buyer, designer, analyst and builder agree on one plan from the builder's model.",
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'residential_new_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Design the garden after dark, before it is planted.',
    description:
      'Paths, facades and trees previewed at night, with glare checked for neighbors.',
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'residential_new_no-cad_indoor': {
    status: 'DEMO-READY',
    heading: 'Let buyers choose their lighting before the walls close.',
    description:
      "Buyer, designer, analyst and builder agree on one plan from the builder's model.",
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'residential_new_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Design the garden after dark, before it is planted.',
    description:
      'Paths, facades and trees previewed at night, with glare checked for neighbors.',
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'residential_retrofit_cad_indoor': {
    status: 'DEMO-READY',
    heading: 'Show homeowners the new light in their own room.',
    description:
      'Layered scenes replace flat ceiling light, previewed room by room before anything is installed.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'residential_retrofit_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Refresh the exterior without guesswork.',
    description:
      'Compare existing and proposed lighting on the home itself, and approve with the family.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'residential_retrofit_no-cad_indoor': {
    status: 'DEMO-READY',
    heading: 'Show homeowners the new light in their own room.',
    description:
      'Layered scenes replace flat ceiling light, previewed room by room before anything is installed.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'residential_retrofit_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Refresh the exterior without guesswork.',
    description:
      'Compare existing and proposed lighting on the home itself, and approve with the family.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'street_new_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Light the new street before the council votes.',
    description:
      'Load the road or site CAD or IFC, place poles and luminaires, and show city, utility and DOT the lit result before the RFP closes.',
    pills: ['Win the spec', 'Catch concerns earlier', 'Faster sign-off'],
  },
  'street_new_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'No CAD? Rebuild the site from photos.',
    description:
      'Start from photos of the street or site. Place your luminaires and check glare, spill and uniformity before the project is drawn.',
    pills: ['Win the spec', 'Catch concerns earlier', 'Faster sign-off'],
  },
  'street_retrofit_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Show the street upgrade before the poles change.',
    description:
      'Load the existing road CAD, swap in your luminaires and compare coverage and uniformity with what is there today, before install.',
    pills: ['Win the retrofit', 'Catch concerns earlier', 'Faster sign-off'],
  },
  'street_retrofit_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Capture the street as it is. Light it as it could be.',
    description:
      'No drawings? Rebuild the existing street or site from photos and show the council your luminaire lit on it before they approve.',
    pills: ['Win the retrofit', 'Catch concerns earlier', 'Faster sign-off'],
  },
};

export const UseCasesInteractiveSection = () => {
  const [project, setProject] = useState<UseCaseProject>('commercial');
  const [stage, setStage] = useState<UseCaseStage>('new');
  const [drawings, setDrawings] = useState<UseCaseDrawings>('cad');
  const [setting, setSetting] = useState<UseCaseSetting>('indoor');

  const effectiveSetting: UseCaseSetting = project === 'street' ? 'outdoor' : setting;

  const handleProjectChange = (nextProject: UseCaseProject) => {
    setProject(nextProject);
    if (nextProject === 'street') {
      setSetting('outdoor');
    }
    trackHomepageButtonClick(`UseCase Project: ${nextProject}`, 'use_cases_interactive');
  };

  const comboKey = `${project}_${stage}_${drawings}_${effectiveSetting}`;
  const imageKey = `${project}_${stage}_${drawings}` as const;

  const comboText =
    USE_CASE_COMBOS[comboKey] || USE_CASE_COMBOS['commercial_new_cad_indoor'];
  const currentImage = USE_CASE_IMAGES[imageKey];

  return (
    <Container>
      <section className="home-uc-interactive">
        <div className="home-uc-interactive__top-header">
          <h2 className="home-uc-interactive__top-title">
            Light every space, your way
          </h2>
          <p className="home-uc-interactive__top-subtitle">
            Pick a slice of the wheel to see how Spaces365
            <br />
            works for that project.
          </p>
        </div>

        <div className="home-uc-interactive__card" data-segment={project}>
          <div className="home-uc-interactive__intro">
            <span className="home-uc-interactive__eyebrow">USE CASES</span>
            <h3 className="home-uc-interactive__title">
              Every project in your pipeline. One workflow.
            </h3>
            <p className="home-uc-interactive__subtitle">
              Commercial or residential, new build or retrofit, with drawings or without,
              indoors or out. Spaces365 adapts how a space is captured. Everything after
              that stays the same.
            </p>
          </div>

          <div className="home-uc-interactive__filters">
            {/* PROJECT */}
            <div className="home-uc-interactive__filter-group">
              <span className="home-uc-interactive__filter-label">PROJECT</span>
              <div className="home-uc-interactive__segmented" role="group" aria-label="Project type">
                <button
                  type="button"
                  className={`home-uc-interactive__seg-btn ${project === 'commercial' ? 'is-active' : ''}`}
                  onClick={() => handleProjectChange('commercial')}
                >
                  Commercial
                </button>
                <button
                  type="button"
                  className={`home-uc-interactive__seg-btn ${project === 'residential' ? 'is-active' : ''}`}
                  onClick={() => handleProjectChange('residential')}
                >
                  Residential
                </button>
                <button
                  type="button"
                  className={`home-uc-interactive__seg-btn ${project === 'street' ? 'is-active' : ''}`}
                  onClick={() => handleProjectChange('street')}
                >
                  Street &amp; Outdoor
                </button>
              </div>
            </div>

            {/* STAGE */}
            <div className="home-uc-interactive__filter-group">
              <span className="home-uc-interactive__filter-label">STAGE</span>
              <div className="home-uc-interactive__segmented" role="group" aria-label="Project stage">
                <button
                  type="button"
                  className={`home-uc-interactive__seg-btn ${stage === 'new' ? 'is-active' : ''}`}
                  onClick={() => {
                    setStage('new');
                    trackHomepageButtonClick('UseCase Stage: new', 'use_cases_interactive');
                  }}
                >
                  New construction
                </button>
                <button
                  type="button"
                  className={`home-uc-interactive__seg-btn ${stage === 'retrofit' ? 'is-active' : ''}`}
                  onClick={() => {
                    setStage('retrofit');
                    trackHomepageButtonClick('UseCase Stage: retrofit', 'use_cases_interactive');
                  }}
                >
                  Retrofit
                </button>
              </div>
            </div>

            {/* DRAWINGS */}
            <div className="home-uc-interactive__filter-group">
              <span className="home-uc-interactive__filter-label">DRAWINGS</span>
              <div className="home-uc-interactive__segmented" role="group" aria-label="Drawings availability">
                <button
                  type="button"
                  className={`home-uc-interactive__seg-btn ${drawings === 'cad' ? 'is-active' : ''}`}
                  onClick={() => {
                    setDrawings('cad');
                    trackHomepageButtonClick('UseCase Drawings: cad', 'use_cases_interactive');
                  }}
                >
                  CAD
                </button>
                <button
                  type="button"
                  className={`home-uc-interactive__seg-btn ${drawings === 'no-cad' ? 'is-active' : ''}`}
                  onClick={() => {
                    setDrawings('no-cad');
                    trackHomepageButtonClick('UseCase Drawings: no-cad', 'use_cases_interactive');
                  }}
                >
                  No CAD
                </button>
              </div>
            </div>

            {/* SETTING */}
            <div className="home-uc-interactive__filter-group">
              <span className="home-uc-interactive__filter-label">SETTING</span>
              <div className="home-uc-interactive__segmented" role="group" aria-label="Project setting">
                <button
                  type="button"
                  disabled={project === 'street'}
                  className={`home-uc-interactive__seg-btn ${effectiveSetting === 'indoor' ? 'is-active' : ''} ${project === 'street' ? 'is-disabled' : ''}`}
                  onClick={() => {
                    if (project !== 'street') {
                      setSetting('indoor');
                      trackHomepageButtonClick('UseCase Setting: indoor', 'use_cases_interactive');
                    }
                  }}
                >
                  Indoor
                </button>
                <button
                  type="button"
                  className={`home-uc-interactive__seg-btn ${effectiveSetting === 'outdoor' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSetting('outdoor');
                    trackHomepageButtonClick('UseCase Setting: outdoor', 'use_cases_interactive');
                  }}
                >
                  Outdoor
                </button>
              </div>
            </div>
          </div>

          <div className="home-uc-interactive__body">
            <div className="home-uc-interactive__media">
              <img
                key={currentImage}
                src={currentImage}
                alt={comboText.heading}
                className="home-uc-interactive__img"
              />
            </div>

            <div className="home-uc-interactive__content">
              <div className="home-uc-interactive__status">
                <span
                  className={`home-uc-interactive__status-dot ${
                    comboText.status === 'DEMO-READY'
                      ? 'home-uc-interactive__status-dot--filled'
                      : ''
                  }`}
                  aria-hidden="true"
                />
                <span>{comboText.status}</span>
              </div>
              <h4 className="home-uc-interactive__heading">{comboText.heading}</h4>
              <p className="home-uc-interactive__desc">{comboText.description}</p>
              <div className="home-uc-interactive__pills">
                {comboText.pills.map((pill) => (
                  <span key={pill} className="home-uc-interactive__pill">
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * How It Works Section (Catalog to Interactive 3D)
 * ------------------------------------------------------------------------- */

export const HowItWorksCatalogSection = () => {
  const steps = [
    {
      id: 'upload-data',
      title: 'Upload your data',
      description: 'Share product specs, IES files & CAD models.',
      image: ASSETS_URL.HOW_IT_WORKS_IMG_1,
    },
    {
      id: 'build-twins',
      title: 'We build your digital twins',
      description: 'Get photorealistic, photometrically accurate 3D models.',
      image: ASSETS_URL.HOW_IT_WORKS_IMG_2,
    },
    {
      id: 'team-sells',
      title: 'Your team sells with it',
      description: 'Power showrooms, demos & sales with interactive 3D.',
      image: ASSETS_URL.HOW_IT_WORKS_IMG_3,
    },
  ];

  const channels = [
    {
      id: 'b2b',
      tag: 'B2B',
      title: 'SaaS for your sales channel',
      description:
        'Reps, agents and specifiers work in Spaces365 with your catalog preloaded.',
    },
    {
      id: 'b2b2c',
      tag: 'B2B2C',
      title: 'Enhanced eCommerce for retail',
      description:
        'Retail shoppers place your fixtures in their own rooms, in the browser or in AR.',
    },
    {
      id: 'b2g',
      tag: 'B2G',
      title: 'Public-sector approvals',
      description:
        'Cities, utilities and DOTs review your luminaire on their own street, in one shared room.',
    },
  ];

  return (
    <Container>
      <section className="home-how-works">
        <div className="home-how-works__header">
          <span className="home-how-works__eyebrow">HOW IT WORKS</span>
          <h2 className="home-how-works__title">
            From product catalog to interactive 3D in{' '}
            <span className="home-how-works__title-highlight">three steps</span>
          </h2>
        </div>

        <div className="home-how-works__container">
          <div className="home-how-works__flow">
            {steps.map((step) => (
              <div key={step.id} className="home-how-works__card">
                <div className="home-how-works__card-image-wrap">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="home-how-works__card-img"
                    loading="lazy"
                  />
                </div>
                <div className="home-how-works__card-content">
                  <h3 className="home-how-works__card-title">{step.title}</h3>
                  <ul className="home-how-works__card-bullets">
                    <li className="home-how-works__card-desc">{step.description}</li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="home-how-works__channels">
          {channels.map((channel) => (
            <div key={channel.id} className="home-how-works__channel-card">
              <span className="home-how-works__channel-tag">{channel.tag}</span>
              <h3 className="home-how-works__channel-title">{channel.title}</h3>
              <p className="home-how-works__channel-desc">{channel.description}</p>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * What changes with 3D commerce?
 * ------------------------------------------------------------------------- */

export const CommerceComparisonSection = () => {
  return (
    <Container>
      <section className="home-commerce-comparison">
        <h2 className="home-commerce-comparison__title">
          What changes with 3D commerce?
        </h2>

        <div className="home-commerce-comparison__container">
          {/* Top Pill Badges (Desktop) */}
          <div className="home-commerce-comparison__pills">
            <span className="home-commerce-comparison__pill home-commerce-comparison__pill--default">
              Traditional Spec
            </span>
            <span className="home-commerce-comparison__pill home-commerce-comparison__pill--active">
              Spaces365 Experience
            </span>
          </div>

          <div className="home-commerce-comparison__grid">
            {/* Card 1 Wrapper */}
            <div className="home-commerce-card-wrapper">
              {/* Mobile Pill Badge */}
              <div className="home-commerce-card__mobile-pill-wrap">
                <span className="home-commerce-comparison__pill home-commerce-comparison__pill--default">
                  Traditional Spec
                </span>
              </div>

              {/* Card 1: The Old Way */}
              <div className="home-commerce-card home-commerce-card--old">
                <div className="home-commerce-card__header">
                  <span className="home-commerce-card__eyebrow home-commerce-card__eyebrow--old">
                    THE OLD WAY
                  </span>
                  <h3 className="home-commerce-card__title">
                    The flat specification
                  </h3>
                  <p className="home-commerce-card__subtitle">
                    Static documents. Limited context. Missed opportunities.
                  </p>
                </div>

                <div className="home-commerce-card__image-wrap">
                  <img
                    src={ASSETS_URL.SEC4_IMG_1}
                    alt="The Flat Specification - The Old Way"
                    className="home-commerce-card__img"
                    loading="lazy"
                  />
                </div>

                <ul className="home-commerce-card__list home-commerce-card__list--old">
                  <li className="home-commerce-card__item">
                    <span className="home-commerce-card__chevron" aria-hidden="true">&gt;</span>
                    <span>Static PDF spec sheets without real lighting physics</span>
                  </li>
                  <li className="home-commerce-card__item">
                    <span className="home-commerce-card__chevron" aria-hidden="true">&gt;</span>
                    <span>Blind purchase approvals based on theoretical lumen values</span>
                  </li>
                  <li className="home-commerce-card__item">
                    <span className="home-commerce-card__chevron" aria-hidden="true">&gt;</span>
                    <span>Iterative email chains to adjust optical variables</span>
                  </li>
                  <li className="home-commerce-card__item">
                    <span className="home-commerce-card__chevron" aria-hidden="true">&gt;</span>
                    <span>Significant material waste in physical on-site mockups</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2 Wrapper */}
            <div className="home-commerce-card-wrapper">
              {/* Mobile Pill Badge */}
              <div className="home-commerce-card__mobile-pill-wrap">
                <span className="home-commerce-comparison__pill home-commerce-comparison__pill--active">
                  Spaces365 Experience
                </span>
              </div>

              {/* Card 2: A Better Way */}
              <div className="home-commerce-card home-commerce-card--better">
                <div className="home-commerce-card__header">
                  <span className="home-commerce-card__eyebrow home-commerce-card__eyebrow--better">
                    A BETTER WAY
                  </span>
                  <h3 className="home-commerce-card__title">
                    Interactive 3D specification
                  </h3>
                  <p className="home-commerce-card__subtitle">
                    Real products. Real lighting. Real decisions.
                  </p>
                </div>

                <div className="home-commerce-card__image-wrap">
                  <img
                    src={ASSETS_URL.SEC4_IMG_2}
                    alt="Interactive 3D Specification - Spaces365 Experience"
                    className="home-commerce-card__img"
                    loading="lazy"
                  />
                </div>

                <ul className="home-commerce-card__list home-commerce-card__list--better">
                  <li className="home-commerce-card__item">
                    <span className="home-commerce-card__check-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14213D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="9 12 11 14 15 10" />
                      </svg>
                    </span>
                    <span>
                      <strong>Real-World 3D Representation</strong> — Accurate products, spaces &amp; lighting data.
                    </span>
                  </li>
                  <li className="home-commerce-card__item">
                    <span className="home-commerce-card__check-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14213D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="9 12 11 14 15 10" />
                      </svg>
                    </span>
                    <span>
                      <strong>Live Lighting Configuration</strong> — Adjust CCT, intensity, beam angle &amp; fixtures.
                    </span>
                  </li>
                  <li className="home-commerce-card__item">
                    <span className="home-commerce-card__check-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14213D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="9 12 11 14 15 10" />
                      </svg>
                    </span>
                    <span>
                      <strong>Photometric Validation</strong> — Visualize &amp; validate real-world performance.
                    </span>
                  </li>
                  <li className="home-commerce-card__item">
                    <span className="home-commerce-card__check-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14213D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="9 12 11 14 15 10" />
                      </svg>
                    </span>
                    <span>
                      <strong>Collaborative Sign-Off &amp; Purchase</strong> — Share, approve &amp; move from spec to order.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

/* ----------------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------------- */

const Home = () => {
  useDocumentMetadata(ROUTES_METADATA['/']);

  const dark = useSelector((state: RootState) => state.themeSlice.dark);
  const [activeVideo, setActiveVideo] = useState<{ url: string; title: string } | null>(null);

  useImagePreload([
    ASSETS_URL.HOME_HERO_DARK,
    ASSETS_URL.HOME_HERO_LIGHT,
    typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches
      ? ASSETS_URL.HERO_SPLAT_PLACEHOLDER_MOBILE
      : ASSETS_URL.HERO_SPLAT_PLACEHOLDER_DESKTOP,
    ASSETS_URL.HOME_STATS_BG_1,
    ASSETS_URL.HOME_STATS_BG_2,
    ASSETS_URL.HOME_STATS_BG_3,
    ASSETS_URL.COLLABORATION_3D,
    ASSETS_URL.OUTCOMES_THUMB_1,
    ASSETS_URL.OUTCOMES_THUMB_2,
    ASSETS_URL.OUTCOMES_THUMB_3,
    ASSETS_URL.EXTERIOR_LIGHTING_IMG,
    ASSETS_URL.SOLUTIONS_STREET,
    ASSETS_URL.USECASE_COMMERCIAL,
    ASSETS_URL.USECASE_RESIDENTIAL,
    ASSETS_URL.USECASE_SEC3_IMG_1,
    ASSETS_URL.USECASE_SEC3_IMG_2,
    ASSETS_URL.USECASE_SEC3_IMG_3,
    ASSETS_URL.USECASE_SEC3_IMG_4,
    ASSETS_URL.HOW_IT_WORKS_IMG_1,
    ASSETS_URL.HOW_IT_WORKS_IMG_2,
    ASSETS_URL.HOW_IT_WORKS_IMG_3,
    ASSETS_URL.SEC4_IMG_1,
    ASSETS_URL.SEC4_IMG_2,
    ASSETS_URL.FEATURES_IMG_1,
    ASSETS_URL.FEATURES_IMG_1_5,
    ASSETS_URL.FEATURES_IMG_2,
    ASSETS_URL.FEATURES_IMG_3,
    ASSETS_URL.FEATURES_IMG_4,
    ASSETS_URL.FEATURES_IMG_5,
    ASSETS_URL.FEATURES_IMG_6,
    ASSETS_URL.SOLUTIONS_FOOTER,
    ASSETS_URL.USECASE_COMMERCIAL_NEW_CAD,
    ASSETS_URL.USECASE_COMMERCIAL_NEW_NO_CAD,
    ASSETS_URL.USECASE_COMMERCIAL_RETROFIT_CAD,
    ASSETS_URL.USECASE_COMMERCIAL_RETROFIT_NO_CAD,
    ASSETS_URL.USECASE_RESIDENTIAL_NEW_CAD,
    ASSETS_URL.USECASE_RESIDENTIAL_NEW_NO_CAD,
    ASSETS_URL.USECASE_RESIDENTIAL_RETROFIT_CAD,
    ASSETS_URL.USECASE_RESIDENTIAL_RETROFIT_NO_CAD,
    ASSETS_URL.USECASE_STREET_NEW_CAD,
    ASSETS_URL.USECASE_STREET_NEW_NO_CAD,
    ASSETS_URL.USECASE_STREET_RETROFIT_CAD,
    ASSETS_URL.USECASE_STREET_RETROFIT_NO_CAD
  ]);

  return (
    <main className={`home ${dark ? 'home--dark' : 'home--light'}`}>
      <Hero
        onPlayVideo={(url, title) =>
          setActiveVideo({ url, title: title || 'Spaces365 video' })
        }
      />
      <Spaces365Problem />
      <Spaces365Solution />
      <Spaces365Why />
      <Spaces365Plan />
      <OutcomesSection
        onPlayVideo={(url, title) =>
          setActiveVideo({ url, title: title || 'Spaces365 video' })
        }
      />
      <ExteriorLightingSection />
      <SpacesFeaturesSection />
      {/* <ProblemSection /> */}
      {/* <IndustryUseCases /> */}
      <UseCasesInteractiveSection />
      <HowItWorksCatalogSection />
      <HomeFaqSection />
      {/* <NewCtaBanner /> */}
      <TrustAndStandardsSection />
      {activeVideo && (
        <VideoModal
          videoUrl={activeVideo.url}
          title={activeVideo.title}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </main>
  );
};

export default Home;
