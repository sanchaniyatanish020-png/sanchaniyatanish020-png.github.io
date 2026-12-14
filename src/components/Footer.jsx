import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer({ lenis }) {
  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        padding: '36px 0',
        background: 'var(--bg-primary)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '1.25rem',
              color: '#fff',
            }}
          >
            TS<span style={{ color: 'var(--accent)' }}>.</span>
          </span>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            © 2026 {PERSONAL_INFO.name}. All rights reserved.
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {[
            { icon: GithubIcon, href: PERSONAL_INFO.github, label: 'GitHub', bg: '#24292e' },
            { icon: LinkedinIcon, href: PERSONAL_INFO.linkedin, label: 'LinkedIn', bg: '#0A66C2' },
            { icon: Mail, href: `mailto:${PERSONAL_INFO.email}`, label: 'Email', bg: '#EA4335' },
          ].map(({ icon: Icon, href, label, bg }) => (
            <a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel={label === 'Email' ? undefined : 'noopener noreferrer'}
              aria-label={label}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: bg,
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon size={16} />
            </a>
          ))}

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            style={{
              marginLeft: '8px',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--accent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowUp size={17} />
          </button>
        </div>
      </div>
    </footer>
  );
}
