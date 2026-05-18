'use client';

import { useState } from 'react';

export default function FooterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    setContactForm({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    { name: 'Instagram', icon: '📸', href: '#', handle: '@macha.official' },
    { name: 'TikTok', icon: '🎵', href: '#', handle: '@macha.tea' },
    { name: 'Pinterest', icon: '📌', href: '#', handle: '@macha.ritual' },
    { name: 'YouTube', icon: '▶️', href: '#', handle: 'MACHA Journal' },
  ];

  const faqs = [
    {
      q: 'What makes ceremonial grade different from culinary grade?',
      a: 'Ceremonial grade uses first-flush leaves, hand-sorted and stone-milled for drinking straight. Culinary grade is more robust, ideal for cooking and lattes.',
    },
    {
      q: 'How should I store matcha?',
      a: 'Keep your tin sealed, refrigerated, and away from light and odours. Consume within 30 days of opening for peak flavour.',
    },
    {
      q: 'Do you ship internationally?',
      a: 'Yes — we ship to 45+ countries with nitrogen-sealed, temperature-protected packaging to ensure freshness on arrival.',
    },
    {
      q: 'What water temperature should I use?',
      a: 'Always use 70-80°C water. Boiling water destroys the delicate amino acids responsible for matcha\'s signature sweetness.',
    },
  ];

  return (
    <footer
      id="footer"
      className="relative"
      style={{ background: 'linear-gradient(180deg, var(--bg-dark) 0%, #060d06 100%)' }}
      aria-label="Footer"
    >
      {/* Top decorative border */}
      <div className="section-divider" aria-hidden="true" />

      {/* Contact Section */}
      <section id="contact" className="section-padding" aria-labelledby="contact-heading">
        <div className="container-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact form */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="deco-line" />
                <span className="font-japanese text-[rgba(168,213,162,0.6)] text-sm tracking-[4px]">連絡</span>
              </div>
              <h2 id="contact-heading" className="text-4xl md:text-5xl font-bold text-white mb-4">
                Get in Touch
              </h2>
              <p className="text-[rgba(245,240,232,0.5)] mb-8 leading-relaxed">
                Questions about our matcha? Want to stock MACHA in your café or restaurant? 
                We'd love to hear from you.
              </p>

              {contactSent ? (
                <div className="glass-card-green p-8 text-center rounded-2xl">
                  <div className="text-4xl mb-3">🍵</div>
                  <h3 className="text-white font-bold text-xl mb-2">Message Received</h3>
                  <p className="text-[rgba(245,240,232,0.55)] text-sm">
                    We'll respond within one business day. Arigatō!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContact} className="space-y-4" aria-label="Contact form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs text-[rgba(245,240,232,0.4)] tracking-wider uppercase mb-2">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        className="form-input"
                        placeholder="Yuki Tanaka"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs text-[rgba(245,240,232,0.4)] tracking-wider uppercase mb-2">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className="form-input"
                        placeholder="hello@yourdomain.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs text-[rgba(245,240,232,0.4)] tracking-wider uppercase mb-2">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      className="form-input resize-none"
                      placeholder="Tell us about your enquiry..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      required
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full" id="contact-submit">
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Social + Newsletter */}
            <div className="space-y-10">
              {/* Social Links */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6">Follow the Journey</h3>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      className="glass-card p-4 flex items-center gap-3 hover:border-[rgba(74,124,89,0.3)] transition-all duration-300 group"
                      aria-label={`Follow us on ${social.name}`}
                    >
                      <span className="text-2xl">{social.icon}</span>
                      <div>
                        <p className="text-white text-sm font-medium group-hover:text-[#a8d5a2] transition-colors">{social.name}</p>
                        <p className="text-[rgba(245,240,232,0.35)] text-xs">{social.handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="glass-card-green p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-white mb-2">Join the Inner Circle</h3>
                <p className="text-[rgba(245,240,232,0.5)] text-sm mb-5 leading-relaxed">
                  Early access to limited harvests, seasonal recipes, and a 15% welcome discount.
                </p>
                {submitted ? (
                  <div className="text-center py-4">
                    <span className="text-2xl">🎋</span>
                    <p className="text-[#a8d5a2] text-sm mt-2 font-medium">You're in! Welcome to MACHA.</p>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletter} className="flex gap-2" aria-label="Newsletter signup">
                    <input
                      type="email"
                      id="newsletter-email"
                      className="form-input flex-1"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <button type="submit" className="btn-primary flex-shrink-0 px-6" id="newsletter-submit">
                      Join
                    </button>
                  </form>
                )}
              </div>

              {/* Certifications */}
              <div className="flex flex-wrap gap-3">
                {['🌿 100% Organic', '🔬 Lab Tested', '🚢 Ships Worldwide', '♻️ Eco Packaging'].map((cert) => (
                  <span key={cert} className="tag tag-green text-[10px]">{cert}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="pb-20" aria-labelledby="faq-heading">
        <div className="container-center" style={{maxWidth:"56rem"}}>
          <h2 id="faq-heading" className="text-3xl font-bold text-white mb-10 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FaqItem key={i} question={faq.q} answer={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* Bottom footer */}
      <div className="py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div
              className="text-2xl font-bold tracking-[6px] text-gradient mb-1"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              MACHA
            </div>
            <p className="text-[rgba(245,240,232,0.3)] text-xs tracking-wider">
              Pure Ceremonial Matcha · Est. 2020
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs text-[rgba(245,240,232,0.35)] tracking-wider">
            {['Shipping Policy', 'Returns', 'Privacy Policy', 'Terms of Service', 'Wholesale'].map((link) => (
              <a key={link} href="#" className="hover:text-[#a8d5a2] transition-colors">
                {link}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-[rgba(245,240,232,0.2)] text-xs">
            © 2025 MACHA. All rights reserved.
          </p>
        </div>
      </div>

      {/* Final Japanese closing */}
      <div className="text-center pb-8">
        <p className="font-japanese text-[rgba(168,213,162,0.15)] text-2xl tracking-[8px]">
          一期一会
        </p>
        <p className="text-[rgba(245,240,232,0.1)] text-[10px] tracking-widest mt-1">
          "One Time, One Meeting" — Treasure each moment
        </p>
      </div>
    </footer>
  );
}

function FaqItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="glass-card overflow-hidden">
      <button
        className="w-full flex items-start justify-between p-5 text-left group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        id={`faq-${index}`}
      >
        <span className="text-white text-sm font-medium pr-4 group-hover:text-[#a8d5a2] transition-colors leading-snug">
          {question}
        </span>
        <span
          className="text-[#7db87a] flex-shrink-0 mt-0.5 transition-transform duration-300"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <line x1="8" y1="0" x2="8" y2="16" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="0" y1="8" x2="16" y2="8" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-[rgba(245,240,232,0.5)] text-sm leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}



