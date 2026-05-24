import { useState } from 'react';
import { testimonials } from '../data/testimonials.js';
import './Feedback.css';

function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(null);
  const display = hover ?? value;
  return (
    <div className="fb-rating" id="rating">
      {[1,2,3,4,5].map((r) => (
        <span
          key={r}
          className={`fb-rating-star${display >= r ? ' on' : ''}`}
          data-r={r}
          onClick={() => onChange(r)}
          onMouseEnter={() => setHover(r)}
          onMouseLeave={() => setHover(null)}
        >★</span>
      ))}
    </div>
  );
}

export default function Feedback() {
  const [rating, setRating]     = useState(5);
  const [btnText, setBtnText]   = useState('Submit Review →');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setBtnText('Sending…');
    setTimeout(() => {
      setBtnText('✓ Thank You — Review Submitted');
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="feedback">
      <div className="wrap">
        <div className="rv">
          <div className="s-eye">// Customer Reviews</div>
          <h2 className="s-title">WHAT OUR<br/><span className="g">CUSTOMERS</span><br/>ARE SAYING.</h2>
          <p className="s-sub rv d2">Honest reviews from manufacturers we've been packaging for since day one.</p>
        </div>

        <div className="fb-grid">
          {/* Testimonials */}
          <div className="fb-testimonials">
            {testimonials.map((t, i) => (
              <div key={i} className={`fb-card rv3 d${i + 1}`}>
                <div className="fb-stars">{'★ ★ ★ ★ ★'.repeat(1)}</div>
                <div className="fb-quote-ico">"</div>
                <div className="fb-text">{t.text}</div>
                <div className="fb-author">
                  <div className="fb-author-avatar">{t.avatar}</div>
                  <div>
                    <div className="fb-author-name">{t.name}</div>
                    <div className="fb-author-co">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Feedback form */}
          <div className="fb-form-wrap rvr">
            <div className="fb-form-title">SHARE YOUR EXPERIENCE</div>
            <div className="fb-form-sub">
              Your feedback helps us improve and helps other buyers make confident decisions.
              Tell us how we did.
            </div>
            <form className="fb-form" onSubmit={handleSubmit}>
              <div className="fb-form-field">
                <span className="fb-form-lbl">Your Name *</span>
                <input type="text" placeholder="Full Name" required />
              </div>
              <div className="fb-form-field">
                <span className="fb-form-lbl">Company</span>
                <input type="text" placeholder="Company Name" />
              </div>
              <div className="fb-form-field">
                <span className="fb-form-lbl">Email</span>
                <input type="email" placeholder="your@email.com" />
              </div>
              <div className="fb-rating-row">
                <span className="fb-rating-lbl">Rate Us</span>
                <StarRating value={rating} onChange={setRating} />
              </div>
              <div className="fb-form-field">
                <span className="fb-form-lbl">Your Feedback *</span>
                <textarea placeholder="Tell us about your experience..." required />
              </div>
              <button
                type="submit"
                className="fb-form-submit"
                style={submitted ? { background:'#B8860B' } : undefined}
              >
                {btnText}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
