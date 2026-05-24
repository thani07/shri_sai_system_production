import { useEffect } from 'react';
import './Lightbox.css';

export default function Lightbox({ items, index, onClose, onNav }) {
  const item = items[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape')      onClose();
      if (e.key === 'ArrowLeft')   onNav(-1);
      if (e.key === 'ArrowRight')  onNav(1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, onNav]);

  if (!item) return null;

  return (
    <div className="lb-bg open" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="lb-box">
        <button className="lb-close" onClick={onClose}>✕</button>
        <button className="lb-nav prev" onClick={() => onNav(-1)}>‹</button>
        <button className="lb-nav next" onClick={() => onNav(1)}>›</button>

        <div className="lb-img" style={{ backgroundImage:`url('${item.img}')` }} />

        <div className="lb-info">
          <div className="lb-cat">// {item.cat.toUpperCase().replace('-', ' ')}</div>
          <div className="lb-title">{item.title}</div>
          <div className="lb-desc">{item.desc}</div>
          <div className="lb-specs">
            <div className="lb-spec-row">
              <span className="lb-spec-lbl">Specs</span>
              <span className="lb-spec-val">{item.spec}</span>
            </div>
            <div className="lb-spec-row">
              <span className="lb-spec-lbl">Customizable</span>
              <span className="lb-spec-val" style={{ color:'var(--white)' }}>ANY SIZE · ANY QTY</span>
            </div>
            <div className="lb-spec-row">
              <span className="lb-spec-lbl">Lead Time</span>
              <span className="lb-spec-val" style={{ color:'var(--white)' }}>5–7 DAYS</span>
            </div>
          </div>
          <div className="lb-counter">
            {String(index + 1).padStart(2,'0')} / {String(items.length).padStart(2,'0')}
          </div>
        </div>
      </div>
    </div>
  );
}
