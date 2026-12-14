import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Rocket, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';

const ICONS = { Sparkles, Code2, Rocket };

export default function About() {
  return (
    <section id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">About Me</span>
          <h2 className="section-title">{ABOUT_CONTENT.heading}</h2>
        </motion.div>

        <div
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'start',
          }}
        >
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            {ABOUT_CONTENT.paragraphs.map((text, idx) => (
              <p
                key={idx}
                style={{
                  fontSize: '1.08rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.75,
                }}
              >
                {text}
              </p>
            ))}
          </motion.div>

          {/* Right 3 Pillar Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {ABOUT_CONTENT.pillars.map((pillar, idx) => {
              const Icon = ICONS[pillar.icon] || Sparkles;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ x: 6, borderColor: 'rgba(198, 255, 77, 0.35)' }}
                  style={{
                    padding: '24px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    gap: '18px',
                    alignItems: 'flex-start',
                    transition: 'border-color 0.25s ease',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      background: 'var(--accent-dim)',
                      border: '1px solid var(--accent-border)',
                      color: 'var(--accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.12rem',
                        fontWeight: 600,
                        marginBottom: '6px',
                        color: '#fff',
                      }}
                    >
                      {pillar.title}
                    </h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
}
