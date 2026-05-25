import { useState, useRef } from 'react';
import './Contact.css';

// ─────────────────────────────────────────────────────────────────────────────
//  Brevo (Sendinblue) — free 300 emails/day, no backend needed
//  Setup steps (5 minutes):
//  1. Sign up at https://app.brevo.com  (free)
//  2. Go to  Settings → SMTP & API → API Keys → Create a new API key
//     (name it "Website Enquiry", select "Transactional emails" permission only)
//  3. Paste your API key below
//  4. Go to  Senders & Domains → Add & verify srisaisystems21@gmail.com
//     (Brevo will send a verification email — click the link)
// ─────────────────────────────────────────────────────────────────────────────
const BREVO_API_KEY     = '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'; 
         // e.g. 'xkeysib-abc123...'
const OWNER_EMAIL       = 'srisaisystems21@gmail.com';
const SENDER_EMAIL      = 'srisaisystems21@gmail.com';   // must be verified in Brevo
const SENDER_NAME       = 'Shri Sai Systems Website';

const categories = [
  'ESD Pink Foam Inserts','ESD Boxes & Bins','EPE Foam Packaging',
  'Bubble Bags & Pouches','PP Corrugated Boxes','Carton Boxes & Trolleys','Custom Solution',
];

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const fd = new FormData(formRef.current);
    const name     = fd.get('from_name');
    const phone    = fd.get('from_phone');
    const email    = fd.get('from_email') || 'Not provided';
    const category = fd.get('product_category') || 'Not specified';
    const quantity = fd.get('quantity') || 'Not specified';
    const message  = fd.get('message');

    const body = {
      // Brevo requires sender to be a verified email — owner's email is used here
      sender:  { name: name, email: SENDER_EMAIL },
      // Owner receives the email
      to:      [{ email: OWNER_EMAIL, name: 'Shri Sai Systems' }],
      cc:      [{ email: 'appuchin06@gmail.com', name: 'Appuchin' }],
      // ReplyTo = customer's email — so when owner hits Reply it goes to the customer
      replyTo: email !== 'Not provided' ? { email: email, name: name } : undefined,
      subject: `New Enquiry from ${name} — ${phone}`,
      htmlContent: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;background:#0a0a0a;color:#ffffff;padding:32px;border-top:3px solid #FFD700;">
          <h2 style="color:#FFD700;margin:0 0 24px;font-size:20px;letter-spacing:2px;">NEW WEBSITE ENQUIRY</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#bcbcbc;font-size:13px;width:140px;">Name</td>      <td style="padding:8px 0;font-size:14px;">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#bcbcbc;font-size:13px;">Phone</td>     <td style="padding:8px 0;font-size:14px;">${phone}</td></tr>
            <tr><td style="padding:8px 0;color:#bcbcbc;font-size:13px;">Email</td>     <td style="padding:8px 0;font-size:14px;">${email}</td></tr>
            <tr><td style="padding:8px 0;color:#bcbcbc;font-size:13px;">Category</td>  <td style="padding:8px 0;font-size:14px;">${category}</td></tr>
            <tr><td style="padding:8px 0;color:#bcbcbc;font-size:13px;">Quantity</td>  <td style="padding:8px 0;font-size:14px;">${quantity}</td></tr>
          </table>
          <div style="margin-top:20px;padding:16px;background:#141414;border-left:3px solid #FFD700;">
            <p style="color:#bcbcbc;font-size:12px;margin:0 0 8px;letter-spacing:1px;">REQUIREMENT</p>
            <p style="font-size:14px;line-height:1.7;margin:0;">${message.replace(/\n/g,'<br/>')}</p>
          </div>
          <p style="margin-top:24px;font-size:11px;color:#666;border-top:1px solid #222;padding-top:16px;">Sent from shrisaisystems.com enquiry form</p>
        </div>
      `,
    };

    try {
      const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method:  'POST',
        headers: { 'api-key': BREVO_API_KEY, 'Content-Type': 'application/json' },
        body:    JSON.stringify(body),
      });

      if (!res.ok) throw new Error(`Brevo ${res.status}`);
      setStatus('success');
      formRef.current.reset();
    } catch (err) {
      console.error('Brevo error:', err);
      setStatus('error');
    }
  };

  const btnLabel = {
    idle:    'Send Enquiry →',
    sending: 'Sending…',
    success: '✓ Enquiry Sent — We\'ll Call Back Shortly',
    error:   '✗ Failed — Please Call Us Directly',
  }[status];

  const btnStyle = {
    success: { background: '#B8860B' },
    error:   { background: '#7a1a1a' },
  }[status] ?? {};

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
              <form className="con-form" ref={formRef} onSubmit={handleSubmit}>

                <div className="con-row">
                  <div className="con-f">
                    <span className="con-f-lbl">Name *</span>
                    <input name="from_name" type="text" placeholder="Full Name" required disabled={status === 'sending'} />
                  </div>
                  <div className="con-f">
                    <span className="con-f-lbl">Phone *</span>
                    <input name="from_phone" type="tel" placeholder="+91 00000 00000" required disabled={status === 'sending'} />
                  </div>
                </div>

                <div className="con-row">
                  <div className="con-f">
                    <span className="con-f-lbl">Email</span>
                    <input name="from_email" type="email" placeholder="your@email.com" disabled={status === 'sending'} />
                  </div>
                  <div className="con-f">
                    <span className="con-f-lbl">Product Category</span>
                    <select name="product_category" disabled={status === 'sending'}>
                      <option value="">Select Category</option>
                      {categories.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                {/* Quantity — optional */}
                <div className="con-f con-f-full">
                  <span className="con-f-lbl">
                    Quantity <span className="con-f-optional">(Optional)</span>
                  </span>
                  <input name="quantity" type="text" placeholder="e.g. 500 units / month" disabled={status === 'sending'} />
                </div>

                <div className="con-f con-f-full">
                  <span className="con-f-lbl">Your Requirement *</span>
                  <textarea name="message" placeholder="Tell us about your product, dimensions, or send a brief..." required disabled={status === 'sending'} />
                </div>

                <button
                  type="submit"
                  className="con-submit"
                  disabled={status === 'sending' || status === 'success'}
                  style={btnStyle}
                >
                  {btnLabel}
                </button>

              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
