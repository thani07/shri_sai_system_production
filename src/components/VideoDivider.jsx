import { useEffect, useRef } from 'react';
import './VideoDivider.css';

export default function VideoDivider({ src1, src2 = 'videos/sora.mp4', quote }) {
  const wrapRef = useRef(null);
  const vidRef  = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const vid  = vidRef.current;
    if (!wrap || !vid) return;
    const onScroll = () => {
      const r   = wrap.getBoundingClientRect();
      const mid = r.top + r.height / 2 - window.innerHeight / 2;
      vid.style.transform = `scale(1.08) translateY(${mid * 0.08}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="vdiv" ref={wrapRef}>
      <video ref={vidRef} autoPlay muted loop playsInline>
        <source src={src1} type="video/mp4"/>
        <source src={src2} type="video/mp4"/>
      </video>
      <div className="vdiv-veil" />
      <div className="vdiv-text">
        <div className="vdiv-quote rv" dangerouslySetInnerHTML={{ __html: quote }} />
      </div>
    </div>
  );
}
