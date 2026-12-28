import React from 'react';
import { Link } from 'react-router-dom';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import './WhitepaperPage.css';

/**
 * /executive-brief — "Sell the light, not the spec sheet" (residential new construction first).
 * Ported from the brief handoff (index.html). The site's own header, footer and page glow
 * wrap this page, so they are not repeated here. All styles are scoped under .exec-brief.
 */

const IMG = '/images/executive-brief';

type PicProps = {
  src: string;
  /** Height on desktop; scaled down on smaller screens in CSS. */
  height: number;
  tag?: string;
  /** Zoom ~6% to hide dark edges (all images except the hero and the platforms image). */
  crop?: boolean;
  alt: string;
  white?: boolean;
};

const Pic = ({ src, height, tag, crop = true, alt, white }: PicProps) => (
  <div
    className={`xb-pic${crop ? ' xb-crop' : ''}${white ? ' xb-pic--white' : ''}`}
    style={{ '--h': `${height}px`, ...(crop ? {} : { backgroundImage: `url(${src})` }) } as React.CSSProperties}
    role="img"
    aria-label={alt}
  >
    {crop && <i style={{ backgroundImage: `url(${src})` }} />}
    {tag && <span className="xb-tag">{tag}</span>}
  </div>
);

type CardProps = { k: React.ReactNode; title?: React.ReactNode; h4?: boolean; children?: React.ReactNode; pill?: string; className?: string };

const Card = ({ k, title, h4, children, pill, className }: CardProps) => (
  <div className={`xb-card${className ? ` ${className}` : ''}`}>
    <div className="xb-k">{k}</div>
    {title && (h4 ? <h4>{title}</h4> : <h3>{title}</h3>)}
    {children}
    {pill && <div className="xb-pill">{pill}</div>}
  </div>
);

type Stall = [string, string];
type Outcome = [string, string];
type Step = [string, string];

type UseCase = {
  n: string;
  tag: string;
  title: React.ReactNode;
  hook: string;
  text: string;
  chips: string[];
  media: React.ReactNode;
  stalls: Stall[];
  outcomes: Outcome[];
  flowNote: string;
  steps: Step[];
  extra?: React.ReactNode;
  soft?: boolean;
};

const OUTCOME_HEADS: [string, string][] = [
  ['Outcome 01 · Revenue', 'Win more specs'],
  ['Outcome 02 · Speed', 'Faster approvals'],
  ['Outcome 03 · Cost', 'Cut sample & mockup costs'],
];

const UseCaseSection = ({ uc }: { uc: UseCase }) => (
  <section className={`xb-sec${uc.soft ? ' xb-soft' : ''}`}>
    <div className="xb-in">
      <div className="xb-split">
        <div className="xb-col">
          <div className="xb-uc-tag">
            <b>Use case {uc.n}</b>
            <span>{uc.tag}</span>
          </div>
          <h2 className="xb-uc-title">{uc.title}</h2>
          <div className="xb-hook">{uc.hook}</div>
          <p>{uc.text}</p>
          <div className="xb-label">Who signs off</div>
          <div className="xb-chips">
            {uc.chips.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
        <div className="xb-col xb-col--media">{uc.media}</div>
      </div>

      <div className="xb-dark-box">
        <div className="xb-kicker xb-gold">Where the deal stalls today</div>
        <div className="xb-grid xb-grid--4">
          {uc.stalls.map(([h, p]) => (
            <div className="xb-stall" key={h}>
              <h4>{h}</h4>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="xb-label">What changes for your company</div>
      <div className="xb-grid xb-grid--3">
        {uc.outcomes.map(([text, pill], i) => (
          <Card key={pill} k={OUTCOME_HEADS[i][0]} title={OUTCOME_HEADS[i][1]} pill={pill}>
            <p>{text}</p>
          </Card>
        ))}
      </div>

      <div className="xb-flow">
        <div className="xb-flow-head">
          <h4>How it runs in Spaces365</h4>
          <span>{uc.flowNote}</span>
        </div>
        <ol className="xb-steps">
          {uc.steps.map(([h, p], i) => (
            <li className="xb-step" key={h}>
              <div className="xb-line">
                <i>{i + 1}</i>
                <em />
              </div>
              <h5>{h}</h5>
              <p>{p}</p>
            </li>
          ))}
        </ol>
      </div>

      {uc.extra}
    </div>
  </section>
);

const USE_CASES: UseCase[] = [
  {
    n: '01',
    tag: 'B2B2C · Production & semi-custom builders',
    title: (
      <>
        Residential new<br />
        construction
      </>
    ),
    hook: 'Let buyers choose the lighting before the drywall goes up.',
    text: 'Builders compete for every buyer and rely on design-center upgrades for margin. Lighting is one of the most emotional upgrade categories, and one of the hardest to sell from a binder of fixture photos.',
    chips: ['Production builders', 'Design center managers', 'Homebuyers', 'Electrical contractors', 'Lighting showrooms'],
    media: (
      <>
        <Pic src={`${IMG}/hero-living-room.webp`} height={300} crop={false} tag="Lit living room" alt="Lit living room" />
        <div className="xb-pair">
          <Pic src={`${IMG}/home-exterior.jpg`} height={180} tag="Exterior" alt="Home exterior at dusk" />
          <Pic src={`${IMG}/empty-room.jpg`} height={180} tag="Empty room, ready for selections" alt="Empty room, ready for selections" />
        </div>
      </>
    ),
    stalls: [
      ['Selections from flat catalogs', 'Buyers pick pendants from photos and discover the look at the walkthrough.'],
      ['Model homes show one option', 'Every other package is left to the buyer’s imagination.'],
      ['Change orders & returns', 'Late changes disrupt the electrical schedule and erode margin.'],
      ['Lost upgrade revenue', 'When buyers can’t see the difference, they default to base.'],
    ],
    outcomes: [
      ['Become the builder’s preferred lighting partner by supplying the visual layer for its design center, not just the fixtures.', 'Your packages, specified by default'],
      ['Buyers compare packages in their own floor plan and confirm selections with the builder in the same view.', 'Selections locked before the electrician arrives'],
      ['Show every option virtually, in context. Ship samples only for the choices that still need them.', 'Fewer change orders and returns'],
    ],
    flowNote: 'From architectural plans to a locked buyer selection',
    steps: [
      ['Showhome twins', 'BIM / IFC plans or photos become a space buyers can explore.'],
      ['Furnish & finish', 'Furniture, paint, flooring, doors and windows make rooms feel real.'],
      ['Try-n-buy', 'Buyers swap fixtures, finishes and color temperature in context.'],
      ['Compare packages', 'Base, enhanced and premium in the same kitchen, same hour of day.'],
      ['Locked selections', 'The approved configuration goes to the builder and electrician.'],
    ],
    extra: (
      <div className="xb-measure">
        <b>What a builder pilot measures</b>
        <span>Fixture packages chosen in the design studio, not swapped on site</span>
        <span>Days from lighting layout to buyer sign-off</span>
        <span>Physical samples and showroom mock-ups avoided</span>
      </div>
    ),
  },
  {
    n: '02',
    soft: true,
    tag: 'B2B · Offices, retail, healthcare & hospitality',
    title: 'Commercial retrofit',
    hook: 'Approve the business case and the comfort case in one meeting.',
    text: 'A facility or real-estate executive must justify capital to finance, keep occupants comfortable while the building stays open, and often has no reliable drawings to design against.',
    chips: ['Facility & RE directors', 'CFOs & asset managers', 'ESCOs', 'Electrical contractors', 'Tenants & occupants'],
    media: (
      <>
        <Pic src={`${IMG}/commercial-before-after.jpg`} height={280} tag="No CAD: before & after" alt="Office before and after a lighting retrofit" />
        <Pic src={`${IMG}/commercial-office.jpg`} height={210} tag="Built from site photos" alt="Office rebuilt from site photos" />
      </>
    ),
    stalls: [
      ['Mock-ups in live buildings', 'Sample installs disrupt occupied floors and show a single room.'],
      ['Missing or outdated drawings', 'Older buildings rarely have accurate CAD, slowing design and quoting.'],
      ['ROI without experience', 'Finance sees the payback; occupants fear harsh, uneven light.'],
      ['Portfolio scale', 'Decisions repeat across many sites, each needing approval.'],
    ],
    outcomes: [
      ['Win the retrofit with a walkthrough of the client’s own floor, rebuilt from site photos.', 'A proposal that is hard to match'],
      ['Finance, facilities and occupant representatives review and sign off in one shared session.', 'Business case and comfort case together'],
      ['Fewer sample installs on occupied floors. Approve a standard design once, then roll it across sites.', 'Fewer mock-ups in live buildings'],
    ],
    flowNote: 'From site photos to a portfolio-wide standard',
    steps: [
      ['Photo-to-twin', 'Photos of the office, warehouse or store become a 3D twin.'],
      ['Before & after', 'Swap legacy troffers for your retrofit kits from Catalog3D.'],
      ['Controls made visible', 'Show tunable white, dimming and daylight response.'],
      ['Check compliance', 'Radiance heat maps and glare analysis, checkable in AGi32.'],
      ['Portfolio templates', 'Approve once and reuse the design across sites.'],
    ],
  },
  {
    n: '03',
    tag: 'B2G · Municipal & utility programs',
    title: (
      <>
        Street &amp; outdoor<br />
        lighting
      </>
    ),
    hook: 'Win the council vote before the RFP closes.',
    text: 'The question is no longer whether to convert to LED. It is which luminaire, which color temperature, which shield, and whether residents will accept the result.',
    chips: ['City & county public works', 'State DOTs', 'Utilities', 'ESCOs', 'Councils & residents'],
    media: (
      <>
        <Pic src={`${IMG}/street-before-after.jpg`} height={260} tag="Existing vs. proposed, same street" alt="Existing and proposed street lighting on the same street" />
        <div className="xb-pair">
          <Pic src={`${IMG}/street-night.jpg`} height={180} tag="Night-time walkthrough" alt="Street at night" />
          <Pic src={`${IMG}/street-outdoor.jpg`} height={180} tag="Outdoor & site lighting" alt="Outdoor and site lighting" />
        </div>
      </>
    ),
    stalls: [
      ['Public acceptance risk', 'Glare and bluish light draw complaints, so councils ask harder questions.'],
      ['Bids that read alike', 'Photometric layouts against roadway standards look the same on paper.'],
      ['Slow field trials', 'Test poles take time to schedule and show only one street.'],
      ['Many approvers', 'Engineers, procurement, officials and neighborhoods all weigh in.'],
    ],
    outcomes: [
      ['Attach an interactive night-time corridor preview to the RFP, so evaluators see your luminaire on their own street.', 'Seen before it is specified'],
      ['Council, engineers and residents review the same street at night in one browser session.', 'One shared session'],
      ['Compare optics, color temperature and house-side shields virtually and narrow the options before a test pole goes up.', 'Fewer test installations'],
    ],
    flowNote: 'From photographs to a public-meeting walkthrough',
    steps: [
      ['Corridor twin', 'Streets rebuilt from road CAD, IFC or ordinary photos.'],
      ['Place luminaires', 'Your twins with IES profiles, pole height, spacing and tilt.'],
      ['Compare', 'Existing vs. proposed, across color temperatures and shields.'],
      ['Check photometry', 'Illuminance heat map with GO / NO-GO checks.'],
      ['Public walkthrough', 'Residents and council walk the street in a browser.'],
    ],
  },
];

const PLATFORM: [string, string, string, string, string[]][] = [
  ['Space', '01', 'Your space, built to scale', 'Start from photos or CAD files and get a true-to-size 3D space.', ['AI reconstruction', 'BIM / IFC']],
  ['Catalog3D', '02', 'Your catalog, as digital twins', 'Built from your product data: shape, size, materials and light output.', ['IES profiles', 'CCT']],
  ['Design', '03', 'Place light where it belongs', 'Drag, move, rotate and tune luminaires with realistic shadows.', ['Cove', 'Accent', 'Task']],
  ['Collaborate3D', '04', 'Everyone in the same scene', 'Review the same 3D space live or on their own time.', ['Real-time', 'Asynchronous']],
  ['Photometry', '05', 'Calculations you can check', 'Calculated from your IES data with Radiance; checkable in AGi32.', ['Radiance', 'AGi32']],
  ['Approvals', '06', 'From render to signature', 'Images, video and interactive walkthroughs that clients can approve.', ['Walkthroughs', 'Sign-offs']],
];

const TECH: [string, string, string][] = [
  ['3D asset format', 'glTF (Khronos)', 'Your product models stay portable.'],
  ['Lighting simulation', 'Radiance', 'From your IES data; checkable in AGi32.'],
  ['Real-time 3D', 'three.js · Gaussian splatting', 'Interactive walkthroughs in the browser.'],
  ['Photorealism', 'Blender & Cycles', 'GPU cloud renders, no workstations.'],
  ['Collaboration', 'Yjs (CRDT)', 'Many reviewers, one design, no overwrites.'],
  ['Application stack', 'React · TypeScript · Node.js', 'A mainstream stack your IT team can assess.'],
  ['Cloud & identity', 'AWS · Keycloak SSO', 'Role-based access, private catalogs.'],
  ['Native & AR', 'Unity', 'Native apps and augmented reality.'],
];

const QUESTIONS: [string, string][] = [
  ['CEO', 'In our last ten lost bids, how often did the winner present a clearer picture of the finished space?'],
  ['CRO', 'How long does it take from our proposal to the builder’s or owner’s approval, and where is that time lost?'],
  ['CFO', 'What did we spend on mock-ups, samples and displays last year, and how many decisions did they change?'],
  ['CMO', 'Which premium products would sell more often if homebuyers could see them lit in their own rooms?'],
  ['CIO', 'Who owns our digital product content, and is the catalog ready to become accurate 3D twins?'],
  ['Board', 'If a competitor shows builders the finished home first, what does that cost us?'],
];

const WhitepaperPage: React.FC = () => {
  useDocumentMetadata(ROUTES_METADATA['/executive-brief']);

  return (
    <div className="exec-brief">
      {/* 1. Hero */}
      <section className="xb-sec xb-hero">
        <div className="xb-in">
          <div className="xb-split xb-split--center">
            <div className="xb-col">
              <div className="xb-kicker">Executive brief · 2026 edition</div>
              <h1>
                Sell the light,
                <br />
                <span className="xb-red">not the spec sheet.</span>
              </h1>
              <p className="xb-lead">
                How lighting companies help <b>home builders</b> show buyers their lighting before it is installed: win
                more specs, get faster approvals and cut sample &amp; mockup costs. Led by{' '}
                <b>residential new construction</b>, then commercial retrofit and street &amp; outdoor lighting.
              </p>
              <div className="xb-meta">
                <div>
                  <small>Prepared by</small>
                  <b>VisCommerce</b>
                </div>
                <div>
                  <small>Written for</small>
                  <b>CEOs, CROs, CFOs, CMOs &amp; CIOs</b>
                </div>
                <div>
                  <small>Read time</small>
                  <b>~6 minutes</b>
                </div>
              </div>
            </div>
            <div className="xb-col xb-col--media">
              <Pic src={`${IMG}/hero-living-room.webp`} height={330} crop={false} tag="Illustrative lit interior" alt="Illustrative lit interior" />
              <div className="xb-floats">
                <div className="xb-float">
                  <small>3D digital twin</small>
                  <b>The buyer's own home</b>
                </div>
                <div className="xb-float">
                  <small>Photometry</small>
                  <b>Radiance, checkable in AGi32</b>
                </div>
                <div className="xb-float">
                  <small>Lighting calculations</small>
                  <b>Typically in minutes</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three outcomes */}
      <section className="xb-sec xb-tight">
        <div className="xb-in">
          <div className="xb-grid xb-grid--3">
            <Card k="Outcome 01" title="Win more specs" pill="Spec win rate · CEO / CRO">
              <p>Buyers see your luminaires lit in their own home before they decide, so your fixture is harder to swap out.</p>
            </Card>
            <Card k="Outcome 02" title="Faster approvals" pill="Approval cycle time · COO / VP Sales">
              <p>One shared 3D view for builder, design center, buyer and electrician, in place of back-and-forth review rounds.</p>
            </Card>
            <Card k="Outcome 03" title="Cut sample & mockup costs" pill="Sample & mock-up spend · CFO">
              <p>Review digitally first. Ship samples and build mock-ups only when they are needed.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. The brief */}
      <section className="xb-sec xb-navy">
        <div className="xb-in">
          <div className="xb-kicker">The brief</div>
          <h2>
            Lighting is bought with the eyes,
            <br />
            and still sold on paper.
          </h2>
          <div className="xb-grid xb-grid--3">
            <Card k="The shift" title="Buyers can’t choose what they can’t see.">
              <p>When buyers can’t see the difference between fixtures, price decides.</p>
            </Card>
            <Card k="The cost" title="Value leaks in three places.">
              <p>Specs get swapped, approvals drag, and samples and mock-ups add to the cost of every sale.</p>
            </Card>
            <Card k="The move" title="Show the finished space first.">
              <p>Spaces365 places 3D twins of your actual products, with their real dimensions and IES light data, inside the buyer’s own space.</p>
            </Card>
          </div>
          <div className="xb-takeaway">
            <b>Executive takeaway</b>
            <span>The lighting company that shows the builder’s buyer the finished home first wins the spec. Spaces365 makes that your default.</span>
          </div>
        </div>
      </section>

      {/* 4. Why builders */}
      <section className="xb-sec xb-soft">
        <div className="xb-in">
          <div className="xb-kicker">Priority market · Residential new construction</div>
          <h2>
            Why builders <span className="xb-red">need this.</span>
          </h2>
          <p className="xb-intro">
            A model home can show one lighting package. Every other option is left to the buyer’s imagination. Spaces365 lets the builder show each option, in the buyer’s own floor plan, while there is still time to choose.
          </p>
          <div className="xb-grid xb-grid--4">
            <Card k="01 · Upgrades" title="Sell the premium package">
              <p>Base, enhanced and premium lighting shown side by side in the same kitchen, so buyers can see what they are paying for.</p>
            </Card>
            <Card k="02 · Schedule" title="Lock selections early">
              <p>Buyers sign off on the lighting before the drywall goes up, with one record that builder and electrician both work from.</p>
            </Card>
            <Card k="03 · Rework" title="Fewer changes and returns">
              <p>Scale, color temperature and fit are checked on screen, which helps avoid late swaps on site.</p>
            </Card>
            <Card k="04 · Cost" title="Do more than the model home">
              <p>Show options virtually before spending on extra showroom displays, samples or mock-ups.</p>
            </Card>
          </div>
          <div className="xb-table-wrap">
            <table className="xb-t">
              <thead>
                <tr>
                  <th style={{ width: 240 }}>At the decision</th>
                  <th>PDFs and samples</th>
                  <th className="xb-hl">With Spaces365</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>The light</td>
                  <td>Left to imagination</td>
                  <td>Seen in the buyer’s own home</td>
                </tr>
                <tr>
                  <td>The options</td>
                  <td>Compared on price</td>
                  <td>Compared side by side</td>
                </tr>
                <tr>
                  <td>The approval</td>
                  <td>E-mails and revisions</td>
                  <td>One shared view</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. The market */}
      <section className="xb-sec">
        <div className="xb-in">
          <div className="xb-kicker">The market</div>
          <h2>
            Three markets. <span className="xb-red">One shared problem.</span>
          </h2>
          <p className="xb-intro">Each market has a different buyer. In all of them, the supplier who removes doubt first is in the stronger position.</p>
          <div className="xb-grid xb-grid--3">
            <Card k="01" title="Specs decided on imagination">
              <p>On a cut sheet, a premium fixture looks ordinary. The clearest proposal can beat the best product.</p>
            </Card>
            <Card k="02" title="Approvals stuck in loops">
              <p>Every approver imagines a different result. Each round adds time and invites value engineering.</p>
            </Card>
            <Card k="03" title="Samples and mock-ups eat margin">
              <p>Every “show me” costs time and money: samples, mock-ups and re-renders.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* 6. Use case overview */}
      <section className="xb-sec xb-soft xb-center">
        <div className="xb-in">
          <div className="xb-kicker">Three use cases · Three executive outcomes</div>
          <h2>
            One platform for the projects that fill <span className="xb-red">your pipeline.</span>
          </h2>
          <div className="xb-grid xb-grid--3">
            <div className="xb-card xb-uc xb-uc--primary">
              <Pic src={`${IMG}/hero-living-room.webp`} height={210} crop={false} tag="Priority" alt="Lit living room" />
              <div className="xb-k">Use case 01 · B2B2C</div>
              <h3>Residential new construction</h3>
              <p>
                <b>Turn every design-center visit into a premium upgrade.</b>
              </p>
              <p>Decides: production builders, design centers, homebuyers.</p>
            </div>
            <div className="xb-card xb-uc">
              <Pic src={`${IMG}/commercial-office.jpg`} height={210} alt="Office lit after a retrofit" />
              <div className="xb-k">Use case 02 · B2B</div>
              <h3>Commercial retrofit</h3>
              <p>
                <b>Approve the business case and the comfort case in one meeting.</b>
              </p>
              <p>Decides: facility &amp; real-estate directors, CFOs, ESCOs.</p>
            </div>
            <div className="xb-card xb-uc">
              <Pic src={`${IMG}/street-outdoor.jpg`} height={210} alt="Street and outdoor lighting at night" />
              <div className="xb-k">Use case 03 · B2G</div>
              <h3>Street &amp; outdoor lighting</h3>
              <p>
                <b>Win the council vote before the RFP closes.</b>
              </p>
              <p>Decides: cities, State DOTs, utilities, ESCOs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7–9. Use cases */}
      {USE_CASES.map((uc) => (
        <UseCaseSection key={uc.n} uc={uc} />
      ))}

      {/* 10. Scorecard */}
      <section className="xb-sec xb-soft">
        <div className="xb-in">
          <div className="xb-kicker">Outcome scorecard</div>
          <h2>
            Three use cases. Three outcomes. <span className="xb-red">One platform.</span>
          </h2>
          <div className="xb-table-wrap">
            <table className="xb-t xb-t--dark">
              <thead>
                <tr>
                  <th style={{ width: 280 }}>Use case</th>
                  <th>Win more specs</th>
                  <th>Faster approvals</th>
                  <th>Cut sample &amp; mockup costs</th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ['Residential new construction', 'Preferred partner for the builder’s design center', 'Selections confirmed before install', 'Fewer samples, change orders and returns'],
                    ['Commercial retrofit', 'Walkthrough of the client’s own floor', 'Finance, facilities and occupants in one session', 'Fewer mock-ups on occupied floors'],
                    ['Street & outdoor lighting', 'Corridor preview inside the RFP', 'One session for council, engineers and residents', 'Options narrowed before test poles'],
                  ] as const
                ).map(([name, ...cells], i) => (
                  <tr key={name} className={i === 0 ? 'xb-pri' : undefined}>
                    <td>
                      <b>{name}</b>
                    </td>
                    {cells.map((c) => (
                      <td key={c}>
                        <span className="xb-red">✓</span> {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 11. Platform */}
      <section className="xb-sec">
        <div className="xb-in">
          <div className="xb-kicker">The platform</div>
          <h2>
            Six steps from an empty room to a <span className="xb-red">signed-off lighting plan.</span>
          </h2>
          <div className="xb-grid xb-grid--3">
            {PLATFORM.map(([k, no, title, text, chips]) => (
              <Card
                key={k}
                k={
                  <>
                    {k}
                    <span className="xb-no">{no}</span>
                  </>
                }
                title={title}
              >
                <p>{text}</p>
                <div className="xb-chips">
                  {chips.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
          <div className="xb-dark-box xb-dark-box--split">
            <div className="xb-col xb-col--narrow">
              <h3>Delivered where your buyers already are.</h3>
              <p>Runs in a browser, with native and AR apps. Sales, designers and buyers work on the same project.</p>
            </div>
            <Pic src={`${IMG}/platforms-web-native-ar.jpg`} height={370} crop={false} white alt="Spaces365 web app, native app and AR app" />
          </div>
        </div>
      </section>

      {/* 12. Pilot measures */}
      <section className="xb-sec xb-soft">
        <div className="xb-in">
          <div className="xb-kicker">For the CFO · Proof, not projections</div>
          <h2>
            Measure the three outcomes <span className="xb-red">on your own projects.</span>
          </h2>
          <p className="xb-intro">No benchmark figures are assumed here. Targets are agreed before kickoff, and the readout reports only what your pilot measures.</p>
          <div className="xb-grid xb-grid--3">
            <Card k="Revenue" title="Win more specs" pill="Tracked in your pilot">
              <p>
                Specifications held vs. substituted.
                <br />
                Premium packages chosen.
              </p>
            </Card>
            <Card k="Speed" title="Faster approvals" pill="Tracked in your pilot">
              <p>
                Days from first review to sign-off.
                <br />
                Revision rounds per project.
              </p>
            </Card>
            <Card k="Cost" title="Cut sample & mockup costs" pill="Tracked in your pilot">
              <p>
                Samples and mock-ups per project.
                <br />
                Change orders and returns.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* 13. Technology */}
      <section className="xb-sec">
        <div className="xb-in">
          <div className="xb-kicker">For the CIO · Technology foundation</div>
          <h2>
            Open standards. No lock-in. <span className="xb-red">You own your twins.</span>
          </h2>
          <div className="xb-grid xb-grid--4">
            {TECH.map(([k, h, p]) => (
              <Card key={k} k={k} title={h} h4>
                <p>{p}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 14. The plan */}
      <section className="xb-sec xb-soft">
        <div className="xb-in">
          <div className="xb-kicker">The plan</div>
          <h2>
            Prove it on <span className="xb-red">one project first.</span>
          </h2>
          <p className="xb-intro">Start with one or two model homes and the SKUs you want builders to see.</p>
          <div className="xb-grid xb-grid--3">
            <Card k="Step 1 · 30 min" title="Briefing" pill="Is there a fit?">
              <p>A sample lit space and your questions.</p>
            </Card>
            <Card k="Step 2 · 30 days" title="Founding Pilot" pill="Are the agreed KPIs met?">
              <p>25 SKUs · 1 project. You receive your Proof Twin. Fee agreed before kickoff.</p>
            </Card>
            <Card k="Step 3" title="Roll-out" pill="Fee credited">
              <p>Pilot fee credited in full when you sign within 90 days of the pilot readout.</p>
            </Card>
          </div>
          <div className="xb-chips">
            {['Founding price lock', 'NDA before any file', 'You own your twins', 'IFC export', 'Runs in a browser', 'Founder is your contact'].map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Six questions */}
      <section className="xb-sec">
        <div className="xb-in">
          <div className="xb-kicker">For your next leadership meeting</div>
          <h2>
            Six questions worth asking <span className="xb-red">this quarter.</span>
          </h2>
          <div className="xb-grid xb-grid--3">
            {QUESTIONS.map(([k, q]) => (
              <Card key={k} k={k}>
                <p className="xb-q">{q}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 16. Conclusion */}
      <section className="xb-sec xb-tight">
        <div className="xb-in">
          <div className="xb-cta">
            <div className="xb-col xb-col--cta">
              <div className="xb-kicker">Conclusion</div>
              <h2>
                The first supplier to show the finished space <span className="xb-red">sets the terms.</span>
              </h2>
              <p>
                Book a 30-min briefing. We’ll start with residential new construction and your products, then cover commercial retrofit and street &amp; outdoor lighting.
              </p>
              {/* "Download the PDF brief" is hidden until a PDF of this brief exists. */}
              <div className="xb-buttons">
                <Link to="/book-demo" className="xb-btn">
                  Book a 30-min briefing →
                </Link>
              </div>
              <p className="xb-fine">Built exclusively for the lighting industry · Patented technology, further applications pending</p>
            </div>
            <Pic src={`${IMG}/conclusion.jpg`} height={330} alt="Designer working on a 3D lighting scene" />
          </div>
          <p className="xb-fine xb-fine--below">Platform capabilities are as described by VisCommerce.</p>
        </div>
      </section>
    </div>
  );
};

export default WhitepaperPage;
