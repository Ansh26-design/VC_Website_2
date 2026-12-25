import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Space kept above a hash target so it sits clear of the header. */
const HASH_OFFSET = 96;

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    // Hash link (e.g. /solutions-use-cases#approval-path): wait for the target to render, then scroll to it.
    let id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let timer = 0;
    const jump = () => {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - HASH_OFFSET;
        window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
        return;
      }
      if (++tries < 40) timer = window.setTimeout(jump, 100);
      else window.scrollTo(0, 0);
    };
    jump();
    return () => {
      id = '';
      window.clearTimeout(timer);
    };
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
