'use client';
import { Component, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import Scene from './Scene';
import { world } from '@/lib/world';

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { document.documentElement.classList.remove('immersive'); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function WorldCanvas() {
  const [lite] = useState(() => world.lite);
  const [active, setActive] = useState(true);
  const [planets, setPlanets] = useState(false);

  useEffect(() => {
    const sync = () => {
      setActive(!document.hidden && world.t > 0 && world.t < 6);
      if (world.t >= 2.7 && world.t < 5.4) setPlanets(true);
    };
    const frame = requestAnimationFrame(sync);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('story:progress', sync);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('story:progress', sync);
      document.documentElement.classList.remove('immersive');
    };
  }, []);

  return (
    <div className="world" aria-hidden="true">
      <Boundary>
        <Canvas
          flat shadows={lite ? false : 'percentage'} frameloop={active ? 'always' : 'never'} dpr={[1, lite ? 1 : 1.4]}
          gl={{ antialias: !lite, powerPreference: 'default', stencil: false }}
          camera={{ fov: 38, near: 0.1, far: 120, position: [0, 2.1, 2.5] }}
          onCreated={({ gl }) => {
            const root = document.documentElement;
            root.classList.add('immersive');
            gl.domElement.addEventListener('webglcontextlost', () => root.classList.remove('immersive'));
            gl.domElement.addEventListener('webglcontextrestored', () => root.classList.add('immersive'));
          }}
        >
          <Suspense fallback={null}><Scene planets={planets} /></Suspense>
        </Canvas>
      </Boundary>
    </div>
  );
}
