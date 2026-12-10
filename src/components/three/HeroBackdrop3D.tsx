import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { WebGLErrorBoundary } from '../ui/WebGLErrorBoundary';

interface HeroBackdrop3DProps {
  reducedMotion?: boolean;
  isMobile?: boolean;
  webglSupported?: boolean;
}

function CyberTerrainAndParticles({
  reducedMotion,
  isMobile,
}: {
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const terrainRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const shardsRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion || isMobile) return;
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion, isMobile]);

  const segmentsX = isMobile ? 28 : 56;
  const segmentsY = isMobile ? 18 : 36;

  // Topographic terrain plane geometry
  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(34, 22, segmentsX, segmentsY);
    geo.rotateX(-Math.PI / 2.25);
    return geo;
  }, [segmentsX, segmentsY]);

  // Store base Y coordinates for smooth wave animation
  const basePositions = useMemo(() => {
    const pos = terrainGeo.attributes.position as THREE.BufferAttribute;
    return Float32Array.from(pos.array as Float32Array);
  }, [terrainGeo]);

  // Set initial wave shape even if reducedMotion is enabled
  useEffect(() => {
    const pos = terrainGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];
      const wave =
        Math.sin(bx * 0.38) * 0.42 +
        Math.cos(bz * 0.45) * 0.35 +
        Math.sin((bx + bz) * 0.22) * 0.25;
      pos.setY(i, by + wave);
    }
    pos.needsUpdate = true;
  }, [terrainGeo, basePositions]);

  // Multi-depth atmospheric particle field
  const particlesGeo = useMemo(() => {
    const count = isMobile ? 160 : 440;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const rx = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
      const ry = ((Math.sin(i * 78.233) * 24634.6345) % 1 + 1) % 1;
      const rz = ((Math.sin(i * 37.719) * 19283.1234) % 1 + 1) % 1;
      positions[i * 3] = (rx - 0.5) * 26;
      positions[i * 3 + 1] = (ry - 0.35) * 11;
      positions[i * 3 + 2] = -rz * 14 + 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isMobile]);

  // Architectural floating geometric nodes
  const shardSpecs = useMemo(
    () => [
      { pos: [-5.6, 2.2, -3.5] as [number, number, number], scale: 0.48, speed: 0.35 },
      { pos: [-3.2, -0.6, -5.8] as [number, number, number], scale: 0.34, speed: 0.25 },
      { pos: [0.4, 2.8, -6.5] as [number, number, number], scale: 0.55, speed: 0.2 },
      { pos: [-6.8, -0.4, -2.5] as [number, number, number], scale: 0.28, speed: 0.42 },
      { pos: [4.8, 3.1, -6.8] as [number, number, number], scale: 0.42, speed: 0.28 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      // Animate cybernetic topography wave
      const pos = terrainGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const bx = basePositions[i * 3];
        const by = basePositions[i * 3 + 1];
        const bz = basePositions[i * 3 + 2];
        const wave =
          Math.sin(bx * 0.38 + t * 0.55) * 0.42 +
          Math.cos(bz * 0.45 + t * 0.42) * 0.35 +
          Math.sin((bx + bz) * 0.22 - t * 0.3) * 0.25;
        pos.setY(i, by + wave);
      }
      pos.needsUpdate = true;

      if (particlesRef.current) {
        particlesRef.current.rotation.y += delta * 0.018;
        particlesRef.current.position.x = THREE.MathUtils.lerp(
          particlesRef.current.position.x,
          -pointer.current.x * 0.45,
          0.03
        );
        particlesRef.current.position.y = THREE.MathUtils.lerp(
          particlesRef.current.position.y,
          pointer.current.y * 0.25,
          0.03
        );
      }

      if (shardsRef.current) {
        shardsRef.current.children.forEach((child, idx) => {
          const spec = shardSpecs[idx];
          if (!spec) return;
          child.rotation.x += delta * spec.speed;
          child.rotation.y += delta * spec.speed * 1.25;
          child.position.y = spec.pos[1] + Math.sin(t * 0.7 + idx) * 0.22;
        });
      }

      if (ringRef.current) {
        ringRef.current.rotation.z += delta * 0.04;
      }
    }

    if (terrainRef.current && !isMobile) {
      terrainRef.current.position.x = THREE.MathUtils.lerp(
        terrainRef.current.position.x,
        -pointer.current.x * 0.35,
        0.025
      );
    }
  });

  return (
    <>
      <fog attach="fog" args={['#05080D', 5, 19]} />
      <ambientLight intensity={0.4} color="#C5D0DC" />
      <pointLight position={[0, 4, -2]} intensity={1.6} color="#1677FF" />
      <pointLight position={[-6, 2, -4]} intensity={1.1} color="#43D9FF" />

      {/* Undulating 3D Wireframe Topography */}
      <mesh ref={terrainRef} geometry={terrainGeo} position={[0, -2.55, -4.5]}>
        <meshBasicMaterial
          color="#1677FF"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* Secondary Horizon Orbital Ring */}
      <mesh
        ref={ringRef}
        position={[-1.5, 0.4, -7.5]}
        rotation={[Math.PI / 2.6, 0.18, 0]}
      >
        <torusGeometry args={[6.4, 0.015, 8, 120]} />
        <meshBasicMaterial color="#43D9FF" transparent opacity={0.14} />
      </mesh>

      {/* Floating Geometric Telemetry Beacons */}
      <group ref={shardsRef}>
        {shardSpecs.map((spec, idx) => (
          <mesh key={`shard-${idx}`} position={spec.pos} scale={spec.scale}>
            {idx % 2 === 0 ? (
              <octahedronGeometry args={[1, 0]} />
            ) : (
              <icosahedronGeometry args={[1, 0]} />
            )}
            <meshBasicMaterial
              color={idx % 2 === 0 ? '#43D9FF' : '#1677FF'}
              wireframe
              transparent
              opacity={0.26}
            />
          </mesh>
        ))}
      </group>

      {/* Atmospheric Particle Field */}
      <points ref={particlesRef} geometry={particlesGeo}>
        <pointsMaterial
          color="#7FB5FF"
          size={isMobile ? 0.045 : 0.038}
          transparent
          opacity={0.52}
          sizeAttenuation
        />
      </points>
    </>
  );
}

function BackdropFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid opacity-75" />
      <div
        className="absolute right-0 -bottom-24 left-0 h-72 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(22,119,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(67,217,255,0.22) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          transform: 'perspective(460px) rotateX(62deg)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,1), transparent)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1), transparent)',
        }}
      />
      <div className="absolute -top-24 right-[-80px] h-80 w-80 rounded-full bg-[#1677FF]/18 blur-[110px]" />
    </div>
  );
}

export function HeroBackdrop3D({
  reducedMotion = false,
  isMobile = false,
  webglSupported = true,
}: HeroBackdrop3DProps) {
  // On mobile, preserve GPU headroom for the centerpiece interactive 3D Globe
  if (!webglSupported || isMobile) {
    return <BackdropFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<BackdropFallback />}>
      <div className="pointer-events-none absolute inset-0 z-0">
        <Canvas
          dpr={isMobile ? [1, 1.2] : [1, 1.6]}
          camera={{ position: [0, 0.8, 6.2], fov: 50, near: 0.1, far: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <CyberTerrainAndParticles
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
