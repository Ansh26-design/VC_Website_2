import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import { ASSETS_URL } from '../../Common/constants';
import Container from '../../Components/UI/Container';
import BriefingForm from '../../Components/BriefingForm/BriefingForm';
import './bookDemo.css';

const AGENDA = [
  { minutes: 20, text: 'A fixture like yours, lit in a real space' },
  { minutes: 15, text: 'Choose 1–3 SKUs for your free Proof Twin' },
  { minutes: 10, text: 'Agree the scope and the next date' },
];

export default function BookDemo() {
  useDocumentMetadata(ROUTES_METADATA['/book-demo']);

  return (
    <div className="book-demo">
      <Container className="book-demo__container">
        <div className="book-demo__grid">
          {/* Left: what happens in the 45 minutes, and who you meet */}
          <div className="book-demo__intro">
            <h1 className="book-demo__title">
              {/* Same words as BRIEFING_ACTION; '45-min' is kept on one line */}
              Book a <span className="book-demo__nowrap">45-min</span> briefing
            </h1>
            <p className="book-demo__sub">
              In 45 minutes you&apos;ll see a fixture like yours lit in a real space, and leave with a written pilot
              scope.
            </p>

            <ol className="book-demo__agenda" aria-label="Agenda">
              {AGENDA.map((item) => (
                <li key={item.text} className="book-demo__agenda-row">
                  <span className="book-demo__time-chip">{item.minutes} min</span>
                  <span className="book-demo__agenda-text">{item.text}</span>
                </li>
              ))}
            </ol>

            <div className="book-demo__host">
              <img
                className="book-demo__host-photo"
                src={ASSETS_URL.TEAM_FOUNDER}
                alt="Ramakrishna Tumuluri (RK), Founder and CEO of VisCommerce"
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
              />
              <p className="book-demo__host-text">
                With <strong>Ramakrishna Tumuluri (RK)</strong>, Founder &amp; CEO
              </p>
            </div>
          </div>

          {/* Right: the form and weekday slot picker */}
          <div className="book-demo__card">
            <h2 className="book-demo__card-title">Your details</h2>
            <BriefingForm source="book-demo" />
          </div>
        </div>
      </Container>
    </div>
  );
}
