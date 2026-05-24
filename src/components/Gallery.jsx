import { useState, useCallback } from 'react';
import { galleryItems, filterChips, marqueeItems } from '../data/gallery.js';
import Lightbox from './Lightbox.jsx';
import './Gallery.css';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lbIndex, setLbIndex]           = useState(null);

  const visible = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter((g) => g.cat === activeFilter);

  const openLb  = useCallback((i) => setLbIndex(i), []);
  const closeLb = useCallback(() => setLbIndex(null), []);
  const navLb   = useCallback((dir) => {
    setLbIndex((prev) => (prev + dir + visible.length) % visible.length);
  }, [visible.length]);

  // 3D tilt
  const onMove = (e, el) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    const img = el.querySelector('.gi-img');
    if (img) img.style.transform = `scale(1.1) translate(${x * -8}px,${y * -8}px)`;
    el.style.transform = `perspective(1200px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg) translateY(-3px)`;
  };
  const onLeave = (el) => {
    const img = el.querySelector('.gi-img');
    if (img) img.style.transform = '';
    el.style.transform = '';
  };

  const allMarquee = [...marqueeItems, ...marqueeItems];

  return (
    <section id="gallery">
      <div className="wrap">
        <div className="rv">
          <div className="s-eye">// Product Catalog</div>
          <h2 className="s-title">EXPLORE THE<br/><span className="g">CATALOG.</span></h2>
          <p className="s-sub rv d2">
            Every piece below is manufactured in-house and shipped to customers across India.
            Filter by category, click any image to inspect detail.
          </p>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="gal-marquee rv">
        <div className="gal-marquee-track">
          {allMarquee.map((item, i) => (
            <span key={i} className="gal-marquee-item">{item}</span>
          ))}
        </div>
      </div>

      {/* Filter chips */}
      <div className="gal-filters rv">
        {filterChips.map((chip) => (
          <button
            key={chip.id}
            className={`gal-chip${activeFilter === chip.id ? ' on' : ''}`}
            onClick={() => setActiveFilter(chip.id)}
          >
            {chip.label} <span className="gal-chip-count">{chip.count}</span>
          </button>
        ))}
      </div>

      {/* Bento grid */}
      <div className="gal-bento">
        {galleryItems.map((item, i) => {
          const visIdx = visible.indexOf(item);
          const isDim  = activeFilter !== 'all' && item.cat !== activeFilter;
          return (
            <div
              key={i}
              className={`gi${isDim ? ' dim' : ''}`}
              data-size={item.size || undefined}
              onClick={() => !isDim && visIdx >= 0 && openLb(visIdx)}
              onMouseMove={(e) => onMove(e, e.currentTarget)}
              onMouseLeave={(e) => onLeave(e.currentTarget)}
            >
              <div className="gi-img" style={{ backgroundImage:`url('${item.img}')` }} />
              <div className="gi-overlay" />
              <div className="gi-border" />
              <div className="gi-cat">{item.catLabel}</div>
              <button className="gi-expand" onClick={(e) => { e.stopPropagation(); !isDim && visIdx >= 0 && openLb(visIdx); }}>↗</button>
              <div className="gi-info">
                <div className="gi-title">{item.infoTitle}</div>
                <div className="gi-spec">{item.infoSpec}</div>
              </div>
            </div>
          );
        })}
      </div>

      {lbIndex !== null && (
        <Lightbox items={visible} index={lbIndex} onClose={closeLb} onNav={navLb} />
      )}
    </section>
  );
}
