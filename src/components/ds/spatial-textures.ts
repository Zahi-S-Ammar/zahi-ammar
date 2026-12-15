import * as THREE from "three";

/** Procedural texture factory shared by the real-time material studies. */
export function canvasTexture(size: number, draw: (c: CanvasRenderingContext2D, s: number) => void, repeat = 1) {
  const el = document.createElement("canvas"); el.width = el.height = size;
  const c = el.getContext("2d")!; draw(c, size);
  const t = new THREE.CanvasTexture(el); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 8;
  return t;
}
