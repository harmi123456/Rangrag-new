import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import SplitShowcase from './components/SplitShowcase';
import TransitionCurtains from './components/TransitionCurtains';
import OverlayPanel from './components/OverlayPanel';
import { NAV_LINKS } from './data/projects';

export default function App() {
  const [curtainActive, setCurtainActive] = useState(false);
  const [activeView, setActiveView] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [jumpToIndex, setJumpToIndex] = useState(null);

  const runWithCurtain = useCallback((action) => {
    setCurtainActive(true);
    setTimeout(() => {
      action();
      setTimeout(() => {
        setCurtainActive(false);
      }, 140);
    }, 460);
  }, []);

  const handleNavigate = (viewId) => {
    setMobileMenuOpen(false);
    runWithCurtain(() => {
      setSelectedProject(null);
      setActiveView(viewId);
    });
  };

  const handleSelectProject = (project) => {
    runWithCurtain(() => {
      setActiveView(null);
      setSelectedProject(project);
    });
  };

  const handleClosePanel = useCallback(() => {
    runWithCurtain(() => {
      setActiveView(null);
      setSelectedProject(null);
    });
  }, [runWithCurtain]);

  useEffect(() => {
    if (!activeView && !selectedProject && !mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (mobileMenuOpen) setMobileMenuOpen(false);
        else handleClosePanel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, selectedProject, mobileMenuOpen, handleClosePanel]);

  const handleResetHome = () => {
    setMobileMenuOpen(false);
    if (activeView || selectedProject) {
      handleClosePanel();
    } else {
      setJumpToIndex(0);
    }
  };

  return (
    <>
      <Navbar
        onNavigate={handleNavigate}
        onResetHome={handleResetHome}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      <SplitShowcase
        onSelectProject={handleSelectProject}
        jumpToIndex={jumpToIndex}
        isOverlayOpen={Boolean(activeView || selectedProject || mobileMenuOpen)}
      />

      <OverlayPanel
        activeView={activeView}
        selectedProject={selectedProject}
        onClose={handleClosePanel}
        onSelectProject={handleSelectProject}
        onJumpToSlide={(idx) => setJumpToIndex(idx)}
      />

      {mobileMenuOpen && (
        <div
          className="panel-overlay"
          style={{
            backgroundColor: 'var(--off-black)',
            color: 'var(--cream)',
            zIndex: 995,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '1.5rem',
          }}
        >
          <button
            type="button"
            className="panel-close"
            style={{
              backgroundColor: 'var(--off-black)',
              color: 'var(--cream)',
              borderColor: 'rgba(237, 231, 222, 0.35)',
            }}
            onClick={() => setMobileMenuOpen(false)}
          >
            CLOSE ✕
          </button>
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.6rem',
                fontWeight: 700,
                textAlign: 'left',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
              onClick={() => handleNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <TransitionCurtains active={curtainActive} />
    </>
  );
}
