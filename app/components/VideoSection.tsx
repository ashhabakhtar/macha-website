'use client';
import { useEffect, useRef, useState } from 'react';

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onMeta = () => { setDuration(v.duration); setReady(true); v.pause(); v.currentTime = 0; };
    v.addEventListener('loadedmetadata', onMeta);
    v.load();
    return () => v.removeEventListener('loadedmetadata', onMeta);
  }, []);

  useEffect(() => {
    if (!ready || !duration) return;
    const v = videoRef.current;
    const s = sectionRef.current;
    if (!v || !s) return;

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const rect = s.getBoundingClientRect();
        const sTop = window.scrollY + rect.top;
        const scrolled = window.scrollY - sTop;
        const totalH = s.offsetHeight - window.innerHeight;
        const progress = Math.max(0, Math.min(1, scrolled / totalH));
        const target = progress * duration;
        if (Math.abs(v.currentTime - target) > 0.033) v.currentTime = target;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [ready, duration]);

  return (
    <section
      ref={sectionRef}
      id="video-section"
      aria-label="Matcha story video"
      style={{ position: 'relative', height: '550vh' }}
    >
      <div style={{ position: 'sticky', top: 0, height: '100svh', overflow: 'hidden' }}>
        <video
          ref={videoRef}
          src="/mp222.mp4"
          muted
          playsInline
          preload="auto"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          aria-label="Matcha cinematic video"
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,13,8,0.18) 0%, rgba(8,13,8,0.3) 100%)' }} aria-hidden="true" />
        <VideoOverlays sectionRef={sectionRef} />
      </div>
    </section>
  );
}

function VideoOverlays({ sectionRef }: { sectionRef: React.RefObject<HTMLDivElement | null> }) {
  const refs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];
  const rafRef = useRef<number>(0);

  const setOverlay = (el: HTMLDivElement | null, opacity: number, y: number) => {
    if (!el) return;
    el.style.opacity = String(Math.max(0, Math.min(1, opacity)));
    el.style.transform = `translateY(${y}px)`;
  };

  useEffect(() => {
    const s = sectionRef.current;
    if (!s) return;
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const sTop = window.scrollY + s.getBoundingClientRect().top;
        const scrolled = window.scrollY - sTop;
        const total = s.offsetHeight - window.innerHeight;
        const p = Math.max(0, Math.min(1, scrolled / total));

        // Overlay 1: 0–28%
        const p1 = p * (1 / 0.28);
        const o1 = p1 < 1 ? p1 * 1.5 : Math.max(0, 3 - p1 * 2);
        setOverlay(refs[0].current, o1, (1 - Math.min(p1, 1)) * 28);

        // Overlay 2: 33–60%
        const p2 = (p - 0.33) * (1 / 0.27);
        const o2 = p2 < 1 ? p2 * 1.5 : Math.max(0, 3 - p2 * 2);
        setOverlay(refs[1].current, o2, (1 - Math.min(p2, 1)) * 28);

        // Overlay 3: 65–92%
        const p3 = (p - 0.65) * (1 / 0.27);
        const o3 = p3 < 1 ? p3 * 1.5 : Math.max(0, 3 - p3 * 2);
        setOverlay(refs[2].current, o3, (1 - Math.min(p3, 1)) * 28);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener('scroll', onScroll); if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [sectionRef]);

  const overlays = [
    {
      align: 'center' as const,
      content: (
        <div style={{ textAlign: 'center', maxWidth: '600px', padding: '0 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
            <div style={{ width: '48px', height: '1px', background: 'rgba(168,213,162,0.4)' }} />
            <span style={{ fontFamily: 'Noto Serif JP,serif', color: 'rgba(168,213,162,0.7)', fontSize: '0.75rem', letterSpacing: '0.3em' }}>源流</span>
            <div style={{ width: '48px', height: '1px', background: 'rgba(168,213,162,0.4)' }} />
          </div>
          <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 700, color: 'white', marginBottom: '1rem', lineHeight: 1.25 }}>
            Born from Ancient<br /><em className="text-grad">Japanese Ritual</em>
          </h2>
          <p style={{ color: 'rgba(245,240,232,0.6)', fontSize: '1.05rem', lineHeight: 1.7 }}>
            For over a thousand years, matcha has been the soul of Japanese ceremony — a bridge between the earthly and the divine.
          </p>
        </div>
      ),
    },
    {
      align: 'flex-end' as const,
      content: (
        <div style={{ textAlign: 'right', maxWidth: '420px', padding: '0 3rem 0 2rem' }}>
          <span className="tag tag--green" style={{ marginBottom: '1rem', display: 'inline-block' }}>Ceremonial Grade</span>
          <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700, color: 'white', marginBottom: '0.875rem', lineHeight: 1.25 }}>
            Shade-Grown<br />for 4 Weeks
          </h2>
          <p style={{ color: 'rgba(245,240,232,0.6)', fontSize: '0.95rem', lineHeight: 1.7 }}>
            Hand-picked first-flush leaves from the legendary hills of Uji, Kyoto. Shade cultivation amplifies L-theanine and chlorophyll for that signature vivid green.
          </p>
        </div>
      ),
    },
    {
      align: 'center' as const,
      content: (
        <div style={{ textAlign: 'center', maxWidth: '560px', padding: '0 2rem' }}>
          <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700, color: 'white', marginBottom: '0.875rem', lineHeight: 1.25 }}>
            Stone-Ground to<br /><em className="text-grad">Silken Perfection</em>
          </h2>
          <p style={{ color: 'rgba(245,240,232,0.6)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            Each tin ground for up to one hour per 30 grams using granite millstones — preserving every nuance, every note.
          </p>
          <a href="#about" className="btn btn--primary">Discover Our Process</a>
        </div>
      ),
    },
  ];

  return (
    <>
      {overlays.map((ov, i) => (
        <div
          key={i}
          ref={refs[i]}
          style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: ov.align, opacity: 0, transition: 'none', willChange: 'opacity, transform', pointerEvents: 'none' }}
        >
          {ov.content}
        </div>
      ))}
    </>
  );
}
