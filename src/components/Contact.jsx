import { useState } from 'react';
import './Contact.css';

const categories = [
  'ESD Pink Foam Inserts','ESD Boxes & Bins','EPE Foam Packaging',
  'Bubble Bags & Pouches','PP Corrugated Boxes','Carton Boxes & Trolleys','Custom Solution',
];

export default function Contact() {
  const [btnText, setBtnText]   = useState('Send Enquiry →');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setBtnText('Sending…');
    setTimeout(() => {
      setBtnText("✓ Enquiry Received — We'll Call Back");
      setSubmitted(true);
    }, 1400);
  };

  return (
    <section id="contact">
      <div className="wrap">
        <div className="rv">
          <div className="s-eye">// Get in Touch</div>
          <h2 className="s-title">LET'S TALK<br/><span className="g">PACKAGING.</span></h2>
          <p className="s-sub rv d2">
            Send us your product specs, photo or sample — we'll respond with a quote within 24 hours.
          </p>
        </div>

        <div className="con-grid">
          {/* Left — info */}
          <div className="rvl">
            <div className="con-info-row">
              <div className="con-info-block">
                <div className="con-info-ttl">// Phone</div>
                <div className="con-info-val">
                  <a href="tel:+919360934945">+91 9360934945</a><br/>
                  <a href="tel:+919944057547">+91 9944057547</a>
                </div>
              </div>
              <div className="con-info-block">
                <div className="con-info-ttl">// Email</div>
                <div className="con-info-val">
                  <a href="mailto:srisaisystems21@gmail.com">srisaisystems21@<br/>gmail.com</a>
                </div>
              </div>
            </div>

            <div className="con-addresses">
              <div className="con-addr">
                <div className="con-addr-ttl">// Office</div>
                <div className="con-addr-val">No. 6, Amman Koil Street,<br/>Kumananchavadi,<br/>Poonamallee,<br/>Chennai – 600 056</div>
              </div>
              <div className="con-addr">
                <div className="con-addr-ttl">// Factory</div>
                <div className="con-addr-val">No. 2/4, Burma Colony,<br/>Thiruneermalai Road,<br/>West Tambaram,<br/>Chennai – 600 045</div>
              </div>
            </div>

            <div className="con-info-block" style={{ marginTop:'2px' }}>
              <div className="con-info-ttl">// GSTIN — Govt. of India</div>
              <div className="con-info-val" style={{ fontFamily:'var(--font-mono)', letterSpacing:'.1em', color:'var(--gold)' }}>
                33HZNPS4636B1Z5
              </div>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:'.55rem', letterSpacing:'.18em', color:'var(--white-muted)', textTransform:'uppercase', marginTop:'.5rem' }}>
                Form GST REG-06 · Rule 10(1)
              </div>
            </div>
          </div>

          {/* Right — enquiry form */}
          <div className="con-form-side rvr">
            <div className="con-form-card">
              <div className="con-form-title">SEND AN ENQUIRY</div>
              <form className="con-form" onSubmit={handleSubmit}>
                <div className="con-row">
                  <div className="con-f">
                    <span className="con-f-lbl">Name *</span>
                    <input type="text" placeholder="Full Name" required />
                  </div>
                  <div className="con-f">
                    <span className="con-f-lbl">Phone *</span>
                    <input type="tel" placeholder="+91 00000 00000" required />
                  </div>
                </div>
                <div className="con-row">
                  <div className="con-f">
                    <span className="con-f-lbl">Email</span>
                    <input type="email" placeholder="your@email.com" />
                  </div>
                  <div className="con-f">
                    <span className="con-f-lbl">Product Category</span>
                    <select>
                      <option value="">Select Category</option>
                      {categories.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="con-f con-f-full">
                  <span className="con-f-lbl">Quantity</span>
                  <input type="text" placeholder="e.g. 500 units / month" />
                </div>
                <div className="con-f con-f-full">
                  <span className="con-f-lbl">Your Requirement *</span>
                  <textarea placeholder="Tell us about your product, dimensions, or send a brief..." required />
                </div>
                <button
                  type="submit"
                  className="con-submit"
                  style={submitted ? { background:'#B8860B' } : undefined}
                >
                  {btnText}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
