import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import "./Scene3D.css";

function AnimatedKnot() {
  const knotRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state, delta) => {
    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.18;
      knotRef.current.rotation.y += delta * 0.3;

      // Subtle response to mouse movement
      knotRef.current.rotation.x +=
        (state.pointer.y * 0.2 - knotRef.current.rotation.x) * delta * 0.3;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = state.pointer.y * 0.15;
      ringRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.5}>
      <group ref={knotRef}>
        <mesh>
          <torusKnotGeometry args={[1, 0.28, 180, 24, 2, 3]} />
          <meshStandardMaterial
            color="#38BDF8"
            metalness={0.7}
            roughness={0.2}
            emissive="#075985"
            emissiveIntensity={0.65}
          />
        </mesh>

        <mesh ref={ringRef} scale={1.35}>
          <torusGeometry args={[1, 0.008, 12, 120]} />
          <meshBasicMaterial color="#7DD3FC" transparent opacity={0.65} />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]} scale={1.55}>
          <torusGeometry args={[1, 0.006, 12, 120]} />
          <meshBasicMaterial color="#0EA5E9" transparent opacity={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div className="scene3d-container">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.7} />
          <pointLight position={[3, 3, 3]} intensity={35} color="#38BDF8" />
          <pointLight position={[-3, -2, 2]} intensity={20} color="#2563EB" />
          <AnimatedKnot />
        </Suspense>
      </Canvas>
    </div>
  );
}