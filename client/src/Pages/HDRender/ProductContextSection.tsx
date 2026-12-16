import { useSelector } from 'react-redux';
import type { RootState } from '../../Redux/Store';
import { ASSETS_URL } from '../../Common/constants';
import './ProductContextSection.css';

type ContextItem = {
  id: string;
  badge: string;
  sku: string;
  image: string;
  alt: string;
};

const topRowItems: ContextItem[] = [
  {
    id: 'corporate',
    badge: 'CORPORATE',
    sku: 'SKU: LN-950',
    image: ASSETS_URL.HD_RENDER_CONTEXT_1,
    alt: 'Corporate Boardroom Lighting',
  },
  {
    id: 'residential',
    badge: 'RESIDENTIAL',
    sku: 'SKU: LN-200',
    image: ASSETS_URL.HD_RENDER_CONTEXT_2,
    alt: 'Residential Bathroom Lighting',
  },
];

const bottomRowItems: ContextItem[] = [
  {
    id: 'hospitality',
    badge: 'HOSPITALITY',
    sku: 'SKU: LN-800',
    image: ASSETS_URL.HD_RENDER_CONTEXT_3,
    alt: 'Hospitality Lobby Lighting',
  },
  {
    id: 'retail-art',
    badge: 'RETAIL & ART',
    sku: 'SKU: LN-340',
    image: ASSETS_URL.HD_RENDER_CONTEXT_4,
    alt: 'Retail and Art Gallery Lighting',
  },
];

export default function ProductContextSection() {
  const dark = useSelector((state: RootState) => state.themeSlice.dark);

  return (
    <section className={`product-context-section ${dark ? 'product-context-dark' : ''}`}>
      {/* ── Heading ── */}
      <div className="product-context-header">
        <div className="product-context-eyebrow">
          <span className="product-context-eyebrow-dot" />
          <span className="product-context-eyebrow-text">PRODUCT IN CONTEXT</span>
        </div>
        <h2 className="product-context-title">Your fixture in real spaces.</h2>
        <p className="product-context-subtitle">
          Witness how one premier linear fixture adapts to residential, hospitality,
          administrative, and clinical structures.
        </p>
      </div>

      {/* ── Asymmetric Bento Grid ── */}
      <div className="product-context-grid">
        {/* Row 1: Wide + Narrow */}
        <div className="product-context-row-1">
          {topRowItems.map((item) => (
            <div key={item.id} className="product-context-card">
              <span className="product-context-badge-pill" data-segment={item.id}>{item.badge}</span>
              <span className="product-context-sku-badge">{item.sku}</span>
              <img
                src={item.image}
                alt={item.alt}
                className="product-context-image"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Row 2: Narrow + Wide */}
        <div className="product-context-row-2">
          {bottomRowItems.map((item) => (
            <div key={item.id} className="product-context-card">
              <span className="product-context-badge-pill" data-segment={item.id}>{item.badge}</span>
              <span className="product-context-sku-badge">{item.sku}</span>
              <img
                src={item.image}
                alt={item.alt}
                className="product-context-image"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
