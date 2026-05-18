'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const progress = Math.min(window.scrollY / window.innerHeight, 1);
        if (bgRef.current) {
          bgRef.current.style.transform = `scale(${1 + progress * 1.5})`;
          bgRef.current.style.opacity = String(1 - progress * 1.1);
        }
        if (contentRef.current) {
          contentRef.current.style.opacity = String(Math.max(0, 1 - progress * 2.5));
          contentRef.current.style.transform = `translateY(${window.scrollY * -0.22}px)`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      id="hero"
      aria-label="Hero"
      style={{ position: 'relative', height: '100svh', minHeight: '600px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {/* Scrolling zoom background */}
      <div
        ref={bgRef}
        style={{ position: 'absolute', inset: 0, transformOrigin: 'center center', willChange: 'transform, opacity' }}
        aria-hidden="true"
      >
        <Image
          src="/Firefly.jpg"
          alt="Traditional Japanese matcha landscape"
          fill
          priority
          style={{ objectFit: 'cover' }}
          sizes="100vw"
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,13,8,0.15) 0%, rgba(8,13,8,0.05) 40%, rgba(8,13,8,0.55) 100%)' }} />
      </div>

      {/* Hero content */}
      <div
        ref={contentRef}
        style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 1.5rem', willChange: 'transform, opacity', maxWidth: '800px', width: '100%', margin: '0 auto' }}
      >
        {/* Japanese eyebrow */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem', animation: 'fadeIn 1s ease 0.2s both' }}>
          <div style={{ width: '40px', height: '1px', background: 'rgba(168,213,162,0.45)' }} />
          <span style={{ fontFamily: 'Noto Serif JP,serif', color: 'rgba(168,213,162,0.75)', fontSize: '0.78rem', letterSpacing: '0.35em' }}>抹茶の道</span>
          <div style={{ width: '40px', height: '1px', background: 'rgba(168,213,162,0.45)' }} />
        </div>

        {/* Brand */}
        <h1
          style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(4rem, 14vw, 9rem)', fontWeight: 700, letterSpacing: '0.2em', color: 'white', textShadow: '0 0 80px rgba(74,124,89,0.35)', lineHeight: 1, marginBottom: '0.75rem', animation: 'fadeUp 1s ease 0.4s both' }}
        >
          MACHA
        </h1>

        {/* Tagline */}
        <p style={{ fontSize: '0.8rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.65)', marginBottom: '2.5rem', animation: 'fadeUp 1s ease 0.6s both' }}>
          Pure · Serene · Authentic
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem', animation: 'fadeUp 1s ease 0.8s both' }}>
          <a href="#products" className="btn btn--primary">Explore Collection</a>
          <a href="#about" className="btn btn--outline">Our Story</a>
        </div>

        {/* Scroll hint */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', animation: 'fadeIn 1s ease 1.2s both' }} aria-hidden="true">
          <span style={{ fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(168,213,162,0.45)' }}>Scroll to Explore</span>
          <svg width="18" height="26" viewBox="0 0 18 26" fill="none" style={{ animation: 'scrollBounce 1.6s ease-in-out infinite' }}>
            <rect x="1" y="1" width="16" height="24" rx="8" stroke="rgba(168,213,162,0.38)" strokeWidth="1.5"/>
            <rect x="7" y="5" width="4" height="6" rx="2" fill="rgba(168,213,162,0.55)"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
