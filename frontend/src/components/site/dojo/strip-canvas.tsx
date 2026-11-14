"use client";

import { useRef, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { SwordId } from "@/data/site";
import { BLADE, HANDLE } from "./katana";
import { DRAW_DISTANCE, Katana } from "./sword";
import type { DragState } from "./rack-canvas";

const { damp, clamp } = THREE.MathUtils;
const TALL = 0.7;
// Narrow strips draw less of the blade, so the sword keeps its size on a phone
const drawnFor = (aspect: number) => (aspect < 3.2 ? 0.38 : 0.74);
// The widest the composition gets: handle, drawn blade and scabbard
const spanFor = (aspect: number) => HANDLE + drawnFor(aspect) * DRAW_DISTANCE + BLADE + 0.2;

function Scene({ id, reduce, dragRef }: { id: SwordId; reduce: boolean; dragRef: RefObject<DragState> }) {
  const root = useRef<THREE.Group>(null);
  const blade = useRef<THREE.Group>(null);
  const fitted = useRef(0);
  // About 1.6px of ink across a strip that shows ~5 units of width
  const line = useThree((s) => 8 / Math.max(1, s.size.width));

  useFrame((state, dt) => {
    // Fit the whole drawn sword across the strip at any aspect
    const aspect = state.size.width / state.size.height;
    if (aspect !== fitted.current) {
      const cam = state.camera as THREE.PerspectiveCamera;
      const t = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
      cam.position.z = Math.max(spanFor(aspect) / aspect / 2 / t, TALL / 2 / t);
      cam.updateProjectionMatrix();
      fitted.current = aspect;
    }
    const rect = state.gl.domElement.getBoundingClientRect();
    // 0 as the strip enters at the bottom of the screen, 1 once it reaches the upper third
    const p = reduce ? 0.6 : clamp((innerHeight - rect.top) / (innerHeight * 0.65), 0, 1);
    const draw = (1 - (1 - p) ** 3) * drawnFor(aspect);
    const b = blade.current!;
    b.position.x = damp(b.position.x, -draw * DRAW_DISTANCE, 7, dt);
    // Keep the composition centred as the blade leaves the scabbard
    const r = root.current!;
    r.position.x = -(BLADE + 0.08 - HANDLE + b.position.x) / 2;
    const d = dragRef.current;
    if (d.from === null) d.yaw = damp(d.yaw, 0, 2, dt);
    r.rotation.x = damp(r.rotation.x, d.yaw, 8, dt);
    if (!reduce) r.position.y = 0.05 + Math.sin(state.clock.elapsedTime * 0.8) * 0.012;
  });

  return (
    <group ref={root} position-y={0.05}>
      <Katana id={id} bladeRef={blade} line={line} />
    </group>
  );
}

export default function StripCanvas({ id, reduce, active, dragRef }: { id: SwordId; reduce: boolean; active: boolean; dragRef: RefObject<DragState> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 16 }}
      gl={{ alpha: true, antialias: true }}
      frameloop={active ? "always" : "never"}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 4, 5]} intensity={2.2} />
      <directionalLight position={[-4, -2, -3]} intensity={0.5} />
      <Scene id={id} reduce={reduce} dragRef={dragRef} />
    </Canvas>
  );
}
