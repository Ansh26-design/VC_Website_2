import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * True on the home page while the visitor is still on the first screen (the interactive hero).
 * The header then sits transparent over the hero with light text; everywhere else it looks as before.
 */
export const useOverHero = (): boolean => {
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    if (!onHome) return;
    const update = () => {
      const nav = document.getElementById('top-navbar');
      if (nav && nav.offsetHeight) document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
      // the hero may not be on the page yet (lazy route): until it is, count the first screen as the hero
      const hero = document.querySelector('.vc-hero');
      const limit = hero ? Math.max(0, hero.getBoundingClientRect().bottom + window.scrollY - 90) : window.innerHeight * 0.6;
      setAtTop(window.scrollY < limit);
    };
    const timer = window.setInterval(update, 400); // picks up the hero and header once they exist
    window.setTimeout(() => window.clearInterval(timer), 4000);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [onHome, pathname]);

  return onHome && atTop;
};
