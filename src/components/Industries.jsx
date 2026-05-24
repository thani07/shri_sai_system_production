import { industries } from '../data/industries.js';
import './Industries.css';

export default function Industries() {
  return (
    <section id="industries">
      <div className="wrap">
        <div className="rv">
          <div className="s-eye">// Industries Served</div>
          <h2 className="s-title">BUILT FOR<br/>EVERY <span className="g">SECTOR</span>.</h2>
        </div>

        <div className="ind-grid">
          {industries.map((ind, i) => (
            <div key={ind.name} className={`ind-card rv3 d${i + 1}`}>
              <div className="ind-bg" style={{ background: ind.bg, color: ind.iconColor }}>{ind.icon}</div>
              <div className="ind-veil" />
              <div className="ind-content">
                <div className="ind-num">{ind.num}</div>
                <div className="ind-name">{ind.name}</div>
                <div className="ind-desc">{ind.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
