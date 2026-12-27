import React, { useState } from 'react';
import {
  AR_VR_SERVICES,
  CONTACT_INFO,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES_LIST,
  VR_PROJECTS,
} from '../data/projects';

const BLOCK_COLORS = ['#b78655', '#98a18b', '#cbbba3', '#8796a5'];
const ABOUT_PILLARS = [
  {
    num: '01',
    title: 'Unmatched Quality',
    description: 'Our renders stand out for their detail, realism, and emotional impact.',
    color: '#b65137',
  },
  {
    num: '02',
    title: 'Tailored Solutions',
    description: 'Customized visual content aligned with your architectural vision and goals.',
    color: '#8c8773',
  },
  {
    num: '03',
    title: 'Timely Delivery',
    description: 'Every project is delivered on schedule without compromising visual precision.',
    color: '#c89242',
  },
  {
    num: '04',
    title: 'Affordable Services',
    description: 'Premium 3D visualization & interior design solutions tailored to your budget.',
    color: '#b3aba0',
  },
];

/**
 * Scrollable editorial overlay panel for Rangrag Studio:
 * Project detail, Projects gallery, VR Tours, Services & Process, AR & VR, About Us, and Contact.
 */
export default function OverlayPanel({
  activeView,
  selectedProject,
  onClose,
  onSelectProject,
  onJumpToSlide,
}) {
  const [formSent, setFormSent] = useState(false);

  if (!activeView && !selectedProject) return null;

  const renderContent = () => {
    if (selectedProject) {
      return (
        <>
          <p className="h1-mersi-signature anim-reveal">
            {selectedProject.category} — {selectedProject.location} — {selectedProject.year}
          </p>
          <h1 className="editorial-hero-title anim-reveal anim-delay-1">{selectedProject.title}</h1>
          <p className="desc-about anim-reveal anim-delay-2">{selectedProject.summary}</p>
          <p
            className="anim-reveal anim-delay-3"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.68rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              opacity: 0.7,
            }}
          >
            {selectedProject.surface} &nbsp;·&nbsp; Rangrag Studio
          </p>

          <div className="panel-grid anim-reveal anim-delay-3">
            {(selectedProject.gallery || [selectedProject.leftImage, selectedProject.rightImage]).map(
              (imgSrc, idx, arr) => (
                <figure key={`${selectedProject.id}-render-${idx}`} className="panel-gallery-item">
                  <img
                    src={imgSrc}
                    alt={`${selectedProject.title} — Render ${idx + 1} of ${arr.length}`}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <figcaption className="panel-gallery-caption">
                    <span>{selectedProject.title}</span>
                    <span>
                      RENDER {String(idx + 1).padStart(2, '0')} / {String(arr.length).padStart(2, '0')}
                    </span>
                  </figcaption>
                </figure>
              )
            )}
          </div>
        </>
      );
    }

    if (activeView === 'about') {
      return (
        <>
          <p className="h1-mersi-signature anim-reveal">
            RANGRAG STUDIO — 3D VISUALIZATION &amp; INTERIOR DESIGN EXPERTS
          </p>
          <h1 className="editorial-hero-title anim-reveal anim-delay-1">
            Transforming ideas into immersive architectural stories.
          </h1>
          <div className="anim-rule" />

          <div className="about-split">
            <div className="anim-reveal anim-delay-2">
              <p className="desc-about" style={{ marginBottom: '1.5rem' }}>
                We transform spaces with innovative interior design solutions and photorealistic
                3D renders that reflect your unique style and personality.
              </p>
              <p style={{ lineHeight: 1.7, fontSize: '0.96rem', opacity: 0.88, marginBottom: '1.25rem' }}>
                Founded by <strong>{CONTACT_INFO.founders}</strong>, Rangrag Studio is a
                passionate team of visualizers and interior designers. Our mission is to empower
                architects, interior designers, real estate developers, and homeowners by turning
                concepts into lifelike visuals.
              </p>
              <p style={{ lineHeight: 1.7, fontSize: '0.96rem', opacity: 0.88 }}>
                Every project is an opportunity to exceed expectations through dedication,
                technical craft, and warm spatial storytelling.
              </p>
            </div>

            <div className="about-image-frame anim-reveal anim-delay-3">
              <img
                src="/images/heritage-home-right.webp"
                alt="Rangrag Studio Interior Architectural Visualization"
              />
            </div>
          </div>

          <h2
            className="h1-mersi-signature anim-reveal anim-delay-3"
            style={{ marginTop: '3.25rem' }}
          >
            WHY CHOOSE RANGRAG STUDIO
          </h2>
          <div className="blocked-grid anim-reveal anim-delay-4">
            {ABOUT_PILLARS.map((item) => (
              <div
                key={item.num}
                className="blocked-card"
                style={{ backgroundColor: item.color }}
              >
                <span className="blocked-card-watermark" aria-hidden="true">
                  {item.num}
                </span>
                <strong
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    lineHeight: 1.15,
                  }}
                >
                  {item.title}
                </strong>
                <p style={{ fontSize: '0.84rem', lineHeight: 1.45, position: 'relative', zIndex: 1 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </>
      );
    }

    if (activeView === 'services') {
      return (
        <>
          <p className="h1-mersi-signature anim-reveal">OUR INTERIOR DESIGN &amp; 3D SERVICES</p>
          <h1 className="editorial-hero-title anim-reveal anim-delay-1">
            Transforming your spaces with creativity, functionality and elegance.
          </h1>
          <div className="anim-rule" />

          <div className="services-grid">
            {SERVICES_LIST.map((srv, idx) => (
              <article
                key={srv.title}
                className={`service-card anim-reveal anim-delay-${(idx % 4) + 1}`}
              >
                <div className="service-card-media">
                  <img src={srv.image} alt={srv.title} loading="lazy" />
                </div>
                <div className="service-card-body">
                  <span className="service-card-index">
                    {String(idx + 1).padStart(2, '0')} / DISCIPLINE
                  </span>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      lineHeight: 1.15,
                    }}
                  >
                    {srv.title}
                  </h2>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.55, opacity: 0.85 }}>
                    {srv.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <h2
            className="h1-mersi-signature anim-reveal anim-delay-3"
            style={{ marginTop: '3.5rem', marginBottom: '0.75rem' }}
          >
            OUR DESIGN PROCESS (01 — 04)
          </h2>
          <div className="blocked-grid anim-reveal anim-delay-4">
            {PROCESS_STEPS.map((st, idx) => (
              <div
                key={st.step}
                className="blocked-card"
                style={{ backgroundColor: BLOCK_COLORS[idx % BLOCK_COLORS.length] }}
              >
                <span className="blocked-card-watermark" aria-hidden="true">
                  {st.step}
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      marginBottom: '0.45rem',
                    }}
                  >
                    STEP {st.step}
                  </div>
                  <strong
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.05rem',
                      lineHeight: 1.15,
                      display: 'block',
                    }}
                  >
                    {st.title}
                  </strong>
                </div>
                <p style={{ fontSize: '0.84rem', lineHeight: 1.45, position: 'relative', zIndex: 1 }}>
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </>
      );
    }

    if (activeView === 'vr-projects') {
      return (
        <>
          <p className="h1-mersi-signature anim-reveal">VIRTUAL REALITY TOURS — 360° EXPERIENCES</p>
          <h1 className="editorial-hero-title anim-reveal anim-delay-1">
            Walk inside your space before construction begins.
          </h1>
          <div className="anim-rule" />

          <div className="panel-grid anim-reveal anim-delay-2">
            {VR_PROJECTS.map((vr) => (
              <a
                key={vr.id}
                href={vr.url}
                target="_blank"
                rel="noreferrer"
                className="service-card"
              >
                <div className="service-card-media">
                  <img src={vr.image} alt={vr.title} />
                </div>
                <div className="service-card-body">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                    }}
                  >
                    <span>{vr.tag}</span>
                    <span>OPEN 360° VR ↗</span>
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700 }}>
                    {vr.title}
                  </h2>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.55, opacity: 0.85 }}>
                    {vr.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </>
      );
    }

    if (activeView === 'ar-vr') {
      return (
        <>
          <p className="h1-mersi-signature anim-reveal">EXPLORE AR &amp; VR SERVICES</p>
          <h1 className="editorial-hero-title anim-reveal anim-delay-1">
            Immersive 360° Virtual Walkthroughs &amp; Augmented Reality.
          </h1>
          <div className="anim-rule" />

          <div className="services-grid">
            {AR_VR_SERVICES.map((item, idx) => (
              <div
                key={item.title}
                className={`service-card anim-reveal anim-delay-${(idx % 4) + 1}`}
              >
                {item.image && (
                  <div className="service-card-media">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                )}
                <div className="service-card-body">
                  <span className="service-card-index">
                    {String(idx + 1).padStart(2, '0')} / IMMERSIVE TECH
                  </span>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700 }}>
                    {item.title}
                  </h2>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.55, opacity: 0.85 }}>
                    {item.description}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        marginTop: '0.5rem',
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        textDecoration: 'underline',
                      }}
                    >
                      {item.linkLabel}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      );
    }

    if (activeView === 'contact') {
      return (
        <>
          <p className="h1-mersi-signature anim-reveal">CONTACT — RANGRAG STUDIO</p>
          <h1 className="editorial-hero-title anim-reveal anim-delay-1">
            Let&apos;s turn your vision into reality.
          </h1>

          <div className="contact-split anim-reveal anim-delay-2">
            <div className="contact-dark-pane">
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    opacity: 0.65,
                    marginBottom: '0.75rem',
                  }}
                >
                  RAJKOT ATELIER
                </div>
                <p style={{ fontSize: '1rem', lineHeight: 1.6, maxWidth: '24rem' }}>
                  {CONTACT_INFO.address}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                  style={{ fontSize: '1.1rem', fontWeight: 600 }}
                >
                  {CONTACT_INFO.phone} ↗
                </a>
                <a href={`mailto:${CONTACT_INFO.email}`} style={{ fontSize: '1rem', opacity: 0.9 }}>
                  {CONTACT_INFO.email} ↗
                </a>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                {CONTACT_INFO.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.64rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      padding: '0.45rem 0.75rem',
                      border: '1px solid rgba(237, 231, 222, 0.3)',
                    }}
                  >
                    {soc.label} ↗
                  </a>
                ))}
              </div>
            </div>

            <form
              className="contact-form-pane"
              onSubmit={(e) => {
                e.preventDefault();
                setFormSent(true);
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                START A PROJECT INQUIRY
              </div>

              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="Your Name *"
                className="contact-input"
              />
              <input
                id="contact-info"
                name="contact"
                type="text"
                required
                placeholder="Phone or Email *"
                className="contact-input"
              />
              <select
                id="contact-service"
                name="service"
                defaultValue="Residential Interior & 3D"
                className="contact-input"
              >
                <option value="Residential Interior & 3D">Residential Interior &amp; 3D</option>
                <option value="Commercial / Corporate">Commercial / Corporate</option>
                <option value="360° VR Walkthrough">360° VR Walkthrough</option>
                <option value="Exterior Visualization">Exterior Visualization</option>
              </select>
              <textarea
                id="contact-message"
                name="message"
                rows="3"
                placeholder="Tell us about your space, city, or timeline..."
                className="contact-input"
                style={{ resize: 'vertical' }}
              />

              <button type="submit" className="contact-submit-btn">
                {formSent ? 'INQUIRY RECEIVED ✓' : 'SEND INQUIRY ↗'}
              </button>

              {formSent && (
                <p style={{ fontSize: '0.84rem', opacity: 0.85 }}>
                  Thank you! Rangrag Studio will contact you shortly on your provided details.
                </p>
              )}
            </form>
          </div>
        </>
      );
    }

    // Default: Projects gallery
    return (
      <>
        <p className="h1-mersi-signature anim-reveal">SELECTED PROJECTS ({PROJECTS.length}) — RANGRAG STUDIO</p>
        <h1 className="editorial-hero-title anim-reveal anim-delay-1">
          Residential, corporate &amp; hospitality 3D visualization works.
        </h1>
        <div className="anim-rule" />

        <div className="project-list-grid anim-reveal anim-delay-2">
          {PROJECTS.map((proj, slideIdx) => (
            <div
              key={proj.id}
              className="project-mini-card"
              style={{ backgroundColor: proj.cardColor }}
              onClick={() => {
                onJumpToSlide(slideIdx);
                onSelectProject(proj);
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <strong
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    lineHeight: 1.1,
                  }}
                >
                  {proj.title}
                </strong>
                <span>↗</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}
              >
                <span>{proj.location}</span>
                <span>
                  {proj.category} · {proj.year}
                </span>
              </div>
            </div>
          ))}
        </div>

        <h2
          className="h1-mersi-signature anim-reveal anim-delay-3"
          style={{ marginTop: '3.5rem', marginBottom: '1rem' }}
        >
          INTERACTIVE 360° VR PROJECTS
        </h2>
        <div className="panel-grid anim-reveal anim-delay-4" style={{ marginTop: '1rem' }}>
          {VR_PROJECTS.map((vr) => (
            <a
              key={vr.id}
              href={vr.url}
              target="_blank"
              rel="noreferrer"
              style={{
                border: '1px solid rgba(26,26,26,0.2)',
                padding: '1.1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#e5ddd1',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    opacity: 0.7,
                  }}
                >
                  {vr.tag}
                </div>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                  {vr.title}
                </strong>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 700 }}>
                LAUNCH VR ↗
              </span>
            </a>
          ))}
        </div>
      </>
    );
  };

  return (
    <section className="panel-overlay" role="dialog" aria-modal="true">
      <button type="button" className="panel-close" onClick={onClose}>
        CLOSE ✕
      </button>
      <div className="panel-container">{renderContent()}</div>
    </section>
  );
}
