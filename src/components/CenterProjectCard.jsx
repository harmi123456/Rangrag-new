import React from 'react';

function ProjectCardFace({ project, clipPath }) {
  return (
    <div
      className="home-slider-card"
      style={{
        backgroundColor: project.cardColor,
        clipPath: clipPath || 'inset(0% 0 0 0)',
      }}
    >
      {/* Centered embossed/debossed RR monogram for Rangrag Studio */}
      <div className="card-emboss-ms" aria-hidden="true">
        <svg
          width="110"
          height="70"
          viewBox="0 0 110 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <text
            x="55"
            y="50"
            textAnchor="middle"
            fill="#1a1a1a"
            fontFamily="Oswald, Arial, sans-serif"
            fontWeight="800"
            fontSize="44"
            letterSpacing="0.06em"
          >
            RR
          </text>
        </svg>
      </div>

      {/* Top row: Title + Refined Architectural Arrow Pill */}
      <div className="card-row">
        <h2 className="h2-project-btn">
          <span className="card-title-roll">{project.title}</span>
        </h2>
        <span className="card-arrow-btn" aria-hidden="true">
          <span className="card-arrow-label">VIEW</span>
          <svg
            className="card-arrow"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 15L15 5M15 5H7.5M15 5V12.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      {/* Bottom row: Location + Category / Year */}
      <div className="card-row card-row--bottom">
        <span className="card-location">{project.location}</span>
        <div className="card-meta-right">
          <div>{project.category}</div>
          <div>{project.year}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Floating center project card with vertical clip-path wipe transition
 * synced directly to the split-screen scroll progress.
 */
export default function CenterProjectCard({
  currentProject,
  nextProject,
  fraction,
  onSelectProject,
}) {
  const wipePercent = Math.max(0, Math.min(100, (1 - fraction) * 100));

  return (
    <div
      className="home-slider_btn_w"
      role="button"
      tabIndex={0}
      aria-label={`View project ${currentProject.title}`}
      onClick={() => onSelectProject(fraction > 0.5 ? nextProject : currentProject)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectProject(fraction > 0.5 ? nextProject : currentProject);
        }
      }}
    >
      <ProjectCardFace project={currentProject} />
      {fraction > 0.001 && (
        <ProjectCardFace
          project={nextProject}
          clipPath={`inset(${wipePercent}% 0 0 0)`}
        />
      )}
    </div>
  );
}
