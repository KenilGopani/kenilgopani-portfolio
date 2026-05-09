import { useReveal } from '../hooks/useAnimations';
import { siteData } from '../data';

function TimelineItem({ exp, index }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal group" style={{ transitionDelay: `${index * 0.1}s` }}>
      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10 py-8 border-b border-border transition-colors duration-500 hover:border-border-accent">
        {/* Date column */}
        <div className="flex flex-col">
          <span className="font-mono text-[0.7rem] tracking-[0.12em] text-text-dim uppercase">{exp.date}</span>
          <span className="font-mono text-[0.65rem] text-text-dim mt-1">{exp.location}</span>
        </div>
        {/* Content column */}
        <div>
          <h3 className="font-display text-[1.15rem] font-semibold text-text mb-1 transition-colors duration-300 group-hover:text-accent">{exp.role}</h3>
          <h4 className="text-accent text-[0.9rem] font-medium mb-4">{exp.company}</h4>
          {exp.bullets.length > 0 && (
            <ul className="space-y-2">
              {exp.bullets.map((b, i) => (
                <li key={i} className="text-text-secondary text-[0.9rem] leading-[1.7] font-light relative pl-5 before:content-['—'] before:absolute before:left-0 before:text-text-dim">{b}</li>
              ))}
            </ul>
          )}
          {exp.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {exp.tags.map(t => <span key={t} className="pill">{t}</span>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const r1 = useReveal();
  return (
    <section id="experience" className="py-24 md:py-36">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div ref={r1} className="reveal section-label mb-12">Experience</div>
        <div>
          {siteData.experience.map((exp, i) => <TimelineItem key={i} exp={exp} index={i} />)}
        </div>
      </div>
    </section>
  );
}
