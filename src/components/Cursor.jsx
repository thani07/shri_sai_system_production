import { useEffect, useRef } from 'react';
import './Cursor.css';

export default function Cursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top  = my + 'px';
    };
    document.addEventListener('mousemove', onMove);

    let rafId;
    const animRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      rafId = requestAnimationFrame(animRing);
    };
    rafId = requestAnimationFrame(animRing);

    const hoverEls = 'a,button,.pc,.ind-card,.gi,.gal-chip,.gi-expand,.lb-close,.lb-nav,.why-card,.fb-card,.fb-rating-star';
    const addBig   = () => ring.classList.add('big');
    const remBig   = () => ring.classList.remove('big');

    const attachHover = () => {
      document.querySelectorAll(hoverEls).forEach((el) => {
        el.addEventListener('mouseenter', addBig);
        el.addEventListener('mouseleave', remBig);
      });
    };
    attachHover();

    // Re-attach on DOM mutations (dynamic content)
    const mo = new MutationObserver(attachHover);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
      mo.disconnect();
    };
  }, []);

  return (
    <>
      <div id="c-dot"  ref={dotRef}  />
      <div id="c-ring" ref={ringRef} />
    </>
  );
}
