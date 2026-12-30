import { useEffect, useRef } from 'react';
import './spaces365Hero.css';

// The 3D code loads as its own chunk, so it does not slow down the other pages.
export default function Spaces365Hero(props) {
  const box = useRef(null);
  const latest = useRef(props);
  latest.current = props;

  useEffect(() => {
    let gone = false;
    let remove;
    import('./spaces365Hero.js').then(({ mountHero }) => {
      if (gone) return;
      const p = latest.current;
      remove = mountHero(box.current, {
        ...p,
        onBook: p.onBook && ((e) => latest.current.onBook(e)),
        onOverview: p.onOverview && ((e) => latest.current.onOverview(e)),
      });
    });
    return () => {
      gone = true;
      remove?.();
    };
  }, []);

  return <section ref={box} className="vc-hero" aria-label="Interactive lighting scenes" />;
}
