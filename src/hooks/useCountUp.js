import { useEffect } from 'react';

export function useCountUp() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !e.target.dataset.done) {
            e.target.dataset.done = '1';
            const tgt = +e.target.dataset.t;
            const dur = 1800;
            const start = performance.now();
            const step = (now) => {
              const p = Math.min((now - start) / dur, 1);
              const ease = 1 - Math.pow(1 - p, 3);
              e.target.textContent = Math.round(ease * tgt);
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll('.cu').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
