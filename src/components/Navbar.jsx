import { useState, useEffect } from 'react';

const links = ['about', 'experience', 'projects', 'skills', 'education', 'contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      let current = '';
      for (const id of links) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) current = id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-6 md:px-12 transition-all duration-500 ${scrolled ? 'py-4 bg-[rgba(10,10,10,0.9)] backdrop-blur-xl border-b border-border' : 'py-6'}`}>
        <a href="#hero" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="font-display text-xl font-bold tracking-tight" data-hover>
          K<span className="text-accent-display">G</span>
        </a>
        <div className="hidden md:flex items-center gap-10">
          {links.map(id => (
            <button key={id} onClick={() => scrollTo(id)} data-hover
              className={`font-mono text-[0.7rem] uppercase tracking-[0.18em] relative transition-colors duration-300 bg-transparent border-none cursor-pointer ${active === id ? 'text-accent' : 'text-text-dim hover:text-text'}`}>
              {id}
            </button>
          ))}
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="flex md:hidden flex-col gap-[5px] p-1 bg-transparent border-none" aria-label="Menu" data-hover>
          <span className={`block w-5 h-px bg-text transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[3px]' : ''}`} />
          <span className={`block w-5 h-px bg-text transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[3px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[999] bg-bg flex flex-col items-center justify-center gap-10 transition-all duration-500 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {links.map(id => (
          <button key={id} onClick={() => scrollTo(id)}
            className="font-display text-2xl font-semibold text-text-secondary hover:text-accent transition-colors capitalize bg-transparent border-none cursor-pointer">
            {id}
          </button>
        ))}
      </div>
    </>
  );
}
