import { useState, useEffect } from 'react';

export default function Preloader({ onComplete }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const t1 = setTimeout(() => setDone(true), 1800);
    const t2 = setTimeout(() => { document.body.style.overflow = ''; onComplete(); }, 2600);
    return () => { document.body.style.overflow = ''; clearTimeout(t1); clearTimeout(t2); };
  }, [onComplete]);

  return (
    <div className={`preloader ${done ? 'done' : ''}`}>
      <span className="font-display text-[clamp(1.5rem,4vw,2.5rem)] font-bold tracking-[-0.02em] text-text">
        K<span className="text-accent-display">G</span>
      </span>
      <div className="preloader-line" />
    </div>
  );
}
