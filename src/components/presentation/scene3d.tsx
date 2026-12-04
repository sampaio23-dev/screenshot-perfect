import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const CYAN = "#00f0ff";
const RED = "#ff1e00";

/** Camera keyframes along scroll progress (0..1). Car points along +X. */
const KEYS: { at: number; pos: [number, number, number]; look: [number, number, number] }[] = [
  { at: 0.0, pos: [7, 3.2, 9], look: [0, 0.6, 0] }, // wide establishing shot
  { at: 0.2, pos: [6, 2.6, 7.5], look: [0, 0.6, 0] },
  { at: 0.4, pos: [-0.9, 1.35, 0.01], look: [3, 0.9, 0] }, // cockpit / visor POV
  { at: 0.6, pos: [0.4, 1.1, 7], look: [0, 0.5, 0] }, // side view, airflow
  { at: 0.8, pos: [0.2, 13, 0.6], look: [0, 0, 0] }, // top-down tactical
  { at: 1.0, pos: [4.6, 0.55, -2.4], look: [1.4, 0.35, 0] }, // low front-wing sweep
];

const smooth = (t: number) => t * t * (3 - 2 * t);

function sample(p: number, pos: THREE.Vector3, look: THREE.Vector3) {
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1]!.at) i++;
  const a = KEYS[i]!;
  const b = KEYS[i + 1]!;
  const t = smooth(Math.min(1, Math.max(0, (p - a.at) / (b.at - a.at))));
  pos.set(...a.pos).lerp(new THREE.Vector3(...b.pos), t);
  look.set(...a.look).lerp(new THREE.Vector3(...b.look), t);
}

function wire(color: string, opacity = 0.9) {
  return <meshBasicMaterial color={color} wireframe transparent opacity={opacity} />;
}

/**
 * Procedural low-poly F1 silhouette.
 * GLB SWAP: replace this component's contents with
 *   const { scene } = useGLTF("/models/f1-car.glb");  // from @react-three/drei
 *   return <primitive object={scene} scale={...} />;
 * and wrap <Car /> in <Suspense> inside the Canvas.
 */
function Car() {
  return (
    <group>
      {/* body / monocoque */}
      <mesh position={[0, 0.45, 0]} scale={[4.2, 0.35, 0.7]}>
        <boxGeometry args={[1, 1, 1, 6, 2, 2]} />
        {wire(CYAN)}
      </mesh>
      {/* nose cone */}
      <mesh position={[2.7, 0.38, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.28, 1.4, 6]} />
        {wire(CYAN)}
      </mesh>
      {/* sidepods */}
      {[-0.65, 0.65].map((z) => (
        <mesh key={z} position={[-0.3, 0.45, z]} scale={[2, 0.4, 0.45]}>
          <boxGeometry args={[1, 1, 1, 4, 1, 1]} />
          {wire(CYAN, 0.6)}
        </mesh>
      ))}
      {/* halo */}
      <mesh position={[-0.6, 0.95, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.35, 0.03, 6, 16, Math.PI]} />
        {wire(RED)}
      </mesh>
      {/* front wing */}
      <mesh position={[3.3, 0.12, 0]} scale={[0.5, 0.05, 2.2]}>
        <boxGeometry args={[1, 1, 1, 2, 1, 6]} />
        {wire(RED)}
      </mesh>
      {/* rear wing */}
      <mesh position={[-2.2, 1.1, 0]} scale={[0.4, 0.06, 1.8]}>
        <boxGeometry args={[1, 1, 1, 2, 1, 6]} />
        {wire(RED)}
      </mesh>
      {[-0.85, 0.85].map((z) => (
        <mesh key={z} position={[-2.2, 0.75, z]} scale={[0.4, 0.7, 0.04]}>
          <boxGeometry />
          {wire(RED, 0.7)}
        </mesh>
      ))}
      {/* wheels */}
      {[
        [1.9, 1],
        [1.9, -1],
        [-1.6, 1.05],
        [-1.6, -1.05],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x!, 0.36, z!]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.36, 0.36, 0.38, 12, 1]} />
          {wire("#d8f6ff", 0.55)}
        </mesh>
      ))}
    </group>
  );
}

/** Floating VR visor frame. GLB SWAP: replace with useGLTF("/models/vr-headset.glb"). */
function Visor() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current) ref.current.position.y = 2.6 + Math.sin(s.clock.elapsedTime) * 0.12;
  });
  return (
    <group ref={ref} position={[-0.2, 2.6, 0]} rotation={[0, Math.PI / 2, 0]}>
      <mesh scale={[1.6, 0.6, 0.4]}>
        <boxGeometry args={[1, 1, 1, 4, 2, 1]} />
        {wire(CYAN)}
      </mesh>
      {[-0.4, 0.4].map((x) => (
        <mesh key={x} position={[x, 0, 0.21]}>
          <ringGeometry args={[0.16, 0.24, 20]} />
          <meshBasicMaterial color={RED} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.4]}>
        <torusGeometry args={[0.85, 0.02, 6, 32, Math.PI]} />
        {wire(CYAN, 0.6)}
      </mesh>
    </group>
  );
}

/** Wind-tunnel streamlines flowing over the car along -X. */
function Airflow({ progress }: { progress: React.MutableRefObject<number> }) {
  const COUNT = 900;
  const ref = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const c1 = new THREE.Color(CYAN);
    const c2 = new THREE.Color(RED);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = Math.random() * 14 - 7;
      positions[i * 3 + 1] = Math.random() * 2.2 + 0.05;
      positions[i * 3 + 2] = Math.random() * 3.6 - 1.8;
      const c = i % 5 === 0 ? c2 : c1;
      colors.set([c.r, c.g, c.b], i * 3);
    }
    return { positions, colors };
  }, []);
  useFrame((_, delta) => {
    const pts = ref.current;
    if (!pts) return;
    const dt = Math.min(delta, 0.05);
    const arr = pts.geometry.attributes["position"]!.array as Float32Array;
    for (let i = 0; i < COUNT; i++) {
      let x = arr[i * 3]! - dt * 6;
      if (x < -7) x = 7;
      arr[i * 3] = x;
      // lift over the body silhouette
      const base = (arr[i * 3 + 2]! ** 2 < 1.2 ? 0.95 : 0.2) * Math.exp(-((x / 2.6) ** 4));
      const y = arr[i * 3 + 1]!;
      if (y < base) arr[i * 3 + 1] = y + (base - y) * 0.2;
    }
    pts.geometry.attributes["position"]!.needsUpdate = true;
    // brightest during the side-view act (40-60%)
    const mat = pts.material as THREE.PointsMaterial;
    const p = progress.current;
    mat.opacity = 0.35 + 0.6 * Math.max(0, 1 - Math.abs(p - 0.5) / 0.2);
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function Rig({ progress }: { progress: React.MutableRefObject<number> }) {
  const { camera } = useThree();
  const target = useMemo(() => ({ pos: new THREE.Vector3(), look: new THREE.Vector3(), cur: new THREE.Vector3(0, 0.6, 0), p: 0 }), []);
  const car = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    target.p += (progress.current - target.p) * (1 - Math.exp(-4 * dt));
    sample(target.p, target.pos, target.look);
    camera.position.lerp(target.pos, 1 - Math.exp(-5 * dt));
    target.cur.lerp(target.look, 1 - Math.exp(-5 * dt));
    camera.lookAt(target.cur);
    if (car.current) car.current.rotation.y = Math.sin(target.p * Math.PI) * 0.15;
  });
  return (
    <group ref={car}>
      <Car />
      <Visor />
    </group>
  );
}

export function Scene3D() {
  const progress = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div className="scene-bg fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
      <Canvas dpr={[1, 1.75]} camera={{ fov: 50, position: [7, 3.2, 9] }} gl={{ antialias: true }}>
        <color attach="background" args={["#05070b"]} />
        <fog attach="fog" args={["#05070b", 8, 28]} />
        <gridHelper args={[60, 60, "#123040", "#0b1a24"]} />
        <Rig progress={progress} />
        <Airflow progress={progress} />
      </Canvas>
    </div>
  );
}
