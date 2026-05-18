'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

const posts = [
  { id:1, cat:'Guide',    title:"The Beginner's Guide to Matcha Grades",      desc:"Ceremonial, premium, culinary — what exactly does each grade mean, and which one should you buy? We break down everything you need to know.", img:'/images/matcha_powder.png',    read:'5 min' },
  { id:2, cat:'Wellness', title:'How Matcha Supercharges Focus Without the Crash', desc:"Unlike coffee's spike-and-crash cycle, matcha delivers a gentle, sustained energy lift through a unique synergy of caffeine and L-theanine.",   img:'/images/matcha_lifestyle.png', read:'7 min' },
  { id:3, cat:'Culture',  title:'Chado: The Japanese Way of Tea Explained',        desc:"More than a drink, the Way of Tea is a philosophical practice built on four principles — harmony, respect, purity, and tranquility.",             img:'/images/tea_ceremony.png',    read:'6 min' },
  { id:4, cat:'Recipe',   title:'5 Creative Matcha Recipes Beyond the Latte',      desc:"Matcha tiramisu, matcha soba, matcha overnight oats — explore the full culinary potential of this extraordinary green powder.",                    img:'/images/matcha_cake.png',     read:'4 min' },
];

export default function BlogSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>('.b-card');
    if (!cards) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add('visible'); }),
      { threshold: 0.09 }
    );
    cards.forEach((c, i) => { c.classList.add('reveal'); c.style.transitionDelay = `${i * 80}ms`; obs.observe(c); });
    return () => obs.disconnect();
  }, []);

  const [featured, ...rest] = posts;

  return (
    <section id="blog" className="section section--dark" aria-labelledby="blog-title" ref={sectionRef}>
      <div className="container-center">
        <div className="section-header">
          <div className="section-header__eyebrow">
            <div className="section-header__line" />
            <span className="section-header__jp">日記</span>
            <div className="section-header__line" />
          </div>
          <h2 id="blog-title" className="section-header__title">
            MACHA <em className="text-grad">Journal</em>
          </h2>
          <p className="section-header__sub">Stories, guides, and wisdom from the world of ceremonial matcha.</p>
        </div>

        {/* Featured post */}
        <article className="b-card card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden', marginBottom: '1.75rem' }}>
          <div style={{ position: 'relative', minHeight: '300px' }}>
            <Image src={featured.img} alt={featured.title} fill style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }} sizes="50vw" className="b-img" />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, transparent 60%, rgba(8,13,8,0.5) 100%)' }} />
          </div>
          <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <span className="tag tag--gold">{featured.cat}</span>
              <span style={{ fontSize: '0.72rem', color: 'rgba(245,240,232,0.35)', letterSpacing: '0.05em' }}>⏱ {featured.read} read</span>
            </div>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.25rem,2.5vw,1.7rem)', fontWeight: 700, color: 'white', lineHeight: 1.3 }}>{featured.title}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)', lineHeight: 1.7 }}>{featured.desc}</p>
            <a href="#" className="btn btn--primary" style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}>Read Article →</a>
          </div>
        </article>

        {/* Rest posts */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}>
          {rest.map(p => (
            <article key={p.id} className="b-card card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'relative', height: '180px', flexShrink: 0 }}>
                <Image src={p.img} alt={p.title} fill style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }} sizes="33vw" className="b-img" />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(8,13,8,0.65) 100%)' }} />
                <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem' }}>
                  <span className="tag tag--green" style={{ fontSize: '0.6rem' }}>{p.cat}</span>
                </div>
              </div>
              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.625rem', flex: 1 }}>
                <span style={{ fontSize: '0.68rem', color: 'rgba(245,240,232,0.3)', letterSpacing: '0.06em' }}>⏱ {p.read} read</span>
                <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1rem', fontWeight: 700, color: 'white', lineHeight: 1.35 }}>{p.title}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', lineHeight: 1.65, flex: 1 }}>{p.desc}</p>
                <a href="#" style={{ fontSize: '0.72rem', color: '#7db87a', letterSpacing: '0.08em', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#a8d5a2')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#7db87a')}
                >Read More →</a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .b-img { transition: transform 0.5s ease; }
        .b-card:hover .b-img { transform: scale(1.04); }
        @media (max-width: 760px) {
          #blog article:first-of-type { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 680px) {
          #blog .grid-3 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
