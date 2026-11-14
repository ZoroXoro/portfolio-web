"use client";

import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const INK = "#0d0e0c";

const vertexShader = /* glsl */ `
  uniform float thickness;
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * thickness, 1.0);
  }
`;
const fragmentShader = /* glsl */ `
  uniform vec3 color;
  void main() {
    gl_FragColor = vec4(color, 1.0);
  }
`;

/**
 * The ink line around a mesh: an inverted hull pushed out along smoothed normals and drawn
 * back-faced in sumi. Place it as the last child of a <mesh>; `thickness` is in that mesh's units.
 */
export default function Ink({ thickness }: { thickness: number }) {
  const ref = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    const group = ref.current!;
    const source = (group.parent as THREE.Mesh).geometry;
    // Weld the corners so the hull stays closed on flat-shaded and hard-edged parts
    const bare = new THREE.BufferGeometry().setAttribute("position", source.getAttribute("position"));
    if (source.index) bare.setIndex(source.index);
    const welded = mergeVertices(bare, 1e-4);
    welded.computeVertexNormals();
    const material = new THREE.ShaderMaterial({
      uniforms: { thickness: { value: thickness }, color: { value: new THREE.Color(INK) } },
      vertexShader,
      fragmentShader,
      side: THREE.BackSide,
    });
    const hull = new THREE.Mesh(welded, material);
    group.add(hull);
    return () => {
      group.remove(hull);
      welded.dispose();
      material.dispose();
    };
  }, [thickness]);

  return <group ref={ref} />;
}
