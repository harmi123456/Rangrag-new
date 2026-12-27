import React from 'react';
import { NAV_LINKS } from '../data/projects';

/**
 * Fixed header bar using Rangrag Studio's official logo from rangragstudio.in/projects
 * and crisp, high-contrast Instrument Sans navigation links.
 */
export default function Navbar({ onNavigate, onResetHome, onToggleMobileMenu }) {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a
        href="#home"
        className="logo-nav"
        onClick={(e) => {
          e.preventDefault();
          onResetHome();
        }}
        aria-label="Rangrag Studio — Home"
      >
        <img
          src="/images/logo.webp"
          alt="Rangrag Studio"
          className="logo-nav-img"
          width="180"
          height="140"
          decoding="async"
          fetchPriority="high"
        />
      </a>

      <div className="nav-links">
        {NAV_LINKS.map((item) => (
          <React.Fragment key={item.id}>
            {item.afterDivider && <span className="nav-divider" aria-hidden="true" />}
            <a
              href={`#${item.id}`}
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
            >
              <span className="nav-link-inner">
                <span className="nav-link-text">{item.label}</span>
                <span className="nav-link-text" aria-hidden="true">
                  {item.label}
                </span>
              </span>
            </a>
          </React.Fragment>
        ))}
      </div>

      <button
        type="button"
        className="nav-mobile-toggle"
        onClick={onToggleMobileMenu}
        aria-label="Open menu"
      >
        MENU
      </button>
    </nav>
  );
}
