'use client';
import { useEffect, useRef, useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
}

export default function Navbar({ cartCount, onCartOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      setScrolled(sy > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.round((sy / max) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Story',   href: '#about'    },
    { label: 'History', href: '#history'  },
    { label: 'Shop',    href: '#products' },
    { label: 'Recipes', href: '#recipes'  },
    { label: 'Blog',    href: '#blog'     },
  ];

  return (
    <>
      {/* Progress bar */}
      <div
        className="scroll-bar"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="container-center" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <a href="#" style={{ display: 'flex', flexDirection: 'column' }} aria-label="MACHA home">
            <span style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.5rem', fontWeight: 700, letterSpacing: '0.35em', background: 'linear-gradient(135deg,#a8d5a2,#7db87a,#4a7c59)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              MACHA
            </span>
            <span style={{ fontSize: '0.6rem', letterSpacing: '0.25em', color: 'rgba(168,213,162,0.55)', textTransform: 'uppercase', marginTop: '-3px' }}>
              茶 · Since 868 AD
            </span>
          </a>

          {/* Desktop links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2.25rem' }} className="desktop-nav">
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                style={{ fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.6)', transition: 'color 0.25s', position: 'relative', paddingBottom: '4px' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#a8d5a2')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.6)')}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Right icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <button
              onClick={onCartOpen}
              id="cart-btn"
              aria-label={`Open cart (${cartCount} items)`}
              style={{ position: 'relative', background: 'none', border: 'none', color: 'rgba(245,240,232,0.65)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && (
                <span aria-label={`${cartCount} items in cart`} style={{ position: 'absolute', top: '-8px', right: '-8px', width: '16px', height: '16px', borderRadius: '50%', background: '#4a7c59', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              style={{ background: 'none', border: 'none', color: 'rgba(245,240,232,0.65)', cursor: 'pointer', display: 'none' }}
              className="hamburger-btn"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                {menuOpen
                  ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                  : <><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="16" x2="21" y2="16"/></>
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ marginTop: '0.75rem', borderTop: '1px solid rgba(74,124,89,0.2)', paddingTop: '0.75rem' }}>
            <div className="container-center">
              {links.map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ display: 'block', padding: '0.75rem 0', fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.65)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
