import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactElement } from 'react';
import { Building2, Check, Home, MoonStar } from 'lucide-react';
import './PilotSegments.css';

type SegmentId = 'residential' | 'commercial' | 'street';

type PilotStep = {
  weeks: string;
  title: string;
  text: string;
};

type Segment = {
  id: SegmentId;
  title: string;
  who: string;
  icon: ReactElement;
  headline: string;
  measures: string[];
  steps: PilotStep[];
};

/**
 * Pilot plan per market segment. Week ranges follow the Pilot stage (3 months)
 * on the pricing page. No result numbers: targets are agreed with
 * each client before kickoff.
 */
const SEGMENTS: Segment[] = [
  {
    id: 'residential',
    title: 'Residential New Construction',
    who: 'Homebuilders, designers and home buyers',
    icon: <Home size={22} strokeWidth={1.75} />,
    headline: 'Let buyers choose the lighting before the drywall goes up.',
    measures: [
      'Fixture packages chosen in the design studio, not swapped on site',
      'Days from lighting layout to buyer sign-off',
      'Physical samples and showroom mock-ups avoided',
    ],
    steps: [
      {
        weeks: 'Weeks 1–2',
        title: 'Kickoff',
        text: 'We agree the targets with you and pick the model homes and the SKUs to show.',
      },
      {
        weeks: 'Weeks 2–4',
        title: 'Build',
        text: 'We build the lit model homes from your IES data and product files.',
      },
      {
        weeks: 'Weeks 4–12',
        title: 'Run and read out',
        text: 'Your team uses them with live buyers, and we report against the targets.',
      },
    ],
  },
  {
    id: 'commercial',
    title: 'Commercial Retrofit',
    who: 'Offices, retail, healthcare and hospitality upgrades',
    icon: <Building2 size={22} strokeWidth={1.75} />,
    headline: 'Show the upgrade before the ceiling opens.',
    measures: [
      'Specs held, not substituted, on live retrofit bids',
      'Days from proposal to sign-off, against your last 10 jobs',
      'Change orders and on-site mock-ups avoided',
    ],
    steps: [
      {
        weeks: 'Weeks 1–2',
        title: 'Kickoff',
        text: 'We agree the targets with you and pick two or three live retrofit bids.',
      },
      {
        weeks: 'Weeks 2–4',
        title: 'Build',
        text: 'We twin the existing spaces and light them with your fixtures.',
      },
      {
        weeks: 'Weeks 4–12',
        title: 'Run and read out',
        text: 'Your reps present them to owners, and we report against the targets.',
      },
    ],
  },
  {
    id: 'street',
    title: 'Street & Outdoor Lighting',
    who: 'Streets, parking, campuses and backyards',
    icon: <MoonStar size={22} strokeWidth={1.75} />,
    headline: 'Show the street at night before a pole goes in.',
    measures: [
      'Specs held on municipal and site bids',
      'Days from submittal to approval',
      'Night-time site mock-ups avoided',
    ],
    steps: [
      {
        weeks: 'Weeks 1–2',
        title: 'Kickoff',
        text: 'We agree the targets with you and pick the live street or site projects.',
      },
      {
        weeks: 'Weeks 2–4',
        title: 'Build',
        text: 'We build the night scenes from your IES data, poles and spacing.',
      },
      {
        weeks: 'Weeks 4–12',
        title: 'Run and read out',
        text: 'Your team reviews them with the city or site owner, and we report against the targets.',
      },
    ],
  },
];

/** Keep hyphenated words (sign-off, mock-ups) on one line so they never split at the hyphen. */
const keepHyphenatedWords = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, i) =>
    /\S+-\S+/.test(part) ? (
      <span key={i} className="pilot-seg__nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );

type PilotSegmentsProps = {
  className?: string;
};

const PilotSegments = ({ className }: PilotSegmentsProps) => {
  const uid = useId();
  const [active, setActive] = useState<SegmentId>('residential');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabId = (id: SegmentId) => `${uid}-tab-${id}`;
  const panelId = (id: SegmentId) => `${uid}-panel-${id}`;
  const titleId = `${uid}-title`;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = SEGMENTS.length - 1;
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next < 0) return;
    e.preventDefault();
    setActive(SEGMENTS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className={`pilot-seg${className ? ` ${className}` : ''}`} aria-labelledby={titleId}>
      <div className="pilot-seg__inner">
        <header className="pilot-seg__header">
          <p className="pilot-seg__kicker">Pilot plan</p>
          <h2 id={titleId} className="pilot-seg__title">
            What your pilot will measure
          </h2>
          <p className="pilot-seg__intro">
            Pick your segment to see what we measure and how the pilot runs, week by week.
          </p>
        </header>

        <div className="pilot-seg__tabs" role="tablist" aria-label="Lighting market segments">
          {SEGMENTS.map((seg, i) => {
            const selected = seg.id === active;
            return (
              <button
                key={seg.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={tabId(seg.id)}
                aria-selected={selected}
                aria-controls={panelId(seg.id)}
                tabIndex={selected ? 0 : -1}
                data-seg={seg.id}
                className={`pilot-seg__tab${selected ? ' is-active' : ''}`}
                onClick={() => setActive(seg.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span className="pilot-seg__tab-icon" aria-hidden="true">
                  {seg.icon}
                </span>
                <span className="pilot-seg__tab-text">
                  <span className="pilot-seg__tab-title">{seg.title}</span>
                  <span className="pilot-seg__tab-who">{seg.who}</span>
                </span>
              </button>
            );
          })}
        </div>

        {SEGMENTS.map((seg) => (
          <div
            key={seg.id}
            role="tabpanel"
            id={panelId(seg.id)}
            aria-labelledby={tabId(seg.id)}
            hidden={seg.id !== active}
            tabIndex={0}
            data-seg={seg.id}
            className="pilot-seg__panel"
          >
            <div className="pilot-seg__measure">
              <h3 className="pilot-seg__headline">{keepHyphenatedWords(seg.headline)}</h3>
              <p className="pilot-seg__label">We measure</p>
              <ul className="pilot-seg__measures">
                {seg.measures.map((m) => (
                  <li key={m} className="pilot-seg__measure-item">
                    <span className="pilot-seg__check" aria-hidden="true">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    <span>{keepHyphenatedWords(m)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pilot-seg__plan">
              <p className="pilot-seg__label">How the pilot runs</p>
              <ol className="pilot-seg__steps">
                {seg.steps.map((step) => (
                  <li key={step.weeks} className="pilot-seg__step">
                    <span className="pilot-seg__weeks">{step.weeks}</span>
                    <span className="pilot-seg__step-title">{step.title}</span>
                    <span className="pilot-seg__step-text">{keepHyphenatedWords(step.text)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}

        <p className="pilot-seg__footnote">
          Week ranges are typical for a Pilot of 25 SKUs and 3 live projects over 3 months, and start after kickoff. We agree every target
          with you before kickoff and report only what your pilot measures.
        </p>
      </div>
    </section>
  );
};

export default PilotSegments;
