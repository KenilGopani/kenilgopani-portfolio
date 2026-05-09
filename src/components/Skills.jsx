import { useReveal, useStagger } from '../hooks/useAnimations';
import { siteData } from '../data';

function SkillGroup({ skill, delay }) {
  const ref = useReveal();
  const pillsRef = useStagger();
  return (
    <div ref={ref} className="reveal flex flex-col" style={{ transitionDelay: `${delay}s` }}>
      <div className="card card-shine flex-1 rounded-xl p-7 flex flex-col group">
        <h3 className="font-display text-[0.95rem] font-semibold text-text mb-1 transition-colors duration-300 group-hover:text-accent">{skill.title}</h3>
        <div className="w-8 h-px bg-accent mb-5 transition-all duration-500 group-hover:w-12" />
        <div ref={pillsRef} className="stagger flex flex-wrap gap-2 mt-auto">
          {skill.items.map(s => <span key={s} className="pill">{s}</span>)}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const r1 = useReveal();
  return (
    <section id="skills" className="py-24 md:py-36">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div ref={r1} className="reveal section-label mb-12">Skills</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteData.skills.map((s, i) => <SkillGroup key={i} skill={s} delay={i * 0.08} />)}
        </div>
      </div>
    </section>
  );
}
