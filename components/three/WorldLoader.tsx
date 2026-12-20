'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { detectEnv, world } from '@/lib/world';

const WorldCanvas = dynamic(() => import('./WorldCanvas'), { ssr: false });

export default function WorldLoader() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saved = (navigator as Navigator & {connection?: {saveData?: boolean}}).connection?.saveData;
    let supported: boolean | undefined;
    let requested = false;

    function sync() {
      detectEnv();
      const compact = reduced.matches || saved || !('WebGL2RenderingContext' in window) || supported === false;
      root.classList.toggle('compact', compact);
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
        root.classList.add('compact');
        const target = document.getElementById(location.hash.slice(1));
        target?.scrollIntoView();
      }
    }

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
