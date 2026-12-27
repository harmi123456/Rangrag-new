import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/projects';
import CenterProjectCard from './CenterProjectCard';

const TOTAL = PROJECTS.length;

function mod(n, m) {
  return ((n % m) + m) % m;
}

/**
 * Infinite-looping 50/50 counter-scrolling split-screen showcase.
 * Left column scrolls UP while Right column scrolls DOWN as the user scrolls.
 */
export default function SplitShowcase({ onSelectProject, jumpToIndex, isOverlayOpen }) {
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const touchStartYRef = useRef(null);
  const isOverlayOpenRef = useRef(isOverlayOpen);
  const [renderProgress, setRenderProgress] = useState(0);

  useEffect(() => {
    isOverlayOpenRef.current = isOverlayOpen;
  }, [isOverlayOpen]);

  // Jump to a specific project index when requested from outside (e.g., Projects list)
  useEffect(() => {
    if (typeof jumpToIndex === 'number' && jumpToIndex >= 0) {
      targetRef.current = jumpToIndex;
    }
  }, [jumpToIndex]);

  useEffect(() => {
    let rafId = null;

    const handleWheel = (e) => {
      if (isOverlayOpenRef.current) return;
      e.preventDefault();
      // Normalize wheel delta for smooth trackpad & mouse wheel feel
      const delta = e.deltaY * 0.0016;
      targetRef.current += delta;
    };

    const handleTouchStart = (e) => {
      if (isOverlayOpenRef.current) return;
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (isOverlayOpenRef.current || touchStartYRef.current === null) return;
      const currentY = e.touches[0].clientY;
      const deltaY = touchStartYRef.current - currentY;
      touchStartYRef.current = currentY;
      targetRef.current += deltaY * 0.004;
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = null;
    };

    const handleKeyDown = (e) => {
      if (isOverlayOpenRef.current) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        targetRef.current = Math.round(targetRef.current) + 1;
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        targetRef.current = Math.round(targetRef.current) - 1;
      }
    };

    const animate = () => {
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) > 0.0001) {
        currentRef.current += diff * 0.085;
        setRenderProgress(currentRef.current);
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const wrapped = mod(renderProgress, TOTAL);
  const baseIndex = Math.floor(wrapped) % TOTAL;
  const nextIndex = (baseIndex + 1) % TOTAL;
  const fraction = wrapped - Math.floor(wrapped);

  // Left track: [0, 1, ..., 9, clone(0)] -> scrolls UP as wrapped increases
  const leftSlides = [...PROJECTS, PROJECTS[0]];
  const leftTranslatePercent = -(wrapped / leftSlides.length) * 100;

  // Right track: [clone(0), 9, 8, 7, 6, 5, 4, 3, 2, 1, 0] -> scrolls DOWN as wrapped increases
  const rightSlides = [PROJECTS[0], ...[...PROJECTS].reverse()];
  const rightTranslatePercent = -((TOTAL - wrapped) / rightSlides.length) * 100;

  const activeProject = PROJECTS[baseIndex];
  const nextProject = PROJECTS[nextIndex];
  const displayIndex = fraction > 0.5 ? nextIndex : baseIndex;

  return (
    <main className="main-wrapper">
      <h1 className="sr-only">
        Rangrag Studio — Interior Design &amp; Architectural 3D Visualization in Rajkot, Gujarat
      </h1>
      <div className="home-slider_w">
        {/* Left 50% column (scrolls UP) */}
        <div className="split-col split-col--left">
          <div
            className="split-track"
            style={{
              height: `${leftSlides.length * 100}%`,
              transform: `translate3d(0, ${leftTranslatePercent}%, 0)`,
            }}
          >
            {leftSlides.map((proj, idx) => (
              <div
                key={`left-${proj.id}-${idx}`}
                className="split-slide"
                style={{ height: `${100 / leftSlides.length}%` }}
              >
                <img
                  src={proj.leftImage}
                  alt={`${proj.title} — ${proj.location} (architecture)`}
                  loading={idx === 0 || idx === leftSlides.length - 1 ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right 50% column (scrolls DOWN) */}
        <div className="split-col split-col--right">
          <div
            className="split-track"
            style={{
              height: `${rightSlides.length * 100}%`,
              transform: `translate3d(0, ${rightTranslatePercent}%, 0)`,
            }}
          >
            {rightSlides.map((proj, idx) => (
              <div
                key={`right-${proj.id}-${idx}`}
                className="split-slide"
                style={{ height: `${100 / rightSlides.length}%` }}
              >
                <img
                  src={proj.rightImage}
                  alt={`${proj.title} — ${proj.location} (intérieur)`}
                  loading={idx === rightSlides.length - 1 || idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={idx === rightSlides.length - 1 ? 'high' : 'auto'}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle top scrim & film grain */}
      <div className="top-scrim" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {/* Center Floating Project Card with vertical wipe */}
      <CenterProjectCard
        currentProject={activeProject}
        nextProject={nextProject}
        fraction={fraction}
        onSelectProject={onSelectProject}
      />

      {/* Minimal index counter & scroll hint */}
      <div className="signature-bar">
        <span className="signature-index">
          {String(displayIndex + 1).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
        </span>
        <span className="signature-hint">Scroll to explore · Rangrag Studio</span>
      </div>
    </main>
  );
}
