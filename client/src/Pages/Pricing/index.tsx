import React from 'react';
import { Link } from 'react-router-dom';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import './PricingPage.css';

const IMG = '/images/pricing';

type Stage = {
  name: string;
  price: string;
  sub: string;
  rows: [string, string][];
  cta: string;
  primary: boolean;
  img: string;
  alt: string;
  w: number;
  h: number;
};

const STAGES: Stage[] = [
  {
    name: 'Proof',
    price: 'No charge',
    sub: 'For qualified manufacturers',
    rows: [
      ['Length', '5–7 business days with CAD files'],
      ['Fixtures', '1–3 SKUs'],
      ['Used in', '1 sample room'],
      ['Markets', 'Residential'],
      ['Choose it to', 'See your own fixtures lit'],
    ],
    cta: 'Start my proof',
    primary: true,
    img: 'stage-proof-living-room',
    alt: 'A living room at night lit by a ceiling chandelier, wall lights and a glowing cove',
    w: 1168,
    h: 1320,
  },
  {
    name: 'Pilot',
    price: '$15,000',
    sub: '$5,000 a month',
    rows: [
      ['Length', '3 months'],
      ['Fixtures', '25 SKUs'],
      ['Used in', '3 live projects'],
      ['Markets', 'Residential'],
      ['Choose it to', 'Measure results on real projects'],
    ],
    cta: 'Plan my pilot',
    primary: true,
    img: 'stage-pilot-office',
    alt: 'An open-plan office at dusk with square pendant lights and a brass desk lamp',
    w: 1168,
    h: 1640,
  },
  {
    name: 'Growth',
    price: '$45,000',
    sub: '$7,500 a month',
    rows: [
      ['Length', '6 months'],
      ['Fixtures', '100 SKUs'],
      ['Used in', '10 live projects'],
      ['Markets', 'Residential, commercial'],
      ['Choose it to', 'Take it across more projects'],
    ],
    cta: 'Ask about this stage',
    primary: false,
    img: 'stage-growth-street',
    alt: 'A residential street at dusk lit by a row of lantern-style street lights',
    w: 1168,
    h: 1960,
  },
  {
    name: 'Full catalog',
    price: 'Custom',
    sub: 'Priced by catalog scope',
    rows: [
      ['Length', '1 year or more'],
      ['Fixtures', 'Selected catalog SKUs'],
      ['Used in', '12 or more live projects'],
      ['Markets', 'Residential, commercial, street lighting'],
      ['Choose it to', 'Bring in your wider catalog'],
    ],
    cta: 'Ask about this stage',
    primary: false,
    img: 'stage-full-catalog-backyard',
    alt: 'A brick house at night with lantern pendants, a wall light and lit bollards along a garden path',
    w: 1168,
    h: 2280,
  },
];

const NOTES: [string, string][] = [
  ['What counts as a project', 'One customer space, with the fixtures you are proposing for it.'],
  [
    'Commercial or street lighting only?',
    'Tell us in the briefing, and we will scope the right first stage with you.',
  ],
  [
    'Pilot credit',
    'The full $15,000 counts toward roll-out if you sign within 90 days of the readout. All prices are in US dollars.',
  ],
];

const STEPS: [string, string, string][] = [
  ['You send', 'CAD files for 1–3 fixtures', 'Add the IES files and product specs. The 5–7 business days start when we have them.'],
  ['We build', 'Digital twins you sign off', 'Each one matches your fixture in shape, size and material.'],
  ['You see', 'Your fixtures, lit', 'At true size in a sample room, with light calculated from your own IES files.'],
];

// start/end are weeks (1–12); tone picks the bar colour
const TIMELINE: { label: string; weeks: string; start: number; end: number; tone: 'navy' | 'gold' | 'red' }[] = [
  { label: 'Agree targets and baseline', weeks: 'Weeks 1–2', start: 1, end: 2, tone: 'navy' },
  { label: 'Build and sign off 25 twins', weeks: 'Weeks 1–4', start: 1, end: 4, tone: 'navy' },
  { label: 'Train your reps and designers', weeks: 'Weeks 4–5', start: 4, end: 5, tone: 'navy' },
  { label: 'Live project 1', weeks: 'Weeks 4–7', start: 4, end: 7, tone: 'gold' },
  { label: 'Live project 2', weeks: 'Weeks 6–9', start: 6, end: 9, tone: 'gold' },
  { label: 'Live project 3', weeks: 'Weeks 8–11', start: 8, end: 11, tone: 'gold' },
  { label: 'Readout and decision', weeks: 'Week 12', start: 12, end: 12, tone: 'red' },
];

const NUMBERS: [string, string][] = [
  ['25', 'approved fixture twins that you own, whatever you decide next'],
  ['3', 'live customer spaces, lit with the fixtures you are proposing'],
  ['1', 'readout against targets we agreed with you at the start'],
];

const RESULTS: [string, string, string][] = [
  ['Win more specs', 'Show what is lost if your fixture is swapped.', 'Specifications held vs. substituted'],
  ['Faster approvals', 'One visual proof for every decision-maker.', 'Days from first review to sign-off'],
  ['Cut sample & mockup costs', 'Review digitally first. Ship samples only when needed.', 'Samples and mock-ups per project'],
];

const ROLES: [string, string, string][] = [
  ['CEO', 'Will this win us more specifications?', 'The pilot answers that with your own quotes. We agree targets before kickoff and report against them.'],
  ['CFO', 'What are we committing to?', '$15,000 over three months, for 25 SKUs and three live projects. The scope and end date are in writing before we start.'],
  ['CRO', 'Will reps and agents use it?', 'It opens in a browser with nothing to install, and we train your reps and designers during the pilot.'],
  ['CMO', 'Will our products look right?', 'We match shape, size and material. Nothing goes live until your team signs it off.'],
  ['CIO', 'What about security and lock-in?', 'Single sign-on and access by role. You own your twins and can export them in open formats, including IFC.'],
  ['COO', 'What do you need from us?', 'One sponsor, 25 SKUs with their files, three open projects and today’s baseline figures.'],
];

const TERMS: [string, string][] = [
  ['Mutual NDA', 'Covers your catalog, files and unreleased products.'],
  ['You own the twins', 'Keep the finished twins and scenes, whatever you decide next.'],
  ['Price lock', 'We hold your price for a period agreed with you.'],
  ['Fixed scope', 'SKUs, projects and end date are set before we start.'],
];

const PricePage: React.FC = () => {
  useDocumentMetadata(ROUTES_METADATA['/pricing']);

  const toStages = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('stages');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <main className="pp">
      {/* 1. Hero */}
      <section className="pp-hero pp-in" aria-labelledby="pp-h1">
        <div className="pp-hero__text">
          <h1 id="pp-h1">
            See it <span className="pp-red">lit</span> before you commit
          </h1>
          <p className="pp-lead">
            Your first three fixtures, lit in a sample room at no charge. Then a pilot with a fixed price, a fixed scope and a fee that counts toward roll-out.
          </p>
          <div className="pp-actions">
            <Link className="pp-btn pp-btn--red" to="/book-demo">Book a 30-min briefing</Link>
            <a className="pp-btn pp-btn--line" href="#stages" onClick={toStages}>See the four stages</a>
          </div>
          <p className="pp-for">For lighting manufacturers operating in the United States and Canada</p>
        </div>
        <img
          className="pp-hero__img"
          src={`${IMG}/hero-living-room.webp`}
          alt="A living room at night with a ceiling pendant, glowing cove light and a wooden feature wall lit by wall lights"
          width={1920}
          height={1680}
          fetchPriority="high"
          decoding="async"
        />
      </section>

      {/* 2. Four stages */}
      <section className="pp-stages pp-in" id="stages" aria-labelledby="pp-stages-title">
        <div className="pp-stages__intro">
          <h2 id="pp-stages-title">From one fixture to every street</h2>
          <p>Four stages, each with its own price and its own limits. You decide on the next one when you have seen the last.</p>
        </div>
        <ol className="pp-stagelist">
          {STAGES.map((s) => (
            <li key={s.name} className={`pp-stage${s.name === 'Pilot' ? ' pp-stage--pilot' : ''}`} data-stage={s.name.toLowerCase().replace(' ', '-')}>
              <img
                className="pp-stage__img"
                src={`${IMG}/${s.img}.webp`}
                alt={s.alt}
                width={s.w}
                height={s.h}
                loading="lazy"
                decoding="async"
              />
              <div className="pp-stage__card">
                <p className="pp-stage__name">{s.name}</p>
                <p className="pp-stage__price">{s.price}</p>
                <p className="pp-stage__sub">{s.sub}</p>
                <dl className="pp-stage__rows">
                  {s.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <Link className={`pp-btn ${s.primary ? 'pp-btn--red' : 'pp-btn--line'}`} to="/book-demo">
                  {s.cta}
                </Link>
              </div>
            </li>
          ))}
        </ol>
        <div className="pp-notes">
          {NOTES.map(([t, d]) => (
            <div key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CAD to lit room */}
      <section className="pp-cad pp-in" aria-labelledby="pp-cad-title">
        <h2 id="pp-cad-title">From CAD file to lit room in 5–7 business days</h2>
        <div className="pp-cad__imgs">
          <img src={`${IMG}/cad-drawing.webp`} alt="A technical drawing of a pendant light with its height, drop and width dimensions marked" width={1216} height={880} loading="lazy" decoding="async" />
          <img src={`${IMG}/cad-lit-room.webp`} alt="The same pendant light in a finished living room, lit, with cove lighting and wall lights" width={1824} height={1320} loading="lazy" decoding="async" />
        </div>
        <ol className="pp-steps">
          {STEPS.map(([label, title, text]) => (
            <li key={label}>
              <p className="pp-label">{label}</p>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="pp-small">No CAD files? Send photos and specs, and we will confirm the timing first.</p>
      </section>

      {/* 4. The pilot */}
      <section className="pp-pilot pp-band" aria-labelledby="pp-pilot-title">
        <div className="pp-in">
          <h2 id="pp-pilot-title">What $15,000 buys in three months</h2>
          <div className="pp-pilot__grid">
            <div className="pp-card pp-timeline" role="list" aria-label="Twelve-week pilot timeline">
              {TIMELINE.map((t) => (
                <div className="pp-timeline__row" role="listitem" key={t.label}>
                  <span className="pp-timeline__label">{t.label}</span>
                  <span className="pp-timeline__track" aria-hidden="true">
                    <span className={`pp-bar pp-bar--${t.tone}`} style={{ gridColumn: `${t.start} / ${t.end + 1}` }}>
                      {t.weeks}
                    </span>
                  </span>
                  <span className="pp-sr">{t.weeks}</span>
                </div>
              ))}
            </div>
            <ul className="pp-numbers">
              {NUMBERS.map(([n, t]) => (
                <li className="pp-card" key={n}>
                  <span className="pp-num">{n}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="pp-credit">
            <div className="pp-credit__sum">
              <p><b>$15,000</b><span>Pilot fee</span></p>
              <i aria-hidden="true">−</i>
              <p><b>$15,000</b><span>Credit toward roll-out</span></p>
              <i aria-hidden="true">=</i>
              <p className="pp-credit__net"><b>$0</b><span>Net pilot cost</span></p>
            </div>
            <p className="pp-credit__text">When you sign within 90 days of the pilot readout, the full fee is credited.</p>
          </div>
        </div>
      </section>

      {/* 5. Three results */}
      <section className="pp-results pp-in" aria-labelledby="pp-results-title">
        <h2 id="pp-results-title">Three results, measured against your own numbers</h2>
        <ul className="pp-results__grid">
          {RESULTS.map(([t, d, m]) => (
            <li key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
              <div>
                <span>Tracked in your pilot</span>
                <b>{m}</b>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Answers by role */}
      <section className="pp-roles pp-band" aria-labelledby="pp-roles-title">
        <div className="pp-in">
          <h2 id="pp-roles-title">Answers for every seat at the table</h2>
          <ul className="pp-roles__grid">
            {ROLES.map(([role, q, a]) => (
              <li className="pp-card" key={role}>
                <span className="pp-role">{role}</span>
                <div>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Terms */}
      <section className="pp-terms pp-in" aria-labelledby="pp-terms-title">
        <h2 id="pp-terms-title">Four terms, agreed in writing</h2>
        <dl className="pp-terms__grid">
          {TERMS.map(([t, d]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 8. Closing */}
      <section className="pp-close pp-in" aria-labelledby="pp-close-title">
        <img src={`${IMG}/closing-bedroom.webp`} alt="A bedroom at night with a crystal chandelier, glowing wall panels and bedside lamps" width={2480} height={920} loading="lazy" decoding="async" />
        <div className="pp-close__card">
          <h2 id="pp-close-title">Choose three fixtures and one room</h2>
          <p>Bring them to a 30-minute briefing. We will agree what to light first.</p>
          <Link className="pp-btn pp-btn--red" to="/book-demo">Book a 30-min briefing</Link>
        </div>
      </section>
    </main>
  );
};

export default PricePage;
