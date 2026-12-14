import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ lenis }) {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const scrollPos = window.scrollY + 140;
      for (const item of [...NAV_LINKS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(item.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    setActive(id);
    setMobileOpen(false);
    if (lenis) {
      lenis.scrollTo(href, { offset: -60 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 16,
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 20px',
        pointerEvents: 'none',
      }}
    >
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          pointerEvents: 'auto',
          width: '100%',
          maxWidth: '1080px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 18px',
          borderRadius: '9999px',
          background: scrolled ? 'rgba(17, 17, 17, 0.85)' : 'rgba(17, 17, 17, 0.55)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: scrolled ? '0 16px 40px rgba(0,0,0,0.45)' : 'none',
          transition: 'background 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home', 'home')}
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: '1.25rem',
            letterSpacing: '-0.03em',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
          }}
        >
          TS<span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        {/* Desktop Links */}
        <ul
          className="nav-desktop-links"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            listStyle: 'none',
          }}
        >
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id} style={{ position: 'relative' }}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  style={{
                    position: 'relative',
                    display: 'inline-block',
                    padding: '8px 14px',
                    fontSize: '0.88rem',
                    fontWeight: 500,
                    color: isActive ? '#080808' : 'var(--text-secondary)',
                    transition: 'color 0.25s ease',
                    zIndex: 1,
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '9999px',
                        background: 'var(--accent)',
                        zIndex: -1,
                      }}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <a
            href={PERSONAL_INFO.resumeUrl}
            download="Tanish_Sanchaniya_Resume.pdf"
            className="nav-resume-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '8px 16px',
              borderRadius: '9999px',
              background: 'rgba(198, 255, 77, 0.12)',
              border: '1px solid rgba(198, 255, 77, 0.35)',
              color: 'var(--accent)',
              fontSize: '0.84rem',
              fontWeight: 600,
              fontFamily: 'var(--font-heading)',
              transition: 'background 0.2s ease',
            }}
          >
            <Download size={14} />
            <span>Resume</span>
          </a>

          <button
            className="nav-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            style={{
              display: 'none',
              color: '#fff',
              padding: '6px',
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            style={{
              pointerEvents: 'auto',
              position: 'fixed',
              top: '76px',
              left: '20px',
              right: '20px',
              background: 'rgba(21, 21, 21, 0.96)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '20px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              zIndex: 99,
            }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.id)}
                style={{
                  padding: '12px 16px',
                  borderRadius: '12px',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  color: active === link.id ? 'var(--accent)' : '#fff',
                  background: active === link.id ? 'rgba(198, 255, 77, 0.08)' : 'transparent',
                }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 820px) {
          .nav-desktop-links { display: none !important; }
          .nav-mobile-toggle { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
