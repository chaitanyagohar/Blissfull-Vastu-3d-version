'use client';

import dynamic from 'next/dynamic';
import { useLayoutEffect, useState } from 'react';
import { detectEnv, world } from '@/lib/world';

const WorldCanvas = dynamic(() => import('./WorldCanvas'), { ssr: false });

export default function WorldLoader() {
  const [enabled, setEnabled] = useState(false);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saved = (navigator as Navigator & {connection?: {saveData?: boolean}}).connection?.saveData;
    let supported: boolean | undefined;
    let requested = false;

    function setCompact(compact: boolean) {
      if (root.classList.contains('compact') === compact) return;
      // Native and Next.js fragment navigation may run before the shorter layout
      // is applied. Realign once when switching modes, never on ordinary scroll.
      const target = document.getElementById(location.hash.slice(1));
      const nearTarget = target && Math.abs(target.getBoundingClientRect().top) < window.innerHeight / 2;
      root.classList.toggle('compact', compact);
      if (nearTarget) target.scrollIntoView({ block: 'start' });
    }

    function sync() {
      detectEnv();
      const compact = reduced.matches || saved || !('WebGL2RenderingContext' in window) || supported === false;
      setCompact(compact);
      if (compact) {
        if (requested) { setEnabled(false); requested = false; }
        return;
      }
      if (requested || world.t <= 0 || world.t >= 6) return;
      if (supported === undefined) {
        try {
          const gl = document.createElement('canvas').getContext('webgl2');
          supported = !!gl;
          gl?.getExtension('WEBGL_lose_context')?.loseContext();
        } catch { supported = false; }
      }
      if (supported) {
        requested = true;
        setEnabled(true);
      } else {
        setCompact(true);
      }
    }

    sync();
    reduced.addEventListener('change', sync);
    window.addEventListener('story:progress', sync);
    return () => {
      reduced.removeEventListener('change', sync);
      window.removeEventListener('story:progress', sync);
      root.classList.remove('immersive', 'compact');
    };
  }, []);

  return enabled ? <WorldCanvas /> : null;
}
