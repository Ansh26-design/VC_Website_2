import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Spaces365WhyFilm.css';

/** Seconds: start of points 1-4, then the end of point 4. */
const START = [2, 5, 7.5, 12.7, 17.7];

const POINTS: [string, string][] = [
  ['True to size', 'Built from your CAD files, down to every ring and cable.'],
  ['Build once, sell everywhere', 'One twin for every rep, bid and showroom.'],
  ['Finishes buyers can judge', 'They choose on screen, before you ship a sample.'],
  ['Your real light', 'Calculated from your IES files.'],
];

const PauseIcon = () => (
  <svg viewBox="0 0 20 24" aria-hidden="true">
    <path d="M2 1h6v22H2zM12 1h6v22h-6z" />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 20 24" aria-hidden="true">
    <path d="M2 0l18 12L2 24z" />
  </svg>
);

/** Home "Why Spaces365": film on the right, four points that follow its chapters. */
const Spaces365WhyFilm = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pointRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [paused, setPaused] = useState(false);

  // Point state is written straight to the DOM (as in the reference) so the 80ms
  // red-line updates do not re-render React.
  const updatePoints = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    let active = 0;
    for (let i = 0; i < 4; i++) if (t >= START[i]) active = i;
    pointRefs.current.forEach((point, i) => {
      if (!point) return;
      const done = ((t - START[i]) / (START[i + 1] - START[i])) * 100;
      point.setAttribute('aria-pressed', String(i === active));
      const line = point.querySelector('i');
      if (line) line.style.width = i === active ? `${Math.max(0, Math.min(100, done))}%` : '0';
    });
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Set muted on the element itself so autoplay is allowed.
    video.muted = true;

    const updateButton = () => setPaused(video.paused);
    video.addEventListener('play', updateButton);
    video.addEventListener('pause', updateButton);
    video.addEventListener('timeupdate', updatePoints);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.autoplay = false;
      video.pause();
    } else {
      video.play().catch(() => {
        /* Autoplay refused: the play button stays available. */
      });
    }

    const timer = window.setInterval(() => {
      if (!video.paused) updatePoints();
    }, 80); // smooth red line
    updateButton();
    updatePoints();

    return () => {
      window.clearInterval(timer);
      video.removeEventListener('play', updateButton);
      video.removeEventListener('pause', updateButton);
      video.removeEventListener('timeupdate', updatePoints);
    };
  }, [updatePoints]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const jumpTo = (i: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = START[i] + 0.35;
    video.play().catch(() => {});
    updatePoints();
  };

  return (
    <section className="why365" id="why-spaces365" aria-labelledby="why365-title">
      <div className="why365-in">
        <div className="why365-head">
          <p className="why365-label">Why Spaces365</p>
          <h2 id="why365-title">Your catalog, brought to light.</h2>
          <p className="why365-lead">
            Spaces365 is 3D software for lighting manufacturers in the US and Canada. It turns each fixture into a digital twin: the same product, with the same light.
          </p>
        </div>
        <div className="why365-film">
          {/* Poster left out: /images/film-poster.jpg is not in the project yet. */}
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="22-second film: a chandelier goes from wireframe to a lit digital twin"
          >
            <source src="/videos/Chandelier_Digital_Twin_FINAL_1080p.webm" type="video/webm" />
          </video>
          <button type="button" className="why365-pause" aria-label={paused ? 'Play film' : 'Pause film'} onClick={togglePlay}>
            {paused ? <PlayIcon /> : <PauseIcon />}
          </button>
        </div>
        <div className="why365-points">
          {POINTS.map(([title, text], i) => (
            <button
              key={title}
              type="button"
              aria-pressed={i === 0}
              ref={(el) => {
                pointRefs.current[i] = el;
              }}
              onClick={() => jumpTo(i)}
            >
              <i />
              <b>{title}</b>
              <span>{text}</span>
            </button>
          ))}
          <Link className="why365-btn" to="/book-demo">
            Book a 30-min demo
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Spaces365WhyFilm;
