import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// A spiral galaxy generated in code and animated on the GPU.
// Each particle orbits at a speed that falls off with distance (differential rotation),
// and the camera flies a path through it as the page scrolls.

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute vec3 aRandomness;
  varying vec3 vColor;

  void main() {
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    float angle = atan(modelPosition.x, modelPosition.z);
    float dist = length(modelPosition.xz);
    angle += (1.0 / max(dist, 0.25)) * uTime * 0.18;
    modelPosition.x = cos(angle) * dist;
    modelPosition.z = sin(angle) * dist;
    modelPosition.xyz += aRandomness;

    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / -viewPosition.z);
    vColor = color;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    float strength = pow(1.0 - d, 9.0);
    gl_FragColor = vec4(vColor * strength, 1.0);
  }
`;

const buildGalaxy = (count) => {
  const radius = 6;
  const branches = 5;
  const spin = 1.15;
  const randomness = 0.38;
  const power = 3;
  const inside = new THREE.Color("#ffc2ef");
  const mid = new THREE.Color("#9d7bff");
  const outside = new THREE.Color("#3f8cff");

  const positions = new Float32Array(count * 3);
  const randoms = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const c = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const r = Math.pow(Math.random(), 1.4) * radius;
    const branchAngle = ((i % branches) / branches) * Math.PI * 2;
    positions[i3] = Math.cos(branchAngle) * r;
    positions[i3 + 1] = 0;
    positions[i3 + 2] = Math.sin(branchAngle) * r;

    const rand = () => Math.pow(Math.random(), power) * (Math.random() < 0.5 ? 1 : -1) * randomness * (r * 0.6 + 0.3);
    randoms[i3] = rand();
    randoms[i3 + 1] = rand() * 0.55;
    randoms[i3 + 2] = rand();
    // twist the arm
    const twist = r * spin;
    const x = positions[i3];
    const z = positions[i3 + 2];
    positions[i3] = x * Math.cos(twist) - z * Math.sin(twist);
    positions[i3 + 2] = x * Math.sin(twist) + z * Math.cos(twist);

    const t = r / radius;
    if (t < 0.35) c.copy(inside).lerp(mid, t / 0.35);
    else c.copy(mid).lerp(outside, (t - 0.35) / 0.65);
    if (Math.random() < 0.04) c.set("#ffffff");
    colors[i3] = c.r;
    colors[i3 + 1] = c.g;
    colors[i3 + 2] = c.b;
    scales[i] = Math.random() * 0.9 + 0.2;
  }
  return { positions, randoms, colors, scales };
};

const buildStars = (count) => {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 18 + Math.random() * 30;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  return positions;
};

const GalaxyPoints = ({ count, animate }) => {
  const material = useRef();
  const group = useRef();
  const { gl } = useThree();
  const data = useMemo(() => buildGalaxy(count), [count]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 26 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    }),
    [gl]
  );

  useFrame((_, delta) => {
    if (animate && material.current) material.current.uniforms.uTime.value += Math.min(delta, 0.05);
  });

  return (
    <group ref={group} rotation={[0.18, 0, 0.08]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach='attributes-position' args={[data.positions, 3]} />
          <bufferAttribute attach='attributes-aRandomness' args={[data.randoms, 3]} />
          <bufferAttribute attach='attributes-color' args={[data.colors, 3]} />
          <bufferAttribute attach='attributes-aScale' args={[data.scales, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={material}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          vertexColors
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

const Backdrop = ({ count, animate }) => {
  const ref = useRef();
  const positions = useMemo(() => buildStars(count), [count]);
  useFrame((_, d) => {
    if (animate && ref.current) ref.current.rotation.y += d * 0.004;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach='attributes-position' args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} sizeAttenuation color='#cfe9ff' transparent opacity={0.85} depthWrite={false} />
    </points>
  );
};

// Camera path: high above the disc → sweeping orbit → down through the arms → pull back.
const CameraRig = ({ animate }) => {
  const { camera } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const smooth = useRef({ p: 0, x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight || 1;
    const target = Math.min(Math.max(window.scrollY / max, 0), 1);
    const s = smooth.current;
    const k = animate ? 0.06 : 1;
    s.p += (target - s.p) * k;
    s.x += (pointer.current.x - s.x) * (animate ? 0.04 : 0);
    s.y += (pointer.current.y - s.y) * (animate ? 0.04 : 0);

    const p = s.p;
    // Portrait screens: pull back and centre the core so the galaxy stays in frame.
    const portrait = camera.aspect < 1;
    const angle = -0.6 + p * Math.PI * 1.35;
    const radius = (7.2 - Math.sin(p * Math.PI) * 3.6 + p * 1.5) * (portrait ? 1.55 : 1);
    const height = 3.6 - Math.sin(p * Math.PI * 0.9) * 2.9 + p * 0.8;
    camera.position.set(Math.sin(angle) * radius + s.x * 0.6, height - s.y * 0.4, Math.cos(angle) * radius);
    // look slightly ahead of the core so the hero text sits over empty sky on the left
    camera.lookAt(portrait ? 0 : -1.2 + p * 1.2, portrait ? -0.6 : 0, 0);
  });
  return null;
};

const Galaxy = ({ dense = true, animate = true }) => (
  <Canvas
    dpr={[1, 1.5]}
    camera={{ fov: 55, near: 0.1, far: 120, position: [0, 3.6, 7] }}
    gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
    frameloop={animate ? "always" : "demand"}
  >
    <GalaxyPoints count={dense ? 70000 : 22000} animate={animate} />
    <Backdrop count={dense ? 2500 : 1200} animate={animate} />
    <CameraRig animate={animate} />
  </Canvas>
);

export default Galaxy;
