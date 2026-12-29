import { useEffect, useRef } from 'react';
import './Spaces365Outcomes.css';

/** Home "Outcomes" (Win the spec. Keep the margin.): the section directly below the hero. */
const Spaces365Outcomes = () => {
  const gridRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLLIElement>(':scope > li'));
    const timers: number[] = [];
    const undo: Array<() => void> = [];

    const playScene = (card: HTMLLIElement) => {
      card.classList.remove('o-wait', 'o-play');
      void card.offsetWidth; // restart the animation
      card.classList.add('o-play');
      card.dataset.playedAt = String(Date.now());
    };

    const watcher = new IntersectionObserver(
      entries =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          watcher.unobserve(target);
          const card = target as HTMLLIElement;
          timers.push(window.setTimeout(() => playScene(card), cards.indexOf(card) * 250));
        }),
      { threshold: 0.45 },
    );

    cards.forEach(card => {
      card.classList.add('o-wait');
      watcher.observe(card);
      const onEnter = () => {
        // replay on hover, never in the middle of a scene
        if (Date.now() - Number(card.dataset.playedAt || Infinity) > 4500) playScene(card);
      };
      card.addEventListener('mouseenter', onEnter);
      undo.push(() => card.removeEventListener('mouseenter', onEnter));
    });

    return () => {
      watcher.disconnect();
      timers.forEach(t => window.clearTimeout(t));
      undo.forEach(fn => fn());
    };
  }, []);

  return (
    <section className="outcomes" aria-labelledby="outcomes-title">
      <div className="outcomes-in">
        <h2 id="outcomes-title">Win the spec. Keep the margin.</h2>
        <ul className="outcomes-grid" ref={gridRef}>
          <li className="o-specs">
            <div className="o-pic" aria-hidden="true">
              <img src="/images/outcome-specs-off.jpg" alt="" />
              <img className="o-lit" src="/images/outcome-specs.jpg" alt="" />
              <div className="o-bar">
                <i></i>
                <span>Design</span>
                <span>Bid</span>
                <span>Build</span>
              </div>
            </div>
            <div className="o-text">
              <h3>Win more specs</h3>
              <p>Keep your fixture specified through bidding.</p>
            </div>
          </li>
          <li className="o-approvals">
            <div className="o-pic" aria-hidden="true">
              <img src="/images/outcome-approvals.jpg" alt="" />
            </div>
            <div className="o-text">
              <h3>Faster approvals</h3>
              <p>Get every approver to decide from one view.</p>
            </div>
          </li>
          <li className="o-samples">
            <div className="o-pic" aria-hidden="true">
              <img src="/images/outcome-drawing.jpg" alt="" />
              <img className="o-twin" src="/images/outcome-twin.jpg" alt="" />
              <i className="o-line"></i>
              <div className="o-tag">
                <span>Your drawing</span>
                <span>Its digital twin</span>
              </div>
            </div>
            <div className="o-text">
              <h3>Cut sample &amp; mockup costs</h3>
              <p>Ship fewer samples and build fewer mockups.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Spaces365Outcomes;
