import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Academic Background</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            My academic journey in Computer Applications and foundational studies.
          </p>
        </motion.div>

        <div
          style={{
            position: 'relative',
            paddingLeft: '32px',
            borderLeft: '2px solid rgba(198, 255, 77, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
          {EDUCATION_TIMELINE.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{
                position: 'relative',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '28px',
              }}
            >
              {/* Timeline Dot */}
              <span
                style={{
                  position: 'absolute',
                  left: '-41px',
                  top: '30px',
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  border: '4px solid var(--bg-secondary)',
                  boxShadow: '0 0 12px rgba(198, 255, 77, 0.5)',
                }}
              />

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <GraduationCap size={20} color="#c6ff4d" />
                  <h3 style={{ fontSize: '1.22rem', fontWeight: 600, color: '#fff' }}>
                    {item.degree}
                  </h3>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontSize: '0.8rem',
                      padding: '4px 12px',
                      borderRadius: '9999px',
                      background: 'rgba(255,255,255,0.05)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {item.period}
                  </span>
                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      padding: '4px 12px',
                      borderRadius: '9999px',
                      background: 'var(--accent-dim)',
                      color: 'var(--accent)',
                    }}
                  >
                    {item.status}
                  </span>
                </div>
              </div>

              <p
                style={{
                  fontSize: '0.98rem',
                  fontWeight: 500,
                  color: '#e4e4e7',
                  marginBottom: '10px',
                }}
              >
                {item.institution}
              </p>

              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
                {item.description}
              </p>

              {item.sgpa && (
                <div
                  style={{
                    marginTop: '18px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                  }}
                >
                  {item.sgpa.map((s) => (
                    <div
                      key={s.sem}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '10px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '0.84rem',
                      }}
                    >
                      <span style={{ color: 'var(--text-muted)', marginRight: '6px' }}>
                        {s.sem}:
                      </span>
                      <strong
                        style={{
                          color: s.score === 'Pending' ? 'var(--text-secondary)' : 'var(--accent)',
                        }}
                      >
                        {s.score}
                      </strong>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
