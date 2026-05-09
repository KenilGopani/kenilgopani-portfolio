import { useReveal, useCountUp } from '../hooks/useAnimations';
import { siteData } from '../data';

function Stat({ value, suffix, label }) {
  const countRef = useCountUp(value);
  return (
    <div className="text-center md:text-left group" data-hover>
      <div className="flex items-baseline gap-0.5 justify-center md:justify-start">
        <span ref={countRef} className="font-display text-[2.8rem] font-bold text-text leading-none">0</span>
        <span className="font-display text-[2rem] font-bold text-accent">{suffix}</span>
      </div>
      <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-text-dim mt-2 block transition-colors duration-300 group-hover:text-text-secondary">{label}</span>
    </div>
  );
}

export default function About() {
  const r1 = useReveal(); const r2 = useReveal(); const r3 = useReveal(); const r4 = useReveal();
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div ref={r1} className="reveal section-label mb-16">About</div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-16 lg:gap-24 items-start">
          <div>
            {siteData.about.map((p, i) => {
              const ref = useReveal();
              return (
                <p key={i} ref={ref} className="reveal text-text-secondary leading-[1.85] mb-6 text-[1.05rem] font-light [&_strong]:text-text [&_strong]:font-medium"
                  style={{ transitionDelay: `${(i + 1) * 0.12}s` }}
                  dangerouslySetInnerHTML={{ __html: p }} />
              );
            })}
          </div>

          <div ref={r3} className="reveal grid grid-cols-2 gap-10 lg:gap-12 lg:pl-8 lg:border-l lg:border-border" style={{ transitionDelay: '0.3s' }}>
            {siteData.stats.map((s, i) => <Stat key={i} {...s} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
