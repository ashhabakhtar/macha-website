'use client';
import { useEffect, useRef } from 'react';

const reviews = [
  { name:'Aiko T.',      loc:'Kyoto, Japan',      stars:5, date:'March 2025',   text:'I have been drinking matcha for 30 years and MACHA is genuinely among the finest I have ever tasted. The colour is extraordinary — an almost luminescent jade green. The umami lingers beautifully.',   role:'Tea ceremony instructor' },
  { name:'Marcus W.',    loc:'London, UK',         stars:5, date:'April 2025',   text:'Switched from coffee to MACHA in January. My focus at work has improved dramatically, and I no longer get the mid-afternoon crash. The Morning Harmony tin is now a permanent fixture on my desk.',         role:'Software engineer' },
  { name:'Sophie L.',    loc:'Paris, France',      stars:5, date:'February 2025', text:'Used the Culinary Artisan bag to make matcha financiers for my patisserie. My customers cannot stop asking about them. The colour held perfectly through baking — vibrant and beautiful.',                 role:'Pastry chef' },
  { name:'Takeshi M.',   loc:'Tokyo, Japan',       stars:5, date:'May 2025',     text:'As someone who grew up near Uji, I was skeptical. But the Uji Ceremonial Reserve matches the quality I associate with the region. The nitrogen-sealed tin is a thoughtful touch.',                        role:'Matcha enthusiast' },
  { name:'Priya K.',     loc:'Singapore',          stars:5, date:'January 2025', text:'Ordered the Complete Ritual Set as a gift for myself. The Chawan bowl is absolutely stunning — the glaze is unique and beautiful. And the matcha? Life-changing. Highly recommend.',                        role:'Wellness blogger' },
  { name:'James R.',     loc:'New York, USA',      stars:4, date:'April 2025',   text:'Excellent product and fast international shipping. The taste is complex and smooth — nothing like the bitter powder I tried years ago. I am a convert. Will keep subscribing.',                             role:'Marketing director' },
];

function Stars({ n }: { n: number }) {
  return (
    <div style={{ display: 'flex', gap: '2px' }} aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="star" aria-hidden="true">{i < n ? '★' : '☆'}</span>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll<HTMLElement>('.rv-card');
    if (!items) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add('visible'); }),
      { threshold: 0.08 }
    );
    items.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = `${i * 60}ms`; obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const avg = reviews.reduce((s, r) => s + r.stars, 0) / reviews.length;

  return (
    <section id="reviews" className="section section--gradient" aria-labelledby="reviews-title" ref={sectionRef}>
      <div className="container-center">
        {/* Header */}
        <div className="section-header">
          <div className="section-header__eyebrow">
            <div className="section-header__line" />
            <span className="section-header__jp">評価</span>
            <div className="section-header__line" />
          </div>
          <h2 id="reviews-title" className="section-header__title">
            What Our Customers <em className="text-grad">Say</em>
          </h2>
          {/* Summary */}
          <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', padding: '1rem 2.5rem', borderRadius: '16px', marginTop: '0.75rem' }} className="card--green">
            <div style={{ fontFamily: 'Playfair Display,serif', fontSize: '2.5rem', fontWeight: 700 }} className="text-grad">{avg.toFixed(1)}</div>
            <Stars n={5} />
            <p style={{ fontSize: '0.75rem', color: 'rgba(245,240,232,0.45)', letterSpacing: '0.08em' }}>Based on {reviews.length} reviews</p>
          </div>
        </div>

        {/* Masonry */}
        <div className="masonry">
          {reviews.map((r) => (
            <div key={r.name} className="rv-card masonry-item card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <Stars n={r.stars} />
              <p style={{ fontSize: '0.87rem', color: 'rgba(245,240,232,0.72)', lineHeight: 1.7, fontStyle: 'italic' }}>"{r.text}"</p>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: `linear-gradient(135deg,#4a7c59,#7db87a)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 700, fontSize: '0.9rem', color: 'white' }}>
                  {r.name[0]}
                </div>
                <div>
                  <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'white' }}>{r.name}</p>
                  <p style={{ fontSize: '0.7rem', color: 'rgba(245,240,232,0.35)' }}>{r.role} · {r.loc}</p>
                </div>
                <span style={{ marginLeft: 'auto', fontSize: '0.65rem', color: 'rgba(245,240,232,0.22)', letterSpacing: '0.05em' }}>{r.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
