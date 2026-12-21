import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS_URL } from '../../Common/constants';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import './WhitepaperPage.css';

interface SourceItem {
  id: number;
  t: string;
  u: string;
}

interface CapabilityItem {
  id: string;
  name: string;
  img: string;
  caption: string;
  body: string;
  businessImpact: string;
  tags: string[];
}

interface OutcomeItem {
  id: string;
  k: string;
  title: string;
  description: React.ReactNode;
}

const SOURCES: SourceItem[] = [
  {
    id: 1,
    t: 'VisCommerce, Spaces365 platform and home page',
    u: 'https://viscommerce.com/spaces365-platform',
  },
  {
    id: 2,
    t: 'VisCommerce, Solutions and use cases',
    u: 'https://viscommerce.com/solutions-use-cases',
  },
  {
    id: 3,
    t: 'IMARC Group, U.S. LED lighting market 2026–2034',
    u: 'https://www.imarcgroup.com/United-States-Led-Lighting-Market',
  },
  {
    id: 4,
    t: "LEDinside, DOE GATEWAY report on Portland's LED streetlight conversion",
    u: 'https://ledinside.com/news/2024/09/doe_publishes_gateway_report_on_portlands_led_streetlight_conversion',
  },
  {
    id: 5,
    t: 'LEDinside, LED streetlights are popular in United States (Northeast Group survey)',
    u: 'https://ledinside.com/node/16251',
  },
  {
    id: 6,
    t: 'LightNow, DOE estimates of area and roadway LED penetration',
    u: 'https://www.lightnowblog.com/category/craigs-lighting-articles/page/9/',
  },
  {
    id: 7,
    t: 'Forisk, U.S. housing starts outlook, Q3 2026 update',
    u: 'https://forisk.com/u-s-housing-starts-outlook-q3-2026-update/',
  },
  {
    id: 8,
    t: 'Global Industry Analysts via GII, LED retrofit market',
    u: 'https://giikorea.co.kr/report/go1763222-led-retrofit.html',
  },
  {
    id: 9,
    t: 'Ameresco, LED street and area lighting',
    u: 'https://www.ameresco.com/led-street-and-area-lighting/',
  },
  {
    id: 10,
    t: 'Electrical Contractor, LED streetlights giving neighborhoods the blues (reprint)',
    u: 'https://ozguryazilim.itu.edu.tr/qa.back/720/led-streetlights-are-giving-neighborhoods-the-blues',
  },
];

const Ref: React.FC<{ n: number }> = ({ n }) => (
  <sup className="wp-ref">
    <a href="#sources" aria-label={`Source ${n}`}>
      [{n}]
    </a>
  </sup>
);

const PAINS: [string, string][] = [
  [
    'Bids decided on imagination',
    'RFP responses compete on photometric reports and price tables that evaluators struggle to picture. The most persuasive proposal is often not the best product.',
  ],
  [
    'Mock-ups that eat margin',
    'Physical mock-ups and sample installations consume weeks, freight and labor, and are discarded after a single decision.',
  ],
  [
    'Approval loops',
    'Owners, architects, councils and residents each review in sequence. Every round of rendering or revision adds days and invites value engineering.',
  ],
  [
    'Spec-to-install mismatch',
    'When what was approved differs from what is installed, the result is complaints, change orders, returns and lasting damage to the specification relationship.',
  ],
  [
    'Upsell left on the table',
    'Buyers cannot see the difference a premium luminaire or better optic makes, so they default to the base option.',
  ],
  [
    'Value proven too late',
    'Energy, glare and visual comfort benefits are measured after commissioning instead of being used to close the sale.',
  ],
];

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'space',
    name: 'Space',
    img: ASSETS_URL.WHITE_PAPER_IMG_2,
    caption:
      "A customer's space captured as a 3D digital twin, from CAD / BIM where it exists and from photographs where it does not.",
    body:
      "Every project starts with the customer's actual space — a municipal corridor, a showhome kitchen, an office floor or a lobby. Spaces365 builds it as a 3D digital twin that keeps shape, size and material accurate. When CAD data is available (BIM / IFC), it is imported directly. When it is not — the normal case in street corridors and commercial retrofits — AI reconstruction builds the twin from ordinary photographs.",
    businessImpact:
      'Your team designs against the real space, not a guess. The bid reflects actual dimensions and surfaces, so quantities, placements and lighting levels hold up on site.',
    tags: [
      'BIM / IFC import',
      'No-CAD twins reconstructed by AI from photographs',
      'Interior, exterior and street corridors',
      'Street, residential and commercial spaces',
    ],
  },
  {
    id: 'catalog',
    name: 'Catalog3D',
    img: ASSETS_URL.WHITE_PAPER_IMG_3,
    caption:
      'High-fidelity 3D luminaire twins carrying shape, size, material, IES photometric profiles and CCT options.',
    body:
      'Catalog3D is a digital catalog that scales past the walls of any physical showroom. Luminaires are organized by category and sub-category and modelled in 3D with accurate shape, size, finish and material. Buyers zoom and rotate each product, see it standalone and in-scene, and experience its real light: watts, lumens, candelas, IES photometric profiles and CCT options are simulated, not just listed.',
    businessImpact:
      'Your entire line — roadway cobraheads, architectural pendants, recessed packages and retrofit kits — is in front of every buyer without floor space, samples or freight.',
    tags: [
      'High-fidelity 3D luminaire twins',
      'IES photometric profiles',
      'Selectable CCT and optic options',
      'Standalone and in-scene preview',
    ],
  },
  {
    id: 'design',
    name: 'Design',
    img: ASSETS_URL.WHITE_PAPER_IMG_4,
    caption:
      'Drag-and-drop lighting layout with real-time controls for placement, dimming and color temperature.',
    body:
      'Designers place luminaires from Catalog3D into the captured space with drag-and-drop, move and rotate controls. Real-time controls adjust placement, dimming schedules, house-side shields and color temperature (CCT). The 3D engine generates shadows, reflections and ambient occlusion so the result reads as a real lit environment.',
    businessImpact:
      'A persuasive, customer-specific lighting layout in hours instead of days — and one your sales and specification teams can adjust live with the buyer.',
    tags: [
      'Drag-and-drop lighting layout',
      'Real-time placement, dimming and CCT',
      'Shadows, reflections and ambient occlusion',
      'Sample furniture and surface finishes',
    ],
  },
  {
    id: 'collab',
    name: 'Collaborate3D',
    img: ASSETS_URL.WHITE_PAPER_IMG_5,
    caption:
      'Multi-user 3D sessions where owners, designers, reps and approvers review the same lit space together.',
    body:
      'Lighting decisions involve many stakeholders — city engineers and councils, builders and homebuyers, facility directors and CFOs. Collaborate3D brings them into shared multi-user 3D sessions, in real time or asynchronously, with role-based permissions and version history so consensus forms quickly.',
    businessImpact:
      'Replaces sequential review loops with a single shared session, compressing approval cycles and reducing exposure to value engineering.',
    tags: [
      'Multi-user 3D sessions',
      'Real-time and asynchronous review',
      'Read / edit permissions',
      'Version control and annotations',
    ],
  },
  {
    id: 'photo',
    name: 'Photometry',
    img: ASSETS_URL.WHITE_PAPER_IMG_6,
    caption:
      'Calculated from your IES data with Radiance; you can check the same scene in AGi32. Works with Autodesk Revit (IFC) workflows.',
    body:
      'Because the luminaire twins carry real IES data and lighting is calculated from that IES data with Radiance — and you can check the same scene in AGi32 — the walkthrough a buyer approves is grounded in engineering data, not a marketing illustration. VisCommerce states that its Radiance lighting calculations typically finish in minutes, complete with illuminance heat maps and glare analysis.',
    businessImpact:
      'Compliance is checked inside the same visual twin the buyer approves — reducing separate desktop re-modelling and keeping the visual consistent with the compliance package.',
    tags: [
      'Radiance calculations, checkable in AGi32',
      'Autodesk Revit workflow compatibility',
      'Radiance calculations in minutes',
      'Illuminance heat maps and glare analysis',
    ],
  },
  {
    id: 'approve',
    name: 'Approvals',
    img: ASSETS_URL.WHITE_PAPER_IMG_7,
    caption:
      'Interactive photorealistic walkthroughs, including 3D Gaussian splatting, and GPU cloud renders for sign-off.',
    body:
      'When the design is ready, Spaces365 delivers interactive photorealistic walkthroughs — including 3D Gaussian splatting — alongside high-definition images and videos rendered on a GPU cloud using Blender and Cycles. Stakeholders walk through the lit space in a browser session for confident go / no-go sign-off before a single luminaire is ordered.',
    businessImpact:
      'Moves sign-off from weeks to days and proves light levels, glare, color temperature and visual comfort before installation.',
    tags: [
      'Interactive photorealistic walkthroughs',
      '3D Gaussian splatting',
      'GPU cloud renders (Blender / Cycles)',
      'Formal go / no-go sign-off record',
    ],
  },
];

const MATRIX_DATA: Record<string, Record<string, number>> = {
  win: { space: 2, catalog: 2, design: 2, collab: 1, photo: 2, approve: 2 },
  approve: { space: 1, catalog: 1, design: 2, collab: 2, photo: 2, approve: 2 },
  value: { space: 2, catalog: 2, design: 2, collab: 1, photo: 2, approve: 2 },
};

const MATRIX_NOTES: Record<string, string> = {
  win: 'Respond to RFPs with the buyer’s own corridor, floor plan or office lit by your products before the RFP closes. Space, Catalog3D, Design and Photometry turn a paper bid into an interactive proof.',
  approve:
    'Replace sequential review rounds across councils, architects, builders and finance with shared Collaborate3D sessions and interactive photorealistic walkthroughs in Approvals.',
  value:
    'Show light levels, glare, color temperature and energy outcomes while the decision is still open — replacing costly physical mock-ups and preventing post-install change orders.',
};

const TECH_STACK: [string, string, string][] = [
  [
    '3D asset format',
    'glTF',
    'The Khronos Group standard for 3D on the web — the de facto 3DCommerce format. Your product models remain portable and are never locked into one vendor.',
  ],
  [
    'Real-time 3D & splatting',
    'three.js & 3D Gaussian splatting',
    'Hardened open-source 3D runtime and interactive photorealistic walkthrough rendering in the browser with no plug-ins required.',
  ],
  [
    'User interface',
    'React',
    'Proven open-source UI library used across enterprise software.',
  ],
  [
    'Collaboration',
    'Yjs (CRDT)',
    'Conflict-free replicated data types let many people review and edit the same design at once, or asynchronously, without overwriting each other.',
  ],
  [
    'Lighting simulation',
    'Radiance, checkable in AGi32',
    'Industry-accepted physically based lighting simulation from your IES data; you can check the same scene in AGi32. Works with Autodesk Revit workflows.',
  ],
  [
    'Photorealism',
    'Blender & Cycles on GPU cloud',
    'Film-grade renders and walkthroughs produced on demand in the cloud, without local workstations.',
  ],
  [
    'Commerce catalog',
    'Vendure',
    'Headless commerce foundation for Catalog3D, used at IBM among others.',
  ],
  [
    'Code quality',
    'TypeScript',
    'Type-safe JavaScript across the product, reducing defects as the platform grows.',
  ],
  [
    'Backend',
    'Node.js',
    'Scalable, event-driven runtime for the platform’s services.',
  ],
  [
    'Cloud',
    'Amazon Web Services',
    'Enterprise-grade hosting, security controls and elastic capacity.',
  ],
  [
    'Native & AR apps',
    'Unity',
    'Industry-leading engine behind the Windows, iOS and Android apps and augmented reality.',
  ],
];

const ADOPTION_PHASES = [
  {
    time: 'Weeks 1–2',
    title: 'Select and scope',
    tasks: [
      'Choose one live opportunity per target use case',
      'Select 20 to 40 hero luminaires for Catalog3D',
      'Gather IES files, finishes and site photographs',
    ],
  },
  {
    time: 'Weeks 3–6',
    title: 'Build the twins',
    tasks: [
      'Digitize the catalog into photometrically accurate Catalog3D twins',
      'Reconstruct the project spaces (VisCommerce can build the twins for you)',
      'Check Radiance results against the same scene in AGi32',
    ],
  },
  {
    time: 'Weeks 7–10',
    title: 'Sell with it',
    tasks: [
      'Use the twins in live bids, design-center appointments and owner reviews',
      'Run multi-stakeholder approvals in Collaborate3D sessions',
      'Deliver interactive photorealistic walkthroughs for sign-off',
    ],
  },
  {
    time: 'Weeks 11–13',
    title: 'Measure and decide',
    tasks: [
      'Compare win rate and approval cycle time against a matched control group',
      'Review mock-up spend and revision rounds avoided',
      'Make a board-level go / no-go rollout decision',
    ],
  },
];

const DASHBOARD_KPIS = [
  'Bid win rate by segment',
  'Quote-to-approval cycle time',
  'Revision rounds per project',
  'Physical mock-up and sample spend',
  'Premium package attachment rate',
  'Returns and post-install change orders',
  'Spec retention against substitution',
];

const LEADERSHIP_QUESTIONS = [
  'In our last ten lost bids, how often did the winner present a clearer picture of the finished space?',
  'What did we spend on physical mock-ups, samples and demonstration installations last year, and how many decisions did they change?',
  "How many days pass, on average, between our proposal and the owner's approval, and where are those days lost?",
  'Which of our premium products would sell more often if buyers could see them lit in their own space?',
  'Who owns digital product content today, and is our catalog ready to be represented as photometrically accurate 3D twins?',
];

function kelvinToRGB(k: number): [number, number, number] {
  const t = k / 100;
  let r: number;
  let g: number;
  let b: number;
  if (t <= 66) {
    r = 255;
    g = 99.4708025861 * Math.log(t) - 161.1195681661;
    b = t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  } else {
    r = 329.698727446 * Math.pow(t - 60, -0.1332047592);
    g = 288.1221695283 * Math.pow(t - 60, -0.0755148492);
    b = 255;
  }
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return [clamp(r), clamp(g), clamp(b)];
}

const StreetExhibit: React.FC = () => {
  const [mode, setMode] = useState<'hps' | 'led'>('led');
  const [cct, setCct] = useState<number>(3000);
  const [shield, setShield] = useState<boolean>(true);

  const k = mode === 'hps' ? 2000 : cct;
  const [r, g, b] = kelvinToRGB(k);
  const glow = `rgb(${r},${g},${b})`;
  const poles = [120, 360, 600];
  const spread = mode === 'hps' ? 150 : shield ? 110 : 165;
  const intensity = mode === 'hps' ? 0.42 : 0.62;
  const trespass =
    mode === 'hps'
      ? 'Moderate, diffuse'
      : shield
      ? 'Low, cut off at property line'
      : 'High, light reaches facades';

  return (
    <figure className="wp-exhibit">
      <div className="wp-exhibit-controls">
        <div className="wp-seg" role="group" aria-label="Fixture type">
          <button
            type="button"
            aria-pressed={mode === 'hps'}
            onClick={() => setMode('hps')}
          >
            Existing HPS
          </button>
          <button
            type="button"
            aria-pressed={mode === 'led'}
            onClick={() => setMode('led')}
          >
            Proposed LED
          </button>
        </div>
        <label htmlFor="wp-cct-range">
          Color temperature{' '}
          <span className="wp-kval">
            <b>{k} K</b>
          </span>
          <input
            id="wp-cct-range"
            type="range"
            min={2200}
            max={5000}
            step={100}
            value={cct}
            disabled={mode === 'hps'}
            onChange={(e) => setCct(Number(e.target.value))}
          />
        </label>
        <label htmlFor="wp-shield-toggle" className="wp-checkbox-label">
          <input
            id="wp-shield-toggle"
            type="checkbox"
            checked={shield}
            disabled={mode === 'hps'}
            onChange={(e) => setShield(e.target.checked)}
          />{' '}
          House-side shield
        </label>
      </div>
      <svg
        className="wp-scene-svg"
        viewBox="0 0 720 300"
        role="img"
        aria-label={`Street scene lit at ${k} kelvin`}
      >
        <defs>
          {poles.map((_, i) => (
            <radialGradient key={`g-${i}`} id={`wp-pool-${i}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={glow} stopOpacity={intensity} />
              <stop offset="100%" stopColor={glow} stopOpacity={0} />
            </radialGradient>
          ))}
        </defs>
        <rect x="0" y="0" width="720" height="300" fill="#10141C" />
        <rect x="0" y="40" width="720" height="70" fill="#1A1F29" />
        {[30, 150, 270, 390, 510, 630].map((x) => (
          <rect key={`h-${x}`} x={x} y="58" width="80" height="52" fill="#232A36" />
        ))}
        <rect x="0" y="110" width="720" height="34" fill="#2A2F38" />
        <rect x="0" y="144" width="720" height="120" fill="#1E2229" />
        {[0, 90, 180, 270, 360, 450, 540, 630].map((x) => (
          <rect key={`d-${x}`} x={x + 20} y="202" width="44" height="4" fill="#3A3F48" />
        ))}
        {poles.map((x, i) => (
          <g key={`p-${i}`}>
            <ellipse
              cx={x + 40}
              cy={shield && mode === 'led' ? 205 : 180}
              rx={spread}
              ry={shield && mode === 'led' ? 58 : 95}
              fill={`url(#wp-pool-${i})`}
            />
            <rect x={x - 3} y="96" width="6" height="168" fill="#5B606A" />
            <rect x={x} y="96" width="44" height="4" fill="#5B606A" />
            <rect x={x + 30} y="98" width="22" height="7" fill={glow} />
          </g>
        ))}
      </svg>
      <figcaption className="wp-exhibit-cap">
        <b>Exhibit 1. Illustrative corridor preview.</b> A simplified sketch of the kind of
        comparison Spaces365 makes possible with real IES data and a twin of the actual street.
        Light trespass toward homes: <b>{trespass}</b>. Warmer settings near 2700–3000 K are a
        common response to resident concerns about bluish LED light.
        <Ref n={10} />
      </figcaption>
    </figure>
  );
};

const formatCurrency = (val: number): string => `$${Math.round(val).toLocaleString('en-US')}`;

const WhitepaperPage: React.FC = () => {
  useDocumentMetadata(ROUTES_METADATA['/executive-brief']);
  const pageRef = useRef<HTMLDivElement>(null);

  // Give every table cell its column header as data-label, so narrow screens
  // can show each row as a stacked card instead of cutting columns off.
  useEffect(() => {
    pageRef.current?.querySelectorAll('.wp-tbl-wrap table').forEach((table) => {
      const headers = Array.from(table.querySelectorAll('thead th')).map((th) => th.textContent?.trim() ?? '');
      table.querySelectorAll('tbody tr').forEach((row) => {
        Array.from(row.children).forEach((cell, i) => {
          if (headers[i]) cell.setAttribute('data-label', headers[i]);
        });
      });
    });
  }, []);

  // Active Capability Stepper
  const [activeCapIdx, setActiveCapIdx] = useState<number>(0);
  const currentCap = CAPABILITIES[activeCapIdx];

  // Active Matrix Outcome
  const [selectedOutcome, setSelectedOutcome] = useState<string>('win');

  // Value Model Calculator States (with range sliders matching original look & feel)
  const [bids, setBids] = useState<number>(120);
  const [avgVal, setAvgVal] = useState<number>(250000);
  const [winRateLift, setWinRateLift] = useState<number>(3);
  const [mockups, setMockups] = useState<number>(12);
  const [mockCost, setMockCost] = useState<number>(8000);
  const [mockShare, setMockShare] = useState<number>(50);
  const [rounds, setRounds] = useState<number>(2);
  const [roundCost, setRoundCost] = useState<number>(3500);

  const calcResults = useMemo(() => {
    const rev = bids * avgVal * (winRateLift / 100);
    const mock = mockups * mockCost * (mockShare / 100);
    const rev2 = bids * rounds * roundCost;
    const total = rev + mock + rev2;
    return { rev, mock, rev2, total };
  }, [bids, avgVal, winRateLift, mockups, mockCost, mockShare, rounds, roundCost]);

  const maxBarMetric = Math.max(calcResults.rev, calcResults.mock, calcResults.rev2, 1);

  const OUTCOMES: OutcomeItem[] = [
    {
      id: 'win',
      k: 'Outcome 1',
      title: 'Win bids',
      description:
        "Respond to RFPs with the buyer's own space, lit by your products, before the RFP closes. Evaluators compare an experience against a stack of paper.",
    },
    {
      id: 'approve',
      k: 'Outcome 2',
      title: 'Obtain approvals',
      description: (
        <>
          Replace sequential review rounds with shared 3D sessions. VisCommerce positions the
          platform to move sign-off from weeks to days.
          <Ref n={1} />
        </>
      ),
    },
    {
      id: 'value',
      k: 'Outcome 3',
      title: 'Value before install',
      description: (
        <>
          Show light levels, glare, color temperature and energy outcomes while the decision is
          still open. Fewer physical mock-ups and fewer returns.
          <Ref n={2} />
        </>
      ),
    },
  ];

  return (
    <div className="whitepaper-page" ref={pageRef}>
      {/* Hero Section */}
      <section className="wp-hero" id="top">
        <div className="wp-wrap">
          <div className="wp-hero-grid">
            <div className="wp-hero-content">
              <div className="wp-eyebrow">Executive brief · White paper</div>
              <h1>
                Sell the light, <span className="wp-glow">not the spec sheet</span>
              </h1>
              <p className="wp-lede">
                How interactive 3D digital twins help US lighting companies win bids, compress
                approvals and prove value before a single fixture is installed — across street
                lighting, residential new construction and commercial retrofit.
              </p>
              <div className="wp-meta">
                <span>
                  Prepared by <b className="wp-brand">VisCommerce</b>
                </span>
                <span>
                  For <b>CEOs, CROs, CFOs, CMOs &amp; CIOs</b> of US lighting companies
                </span>
                <span>
                  Reading time: <b>~15 minutes</b>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Outcomes Strip */}
      <div className="wp-outcomes-wrap">
        <div className="wp-wrap">
          <div className="wp-outcomes">
            {OUTCOMES.map((o) => (
              <div className="wp-outcome" key={o.id}>
                <div className="wp-k">{o.k}</div>
                <h3>{o.title}</h3>
                <p>{o.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main>
        {/* Summary Section */}
        <section id="summary" className="wp-section">
          <div className="wp-wrap wp-two-col">
            <div className="wp-stack">
              <div className="wp-eyebrow">Executive summary</div>
              <h2>Lighting is bought with the eyes and sold on paper</h2>
              <p className="wp-prose">
                Every lighting decision is ultimately visual. A city council wants to know how a
                corridor will look at 10 p.m. A homebuyer wants to see the kitchen pendants above
                the island. A facility director wants assurance that the new office will not feel
                like an operating room. Yet most lighting companies still answer those questions
                with cut sheets, IES files, static renderings and, when the stakes are high enough,
                expensive physical mock-ups.
              </p>
              <p className="wp-prose">
                That gap between how buyers decide and how suppliers sell costs the industry in
                three places: bids lost to competitors who told a clearer story, approvals stalled
                in revision loops, and value that only becomes visible after installation, when it
                is too late to influence the sale.
              </p>
              <p className="wp-prose">
                Spaces365 is an enterprise 3D commerce platform from{' '}
                <span className="wp-brand">VisCommerce</span> that closes the gap. It builds a
                digital twin of the buyer's actual space, places photometrically faithful 3D twins
                of your luminaires inside it, and lets every stakeholder walk through the lit result
                together.
                <Ref n={1} /> This paper sets out where the platform creates value across three
                high-volume US use cases, and how a leadership team can test it with a 90-day pilot.
              </p>
            </div>
            <div className="wp-stack">
              <div className="wp-callout">
                <p>
                  <strong>The executive takeaway.</strong> The lighting company that shows the buyer
                  the finished space first sets the terms of the decision. Spaces365 is designed to
                  make that the default for your sales, specification and project teams, not an
                  occasional premium service.
                </p>
              </div>
              <h3>What executives should take away</h3>
              <ul className="wp-clean-list">
                <li>
                  <b>Win bids.</b> Respond to RFPs with the buyer's own street, floor plan or
                  commercial facility lit with your products before the bid closes.
                </li>
                <li>
                  <b>Obtain approvals.</b> Shared 3D sessions and interactive walkthroughs align
                  councils, builders, architects and facility leaders in days rather than weeks.
                </li>
                <li>
                  <b>Value before install.</b> Prove light levels, glare, color temperature and
                  energy savings while the decision is open — without physical mock-ups.
                </li>
                <li>
                  <b>Margin protection.</b> Catch design errors and scope changes on screen before
                  luminaires are ordered, reducing substitutions and returns.
                </li>
                <li>
                  <b>Open standards.</b> The platform stands on glTF, Radiance (checkable in AGi32), React
                  and three.js — so your 3D catalog remains your asset.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* The Problem / Challenge Section */}
        <section id="problem" className="wp-section wp-alt">
          <div className="wp-wrap">
            <div className="wp-sec-head">
              <div className="wp-eyebrow">The problem</div>
              <h2>A large, maturing market where the sale is getting harder</h2>
              <p className="wp-lede wp-prose">
                LED technology has largely won the efficiency argument. That is good for the planet
                and harder for suppliers, because when every bidder offers efficient LEDs,
                differentiation shifts to how well a company helps the buyer understand and agree on
                the result.
              </p>
            </div>

            <div className="wp-stats-grid">
              <div className="wp-stat-card">
                <span className="wp-stat-v">$9.3B</span>
                <span className="wp-stat-l">
                  US LED lighting market value in 2025, growing to an estimated $12.7B by 2034
                </span>
                <span className="wp-stat-s">
                  IMARC Group <Ref n={3} />
                </span>
              </div>
              <div className="wp-stat-card">
                <span className="wp-stat-v">21% → 91%</span>
                <span className="wp-stat-l">
                  DOE estimate of LED share in installed area and roadway lighting, 2015 versus
                  projected 2025
                </span>
                <span className="wp-stat-s">
                  US DOE via LightNow <Ref n={6} />
                </span>
              </div>
              <div className="wp-stat-card">
                <span className="wp-stat-v">$985.7M</span>
                <span className="wp-stat-l">Estimated US LED retrofit market in 2024</span>
                <span className="wp-stat-s">
                  Global Industry Analysts <Ref n={8} />
                </span>
              </div>
              <div className="wp-stat-card">
                <span className="wp-stat-v">902K</span>
                <span className="wp-stat-l">
                  Single-family housing starts, seasonally adjusted annual rate, Q2 2026, down 4.6%
                  from Q1
                </span>
                <span className="wp-stat-s">
                  Forisk <Ref n={7} />
                </span>
              </div>
            </div>

            <p className="wp-prose wp-mt-prose">
              Those numbers describe a market where volume is steady but contested. Roadway
              conversion is moving from first-wave energy projects to second-wave upgrades focused
              on controls, color and community acceptance. New residential construction is cooling,
              so builders are fighting for each buyer and each upgrade dollar. Commercial retrofit
              buyers are sophisticated and ROI-driven. In all three, the winning supplier is the one
              that removes uncertainty fastest.
            </p>

            <h3 className="wp-subhead">Six frictions in today's lighting sale</h3>
            <div className="wp-pains-grid">
              {PAINS.map(([title, desc]) => (
                <div className="wp-pain-card" key={title}>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              ))}
            </div>

            <h3 className="wp-subhead">Where value leaks from a lighting project today</h3>
            <div className="wp-tbl-wrap">
              <table className="wp-gap-tbl">
                <thead>
                  <tr>
                    <th>Stage</th>
                    <th>How it typically works today</th>
                    <th>With Spaces365</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Winning the bid</td>
                    <td>
                      Buyers compare competing spec packages they cannot visualize; decisions
                      default to price.
                    </td>
                    <td>
                      The buyer sees their own street, home or facility lit with your products and
                      chooses on value.
                    </td>
                  </tr>
                  <tr>
                    <td>Showing the line</td>
                    <td>
                      Showrooms, sample poles and printed catalogs display a fraction of the
                      portfolio.
                    </td>
                    <td>
                      Catalog3D presents the full line, with accurate IES light output and CCT
                      options, anywhere.
                    </td>
                  </tr>
                  <tr>
                    <td>Aligning stakeholders</td>
                    <td>
                      Councils, owners, designers, analysts and builders trade PDFs and e-mails;
                      versions drift.
                    </td>
                    <td>
                      Everyone works in one twin, in real time or asynchronously, with version
                      control.
                    </td>
                  </tr>
                  <tr>
                    <td>Proving compliance</td>
                    <td>
                      Photometry is re-modelled separately in desktop tools after the design is set.
                    </td>
                    <td>
                      Radiance-based analysis runs inside the same model (checkable in AGi32), with
                      heat maps and glare.
                    </td>
                  </tr>
                  <tr>
                    <td>Obtaining approvals</td>
                    <td>Sign-off rests on renderings made late, or on costly physical mock-ups.</td>
                    <td>
                      Interactive photorealistic walkthroughs (3D Gaussian splatting), images and
                      video support go / no-go.
                    </td>
                  </tr>
                  <tr>
                    <td>Value before install</td>
                    <td>
                      Glare, trespass, color temperature and comfort issues surface only after
                      installation.
                    </td>
                    <td>
                      A versioned, visual record of the approved design proves value before a single
                      fixture is installed.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Platform Section (6 Capabilities Chain) */}
        <section id="platform" className="wp-section">
          <div className="wp-wrap">
            <div className="wp-sec-head">
              <div className="wp-eyebrow">The platform</div>
              <h2>
                Spaces365: a digital twin of the space, lit by a digital twin of your product
              </h2>
              <p className="wp-lede wp-prose">
                Spaces365 combines six capabilities into one continuous workflow that runs in the
                browser.
                <Ref n={1} /> Because the luminaire twins carry real IES data and the photometric
                lighting is calculated from that data with Radiance (and checkable in AGi32), the walkthrough
                a buyer approves is grounded in engineering data, not a marketing illustration. VisCommerce states that
                its Radiance lighting calculations typically finish in minutes.
                <Ref n={1} />
              </p>
            </div>

            <div className="wp-chain" role="group" aria-label="Capabilities tabs">
              {CAPABILITIES.map((cap, idx) => (
                <button
                  key={cap.id}
                  type="button"
                  className={`wp-chain-btn ${idx === activeCapIdx ? 'is-active' : ''}`}
                  onClick={() => setActiveCapIdx(idx)}
                >
                  <span className="wp-n">{idx + 1}</span>
                  {cap.name}
                </button>
              ))}
            </div>

            <div className="wp-cap-card">
              <figure>
                <img src={currentCap.img} alt={currentCap.caption} />
                <figcaption>{currentCap.caption}</figcaption>
              </figure>
              <div className="wp-cap-body">
                <h3>
                  {activeCapIdx + 1}. {currentCap.name}
                </h3>
                <p>{currentCap.body}</p>
                <div className="wp-tags">
                  {currentCap.tags.map((tag) => (
                    <span className="wp-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="wp-cap-biz">
                  <h4>What it means for your business</h4>
                  <p>{currentCap.businessImpact}</p>
                </div>
                <div className="wp-stepper">
                  <button
                    type="button"
                    className="wp-btn"
                    disabled={activeCapIdx === 0}
                    onClick={() => setActiveCapIdx((prev) => Math.max(prev - 1, 0))}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    className="wp-btn wp-primary"
                    disabled={activeCapIdx === CAPABILITIES.length - 1}
                    onClick={() =>
                      setActiveCapIdx((prev) => Math.min(prev + 1, CAPABILITIES.length - 1))
                    }
                  >
                    {activeCapIdx < CAPABILITIES.length - 1
                      ? `Next: ${CAPABILITIES[activeCapIdx + 1].name}`
                      : 'Completed'}
                  </button>
                </div>
              </div>
            </div>

            {/* Crawler & AI Accessible Capability List for all 6 capabilities */}
            <div className="seo-crawler-fallback" aria-hidden="true">
              <h3>Spaces365 platform six capabilities</h3>
              {CAPABILITIES.map((cap, idx) => (
                <article key={cap.id}>
                  <h4>
                    {idx + 1}. {cap.name}
                  </h4>
                  <p>{cap.body}</p>
                  <p>{cap.businessImpact}</p>
                  <ul>
                    {cap.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Delivery Platforms Row */}
            <div className="wp-delivery">
              <div className="wp-stack">
                <div className="wp-eyebrow">Multi-platform delivery</div>
                <h3>Delivered where your customers are</h3>
                <p>
                  Spaces365 is offered as a web app, a native app and in augmented reality. The web
                  version runs in Google Chrome, Microsoft Edge and Apple Safari with nothing to
                  install. Native versions run on Windows, iOS and Android. In AR, a buyer can place
                  and preview luminaires in their own room from a phone.
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--wp-muted)' }}>
                  Sales teams present from a laptop browser; designers work in the native app;
                  buyers review on their phones — all against the same project. VisCommerce also
                  offers to build the digital twins for customers, lowering the internal skill
                  required to start.
                  <Ref n={1} />
                </p>
              </div>
              <img
                src={ASSETS_URL.WHITE_PAPER_IMG_8}
                alt="Spaces365 web app, native app and AR app with supported platforms"
              />
            </div>
          </div>
        </section>

        {/* Use Case #1: Street Lighting */}
        <section id="street" className="wp-section wp-alt">
          <div className="wp-wrap">
            <div className="wp-sec-head">
              <div className="wp-uc-head">
                <span className="wp-uc-badge">Use case #1</span>
                <span className="wp-eyebrow">5 typical stakeholders</span>
              </div>
              <h2>Street lighting</h2>
              <p className="wp-lede wp-prose">
                Municipal and utility roadway programs are well into the LED era, and the economics
                are proven. Portland, Oregon's conversion is projected to save more than $2 million
                a year and repay an $18.5 million investment in about eight years.
                <Ref n={4} /> A Northeast Group survey of US cities found high satisfaction and
                roughly 60% savings on energy and maintenance.
                <Ref n={5} /> The open question in today's bids is less whether to convert and more
                which luminaire, which color temperature, which optic and which controls, and
                whether residents will accept the result.
              </p>
              <div className="wp-tags">
                {[
                  'City and county public works',
                  'State DOTs',
                  'Investor-owned and municipal utilities',
                  'ESCOs',
                  'City councils and residents',
                ].map((w) => (
                  <span className="wp-tag" key={w}>
                    {w}
                  </span>
                ))}
              </div>
            </div>

            <div className="wp-uc-visual-grid">
              <figure className="wp-uc-img-card">
                <img
                  src={ASSETS_URL.SOLUTIONS_STREET}
                  alt="Street lighting digital twin simulation in Spaces365"
                  loading="lazy"
                />
                <figcaption>
                  Street lighting digital twin in Spaces365: evaluating roadway distribution, pole
                  spacing and night-time visibility before installation.
                </figcaption>
              </figure>
              <figure className="wp-uc-img-card">
                <img
                  src={ASSETS_URL.USECASE_STREET_RETROFIT_CAD}
                  alt="Corridor lighting photometric and CCT comparison"
                  loading="lazy"
                />
                <figcaption>
                  Corridor twin reconstructed for side-by-side luminaire, optic and color
                  temperature comparison.
                </figcaption>
              </figure>
            </div>

            <StreetExhibit />

            <div className="wp-two-col">
              <div className="wp-stack">
                <h3>Where the sale stalls today</h3>
                <ul className="wp-clean-list">
                  <li>
                    <b>Public acceptance risk.</b> Early conversions drew complaints about glare and
                    bluish light, and councils now ask harder questions before they vote.
                    <Ref n={10} />
                  </li>
                  <li>
                    <b>Technical bids that read alike.</b> Photometric layouts against roadway
                    standards look similar across bidders on paper.
                  </li>
                  <li>
                    <b>Costly field trials.</b> Test poles on a demonstration block take months to
                    schedule and only show one street.
                  </li>
                  <li>
                    <b>Many approvers.</b> Engineers, procurement, elected officials and
                    neighborhood groups all weigh in.
                  </li>
                </ul>

                <h3 style={{ marginTop: '16px' }}>What changes for your company</h3>
                <div className="wp-gains-grid">
                  <div className="wp-gain">
                    <h4>Win bids</h4>
                    <p>
                      Attach an interactive corridor preview to the RFP response so evaluators
                      experience your luminaire on their street.
                    </p>
                  </div>
                  <div className="wp-gain">
                    <h4>Obtain approvals</h4>
                    <p>
                      Give councils and neighborhood groups a shared view of the outcome, reducing
                      delayed votes and post-install complaints.
                    </p>
                  </div>
                  <div className="wp-gain">
                    <h4>Value before install</h4>
                    <p>
                      Demonstrate light trespass, uniformity and color choices before procurement,
                      avoiding costly retrofits of shields later.
                    </p>
                  </div>
                </div>
              </div>

              <div className="wp-card">
                <h3 style={{ marginBottom: '12px' }}>How it runs in Spaces365</h3>
                <ol className="wp-flow">
                  <li>
                    <div>
                      <b>Corridor twins from photographs</b>
                      <span>
                        AI reconstruction builds a no-CAD twin of representative streets without
                        survey-grade models.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Place Catalog3D roadway luminaires</b>
                      <span>
                        Configure cobrahead or decorative luminaires with real IES photometric
                        profiles, mounting heights and optics.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Side-by-side previews</b>
                      <span>
                        Compare existing HPS against proposed LED at 2700, 3000 or 4000 K, with and
                        without house-side shields and dimming schedules.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Checkable engineering</b>
                      <span>
                        Radiance calculations from your IES data, checkable in AGi32, keep the visual walkthrough
                        consistent with the compliance package.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Public meeting walkthroughs</b>
                      <span>
                        Residents and council members walk the street at night in a browser session
                        rather than reading a report.
                      </span>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Use Case #2: Residential New Construction */}
        <section id="residential" className="wp-section">
          <div className="wp-wrap">
            <div className="wp-sec-head">
              <div className="wp-uc-head">
                <span className="wp-uc-badge">Use case #2</span>
                <span className="wp-eyebrow">5 typical stakeholders</span>
              </div>
              <h2>Residential new construction</h2>
              <p className="wp-lede wp-prose">
                Single-family starts averaged about 902,000 at a seasonally adjusted annual rate in
                Q2 2026, down from the first quarter, and most forecasters expect starts to decline
                in 2027.
                <Ref n={7} /> In a cooling market, builders compete harder for each buyer and depend
                on design-center upgrades for margin. Lighting is one of the most emotional upgrade
                categories and one of the hardest to visualize from a binder of fixture photos.
              </p>
              <div className="wp-tags">
                {[
                  'Production and semi-custom builders',
                  'Design center managers',
                  'Homebuyers',
                  'Electrical contractors',
                  'Lighting showrooms',
                ].map((w) => (
                  <span className="wp-tag" key={w}>
                    {w}
                  </span>
                ))}
              </div>
            </div>

            <div className="wp-uc-visual-grid">
              <figure className="wp-uc-img-card">
                <img
                  src={ASSETS_URL.SOLUTIONS_RESIDENTIAL_NEW}
                  alt="Residential new construction showhome twin in Spaces365"
                  loading="lazy"
                />
                <figcaption>
                  Showhome digital twin: buyers explore kitchen pendants, recessed packages and
                  warmth in their actual floor plan.
                </figcaption>
              </figure>
              <figure className="wp-uc-img-card">
                <img
                  src={ASSETS_URL.USECASE_RESIDENTIAL_NEW_CAD}
                  alt="Try-n-buy residential lighting package configuration"
                  loading="lazy"
                />
                <figcaption>
                  Side-by-side comparison of base, enhanced and premium lighting packages from
                  architectural plans.
                </figcaption>
              </figure>
            </div>

            <div className="wp-two-col">
              <div className="wp-stack">
                <h3>Where the sale stalls today</h3>
                <ul className="wp-clean-list">
                  <li>
                    <b>Selections from flat catalogs.</b> Buyers choose pendants and recessed
                    packages from photos, then discover the look at the walkthrough.
                  </li>
                  <li>
                    <b>Model homes cannot show everything.</b> Each model displays one package, and
                    every other option is left to the buyer's imagination.
                  </li>
                  <li>
                    <b>Change orders and returns.</b> Late changes disrupt the electrical schedule
                    and erode builder and supplier margin.
                  </li>
                  <li>
                    <b>Lost upgrade revenue.</b> When buyers cannot see the difference, they default
                    to the base package.
                  </li>
                </ul>

                <h3 style={{ marginTop: '16px' }}>What changes for your company</h3>
                <div className="wp-gains-grid">
                  <div className="wp-gain">
                    <h4>Win bids</h4>
                    <p>
                      Become the builder's preferred lighting partner by supplying the visualization
                      layer for its design center, not just the fixtures.
                    </p>
                  </div>
                  <div className="wp-gain">
                    <h4>Obtain approvals</h4>
                    <p>
                      Buyers sign off on selections faster and with more confidence, which protects
                      the construction schedule.
                    </p>
                  </div>
                  <div className="wp-gain">
                    <h4>Value before install</h4>
                    <p>
                      Show the premium package lit in the buyer's own floor plan to lift attachment
                      rates and cut post-close changes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="wp-card">
                <h3 style={{ marginBottom: '12px' }}>How it runs in Spaces365</h3>
                <ol className="wp-flow">
                  <li>
                    <div>
                      <b>Showhome twins for every floor plan</b>
                      <span>
                        Each elevation and BIM / IFC plan becomes an interactive space buyers can
                        explore at home or in the design center.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Furnish and finish</b>
                      <span>
                        Sample furniture, paints, flooring, doors and windows make the rooms feel
                        real.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Try-n-buy configuration</b>
                      <span>
                        Buyers swap fixtures, finishes and color temperature in context, using your
                        Catalog3D twins.
                        <Ref n={2} />
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Package comparisons</b>
                      <span>
                        Base, enhanced and premium lighting packages are shown in the same kitchen,
                        at the same hour of the day.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Check the photometry</b>
                      <span>
                        Radiance analysis confirms light levels and glare on floors, counters and
                        tables.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Locked selections</b>
                      <span>
                        Interactive photorealistic walkthroughs secure buyer sign-off, and the
                        approved configuration flows to the builder and electrician.
                      </span>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Use Case #3: Commercial Retrofit */}
        <section id="retrofit" className="wp-section wp-alt">
          <div className="wp-wrap">
            <div className="wp-sec-head">
              <div className="wp-uc-head">
                <span className="wp-uc-badge">Use case #3</span>
                <span className="wp-eyebrow">5 typical stakeholders</span>
              </div>
              <h2>Commercial retrofit</h2>
              <p className="wp-lede wp-prose">
                Commercial buildings lead US LED adoption on operating-cost grounds, and retrofit
                providers commonly cite 60–70% energy savings.
                <Ref n={9} /> The buyer is a facility or real-estate executive who must justify
                capital spend to finance and keep tenants and employees comfortable while the
                building stays occupied.
              </p>
              <div className="wp-tags">
                {[
                  'Facility and real-estate directors',
                  'CFOs and asset managers',
                  'ESCOs and energy services firms',
                  'Electrical contractors',
                  'Tenants and occupants',
                ].map((w) => (
                  <span className="wp-tag" key={w}>
                    {w}
                  </span>
                ))}
              </div>
            </div>

            <div className="wp-uc-visual-grid">
              <figure className="wp-uc-img-card">
                <img
                  src={ASSETS_URL.SOLUTIONS_COMMERCIAL_RETROFIT}
                  alt="Commercial retrofit digital twin in Spaces365"
                  loading="lazy"
                />
                <figcaption>
                  Commercial retrofit preview: comparing legacy troffers against proposed LED
                  luminaires and controls in the client's actual floor.
                </figcaption>
              </figure>
              <figure className="wp-uc-img-card">
                <img
                  src={ASSETS_URL.USECASE_COMMERCIAL_RETROFIT_NO_CAD}
                  alt="No-CAD commercial space reconstructed from photographs"
                  loading="lazy"
                />
                <figcaption>
                  No-CAD reconstruction from site photographs turns an existing occupied building
                  into a measurable 3D twin.
                </figcaption>
              </figure>
            </div>

            <div className="wp-two-col">
              <div className="wp-stack">
                <h3>Where the sale stalls today</h3>
                <ul className="wp-clean-list">
                  <li>
                    <b>Mock-ups in live buildings.</b> Sample installations disrupt occupied floors
                    and only show one room.
                  </li>
                  <li>
                    <b>Missing or outdated drawings.</b> Older buildings rarely have accurate CAD,
                    which slows design and quoting.
                  </li>
                  <li>
                    <b>ROI without experience.</b> Finance sees the payback calculation, but
                    occupants fear harsh or uneven light.
                  </li>
                  <li>
                    <b>Portfolio scale.</b> Decisions repeat across dozens of sites, each needing
                    its own approval.
                  </li>
                </ul>

                <h3 style={{ marginTop: '16px' }}>What changes for your company</h3>
                <div className="wp-gains-grid">
                  <div className="wp-gain">
                    <h4>Win bids</h4>
                    <p>
                      Differentiate an ESCO or contractor proposal with a walkthrough of the
                      client's own floor, not a generic case study.
                    </p>
                  </div>
                  <div className="wp-gain">
                    <h4>Obtain approvals</h4>
                    <p>
                      Bring finance, facilities and occupant representatives into one session and
                      secure a single, shared sign-off.
                    </p>
                  </div>
                  <div className="wp-gain">
                    <h4>Value before install</h4>
                    <p>
                      Pair the energy model with the visual outcome so the business case and comfort
                      case are approved together, without a physical mock-up.
                    </p>
                  </div>
                </div>
              </div>

              <div className="wp-card">
                <h3 style={{ marginBottom: '12px' }}>How it runs in Spaces365</h3>
                <ol className="wp-flow">
                  <li>
                    <div>
                      <b>No-CAD reconstruction</b>
                      <span>
                        Photographs of the existing office, warehouse or store become a 3D twin by
                        AI reconstruction in place of a site survey.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Before and after in the same space</b>
                      <span>
                        Swap legacy troffers or high-bays for your retrofit kits and luminaires from
                        Catalog3D and compare instantly.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Controls made visible</b>
                      <span>
                        Demonstrate tunable white, dimming and daylight response before commitment.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Prove compliance</b>
                      <span>
                        Radiance photometry produces illuminance heat maps and glare analysis,
                        comparable to AGi32 and Radiance.
                      </span>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Portfolio templates</b>
                      <span>
                        Approve a standard design once in Collaborate3D and roll it across sites.
                      </span>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities & Use Cases Mapped to Outcomes */}
        <section id="outcomes" className="wp-section">
          <div className="wp-wrap">
            <div className="wp-sec-head">
              <div className="wp-eyebrow">Capabilities mapped to outcomes</div>
              <h2>Where Spaces365 acts across use cases and capabilities</h2>
              <p className="wp-lede wp-prose">
                Review how each use case delivers the three executive outcomes, and select an
                outcome below to see which platform capabilities drive the result.
              </p>
            </div>

            <div className="wp-tbl-wrap" style={{ marginBottom: '44px' }}>
              <table className="wp-gap-tbl">
                <thead>
                  <tr>
                    <th>Use case</th>
                    <th>Win bids</th>
                    <th>Obtain approvals</th>
                    <th>Value before install</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Street lighting</td>
                    <td>Interactive corridor preview in the RFP response</td>
                    <td>Council and resident walkthroughs at night</td>
                    <td>Glare, trespass and CCT settled before procurement</td>
                  </tr>
                  <tr>
                    <td>Residential new construction</td>
                    <td>Builder design-center visualization partnership</td>
                    <td>Buyer selections locked faster</td>
                    <td>Premium package attachment, fewer change orders</td>
                  </tr>
                  <tr>
                    <td>Commercial retrofit</td>
                    <td>Walkthrough of the client's own space</td>
                    <td>One session for finance, facilities and occupants</td>
                    <td>No physical mock-up; energy and comfort shown together</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="wp-mx-controls" role="group" aria-label="Outcome selector">
              {OUTCOMES.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className={`wp-btn ${selectedOutcome === o.id ? 'wp-primary' : ''}`}
                  onClick={() => setSelectedOutcome(o.id)}
                >
                  {o.title}
                </button>
              ))}
            </div>

            <div className="wp-tbl-wrap">
              <table className="wp-mx-tbl">
                <thead>
                  <tr>
                    <th>Outcome</th>
                    {CAPABILITIES.map((c) => (
                      <th key={c.id}>{c.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {OUTCOMES.map((o) => {
                    const isSelected = selectedOutcome === o.id;
                    return (
                      <tr key={o.id} className={isSelected ? 'wp-hl' : 'wp-dim'}>
                        <td>{o.title}</td>
                        {CAPABILITIES.map((c) => {
                          const val = MATRIX_DATA[o.id][c.id];
                          return (
                            <td key={c.id}>
                              {val === 2 ? (
                                <span className="wp-dot" title="Primary driver" />
                              ) : val === 1 ? (
                                <span className="wp-dot wp-dot-half" title="Contributes" />
                              ) : (
                                <span style={{ color: 'var(--wp-muted)' }}>—</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="wp-legend">
              <span>
                <i className="wp-dot" /> Primary driver
              </span>
              <span>
                <i className="wp-dot wp-dot-half" /> Contributes
              </span>
            </div>

            <p className="wp-mx-note wp-prose">{MATRIX_NOTES[selectedOutcome]}</p>
          </div>
        </section>

        {/* Value Model (Interactive ROI Calculator) */}
        <section id="value" className="wp-section wp-alt">
          <div className="wp-wrap">
            <div className="wp-sec-head">
              <div className="wp-eyebrow">Value model</div>
              <h2>Put your own numbers against the three outcomes</h2>
              <p className="wp-lede wp-prose">
                Leadership teams should judge Spaces365 on their own pipeline. Move the sliders to
                link each outcome to a line in the P&amp;L: win rate to revenue, mock-up replacement
                to cost of sale, and fewer revision rounds to engineering and sales capacity.
              </p>
            </div>

            <div className="wp-calc">
              <div
                className="wp-card"
                style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}
              >
                <div className="wp-field">
                  <label htmlFor="wp-bids">
                    <span>Bids submitted per year</span>
                    <output htmlFor="wp-bids">{bids.toLocaleString('en-US')}</output>
                  </label>
                  <input
                    id="wp-bids"
                    type="range"
                    min={10}
                    max={1000}
                    step={10}
                    value={bids}
                    onChange={(e) => setBids(Number(e.target.value))}
                  />
                </div>

                <div className="wp-field">
                  <label htmlFor="wp-avg">
                    <span>Average bid value</span>
                    <output htmlFor="wp-avg">${avgVal.toLocaleString('en-US')}</output>
                  </label>
                  <input
                    id="wp-avg"
                    type="range"
                    min={10000}
                    max={1000000}
                    step={10000}
                    value={avgVal}
                    onChange={(e) => setAvgVal(Number(e.target.value))}
                  />
                </div>

                <div className="wp-field">
                  <label htmlFor="wp-lift">
                    <span>Win-rate lift (percentage points)</span>
                    <output htmlFor="wp-lift">+{winRateLift} pts</output>
                  </label>
                  <input
                    id="wp-lift"
                    type="range"
                    min={0}
                    max={15}
                    step={0.5}
                    value={winRateLift}
                    onChange={(e) => setWinRateLift(Number(e.target.value))}
                  />
                  <span className="wp-hint">
                    Percentage points gained from interactive, customer-specific digital twins.
                  </span>
                </div>

                <div className="wp-field">
                  <label htmlFor="wp-mockups">
                    <span>Physical mock-ups per year</span>
                    <output htmlFor="wp-mockups">{mockups}</output>
                  </label>
                  <input
                    id="wp-mockups"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={mockups}
                    onChange={(e) => setMockups(Number(e.target.value))}
                  />
                </div>

                <div className="wp-field">
                  <label htmlFor="wp-mock-cost">
                    <span>Average cost per mock-up</span>
                    <output htmlFor="wp-mock-cost">${mockCost.toLocaleString('en-US')}</output>
                  </label>
                  <input
                    id="wp-mock-cost"
                    type="range"
                    min={1000}
                    max={50000}
                    step={500}
                    value={mockCost}
                    onChange={(e) => setMockCost(Number(e.target.value))}
                  />
                </div>

                <div className="wp-field">
                  <label htmlFor="wp-mock-share">
                    <span>Share of mock-ups replaced by twins</span>
                    <output htmlFor="wp-mock-share">{mockShare}%</output>
                  </label>
                  <input
                    id="wp-mock-share"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={mockShare}
                    onChange={(e) => setMockShare(Number(e.target.value))}
                  />
                </div>

                <div className="wp-field">
                  <label htmlFor="wp-rounds">
                    <span>Revision rounds avoided per bid</span>
                    <output htmlFor="wp-rounds">{rounds}</output>
                  </label>
                  <input
                    id="wp-rounds"
                    type="range"
                    min={0}
                    max={10}
                    step={0.5}
                    value={rounds}
                    onChange={(e) => setRounds(Number(e.target.value))}
                  />
                </div>

                <div className="wp-field">
                  <label htmlFor="wp-round-cost">
                    <span>Internal cost per revision round</span>
                    <output htmlFor="wp-round-cost">${roundCost.toLocaleString('en-US')}</output>
                  </label>
                  <input
                    id="wp-round-cost"
                    type="range"
                    min={500}
                    max={15000}
                    step={250}
                    value={roundCost}
                    onChange={(e) => setRoundCost(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="wp-results" aria-live="polite">
                <div className="wp-bars" aria-hidden="true">
                  <div className="wp-brow">
                    <span>Added revenue</span>
                    <div className="wp-btrack">
                      <div
                        className="wp-bfill"
                        style={{
                          width: `${(calcResults.rev / maxBarMetric) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="wp-brow">
                    <span>Mock-up savings</span>
                    <div className="wp-btrack">
                      <div
                        className="wp-bfill b2"
                        style={{
                          width: `${(calcResults.mock / maxBarMetric) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="wp-brow">
                    <span>Revision savings</span>
                    <div className="wp-btrack">
                      <div
                        className="wp-bfill b3"
                        style={{
                          width: `${(calcResults.rev2 / maxBarMetric) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="wp-res-row">
                  <span>Added revenue from higher win rate</span>
                  <span className="wp-val">{formatCurrency(calcResults.rev)}</span>
                  <span className="wp-desc">
                    Bids submitted × average bid value × win-rate lift.
                  </span>
                </div>

                <div className="wp-res-row">
                  <span>Mock-up spend avoided</span>
                  <span className="wp-val">{formatCurrency(calcResults.mock)}</span>
                  <span className="wp-desc">
                    Physical mock-ups × cost per mock-up × share replaced by digital twins.
                  </span>
                </div>

                <div className="wp-res-row">
                  <span>Revision effort avoided</span>
                  <span className="wp-val">{formatCurrency(calcResults.rev2)}</span>
                  <span className="wp-desc">
                    Bids submitted × revision rounds avoided × internal cost per round.
                  </span>
                </div>

                <div className="wp-res-row wp-total">
                  <span>
                    <b>Annual value indicated</b>
                  </span>
                  <span className="wp-val">{formatCurrency(calcResults.total)}</span>
                  <span className="wp-desc">
                    Combined annual impact across win-rate lift, mock-ups avoided and revision
                    effort saved.
                  </span>
                </div>

                <p className="wp-disclaim">
                  Default figures are placeholders for discussion, not VisCommerce results or
                  industry benchmarks. Replace them with your own pipeline data. Revenue is gross
                  bid value won, before margin.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Foundation */}
        <section id="technology" className="wp-section">
          <div className="wp-wrap">
            <div className="wp-sec-head">
              <div className="wp-eyebrow">Technology foundation</div>
              <h2>Built on open standards and proven engines</h2>
              <p className="wp-lede wp-prose">
                For a CIO, the question is not only what the platform does, but what it is built on.
                Spaces365 is assembled from standards and components with broad industry adoption,
                so your 3D catalog and project data stay portable.
              </p>
            </div>

            <div className="wp-tbl-wrap">
              <table className="wp-gap-tbl">
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>Technology</th>
                    <th>Why it matters to you</th>
                  </tr>
                </thead>
                <tbody>
                  {TECH_STACK.map(([layer, tech, reason]) => (
                    <tr key={tech}>
                      <td>{layer}</td>
                      <td>
                        <strong>{tech}</strong>
                      </td>
                      <td>{reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="wp-pillars-grid">
              <div className="wp-pillar-card">
                <h4>No lock-in</h4>
                <p>
                  Products are stored as glTF, the open 3DCommerce format. The models you build are
                  reusable on your website, in retail partners’ tools and in future channels.
                </p>
              </div>
              <div className="wp-pillar-card">
                <h4>Credible numbers</h4>
                <p>
                  Photometry is calculated with Radiance (checkable in AGi32), and photorealism comes from 3D
                  Gaussian splatting, Blender and Cycles — engines lighting professionals already
                  trust.
                </p>
              </div>
              <div className="wp-pillar-card">
                <h4>Enterprise footing</h4>
                <p>
                  TypeScript, Node.js and React on Amazon Web Services: a mainstream stack your IT
                  team can assess, secure and integrate.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Adoption Path (Roadmap) */}
        <section id="adoption" className="wp-section wp-alt">
          <div className="wp-wrap">
            <div className="wp-sec-head">
              <div className="wp-eyebrow">Getting started</div>
              <h2>A 90-day pilot designed for a board-level decision</h2>
              <p className="wp-lede wp-prose">
                The fastest way to evaluate the platform is a contained pilot on real opportunities,
                measured against a control group, with a go or no-go decision at the end of one
                quarter.
              </p>
            </div>

            <div className="wp-road">
              {ADOPTION_PHASES.map((phase) => (
                <div className="wp-phase" key={phase.time}>
                  <div className="wp-w">{phase.time}</div>
                  <h4>{phase.title}</h4>
                  <ul>
                    {phase.tasks.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="wp-kpis">
              <span
                style={{
                  color: 'var(--wp-muted)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  marginRight: '8px',
                }}
              >
                Executive dashboard metrics:
              </span>
              {DASHBOARD_KPIS.map((kpi) => (
                <span className="wp-tag" key={kpi}>
                  {kpi}
                </span>
              ))}
            </div>

            <div className="wp-questions-card">
              <h3>Questions for your leadership team</h3>
              <ol className="wp-questions-list">
                {LEADERSHIP_QUESTIONS.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* About VisCommerce, Sources & Contact CTA */}
        <section id="contact" className="wp-section">
          <div className="wp-wrap">
            <div className="wp-about">
              <img
                src={ASSETS_URL.NAV_LOGO_SVG}
                alt="VisCommerce logo"
                className="wp-about-logo"
              />
              <div className="wp-about-stack">
                <div className="wp-eyebrow">Conclusion &amp; about VisCommerce</div>
                <h2>The first supplier to show the finished space sets the terms</h2>
                <p className="wp-prose">
                  Lighting has always been judged by how a space looks and feels. Interactive
                  digital twins with photometric fidelity bring that to street lighting, residential
                  new construction and commercial retrofit in one platform — aimed squarely at
                  winning the bid, securing the approval and proving the value before install.{' '}
                  <span className="wp-brand">VisCommerce</span> developed{' '}
                  <Link to="/spaces365-platform" className="wp-inline-link">
                    Spaces365
                  </Link>{' '}
                  exclusively for the lighting industry, and its underlying technology is protected
                  by an issued patent with further applications pending.
                </p>
              </div>
            </div>

            <div id="sources" className="wp-sources-box">
              <h3>Sources</h3>
              <ol className="wp-sources-list">
                {SOURCES.map((s) => (
                  <li key={s.id}>
                    <a href={s.u} target="_blank" rel="noopener noreferrer">
                      {s.t}
                    </a>
                  </li>
                ))}
              </ol>
              <p className="wp-sources-disclaimer">
                Platform capabilities are as described by VisCommerce. Market figures are
                third-party estimates and vary by source and methodology.
              </p>
            </div>

            <div className="wp-cta">
              <div className="wp-cta-text">
                <h2>See your own products in a lit digital twin</h2>
                <p>
                  Book a 45-min briefing. We will walk through street lighting,
                  residential new construction and commercial retrofit end to end, and discuss a
                  90-day pilot scoped to your portfolio.
                </p>
              </div>
              <div className="wp-cta-actions">
                <Link to="/book-demo" className="wp-btn wp-primary wp-cta-btn">
                  Book a 45-min briefing
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default WhitepaperPage;
