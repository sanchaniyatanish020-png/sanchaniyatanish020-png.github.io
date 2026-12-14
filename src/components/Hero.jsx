import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Code2, Cpu, Download, Layers, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './MagneticButton';
import Hero3D from './Hero3D';
import TiltCard from './TiltCard';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Hero({ lenis }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for designations
  useEffect(() => {
    const currentRole = PERSONAL_INFO.designations[roleIndex];
    const speed = isDeleting ? 40 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText.length < currentRole.length) {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else if (isDeleting && typedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.designations.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const scrollToProjects = (e) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo('#projects', { offset: -60 });
    } else {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const headingWords = ["Hi,", "I'm"];

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '115px',
        paddingBottom: '80px',
        overflow: 'hidden',
        zIndex: 2,
      }}
    >
      {/* Ambient Background Gradient */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.32, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-8%',
          width: '650px',
          height: '650px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(198,255,77,0.2) 0%, transparent 70%)',
          filter: 'blur(90px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <div
          className="hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '60px',
            alignItems: 'center',
          }}
        >
          {/* Left Content */}
          <div>
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px 16px',
                borderRadius: '9999px',
                background: 'rgba(198, 255, 77, 0.08)',
                border: '1px solid rgba(198, 255, 77, 0.28)',
                color: 'var(--accent)',
                fontSize: '0.82rem',
                fontWeight: 600,
                marginBottom: '26px',
              }}
            >
              <motion.span
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  boxShadow: '0 0 12px var(--accent)',
                }}
              />
              {PERSONAL_INFO.availability}
            </motion.div>

            {/* Kinetic Staggered Heading */}
            <h1
              style={{
                fontSize: 'clamp(2.75rem, 6.2vw, 4.9rem)',
                fontWeight: 800,
                letterSpacing: '-0.035em',
                lineHeight: 1.04,
                marginBottom: '20px',
              }}
            >
              <span style={{ display: 'inline-flex', gap: '14px', flexWrap: 'wrap' }}>
                {headingWords.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <br />
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="hero-gradient-name"
              >
                {PERSONAL_INFO.name}.
              </motion.span>
            </h1>

            {/* Typewriter Designation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              style={{
                minHeight: '42px',
                display: 'flex',
                alignItems: 'center',
                marginBottom: '22px',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.2rem, 2.3vw, 1.6rem)',
                  fontWeight: 600,
                  color: '#e4e4e7',
                }}
              >
                {typedText}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.85, repeat: Infinity }}
                  style={{
                    display: 'inline-block',
                    width: '3px',
                    height: '1.15em',
                    background: 'var(--accent)',
                    marginLeft: '5px',
                    verticalAlign: 'middle',
                  }}
                />
              </span>
            </motion.div>

            {/* Intro & Tagline */}
            <motion.p
              className="hero-intro-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              style={{
                fontSize: '1.05rem',
                color: 'var(--text-secondary)',
                maxWidth: '570px',
                marginBottom: '12px',
              }}
            >
              {PERSONAL_INFO.intro}
            </motion.p>

            <motion.p
              className="hero-intro-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48 }}
              style={{
                fontSize: '0.95rem',
                fontStyle: 'italic',
                color: 'var(--text-muted)',
                marginBottom: '34px',
              }}
            >
              "{PERSONAL_INFO.tagline}"
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '14px',
                marginBottom: '34px',
              }}
            >
              <MagneticButton href="#projects" onClick={scrollToProjects} className="btn-primary">
                <span>Explore My Work</span>
                <ArrowDownRight size={18} />
              </MagneticButton>

              <MagneticButton
                href={PERSONAL_INFO.resumeUrl}
                download="Tanish_Sanchaniya_Resume.pdf"
                className="btn-secondary"
              >
                <Download size={17} />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.62 }}
              style={{ display: 'flex', alignItems: 'center', gap: '14px' }}
            >
              {[
                { icon: GithubIcon, href: PERSONAL_INFO.github, label: 'GitHub', bg: '#24292e' },
                { icon: LinkedinIcon, href: PERSONAL_INFO.linkedin, label: 'LinkedIn', bg: '#0A66C2' },
                { icon: Mail, href: `mailto:${PERSONAL_INFO.email}`, label: 'Email', bg: '#EA4335' },
              ].map(({ icon: Icon, href, label, bg }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={label === 'Email' ? undefined : '_blank'}
                  rel={label === 'Email' ? undefined : 'noopener noreferrer'}
                  aria-label={label}
                  whileHover={{ y: -4, scale: 1.08 }}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: bg,
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    boxShadow: `0 6px 18px ${bg}55`,
                  }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right Minimalist Linear/Vercel-Style Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Hero3D />

            <TiltCard
              style={{
                width: '100%',
                maxWidth: '450px',
                borderRadius: '28px',
                padding: '3px',
                background: 'linear-gradient(160deg, rgba(198, 255, 77, 0.65) 0%, rgba(255, 255, 255, 0.08) 50%, rgba(198, 255, 77, 0.25) 100%)',
                boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8)',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '3 / 4',
                  borderRadius: '25px',
                  overflow: 'hidden',
                  background: '#0a0a0f',
                }}
              >
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={PERSONAL_INFO.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    filter: 'contrast(1.04) brightness(0.92)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(to top, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.2) 45%, rgba(5,5,5,0.3) 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '24px',
                    left: '24px',
                    right: '24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        color: '#c6ff4d',
                        letterSpacing: '0.1em',
                        marginBottom: '4px',
                      }}
                    >
                      SURAT, INDIA
                    </p>
                    <p style={{ fontSize: '1.1rem', fontWeight: 600, color: '#fff' }}>
                      BCA • 5th Sem Completed
                    </p>
                  </div>
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: '#c6ff4d',
                      boxShadow: '0 0 12px #c6ff4d',
                    }}
                  />
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      <style>{`
        .hero-gradient-name {
          background: linear-gradient(90deg, #c6ff4d 0%, #ffffff 48%, #c6ff4d 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmerName 4.5s linear infinite;
        }
        @keyframes shimmerName {
          to { background-position: 200% center; }
        }
        @media (max-width: 900px) {
          #home {
            min-height: auto !important;
            padding-top: 92px !important;
            padding-bottom: 44px !important;
          }
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .hero-grid > div:last-child > div {
            max-width: 250px !important;
          }
          .hero-intro-text,
          .floating-badge {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
