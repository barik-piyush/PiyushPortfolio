import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import {
  CONTINENT_POLYLINES,
  GLOBAL_ARCS,
  GLOBAL_NODES,
  latLonToVector3Tuple,
} from '../../data/worldCoordinates';
import { WebGLErrorBoundary } from '../ui/WebGLErrorBoundary';

interface GlobeSceneProps {
  variant?: 'hero' | 'geopolitics';
  reducedMotion?: boolean;
  isMobile?: boolean;
  webglSupported?: boolean;
  focusRegionId?: string;
}

const GLOBE_RADIUS = 1.65;

function createGreatCircleCurve(
  startLat: number,
  startLon: number,
  endLat: number,
  endLon: number,
  radius: number
): THREE.CatmullRomCurve3 {
  const start = new THREE.Vector3(...latLonToVector3Tuple(startLat, startLon, radius));
  const end = new THREE.Vector3(...latLonToVector3Tuple(endLat, endLon, radius));
  const dist = start.distanceTo(end);
  const mid1 = start.clone().lerp(end, 0.25).normalize().multiplyScalar(radius + dist * 0.14);
  const mid2 = start.clone().lerp(end, 0.5).normalize().multiplyScalar(radius + dist * 0.22);
  const mid3 = start.clone().lerp(end, 0.75).normalize().multiplyScalar(radius + dist * 0.14);
  return new THREE.CatmullRomCurve3([start, mid1, mid2, mid3, end]);
}

function AtmosphereShell({ radius }: { radius: number }) {
  const outerHaloMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color('#1677FF') },
          uCyan: { value: new THREE.Color('#43D9FF') },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vViewPos = -mvPosition.xyz;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          uniform vec3 uCyan;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vec3 viewDir = normalize(vViewPos);
            // On BackSide, -dot(viewDir, vNormal) is 0 at outer edge and ~1 behind center
            float depth = clamp(-dot(viewDir, vNormal), 0.0, 1.0);
            float intensity = pow(depth, 4.2);
            vec3 col = mix(uColor, uCyan, smoothstep(0.35, 0.85, depth));
            gl_FragColor = vec4(col, intensity * 0.42);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        depthWrite: false,
      }),
    []
  );

  const innerRimMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color('#1677FF') },
          uCyan: { value: new THREE.Color('#43D9FF') },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vViewPos = -mvPosition.xyz;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          uniform vec3 uCyan;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vec3 viewDir = normalize(vViewPos);
            float rim = 1.0 - max(0.0, dot(viewDir, vNormal));
            float intensity = pow(rim, 3.2);
            vec3 col = mix(uColor, uCyan, pow(rim, 4.5));
            gl_FragColor = vec4(col, intensity * 0.36);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        depthWrite: false,
      }),
    []
  );

  return (
    <>
      <mesh scale={1.22} material={outerHaloMat}>
        <sphereGeometry args={[radius, 48, 48]} />
      </mesh>
      <mesh scale={1.003} material={innerRimMat}>
        <sphereGeometry args={[radius, 48, 48]} />
      </mesh>
    </>
  );
}

export interface IntelligenceGlobeProps {
  variant?: 'hero' | 'geopolitics';
  reducedMotion?: boolean;
  isMobile?: boolean;
  focusRegionId?: string;
  position?: [number, number, number];
  scale?: number;
}

export function IntelligenceGlobeGroup({
  variant = 'hero',
  reducedMotion = false,
  isMobile = false,
  focusRegionId,
  position = [0, 0, 0],
  scale = 1,
}: IntelligenceGlobeProps) {
  const rootRef = useRef<THREE.Group>(null);
  const pulseRefs = useRef<Array<THREE.Mesh | null>>([]);
  const pointerTarget = useRef({ x: 0, y: 0 });

  // Track mouse movement subtly across window
  useEffect(() => {
    if (reducedMotion || isMobile) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current.x = nx * 0.22;
      pointerTarget.current.y = ny * 0.14;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion, isMobile]);

  // Latitude & Longitude wireframe lines
  const graticuleGeometry = useMemo(() => {
    const positions: number[] = [];
    const r = GLOBE_RADIUS * 1.001;

    // Latitude rings (-60 to 60 step 30)
    for (let lat = -60; lat <= 60; lat += 30) {
      const steps = 64;
      for (let i = 0; i < steps; i++) {
        const lon1 = (i / steps) * 360 - 180;
        const lon2 = ((i + 1) / steps) * 360 - 180;
        positions.push(...latLonToVector3Tuple(lat, lon1, r));
        positions.push(...latLonToVector3Tuple(lat, lon2, r));
      }
    }

    // Longitude meridians (every 30 deg)
    for (let lon = -180; lon < 180; lon += 30) {
      const steps = 48;
      for (let i = 0; i < steps; i++) {
        const lat1 = -84 + (i / steps) * 168;
        const lat2 = -84 + ((i + 1) / steps) * 168;
        positions.push(...latLonToVector3Tuple(lat1, lon, r));
        positions.push(...latLonToVector3Tuple(lat2, lon, r));
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, []);

  // Continental coastline outlines
  const continentGeometry = useMemo(() => {
    const positions: number[] = [];
    const r = GLOBE_RADIUS * 1.008;
    for (const poly of CONTINENT_POLYLINES) {
      for (let i = 0; i < poly.length - 1; i++) {
        const [lat1, lon1] = poly[i];
        const [lat2, lon2] = poly[i + 1];
        positions.push(...latLonToVector3Tuple(lat1, lon1, r));
        positions.push(...latLonToVector3Tuple(lat2, lon2, r));
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, []);

  // Continent vertex particles for crisp digital telemetry feel
  const surfaceDotsGeometry = useMemo(() => {
    const positions: number[] = [];
    const r = GLOBE_RADIUS * 1.012;
    for (const poly of CONTINENT_POLYLINES) {
      for (const [lat, lon] of poly) {
        positions.push(...latLonToVector3Tuple(lat, lon, r));
      }
    }
    // Add subtle evenly distributed sphere lattice points
    const count = isMobile ? 220 : 480;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      positions.push(
        Math.cos(theta) * radiusAtY * r,
        y * r,
        Math.sin(theta) * radiusAtY * r
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [isMobile]);

  // Ambient data particles around globe
  const ambientStarsGeometry = useMemo(() => {
    const count = isMobile ? 110 : 280;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.3 + ((i * 73) % 100) / 55;
      const theta = ((i * 137.5) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * ((i + 0.5) / count));
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isMobile]);

  // Great-circle curves & static line geometry
  const { arcCurves, arcsGeometry } = useMemo(() => {
    const nodeMap = new Map(GLOBAL_NODES.map((n) => [n.id, n]));
    const curves: THREE.CatmullRomCurve3[] = [];
    const linePositions: number[] = [];

    for (const arc of GLOBAL_ARCS) {
      const from = nodeMap.get(arc.from);
      const to = nodeMap.get(arc.to);
      if (!from || !to) continue;
      const curve = createGreatCircleCurve(
        from.lat,
        from.lon,
        to.lat,
        to.lon,
        GLOBE_RADIUS * 1.015
      );
      curves.push(curve);
      const pts = curve.getPoints(36);
      for (let i = 0; i < pts.length - 1; i++) {
        linePositions.push(pts[i].x, pts[i].y, pts[i].z);
        linePositions.push(pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    return { arcCurves: curves, arcsGeometry: geo };
  }, []);

  // Precompute node positions
  const nodePositions = useMemo(
    () =>
      GLOBAL_NODES.map((node) => ({
        ...node,
        pos: latLonToVector3Tuple(node.lat, node.lon, GLOBE_RADIUS * 1.022),
      })),
    []
  );

  // Target longitude offset for geopolitics topic focus
  const targetFocusRotationY = useMemo(() => {
    if (variant !== 'geopolitics' || !focusRegionId) return -2.25;
    switch (focusRegionId) {
      case 'india-strategy':
        return -2.42; // Focus on India / Indo-Pacific
      case 'global-power':
        return -1.45; // Focus toward Eurasia / Europe
      case 'defence-innovation':
        return -2.65; // Focus on South Asia & East Asia
      case 'security-architecture':
        return -2.85; // Focus on Indo-Pacific maritime corridor
      default:
        return -2.35;
    }
  }, [variant, focusRegionId]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      if (variant === 'hero') {
        if (!reducedMotion) {
          rootRef.current.rotation.y += delta * 0.085;
        }
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          0.22 + pointerTarget.current.y,
          0.04
        );
        rootRef.current.rotation.z = THREE.MathUtils.lerp(
          rootRef.current.rotation.z,
          -0.08 - pointerTarget.current.x * 0.35,
          0.04
        );
      } else {
        const gentleOscillation = reducedMotion ? 0 : Math.sin(t * 0.25) * 0.14;
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          targetFocusRotationY + gentleOscillation + pointerTarget.current.x * 0.5,
          0.045
        );
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          0.28 + pointerTarget.current.y * 0.5,
          0.045
        );
      }
    }

    // Animate traveling data pulses along great-circle arcs
    if (!reducedMotion) {
      arcCurves.forEach((curve, idx) => {
        const mesh = pulseRefs.current[idx];
        if (!mesh) return;
        const speed = 0.22 + (idx % 4) * 0.045;
        const u = (t * speed + idx * 0.19) % 1;
        const pt = curve.getPointAt(u);
        mesh.position.copy(pt);
      });
    }
  });

  return (
    <group position={position} scale={scale}>
      <group ref={rootRef} rotation={[0.24, -2.35, -0.08]}>
        {/* Dark core sphere */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS * 0.992, 48, 48]} />
          <meshPhongMaterial
            color="#07101E"
            emissive="#050B16"
            specular="#1677FF"
            shininess={18}
          />
        </mesh>

        {/* Atmospheric Fresnel Glow */}
        <AtmosphereShell radius={GLOBE_RADIUS} />

        {/* Graticule Lat/Lon grid */}
        <lineSegments geometry={graticuleGeometry}>
          <lineBasicMaterial color="#1677FF" transparent opacity={0.18} />
        </lineSegments>

        {/* Continent coastline outlines */}
        <lineSegments geometry={continentGeometry}>
          <lineBasicMaterial color="#43D9FF" transparent opacity={0.62} />
        </lineSegments>

        {/* Subtle surface data dots */}
        <points geometry={surfaceDotsGeometry}>
          <pointsMaterial
            color="#C5D0DC"
            size={isMobile ? 0.022 : 0.018}
            transparent
            opacity={0.48}
            sizeAttenuation
          />
        </points>

        {/* Network arcs */}
        <lineSegments geometry={arcsGeometry}>
          <lineBasicMaterial color="#1677FF" transparent opacity={0.48} />
        </lineSegments>

        {/* Traveling pulse packets */}
        {arcCurves.map((_, idx) => (
          <mesh
            key={`pulse-${idx}`}
            ref={(el) => {
              pulseRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.024, 10, 10]} />
            <meshBasicMaterial color="#43D9FF" />
          </mesh>
        ))}

        {/* Strategic nodes */}
        {nodePositions.map((node) => (
          <group key={node.id} position={node.pos}>
            <mesh>
              <sphereGeometry args={[node.highlight ? 0.036 : 0.024, 12, 12]} />
              <meshBasicMaterial color={node.highlight ? '#43D9FF' : '#7FB5FF'} />
            </mesh>
            {node.highlight && (
              <mesh>
                <ringGeometry args={[0.05, 0.068, 24]} />
                <meshBasicMaterial
                  color="#43D9FF"
                  transparent
                  opacity={0.65}
                  side={THREE.DoubleSide}
                />
              </mesh>
            )}
          </group>
        ))}

        {/* Orbital telemetry rings */}
        <mesh rotation={[Math.PI / 2.35, 0.22, 0]}>
          <torusGeometry args={[GLOBE_RADIUS * 1.24, 0.0055, 8, 96]} />
          <meshBasicMaterial color="#43D9FF" transparent opacity={0.34} />
        </mesh>
        <mesh rotation={[Math.PI / 1.85, -0.42, 0.25]}>
          <torusGeometry args={[GLOBE_RADIUS * 1.38, 0.004, 8, 96]} />
          <meshBasicMaterial color="#1677FF" transparent opacity={0.22} />
        </mesh>
      </group>

      {/* Ambient spatial particles */}
      <points geometry={ambientStarsGeometry}>
        <pointsMaterial
          color="#C5D0DC"
          size={0.022}
          transparent
          opacity={0.42}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function StandaloneGlobeContent({
  variant,
  reducedMotion,
  isMobile,
  focusRegionId,
}: {
  variant: 'hero' | 'geopolitics';
  reducedMotion: boolean;
  isMobile: boolean;
  focusRegionId?: string;
}) {
  const entranceProgress = useRef(reducedMotion ? 1 : 0);
  const { camera } = useThree();

  useEffect(() => {
    if (reducedMotion) {
      camera.position.set(0, 0.2, 5.25);
      camera.lookAt(0, 0, 0);
    } else {
      camera.position.set(0, 0.6, 6.3);
    }
  }, [camera, reducedMotion]);

  useFrame((_, delta) => {
    if (!reducedMotion && entranceProgress.current < 1) {
      entranceProgress.current = Math.min(1, entranceProgress.current + delta * 0.85);
      const ease = 1 - Math.pow(1 - entranceProgress.current, 3);
      camera.position.z = THREE.MathUtils.lerp(6.3, 5.25, ease);
      camera.position.y = THREE.MathUtils.lerp(0.6, 0.2, ease);
      camera.lookAt(0, 0, 0);
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#C5D0DC" />
      <directionalLight position={[4, 3, 5]} intensity={1.3} color="#43D9FF" />
      <pointLight position={[-4, -2, -3]} intensity={0.9} color="#1677FF" />
      <IntelligenceGlobeGroup
        variant={variant}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
        focusRegionId={focusRegionId}
      />
    </>
  );
}

function GlobeFallbackSVG() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 400 400"
        className="h-full max-h-[420px] w-full max-w-[420px] opacity-90"
        aria-label="Global telemetry network illustration"
      >
        <defs>
          <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1677FF" stopOpacity="0.22" />
            <stop offset="70%" stopColor="#0A1220" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#05080D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="175" fill="url(#globeGlow)" />
        <circle cx="200" cy="200" r="136" fill="#07101E" stroke="#1677FF" strokeOpacity="0.45" strokeWidth="1.2" />
        <ellipse cx="200" cy="200" rx="136" ry="48" fill="none" stroke="#1677FF" strokeOpacity="0.25" />
        <ellipse cx="200" cy="200" rx="136" ry="96" fill="none" stroke="#1677FF" strokeOpacity="0.2" />
        <ellipse cx="200" cy="200" rx="58" ry="136" fill="none" stroke="#1677FF" strokeOpacity="0.24" />
        <ellipse cx="200" cy="200" rx="104" ry="136" fill="none" stroke="#1677FF" strokeOpacity="0.18" />
        <ellipse
          cx="200"
          cy="200"
          rx="168"
          ry="54"
          transform="rotate(-18 200 200)"
          fill="none"
          stroke="#43D9FF"
          strokeOpacity="0.35"
          strokeDasharray="4 4"
        />
        <path
          d="M150 165 Q205 110 258 158 M132 225 Q200 175 268 205 M200 135 Q232 190 212 252"
          fill="none"
          stroke="#43D9FF"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
        <circle cx="235" cy="182" r="4" fill="#43D9FF" />
        <circle cx="150" cy="165" r="3" fill="#7FB5FF" />
        <circle cx="258" cy="158" r="3" fill="#7FB5FF" />
        <circle cx="212" cy="252" r="3" fill="#7FB5FF" />
      </svg>
    </div>
  );
}

export function GlobeScene({
  variant = 'hero',
  reducedMotion = false,
  isMobile = false,
  webglSupported = true,
  focusRegionId,
}: GlobeSceneProps) {
  if (!webglSupported) {
    return <GlobeFallbackSVG />;
  }

  return (
    <WebGLErrorBoundary fallback={<GlobeFallbackSVG />}>
      <div className="h-full w-full">
        <Canvas
          dpr={isMobile ? [1, 1.35] : [1, 1.85]}
          camera={{ position: [0, 0.25, 4.85], fov: 42, near: 0.1, far: 100 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <StandaloneGlobeContent
            variant={variant}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
            focusRegionId={focusRegionId}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
