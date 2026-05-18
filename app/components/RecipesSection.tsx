'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const recipes = [
  {
    id: 1,
    name: 'Classic Matcha Latte',
    category: 'Drink',
    time: '5 min',
    difficulty: 'Easy',
    img: '/images/matcha_latte.png',
    desc: 'The perfect morning ritual — creamy, grounding, and vibrant. Master this and you master matcha.',
    steps: ['Sift 2g ceremonial matcha into a warmed Chawan.', 'Add 60ml water at 75°C (never boiling).', 'Whisk in a W motion until frothy.', 'Steam 180ml oat milk and pour gently.', 'Optionally dust with extra matcha.'],
    tags: ['Ceremonial', 'Dairy-free option', 'Vegan'],
  },
  {
    id: 2,
    name: 'Matcha Pound Cake',
    category: 'Bake',
    time: '55 min',
    difficulty: 'Medium',
    img: '/images/matcha_cake.png',
    desc: 'A lush, beautifully green cake with a deep earthy-sweet flavour. The showstopper at any table.',
    steps: ['Preheat oven to 175°C. Grease loaf tin.', 'Sift 2½ tsp culinary matcha with flour.', 'Cream 120g butter with 180g sugar until pale.', 'Add 3 eggs, fold in flour mix.', 'Bake 45–50 min until skewer clean.'],
    tags: ['Culinary grade', 'Oven-baked', 'Gifting'],
  },
  {
    id: 3,
    name: 'Sparkling Matcha Lemonade',
    category: 'Drink',
    time: '8 min',
    difficulty: 'Easy',
    img: '/images/matcha_lemonade.png',
    desc: 'Earthy matcha meets bright citrus in a summer drink that will make you forget iced coffee forever.',
    steps: ['Shake 1.5g matcha with 30ml cold water in a sealed jar.', 'Fill a glass with ice and fresh lemon slices.', 'Add 120ml sparkling water.', 'Pour the matcha shot over the top.', 'Sweeten with honey syrup to taste.'],
    tags: ['Ceremonial', 'Summer', 'No caffeine crash'],
  },
];

export default function RecipesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>('.r-card');
    if (!cards) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add('visible'); }),
      { threshold: 0.1 }
    );
    cards.forEach((c, i) => { c.classList.add('reveal'); c.style.transitionDelay = `${i * 100}ms`; obs.observe(c); });
    return () => obs.disconnect();
  }, []);

  return (
    <section id="recipes" className="section section--dark2" aria-labelledby="recipes-title" ref={sectionRef}>
      <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(74,124,89,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="container-center">
        <div className="section-header">
          <div className="section-header__eyebrow">
            <div className="section-header__line" />
            <span className="section-header__jp">レシピ</span>
            <div className="section-header__line" />
          </div>
          <h2 id="recipes-title" className="section-header__title">
            Matcha <em className="text-grad">Recipes</em>
          </h2>
          <p className="section-header__sub">From the traditional to the inspired — three recipes to bring matcha into every moment of your day.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.75rem' }}>
          {recipes.map(r => (
            <article key={r.id} className="r-card card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {/* Image */}
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden', flexShrink: 0 }}>
                <Image src={r.img} alt={r.name} fill style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }} sizes="(max-width:900px) 100vw, 33vw" className="r-img" />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(8,13,8,0.7) 100%)' }} />
                <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', display: 'flex', gap: '0.5rem' }}>
                  <span className="tag tag--green">{r.category}</span>
                </div>
                <div style={{ position: 'absolute', bottom: '0.75rem', right: '0.75rem', display: 'flex', gap: '0.75rem', fontSize: '0.7rem', color: 'rgba(245,240,232,0.7)' }}>
                  <span>⏱ {r.time}</span>
                  <span>📊 {r.difficulty}</span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.875rem', flex: 1 }}>
                <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.2rem', fontWeight: 700, color: 'white', lineHeight: 1.3 }}>{r.name}</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-dim)', lineHeight: 1.65 }}>{r.desc}</p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {r.tags.map(t => <span key={t} className="tag tag--green" style={{ fontSize: '0.6rem' }}>{t}</span>)}
                </div>

                {/* Steps toggle */}
                <button
                  onClick={() => setActive(active === r.id ? null : r.id)}
                  className="btn btn--outline"
                  aria-expanded={active === r.id}
                  id={`recipe-steps-btn-${r.id}`}
                  style={{ marginTop: 'auto' }}
                >
                  {active === r.id ? '▲ Hide Steps' : '▼ View Steps'}
                </button>

                {active === r.id && (
                  <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', paddingTop: '0.25rem' }}>
                    {r.steps.map((step, i) => (
                      <li key={i} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.82rem', color: 'rgba(245,240,232,0.55)', lineHeight: 1.55 }}>
                        <span style={{ color: '#7db87a', fontWeight: 700, fontFamily: 'Playfair Display,serif', fontSize: '0.9rem', flexShrink: 0 }}>{i + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .r-img { transition: transform 0.5s ease; }
        .r-card:hover .r-img { transform: scale(1.05); }
        @media (max-width: 900px) {
          #recipes .grid-3 { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 580px) {
          #recipes .grid-3 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
