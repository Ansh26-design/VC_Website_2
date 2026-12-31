import { Link } from 'react-router-dom';
import './Spaces365Plan.css';

const CARDS = [
  { name: 'Proof', price: 'No charge', detail: '1–3 SKUs in 5–7 business days with CAD files, for qualified manufacturers', key: false },
  { name: 'Pilot', price: '$15,000', detail: '25 SKUs, 3 live projects, 3 months', key: true },
  { name: 'Roll-out', price: 'Fee credited', detail: 'If you sign within 90 days of the readout', key: false },
];

/** Home "The plan": three stages in one rounded panel. Only used on the landing page. */
export default function Spaces365Plan() {
  return (
    <section className="plan" id="plan" aria-labelledby="plan-title">
      <div className="plan__panel">
        <p className="plan__label">THE PLAN</p>
        <h2 className="plan__title" id="plan-title">Prove it on your own fixtures first.</h2>
        <ul className="plan__cards">
          {CARDS.map((c) => (
            <li key={c.name} className={`plan__card${c.key ? ' plan__card--key' : ''}`}>
              <h3>{c.name}</h3>
              <p className="plan__price">{c.price}</p>
              <p className="plan__detail">{c.detail}</p>
            </li>
          ))}
        </ul>
        <div className="plan__foot">
          <div className="plan__actions">
            <Link className="plan__btn" to="/book-demo">Book a 30-min briefing</Link>
            <Link className="plan__link" to="/pricing">See all prices</Link>
          </div>
          <ul className="plan__points">
            <li>NDA before any file</li>
            <li>You own your twins</li>
            <li>Runs in a browser</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
