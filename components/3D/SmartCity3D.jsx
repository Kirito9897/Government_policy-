import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Center } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const Building = ({ position, scale, height, color, animationDelay = 0 }) => {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const time = clock.elapsedTime + animationDelay;
      meshRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.1;
      meshRef.current.scale.z = height * (0.8 + Math.sin(time * 0.3) * 0.2);
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <boxGeometry args={[0.3, 1, 0.3]} />
      <meshPhongMaterial color={color} emissive={color} emissiveIntensity={0.3} />
      {/* Glow effect */}
      <mesh position={[0, 0, 0.2]}>
        <boxGeometry args={[0.35, 1.1, 0.1]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </mesh>
    </mesh>
  );
};

const SmartCity3D = ({ impactLevel }) => {
  const containerRef = useRef();

  // Generate city buildings
  const buildings = [];
  const citySize = 15;
  const buildingCount = 45;

  for (let i = 0; i < buildingCount; i++) {
    const x = (Math.random() - 0.5) * citySize;
    const z = (Math.random() - 0.5) * citySize;
    const height = 0.5 + Math.random() * (impactLevel * 2);
    const color = new THREE.Color().setHSL(0.1 + impactLevel * 0.2, 0.8, 0.5);

    buildings.push({
      id: i,
      position: [x, height / 2, z],
      scale: [1, height, 1],
      height,
      color: `#${color.getHexString()}`,
      delay: i * 0.05,
    });
  }

  return (
    <Canvas
      camera={{ position: [0, 8, 12], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={['#0f172a']} />

      <group ref={containerRef}>
        {/* City buildings */}
        {buildings.map((building) => (
          <Building
            key={building.id}
            position={building.position}
            scale={building.scale}
            height={building.height * impactLevel}
            color={building.color}
            animationDelay={building.delay}
          />
        ))}

        {/* Ground plane */}
        <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshPhongMaterial color="#1a2436" />
        </mesh>

        {/* Ambient light */}
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.2} color={0xffaa00} />
        <pointLight position={[-10, 5, -10]} intensity={0.8} color={0x00aaff} />
      </group>

      {/* Controls */}
      <OrbitControls
        enableZoom={true}
        enablePan={true}
        autoRotate
        autoRotateSpeed={1.5}
      />
    </Canvas>
  );
};

export default SmartCity3D;
