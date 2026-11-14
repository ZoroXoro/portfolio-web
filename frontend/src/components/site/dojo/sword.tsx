"use client";

import { useMemo, type RefObject } from "react";
import type * as THREE from "three";
import type { SwordId } from "@/data/site";
import Ink from "./ink";
import { BASE_Y, BLADE, HANDLE, LOOKS, bladeGeometry, hamonTexture, ramp, sayaGeometry, tsubaGeometry, wrapTexture } from "./katana";

const AXIS_X: [number, number, number] = [0, 0, Math.PI / 2];

/** How far the blade travels to clear the scabbard; `blade.position.x = -draw * DRAW_DISTANCE`. */
export const DRAW_DISTANCE = BLADE + 0.12;

/**
 * One cel-shaded katana with an ink line `line` units wide. The blade, guard and handle live in `bladeRef` so a scene can
 * slide them out of the scabbard every frame without re-rendering React.
 */
export function Katana({ id, bladeRef, line }: { id: SwordId; bladeRef?: RefObject<THREE.Group | null>; line: number }) {
  const look = LOOKS[id];
  const parts = useMemo(
    () => ({
      blade: bladeGeometry(),
      hamon: hamonTexture(look.hamon),
      wrap: wrapTexture(look),
      tsuba: tsubaGeometry(look.tsuba),
      saya: sayaGeometry(),
    }),
    [look]
  );
  const gradientMap = ramp();
  const grip = HANDLE - 0.09;

  return (
    <group>
      <group ref={bladeRef}>
        <mesh geometry={parts.blade}>
          <meshToonMaterial map={parts.hamon} gradientMap={gradientMap} />
          <Ink thickness={line} />
        </mesh>
        <mesh position={[0.035, BASE_Y, 0]}>
          <boxGeometry args={[0.07, 0.122, 0.058]} />
          <meshToonMaterial color={look.metal} gradientMap={gradientMap} />
          <Ink thickness={line} />
        </mesh>
        <mesh geometry={parts.tsuba} position={[-0.012, BASE_Y, 0]} rotation-y={Math.PI / 2}>
          <meshToonMaterial color={look.tsubaColor} gradientMap={gradientMap} />
          <Ink thickness={line} />
        </mesh>
        <mesh position={[-0.045, BASE_Y, 0]} rotation={AXIS_X} scale={[1, 1, 0.8]}>
          <cylinderGeometry args={[0.054, 0.054, 0.03, 20]} />
          <meshToonMaterial color={look.metal} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[-0.06 - grip / 2, BASE_Y, 0]} rotation={AXIS_X} scale={[1, 1, 0.78]}>
          <cylinderGeometry args={[0.047, 0.05, grip, 20]} />
          <meshToonMaterial map={parts.wrap} gradientMap={gradientMap} />
          <Ink thickness={line} />
        </mesh>
        <mesh position={[-HANDLE + 0.01, BASE_Y, 0]} rotation={AXIS_X} scale={[1, 1, 0.8]}>
          <cylinderGeometry args={[0.044, 0.05, 0.045, 20]} />
          <meshToonMaterial color={look.metal} gradientMap={gradientMap} />
          <Ink thickness={line} />
        </mesh>
      </group>

      <mesh geometry={parts.saya}>
        <meshToonMaterial color={look.saya} gradientMap={gradientMap} />
        <Ink thickness={line} />
      </mesh>
      <mesh position={[0.012, BASE_Y, 0]} rotation={AXIS_X} scale={[1, 1, 0.56]}>
        <cylinderGeometry args={[0.073, 0.073, 0.026, 20]} />
        <meshToonMaterial color={look.metal} gradientMap={gradientMap} />
      </mesh>
    </group>
  );
}
