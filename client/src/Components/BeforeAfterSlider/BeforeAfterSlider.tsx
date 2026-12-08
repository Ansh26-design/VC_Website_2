import React, { useState, useEffect, useRef } from 'react';
import { ASSETS_URL } from '../../Common/constants';
import './BeforeAfterSlider.css';
import { logAnalyticsEvent } from '../../GoogeAnalytics';

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInteracting = useRef(false);
  const lastInteractionTime = useRef(0);
  const animFrameId = useRef<number | null>(null);
  const phaseRef = useRef(Math.PI);

  useEffect(() => {
    let lastTime = performance.now();
    const animate = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;

      const now = Date.now();
      if (!isInteracting.current && now - lastInteractionTime.current > 3000) {
        // Oscillate divider line back and forth between 25% and 75%
        // We use speed factor: 0.0008 (approx 7.8 seconds for full oscillation)
        phaseRef.current += delta * 0.0007;
        const newPos = 50 + 50 * Math.sin(phaseRef.current);
        setSliderPos(newPos);
      }

      animFrameId.current = requestAnimationFrame(animate);
    };

    animFrameId.current = requestAnimationFrame(animate);
    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, []);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
    lastInteractionTime.current = Date.now();
  };

  const startDrag = (clientX: number) => {
    isInteracting.current = true;
    logAnalyticsEvent('button_click', {
      button_name: 'slider_drag_start',
      button_type: 'engagement_control',
      page_path: window.location.pathname,
    });
    handleMove(clientX);

    const onMouseMove = (moveEvent: MouseEvent) => {
      handleMove(moveEvent.clientX);
    };

    const onMouseUp = () => {
      isInteracting.current = false;
      lastInteractionTime.current = Date.now();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const startTouchDrag = (clientX: number) => {
    isInteracting.current = true;
    logAnalyticsEvent('button_click', {
      button_name: 'slider_drag_start',
      button_type: 'engagement_control',
      page_path: window.location.pathname,
    });
    handleMove(clientX);

    const onTouchMove = (moveEvent: TouchEvent) => {
      if (moveEvent.touches.length > 0) {
        handleMove(moveEvent.touches[0].clientX);
      }
    };

    const onTouchEnd = () => {
      isInteracting.current = false;
      lastInteractionTime.current = Date.now();
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };

    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);
  };

  return (
    <div
      ref={containerRef}
      className="hero-slider"
      onMouseDown={(e) => startDrag(e.clientX)}
      onTouchStart={(e) => {
        if (e.touches.length > 0) {
          startTouchDrag(e.touches[0].clientX);
        }
      }}
    >
      {/* Before Image Wrapper (underneath) */}
      <div className="hero-slider__wrapper hero-slider__wrapper--before">
        <img
          src={ASSETS_URL.HOME_HERO_DARK}
          alt="Before lighting platform installation"
          className="hero-slider__image hero-slider__image--before"
          draggable={false}
          fetchPriority="high"
        />
        <div className="hero-slider__badge hero-slider__badge--before">
          BEFORE
        </div>
      </div>

      {/* After Image Wrapper (clipped on top) */}
      <div
        className="hero-slider__wrapper hero-slider__wrapper--after"
        style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
      >
        <img
          src={ASSETS_URL.HOME_HERO_LIGHT}
          alt="After lighting platform installation"
          className="hero-slider__image hero-slider__image--after"
          draggable={false}
        />
        <div className="hero-slider__badge hero-slider__badge--after">
          AFTER
        </div>
      </div>

      {/* Slider Line */}
      <div
        className="hero-slider__line"
        style={{ left: `${sliderPos}%` }}
      />

      {/* Slider Handle */}
      <div
        className="hero-slider__handle"
        style={{ left: `${sliderPos}%` }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 7l-5 5 5 5" />
          <path d="M16 7l5 5-5 5" />
        </svg>
      </div>

      {/* Glassmorphic Control Bar */}
      <div
        className="hero-slider__controls"
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
      >
        <div className="hero-slider__control-item" title="Luminaires">
          <svg className="hero-slider__control-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="2" x2="12" y2="10" />
            <path d="M8 10h8l2 5H6l2-5z" />
            <circle cx="12" cy="17" r="1.5" />
            <path d="M10 21h4" />
          </svg>
          <span className="hero-slider__control-label">Luminaires</span>
        </div>

        <div className="hero-slider__control-divider" />

        <div className="hero-slider__control-item" title="Adjust CCT">
          <svg className="hero-slider__control-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .5 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
            <path d="M9 18h6" />
            <path d="M10 22h4" />
            <path d="M4 8h2" />
            <path d="M18 8h2" />
            <path d="M6.3 3.7l1.4 1.4" />
            <path d="M16.3 3.7l-1.4 1.4" />
          </svg>
          <span className="hero-slider__control-label">Adjust CCT</span>
        </div>

        <div className="hero-slider__control-divider" />

        <div className="hero-slider__control-item" title="Brightness">
          <svg className="hero-slider__control-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          <span className="hero-slider__control-label">Brightness</span>
        </div>

        <div className="hero-slider__control-divider" />

        <div className="hero-slider__control-item" title="IES Reports">
          <svg className="hero-slider__control-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="9" y1="17" x2="9" y2="10" />
            <line x1="15" y1="17" x2="15" y2="6" />
            <line x1="9" y1="10" x2="15" y2="6" />
            <circle cx="9" cy="10" r="1.5" fill="currentColor" />
            <circle cx="15" cy="6" r="1.5" fill="currentColor" />
          </svg>
          <span className="hero-slider__control-label">IES Reports</span>
        </div>

        <div className="hero-slider__control-divider" />

        <div className="hero-slider__control-item" title="Collaborate">
          <svg className="hero-slider__control-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <span className="hero-slider__control-label">Collaborate</span>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
