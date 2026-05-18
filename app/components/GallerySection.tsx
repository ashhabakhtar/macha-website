'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

const galleryItems = [
  { id: 1,  img: '/images/matcha_uji_farm.png',        title: 'Uji Tea Gardens',       sub: 'Kyoto, Japan',         size: 'hero' },
  { id: 2,  img: '/images/matcha_ceremony_woman.png',  title: 'Tea Ceremony',          sub: '茶道',                  size: 'tall' },
  { id: 3,  img: '/images/matcha_chawan.png',          title: 'Ceremonial Chawan',     sub: 'Perfectly Whisked',    size: 'sm' },
  { id: 4,  img: '/images/matcha_bamboo_whisk.png',    title: 'Chasen Craft',          sub: 'Bamboo Precision',     size: 'sm' },
  { id: 5,  img: '/images/matcha_powder.png',          title: 'Ceremonial Powder',     sub: '100% Pure',            size: 'wide' },
  { id: 6,  img: '/images/stone_grinding.png',         title: 'Stone-Ground Mastery',  sub: '30 RPM Granite',       size: 'sm' },
  { id: 7,  img: '/images/matcha_latte.png',           title: 'Morning Latte',         sub: 'The Daily Ritual',     size: 'sm' },
  { id: 8,  img: '/images/matcha_icecream.png',        title: 'Matcha Desserts',       sub: 'Cold & Vibrant',       size: 'sm' },
  { id: 9,  img: '/images/matcha_lifestyle.png',       title: 'Life in Matcha',        sub: 'Every Moment',         size: 'wide' },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll<HTMLElement>('.g-item');
    if (!items) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add('visible'); }),
      { threshold: 0.04 }
    );
    items.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 60}ms`;
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <section id="gallery" className="section section--dark2" aria-labelledby="gallery-title" ref={sectionRef}>
      {/* Ambient glow */}
      <div aria-hidden="true" style={{ position: 'absolute', top: '-80px', right: '-80px', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(74,124,89,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="container-center">
        {/* Header */}
        <div className="section-header">
          <div className="section-header__eyebrow">
            <div className="section-header__line" />
            <span className="section-header__jp">写真集</span>
            <div className="section-header__line" />
          </div>
          <h2 id="gallery-title" className="section-header__title">
            Life in <em className="text-grad">Matcha</em>
          </h2>
          <p className="section-header__sub">From misty Uji gardens to serene morning rituals — the world of MACHA in nine frames.</p>
        </div>

        {/* ── Bento Grid ─────────────────────────────────────── */}
        <div className="gallery-bento">

          {/* Row 1: hero (2 cols wide × 2 rows tall) + tall + 2 sm stacked */}
          <div className="g-item g-hero" aria-label="Uji Tea Gardens">
            <Image src="/images/matcha_uji_farm.png" alt="Uji Tea Gardens" fill style={{ objectFit: 'cover' }} sizes="60vw" className="g-img" />
            <div className="g-overlay-grad" />
            <div className="g-label-block">
              <p className="g-label-title">Uji Tea Gardens</p>
              <p className="g-label-sub">Kyoto, Japan</p>
            </div>
          </div>

          <div className="g-item g-tall" aria-label="Tea Ceremony">
            <Image src="/images/matcha_ceremony_woman.png" alt="Tea Ceremony" fill style={{ objectFit: 'cover' }} sizes="25vw" className="g-img" />
            <div className="g-overlay-grad" />
            <div className="g-label-block">
              <p className="g-label-title">Tea Ceremony</p>
              <p className="g-label-sub">茶道</p>
            </div>
          </div>

          <div className="g-item g-sm" aria-label="Ceremonial Chawan">
            <Image src="/images/matcha_chawan.png" alt="Ceremonial Chawan" fill style={{ objectFit: 'cover' }} sizes="20vw" className="g-img" />
            <div className="g-overlay-grad" />
            <div className="g-label-block">
              <p className="g-label-title">Ceremonial Chawan</p>
              <p className="g-label-sub">Perfectly Whisked</p>
            </div>
          </div>

          <div className="g-item g-sm" aria-label="Chasen Craft">
            <Image src="/images/matcha_bamboo_whisk.png" alt="Chasen Craft" fill style={{ objectFit: 'cover' }} sizes="20vw" className="g-img" />
            <div className="g-overlay-grad" />
            <div className="g-label-block">
              <p className="g-label-title">Chasen Craft</p>
              <p className="g-label-sub">Bamboo Precision</p>
            </div>
          </div>

          {/* Row 2: wide (3 cols) + sm + sm */}
          <div className="g-item g-wide" aria-label="Ceremonial Powder">
            <Image src="/images/matcha_powder.png" alt="Ceremonial Powder" fill style={{ objectFit: 'cover' }} sizes="50vw" className="g-img" />
            <div className="g-overlay-grad" />
            <div className="g-label-block">
              <p className="g-label-title">Ceremonial Powder</p>
              <p className="g-label-sub">100% Pure · First Flush</p>
            </div>
          </div>

          <div className="g-item g-sm" aria-label="Stone-Ground Mastery">
            <Image src="/images/stone_grinding.png" alt="Stone-Ground Mastery" fill style={{ objectFit: 'cover' }} sizes="20vw" className="g-img" />
            <div className="g-overlay-grad" />
            <div className="g-label-block">
              <p className="g-label-title">Stone-Ground</p>
              <p className="g-label-sub">30 RPM Granite</p>
            </div>
          </div>

          <div className="g-item g-sm" aria-label="Morning Latte">
            <Image src="/images/matcha_latte.png" alt="Morning Latte" fill style={{ objectFit: 'cover' }} sizes="20vw" className="g-img" />
            <div className="g-overlay-grad" />
            <div className="g-label-block">
              <p className="g-label-title">Morning Latte</p>
              <p className="g-label-sub">The Daily Ritual</p>
            </div>
          </div>

          {/* Row 3: sm + wide */}
          <div className="g-item g-sm" aria-label="Matcha Desserts">
            <Image src="/images/matcha_icecream.png" alt="Matcha Desserts" fill style={{ objectFit: 'cover' }} sizes="20vw" className="g-img" />
            <div className="g-overlay-grad" />
            <div className="g-label-block">
              <p className="g-label-title">Matcha Desserts</p>
              <p className="g-label-sub">Cold & Vibrant</p>
            </div>
          </div>

          <div className="g-item g-wide2" aria-label="Life in Matcha">
            <Image src="/images/matcha_lifestyle.png" alt="Life in Matcha" fill style={{ objectFit: 'cover' }} sizes="55vw" className="g-img" />
            <div className="g-overlay-grad" />
            <div className="g-label-block">
              <p className="g-label-title">Life in Matcha</p>
              <p className="g-label-sub">Every Moment, Elevated</p>
            </div>
          </div>

        </div>
        {/* ────────────────────────────────────────────────────── */}
      </div>

      <style>{`
        /* ── Bento layout ─── */
        .gallery-bento {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          grid-template-rows: 260px 260px 240px;
          gap: 0.9rem;
        }

        /* Slot assignments */
        .g-hero  { grid-column: 1 / 4; grid-row: 1 / 3; }   /* 3×2 */
        .g-tall  { grid-column: 4 / 5; grid-row: 1 / 3; }   /* 1×2 */
        .g-sm:nth-of-type(3) { grid-column: 5 / 6; grid-row: 1 / 2; }
        .g-sm:nth-of-type(4) { grid-column: 5 / 6; grid-row: 2 / 3; }
        .g-wide  { grid-column: 1 / 4; grid-row: 3 / 4; }   /* 3×1 */
        .g-sm:nth-of-type(6) { grid-column: 4 / 5; grid-row: 3 / 4; }
        .g-sm:nth-of-type(7) { grid-column: 5 / 6; grid-row: 3 / 4; }

        /* Oops — rows 2 and 3 need their own counters in JSX;
           use nth-child instead for the child-counted items */
        .gallery-bento > .g-item:nth-child(3) { grid-column: 5 / 6; grid-row: 1 / 2; }
        .gallery-bento > .g-item:nth-child(4) { grid-column: 5 / 6; grid-row: 2 / 3; }
        .gallery-bento > .g-item:nth-child(5) { grid-column: 1 / 4; grid-row: 3 / 4; }
        .gallery-bento > .g-item:nth-child(6) { grid-column: 4 / 5; grid-row: 3 / 4; }
        .gallery-bento > .g-item:nth-child(7) { grid-column: 5 / 6; grid-row: 3 / 4; }
        .gallery-bento > .g-item:nth-child(8) { grid-column: 1 / 2; grid-row: 4 / 5; }
        .gallery-bento > .g-item:nth-child(9) { grid-column: 2 / 6; grid-row: 4 / 5; }

        /* Row 4 */
        .gallery-bento { grid-template-rows: 260px 260px 240px 240px; }

        /* Base item */
        .g-item {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
        }
        .g-item .g-img { transition: transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94); }
        .g-item:hover .g-img { transform: scale(1.07); }

        /* Gradient overlay */
        .g-overlay-grad {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 45%, rgba(5,10,5,0.75) 100%);
          transition: opacity 0.35s ease;
        }
        .g-item:hover .g-overlay-grad { opacity: 0.85; }

        /* Label */
        .g-label-block {
          position: absolute;
          bottom: 1rem;
          left: 1.1rem;
          right: 1.1rem;
          transform: translateY(6px);
          opacity: 0;
          transition: transform 0.35s ease, opacity 0.35s ease;
        }
        .g-item:hover .g-label-block { opacity: 1; transform: translateY(0); }
        .g-label-title {
          font-family: 'Playfair Display', serif;
          font-size: 1rem;
          font-weight: 700;
          color: #fff;
          margin: 0 0 2px;
          line-height: 1.2;
        }
        .g-hero .g-label-title  { font-size: 1.35rem; }
        .g-label-sub {
          font-size: 0.68rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(168,213,162,0.75);
          margin: 0;
        }

        /* Responsive */
        @media (max-width: 900px) {
          .gallery-bento {
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: unset;
            gap: 0.75rem;
          }
          .gallery-bento > .g-item {
            grid-column: unset !important;
            grid-row: unset !important;
            height: 220px;
          }
          .gallery-bento > .g-item:nth-child(1),
          .gallery-bento > .g-item:nth-child(9) {
            grid-column: 1 / -1 !important;
            height: 280px;
          }
          .g-label-block { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 520px) {
          .gallery-bento { grid-template-columns: 1fr; }
          .gallery-bento > .g-item { height: 200px !important; }
          .gallery-bento > .g-item:nth-child(1) { height: 260px !important; }
        }
      `}</style>
    </section>
  );
}
