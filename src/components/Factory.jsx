import { useRef, useEffect } from 'react';
import './Factory.css';

const cells = [
  {
    id: 'portrait',
    num: '01',
    label: 'Production Floor',
    tag: 'IN-HOUSE MANUFACTURING',
    src:  ['videos/portrait1.mp4', 'videos/industrial1.mp4'],
    quote: null,
  },
  {
    id: 'landscape-a',
    num: '02',
    label: 'Foam Cutting Line',
    tag: 'PRECISION CNC CUTTING',
    src:  ['videos/industrial1.mp4', 'videos/sora.mp4'],
    quote: 'Engineered for <em>zero tolerance.</em>',
  },
  {
    id: 'landscape-b',
    num: '03',
    label: 'Quality Control',
    tag: 'EVERY PIECE INSPECTED',
    src:  ['videos/industrial2.mp4', 'videos/sora.mp4'],
    quote: null,
  },
];

function FactoryCell({ cell }) {
  const vidRef = useRef(null);

  // Pause / resume on viewport visibility to save resources
  useEffect(() => {
    const vid = vidRef.current;
    if (!vid) return;
    const io = new IntersectionObserver(
      ([e]) => { e.isIntersecting ? vid.play().catch(() => {}) : vid.pause(); },
      { threshold: 0.2 }
    );
    io.observe(vid);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`fac-cell fac-cell--${cell.id}`}>
      {/* Video */}
      <video
        ref={vidRef}
        className="fac-cell__video"
        autoPlay
        muted
        loop
        playsInline
      >
        {cell.src.map((s) => <source key={s} src={s} type="video/mp4" />)}
      </video>

      {/* Cinematic veil */}
      <div className="fac-cell__veil" />

      {/* Top gold accent line */}
      <div className="fac-cell__top-line" />

      {/* Film-grain noise overlay */}
      <div className="fac-cell__grain" />

      {/* Number badge */}
      <div className="fac-cell__num">{cell.num}</div>

      {/* Category tag (top right) */}
      <div className="fac-cell__tag">{cell.tag}</div>

      {/* Quote overlay (landscape only) */}
      {cell.quote && (
        <div
          className="fac-cell__quote"
          dangerouslySetInnerHTML={{ __html: cell.quote }}
        />
      )}

      {/* Bottom info bar */}
      <div className="fac-cell__bar">
        <div className="fac-cell__bar-pulse">
          <span className="fac-cell__pulse-dot" />
          LIVE
        </div>
        <div className="fac-cell__label">{cell.label}</div>
      </div>

      {/* Hover gold border */}
      <div className="fac-cell__border" />
    </div>
  );
}

export default function Factory() {
  return (
    <section id="factory">
      <div className="wrap">
        {/* Section header */}
        <div className="fac-header rv">
          <div className="s-eye">// Inside the Factory</div>
          <h2 className="s-title">
            WHERE EVERY<br/><span className="g">PIECE</span> IS BORN.
          </h2>
          <p className="s-sub rv d2">
            From design to delivery — every product is engineered, cut and
            quality-checked at our West Tambaram facility.
          </p>
        </div>

        {/* Cinematic grid */}
        <div className="fac-grid rv d3">
          {cells.map((cell) => (
            <FactoryCell key={cell.id} cell={cell} />
          ))}
        </div>

        {/* Footer strip */}
        <div className="fac-footer rv d4">
          <span className="fac-footer__label">West Tambaram · Chennai</span>
          <span className="fac-footer__sep">◆</span>
          <span className="fac-footer__label">In-House Manufacturing</span>
          <span className="fac-footer__sep">◆</span>
          <span className="fac-footer__label">12+ Years of Precision</span>
        </div>
      </div>
    </section>
  );
}
