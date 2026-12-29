import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { cosmos, cycleState, TIMELINE as T } from "../../lib/cosmos";

/*
  The life cycle of a universe, played once and then left running as a nebula.

  Every particle knows two places: a direction it is flung along by the Big Bang,
  and a home in a spiral galaxy. The vertex shader blends between them on the clock:
    singularity → Big Bang → cooling plasma → first stars → galaxy forms →
    stars burn out and drift apart → central black hole → evaporation → nebula.
  A full-screen "sky" shader behind the particles draws the singularity, the flash,
  the glow of the cooling plasma, the black hole and the final nebula.
*/

const GLSL_TIMES = `
  const float T_BANG = ${T.bang.toFixed(2)};
  const float T_COOL = ${T.cool.toFixed(2)};
  const float T_STARS = ${T.stars.toFixed(2)};
  const float T_FORM = ${T.form.toFixed(2)};
  const float T_FORMED = ${T.formed.toFixed(2)};
  const float T_DECAY = ${T.decay.toFixed(2)};
  const float T_BH = ${T.blackHole.toFixed(2)};
  const float T_EVAP = ${T.evaporate.toFixed(2)};
  const float T_NEB = ${T.nebula.toFixed(2)};
  const float T_END = ${T.end.toFixed(2)};
`;

/* ---------------- particles ---------------- */

const particleVertex = /* glsl */ `
  ${GLSL_TIMES}
  uniform float uT;
  uniform float uCrunch;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aSeed;
  attribute vec3 aDir;
  attribute vec3 aRandomness;
  varying vec3 vColor;

  void main() {
    float t = uT;

    // 1. Big Bang: flung outward, decelerating; then a slow turbulent drift.
    float e = max(t - T_BANG, 0.0);
    float expand = 1.0 - exp(-e * 1.5);
    vec3 cloud = aDir * expand * 9.0 * (0.3 + 0.7 * aSeed);
    float stir = smoothstep(4.0, 9.0, t);
    cloud += 0.35 * stir * vec3(sin(t * 0.6 + aSeed * 20.0), sin(t * 0.45 + aSeed * 13.0), cos(t * 0.5 + aSeed * 7.0));
    // Gravity wins: the cloud contracts, flattens and starts to spin.
    float collapse = smoothstep(T_STARS, T_FORMED, t);
    cloud *= mix(1.0, 0.62, collapse);
    cloud.y *= mix(1.0, 0.3, collapse);
    float sw = (t - T_STARS) * 0.55 * collapse / (length(cloud.xz) * 0.35 + 0.6);
    cloud.xz = mat2(cos(sw), -sin(sw), sin(sw), cos(sw)) * cloud.xz;

    // 2. Galaxy home, with differential rotation (inner stars orbit faster).
    vec3 g = position;
    float dist = length(g.xz);
    float spinT = max(t - T_FORM, 0.0);
    float ang = atan(g.x, g.z) + spinT * (0.07 + 0.05 / max(dist, 0.6)); // mostly rigid, so the arms keep their shape
    g.x = cos(ang) * dist;
    g.z = sin(ang) * dist;
    g += aRandomness;

    // Each particle joins the galaxy on its own schedule.
    float f = smoothstep(T_FORM + aSeed * 3.0, T_FORM + 4.5 + aSeed * 3.0, t);
    vec3 p = mix(cloud, g, f);

    // 3. Decay: the outer disc thins and drifts apart; the core falls inward.
    float d = smoothstep(T_DECAY, T_EVAP, t);
    float core = 1.0 - smoothstep(0.9, 1.6, dist);
    vec3 outward = normalize(g + vec3(0.0001)) * d * (1.5 + aSeed * 7.0);
    p = mix(p + outward, p * (1.0 - d), core);

    // ---- brightness through the eras ----
    float plasma = mix(0.8, 0.16, smoothstep(T_BANG + 0.5, T_COOL, t));
    float tIgnite = T_STARS + aSeed * 4.0;
    float ignite = smoothstep(tIgnite, tIgnite + 0.4, t);
    float flare = 1.0 + 2.2 * exp(-pow((t - tIgnite - 0.2) * 4.0, 2.0)); // each star flashes as it switches on
    float pre = mix(plasma, 1.0, ignite) * flare;
    float burnout = 1.0 - smoothstep(T_DECAY + aSeed * 5.0, T_DECAY + 3.0 + aSeed * 5.0, t);
    // a few survivors become the scattered stars of the nebula
    float survivor = step(0.9, aSeed);
    float reborn = survivor * smoothstep(T_NEB, T_END, t) * (0.55 + 0.45 * sin(t * (1.5 + aSeed * 3.0) + aSeed * 40.0));
    float bright = step(T_BANG, t) * max(pre * burnout, reborn);

    // ---- colour through the eras ----
    vec3 hot = vec3(1.0, 0.96, 0.88);
    vec3 ember = vec3(1.0, 0.48, 0.2);
    vec3 dull = vec3(0.55, 0.18, 0.24);
    vec3 c = mix(hot, ember, smoothstep(T_BANG + 0.4, T_BANG + 3.2, t));
    c = mix(c, dull, smoothstep(T_BANG + 3.2, T_COOL, t));
    c = mix(c, vec3(0.72, 0.86, 1.0), ignite);       // young blue-white stars
    c = mix(c, color, f);                            // the galaxy's own palette
    c = mix(c, vec3(1.0, 0.38, 0.28), smoothstep(T_DECAY, T_DECAY + 4.0, t) * (1.0 - survivor)); // red dwarfs
    c = mix(c, vec3(0.78, 0.9, 1.0), survivor * smoothstep(T_NEB, T_END, t));
    // Big Bounce: the last stars are pulled back into a point and fade out.
    p *= 1.0 - uCrunch;
    bright *= 1.0 - uCrunch;
    vColor = c * bright;

    vec4 viewPosition = viewMatrix * modelMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    float size = uSize * aScale * mix(1.3, 1.0, smoothstep(T_BANG, T_BANG + 4.0, t)) * (1.0 - 0.4 * d * (1.0 - survivor));
    gl_PointSize = size * uPixelRatio * (1.0 / -viewPosition.z);
  }
`;

const particleFragment = /* glsl */ `
  varying vec3 vColor;
  void main() {
    float dd = distance(gl_PointCoord, vec2(0.5));
    float strength = pow(1.0 - dd, 9.0);
    gl_FragColor = vec4(vColor * strength, 1.0);
  }
`;

const buildParticles = (count) => {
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
  const dirs = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const seeds = new Float32Array(count);
  const c = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const r = Math.pow(Math.random(), 1.4) * radius;
    const branchAngle = ((i % branches) / branches) * Math.PI * 2 + r * spin;
    positions[i3] = Math.cos(branchAngle) * r;
    positions[i3 + 1] = 0;
    positions[i3 + 2] = Math.sin(branchAngle) * r;

    const rand = () => Math.pow(Math.random(), power) * (Math.random() < 0.5 ? 1 : -1) * randomness * (r * 0.6 + 0.3);
    randoms[i3] = rand();
    randoms[i3 + 1] = rand() * 0.55;
    randoms[i3 + 2] = rand();

    // uniform random direction on a sphere for the Big Bang
    const u = Math.random() * 2 - 1;
    const th = Math.random() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    dirs[i3] = s * Math.cos(th);
    dirs[i3 + 1] = u;
    dirs[i3 + 2] = s * Math.sin(th);

    const tt = r / radius;
    if (tt < 0.35) c.copy(inside).lerp(mid, tt / 0.35);
    else c.copy(mid).lerp(outside, (tt - 0.35) / 0.65);
    if (Math.random() < 0.04) c.set("#ffffff");
    colors[i3] = c.r;
    colors[i3 + 1] = c.g;
    colors[i3 + 2] = c.b;
    scales[i] = Math.random() * 0.9 + 0.2;
    seeds[i] = Math.random();
  }
  return { positions, randoms, colors, dirs, scales, seeds };
};

/* ---------------- sky: singularity, flash, plasma glow, black hole, nebula ---------------- */

const skyVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0); // fixed to the screen, behind everything
  }
`;

const skyFragment = (octaves) => /* glsl */ `
  ${GLSL_TIMES}
  uniform float uT;
  uniform float uCrunch;
  uniform float uAspect;
  uniform vec2 uCore;
  uniform float uScroll;
  uniform float uLeftDim;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < ${octaves}; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
    return v;
  }

  void main() {
    float t = uT;
    vec2 p = vUv - 0.5; p.x *= uAspect;
    vec2 c = uCore - 0.5; c.x *= uAspect;
    float r = length(p - c);
    vec3 col = vec3(0.016, 0.02, 0.05);

    // Singularity: one pulsing point of light.
    float sing = 1.0 - smoothstep(T_BANG - 0.25, T_BANG + 0.05, t);
    float pulse = 0.7 + 0.3 * sin(t * 7.0);
    col += vec3(1.0, 0.95, 0.9) * sing * pulse * (exp(-r * r * 2500.0) + 0.18 * exp(-r * r * 90.0));

    // Big Bang: one soft flash (kept well below full white).
    float fl = exp(-pow(t - T_BANG, 2.0) * 5.0) * step(T_BANG - 0.4, t);
    col += vec3(1.0, 0.88, 0.75) * fl * 0.28 * exp(-r * r * 1.8);

    // Cooling plasma: an orange glow that reddens and fades (the afterglow we still see as the CMB).
    float cmb = smoothstep(T_BANG, T_BANG + 0.8, t) * (1.0 - smoothstep(T_BANG + 3.0, T_COOL + 1.0, t));
    vec3 cmbCol = mix(vec3(1.0, 0.55, 0.25), vec3(0.45, 0.12, 0.2), smoothstep(T_BANG + 1.0, T_COOL, t));
    float mottle = 0.55 + 0.45 * fbm(p * 4.0 + t * 0.08);
    col += cmbCol * cmb * 0.24 * mottle * exp(-r * r * 0.9);

    // Black hole era: an accretion ring around a dark core, then evaporation.
    float bh = smoothstep(T_BH, T_BH + 1.5, t) * (1.0 - smoothstep(T_EVAP - 0.6, T_EVAP, t));
    float rh = 0.03 * bh;
    float ring = exp(-pow((r - rh * 1.7) / 0.011, 2.0));
    float swirl = 0.65 + 0.35 * sin(atan(p.y - c.y, p.x - c.x) * 3.0 - t * 4.0);
    col += vec3(1.0, 0.62, 0.35) * bh * ring * swirl * 0.9;
    col += vec3(0.9, 0.45, 0.6) * bh * 0.12 * exp(-r * r * 140.0);
    col *= mix(1.0, smoothstep(rh * 0.9, rh * 1.1, r), bh);
    float hawking = exp(-pow(t - T_EVAP, 2.0) * 10.0);
    col += vec3(0.7, 0.85, 1.0) * hawking * 0.35 * exp(-r * r * 30.0);

    // Nebula: domain-warped clouds in violet, magenta and cyan, slowly churning.
    float neb = smoothstep(T_NEB, T_END, t);
    if (neb > 0.001) {
      float tm = t * 0.06;
      // during the Big Bounce the whole nebula is drawn in toward the core
      vec2 rel = (p - c) * (1.0 + 9.0 * uCrunch * uCrunch) + c;
      float ra = tm * 0.35 + uCrunch * 4.0; // slow swirl, faster as it collapses
      rel = mat2(cos(ra), -sin(ra), sin(ra), cos(ra)) * (rel - c) + c;
      vec2 q = rel * 1.5 + vec2(uScroll * 0.25, -tm);
      vec2 w = vec2(fbm(q + tm), fbm(q + vec2(5.2, 1.3) - tm));
      float n1 = fbm(q + 1.8 * w);
      float n2 = fbm(q * 2.1 + 2.0 * w + vec2(3.1, 7.4));
      float dust = smoothstep(0.5, 0.78, fbm(q * 3.2 - w * 1.5 + 9.0));
      vec3 nc = mix(vec3(0.18, 0.05, 0.36), vec3(0.95, 0.3, 0.7), smoothstep(0.32, 0.8, n1));
      nc = mix(nc, vec3(0.2, 0.74, 1.0), smoothstep(0.48, 0.88, n2) * 0.8);
      nc = mix(nc, vec3(1.0, 0.62, 0.42), smoothstep(0.72, 0.95, n1 * 1.15 - n2 * 0.25) * 0.5); // warm ionised edges
      nc += vec3(1.0, 0.88, 0.96) * pow(smoothstep(0.62, 1.0, n1 * n2 * 1.7), 3.0) * 0.9;      // glowing pockets
      // the nebula is born where the galaxy died, so it is densest around that spot
      float heart = mix(0.6, 1.35, exp(-r * r * 1.4));
      float density = smoothstep(0.2, 0.82, n1) * (1.0 - dust * 0.7) * heart;
      // keep the hero text side calmer on wide screens
      float side = mix(1.0, mix(0.4, 1.0, smoothstep(-0.35, 0.45, p.x)), uLeftDim);
      col += nc * density * neb * 0.75 * side * (1.0 - uCrunch);

      // newborn stars twinkling inside the clouds
      vec2 g = vUv * vec2(uAspect, 1.0) * 140.0;
      vec2 id = floor(g);
      float h = hash(id);
      float star = step(0.993, h) * exp(-dot(fract(g) - 0.5, fract(g) - 0.5) * 60.0);
      col += vec3(0.85, 0.92, 1.0) * star * neb * (1.0 - uCrunch) * (0.5 + 0.5 * sin(t * (2.0 + h * 6.0) + h * 50.0));
    }

    // ...and everything ends as a single bright point: the next singularity.
    float seed = uCrunch * uCrunch * uCrunch;
    col += vec3(1.0, 0.95, 0.9) * seed * (exp(-r * r * 2500.0) + 0.25 * exp(-r * r * 60.0) * (1.0 - uCrunch * 0.5));

    gl_FragColor = vec4(col, 1.0);
  }
`;

const Sky = ({ mobile }) => {
  const mat = useRef();
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  const uniforms = useMemo(
    () => ({
      uT: { value: 0 },
      uCrunch: { value: 0 },
      uAspect: { value: 1 },
      uCore: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uLeftDim: { value: 0 },
    }),
    []
  );

  useFrame(() => {
    const u = mat.current?.uniforms;
    if (!u) return;
    const cs = cycleState(cosmos.t);
    u.uT.value = cs.local;
    u.uCrunch.value = cs.crunch;
    u.uAspect.value = size.width / size.height;
    u.uLeftDim.value = size.width > 900 ? 1 : 0;
    v.set(0, 0, 0).project(camera);
    u.uCore.value.set((v.x + 1) / 2, (v.y + 1) / 2);
    const max = document.documentElement.scrollHeight - window.innerHeight || 1;
    u.uScroll.value = window.scrollY / max;
  });

  return (
    <mesh renderOrder={-1} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={skyVertex}
        fragmentShader={skyFragment(mobile ? 4 : 5)}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
};

const Particles = ({ count }) => {
  const mat = useRef();
  const { gl } = useThree();
  const data = useMemo(() => buildParticles(count), [count]);
  const uniforms = useMemo(
    () => ({
      uT: { value: 0 },
      uCrunch: { value: 0 },
      uSize: { value: 26 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    }),
    [gl]
  );
  useFrame(() => {
    if (!mat.current) return;
    const cs = cycleState(cosmos.t);
    mat.current.uniforms.uT.value = cs.local;
    mat.current.uniforms.uCrunch.value = cs.crunch;
  });

  return (
    <group rotation={[0.18, 0, 0.08]}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach='attributes-position' args={[data.positions, 3]} />
          <bufferAttribute attach='attributes-aRandomness' args={[data.randoms, 3]} />
          <bufferAttribute attach='attributes-aDir' args={[data.dirs, 3]} />
          <bufferAttribute attach='attributes-color' args={[data.colors, 3]} />
          <bufferAttribute attach='attributes-aScale' args={[data.scales, 1]} />
          <bufferAttribute attach='attributes-aSeed' args={[data.seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={mat}
          vertexShader={particleVertex}
          fragmentShader={particleFragment}
          uniforms={uniforms}
          vertexColors
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

// Distant background stars: appear with the first stars, thin out as the universe dies, return with the nebula.
const Backdrop = ({ count }) => {
  const ref = useRef();
  const mat = useRef();
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 18 + Math.random() * 30;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      a[i * 3] = r * Math.sin(ph) * Math.cos(th);
      a[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      a[i * 3 + 2] = r * Math.cos(ph);
    }
    return a;
  }, [count]);
  const ss = (a, b, x) => {
    const k = Math.min(Math.max((x - a) / (b - a), 0), 1);
    return k * k * (3 - 2 * k);
  };
  useFrame((_, dt) => {
    const { local: t, crunch } = cycleState(cosmos.t);
    if (ref.current && !cosmos.frozen && !cosmos.paused && !cosmos.routePaused) ref.current.rotation.y += Math.min(dt, 0.05) * 0.004;
    if (mat.current) {
      const on = ss(T.stars, T.form + 2, t) * (1 - 0.8 * ss(T.decay, T.evaporate, t)) + 0.8 * ss(T.nebula, T.end, t);
      mat.current.opacity = Math.min(on, 0.85) * (1 - crunch);
    }
  });
  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach='attributes-position' args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial ref={mat} size={0.08} sizeAttenuation color='#cfe9ff' transparent opacity={0} depthWrite={false} />
    </points>
  );
};

// Advances the shared clock. Reduced motion jumps straight to the finished nebula.
const Clock = ({ animate }) => {
  useEffect(() => {
    cosmos.active = true;
    if (animate && cosmos.frozen) cosmos.t = 0; // switching from the still image: start at the Big Bang
    cosmos.frozen = !animate;
    cosmos.status = animate ? "running" : "still";
    if (!animate) cosmos.t = T.end + 6;
    return () => {
      cosmos.active = false;
    };
  }, [animate]);
  useFrame((_, dt) => {
    if (animate && !cosmos.hold && !cosmos.paused && !cosmos.routePaused) cosmos.t += Math.min(dt, 0.05);
  });
  return null;
};

// Scroll flies the camera through the scene; the pointer adds a little parallax.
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
    const portrait = camera.aspect < 1;
    const angle = -0.6 + p * Math.PI * 1.35;
    const radius = (7.2 - Math.sin(p * Math.PI) * 3.6 + p * 1.5) * (portrait ? 1.55 : 1);
    const height = 3.6 - Math.sin(p * Math.PI * 0.9) * 2.9 + p * 0.8;
    camera.position.set(Math.sin(angle) * radius + s.x * 0.6, height - s.y * 0.4, Math.cos(angle) * radius);
    camera.lookAt(portrait ? 0 : -1.2 + p * 1.2, portrait ? -0.6 : 0, 0);
  });
  return null;
};

const Cosmos = ({ dense = true, animate = true }) => (
  <Canvas
    dpr={dense ? [1, 1.5] : [1, 1.25]}
    camera={{ fov: 55, near: 0.1, far: 120, position: [0, 3.6, 7] }}
    gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
    frameloop={animate ? "always" : "demand"}
  >
    <Clock animate={animate} />
    <Sky mobile={!dense} />
    <Particles count={dense ? 70000 : 22000} />
    <Backdrop count={dense ? 2500 : 1200} />
    <CameraRig animate={animate} />
  </Canvas>
);

export default Cosmos;
