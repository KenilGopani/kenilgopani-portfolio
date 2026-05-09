import { useReveal } from '../hooks/useAnimations';
import { siteData } from '../data';

function EduCard({ edu, index }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal flex flex-col" style={{ transitionDelay: `${index * 0.12}s` }}>
      <div className="card card-shine flex-1 rounded-xl p-8 group">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="font-display text-[1.1rem] font-semibold text-text mb-1 transition-colors duration-300 group-hover:text-accent">{edu.school}</h3>
            <h4 className="text-accent text-[0.88rem] font-medium">{edu.degree}</h4>
          </div>
          <span className="font-mono text-[0.65rem] tracking-[0.1em] text-text-dim whitespace-nowrap mt-1">{edu.date}</span>
        </div>
        <div className="w-full h-px bg-border mb-4" />
        <p className="text-text-secondary text-[0.85rem] leading-relaxed font-light">{edu.courses}</p>
      </div>
    </div>
  );
}

export default function Education() {
  const r1 = useReveal();
  return (
    <section id="education" className="py-24 md:py-36">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div ref={r1} className="reveal section-label mb-12">Education</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {siteData.education.map((e, i) => <EduCard key={i} edu={e} index={i} />)}
        </div>
      </div>
    </section>
  );
}
