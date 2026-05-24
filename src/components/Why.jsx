import { whyCards } from '../data/industries.js';
import './Why.css';

export default function Why() {
  return (
    <section id="why">
      <div className="wrap">
        <div className="rv">
          <div className="s-eye">// Why Shri Sai Systems</div>
          <h2 className="s-title">FOUR REASONS<br/>CUSTOMERS <span className="g">STAY.</span></h2>
        </div>

        <div className="why-grid">
          {whyCards.map((card, i) => (
            <div key={card.num} className={`why-card rv3 d${i + 1}`}>
              <div className="why-num">{card.num}</div>
              <div className="why-title">{card.title}</div>
              <div className="why-text">{card.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
