import React, { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../../utils/useMediaQuery';
import { ArrowRight, Box, Hand, Keyboard, Loader2, Mouse, Play } from 'lucide-react';
import { ASSETS_URL } from '../../Common/constants';
import './GaussianSplatViewer.css';

const DESKTOP_SPLAT_URL =
  `/splat-viewer/?content=${encodeURIComponent(ASSETS_URL.HERO_SPLAT_SOG)}&settings=${encodeURIComponent(ASSETS_URL.HERO_SPLAT_SETTINGS)}&collision=${encodeURIComponent(ASSETS_URL.HERO_SPLAT_COLLISION)}&fullload&budget=8`;

const MOBILE_SPLAT_URL =
  `/splat-viewer/?content=${encodeURIComponent(ASSETS_URL.HERO_SPLAT_MOBILE_CONTENT)}&settings=${encodeURIComponent(ASSETS_URL.HERO_SPLAT_SETTINGS)}&collision=${encodeURIComponent(ASSETS_URL.HERO_SPLAT_MOBILE_COLLISION)}`;

/**
 * Landing-page hero: two finished, lit renders play as a slow zoom + crossfade
 * while the splat streams in (instead of a loading screen). Once the splat is
 * ready it fades in on top and the slides fade away.
 */
const HERO_SLIDES = ['/images/home/hero-designed-room.webp', '/images/home/hero-designed-room-2.webp'];

const HeroSlides = ({ hidden }: { hidden: boolean }) => (
  <div className={`splat-hero-slides${hidden ? ' is-hidden' : ''}`} aria-hidden>
    {HERO_SLIDES.map((src, i) => (
      <img
        key={src}
        className={`splat-hero-slides__img splat-hero-slides__img--${i === 0 ? 'base' : 'top'}`}
        src={src}
        alt=""
        draggable={false}
        fetchPriority={i === 0 ? 'high' : 'low'}
        decoding="async"
      />
    ))}
  </div>
);

const OVERLAY_MS = 3600;
const PHASE_MS = 900;
const REVEAL_MS = 2800;
const BRAND_MS = 3600;
/** Short defer so first paint isn’t blocked; keep small so the splat still loads. */
const LOAD_DELAY_MS = 400;
/** Pause the renderer shortly after it leaves view — do not remount the iframe. */
const PAUSE_AFTER_MS = 200;
/** Wait for scroll to settle before restarting a splat frame. */
const RESUME_AFTER_MS = 120;
const DESKTOP_PHASES = ['look', 'move', 'wasd', 'explore'] as const;
const MOBILE_PHASES = ['look', 'move', 'explore'] as const;
type OverlayPhase = (typeof DESKTOP_PHASES)[number];

const CAPTIONS: Record<OverlayPhase, string> = {
  look: 'Drag to look around',
  move: 'Click to move',
  wasd: 'WASD to walk / fly',
  explore: 'Explore the space',
};

const MOBILE_CAPTIONS: Record<'look' | 'move' | 'explore', string> = {
  look: 'Drag to look around',
  move: 'Tap to move',
  explore: 'Explore the space',
};

type GaussianSplatViewerProps = {
  variant?: 'default' | 'hero';
};

export const GaussianSplatViewer: React.FC<GaussianSplatViewerProps> = ({
  variant = 'default',
}) => {
  const isCompactQuery = useMediaQuery('(max-width: 900px)');
  const isCompact = typeof window !== 'undefined' ? (window.innerWidth <= 900 || isCompactQuery) : isCompactQuery;
  const isHero = variant === 'hero';
  const isSplit = isHero && !isCompact;
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [inView, setInView] = useState(false);
  const [pageHidden, setPageHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden
  );
  const [iframeAllowed, setIframeAllowed] = useState(false);
  const [splatReady, setSplatReady] = useState(false);
  const [revealActive, setRevealActive] = useState(false);
  const [revealSettled, setRevealSettled] = useState(false);
  const [brandVisible, setBrandVisible] = useState(false);
  const [brandFading, setBrandFading] = useState(false);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [overlayFading, setOverlayFading] = useState(false);
  const [phase, setPhase] = useState<OverlayPhase>('look');

  const phases = isCompact ? MOBILE_PHASES : DESKTOP_PHASES;
  const splatUrl = isCompact ? MOBILE_SPLAT_URL : DESKTOP_SPLAT_URL;
  const placeholderUrl = isCompact
    ? ASSETS_URL.HERO_SPLAT_PLACEHOLDER_MOBILE
    : ASSETS_URL.HERO_SPLAT_PLACEHOLDER_DESKTOP;

  const showIframe = iframeAllowed;

  const resetRevealState = () => {
    setSplatReady(false);
    setRevealActive(false);
    setRevealSettled(false);
    setBrandVisible(false);
    setBrandFading(false);
    setOverlayVisible(false);
    setOverlayFading(false);
    setPhase('look');
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    resetRevealState();
    setIframeAllowed(false);
  }, [isCompact, splatUrl]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let pauseTimer = 0;
    let resumeTimer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.clearTimeout(pauseTimer);
          window.clearTimeout(resumeTimer);
          resumeTimer = window.setTimeout(() => setInView(true), RESUME_AFTER_MS);
        } else {
          window.clearTimeout(resumeTimer);
          pauseTimer = window.setTimeout(() => setInView(false), PAUSE_AFTER_MS);
        }
      },
      { rootMargin: '0px', threshold: 0 }
    );

    io.observe(el);

    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.clearTimeout(pauseTimer);
      window.clearTimeout(resumeTimer);
    };
  }, []);

  useEffect(() => {
    if (iframeAllowed || !inView) return;

    const timeoutId = window.setTimeout(() => setIframeAllowed(true), LOAD_DELAY_MS);
    return () => window.clearTimeout(timeoutId);
  }, [inView, iframeAllowed, splatUrl]);

  useEffect(() => {
    const frame = iframeRef.current;
    if (!frame || !iframeAllowed) return;

    const send = () => {
      frame.contentWindow?.postMessage(
        { type: inView && !pageHidden ? 'splat-resume' : 'splat-pause' },
        window.location.origin
      );
    };

    send();
    frame.addEventListener('load', send);
    return () => frame.removeEventListener('load', send);
  }, [inView, pageHidden, iframeAllowed, splatReady]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'splat-ready') {
        setSplatReady(true);
        setBrandVisible(true);
        setBrandFading(false);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setRevealActive(true);
          });
        });
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    if (!revealActive) return;
    const timer = window.setTimeout(() => setRevealSettled(true), REVEAL_MS);
    return () => window.clearTimeout(timer);
  }, [revealActive]);

  useEffect(() => {
    if (!splatReady || !showIframe || isSplit) return;

    const brandFadeTimer = window.setTimeout(() => setBrandFading(true), BRAND_MS);
    const brandHideTimer = window.setTimeout(() => setBrandVisible(false), BRAND_MS + 450);

    let frame = 0;
    let fadeTimer = 0;
    let hideTimer = 0;

    const startTimer = window.setTimeout(() => {
      setOverlayVisible(true);
      setOverlayFading(false);
      setPhase('look');

      const started = performance.now();

      const tick = (now: number) => {
        const elapsed = now - started;
        setPhase(phases[Math.min(phases.length - 1, Math.floor(elapsed / PHASE_MS))]);
        if (elapsed < OVERLAY_MS) {
          frame = requestAnimationFrame(tick);
        }
      };

      frame = requestAnimationFrame(tick);
      fadeTimer = window.setTimeout(() => setOverlayFading(true), OVERLAY_MS);
      hideTimer = window.setTimeout(() => setOverlayVisible(false), OVERLAY_MS + 450);
    }, REVEAL_MS);

    return () => {
      window.clearTimeout(brandFadeTimer);
      window.clearTimeout(brandHideTimer);
      window.clearTimeout(startTimer);
      cancelAnimationFrame(frame);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [splatReady, showIframe, isCompact, phases, isSplit]);

  if (isSplit) {
    return (
      <div className="gaussian-splat-viewer gaussian-splat-viewer--split" ref={containerRef}>
        <div className="splat-compare">
          <div className="splat-compare__pane splat-compare__pane--empty">
            <img
              className="gaussian-splat-viewer__placeholder"
              src={placeholderUrl}
              alt=""
              aria-hidden
              draggable={false}
              fetchPriority="high"
              decoding="async"
            />
            <span className="splat-transition__scene-label splat-transition__scene-label--empty">
              Empty Room
            </span>
          </div>
          <div className="splat-compare__arrow" aria-hidden>
            <ArrowRight size={18} strokeWidth={2.6} />
          </div>
          <div className="splat-compare__pane splat-compare__pane--splat">
            <HeroSlides hidden={revealActive} />
            {showIframe && (
              <iframe
                key={splatUrl}
                ref={iframeRef}
                className={`gaussian-splat-viewer__iframe${revealActive ? ' is-ready' : ''}`}
                src={splatUrl}
                title="Gaussian Splat Viscommerce"
                allow="fullscreen; xr-spatial-tracking"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
            {splatReady && (
              <span className="splat-transition__scene-label splat-transition__scene-label--splat">
                <Play className="splat-compare__play" size={12} fill="currentColor" aria-hidden />
                Interactive Photorealistic Walkthrough
              </span>
            )}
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
  }

  return (
    <div className="gaussian-splat-viewer" ref={containerRef}>
      <div className="gaussian-splat-viewer__empty">
        {isHero ? (
          <HeroSlides hidden={revealSettled} />
        ) : (
          <img
            className="gaussian-splat-viewer__placeholder"
            src={placeholderUrl}
            alt=""
            aria-hidden
            draggable={false}
            fetchPriority="high"
            decoding="async"
          />
        )}
        {!isHero && (
          <span className="splat-transition__scene-label splat-transition__scene-label--empty">Empty Room</span>
        )}
        {!isHero && (!showIframe || !splatReady) && (
          <div className="splat-loader" aria-live="polite" aria-busy="true">
            <Loader2 className="splat-loader__spinner" size={28} strokeWidth={2} aria-hidden />
            <p className="splat-loader__text">Designing your space with Spaces365</p>
          </div>
        )}
      </div>
      {showIframe && (
        <div
          className={`gaussian-splat-viewer__splat-wrap${
            revealActive ? ' gaussian-splat-viewer__splat-wrap--revealed' : ''
          }${revealSettled ? ' gaussian-splat-viewer__splat-wrap--settled' : ''}`}
        >
          <iframe
            key={splatUrl}
            ref={iframeRef}
            className="gaussian-splat-viewer__iframe"
            src={splatUrl}
            title="Gaussian Splat Viscommerce"
            allow="fullscreen; xr-spatial-tracking"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          {splatReady && brandVisible && (
            <span
              className={`splat-transition__scene-label splat-transition__scene-label--splat${brandFading ? ' splat-transition__scene-label--fading' : ''}`}
            >
              Interactive Photorealistic Walkthrough
            </span>
          )}
        </div>
      )}
      {brandVisible && !isCompact && showIframe && (
        <div
          className={`splat-transition__brand-wrap${brandFading ? ' splat-transition__brand-wrap--fading' : ''}`}
          aria-hidden
        >
          <div className="splat-transition__brand">
            <Box size={16} strokeWidth={2} aria-hidden />
            <span>Generated with Spaces365</span>
          </div>
        </div>
      )}
      {overlayVisible && showIframe && (
        <div
          className={`splat-overlay${overlayFading ? ' splat-overlay--fading' : ''}`}
          aria-live="polite"
          aria-busy={!splatReady}
        >
          <div className="splat-overlay__guide">
            <div key={phase} className="splat-overlay__stage" aria-hidden>
              {phase === 'look' && <Mouse size={40} strokeWidth={1.5} />}
              {phase === 'move' && <Hand size={40} strokeWidth={1.5} />}
              {phase === 'wasd' && <Keyboard size={40} strokeWidth={1.5} />}
              {phase === 'explore' && <Box size={40} strokeWidth={1.5} />}
            </div>
            <div key={`caption-${phase}`} className="splat-overlay__caption">
              {isCompact
                ? MOBILE_CAPTIONS[(phase === 'wasd' ? 'explore' : phase) as keyof typeof MOBILE_CAPTIONS]
                : CAPTIONS[phase]}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GaussianSplatViewer;
