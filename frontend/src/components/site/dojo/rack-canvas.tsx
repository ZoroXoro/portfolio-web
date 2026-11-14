"use client";

import { useRef, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { swords, type SwordId } from "@/data/site";
import { BLADE, HANDLE, ramp } from "./katana";
import { DRAW_DISTANCE, Katana } from "./sword";
import Ink from "./ink";

const CENTER_X = (BLADE + 0.08 - HANDLE) / 2;
const LEVELS = [0.62, 0, -0.62];
const LACQUER = "#171513";
// A drawn highlight stripe, the way cel animation shows lacquer catching light
const SHEEN = "#8f8780";
const { damp, clamp } = THREE.MathUtils;

export interface DragState {
  yaw: number;
  from: number | null;
  base: number;
}

interface Props {
  hovered: SwordId | null;
  onHover: (id: SwordId | null) => void;
  onPick: (id: SwordId) => void;
  dragRef: RefObject<DragState>;
  reduce: boolean;
  active: boolean;
}

function Racked({ id, y, index, line, hovered, reduce, onHover, onPick }: { id: SwordId; y: number; index: number; line: number } & Omit<Props, "dragRef" | "active">) {
  const lift = useRef<THREE.Group>(null);
  const blade = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    const on = hovered === id;
    lift.current!.position.y = damp(lift.current!.position.y, y + (on ? 0.07 : 0), 8, dt);
    // Hovering eases the blade a hand's width out of the scabbard
    blade.current!.position.x = damp(blade.current!.position.x, on ? -0.22 * DRAW_DISTANCE : 0, 6, dt);
    if (!reduce) lift.current!.rotation.z = Math.sin(state.clock.elapsedTime * 0.7 + index * 2) * 0.006;
  });
  return (
    <group
      ref={lift}
      position-y={y}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(id);
      }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => {
        // A drag that ends over a sword is not a pick
        if (e.delta > 6) return;
        e.stopPropagation();
        onPick(id);
      }}
    >
      {/* Edge up, handle left: how a sword rests on a katana-kake */}
      <group rotation-x={Math.PI} position-x={-CENTER_X}>
        <Katana id={id} bladeRef={blade} line={line} />
      </group>
    </group>
  );
}

function Part({ args, position, line, sheen }: { args: [number, number, number]; position: [number, number, number]; line: number; sheen?: boolean }) {
  const [w, h, d] = args;
  return (
    <mesh position={position}>
      <boxGeometry args={args} />
      <meshToonMaterial color={LACQUER} gradientMap={ramp()} />
      <Ink thickness={line} />
      {sheen && (
        <mesh position={[-w * 0.24, h * 0.04, d / 2 + 0.002]}>
          <planeGeometry args={[w * 0.14, h * 0.82]} />
          <meshBasicMaterial color={SHEEN} />
        </mesh>
      )}
    </mesh>
  );
}

/** A two-post katana-kake: each sheath rests on an arm that runs out from the post beneath it. */
function Stand({ line }: { line: number }) {
  return (
    <group position-z={-0.13}>
      {[-0.86, 1.02].map((x) => (
        <group key={x} position-x={x}>
          <Part args={[0.1, 2.0, 0.1]} position={[0, -0.1, 0]} line={line} sheen />
          <Part args={[0.14, 0.08, 0.52]} position={[0, -1.1, 0.12]} line={line} />
          {LEVELS.map((y) => (
            <Part key={y} args={[0.08, 0.045, 0.24]} position={[0, y - 0.045, 0.12]} line={line} />
          ))}
        </group>
      ))}
    </group>
  );
}

function Scene({ dragRef, reduce, ...rest }: Omit<Props, "active">) {
  const root = useRef<THREE.Group>(null);
  // About 1.6px of ink: the camera shows ~3 units of height
  const line = useThree((s) => 4.9 / Math.max(1, s.size.height));
  useFrame(({ gl }, dt) => {
    const d = dragRef.current;
    // Released, the rack drifts back to rest
    if (d.from === null) d.yaw = damp(d.yaw, 0, 1.6, dt);
    const rect = gl.domElement.getBoundingClientRect();
    const scrolled = reduce ? 0 : clamp(-rect.top / rect.height, 0, 1);
    const r = root.current!;
    r.rotation.y = damp(r.rotation.y, -0.22 + d.yaw + scrolled * 0.6, 5, dt);
    r.rotation.x = damp(r.rotation.x, 0.1 + scrolled * 0.32, 5, dt);
  });
  return (
    <group ref={root} rotation-y={reduce ? -0.22 : -1.2}>
      <Stand line={line} />
      {swords.map((s, i) => (
        <Racked key={s.id} id={s.id} y={LEVELS[i]} index={i} line={line} reduce={reduce} {...rest} />
      ))}
    </group>
  );
}

export default function RackCanvas({ active, ...props }: Props) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.02, 7.2], fov: 24 }}
      gl={{ alpha: true, antialias: true }}
      frameloop={active ? "always" : "never"}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <directionalLight position={[-4, -2, -3]} intensity={0.5} />
      <Scene {...props} />
    </Canvas>
  );
}
