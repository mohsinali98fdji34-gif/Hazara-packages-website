import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { createNoise4D } from "simplex-noise";
import * as THREE from "three";

const noise4D = createNoise4D();

function LiquidRibbonWave4D({
  position = [2.1, -1.65, -2.0],
  rotation = [-0.72, 0.16, 0.24],
  color = "#ff7a00",
  emissive = "#ff5200",
  opacity = 0.48,
  speed = 0.65,
  amp = 0.52,
}) {
  const meshRef = useRef(null);
  const geom = useMemo(() => new THREE.PlaneGeometry(16, 4.4, 24, 10), []);
  const basePositions = useMemo(() => new Float32Array(geom.attributes.position.array), [geom]);

  useFrame(({ clock, pointer }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = clock.getElapsedTime() * speed;
    const pos = mesh.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const n = noise4D(bx * 0.25 + pointer.x * 0.15, by * 0.4, Math.sin(t * 0.65), Math.cos(t * 0.65));
      pos.setZ(i, n * amp + Math.sin(bx * 0.45 + t * 1.4) * 0.16);
    }
    pos.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} geometry={geom} position={position} rotation={rotation}>
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.48}
        roughness={0.18}
        metalness={0.52}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export default function Scene4D({ reducedMotion = false }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (reducedMotion) return null;

  return (
    <CanvasErrorBoundary fallback={null}>
      <div ref={containerRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Canvas
          frameloop={inView ? "always" : "never"}
          camera={{ position: [0, 0.2, 5.2], fov: 42 }}
          dpr={[1, 1.25]}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={1.2} />
          <directionalLight position={[5, 6, 5]} intensity={1.85} color="#eff6ff" />
          <pointLight position={[3, -1.5, 3]} intensity={1.4} color="#60a5fa" />

          <LiquidRibbonWave4D
            position={[2.1, -1.65, -2.0]}
            rotation={[-0.72, 0.16, 0.24]}
            color="#1d4ed8"
            emissive="#1e40af"
            opacity={0.44}
            speed={0.62}
            amp={0.52}
          />
          <LiquidRibbonWave4D
            position={[2.7, -1.05, -2.8]}
            rotation={[-0.5, -0.1, 0.28]}
            color="#3b82f6"
            emissive="#2563eb"
            opacity={0.32}
            speed={0.48}
            amp={0.42}
          />

          <Sparkles count={24} scale={[8.5, 3.8, 3]} size={3.2} speed={0.5} color="#fde68a" />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
