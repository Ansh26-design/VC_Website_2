import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import '../GaussianSplatViewer/GaussianSplatViewer.css';
import './CommercialRetrofit.css';

const MEDIA = '/images/commercial-retrofit';

/** Commercial retrofit before/after: a tab view inside the home hero, reusing the residential splat-compare styles. */
const CommercialRetrofit = ({ active }: { active: boolean }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loadVideo, setLoadVideo] = useState(false);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // load the video only once this tab is opened; play while open, pause when hidden
  useEffect(() => {
    if (active && !reduced) setLoadVideo(true);
    const video = videoRef.current;
    if (!video || reduced) return;
    if (active) void video.play().catch(() => undefined);
    else video.pause();
  }, [active, loadVideo, reduced]);

  return (
    <div className="gaussian-splat-viewer gaussian-splat-viewer--split commercial-retrofit">
        <div className="splat-compare">
          <div className="splat-compare__pane">
            <img
              className="gaussian-splat-viewer__placeholder"
              src={`${MEDIA}/before-old-it-office.webp`}
              alt="An old office with dated ceiling tiles, flat fluorescent panels, filing cabinets and loose cables"
              width={604}
              height={426}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
            <span className="splat-transition__scene-label splat-transition__scene-label--empty">Old IT Office</span>
          </div>
          <div className="splat-compare__arrow" aria-hidden>
            <ArrowRight size={18} strokeWidth={2.6} />
          </div>
          <div className="splat-compare__pane">
            <video
              ref={videoRef}
              className="gaussian-splat-viewer__placeholder"
              aria-label="The same office after the retrofit, relit with new luminaires"
              src={loadVideo ? `${MEDIA}/after-retrofit-office.mp4` : undefined}
              poster={`${MEDIA}/after-retrofit.webp`}
              autoPlay
              muted
              loop
              playsInline
              preload="none"
            />
          </div>
        </div>
        <div className="splat-compare__join">
          <div className="splat-compare__join-line" aria-hidden />
          <div className="splat-transition__brand">
            <span className="splat-compare__brand-icon" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M9 2.2 15.2 5.6v6.8L9 15.8 2.8 12.4V5.6L9 2.2Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path d="M9 2.2v13.6M2.8 5.6 9 9.1l6.2-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path
                  d="M2.8 11.2 3.25 13.15 5.2 13.6 3.25 14.05 2.8 16 2.35 14.05.4 13.6 2.35 13.15Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span>Generate With Spaces365</span>
          </div>
        </div>
    </div>
  );
};

export default CommercialRetrofit;
