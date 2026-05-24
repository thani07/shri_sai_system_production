import { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero() {
  const vidRef = useRef(null);

  useEffect(() => {
    const vid = vidRef.current;
    const onScroll = () => {
      const y = window.scrollY;
      if (vid && y < window.innerHeight * 1.5)
        vid.style.transform = `translateY(${y * 0.25}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="hero">
      <video id="hero-vid" ref={vidRef} autoPlay muted loop playsInline>
        <source src="videos/hero.mp4"  type="video/mp4"/>
        <source src="videos/sora.mp4"  type="video/mp4"/>
      </video>
      <div className="hero-veil" />
      <div className="hero-grid" />

      <div className="hero-wrap">
        {/* ── Left column ── */}
        <div>
          <div className="hero-eyebrow">Total Packing Solution</div>

          <h1 className="hero-h1">
            <span className="line"><span className="word w1">TOTAL</span></span>
            <span className="line"><span className="word w2 gold">PACKING</span></span>
            <span className="line"><span className="word w3">SOLUTION</span></span>
          </h1>

          <p className="hero-sub">
            Custom-engineered ESD packaging, anti-static foam, corrugated PP boxes and protective
            packaging solutions for India's electronics, automotive and industrial manufacturing.
          </p>

          <div className="hero-tags">
            {['ESD Packaging','Anti-Static Foam','PP Corrugated Boxes','Custom Inserts','Made in Chennai'].map((t) => (
              <span key={t} className="hero-tag">{t}</span>
            ))}
          </div>

          <div className="hero-btns">
            <a href="#products" className="btn-gold">
              View Products
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#contact" className="btn-outline">
              Request Quote
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* ── Contact card ── */}
        <div className="hero-card">
          <div className="hero-card-title">// GET IN TOUCH</div>

          <div className="hcc-row">
            <div className="hcc-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div>
              <div className="hcc-lbl">Phone</div>
              <div className="hcc-val">
                <a href="tel:+919360934945">+91 9360934945</a>
                &nbsp;·&nbsp;
                <a href="tel:+919944057547">+91 9944057547</a>
              </div>
            </div>
          </div>

          <div className="hcc-row">
            <div className="hcc-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div>
              <div className="hcc-lbl">Email</div>
              <div className="hcc-val">
                <a href="mailto:srisaisystems21@gmail.com">srisaisystems21@gmail.com</a>
              </div>
            </div>
          </div>

          <div className="hcc-row">
            <div className="hcc-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div>
              <div className="hcc-lbl">Office &amp; Factory</div>
              <div className="hcc-val">Poonamallee &amp; West Tambaram,<br/>Chennai, Tamil Nadu</div>
            </div>
          </div>

          <div className="hcc-divider" />
          <div className="hcc-gst">
            <span className="hcc-gst-lbl">GSTIN</span>
            33HZNPS4636B1Z5
          </div>
        </div>
      </div>

      <div className="scroll-cue">
        <div className="scroll-cue-line" />
        <span className="scroll-cue-txt">Scroll</span>
      </div>
    </section>
  );
}
