import './About.css';

const features = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>,
    text: <><strong>GST Registered</strong> — Govt. of India Form GST REG-06 · GSTIN 33HZNPS4636B1Z5</>,
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    text: <><strong>Office &amp; Factory in Chennai</strong> — Poonamallee office, West Tambaram factory</>,
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    text: <><strong>Fast Lead Times</strong> — In-house manufacturing for custom orders</>,
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    text: <><strong>Trusted by 500+ Customers</strong> — Repeat orders from leading manufacturers</>,
  },
];

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about-grid">

          <div className="about-text rvl">
            <div className="s-eye">// About Us</div>
            <h2 className="s-title">A <span className="g">TOTAL</span><br/>PACKING<br/>PARTNER</h2>
            <p>Shri Sai Systems is a Chennai-based manufacturer and supplier of complete ESD and protective packaging solutions, serving electronics, automotive, medical and industrial customers across South India.</p>
            <p>From anti-static bubble bags and custom-cut foam inserts to corrugated PP bins and ESD trolleys — we design, manufacture and deliver packaging that protects what matters.</p>

            <div className="about-features">
              {features.map((f, i) => (
                <div key={i} className="about-feat">
                  <div className="about-feat-ico">{f.icon}</div>
                  <div className="about-feat-text">{f.text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-visual rvr">
            <div className="about-visual-img" style={{ backgroundImage:"url('images/foam-pink-4.jpg')" }} />
            <div className="about-gst-tag">
              <span className="about-gst-tag-lbl">GSTIN</span>
              33HZNPS4636B1Z5
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
