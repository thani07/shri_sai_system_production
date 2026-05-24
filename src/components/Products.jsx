import { useEffect, useRef } from 'react';
import { products } from '../data/products.js';
import './Products.css';

export default function Products() {
  const outerRef = useRef(null);
  const trackRef = useRef(null);
  const fillRef  = useRef(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    const fill  = fillRef.current;
    if (!outer || !track) return;

    const update = () => {
      const rect     = outer.getBoundingClientRect();
      const outerH   = outer.offsetHeight;
      const progress = Math.max(0, Math.min(1, (-rect.top) / (outerH - window.innerHeight)));
      const maxTx    = Math.max(0, track.scrollWidth - track.parentElement.offsetWidth);
      track.style.transform = `translateX(${-progress * maxTx}px)`;
      if (fill) fill.style.width = (progress * 100) + '%';

      // 3D tilt per card
      track.querySelectorAll('.pc').forEach((pc) => {
        const r    = pc.getBoundingClientRect();
        const cx   = (r.left + r.right) / 2;
        const dist = (cx - window.innerWidth / 2) / window.innerWidth;
        pc.style.transform = `perspective(900px) rotateY(${dist * -10}deg)`;
      });
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div id="products">
      <div className="products-sticky-outer" ref={outerRef}>
        <div className="products-sticky">
          <div className="products-header">
            <div className="s-eye">// Product Categories</div>
            <h2 className="s-title">SIX <span className="g">CATEGORIES.</span><br/>ONE STOP.</h2>
            <p style={{ fontFamily:'var(--font-mono)', fontSize:'.62rem', color:'var(--white-muted)', letterSpacing:'.15em', marginTop:'.6rem' }}>
              SCROLL TO EXPLORE →
            </p>
          </div>

          <div className="products-track-wrap">
            <div className="products-track" ref={trackRef}>
              {products.map((p, i) => (
                <div key={i} className="pc">
                  <div className="pc-img" style={{ backgroundImage:`url('${p.img}')` }} />
                  <div className="pc-veil" />
                  <div className="pc-border" />
                  <div className="pc-arrow">↗</div>
                  <div className="pc-content">
                    <div className="pc-num">{p.num}</div>
                    <div className="pc-name">{p.name.split('\n').map((line, j) => (
                      <span key={j}>{line}{j === 0 && <br/>}</span>
                    ))}</div>
                    <div className="pc-desc">{p.desc}</div>
                    <div className="pc-items">{p.items}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="products-progress">
            <div className="products-progress-fill" ref={fillRef} style={{ width:'0%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
