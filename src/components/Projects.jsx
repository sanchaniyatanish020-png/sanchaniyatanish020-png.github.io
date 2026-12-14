import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { GithubIcon } from './SocialIcons';
import TiltCard from './TiltCard';

export default function Projects() {
  const [activeSlide, setActiveSlide] = useState(0);
  const current = PROJECTS_DATA[activeSlide];

  const nextSlide = () => setActiveSlide((p) => (p + 1) % PROJECTS_DATA.length);
  const prevSlide = () => setActiveSlide((p) => (p - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length);

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '20px',
            marginBottom: '42px',
          }}
        >
          <div>
            <span className="section-label">Selected Work</span>
            <h2 className="section-title" style={{ marginBottom: '8px' }}>Featured Projects</h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>
              Interactive showcase of client websites, full-stack systems, and academic builds.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={prevSlide}
              aria-label="Previous project"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: '#fff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowLeft size={18} />
            </button>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', minWidth: '48px', textAlign: 'center' }}>
              0{activeSlide + 1} / 0{PROJECTS_DATA.length}
            </span>
            <button
              onClick={nextSlide}
              aria-label="Next project"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'var(--accent)',
                color: '#080808',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>

        <div style={{ marginBottom: '36px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 40, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard
                style={{
                  background: 'linear-gradient(145deg, #161616 0%, #0e0e0e 100%)',
                  border: '1px solid rgba(198, 255, 77, 0.25)',
                  borderRadius: '28px',
                  padding: '38px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginBottom: '18px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--accent)',
                      background: 'var(--accent-dim)',
                      border: '1px solid var(--accent-border)',
                      padding: '5px 14px',
                      borderRadius: '9999px',
                    }}
                  >
                    {current.badge}
                  </span>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    {current.category}
                  </span>
                </div>

                <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', fontWeight: 700, color: '#fff', marginBottom: '14px' }}>
                  {current.title}
                </h3>

                <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', maxWidth: '780px', marginBottom: '24px', lineHeight: 1.75 }}>
                  {current.description}
                </p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '10px',
                    marginBottom: '26px',
                  }}
                >
                  {current.features.map((feat) => (
                    <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#e4e4e7' }}>
                      <CheckCircle2 size={16} color="#c6ff4d" style={{ flexShrink: 0 }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {current.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: '0.8rem',
                          padding: '6px 14px',
                          borderRadius: '10px',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid var(--border-subtle)',
                          color: '#d4d4d8',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '12px' }}>
                    {current.liveUrl && (
                      <a href={current.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.88rem' }}>
                        <span>Live Website</span>
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                    <a href={current.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '10px 22px', fontSize: '0.88rem' }}>
                      <GithubIcon size={16} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
