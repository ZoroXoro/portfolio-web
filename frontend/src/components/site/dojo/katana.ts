import * as THREE from "three";
import type { SwordId } from "@/data/site";

// Procedural katana parts, built once per sword. Units: the blade runs along +x from the
// habaki (x = 0) to the tip (x = BLADE); the handle runs along -x. Swords are original
// drawings in the spirit of Zoro's three; no official models or art are used.

export const BLADE = 2.1;
export const HANDLE = 0.82;
const SORI = 0.1; // how far the tip rises above a straight blade
const KISSAKI = 0.17;

export const spine = (x: number) => SORI * (x / BLADE) ** 2;
const width = (x: number) => 0.105 - 0.03 * (x / BLADE);

/** Where the cutting edge sits at x, closing onto the spine through the kissaki. */
function edge(x: number) {
  const start = BLADE - KISSAKI;
  if (x <= start) return spine(x) - width(x);
  const t = (x - start) / KISSAKI;
  return spine(x) - width(x) * Math.sqrt(Math.max(0, 1 - t * t));
}

interface Look {
  saya: string;
  wrap: string;
  same: string;
  metal: string;
  tsuba: "kaku" | "maru" | "mokko";
  tsubaColor: string;
  hamon: "suguha" | "gunome" | "notare";
}

export const LOOKS: Record<SwordId, Look> = {
  // White lacquer and a gold squared guard
  wado: { saya: "#efece4", wrap: "#f4f1ea", same: "#2a2723", metal: "#c9a23a", tsuba: "kaku", tsubaColor: "#c9a23a", hamon: "suguha" },
  // Cursed blade: crimson lacquer, round iron guard, a restless wavy temper line
  kitetsu: { saya: "#8e1f1f", wrap: "#2a1414", same: "#c9b28a", metal: "#2b2b2b", tsuba: "maru", tsubaColor: "#26231f", hamon: "gunome" },
  // The blade still being mastered: black lacquer, violet wrap, four-lobed gold guard
  enma: { saya: "#16121a", wrap: "#5b3a8c", same: "#d8cfbf", metal: "#b8933a", tsuba: "mokko", tsubaColor: "#b8933a", hamon: "notare" },
};

const ramps = new Map<string, THREE.DataTexture>();
function bands(levels: number[]) {
  const key = levels.join();
  let tex = ramps.get(key);
  if (!tex) {
    tex = new THREE.DataTexture(new Uint8Array(levels), levels.length, 1, THREE.RedFormat);
    tex.minFilter = tex.magFilter = THREE.NearestFilter;
    tex.needsUpdate = true;
    ramps.set(key, tex);
  }
  return tex;
}
/** Three hard light bands: the cel-shaded look that matches the page's ink line. */
export const ramp = () => bands([45, 150, 255]);

/**
 * The blade as a lofted shinogi-zukuri section: ridged spine, two shinogi lines and the edge.
 * Flat-shaded, so the toon ramp paints the ridge and the flat as separate bands.
 */
export function bladeGeometry() {
  const N = 64;
  const rings: [number, number, number][][] = [];
  for (let i = 0; i <= N; i++) {
    const x = (i / N) * BLADE;
    const top = spine(x);
    const low = edge(x);
    const h = top - low;
    const t = 0.026 * (1 - 0.35 * (x / BLADE)) * Math.min(1, h / width(x) + 0.15);
    const shin = top - 0.3 * h;
    rings.push([
      [x, top + 0.006 * Math.min(1, h * 12), 0],
      [x, top, t * 0.62],
      [x, shin, t],
      [x, low, 0],
      [x, shin, -t],
      [x, top, -t * 0.62],
    ]);
  }

  const pos: number[] = [];
  const uv: number[] = [];
  const push = (p: [number, number, number], x: number) => {
    pos.push(...p);
    const low = edge(x);
    const span = Math.max(1e-4, spine(x) + 0.006 - low);
    uv.push(x / BLADE, (p[1] - low) / span);
  };
  for (let i = 0; i < N; i++) {
    const a = rings[i];
    const b = rings[i + 1];
    const xa = (i / N) * BLADE;
    const xb = ((i + 1) / N) * BLADE;
    for (let j = 0; j < a.length; j++) {
      const k = (j + 1) % a.length;
      push(a[j], xa); push(b[k], xb); push(b[j], xb);
      push(a[j], xa); push(a[k], xa); push(b[k], xb);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

/** The temper line: a pale edge band whose boundary follows each sword's hamon. */
export function hamonTexture(kind: Look["hamon"]) {
  const W = 512;
  const H = 64;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#9aa3a8";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#eef1f2";
  for (let x = 0; x < W; x++) {
    const u = x / W;
    const wave =
      kind === "suguha" ? 0 : kind === "gunome" ? 0.07 * Math.abs(Math.sin(u * 58)) : 0.05 * Math.sin(u * 17 + 1.3);
    const v = 0.2 + wave;
    // v = 0 is the edge (bottom of the canvas after the flip below)
    ctx.fillRect(x, H - v * H, 1, v * H);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = true;
  return tex;
}

/** Tsuka-ito: the wrap crossing over ray skin, leaving the diamond windows. */
export function wrapTexture(look: Look) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = look.wrap;
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = look.same;
  ctx.beginPath();
  ctx.moveTo(32, 14);
  ctx.lineTo(48, 32);
  ctx.lineTo(32, 50);
  ctx.lineTo(16, 32);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 9);
  return tex;
}

/** The guard, drawn as a polar outline and extruded. */
export function tsubaGeometry(kind: Look["tsuba"]) {
  const r = (a: number) => {
    if (kind === "maru") return 0.15;
    if (kind === "mokko") return 0.135 + 0.022 * Math.cos(4 * a);
    // Rounded square: a superellipse
    const n = 4;
    return 0.145 / Math.pow(Math.abs(Math.cos(a)) ** n + Math.abs(Math.sin(a)) ** n, 1 / n);
  };
  const s = new THREE.Shape();
  const steps = 96;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const p = [Math.cos(a) * r(a) * 0.86, Math.sin(a) * r(a)] as const;
    if (i === 0) s.moveTo(p[0], p[1]);
    else s.lineTo(p[0], p[1]);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.024, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 1 });
  g.translate(0, 0, -0.012);
  return g;
}

/** The scabbard follows the blade's curve, flattened to an oval section. */
export function sayaGeometry() {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 24; i++) {
    const x = -0.01 + (i / 24) * (BLADE + 0.08);
    const xb = Math.min(x, BLADE);
    pts.push(new THREE.Vector3(x, (spine(xb) + spine(xb) - width(xb)) / 2, 0));
  }
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.068, 12, false);
  g.scale(1, 1, 0.52);
  return g;
}

/** Mid-height of the blade at its base, where the handle and fittings line up. */
export const BASE_Y = spine(0) - width(0) / 2;
