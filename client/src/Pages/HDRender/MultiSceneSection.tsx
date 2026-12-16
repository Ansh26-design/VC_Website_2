import { useSelector } from 'react-redux';
import type { RootState } from '../../Redux/Store';
import { ASSETS_URL } from '../../Common/constants';
import './MultiSceneSection.css';

type SimulationCardItem = {
  id: string;
  badgeText: string;
  sku: string;
  image: string;
  title: string;
  description: string;
};

const simulationCards: SimulationCardItem[] = [
  {
    id: 'warm-glow',
    badgeText: '2700K WARM GLOW',
    sku: 'SKU: LX-4200-W',
    image: ASSETS_URL.HD_RENDER_SIM_1,
    title: '2700K warm glow scene',
    description:
      'Simulates relaxed hospitality and residential evening vibes, bringing forth rich wood and brass grain.',
  },
  {
    id: 'office-daylight',
    badgeText: '4000K OFFICE DAYLIGHT',
    sku: 'SKU: LX-4200-C',
    image: ASSETS_URL.HD_RENDER_SIM_2,
    title: '4000K office daylight scene',
    description:
      'Clean, focused white distribution suitable for professional workspaces, active productivity, and medical clinics.',
  },
  {
    id: 'cinematic-dusk',
    badgeText: '2000K CINEMATIC DUSK',
    sku: 'SKU: LX-4200-D',
    image: ASSETS_URL.HD_RENDER_SIM_3,
    title: '2000K cinematic dusk scene',
    description:
      'High-contrast accent spots and low-intensity dusk hues, sculpted specifically for art galleries and executive bars.',
  },
];

export default function MultiSceneSection() {
  const dark = useSelector((state: RootState) => state.themeSlice.dark);

  return (
    <section className={`multi-scene-section ${dark ? 'multi-scene-dark' : ''}`}>
      {/* ── Heading ── */}
      <div className="multi-scene-header">
        <div className="multi-scene-eyebrow">
          <span className="multi-scene-eyebrow-dot" />
          <span className="multi-scene-eyebrow-text">MULTI-SCENE SIMULATION</span>
        </div>
        <h2 className="multi-scene-title">Every fixture. Every room. Every mood.</h2>
        <p className="multi-scene-subtitle">
          A side-by-side technical preview showing the exact same modular lounge space simulated
          under three precise architectural lighting schemas.
        </p>
      </div>

      {/* ── Cards Grid ── */}
      <div className="multi-scene-grid">
        {simulationCards.map((card) => (
          <div
            key={card.id}
            className="multi-scene-card"
            data-segment={card.id === 'office-daylight' ? 'commercial' : 'residential'}
          >
            {/* Image Container */}
            <div className="multi-scene-image-wrapper">
              <span className="multi-scene-badge-pill">{card.badgeText}</span>
              <span className="multi-scene-sku-badge">{card.sku}</span>
              <img
                src={card.image}
                alt={card.title}
                className="multi-scene-image"
                loading="lazy"
              />
            </div>

            {/* Card Content */}
            <div className="multi-scene-card-body">
              <h3 className="multi-scene-card-title">{card.title}</h3>
              <p className="multi-scene-card-desc">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
