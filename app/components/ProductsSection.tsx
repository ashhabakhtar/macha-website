'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export interface Product {
  id: number;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  grade: string;
  weight: string;
  emoji: string;
  img?: string;
  description: string;
  features: string[];
  badge?: string;
  accentColor: string;
}

export const products: Product[] = [
  { id:1, name:'Uji Ceremonial Reserve', subtitle:'Premium Grade A+', price:48, grade:'Ceremonial', weight:'40g', emoji:'🍵', img:'/images/matcha_powder.png', description:"First-flush ichibancha from Uji's most revered garden plots. Silky smooth with a deep umami sweetness and a long, lingering finish.", features:['First-flush harvest','Hand-sorted leaves','Granite stone-milled','Nitrogen-sealed'], badge:'Best Seller', accentColor:'#4a7c59' },
  { id:2, name:'Morning Harmony Tin', subtitle:'Daily Ceremonial Blend', price:32, grade:'Ceremonial', weight:'60g', emoji:'🌿', img:'/images/matcha_lifestyle.png', description:'Our everyday ceremonial blend — vibrant, grassy, and delicately sweet. Perfect for the daily ritual of focused clarity and calm energy.', features:['Bright vivid green','Smooth umami','Low bitterness','Zero additives'], accentColor:'#5a8f6a' },
  { id:3, name:'Culinary Artisan Bag', subtitle:'Premium Cooking Grade', price:22, grade:'Culinary', weight:'100g', emoji:'👨‍🍳', description:'A robust, bold matcha ideal for lattes, baking, smoothies, and cooking without losing its signature green depth.', features:['Bold flavour','Heat-stable colour','Large format','Versatile'], badge:'Popular', accentColor:'#6b9f7b' },
  { id:4, name:'Bamboo Whisk (Chasen)', subtitle:'80-Prong Artisan Grade', price:28, grade:'Accessory', weight:'1 pc', emoji:'🎋', description:'Hand-crafted by fifth-generation artisans in Nara, Japan. 80 fine bamboo prongs create the perfect froth for traditional preparation.', features:['Handmade in Nara','80-prong design','Split bamboo','Comes with holder'], accentColor:'#8b7355' },
  { id:5, name:'Ceramic Chawan Bowl', subtitle:'Traditional Japanese Bowl', price:54, grade:'Accessory', weight:'1 pc', emoji:'🏺', description:'Wheel-thrown by Kyoto ceramic artists using clay infused with volcanic ash. Each bowl is unique with a matte forest-green glaze.', features:['Hand-thrown ceramic','Unique glaze','Kyoto artisan-made','Microwave-safe'], accentColor:'#4a5568' },
  { id:6, name:'The Complete Ritual Set', subtitle:'Everything You Need', price:124, originalPrice:162, grade:'Bundle', weight:'Full Kit', emoji:'✨', description:'Our most beloved gift set: Uji Ceremonial Reserve tin, handmade Chawan bowl, 80-prong Chasen whisk, bamboo scoop, and prep guide.', features:['Ceremonial tin','Chasen + Chawan','Bamboo scoop','Prep guide'], badge:'Save 23%', accentColor:'#c8a96e' },
];

interface Props { onAddToCart: (p: Product) => void; }

export default function ProductsSection({ onAddToCart }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [addedId, setAddedId] = useState<number | null>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>('.p-card');
    if (!cards) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add('visible'); } }),
      { threshold: 0.08 }
    );
    cards.forEach((c, i) => { c.classList.add('reveal'); c.style.transitionDelay = `${i * 70}ms`; obs.observe(c); });
    return () => obs.disconnect();
  }, []);

  const handleAdd = (p: Product) => {
    onAddToCart(p);
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <section id="products" className="section section--dark" aria-labelledby="products-title" ref={sectionRef}>
      {/* Ambient */}
      <div aria-hidden="true" style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '700px', height: '300px', background: 'radial-gradient(ellipse, rgba(74,124,89,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="container-center">
        <div className="section-header">
          <div className="section-header__eyebrow">
            <div className="section-header__line" />
            <span className="section-header__jp">商品</span>
            <div className="section-header__line" />
          </div>
          <h2 id="products-title" className="section-header__title">
            Curated <em className="text-grad">Collection</em>
          </h2>
          <p className="section-header__sub">From first-flush ceremonial tins to hand-crafted accessories — everything for your daily matcha ritual.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.75rem' }}>
          {products.map(p => (
            <article key={p.id} className="p-card card product-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {/* Badge */}
              {p.badge && (
                <div style={{ position: 'absolute', top: 0, left: 0, zIndex: 2 }}>
                  <span className={`tag ${p.id === 6 ? 'tag--gold' : 'tag--green'}`} style={{ borderRadius: '16px 0 8px 0', borderTop: 'none', borderLeft: 'none' }}>
                    {p.badge}
                  </span>
                </div>
              )}

              {/* Product visual */}
              <div style={{ position: 'relative', height: '220px', background: `linear-gradient(135deg, ${p.accentColor}18, ${p.accentColor}30)`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
                {p.img ? (
                  <Image
                    src={p.img}
                    alt={p.name}
                    fill
                    style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    sizes="(max-width:900px) 50vw, 33vw"
                    className="prod-img"
                  />
                ) : (
                  <span style={{ fontSize: '4.5rem', filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.3))', animation: 'float 4s ease-in-out infinite' }}>{p.emoji}</span>
                )}
                {p.img && <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(8,13,8,0.6) 100%)' }} />}
                <div style={{ position: 'absolute', bottom: '0.75rem', right: '0.75rem' }}>
                  <span style={{ fontSize: '0.65rem', letterSpacing: '0.1em', padding: '0.25rem 0.65rem', borderRadius: '20px', background: 'rgba(0,0,0,0.55)', color: 'rgba(245,240,232,0.7)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    {p.grade} · {p.weight}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.875rem', flex: 1 }}>
                <div>
                  <p style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(168,213,162,0.5)', marginBottom: '0.35rem' }}>{p.subtitle}</p>
                  <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.15rem', fontWeight: 700, color: 'white', lineHeight: 1.25 }}>{p.name}</h3>
                </div>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-dim)', lineHeight: 1.65, flex: 1 }}>{p.description}</p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {p.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'rgba(245,240,232,0.4)' }}>
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--green-light)', flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: 'auto' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                    <span style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.5rem', fontWeight: 700 }} className="text-grad">${p.price}</span>
                    {p.originalPrice && <span style={{ fontSize: '0.85rem', color: 'rgba(245,240,232,0.25)', textDecoration: 'line-through' }}>${p.originalPrice}</span>}
                  </div>
                  <button
                    id={`add-cart-${p.id}`}
                    onClick={() => handleAdd(p)}
                    aria-label={`Add ${p.name} to cart`}
                    className="btn btn--primary"
                    style={{
                      padding: '0.65rem 1.25rem',
                      fontSize: '0.72rem',
                      background: addedId === p.id ? 'linear-gradient(135deg,#5a9e6a,#8dc88a)' : undefined,
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {addedId === p.id ? '✓ Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .prod-img { transition: transform 0.5s ease; }
        .product-card:hover .prod-img { transform: scale(1.06); }
        @media (max-width: 900px) {
          #products .grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 580px) {
          #products .grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
