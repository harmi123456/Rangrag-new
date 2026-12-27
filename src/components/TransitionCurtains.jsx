import React from 'react';

/**
 * Split page-transition curtains (.transition-curtains).
 * Two 50% width #1a1a1a curtains animating in opposite vertical directions.
 */
export default function TransitionCurtains({ active }) {
  return (
    <div
      className={`transition-curtains ${active ? 'is-active' : ''}`}
      aria-hidden="true"
    >
      <div className="curtain curtain--left" />
      <div className="curtain curtain--right" />
    </div>
  );
}
