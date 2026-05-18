'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

function useReveal(className = 'reveal') {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    el.classList.add(className);
    obs.observe(el);
    return () => obs.disconnect();
  }, [className]);
  return ref;
}

const pillars = [
  { icon: '🌿', title: 'First Flush Harvest',  desc: 'Only the youngest, most tender Ichibancha leaves, hand-picked in the brief spring window for maximum umami.' },
  { icon: '🌑', title: 'Shade Cultivation',     desc: 'Four weeks before harvest, gardens are canopied to block 90% of sunlight — stress that creates sweetness.' },
  { icon: '⚙️', title: 'Granite Stone Milling', desc: 'Ancient millstones rotate at 30 RPM, preventing heat oxidation and preserving every delicate aromatic compound.' },
  { icon: '📦', title: 'Nitrogen-Sealed Tins',  desc: 'Each tin sealed with pure nitrogen to displace oxygen, protecting colour and grassiness for months.' },
];

export default function AboutSection() {
  const headRef  = useReveal();
  const leftRef  = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [leftRef.current, rightRef.current];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add('visible'); } }),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    els.forEach(el => { if (el) { el.classList.add(el === leftRef.current ? 'reveal-left' : 'reveal-right'); obs.observe(el); } });
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="section section--dark" aria-labelledby="about-title">
      {/* Ambient glow */}
      <div aria-hidden="true" style={{ position: 'absolute', top: '-120px', right: '-120px', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(74,124,89,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="container-center">

        {/* Section header */}
        <div ref={headRef} className="section-header">
          <div className="section-header__eyebrow">
            <div className="section-header__line" />
            <span className="section-header__jp">物語</span>
            <div className="section-header__line" />
          </div>
          <h2 id="about-title" className="section-header__title">
            The Art of <em className="text-grad">Pure Matcha</em>
          </h2>
          <p className="section-header__sub">
            MACHA is not merely a product — it is a ritual. Each sip carries the wisdom of generations of tea masters and the precision of artisanal stone-milling.
          </p>
        </div>

        {/* Two-column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', marginBottom: '5rem' }}>
          {/* Image column — two stacked images */}
          <div ref={leftRef} style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {/* Top image: tall */}
            <div style={{ borderRadius: '18px', overflow: 'hidden', position: 'relative', height: '300px' }}>
              <Image
                src="/images/matcha_uji_farm.png"
                alt="Uji tea gardens in morning mist"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 900px) 100vw, 45vw"
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(8,13,8,0.55) 100%)' }} />
              <p style={{ position: 'absolute', bottom: '0.9rem', left: '1rem', fontFamily: 'Playfair Display,serif', fontSize: '0.9rem', fontWeight: 600, color: '#fff' }}>Uji Gardens, Kyoto</p>
            </div>
            {/* Bottom image: shorter */}
            <div style={{ borderRadius: '18px', overflow: 'hidden', position: 'relative', height: '210px' }}>
              <Image
                src="/images/matcha_ceremony_woman.png"
                alt="Traditional Japanese matcha tea ceremony"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 900px) 100vw, 45vw"
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 45%, rgba(8,13,8,0.6) 100%)' }} />
              <p style={{ position: 'absolute', bottom: '0.9rem', left: '1rem', fontFamily: 'Playfair Display,serif', fontSize: '0.9rem', fontWeight: 600, color: '#fff' }}>茶道 · Way of Tea</p>
            </div>
            {/* Float stat */}
            <div className="card card--green" style={{ position: 'absolute', bottom: '-1.5rem', right: '-1.5rem', padding: '1.25rem 1.5rem', minWidth: '170px', zIndex: 2 }}>
              <div style={{ fontFamily: 'Playfair Display,serif', fontSize: '2rem', fontWeight: 700, marginBottom: '2px' }} className="text-grad">868 AD</div>
              <div style={{ fontSize: '0.67rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.45)' }}>Matcha Was Born</div>
            </div>
          </div>

          {/* Text column */}
          <div ref={rightRef} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <span className="tag tag--gold">Our Philosophy</span>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.7rem,3vw,2.4rem)', fontWeight: 700, color: 'white', lineHeight: 1.25 }}>
              Where Ancient Wisdom<br />Meets Modern Purity
            </h3>
            <p style={{ color: 'var(--text-dim)', lineHeight: 1.8, fontSize: '0.97rem' }}>
              Deep in the misty mountains of Uji, Kyoto — where rivers Uji and Kizu converge, creating a natural humidity that envelops the tea gardens — our farmers have cultivated matcha using unbroken traditions for over fifteen generations.
            </p>
            <p style={{ color: 'var(--text-dim)', lineHeight: 1.8, fontSize: '0.97rem' }}>
              We believe the best matcha demands no shortcuts. From shade-growing that coaxes maximum umami, to granite millstones turning at 30 RPM — every step reflects an unwavering commitment to the extraordinary.
            </p>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem', paddingTop: '0.5rem' }}>
              {[
                { n: '15+',  l: 'Generations' },
                { n: '100%', l: 'Organic'     },
                { n: '4 wks',l: 'Shade-Grown' },
              ].map(s => (
                <div key={s.l} className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.6rem', fontWeight: 700, marginBottom: '4px' }} className="text-grad">{s.n}</div>
                  <div style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.4)' }}>{s.l}</div>
                </div>
              ))}
            </div>

            <div><a href="#products" className="btn btn--primary">Shop Now</a></div>
          </div>
        </div>

        {/* Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.5rem' }}>
          {pillars.map((p, i) => (
            <PillarCard key={p.title} icon={p.icon} title={p.title} desc={p.desc} delay={i * 100} />
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          #about .two-col { grid-template-columns: 1fr !important; }
          #about .pillars { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 580px) {
          #about .pillars { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function PillarCard({ icon, title, desc, delay }: { icon: string; title: string; desc: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add('reveal');
    el.style.transitionDelay = `${delay}ms`;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className="card" style={{ padding: '1.75rem 1.5rem' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{icon}</div>
      <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'white', marginBottom: '0.6rem' }}>{title}</h4>
      <p style={{ fontSize: '0.82rem', color: 'rgba(245,240,232,0.48)', lineHeight: 1.65 }}>{desc}</p>
    </div>
  );
}
