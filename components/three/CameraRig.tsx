'use client';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { world } from '@/lib/world';
import { sample, mixArr } from './poses';

// Keep the animated subject in the open part of each chapter, independent of camera rotation.
const DISTANCE = [1, 1.6, 1.44, 1.35, 2, 1, 1, 1];
const MOBILE_DISTANCE = [1, 4.4, 4.7, 4.3, 4.1, 1.3, 1, 1];

export default function CameraRig() {
  const previous = useRef(-1);
  const look = useRef(new THREE.Vector3());
  const tgt = useMemo(() => new THREE.Vector3(), []), lk = useMemo(() => new THREE.Vector3(), []), dir = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, dt) => {
    const P = sample();
    const cam = state.camera as THREE.PerspectiveCamera;
    const aspect = state.size.width / Math.max(1, state.size.height);
    tgt.copy(P.cam); lk.copy(P.look);
    const mobile = state.size.width <= 820;
    const { width, height } = state.size;
    const distance = mobile ? mixArr(MOBILE_DISTANCE) : mixArr(DISTANCE) * Math.max(1, 1.6 / aspect);
    tgt.sub(lk).multiplyScalar(distance).add(lk);
    const shiftX = mobile ? 0 : -width * .215;
    const shiftY = mobile ? height * .29 : -height * .035;
    if (cam.view?.offsetX !== shiftX || cam.view.offsetY !== shiftY || cam.view.width !== width || cam.view.height !== height) {
      cam.setViewOffset(width, height, shiftX, shiftY, width, height);
    }
    if (!world.reduced && !world.lite) { tgt.x += world.pointer.x * 0.25; tgt.y += world.pointer.y * 0.15; }
    const a = Math.abs(world.t - previous.current) > .45 ? 1 : 1 - Math.exp(-dt * 5);
    previous.current = world.t;
    cam.position.lerp(tgt, a); look.current.lerp(lk, a); cam.lookAt(look.current);
    dir.copy(look.current).sub(cam.position);
    world.camYaw = ((Math.atan2(dir.x, -dir.z) * 180) / Math.PI + 360) % 360;
  });
  return null;
}
