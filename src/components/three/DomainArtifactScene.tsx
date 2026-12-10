import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { InterestDomain } from '../../data/portfolio';
import { WebGLErrorBoundary } from '../ui/WebGLErrorBoundary';

interface DomainArtifactSceneProps {
  domainId: InterestDomain['id'];
  reducedMotion?: boolean;
  isMobile?: boolean;
  webglSupported?: boolean;
}

function ArtifactMesh({
  domainId,
  reducedMotion,
}: {
  domainId: InterestDomain['id'];
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  const neuralNodes = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    const layers = [-0.95, 0, 0.95];
    layers.forEach((x, lIdx) => {
      const count = lIdx === 1 ? 5 : 4;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const r = lIdx === 1 ? 0.8 : 0.56;
        pts.push([x, Math.cos(angle) * r, Math.sin(angle) * r]);
      }
    });
    return pts;
  }, []);

  const neuralEdgesGeo = useMemo(() => {
    const pos: number[] = [];
    for (let i = 0; i < neuralNodes.length; i++) {
      for (let j = i + 1; j < neuralNodes.length; j++) {
        const dx = Math.abs(neuralNodes[i][0] - neuralNodes[j][0]);
        if (dx > 0.4 && dx < 1.1) {
          pos.push(...neuralNodes[i], ...neuralNodes[j]);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    return geo;
  }, [neuralNodes]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (!reducedMotion) {
      groupRef.current.rotation.y += delta * 0.35;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.45) * 0.14;
      if (ringARef.current) ringARef.current.rotation.z += delta * 0.48;
      if (ringBRef.current) ringBRef.current.rotation.x -= delta * 0.35;
    }
  });

  return (
    <>
      <ambientLight intensity={0.55} color="#C5D0DC" />
      <directionalLight position={[3, 4, 4]} intensity={1.4} color="#43D9FF" />
      <pointLight position={[-3, -2, -2]} intensity={1.0} color="#1677FF" />

      <group ref={groupRef}>
        {domainId === 'cybersecurity' && (
          <>
            <mesh>
              <icosahedronGeometry args={[0.92, 1]} />
              <meshStandardMaterial
                color="#0A1220"
                emissive="#1677FF"
                emissiveIntensity={0.22}
                metalness={0.75}
                roughness={0.25}
                wireframe
              />
            </mesh>
            <mesh>
              <octahedronGeometry args={[0.5, 0]} />
              <meshStandardMaterial
                color="#43D9FF"
                emissive="#1677FF"
                emissiveIntensity={0.65}
                metalness={0.6}
                roughness={0.2}
              />
            </mesh>
            <mesh ref={ringARef} rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[1.28, 0.014, 12, 64]} />
              <meshBasicMaterial color="#43D9FF" transparent opacity={0.75} />
            </mesh>
            <mesh ref={ringBRef} rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
              <torusGeometry args={[1.45, 0.008, 12, 64]} />
              <meshBasicMaterial color="#1677FF" transparent opacity={0.45} />
            </mesh>
          </>
        )}

        {domainId === 'defence' && (
          <>
            <mesh>
              <sphereGeometry args={[0.85, 24, 24]} />
              <meshStandardMaterial
                color="#0A1220"
                wireframe
                emissive="#1677FF"
                emissiveIntensity={0.35}
              />
            </mesh>
            <mesh ref={ringARef} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.22, 0.018, 12, 72]} />
              <meshBasicMaterial color="#43D9FF" />
            </mesh>
            <mesh ref={ringBRef} rotation={[0.45, 0.3, 0]}>
              <torusGeometry args={[1.48, 0.01, 12, 72]} />
              <meshBasicMaterial color="#C5D0DC" transparent opacity={0.42} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <coneGeometry args={[0.26, 0.9, 6]} />
              <meshStandardMaterial
                color="#43D9FF"
                emissive="#1677FF"
                emissiveIntensity={0.5}
                wireframe
              />
            </mesh>
          </>
        )}

        {domainId === 'ai' && (
          <>
            <lineSegments geometry={neuralEdgesGeo}>
              <lineBasicMaterial color="#1677FF" transparent opacity={0.55} />
            </lineSegments>
            {neuralNodes.map((pt, idx) => (
              <mesh key={`node-${idx}`} position={pt}>
                <sphereGeometry args={[0.075, 12, 12]} />
                <meshBasicMaterial color={idx % 3 === 0 ? '#43D9FF' : '#7FB5FF'} />
              </mesh>
            ))}
            <mesh ref={ringARef} rotation={[Math.PI / 2, 0.25, 0]}>
              <torusGeometry args={[1.38, 0.008, 12, 64]} />
              <meshBasicMaterial color="#43D9FF" transparent opacity={0.4} />
            </mesh>
          </>
        )}

        {domainId === 'geopolitics' && (
          <>
            <mesh>
              <sphereGeometry args={[0.98, 28, 28]} />
              <meshStandardMaterial
                color="#07101E"
                emissive="#1677FF"
                emissiveIntensity={0.22}
                wireframe
              />
            </mesh>
            <mesh ref={ringARef} rotation={[Math.PI / 2.4, 0.35, 0]}>
              <torusGeometry args={[1.3, 0.012, 12, 72]} />
              <meshBasicMaterial color="#43D9FF" transparent opacity={0.8} />
            </mesh>
            <mesh ref={ringBRef} rotation={[-Math.PI / 3, -0.4, 0]}>
              <torusGeometry args={[1.45, 0.009, 12, 72]} />
              <meshBasicMaterial color="#7FB5FF" transparent opacity={0.45} />
            </mesh>
          </>
        )}

        {domainId === 'software' && (
          <>
            {[-0.45, 0, 0.45].map((y, idx) => (
              <mesh key={`layer-${idx}`} position={[0, y, 0]} rotation={[0, idx * 0.45, 0]}>
                <boxGeometry args={[1.35 - idx * 0.12, 0.11, 1.35 - idx * 0.12]} />
                <meshStandardMaterial
                  color="#101B2B"
                  emissive={idx === 1 ? '#43D9FF' : '#1677FF'}
                  emissiveIntensity={0.35}
                  wireframe={idx !== 1}
                />
              </mesh>
            ))}
            <mesh ref={ringARef} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.42, 0.009, 12, 64]} />
              <meshBasicMaterial color="#43D9FF" transparent opacity={0.45} />
            </mesh>
          </>
        )}
      </group>
    </>
  );
}

function ArtifactFallbackSVG({ domainId }: { domainId: InterestDomain['id'] }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 240 240" className="h-52 w-52 opacity-90">
        <circle cx="120" cy="120" r="88" fill="none" stroke="#1677FF" strokeOpacity="0.35" strokeDasharray="4 4" />
        <circle cx="120" cy="120" r="56" fill="#0A1220" stroke="#43D9FF" strokeOpacity="0.6" />
        <polygon points="120,42 184,120 120,198 56,120" fill="none" stroke="#43D9FF" strokeOpacity="0.5" />
        <text
          x="120"
          y="124"
          textAnchor="middle"
          fill="#F5F7FA"
          fontSize="11"
          fontFamily="monospace"
          letterSpacing="2"
        >
          {domainId.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}

export function DomainArtifactScene({
  domainId,
  reducedMotion = false,
  isMobile = false,
  webglSupported = true,
}: DomainArtifactSceneProps) {
  if (!webglSupported) {
    return <ArtifactFallbackSVG domainId={domainId} />;
  }

  return (
    <WebGLErrorBoundary fallback={<ArtifactFallbackSVG domainId={domainId} />}>
      <div className="h-full w-full">
        <Canvas
          dpr={isMobile ? [1, 1.35] : [1, 1.8]}
          camera={{ position: [0, 0.4, 3.85], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ArtifactMesh domainId={domainId} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
