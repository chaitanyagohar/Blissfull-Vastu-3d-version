'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { setWorld } from '@/lib/world';

const ZONES = ['NW', 'N', 'NE', 'W', 'Centre', 'E', 'SW', 'S', 'SE'];
const ZONE_NAMES = ['North-west', 'North', 'North-east', 'West', 'Centre · Brahmasthan', 'East', 'South-west', 'South', 'South-east'];
const DIRS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
type Orientation = DeviceOrientationEvent & { webkitCompassHeading?: number };

export default function Vastu() {
  const [zone, setZone] = useState(-1);
  const [canCompass, setCanCompass] = useState(false);
  const [compass, setCompass] = useState<'off' | 'on' | 'denied'>('off');
  const [heading, setHeading] = useState<number | null>(null);
  const handler = useRef<((e: Event) => void) | null>(null);

  const stop = () => {
    if (handler.current) { window.removeEventListener('deviceorientationabsolute', handler.current); window.removeEventListener('deviceorientation', handler.current); handler.current = null; }
    setWorld({ heading: null }); setHeading(null); setCompass('off');
  };
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setCanCompass('DeviceOrientationEvent' in window && window.matchMedia('(pointer: coarse)').matches);
    });
    const leave = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) stop(); });
    leave.observe(document.getElementById('vastu')!);
    return () => { cancelAnimationFrame(frame); leave.disconnect(); stop(); };
  }, []);
  const start = async () => {
    const D = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    try { if (typeof D.requestPermission === 'function' && (await D.requestPermission()) !== 'granted') { setCompass('denied'); return; } } catch { setCompass('denied'); return; }
    const h = (e: Event) => {
      const o = e as Orientation;
      const v = typeof o.webkitCompassHeading === 'number' ? o.webkitCompassHeading : o.absolute && o.alpha != null ? 360 - o.alpha : null;
      if (v == null) return;
      setWorld({ heading: v }); setHeading(Math.round(v) % 360);
    };
    handler.current = h;
    window.addEventListener('deviceorientationabsolute', h); window.addEventListener('deviceorientation', h);
    setCompass('on');
  };
  const set = (i: number) => { setWorld({ hoverZone: i }); setZone(i); };
  return (
    <section id="vastu" data-chapter="2" className="chapter" aria-labelledby="vastu-title">
      <div className="stage">
        <div className="copy split-copy">
          <p className="label">01 · Vastu</p>
          <h2 id="vastu-title" className="display h2">Every room <em>faces</em> somewhere.</h2>
          <p className="lede">Traditional Vastu practice reads a space through its directions, its nine zones and its centre. Select a square to locate a direction on a north-facing plan.</p>
          <div className="zones" role="group" aria-label="The nine zones of a Vastu plan">
            {ZONES.map((z, i) => (
              <button key={z} className={`zone ${zone === i ? 'on' : ''} ${i === 4 ? 'centre' : ''}`} aria-pressed={zone === i} aria-label={i === 4 ? ZONE_NAMES[i] : `${z} · ${ZONE_NAMES[i]}`} onClick={() => set(zone === i ? -1 : i)}>
                {z}
              </button>
            ))}
          </div>
          <p className="zone-name" aria-live="polite">{zone === -1 ? 'The centre is called the Brahmasthan.' : ZONE_NAMES[zone]}</p>
          {canCompass && (
            <div className="compass" aria-live="polite">
              {compass === 'on' ? (
                <><p className="compass-read">{heading == null ? 'Finding north…' : <>You’re facing <em>{DIRS[Math.round(heading / 45) % 8]}</em> · {heading}°</>}</p><button className="link-btn" onClick={stop}>Stop</button></>
              ) : <button className="link-btn" onClick={start}>{compass === 'denied' ? 'Compass permission was declined' : 'Align the plan with your room →'}</button>}
            </div>
          )}
          <p className="note"><Link href="/vastu-consultation">About Vastu consultations →</Link></p>
        </div>
      </div>
    </section>
  );
}
