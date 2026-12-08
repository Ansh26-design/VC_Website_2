import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import Container from '../../Components/UI/Container';
import { ASSETS_URL } from '../../Common/constants';
import type { RootState } from '../../Redux/Store';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import './Features.css';

type FeatureCard = {
  id: string;
  number: string;
  title: string;
  image: string;
  points: string[];
};

const featureCards: FeatureCard[] = [
  {
    id: 'develop-space',
    number: '01',
    title: 'Space',
    image: ASSETS_URL.FEATURES_IMG_1,
    points: [
      'CAD grade',
      'Street & Outdoor, Residential, Commercial etc.',
      'From CAD (BIM, IFC etc.)',
      'No CAD required: Reconstructed from pictures (AI)',
    ],
  },
  {
    id: 'experience-luminaires',
    number: '02',
    title: 'Catalog3D',
    image: ASSETS_URL.FEATURES_IMG_2,
    points: [
      '3D Digital Twin',
      'Shape, Size, Material Fidelity',
      'Watts, Lumens, Candelas',
      'IES Profiles',
      'CCT Support',
    ],
  },
  {
    id: 'lighting-design',
    number: '03',
    title: 'Design',
    image: ASSETS_URL.FEATURES_IMG_3,
    points: [
      'Catalog of Luminaires',
      'Scalable',
      'Drag & Drop into Space',
      'Move, Rotate, Scale',
      'Color Controls',
      'Reflection, Shadows',
      'Ambient Occlusion',
      'Cove, Accent & Task Lighting',
    ],
  },
  {
    id: 'collaborate3d',
    number: '04',
    title: 'Collaboration3D',
    image: ASSETS_URL.FEATURES_IMG_4,
    points: [
      'Multi-stakeholder Collaboration',
      'Trade-offs & Consensus',
      'Real-time & Asynchronous Workflows',
    ],
  },
  {
    id: 'photometry',
    number: '05',
    title: 'Photometry',
    image: ASSETS_URL.FEATURES_IMG_5,
    points: [
      'Photometric Calculations',
      'AGi32',
      'Radiance',
      'Standards Compliance',
      'Regulatory Compliance',
    ],
  },
  {
    id: 'approvals',
    number: '06',
    title: 'Approvals',
    image: ASSETS_URL.FEATURES_IMG_6,
    points: [
      'Photorealistic Images',
      'Photorealistic Video',
      'Interactive Photorealistic Walkthrough',
      'Faster Client Approvals',
      'Sign-offs',
    ],
  },
];

const Features = () => {
  useDocumentMetadata(ROUTES_METADATA['/features']);

  const dark = useSelector((state: RootState) => state.themeSlice.dark);

  return (
    <main className={`features ${dark ? 'features--dark' : 'features--light'}`}>
      <Container>
        <header className="features-header">
          <h1 className="features-header__title">Spaces365 Features</h1>
          <p className="features-header__subtitle">
            Empowering Lighting Companies to Win Business
          </p>
        </header>

        <div className="features-grid">
          {featureCards.map((card, index) => (
            <motion.article
              key={card.id}
              className="features-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
            >
              <div className="features-card__heading">
                <span className="features-card__number" aria-hidden="true">
                  {card.number}
                </span>
                <h2 className="features-card__title">{card.title}</h2>
              </div>

              <div className="features-card__media">
                <img
                  src={card.image}
                  alt={card.title}
                  className="features-card__image"
                  loading={index < 3 ? 'eager' : 'lazy'}
                />
              </div>

              <ul className="features-card__list">
                {card.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </Container>
    </main>
  );
};

export default Features;
