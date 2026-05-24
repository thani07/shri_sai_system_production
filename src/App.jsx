import { useEffect } from 'react';
import Cursor         from './components/Cursor.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Nav            from './components/Nav.jsx';
import Hero           from './components/Hero.jsx';
import Stats          from './components/Stats.jsx';
import About          from './components/About.jsx';
import VideoDivider   from './components/VideoDivider.jsx';
import Products       from './components/Products.jsx';
import Gallery        from './components/Gallery.jsx';
import Industries     from './components/Industries.jsx';
import Why            from './components/Why.jsx';
import Factory        from './components/Factory.jsx';
import Feedback       from './components/Feedback.jsx';
import Contact        from './components/Contact.jsx';
import Footer         from './components/Footer.jsx';
import { useReveal }  from './hooks/useReveal.js';
import { useCountUp } from './hooks/useCountUp.js';

// 3D tilt for ind-card / why-card
function useTilt() {
  useEffect(() => {
    const attach = () => {
      document.querySelectorAll('.ind-card,.why-card').forEach((card) => {
        if (card.dataset.tilt) return;
        card.dataset.tilt = '1';
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width  - 0.5;
          const y = (e.clientY - r.top)  / r.height - 0.5;
          card.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 6}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
          card.style.transition = 'transform .4s ease';
          setTimeout(() => (card.style.transition = 'transform .18s ease'), 400);
        });
        card.addEventListener('mouseenter', () => (card.style.transition = 'transform .18s ease'));
      });
    };
    attach();
    const mo = new MutationObserver(attach);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  useCountUp();
  useTilt();

  return (
    <>
      <Cursor />
      <ScrollProgress />
      <Nav />

      <main>
        <Hero />
        <Stats />
        <About />

        <VideoDivider
          src1="videos/industrial1.mp4"
          quote="Engineered for <span class='g'>protection.</span><br/>Manufactured for scale."
        />

        <Products />
        <Gallery />
        <Industries />
        <Why />

        <VideoDivider
          src1="videos/industrial2.mp4"
          quote="Zero damage.<br/><span class='g'>Zero</span> compromise."
        />

        <Factory />
        <Feedback />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
