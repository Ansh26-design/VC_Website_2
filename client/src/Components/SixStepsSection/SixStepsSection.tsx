import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSETS_URL } from '../../Common/constants';
import './SixStepsSection.css';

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

type SixStepsSectionProps = {
  /** Called with the tab label when a step is picked (analytics). */
  onSelect?: (tabLabel: string) => void;
};

/** "Six steps from an empty room to a signed-off lighting plan." Steps on the left, the step on the right. */
const SixStepsSection = ({ onSelect }: SixStepsSectionProps) => {
  const [index, setIndex] = useState(0);

  const activeCard = featureSlides[index];

  return (
    <div className="six-steps">
        <div className="six-steps__header">
          <h2 className="six-steps__title">
            Six steps from an empty room to
            <br />a signed-off lighting plan.
          </h2>
        </div>

        <div className="six-steps__card">
          <div className="six-steps__layout">
            {/* Left Sidebar Tabs */}
            <div
              className="six-steps__sidebar"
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
                    className={`six-steps__tab${isActive ? ' is-active' : ''}`}
                    onClick={() => {
                      setIndex(tabIdx);
                      onSelect?.(slide.tabLabel);
                    }}
                  >
                    <span className="six-steps__tab-icon">
                      <FeatureTabIcon id={slide.id} />
                    </span>
                    <span className="six-steps__tab-label">{slide.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Content Panel */}
            <div className="six-steps__panel" role="tabpanel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCard.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="six-steps__panel-inner"
                >
                  <div className="six-steps__panel-top">
                    <h3 className="six-steps__panel-heading">
                      {activeCard.heading}
                    </h3>
                    <p className="six-steps__panel-desc">
                      {activeCard.description}
                    </p>
                    <div className="six-steps__pills">
                      {activeCard.pills.map((pill) => (
                        <span key={pill} className="six-steps__pill">
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="six-steps__panel-media">
                    {activeCard.isDouble ? (
                      <div className="six-steps__double-grid">
                        <div className="six-steps__double-col">
                          <div className="six-steps__double-img-wrap">
                            <img
                              src={activeCard.leftMedia?.image}
                              alt={`${activeCard.tabLabel} - AI reconstruction`}
                              className="six-steps__double-img"
                              loading="eager"
                            />
                          </div>
                          <ul className="six-steps__bullets">
                            {activeCard.leftMedia?.points.map((pt, i) => (
                              <li key={i} className="six-steps__bullet-item">
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="six-steps__double-col">
                          <div className="six-steps__double-img-wrap">
                            <img
                              src={activeCard.rightMedia?.image}
                              alt={`${activeCard.tabLabel} - CAD import`}
                              className="six-steps__double-img"
                              loading="eager"
                            />
                          </div>
                          <ul className="six-steps__bullets">
                            {activeCard.rightMedia?.points.map((pt, i) => (
                              <li key={i} className="six-steps__bullet-item">
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`six-steps__single-img-wrap six-steps__single-img-wrap--${activeCard.id}`}
                      >
                        <img
                          src={activeCard.image}
                          alt={activeCard.heading}
                          className="six-steps__single-img"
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
    </div>
  );
};

export default SixStepsSection;
