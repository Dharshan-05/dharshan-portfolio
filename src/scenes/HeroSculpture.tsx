import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Procedural Geometric D Extrusion Geometry
 */
function createGeometricDShape() {
  const shape = new THREE.Shape();
  // Outer contour of the D
  shape.moveTo(-1.2, -1.8);
  shape.lineTo(0.2, -1.8);
  shape.bezierCurveTo(1.6, -1.8, 2.2, -0.9, 2.2, 0.0);
  shape.bezierCurveTo(2.2, 0.9, 1.6, 1.8, 0.2, 1.8);
  shape.lineTo(-1.2, 1.8);
  shape.lineTo(-1.2, -1.8);

  // Inner cutout hole of the D
  const hole = new THREE.Path();
  hole.moveTo(-0.4, -1.0);
  hole.lineTo(0.1, -1.0);
  hole.bezierCurveTo(0.9, -1.0, 1.3, -0.5, 1.3, 0.0);
  hole.bezierCurveTo(1.3, 0.5, 0.9, 1.0, 0.1, 1.0);
  hole.lineTo(-0.4, 1.0);
  hole.lineTo(-0.4, -1.0);

  shape.holes.push(hole);
  return shape;
}

/**
 * 3D Liquid Metal D Monogram Mesh
 */
const SculpturalDMesh: React.FC<{ pointer: { x: number; y: number } }> = ({ pointer }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const extrudeSettings = useMemo(
    () => ({
      steps: 2,
      depth: 0.5,
      bevelEnabled: true,
      bevelThickness: 0.2,
      bevelSize: 0.15,
      bevelSegments: 5,
    }),
    []
  );

  const shape = useMemo(() => createGeometricDShape(), []);

  // Liquid-metal silver material with controlled roughness and metalness
  const silverMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#D8D8D8'),
        metalness: 0.92,
        roughness: 0.15,
        wireframe: false,
      }),
    []
  );

  // Glowing Crimson Quantum Core material
  const crimsonMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#DC143C'),
        emissive: new THREE.Color('#ED244D'),
        emissiveIntensity: 1.4,
        roughness: 0.2,
        metalness: 0.8,
      }),
    []
  );

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Gentle base oscillation + responsive pointer parallax
    const targetRotationX = pointer.y * 0.45;
    const targetRotationY = pointer.x * 0.65 + Math.sin(state.clock.elapsedTime * 0.6) * 0.15;

    meshRef.current.rotation.x = THREE.MathUtils.damp(meshRef.current.rotation.x, targetRotationX, 4, delta);
    meshRef.current.rotation.y = THREE.MathUtils.damp(meshRef.current.rotation.y, targetRotationY, 4, delta);

    // Pulse core
    if (coreRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      coreRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group>
      {/* Central Liquid-Metal D Sculpture */}
      <mesh ref={meshRef} position={[0, 0, 0]} castShadow receiveShadow material={silverMaterial}>
        <extrudeGeometry args={[shape, extrudeSettings]} />
      </mesh>

      {/* Floating Crimson Core at Center of D's aperture */}
      <mesh ref={coreRef} position={[0.45, 0, 0.25]} material={crimsonMaterial}>
        <sphereGeometry args={[0.22, 24, 24]} />
      </mesh>
    </group>
  );
};

/**
 * Orbiting Silver and Crimson Particle Field
 */
const ParticleCloud: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);

  const count = 380;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const silverColor = new THREE.Color('#E5E5E5');
    const crimsonColor = new THREE.Color('#DC143C');

    for (let i = 0; i < count; i++) {
      // Cylindrical / spherical shell distribution around sculpture
      const radius = 2.5 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 1.2;

      pos[i * 3] = radius * Math.cos(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi);
      pos[i * 3 + 2] = radius * Math.cos(phi) * Math.sin(theta);

      // 80% Silver, 20% Crimson particles
      const isCrimson = Math.random() > 0.8;
      const c = isCrimson ? crimsonColor : silverColor;

      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.08;
      pointsRef.current.rotation.x += delta * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.75}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

/**
 * Fallback Geometric Sculpture when WebGL or reduced motion is active
 */
const FallbackMetallicSculpture: React.FC<{ pointer: { x: number; y: number } }> = ({ pointer }) => {
  return (
    <div className="relative w-72 h-72 sm:w-96 sm:h-96 mx-auto flex items-center justify-center select-none">
      {/* Multi-layered metallic concentric orbital rings */}
      <div
        className="absolute inset-0 rounded-full border border-silver-dim/20 animate-spin"
        style={{ animationDuration: '40s' }}
      />
      <div
        className="absolute inset-6 rounded-full border border-silver-dim/30 border-dashed animate-spin"
        style={{ animationDirection: 'reverse', animationDuration: '30s' }}
      />
      <div className="absolute inset-12 rounded-full border border-crimson-vibrant/25 shadow-[0_0_40px_rgba(220,20,60,0.2)]" />

      {/* SVG Precision Metallic D */}
      <svg
        viewBox="0 0 200 200"
        className="w-48 h-48 sm:w-64 sm:h-64 filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] transition-transform duration-300"
        style={{
          transform: `perspective(600px) rotateX(${pointer.y * -15}deg) rotateY(${pointer.x * 20}deg)`,
        }}
      >
        <defs>
          <linearGradient id="sculptureSilverGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F0F0F0" />
            <stop offset="35%" stopColor="#C4C4C4" />
            <stop offset="70%" stopColor="#929292" />
            <stop offset="100%" stopColor="#090909" />
          </linearGradient>
          <radialGradient id="sculptureCrimsonCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ED244D" />
            <stop offset="70%" stopColor="#DC143C" />
            <stop offset="100%" stopColor="#720018" />
          </radialGradient>
        </defs>

        {/* Outer D Monogram */}
        <path
          d="M 50 35 H 105 C 145 35 165 60 165 100 C 165 140 145 165 105 165 H 50 Z"
          fill="url(#sculptureSilverGrad)"
          stroke="#F0F0F0"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Inner D Cutout with Obsidian Background */}
        <path
          d="M 75 60 H 100 C 125 60 135 75 135 100 C 135 125 125 140 100 140 H 75 Z"
          fill="#050505"
          stroke="#737373"
          strokeWidth="3"
        />

        {/* Crimson Core Orb */}
        <circle cx="108" cy="100" r="14" fill="url(#sculptureCrimsonCore)" />
        <circle cx="106" cy="98" r="4" fill="#F0F0F0" />
      </svg>
    </div>
  );
};

export const HeroSculpture: React.FC = () => {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Check WebGL availability safely
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setHasWebGL(Boolean(gl));
    } catch {
      setHasWebGL(false);
    }
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    setPointer({ x, y });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="relative w-full h-[380px] sm:h-[480px] lg:h-[580px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D Metallic Monogram Sculpture"
    >
      {hasWebGL ? (
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          className="w-full h-full"
        >
          {/* Ambient & Key Architectural Lighting in Silver and Crimson */}
          <ambientLight intensity={0.4} color="#D8D8D8" />
          <directionalLight position={[4, 5, 4]} intensity={2.0} color="#F0F0F0" />
          <directionalLight position={[-4, -3, -2]} intensity={0.8} color="#929292" />
          <pointLight position={[0.5, 0, 1.5]} intensity={3.5} color="#DC143C" distance={4} />

          <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.4}>
            <SculpturalDMesh pointer={pointer} />
          </Float>

          <ParticleCloud />
        </Canvas>
      ) : (
        <FallbackMetallicSculpture pointer={pointer} />
      )}
    </div>
  );
};
