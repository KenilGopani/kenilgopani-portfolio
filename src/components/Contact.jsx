import { useState } from 'react';
import { useReveal } from '../hooks/useAnimations';
import { siteData } from '../data';

function EmailIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
}
function LinkedInIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
}
function GithubIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>;
}
function LocationIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>;
}
function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>;
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* fallback */ }
  };
  return (
    <button onClick={copy} data-hover
      className={`font-mono text-[0.65rem] tracking-[0.1em] uppercase px-3 py-1.5 rounded border transition-all duration-300 cursor-pointer ${
        copied
          ? 'bg-accent/10 border-accent/30 text-accent'
          : 'bg-transparent border-border text-text-dim hover:border-accent hover:text-accent'
      }`}>
      {copied ? '✓ Copied' : 'Copy'}
    </button>
  );
}

function ContactRow({ href, icon, label, value, external, copyText, delay }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}s` }}>
      <div className="flex items-center gap-5 py-5 border-b border-border group transition-colors duration-500 hover:border-border-accent">
        {/* Icon */}
        <div className="w-11 h-11 rounded-lg bg-surface border border-border flex items-center justify-center text-text-dim transition-all duration-400 group-hover:border-border-accent group-hover:text-accent group-hover:bg-[rgba(201,169,110,0.04)] shrink-0">
          {icon}
        </div>
        {/* Label + Value */}
        <div className="flex-1 min-w-0">
          <span className="font-mono text-[0.6rem] tracking-[0.18em] text-text-dim uppercase block mb-0.5">{label}</span>
          <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} data-hover
            className="text-text font-medium text-[0.95rem] transition-colors duration-300 group-hover:text-accent hover-line truncate block">
            {value}
          </a>
        </div>
        {/* Action */}
        {copyText && <CopyButton text={copyText} />}
        {external && (
          <div className="text-text-dim transition-all duration-300 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowIcon />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  const r1 = useReveal(); const r2 = useReveal(); const r3 = useReveal();

  return (
    <section id="contact" className="py-24 md:py-36 relative">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[rgba(201,169,110,0.03)] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1100px] mx-auto px-6 md:px-12 relative z-10">
        <div ref={r1} className="reveal section-label mb-16">Contact</div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 lg:gap-24">
          {/* Left — CTA message */}
          <div ref={r2} className="reveal" style={{ transitionDelay: '0.1s' }}>
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.03em] mb-6">
              Let's build<br />something <span className="text-accent-display">together</span>
            </h2>
            <p className="text-text-secondary text-[1.02rem] leading-[1.85] font-light mb-10 max-w-[460px]">
              I'm actively looking for full-time Software Engineering roles. Whether you have an opportunity, a project idea, or just want to connect — I'd love to hear from you.
            </p>
            <a href={`mailto:${siteData.email}`} data-hover
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-lg font-display font-semibold text-[0.88rem] tracking-wide text-bg bg-accent transition-all duration-400 hover:bg-accent-bright hover:shadow-[0_8px_30px_rgba(201,169,110,0.2)] cursor-pointer">
              <EmailIcon />
              Send an Email
            </a>
          </div>

          {/* Right — Contact links */}
          <div>
            <ContactRow
              href={`mailto:${siteData.email}`}
              icon={<EmailIcon />}
              label="Email"
              value={siteData.email}
              copyText={siteData.email}
              delay={0.2}
            />
            <ContactRow
              href={siteData.linkedin}
              icon={<LinkedInIcon />}
              label="LinkedIn"
              value="kenilgopani"
              external
              delay={0.3}
            />
            <ContactRow
              href={siteData.github}
              icon={<GithubIcon />}
              label="GitHub"
              value="KenilGopani"
              external
              delay={0.4}
            />

            {/* Location */}
            <div ref={r3} className="reveal flex items-center gap-3 pt-8 text-text-dim" style={{ transitionDelay: '0.5s' }}>
              <LocationIcon />
              <span className="font-mono text-[0.72rem] tracking-[0.1em]">{siteData.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
