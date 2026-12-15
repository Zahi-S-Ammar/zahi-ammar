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
    // Fine vertical knurling for the cap side.
    const knurl = canvasTexture(256, (c, s) => {
      for (let x = 0; x < s; x += 8) { const g = c.createLinearGradient(x, 0, x + 8, 0); g.addColorStop(0, "#444"); g.addColorStop(.5, "#ddd"); g.addColorStop(1, "#444"); c.fillStyle = g; c.fillRect(x, 0, 8, s); }
    }, 3);
    // Honed travertine for the plinth.
    const stone = canvasTexture(512, (c, s) => {
      c.fillStyle = "#d8cdbb"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 260; i++) { const y = Math.random() * s; c.strokeStyle = `rgba(${150 + Math.random() * 70},${135 + Math.random() * 60},${110 + Math.random() * 50},${.08 + Math.random() * .2})`; c.lineWidth = .5 + Math.random() * 3; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(s * .3, y + Math.random() * 14 - 7, s * .7, y + Math.random() * 14 - 7, s, y + Math.random() * 10 - 5); c.stroke(); }
      for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(90,75,55,${Math.random() * .35})`; c.beginPath(); c.ellipse(Math.random() * s, Math.random() * s, 1 + Math.random() * 5, .6 + Math.random() * 1.4, 0, 0, Math.PI * 2); c.fill(); }
    });
    stone.colorSpace = THREE.SRGBColorSpace;
    const label = canvasTexture(1024, (c, s) => {
      c.fillStyle = "#f3eee4"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(120,100,70,${Math.random() * .05})`; c.fillRect(Math.random() * s, Math.random() * s, 2, 2); }
      c.strokeStyle = "#a5844f"; c.lineWidth = 4; c.strokeRect(40, 40, s - 80, s - 80);
      c.fillStyle = "#1b1b1c"; c.textAlign = "center"; c.font = "54px monospace"; c.fillText("Z A H I   A T E L I E R", s / 2, 200);
      c.font = "190px Georgia"; c.fillText("No. 01", s / 2, 470);
      c.fillStyle = "#9a783e"; c.font = "italic 88px Georgia"; c.fillText("Lumière", s / 2, 640);
      c.fillRect(s / 2 - 90, 705, 180, 3);
      c.fillStyle = "#333236"; c.font = "40px monospace"; c.fillText("EAU DE PARFUM", s / 2, 800); c.font = "30px monospace"; c.fillText("50 ML  ·  1.7 FL OZ", s / 2, 870);
    });
    label.colorSpace = THREE.SRGBColorSpace;
    return { knurl, stone, label };
  }, []);
}

/** A motion-ad perfume study: heavy clear glass, amber liquid, a dip tube and a polished cap on honed stone. */
export function ProductBottle({ animate }: StudyProps) {
  const tex = useProductTextures();
  const product = React.useRef<THREE.Group>(null);
  // Cap profile with chamfered top and bottom edges, spun on a lathe.
  const cap = React.useMemo(() => new THREE.LatheGeometry([[0, 0], [.4, 0], [.44, .04], [.44, .72], [.4, .78], [.3, .8], [0, .8]].map(([x, y]) => new THREE.Vector2(x, y)), 96), []);
  useFrame((_, dt) => {
    if (animate && product.current) product.current.rotation.y += Math.min(dt, .05) * .22;
  });
  return <Float speed={animate ? 1 : 0} rotationIntensity={animate ? .06 : 0} floatIntensity={animate ? .25 : 0}>
    <group ref={product} position={[0, -.02, 0]} rotation={[0, -.45, 0]}>
      {/* Opaque contents first, so they refract through the glass. */}
      <RoundedBox args={[1.42, 1.5, .56]} radius={.1} smoothness={6} position={[0, -.17, 0]}>
        <meshPhysicalMaterial color="#c9822b" emissive="#7a3f0c" emissiveIntensity={.35} roughness={.08} metalness={0} clearcoat={1} clearcoatRoughness={.05} />
      </RoundedBox>
      <mesh position={[0, .1, 0]}><cylinderGeometry args={[.02, .02, 2.05, 12]} /><meshStandardMaterial color="#f1ede4" roughness={.35} /></mesh>
      <mesh position={[0, .6, 0]}><boxGeometry args={[1.38, .012, .52]} /><meshStandardMaterial color="#f0c98a" roughness={.2} /></mesh>
      {/* Heavy clear glass body with a thick base. */}
      <RoundedBox args={[1.7, 2.3, .86]} radius={.14} smoothness={8}>
        <meshPhysicalMaterial color="#dbe6e0" transmission={1} thickness={.35} ior={1.45} roughness={.04} attenuationColor="#9fb8ab" attenuationDistance={2.2} envMapIntensity={.45} specularIntensity={.6} />
      </RoundedBox>
      <mesh position={[0, -.02, .436]}><planeGeometry args={[.98, .98]} /><meshBasicMaterial map={tex.label} toneMapped={false} /></mesh>
      {/* Neck, crimped collar and cap. */}
      <mesh position={[0, 1.22, 0]}><cylinderGeometry args={[.26, .3, .16, 48]} /><meshPhysicalMaterial color="#dbe6e0" transmission={1} thickness={.2} ior={1.45} roughness={.05} envMapIntensity={.45} /></mesh>
      <mesh position={[0, 1.35, 0]}><cylinderGeometry args={[.33, .33, .12, 64]} /><meshStandardMaterial color="#d8bc82" metalness={1} roughness={.18} /></mesh>
      <mesh position={[0, 1.35, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.33, .022, 12, 64]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={.22} /></mesh>
      <mesh geometry={cap} position={[0, 1.42, 0]}><meshPhysicalMaterial color={GOLD} metalness={1} roughness={.14} clearcoat={.6} clearcoatRoughness={.1} bumpMap={tex.knurl} bumpScale={.02} envMapIntensity={1.4} /></mesh>
    </group>
    <mesh position={[0, -1.32, 0]}><cylinderGeometry args={[1.5, 1.5, .26, 96]} /><meshStandardMaterial map={tex.stone} bumpMap={tex.stone} bumpScale={.015} roughness={.72} /></mesh>
    <pointLight position={[2, 2, 2.5]} color="#ffe2a8" intensity={2.2} distance={7} />
    <pointLight position={[-2.2, .6, 1.5]} color="#ffffff" intensity={1.2} distance={6} />
  </Float>;
}
