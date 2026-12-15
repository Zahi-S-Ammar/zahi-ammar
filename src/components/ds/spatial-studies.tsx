import * as React from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { canvasTexture } from "./spatial-textures";

// Physical surface colors for the game relic and product film study.
const GOLD = "#c9a96e";
const RUNE = "#8ff7e5";

interface StudyProps { animate: boolean }

function useGameTextures() {
  return React.useMemo(() => {
    const metal = canvasTexture(512, (c, s) => {
      const g = c.createLinearGradient(0, 0, s, 0); g.addColorStop(0, "#26323b"); g.addColorStop(.45, "#b5c3c7"); g.addColorStop(.55, "#53636c"); g.addColorStop(1, "#172129");
      c.fillStyle = g; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 1800; i++) { const v = 120 + Math.random() * 120; c.strokeStyle = `rgba(${v},${v},${v},${Math.random() * .16})`; c.lineWidth = Math.random() + .3; const x = Math.random() * s, y = Math.random() * s; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.random() * 5, y + 30 + Math.random() * 170); c.stroke(); }
    });
    metal.colorSpace = THREE.SRGBColorSpace;
    const metalBump = canvasTexture(256, (c, s) => {
      c.fillStyle = "#777"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 1000; i++) { c.strokeStyle = Math.random() > .5 ? "#999" : "#555"; c.globalAlpha = .3; const x = Math.random() * s, y = Math.random() * s; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 1, y + 30 + Math.random() * 90); c.stroke(); }
    }, 2);
    const stone = canvasTexture(512, (c, s) => {
      c.fillStyle = "#171b24"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 4500; i++) { const v = 25 + Math.random() * 55; c.fillStyle = `rgba(${v},${v + 5},${v + 14},.45)`; c.beginPath(); c.arc(Math.random() * s, Math.random() * s, Math.random() * 3, 0, Math.PI * 2); c.fill(); }
      c.strokeStyle = "rgba(143,247,229,.16)"; c.lineWidth = 2; for (let i = 0; i < 16; i++) { const x = Math.random() * s, y = Math.random() * s; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40, y + 70); c.lineTo(x + 18, y + 130); c.stroke(); }
    });
    stone.colorSpace = THREE.SRGBColorSpace;
    const grip = canvasTexture(256, (c, s) => {
      c.fillStyle = "#17191f"; c.fillRect(0, 0, s, s);
      c.strokeStyle = "#41444c"; c.lineWidth = 5; for (let y = -s; y < s * 2; y += 22) { c.beginPath(); c.moveTo(0, y); c.lineTo(s, y + s); c.stroke(); }
    }, 3);
    grip.colorSpace = THREE.SRGBColorSpace;
    const runes = canvasTexture(512, (c, s) => {
      c.clearRect(0, 0, s, s); c.strokeStyle = RUNE; c.lineWidth = 13; c.lineCap = "square"; c.shadowColor = RUNE; c.shadowBlur = 18;
      const rune = (y: number, flip: boolean) => { c.save(); c.translate(s / 2, y); c.scale(flip ? -1 : 1, 1); c.beginPath(); c.moveTo(-70, -65); c.lineTo(0, 0); c.lineTo(-70, 65); c.moveTo(0, 0); c.lineTo(70, -60); c.moveTo(0, 0); c.lineTo(60, 70); c.moveTo(-35, -32); c.lineTo(45, -32); c.stroke(); c.restore(); };
      rune(100, false); rune(255, true); rune(410, false);
    });
    runes.colorSpace = THREE.SRGBColorSpace;
    return { metal, metalBump, stone, grip, runes };
  }, []);
}

const SHARD_POSITIONS: [number, number, number][] = [[1.3, .9, -.5], [-1.25, .35, -.2], [.95, -.9, .1], [-1.05, -1.25, -.45], [.55, 1.8, -.6]];

/** A rune-forged Aetherborn relic with scratched metal, carved stone and a wrapped grip. */
export function GameRelic({ animate }: StudyProps) {
  const tex = useGameTextures();
  const relic = React.useRef<THREE.Group>(null);
  const orbit = React.useRef<THREE.Group>(null);
  const blade = React.useMemo(() => {
    const shape = new THREE.Shape(); shape.moveTo(-.22, -1.4); shape.lineTo(.22, -1.4); shape.lineTo(.3, .95); shape.lineTo(0, 1.62); shape.lineTo(-.3, .95); shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: .1, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .035, bevelThickness: .035 }); geometry.center(); return geometry;
  }, []);
  useFrame((state, dt) => {
    if (!animate) return;
    if (relic.current) relic.current.rotation.y += Math.min(dt, .05) * .24;
    if (orbit.current) { orbit.current.rotation.y -= Math.min(dt, .05) * .35; orbit.current.rotation.z = Math.sin(state.clock.elapsedTime * .45) * .16; }
  });
  return <Float speed={animate ? 1.1 : 0} rotationIntensity={animate ? .16 : 0} floatIntensity={animate ? .5 : 0}>
    <group ref={relic} scale={.84} rotation={[.08, -.4, -.06]}>
      <mesh geometry={blade} position={[0, .45, 0]}><meshStandardMaterial map={tex.metal} bumpMap={tex.metalBump} bumpScale={.035} metalness={.96} roughness={.28} /></mesh>
      <mesh position={[0, .65, .095]}><planeGeometry args={[.32, 1.75]} /><meshBasicMaterial map={tex.runes} transparent depthWrite={false} toneMapped={false} /></mesh>
      <RoundedBox args={[1.45, .17, .24]} radius={.06} position={[0, -1.03, 0]}><meshStandardMaterial color={GOLD} metalness={1} roughness={.3} bumpMap={tex.metalBump} bumpScale={.025} /></RoundedBox>
      <mesh position={[.78, -1.03, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[.15, .36, 4]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={.3} /></mesh>
      <mesh position={[-.78, -1.03, 0]} rotation={[0, 0, Math.PI / 2]}><coneGeometry args={[.15, .36, 4]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={.3} /></mesh>
      <mesh position={[0, -1.63, 0]}><cylinderGeometry args={[.14, .16, 1.05, 32]} /><meshStandardMaterial map={tex.grip} roughness={.85} bumpMap={tex.grip} bumpScale={.04} /></mesh>
      {Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[0, -1.2 - i * .145, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.155, .018, 8, 32]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={.35} /></mesh>)}
      <mesh position={[0, -2.25, 0]}><icosahedronGeometry args={[.29, 1]} /><meshPhysicalMaterial color="#3b9c91" emissive={RUNE} emissiveIntensity={.35} roughness={.12} metalness={.25} clearcoat={1} /></mesh>
      <pointLight position={[0, .5, 1]} color={RUNE} intensity={2.2} distance={4} />
    </group>
    <group ref={orbit}>
      {SHARD_POSITIONS.map((position, i) => <mesh key={i} position={position} rotation={[i * .7, i * .4, i]} scale={.7 + i * .08}><tetrahedronGeometry args={[.24, 1]} /><meshStandardMaterial map={tex.stone} bumpMap={tex.stone} bumpScale={.08} roughness={.78} metalness={.18} /></mesh>)}
      <mesh rotation={[Math.PI / 2.3, .2, 0]}><torusGeometry args={[1.5, .012, 8, 128]} /><meshBasicMaterial color={RUNE} transparent opacity={.55} toneMapped={false} /></mesh>
    </group>
  </Float>;
}

function useProductTextures() {
  return React.useMemo(() => {
    const glass = canvasTexture(512, (c, s) => {
      c.fillStyle = "#888"; c.fillRect(0, 0, s, s);
      for (let x = 0; x < s; x += 16) { const g = c.createLinearGradient(x, 0, x + 16, 0); g.addColorStop(0, "#666"); g.addColorStop(.45, "#aaa"); g.addColorStop(1, "#666"); c.fillStyle = g; c.fillRect(x, 0, 16, s); }
      for (let i = 0; i < 600; i++) { c.fillStyle = "rgba(255,255,255,.08)"; c.fillRect(Math.random() * s, Math.random() * s, 1, 30); }
    }, 2);
    const cap = canvasTexture(256, (c, s) => {
      c.fillStyle = "#777"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 1400; i++) { const v = 80 + Math.random() * 120; c.strokeStyle = `rgba(${v},${v},${v},.35)`; const y = Math.random() * s; c.beginPath(); c.moveTo(0, y); c.lineTo(s, y + Math.random() * 2); c.stroke(); }
    }, 2);
    const label = canvasTexture(1024, (c, s) => {
      c.fillStyle = "#eee9df"; c.fillRect(0, 0, s, s); c.strokeStyle = "#a5844f"; c.lineWidth = 5; c.strokeRect(45, 45, s - 90, s - 90); c.strokeRect(60, 60, s - 120, s - 120);
      c.fillStyle = "#1b1b1c"; c.textAlign = "center"; c.font = "58px monospace"; c.fillText("ZAHI ATELIER", s / 2, 210);
      c.font = "170px Georgia"; c.fillText("No. 01", s / 2, 455);
      c.fillStyle = "#9a783e"; c.font = "italic 82px Georgia"; c.fillText("Lumière", s / 2, 610);
      c.fillStyle = "#333236"; c.font = "38px monospace"; c.fillText("EAU DE PARFUM", s / 2, 770); c.font = "28px monospace"; c.fillText("50 ML  ·  OBJECT STUDY", s / 2, 845);
    });
    label.colorSpace = THREE.SRGBColorSpace;
    return { glass, cap, label };
  }, []);
}

/** A motion-ad perfume study with fluted glass, golden liquid and a brushed cap. */
export function ProductBottle({ animate }: StudyProps) {
  const tex = useProductTextures();
  const product = React.useRef<THREE.Group>(null);
  const rings = React.useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!animate) return;
    if (product.current) product.current.rotation.y += Math.min(dt, .05) * .22;
    if (rings.current) { rings.current.rotation.y -= Math.min(dt, .05) * .18; rings.current.rotation.z += Math.min(dt, .05) * .08; }
  });
  return <Float speed={animate ? 1 : 0} rotationIntensity={animate ? .08 : 0} floatIntensity={animate ? .35 : 0}>
    <group ref={product} position={[0, .12, 0]} rotation={[0, -.45, 0]}>
      <RoundedBox args={[1.8, 2.35, .9]} radius={.16} smoothness={5}>
        <meshPhysicalMaterial color="#b9cec4" transmission={.9} attenuationColor="#8faf9f" attenuationDistance={1.4} thickness={.5} roughness={.1} ior={1.47} clearcoat={1} clearcoatRoughness={.06} bumpMap={tex.glass} bumpScale={.018} />
      </RoundedBox>
      <RoundedBox args={[1.55, 1.35, .64]} radius={.1} position={[0, -.38, 0]}>
        <meshPhysicalMaterial color="#a76623" transmission={.18} transparent opacity={.88} roughness={.16} thickness={.4} clearcoat={.7} />
      </RoundedBox>
      <mesh position={[0, -.02, .461]}><planeGeometry args={[1.3, 1.25]} /><meshBasicMaterial map={tex.label} toneMapped={false} /></mesh>
      <mesh position={[0, 1.32, 0]}><cylinderGeometry args={[.36, .4, .36, 48]} /><meshPhysicalMaterial color="#dce8e2" transmission={.9} thickness={.25} roughness={.12} /></mesh>
      <mesh position={[0, 1.8, 0]}><cylinderGeometry args={[.48, .48, .72, 64]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={.28} bumpMap={tex.cap} bumpScale={.045} /></mesh>
      {Array.from({ length: 36 }, (_, i) => { const a = i / 36 * Math.PI * 2; return <mesh key={i} position={[Math.sin(a) * .48, 1.8, Math.cos(a) * .48]} rotation={[0, a, 0]}><boxGeometry args={[.018, .62, .022]} /><meshStandardMaterial color="#d8bc82" metalness={1} roughness={.24} /></mesh>; })}
      <mesh position={[0, 2.17, 0]}><cylinderGeometry args={[.44, .48, .05, 64]} /><meshStandardMaterial color="#d7bd87" metalness={1} roughness={.2} /></mesh>
    </group>
    <group ref={rings}>
      <mesh rotation={[1.15, .25, .3]}><torusGeometry args={[1.65, .012, 8, 160]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={.25} /></mesh>
      <mesh rotation={[1.8, -.4, -.25]}><torusGeometry args={[1.9, .008, 8, 160]} /><meshBasicMaterial color="#dbc59b" transparent opacity={.65} /></mesh>
    </group>
    <mesh position={[0, -1.35, 0]}><cylinderGeometry args={[1.45, 1.65, .18, 64]} /><meshStandardMaterial color="#202023" metalness={.55} roughness={.32} /></mesh>
    <pointLight position={[2, 2, 2]} color="#ffe2a8" intensity={2.5} distance={6} />
  </Float>;
}
