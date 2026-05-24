import './Footer.css';

const productLinks = [
  'ESD Pink Foam','ESD Boxes & Bins','EPE Foam','Bubble Bags','PP Boxes','Carton & Trolleys',
];
const companyLinks = [
  { href:'#about',      label:'About Us'         },
  { href:'#gallery',    label:'Gallery'          },
  { href:'#industries', label:'Industries'       },
  { href:'#why',        label:'Why Us'           },
  { href:'#feedback',   label:'Customer Reviews' },
  { href:'#contact',    label:'Contact'          },
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          {/* Brand column */}
          <div>
            <div className="foot-logo">SHRI SAI <span>SYSTEMS</span></div>
            <div className="foot-desc">
              Total packing solution — ESD packaging, anti-static foam, PP corrugated boxes &amp;
              protective inserts. Manufactured in Chennai, delivered across India.
            </div>
            <div className="foot-gst">
              <span className="foot-gst-lbl">GSTIN · Govt. of India</span>
              33HZNPS4636B1Z5
            </div>
          </div>

          {/* Products column */}
          <div>
            <div className="foot-col-ttl">// Products</div>
            <ul className="foot-links">
              {productLinks.map((l) => (
                <li key={l}><a href="#products">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <div className="foot-col-ttl">// Company</div>
            <ul className="foot-links">
              {companyLinks.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <div className="foot-col-ttl">// Get in Touch</div>
            <div className="foot-contact-row">
              <strong>Phone</strong><br/>
              +91 9360934945<br/>
              +91 9944057547<br/><br/>
              <strong>Email</strong><br/>
              srisaisystems21@gmail.com<br/><br/>
              <strong>Office</strong><br/>
              Poonamallee, Chennai – 600 056<br/><br/>
              <strong>Factory</strong><br/>
              West Tambaram, Chennai – 600 045
            </div>
          </div>
        </div>

        <div className="foot-bottom">
          <div className="foot-copy">© 2026 SHRI SAI SYSTEMS · TOTAL PACKING SOLUTION · ALL RIGHTS RESERVED</div>
          <div className="foot-tag">ENGINEERED FOAM PROTECTION</div>
        </div>
      </div>
    </footer>
  );
}
