import { Link } from 'react-router-dom';
import './Spaces365Pilot.css';

const Tick = () => (
  <svg viewBox="0 0 20 16" aria-hidden="true">
    <path d="M2 8l5 6L18 2" />
  </svg>
);

/** Home "Pilot": the 5th section, below "Three lighting markets. One way to win them." Static. */
const Spaces365Pilot = () => (
  <section className="pilot" id="pilot" aria-labelledby="pilot-title">
    <div className="pilot-in">
      <h2 id="pilot-title">One project. 30 days. Real numbers.</h2>
      <p className="pilot-lead">We track specs held, days to sign-off and samples shipped, against targets your team agrees first.</p>

      <ol className="pilot-steps">
        <li>
          <span className="pilot-step">First, the demo</span>
          <strong className="pilot-big">30 min</strong>
          <p>See a fixture like yours lit in a real space, and ask us anything.</p>
          <p className="pilot-note">You decide: is there a fit?</p>
        </li>
        <li className="pilot-main">
          <span className="pilot-step">Then, the Founding Pilot</span>
          <strong className="pilot-big">$9,500</strong>
          <p>One live project with your own products. You keep the digital twins, and get a read-out against the agreed targets.</p>
          <div className="pilot-facts">
            <div>
              <b>25</b>
              <span>SKUs</span>
            </div>
            <div>
              <b>1</b>
              <span>project</span>
            </div>
            <div>
              <b>30</b>
              <span>days</span>
            </div>
          </div>
        </li>
        <li>
          <span className="pilot-step">If it works, roll out</span>
          <strong className="pilot-big">100% credited</strong>
          <p>The full pilot fee comes off your roll-out when you sign within 90 days of the read-out.</p>
          <p className="pilot-note">Founding customers get a price lock and a voice in the roadmap</p>
        </li>
      </ol>

      <div className="pilot-foot">
        <ul>
          <li>
            <Tick />
            NDA before any file
          </li>
          <li>
            <Tick />
            You own your twins
          </li>
          <li>
            <Tick />
            IFC export
          </li>
          <li>
            <Tick />
            Runs in a browser
          </li>
        </ul>
        <Link className="pilot-btn" to="/book-demo">
          Book a 30-min demo
        </Link>
      </div>
    </div>
  </section>
);

export default Spaces365Pilot;
