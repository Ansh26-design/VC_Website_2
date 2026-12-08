import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import Container from '../../../Components/UI/Container';
import { ASSETS_URL } from '../../../Common/constants';
import type { RootState } from '../../../Redux/Store';
import { useDocumentMetadata } from '../../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../../Common/routesMetadata';
import './Team.css';

type TeamCard = {
  id: string;
  title: string;
  image: string;
  icon: string;
  description: string;
};

const teamCards: TeamCard[] = [
  {
    id: 'marketers',
    title: 'Marketers',
    image: ASSETS_URL.TEAM_CARD_MARKETERS,
    icon: ASSETS_URL.TEAM_CARD_ICON_1,
    description:
      'We bring together deep lighting industry knowledge and digital commerce expertise to uncover opportunities, solve business challenges, and guide innovation that delivers measurable results for manufacturers.',
  },
  {
    id: 'developers',
    title: 'Developers',
    image: ASSETS_URL.TEAM_CARD_DEVELOPERS,
    icon: ASSETS_URL.TEAM_CARD_ICON_2,
    description:
      'We architect the technologies that power next-generation product experiences. Combining expertise in AI, 3D, cloud, and enterprise platforms, we deliver scalable solutions, accelerate innovation, and create lasting competitive advantage for manufacturers.',
  },
  {
    id: 'designers',
    title: 'Designers',
    image: ASSETS_URL.TEAM_CARD_DESIGNERS,
    icon: ASSETS_URL.TEAM_CARD_ICON_3,
    description:
      'We craft intuitive digital experiences that help customers explore, configure, and buy with confidence. Every interaction is designed to reduce friction, increase engagement, and strengthen brand preference.',
  },
  {
    id: 'quality',
    title: 'Quality',
    image: ASSETS_URL.TEAM_CARD_QUALITY,
    icon: ASSETS_URL.TEAM_CARD_ICON_4,
    description:
      'We ensure every solution meets the highest standards of accuracy, performance, and reliability. Through continuous improvement (Kaizen) and automation, we deliver enterprise-grade experiences that reduce risk and build customer confidence.',
  },
  {
    id: 'sales',
    title: 'Sales',
    image: ASSETS_URL.TEAM_CARD_SALES,
    icon: ASSETS_URL.TEAM_CARD_ICON_5,
    description:
      'We combine industry expertise with a consultative approach to help manufacturers accelerate growth, strengthen customer experiences, and achieve measurable business outcomes.',
  },
  {
    id: 'leadership',
    title: 'Leadership',
    image: ASSETS_URL.TEAM_CARD_LEADERSHIP,
    icon: ASSETS_URL.TEAM_CARD_ICON_6,
    description:
      'Led by Silicon Valley veteran Ramakrishna Tumuluri (RK), we combine deep expertise in 3D commerce, enterprise technology, and industry innovation to help manufacturers lead in a digital-first world.',
  },
];

// type ProblemCard = {
//   num: string;
//   title: string;
//   description: string;
// };

// const problemCards: ProblemCard[] = [
//   {
//     num: '01',
//     title: 'High Return Rates',
//     description:
//       "Buyers simply can't judge actual fixture scale, color temperature warmness, or beam spread from flat, studio-light catalog photographs.",
//   },
//   {
//     num: '02',
//     title: 'Low Online Conversion',
//     description:
//       'Without architectural context or environmental scale, buyers abandon high-consideration items out of spatial uncertainty.',
//   },
//   {
//     num: '03',
//     title: 'Long Specification Cycles',
//     description:
//       'Architects and designers lose valuable time cycling through manual photorealistic renderings and tedious client approval loops.',
//   },
// ];

const Team = () => {
  useDocumentMetadata(ROUTES_METADATA['/team']);

  const dark = useSelector((state: RootState) => state.themeSlice.dark);

  return (
    <main className={`team ${dark ? 'team--dark' : 'team--light'}`}>
      {/* Team Hero Section */}
      <section className="team-hero">
        <div
          className="team-hero__bg"
          style={{ backgroundImage: `url(${ASSETS_URL.TEAM_HERO_IMAGE})` }}
        >
          <div className="team-hero__overlay" />
          <Container>
            <motion.div
              className="team-hero__content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="team-hero__eyebrow">Our Team</p>
              <h1 className="team-hero__title">
                The people building Spaces365
                {/* <br className="team-hero__break" /> to life digitally */}
              </h1>
              <p className="team-hero__description">
                A multidisciplinary <strong>team of strategists, designers, engineers, and 3D specialists</strong> helping lighting manufacturers create exceptional digital experiences.
              </p>
            </motion.div>
          </Container>
        </div>
      </section>

      <section className="team-founder">
        <Container>
          <motion.div
            className="team-founder__card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="team-founder__media">
              <img
                src={ASSETS_URL.TEAM_FOUNDER}
                alt="Ramakrishna Tumuluri, Founder and CEO of VisCommerce"
              />
            </div>
            <div className="team-founder__body">
              <p className="team-eyebrow">Founder/CEO</p>
              <h2>Ramakrishna Tumuluri (RK)</h2>
              <p className="team-founder__text">
                Ramakrishna Tumuluri (RK) founder, and CEO of VisCommerce. RK believes 3DCommerce is
                an exciting new technological wave that is highly transformative. It has the
                potential to help consumers, industry, and the environment.
              </p>
              <div className="team-badge">
                <img
                  src={ASSETS_URL.IMAGE_3D_COMMERCE}
                  alt="3DCommerce"
                />
                <span>3DCommerce Enthusiasts</span>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Simplicity / Lighting is complex section */}
      <section className="team-simplicity">
        <Container>
          <div className="team-simplicity__grid">
            <motion.div
              className="team-simplicity__copy"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="team-simplicity__heading">
                Lighting is complex.<br />We make it simple.
              </h2>
              <p className="team-simplicity__tagline">
                See It. Style It. Sell It.
              </p>
              <p className="team-simplicity__description">
                We combine <strong>industry expertise, design, and 3D technology</strong> to
                deliver immersive digital experiences — helping brands{' '}
                <strong>
                  reduce returns, boost conversions, and let customers explore,
                  customize, and buy lighting with confidence.
                </strong>
              </p>
              <ul className="team-simplicity__list">
                <li>
                  <strong>Photoreal Previews</strong> — see it before you buy it
                </li>
                <li>
                  <strong>Drag & Drop Customization</strong> — design your space in seconds
                </li>
                <li>
                  <strong>Personalized Spaces</strong> — lighting that fits every style
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="team-simplicity__media"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={ASSETS_URL.TEAM_PAGE_2}
                alt="Lighting Catalog and Drag & Drop 3D Room"
                className="team-simplicity__img"
              />
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="team-meet">
        <Container>
          <div className="team-meet__header">
            <div>
              <h1>Meet the Team</h1>
              <p className="team-meet__subtitle">The expertise behind your transformation</p>
            </div>
            <p className="team-meet__intro">
              A multidisciplinary team of technologists, designers, engineers and strategists
              committed to helping global manufacturers deliver exceptional product experiences and
              accelerate business growth.
            </p>
          </div>

          <div className="team-meet__grid">
            {teamCards.map((card, index) => (
              <motion.article
                key={card.id}
                className="team-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
              >
                <div className="team-card__media">
                  <img
                    src={card.image}
                    alt={card.title}
                  />
                </div>
                <div className="team-card__body">
                  <div className="team-card__title">
                    <span className="team-card__icon">
                      <img
                        src={card.icon}
                        alt=""
                        aria-hidden="true"
                      />
                    </span>
                    <h3>{card.title}</h3>
                  </div>
                  <p>{card.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Team;
