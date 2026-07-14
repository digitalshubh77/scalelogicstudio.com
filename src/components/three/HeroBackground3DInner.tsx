"use client";

/* eslint-disable react-hooks/immutability -- particle positions mutate inside useFrame animation loop */
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";

type Particle = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
};

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createParticles(count: number): Particle[] {
  const rand = seededRandom(42);
  const pts: Particle[] = [];
  for (let i = 0; i < count; i++) {
    pts.push({
      x: (rand() - 0.5) * 680,
      y: (rand() - 0.5) * 460,
      z: (rand() - 0.5) * 380,
      vx: (rand() - 0.5) * 0.28,
      vy: (rand() - 0.5) * 0.28,
      vz: (rand() - 0.5) * 0.28,
    });
  }
  return pts;
}

function createPositions(particles: Particle[]) {
  const arr = new Float32Array(particles.length * 3);
  particles.forEach((p, i) => {
    arr[i * 3] = p.x;
    arr[i * 3 + 1] = p.y;
    arr[i * 3 + 2] = p.z;
  });
  return arr;
}

let particleSim: { particles: Particle[]; positions: Float32Array; count: number } | null = null;

function getParticleSim() {
  if (!particleSim) {
    const count = 90;
    const particles = createParticles(count);
    particleSim = { particles, positions: createPositions(particles), count };
  }
  return particleSim;
}

function ParticleNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const { particles, positions, count } = getParticleSim();

  useEffect(() => {
    function onMove(e: MouseEvent) {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(({ camera, clock }) => {
    if (!groupRef.current || !pointsRef.current || !linesRef.current) return;

    const t = clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.z += p.vz;
      if (p.x > 340 || p.x < -340) p.vx *= -1;
      if (p.y > 230 || p.y < -230) p.vy *= -1;
      if (p.z > 190 || p.z < -190) p.vz *= -1;
      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
    }

    const posAttr = pointsRef.current.geometry.getAttribute(
      "position"
    ) as THREE.BufferAttribute;
    posAttr.needsUpdate = true;

    const segments: number[] = [];
    for (let a = 0; a < count; a++) {
      for (let b = a + 1; b < count; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dz = particles[a].z - particles[b].z;
        if (dx * dx + dy * dy + dz * dz < 14000) {
          segments.push(
            particles[a].x,
            particles[a].y,
            particles[a].z,
            particles[b].x,
            particles[b].y,
            particles[b].z
          );
        }
      }
    }

    linesRef.current.geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(segments), 3)
    );

    groupRef.current.rotation.y = t * 0.08;
    groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.12;

    camera.position.x += (mouse.current.x * 140 - camera.position.x) * 0.05;
    camera.position.y += (-mouse.current.y * 100 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#ffc76b"
          size={4.2}
          transparent
          opacity={0.95}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial
          color="#34c7b5"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

function FloatingShapes() {
  return (
    <>
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.4}>
        <mesh position={[200, 60, -80]}>
          <torusGeometry args={[48, 10, 12, 64]} />
          <meshBasicMaterial color="#f2a93c" wireframe transparent opacity={0.2} />
        </mesh>
      </Float>
      <Float speed={2.2} rotationIntensity={1.2} floatIntensity={1.6}>
        <mesh position={[-180, -40, -60]} rotation={[0.6, 0.4, 0]}>
          <octahedronGeometry args={[36, 0]} />
          <meshBasicMaterial color="#34c7b5" wireframe transparent opacity={0.18} />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.2}>
        <mesh position={[120, -100, 40]}>
          <icosahedronGeometry args={[28, 0]} />
          <meshBasicMaterial color="#ffc76b" wireframe transparent opacity={0.14} />
        </mesh>
      </Float>
      <Sparkles
        count={120}
        scale={[700, 480, 280]}
        size={2.5}
        speed={0.35}
        opacity={0.55}
        color="#34c7b5"
      />
      <Sparkles
        count={60}
        scale={[500, 360, 200]}
        size={3}
        speed={0.25}
        opacity={0.4}
        color="#f2a93c"
      />
    </>
  );
}

export function HeroBackground3DInner() {
  return (
    <Canvas
      camera={{ position: [0, 0, 420], fov: 58, near: 1, far: 2000 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.4} />
      <ParticleNetwork />
      <FloatingShapes />
    </Canvas>
  );
}
