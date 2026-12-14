import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Wand2 } from 'lucide-react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';

const LUCIDE_MAP = { Cpu, Terminal, Wand2 };

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Technical Stack</span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            Technologies, languages, and tools I use to build full-stack web applications.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '22px',
          }}
        >
          {SKILLS_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '26px',
              }}
            >
              <h3
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  marginBottom: '20px',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                {category.title}
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--accent)',
                    background: 'var(--accent-dim)',
                    padding: '3px 10px',
                    borderRadius: '9999px',
                  }}
                >
                  {category.skills.length}
                </span>
              </h3>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {category.skills.map((skill) => {
                  const LucideIcon = skill.lucide ? LUCIDE_MAP[skill.lucide] : null;
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -3, borderColor: 'rgba(198, 255, 77, 0.45)' }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '9px 14px',
                        borderRadius: '10px',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '0.88rem',
                        color: '#e4e4e7',
                        transition: 'border-color 0.2s ease',
                      }}
                    >
                      {skill.icon ? (
                        <i className={skill.icon} style={{ fontSize: '1.05rem' }} />
                      ) : LucideIcon ? (
                        <LucideIcon size={16} color="#c6ff4d" />
                      ) : null}
                      <span>{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
