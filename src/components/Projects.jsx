import { useRef } from 'react';
import { useReveal } from '../hooks/useAnimations';
import { siteData } from '../data';

function ProjectCard({ project, index }) {
  const ref = useReveal();
  const cardRef = useRef(null);

  const onMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `translateY(-4px) perspective(800px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  };
  const onMouseLeave = () => { cardRef.current.style.transform = ''; };

  return (
    <div ref={ref} className="reveal-scale shrink-0 w-[85vw] md:w-[420px] snap-center flex flex-col" style={{ transitionDelay: `${index * 0.12}s` }}>
      <div ref={cardRef} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} data-hover
        className="card card-shine flex-1 rounded-xl p-8 flex flex-col relative overflow-hidden group"
        style={{ transformStyle: 'preserve-3d', transition: 'transform 0.4s ease, border-color 0.4s ease, background 0.4s ease' }}>
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Large number */}
        <span className="font-display text-[4rem] font-bold text-accent opacity-[0.08] absolute top-4 right-6 leading-none select-none">{String(index + 1).padStart(2, '0')}</span>

        <div className="relative z-10 flex flex-col flex-1">
          <h3 className="font-display text-[1.15rem] font-semibold text-text mb-3 transition-colors duration-300 group-hover:text-accent pr-12">{project.title}</h3>
          <p className="text-text-secondary text-[0.88rem] leading-[1.75] mb-5 font-light">{project.description}</p>
          <ul className="space-y-1.5 mb-6 flex-grow">
            {project.features.map((f, i) => (
              <li key={i} className="text-text-dim text-[0.82rem] leading-[1.7] pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-accent before:text-[0.7rem] transition-colors duration-300 hover:text-text-secondary">{f}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5 mt-auto pt-5 border-t border-border">
            {project.tags.map(t => <span key={t} className="pill">{t}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const r1 = useReveal();
  return (
    <section id="projects" className="py-24 md:py-36">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div ref={r1} className="reveal section-label mb-12">Projects</div>
      </div>
      <div className="max-w-[1100px] mx-auto">
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 items-stretch scroll-smooth px-6 md:px-12">
          {siteData.projects.map((p, i) => <ProjectCard key={i} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
