import type { ReactElement } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Calculator, Check, FileText, Image as ImageIcon, Play, Plus } from 'lucide-react';
import Container from '../../Components/UI/Container';
import { CalcTile, CutSheetTile, RenderTile } from './YourToolsTiles';
import './YourToolsSection.css';

/* Lit living room at night (twin-ring pendant, cove light, floor lamp), WebP. */
const HERO_SRC = '/images/home/your-tools/living-room-night.webp';
const HERO_W = 1600;
const HERO_H = 686;

// Names no manufacturer, brand or competitor product. The only exception is AGi32.
const TODAY: { text: string; icon: ReactElement }[] = [
  { text: 'Photometric calculations, in AGi32 and similar', icon: <Calculator size={16} strokeWidth={1.75} /> },
  { text: 'Cut sheets and IES files', icon: <FileText size={16} strokeWidth={1.75} /> },
  { text: 'Renders made one project at a time', icon: <ImageIcon size={16} strokeWidth={1.75} /> },
];

const ADDS = [
  'Your fixture and IES data, in the real room',
  'One shared 3D view for every approver',
  'Photoreal images and walkthroughs',
  'Runs in a browser, exports to AGi32',
];

/* Lights off → on, then the chips rise in one by one. */
const lights: Variants = {
  off: { opacity: 1 },
  on: { opacity: 0, transition: { duration: 1.2, ease: 'easeOut' } },
};

const chip = (i: number): Variants => ({
  off: { opacity: 0, y: 8 },
  on: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut', delay: 1.0 + i * 0.12 } },
});

/** Tiny IES polar-curve glyph used on the "fixture and IES data" chip. */
const IesCurveIcon = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M2 4 A6 6 0 0 0 14 4" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
    <line x1="8" y1="2.5" x2="8" y2="14" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
    <path d="M8 3 C 12 5, 11.5 12, 8 13 C 4.5 12, 4 5, 8 3 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.25" />
  </svg>
);

const YourToolsSection = () => {
  const reduceMotion = useReducedMotion();
  // With reduced motion the lights start on and the chips are simply shown.
  const motionProps = reduceMotion
    ? { initial: 'on' as const, animate: 'on' as const }
    : { initial: 'off' as const, whileInView: 'on' as const, viewport: { once: true, amount: 0.35 } };

  return (
    <section className="your-tools" aria-labelledby="your-tools-title">
      <Container>
        <header className="your-tools__header">
          <p className="your-tools__eyebrow">Works with what you already use</p>
          <h2 id="your-tools-title" className="your-tools__title">
            <span className="your-tools__title-line">Keep your calculation tools.</span>
            <span className="your-tools__title-line your-tools__title-line--accent">
              Add the room where buyers say yes.
            </span>
          </h2>
        </header>

        <div className="your-tools__grid">
          {/* LEFT — the "static past": stays still */}
          <div className="your-tools__today">
            <h3 className="your-tools__label">What you have today</h3>
            <div className="your-tools__stack">
              <div className="your-tools__tile your-tools__tile--1">
                <CalcTile />
              </div>
              <div className="your-tools__tile your-tools__tile--2">
                <CutSheetTile />
              </div>
              <div className="your-tools__tile your-tools__tile--3">
                <RenderTile />
              </div>
            </div>
            <ul className="your-tools__today-list">
              {TODAY.map((item) => (
                <li key={item.text}>
                  <span className="your-tools__today-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          {/* "+" — an add-on, not a replacement */}
          <div className="your-tools__plus" aria-hidden="true">
            <span className="your-tools__plus-circle">
              <Plus size={20} strokeWidth={2} />
            </span>
          </div>

          {/* RIGHT — what Spaces365 adds */}
          <div className="your-tools__adds">
            <h3 className="your-tools__label your-tools__label--adds">What Spaces365 adds</h3>

            <motion.div className="your-tools__card" {...motionProps}>
              {/* D4 — browser bar */}
              <div className="your-tools__browser" aria-hidden="true">
                <span className="your-tools__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="your-tools__url">
                  app.spaces365.com
                  <span className="your-tools__url-path">/project/lot-27-great-room</span>
                </span>
                <motion.span className="your-tools__export" variants={chip(2)}>
                  Export → AGi32
                </motion.span>
              </div>

              <div className="your-tools__scene">
                <img
                  className="your-tools__render"
                  src={HERO_SRC}
                  width={HERO_W}
                  height={HERO_H}
                  loading="lazy"
                  decoding="async"
                  alt="Photoreal render of a living room at night, lit by a twin-ring LED pendant, cove lighting and an arc floor lamp, with a city view"
                />
                {/* Lights-off twin: same frame, darker exposure, fades away */}
                <motion.div className="your-tools__lights-off" variants={lights} aria-hidden="true" />

                <div className="your-tools__chips" aria-hidden="true">
                  {/* D1 — pinned to the arc floor lamp */}
                  <motion.div className="your-tools__pin" variants={chip(0)}>
                    <span className="your-tools__chip your-tools__chip--pin">
                      <IesCurveIcon />
                      <span className="your-tools__chip-long">Your fixture and IES data, in the real room</span>
                      <span className="your-tools__chip-short">IES data, real room</span>
                    </span>
                    <span className="your-tools__leader" />
                    <span className="your-tools__pin-dot" />
                  </motion.div>

                  {/* D3 — walkthrough */}
                  <motion.div className="your-tools__chip your-tools__chip--walk" variants={chip(1)}>
                    <span className="your-tools__play">
                      <Play size={12} strokeWidth={0} fill="currentColor" />
                    </span>
                    <span className="your-tools__walk-text">
                      <span className="your-tools__chip-long">Photoreal images and walkthroughs</span>
                      <span className="your-tools__walk-meta">Walkthrough · 0:42</span>
                    </span>
                    <span className="your-tools__frames">
                      <i style={{ backgroundPosition: '18% 45%' }} />
                      <i style={{ backgroundPosition: '50% 25%' }} />
                      <i style={{ backgroundPosition: '84% 60%' }} />
                    </span>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Same four points as real text, for reading, SEO and screen readers */}
            <ul className="your-tools__adds-list">
              {ADDS.map((text) => (
                <li key={text}>
                  <span className="your-tools__check" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default YourToolsSection;
