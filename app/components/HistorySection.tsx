'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

const timeline = [
  { year: '868 AD', era: 'Tang Dynasty',       icon: '🏯', title: 'The First Seeds',          body: 'Buddhist monk Eichu returns to Japan from Tang Dynasty China, bringing powdered tea. Emperor Saga orders tea cultivation across five provinces.', img: '/images/matcha_uji_farm.png' },
  { year: '1191',   era: 'Kamakura Era',       icon: '📜', title: "Eisai's Gift",              body: "Zen master Myoan Eisai returns from China with Camellia sinensis seeds, planting them in Uji. His treatise 'Kissa Yojoki' establishes matcha as medicine for body and mind.", img: '/images/matcha_garden.png' },
  { year: '1340s',  era: 'Ashikaga Era',       icon: '🌿', title: 'The Uji Revolution',       body: "Farmers in Uji pioneer the tana overhead shading technique, creating the shade-growing practice — still used today — that produces matcha's signature sweetness.", img: '/images/matcha_uji_farm.png' },
  { year: '1522',   era: "Sen No Rikyu's Era", icon: '🍵', title: 'Chado — Way of Tea',   body: 'Tea master Sen No Rikyu codifies Chado, elevating matcha from a beverage to a philosophy: harmony (wa), respect (kei), purity (sei), and tranquility (jaku).', img: '/images/matcha_ceremony_woman.png' },
  { year: '1738',   era: 'Edo Period',         icon: '⚙️', title: 'Stone-Grinding Mastery', body: 'The granite millstone method is perfected in Uji. Stones rotate at 30 RPM — slow enough to prevent heat oxidation, preserving every aromatic compound.', img: '/images/stone_grinding.png' },
  { year: 'Today',  era: 'MACHA',              icon: '✨', title: 'Ancient Art, Modern Ritual', body: 'MACHA preserves every step of this thousand-year lineage. Our Uji farmers, shade gardens, granite mills, and nitrogen-sealed tins deliver the same transcendent cup across continents.', img: '/images/matcha_chawan.png' },
];

export default function HistorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>('.timeline-card');
    if (!cards) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add('visible'); } }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    cards.forEach((card, i) => {
      card.classList.add('reveal');
      card.style.transitionDelay = `${i * 80}ms`;
      obs.observe(card);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <section id="history" className="section section--gradient" aria-labelledby="history-title" ref={sectionRef}>
      {/* Dot grid */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(168,213,162,0.04) 1px, transparent 0)', backgroundSize: '44px 44px', pointerEvents: 'none' }} />

      <div className="container-md">
        {/* Header */}
        <div className="section-header">
          <div className="section-header__eyebrow">
            <div className="section-header__line" />
            <span className="section-header__jp">歴史</span>
            <div className="section-header__line" />
          </div>
          <h2 id="history-title" className="section-header__title">
            A Thousand Years of<br /><em className="text-grad">Matcha Heritage</em>
          </h2>
          <p className="section-header__sub">From Tang Dynasty China to the mist-veiled hills of Uji — the story of matcha is a story of devotion.</p>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Center spine */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: 'linear-gradient(180deg, transparent, rgba(74,124,89,0.35), transparent)', transform: 'translateX(-50%)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {timeline.map((item, i) => (
              <div key={item.year} className="timeline-card" style={{ display: 'grid', gridTemplateColumns: '1fr 56px 1fr', gap: '0', alignItems: 'center' }}>
                {/* Left */}
                {i % 2 === 0 ? (
                  <div className="card" style={{ padding: '1.75rem', marginRight: '1.5rem' }}>
                    <span className="tag tag--green" style={{ marginBottom: '0.875rem', display: 'inline-block' }}>{item.era}</span>
                    <div style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }} className="text-grad">{item.year}</div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'white', marginBottom: '0.625rem' }}>{item.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.7 }}>{item.body}</p>
                    {item.img && (
                      <div style={{ marginTop: '1rem', borderRadius: '10px', overflow: 'hidden', height: '140px', position: 'relative' }}>
                        <Image src={item.img} alt={item.title} fill style={{ objectFit: 'cover' }} sizes="400px" />
                      </div>
                    )}
                  </div>
                ) : <div />}

                {/* Center node */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <div className="card--green" style={{ width: '52px', height: '52px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0, zIndex: 1 }}>
                    {item.icon}
                  </div>
                </div>

                {/* Right */}
                {i % 2 !== 0 ? (
                  <div className="card" style={{ padding: '1.75rem', marginLeft: '1.5rem' }}>
                    <span className="tag tag--green" style={{ marginBottom: '0.875rem', display: 'inline-block' }}>{item.era}</span>
                    <div style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }} className="text-grad">{item.year}</div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'white', marginBottom: '0.625rem' }}>{item.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.7 }}>{item.body}</p>
                    {item.img && (
                      <div style={{ marginTop: '1rem', borderRadius: '10px', overflow: 'hidden', height: '140px', position: 'relative' }}>
                        <Image src={item.img} alt={item.title} fill style={{ objectFit: 'cover' }} sizes="400px" />
                      </div>
                    )}
                  </div>
                ) : <div />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .timeline-card { grid-template-columns: 1fr !important; gap: 0.75rem !important; }
          .timeline-card > div:first-child, .timeline-card > div:last-child { margin: 0 !important; }
          .timeline-card > div:nth-child(2) { display: none !important; }
        }
      `}</style>
    </section>
  );
}
