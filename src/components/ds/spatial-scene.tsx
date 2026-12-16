import * as React from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, PresentationControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { canvasTexture } from "./spatial-textures";
import { GameRelic, ProductBottle } from "./spatial-studies";

export type SpatialSceneName = "watch" | "artifact" | "game" | "product";

// 3D material colors are physical surface colors (metal, glass), not UI tokens.
const GOLD = "#c9a96e";
const DIAL = "#16161a";
const IVORY = "#f3efe6";

function useTextures() {
  return React.useMemo(() => {
    // guilloché sunburst dial with printed minute track
    const dial = canvasTexture(1024, (c, s) => {
      const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); g.addColorStop(0, "#2a3a34"); g.addColorStop(1, "#0f1714");
      c.fillStyle = g; c.fillRect(0, 0, s, s); c.translate(s / 2, s / 2);
      for (let i = 0; i < 720; i++) { c.rotate(Math.PI / 360); c.strokeStyle = i % 2 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.18)"; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, s / 2); c.stroke(); }
      c.strokeStyle = "rgba(255,255,255,.06)"; for (let r = 40; r < s * .3; r += 9) { c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke(); }
      for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; c.save(); c.rotate(a); c.fillStyle = "rgba(243,239,230,.7)"; c.fillRect(-1.5, -s * .47, 3, i % 5 ? 14 : 26); c.restore(); }
      c.fillStyle = "#c9a96e"; c.font = "italic 54px serif"; c.textAlign = "center"; c.fillText("Elegance", 0, -s * .18);
      c.font = "22px monospace"; c.fillStyle = "rgba(243,239,230,.65)"; c.fillText("AUTOMATIC · ZA", 0, s * .2);
    });
    // brushed metal roughness/bump
    const brushed = canvasTexture(512, (c, s) => {
      c.fillStyle = "#808080"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 4000; i++) { const v = 100 + Math.random() * 80; c.fillStyle = `rgba(${v},${v},${v},.35)`; c.fillRect(Math.random() * s, Math.random() * s, Math.random() * 120 + 20, 1); }
    }, 2);
    // pebbled leather with stitch line
    const leather = canvasTexture(512, (c, s) => {
      c.fillStyle = "#3a2a20"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 9000; i++) { const v = Math.random(); c.fillStyle = v > .5 ? "rgba(255,230,200,.05)" : "rgba(0,0,0,.18)"; c.beginPath(); c.arc(Math.random() * s, Math.random() * s, Math.random() * 3 + .5, 0, Math.PI * 2); c.fill(); }
      c.strokeStyle = "#e8dcc4"; c.lineWidth = 4; c.setLineDash([18, 14]); [40, s - 40].forEach(x => { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, s); c.stroke(); });
    });
    const leatherBump = canvasTexture(256, (c, s) => { c.fillStyle = "#777"; c.fillRect(0, 0, s, s); for (let i = 0; i < 5000; i++) { c.fillStyle = Math.random() > .5 ? "#fff" : "#000"; c.globalAlpha = .25; c.beginPath(); c.arc(Math.random() * s, Math.random() * s, Math.random() * 2 + .5, 0, Math.PI * 2); c.fill(); } }, 3);
    dial.center.set(0.5, 0.5); dial.rotation = Math.PI / 2;
    return { dial, brushed, leather, leatherBump };
  }, []);
}

function Watch({ animate }: { animate: boolean }) {
  const tex = useTextures();
  const hour = React.useRef<THREE.Group>(null);
  const minute = React.useRef<THREE.Group>(null);
  const second = React.useRef<THREE.Group>(null);
  useFrame(() => {
    const d = new Date();
    const s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
    if (second.current) second.current.rotation.z = -(s / 60) * Math.PI * 2;
    if (minute.current) minute.current.rotation.z = -(m / 60) * Math.PI * 2;
    if (hour.current) hour.current.rotation.z = -(h / 12) * Math.PI * 2;
  });
  const gold = <meshPhysicalMaterial color={GOLD} metalness={1} roughness={0.32} roughnessMap={tex.brushed} bumpMap={tex.brushed} bumpScale={0.6} clearcoat={0.4} clearcoatRoughness={0.15} />;
  return (
    <Float speed={animate ? 1.4 : 0} rotationIntensity={animate ? 0.4 : 0} floatIntensity={animate ? 0.6 : 0}>
      <group rotation={[0.15, -0.35, 0]}>
        {/* strap */}
        <RoundedBox args={[1.05, 1.6, 0.18]} radius={0.08} position={[0, 1.55, -0.12]}><meshStandardMaterial map={tex.leather} bumpMap={tex.leatherBump} bumpScale={1.5} roughness={0.82} /></RoundedBox>
        <RoundedBox args={[1.05, 1.6, 0.18]} radius={0.08} position={[0, -1.55, -0.12]}><meshStandardMaterial map={tex.leather} bumpMap={tex.leatherBump} bumpScale={1.5} roughness={0.82} /></RoundedBox>
        {/* case */}
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1, 1, 0.32, 96]} />{gold}</mesh>
        <mesh position={[1.05, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.09, 0.09, 0.18, 24]} />{gold}</mesh>
        <mesh position={[0, 0, 0.17]}><torusGeometry args={[0.93, 0.07, 24, 120]} />{gold}</mesh>
        {Array.from({ length: 60 }, (_, i) => { const a = i / 60 * Math.PI * 2; return <mesh key={`f${i}`} position={[Math.sin(a) * 0.93, Math.cos(a) * 0.93, 0.23]} rotation={[0, 0, -a]}><boxGeometry args={[0.012, 0.09, 0.02]} /><meshStandardMaterial color="#8a6f3e" metalness={1} roughness={0.4} /></mesh>; })}
        {/* dial */}
        <mesh position={[0, 0, 0.165]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.86, 0.86, 0.01, 96]} /><meshPhysicalMaterial map={tex.dial} roughness={0.38} metalness={0.5} clearcoat={0.6} /></mesh>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.sin(a) * 0.72, Math.cos(a) * 0.72, 0.18]} rotation={[0, 0, -a]}>
              <boxGeometry args={[i % 3 === 0 ? 0.06 : 0.035, i % 3 === 0 ? 0.18 : 0.1, 0.02]} />{gold}
            </mesh>
          );
        })}
        <group ref={hour} position={[0, 0, 0.19]}><mesh position={[0, 0.22, 0]}><boxGeometry args={[0.06, 0.44, 0.02]} /><meshStandardMaterial color={IVORY} /></mesh></group>
        <group ref={minute} position={[0, 0, 0.2]}><mesh position={[0, 0.32, 0]}><boxGeometry args={[0.04, 0.64, 0.02]} /><meshStandardMaterial color={IVORY} /></mesh></group>
        <group ref={second} position={[0, 0, 0.21]}><mesh position={[0, 0.3, 0]}><boxGeometry args={[0.015, 0.7, 0.01]} />{gold}</mesh></group>
        <mesh position={[0, 0, 0.22]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.05, 0.05, 0.02, 24]} />{gold}</mesh>
        {/* crystal */}
        <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.9, 0.9, 0.04, 96]} /><meshPhysicalMaterial transparent opacity={0.18} roughness={0} clearcoat={1} color="white" /></mesh>
      </group>
    </Float>
  );
}

function Artifact({ animate }: { animate: boolean }) {
  const knot = React.useRef<THREE.Mesh>(null);
  useFrame((_, dt) => { if (animate && knot.current) knot.current.rotation.y += Math.min(dt, 0.05) * 0.4; });
  return (
    <Float speed={animate ? 1.2 : 0} floatIntensity={animate ? 0.8 : 0} rotationIntensity={animate ? 0.3 : 0}>
      <mesh ref={knot}><torusKnotGeometry args={[0.8, 0.26, 220, 32]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={0.18} /></mesh>
      <mesh position={[1.5, 0.9, -0.6]}><sphereGeometry args={[0.38, 64, 64]} /><meshPhysicalMaterial color={IVORY} roughness={0.05} clearcoat={1} /></mesh>
      <mesh position={[-1.6, -0.7, -0.4]}><icosahedronGeometry args={[0.32, 0]} /><meshStandardMaterial color={DIAL} roughness={0.3} metalness={0.6} /></mesh>
    </Float>
  );
}

/** Touch devices and low-core machines get a lighter render path: fewer pixels, half the frame rate, one shadow bake. */
const lite = window.matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency ?? 8) <= 4;

/** Drives a demand-mode canvas at about 30fps while it is on screen. */
function HalfRate({ active }: { active: boolean }) {
  const invalidate = useThree(state => state.invalidate);
  React.useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => invalidate(), 33);
    return () => window.clearInterval(id);
  }, [active, invalidate]);
  return null;
}

export default function SpatialScene({ scene, animate, active, onReady }: { scene: SpatialSceneName; animate: boolean; active: boolean; onReady: () => void }) {
  return (
    <Canvas frameloop={active && !lite ? "always" : "demand"} dpr={lite ? [1, 1.5] : [1, 2]} camera={{ position: [0, 0, scene === "product" ? 7.8 : 6.8], fov: 38 }} gl={{ antialias: !lite, alpha: true, powerPreference: "high-performance" }} onCreated={() => onReady()}>
      {lite ? <HalfRate active={active} /> : null}
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <Environment resolution={lite ? 128 : 256}>
        <Lightformer intensity={2.5} position={[0, 5, 2]} scale={[10, 10, 1]} />
        <Lightformer intensity={1.2} color="#f5e6c8" position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
        <Lightformer intensity={1} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[20, 2, 1]} />
      </Environment>
      <PresentationControls global={false} cursor snap polar={[-0.4, 0.4]} azimuth={[-0.8, 0.8]}>
        {scene === "watch" ? <Watch animate={animate} /> : scene === "artifact" ? <Artifact animate={animate} /> : scene === "game" ? <GameRelic animate={animate} /> : <ProductBottle animate={animate} />}
      </PresentationControls>
      <ContactShadows position={[0, scene === "product" ? -1.55 : -2.1, 0]} opacity={0.35} scale={8} blur={2.6} far={4} resolution={lite ? 256 : 512} frames={lite ? 1 : Infinity} />
    </Canvas>
  );
}
