'use client';
import { useEffect, type ReactNode } from 'react';
import { detectEnv, setWorld } from '@/lib/world';
import { measure, update } from '@/lib/story';

// Native scrolling keeps deep links, keyboard navigation and history intact.
export default function Story({ children }: { children: ReactNode }) {
  useEffect(() => {
    let frame = 0;
    const draw = () => {
      frame = 0;
      update(window.scrollY);
      window.dispatchEvent(new Event('story:progress'));
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const resize = () => { detectEnv(); measure(); scroll(); };
    const move = (e: PointerEvent) => {
      setWorld({ pointer: { x: (e.clientX / window.innerWidth) * 2 - 1, y: 1 - (e.clientY / window.innerHeight) * 2 } });
    };
    const observer = new ResizeObserver(resize);
    document.querySelectorAll('[data-chapter], #services').forEach(el => observer.observe(el));
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('pointermove', move, { passive: true });
    resize();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
      setWorld({ t: 0, dob: null, hoverZone: -1, hoverNumber: 0, sumRow: -1, focusGraha: '', heading: null });
    };
  }, []);
  return children;
}
