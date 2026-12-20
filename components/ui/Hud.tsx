'use client';
/* Chapter rail (desktop) + sound toggle. Plays a soft chime on chapter change when sound is on. */
import { useEffect, useRef, useState } from 'react';
import { world } from '@/lib/world';
import { soundOn, soundOff, chime } from '@/lib/sound';

const CHAPTERS = [
  { id: 'top', label: 'Opening' }, { id: 'philosophy', label: 'The idea' }, { id: 'vastu', label: 'Vastu' }, { id: 'numerology', label: 'Numerology' },
  { id: 'navagraha', label: 'Navagraha' }, { id: 'light', label: 'Light' }, { id: 'studio', label: 'About' }, { id: 'contact', label: 'Contact' }
];
const NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

export default function Hud() {
  const fill = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let last = -1;
    const tick = () => {
      const ch = Math.min(7, Math.floor(world.t + 1e-4));
      if (ch !== last) { if (last >= 0) chime(NOTES[ch]); last = ch; setActive(ch); }
      if (fill.current) fill.current.style.transform = `scaleY(${Math.min(1, world.t / 7)})`;
    };
    window.addEventListener('story:progress', tick);
    return () => window.removeEventListener('story:progress', tick);
  }, []);


  return (
      <nav className="hud-rail" aria-label="Chapters">
        <div className="hud-track" aria-hidden="true"><div ref={fill} className="hud-fill" /></div>
        {CHAPTERS.map((c, i) => (
          <a key={c.id} href={`#${c.id}`} className={`hud-tick ${i === active ? 'on' : ''}`} aria-current={i === active ? 'step' : undefined}>
            <span>{c.label}</span>
          </a>
        ))}
      </nav>
  );
}

export function Sound() {
  const [sound, setSound] = useState(false);
  useEffect(() => () => soundOff(), []);
  const toggle = () => {
    if (sound) soundOff(); else soundOn();
    setSound(!sound);
  };
  return (
    <button className="hud-sound" aria-label="Ambient sound" title={sound ? 'Mute sound' : 'Play sound'} aria-pressed={sound} onClick={toggle}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
        <path d="M3 9h4l5-4v14l-5-4H3Z" />
        {sound ? <path d="M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14" /> : <path d="m16 10 5 5m0-5-5 5" />}
      </svg>
    </button>
  );
}
