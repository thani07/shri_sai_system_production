import { useEffect, useRef } from 'react';
import './Nav.css';

const links = [
  { href:'#about',      label:'About'     },
  { href:'#products',   label:'Products'  },
  { href:'#gallery',    label:'Gallery'   },
  { href:'#industries', label:'Industries'},
  { href:'#feedback',   label:'Reviews'   },
  { href:'#contact',    label:'Contact'   },
];

export default function Nav() {
  const navRef = useRef(null);

  useEffect(() => {
    const nav = navRef.current;
    const onScroll = () => nav?.classList.toggle('solid', window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav id="nav" ref={navRef}>
      <a href="#hero" className="nav-logo">SHRI SAI <span>SYSTEMS</span></a>

      <ul className="nav-links">
        {links.map((l) => (
          <li key={l.href}><a href={l.href}>{l.label}</a></li>
        ))}
      </ul>

      <a href="tel:+919360934945" className="nav-phone">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
        9360934945
      </a>
    </nav>
  );
}
