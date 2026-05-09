import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
      }
    };
    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x - 20}px, ${ring.current.y - 20}px)`;
      }
      requestAnimationFrame(animate);
    };
    document.addEventListener('mousemove', onMove);
    animate();

    // Use MutationObserver-friendly approach for dynamic elements
    const addHoverListeners = () => {
      const hoverEls = document.querySelectorAll('a, button, [data-hover]');
      const enter = () => ringRef.current?.classList.add('hovering');
      const leave = () => ringRef.current?.classList.remove('hovering');
      hoverEls.forEach(el => { el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave); });
      return () => hoverEls.forEach(el => { el.removeEventListener('mouseenter', enter); el.removeEventListener('mouseleave', leave); });
    };

    const cleanup = addHoverListeners();
    // Re-attach on DOM changes
    const observer = new MutationObserver(() => { cleanup(); addHoverListeners(); });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => { document.removeEventListener('mousemove', onMove); cleanup(); observer.disconnect(); };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
    </>
  );
}
