"use client";

import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  RoundedBox,
  MeshReflectorMaterial,
} from "@react-three/drei";
import type { Accent } from "@/data/types";
import { accentColor } from "@/lib/taxonomy";

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.36, 0.36, 0.3, 32]} />
        <meshStandardMaterial color="#0c0a07" roughness={0.7} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.02, 24]} />
        <meshStandardMaterial color="#b08d57" metalness={0.9} roughness={0.25} />
      </mesh>
    </group>
  );
}

function StylizedCar({ color }: { color: string }) {
  return (
    <group position={[0, 0, 0]}>
      {/* Châssis bas / longues ailes */}
      <RoundedBox args={[4.4, 0.5, 1.7]} radius={0.22} smoothness={5} position={[0, 0.52, 0]} castShadow>
        <meshStandardMaterial color={color} metalness={0.75} roughness={0.28} />
      </RoundedBox>
      {/* Capot avant effilé */}
      <RoundedBox args={[1.7, 0.42, 1.5]} radius={0.2} smoothness={5} position={[1.45, 0.68, 0]} castShadow>
        <meshStandardMaterial color={color} metalness={0.78} roughness={0.26} />
      </RoundedBox>
      {/* Cabine */}
      <RoundedBox args={[1.7, 0.62, 1.35]} radius={0.22} smoothness={5} position={[-0.55, 1.02, 0]} castShadow>
        <meshStandardMaterial color={color} metalness={0.62} roughness={0.35} />
      </RoundedBox>
      {/* Pare-brise / vitres (verre teinté) */}
      <RoundedBox args={[1.3, 0.5, 1.2]} radius={0.18} smoothness={5} position={[-0.55, 1.04, 0]}>
        <meshStandardMaterial color="#0f1417" metalness={0.4} roughness={0.1} transparent opacity={0.75} />
      </RoundedBox>
      {/* Calandre / pare-chocs */}
      <mesh position={[2.32, 0.55, 0]}>
        <boxGeometry args={[0.12, 0.34, 1.2]} />
        <meshStandardMaterial color="#d8b878" metalness={0.95} roughness={0.2} />
      </mesh>
      {/* Phares */}
      {[0.55, -0.55].map((z, i) => (
        <mesh key={i} position={[2.25, 0.7, z]}>
          <sphereGeometry args={[0.14, 20, 20]} />
          <meshStandardMaterial color="#fff3d0" emissive="#c8962a" emissiveIntensity={0.7} />
        </mesh>
      ))}
      {/* Roues */}
      <Wheel position={[1.45, 0.34, 0.92]} />
      <Wheel position={[1.45, 0.34, -0.92]} />
      <Wheel position={[-1.5, 0.34, 0.92]} />
      <Wheel position={[-1.5, 0.34, -0.92]} />
    </group>
  );
}

export default function Car3DScene({ accent }: { accent: Accent }) {
  const color = accentColor(accent);
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      camera={{ position: [5.2, 2.6, 5.6], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
    >
      {/* Éclairage de showroom chaud */}
      <ambientLight intensity={0.6} color="#ffe9c8" />
      <directionalLight
        position={[5, 8, 4]}
        intensity={3}
        color="#ffdca8"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* Lumière de remplissage frontale */}
      <directionalLight position={[6, 3, 6]} intensity={1.4} color="#fff0d8" />
      <spotLight position={[-6, 7, -4]} intensity={60} angle={0.6} penumbra={1} color="#c8962a" />
      <pointLight position={[0, 3, 6]} intensity={18} color="#fff0d0" />

      <StylizedCar color={color} />

      {/* Sol réfléchissant subtil */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
        <planeGeometry args={[60, 60]} />
        <MeshReflectorMaterial
          blur={[300, 80]}
          resolution={1024}
          mixBlur={1}
          mixStrength={28}
          roughness={0.85}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.3}
          color="#16130f"
          metalness={0.55}
        />
      </mesh>

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.55}
        scale={14}
        blur={2.4}
        far={4}
        color="#000000"
      />

      <OrbitControls
        makeDefault
        enablePan={false}
        autoRotate
        autoRotateSpeed={1.1}
        minPolarAngle={0.6}
        maxPolarAngle={1.5}
        minDistance={5}
        maxDistance={11}
        target={[0, 0.7, 0]}
      />
    </Canvas>
  );
}
