import { useState, useEffect } from 'react';
import { useReveal } from '../hooks/useAnimations';
import { siteData } from '../data';

export default function Hero() {
  const [typed, setTyped] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const r1 = useReveal(); const r2 = useReveal(); const r3 = useReveal();
  const r4 = useReveal(); const r5 = useReveal();

  useEffect(() => {
    const phrase = siteData.typingPhrases[phraseIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setTyped(phrase.substring(0, charIdx + 1));
        if (charIdx + 1 >= phrase.length) setTimeout(() => setDeleting(true), 2200);
        else setCharIdx(c => c + 1);
      } else {
        setTyped(phrase.substring(0, charIdx));
        if (charIdx === 0) { setDeleting(false); setPhraseIdx((phraseIdx + 1) % siteData.typingPhrases.length); }
        else setCharIdx(c => c - 1);
      }
    }, deleting ? 35 : 70);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative px-6 md:px-12 pt-28 pb-20">
      {/* Subtle ambient glow */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[rgba(201,169,110,0.04)] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-[rgba(201,169,110,0.02)] blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1100px] relative z-10">
        {/* Status badge */}
        <div ref={r1} className="reveal mb-12">
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-border text-[0.75rem] font-mono tracking-wide text-text-secondary">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" style={{ animation: 'pulseDot 2s ease-in-out infinite' }} />
            Open to Full-Time Roles
          </span>
        </div>

        {/* Name — oversized editorial */}
        <div ref={r2} className="reveal" style={{ transitionDelay: '0.15s' }}>
          <h1 className="font-display font-extrabold leading-[0.9] tracking-[-0.04em] text-[clamp(3.5rem,13vw,10rem)]">
            <span className="block text-text">KENIL</span>
            <span className="block text-accent-display">GOPANI</span>
          </h1>
        </div>

        {/* Horizontal rule */}
        <div ref={r3} className="reveal my-8 md:my-10" style={{ transitionDelay: '0.3s' }}>
          <div className="h-px bg-border w-full" />
        </div>

        {/* Subtitle + typing */}
        <div ref={r4} className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-6" style={{ transitionDelay: '0.45s' }}>
          <div>
            <p className="font-mono text-[0.8rem] tracking-wider text-text-dim uppercase mb-2">Software Engineer</p>
            <p className="font-body text-lg md:text-xl text-text-secondary max-w-[480px] leading-relaxed">
              {typed}<span className="type-cursor text-accent">|</span>
            </p>
          </div>

          <div className="flex items-center gap-5">
            {[
              { href: siteData.github, ariaLabel: 'GitHub', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>, external: true },
              { href: siteData.linkedin, ariaLabel: 'LinkedIn', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>, external: true },
              { href: `mailto:${siteData.email}`, ariaLabel: 'Email', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>, external: false },
            ].map(s => (
              <a key={s.ariaLabel} href={s.href} target={s.external ? '_blank' : undefined}
                rel="noopener noreferrer" aria-label={s.ariaLabel} data-hover
                className="text-text-dim hover:text-accent transition-colors duration-300">
                {s.icon}
              </a>
            ))}
            <span className="w-px h-4 bg-border" />
            <button onClick={() => scrollTo('contact')} data-hover
              className="font-mono text-xs tracking-[0.15em] text-accent hover:text-accent-bright transition-colors duration-300 bg-transparent border-none cursor-pointer hover-line">
              CONTACT
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-text-dim">
        <div className="w-px h-8 bg-border relative overflow-hidden">
          <div className="w-full h-2 bg-accent absolute" style={{ animation: 'scrollDown 2s ease-in-out infinite' }} />
        </div>
        <span className="font-mono text-[0.6rem] tracking-[0.3em] uppercase">Scroll</span>
      </div>
    </section>
  );
}
