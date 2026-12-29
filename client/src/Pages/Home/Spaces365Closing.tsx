import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { startLightingTour } from '../../utils/lighting-tour';
import './Spaces365Closing.css';

/**
 * Home closing section (below the FAQ): demo agenda on the left, the lighting tour on the right.
 * lighting-tour.js sets the caption, tab states, button icon and image positions itself,
 * so this component keeps no React state for them.
 */
const Spaces365Closing = () => {
  const tourRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = tourRef.current;
    if (!root) return undefined;
    const stop = startLightingTour(root);

    // Task-light glow: a layer in the task close-up's own 1280x720 space. It copies the
    // transform and opacity the tour script sets on that picture, so it stays locked to the
    // picture light while zooming, and it switches on once the tour has settled on "Accent lighting".
    const taskImg = root.querySelectorAll<HTMLImageElement>('.closing-close')[3];
    const glow = root.querySelector<HTMLDivElement>('.closing-task-glow');
    const caption = root.querySelector<HTMLDivElement>('.closing-caption');
    const taskTab = root.querySelectorAll<HTMLButtonElement>('.closing-tabs button')[3];
    if (!taskImg || !glow || !caption || !taskTab) return stop;

    const sync = () => {
      glow.style.transform = taskImg.style.transform;
      glow.style.opacity = taskImg.style.opacity || '0';
      const lit =
        taskTab.getAttribute('aria-pressed') === 'true' &&
        caption.classList.contains('is-on') &&
        caption.children[0]?.textContent === 'Accent lighting';
      glow.classList.toggle('is-lit', lit);
    };
    const watch = new MutationObserver(sync);
    watch.observe(taskImg, { attributes: true, attributeFilter: ['style'] });
    watch.observe(caption, { attributes: true, attributeFilter: ['class'], childList: true, subtree: true, characterData: true });
    watch.observe(taskTab, { attributes: true, attributeFilter: ['aria-pressed'] });
    sync();

    return () => {
      watch.disconnect();
      stop();
    };
  }, []);

  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-in">
        <div>
          <h2 id="closing-title">See a fixture like yours, lit in a real space.</h2>
          <ul>
            <li>
              <b>15 min</b>
              <span>A live look at a lit space</span>
            </li>
            <li>
              <b>10 min</b>
              <span>Your products, your projects, your questions</span>
            </li>
            <li>
              <b>5 min</b>
              <span>Is a pilot worth it? You decide</span>
            </li>
          </ul>
          <Link className="closing-btn" to="/book-demo">
            Book a 30-min demo
          </Link>
        </div>
        <div className="closing-tour" ref={tourRef}>
          <div className="closing-frame">
            <img className="closing-room" src="/images/tour-room.jpg" alt="Living room with cove, beam, cabinet and task lighting" />
            <img className="closing-close" src="/images/tour-cove.jpg" alt="" />
            <img className="closing-close" src="/images/tour-beam.jpg" alt="" />
            <img className="closing-close" src="/images/tour-cabinet.jpg" alt="" />
            <img className="closing-close" src="/images/tour-task.jpg" alt="" />
            {/* Glow for the picture light in the task close-up (positions are in that picture's 1280x720 space) */}
            <div className="closing-task-glow" aria-hidden="true">
              <span className="closing-task-glow__wash">
                <i />
              </span>
              <span className="closing-task-glow__spot" />
              <span className="closing-task-glow__bar" />
            </div>
            <div className="closing-caption">
              <b />
              <span />
            </div>
            <button type="button" className="closing-toggle" aria-label="Pause the lighting tour" />
          </div>
          <div className="closing-tabs">
            <button type="button" aria-pressed="false">
              <i />
              Cove lighting
            </button>
            <button type="button" aria-pressed="false">
              <i />
              Wall sconce lighting
            </button>
            <button type="button" aria-pressed="false">
              <i />
              Cabinet lighting
            </button>
            <button type="button" aria-pressed="false">
              <i />
              Accent lighting
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Spaces365Closing;
