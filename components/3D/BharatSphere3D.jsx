import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  Sphere, 
  Points, 
  Stars, 
  OrbitControls, 
  useTexture,
  Billboard,
  Text3D,
  Center
} from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const BharatSphereCore = ({ policyData, activeState }) => {
  const meshRef = useRef();
  const particlesRef = useRef();
  const lightTrailsRef = useRef();
  const [rotationActive, setRotationActive] = useState(true);

  // Create dynamic material with emission
  useFrame(({ mouse }) => {
    if (meshRef.current && rotationActive) {
      meshRef.current.rotation.x += 0.0003;
      meshRef.current.rotation.y += 0.0005;
      
      // Mouse-responsive glow
      const mouseInfluence = mouse.x * 0.3;
      meshRef.current.rotation.z = mouseInfluence * 0.2;
    }

    // Animate particle trails
    if (lightTrailsRef.current) {
      lightTrailsRef.current.rotation.z += 0.001;
      const positions = lightTrailsRef.current.geometry.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin(Date.now() * 0.001 + i) * 0.0001;
      }
      lightTrailsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  // Particle system for policy impacts
  const particleCount = 800;
  const particles = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i += 3) {
    particles[i] = (Math.random() - 0.5) * 2;
    particles[i + 1] = (Math.random() - 0.5) * 2;
    particles[i + 2] = (Math.random() - 0.5) * 2;
  }

  return (
    <group>
      {/* Main Bharat Sphere */}
      <Sphere ref={meshRef} args={[1.2, 64, 64]}>
        <meshPhongMaterial
          color={0xffaa00}
          emissive={0xff8800}
          emissiveIntensity={0.6}
          wireframe={false}
          shininess={100}
        />
      </Sphere>

      {/* Glow Layer */}
      <Sphere args={[1.25, 32, 32]}>
        <meshBasicMaterial
          color={0xffaa00}
          transparent
          opacity={0.1}
        />
      </Sphere>

      {/* Policy Light Trails */}
      <Points ref={lightTrailsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.01}
          color={0xfbbf24}
          sizeAttenuation
          transparent
          opacity={0.8}
        />
      </Points>

      {/* Ambient & Point Lights */}
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color={0xffaa00} />
      <pointLight position={[-10, -10, 10]} intensity={0.8} color={0x0080ff} />
    </group>
  );
};

const BharatSphere3D = ({ policyData, activeState }) => {
  return (
    <Canvas 
      camera={{ position: [0, 0, 2.8], fov: 45 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true, stencil: false, depth: true }}
    >
      <color attach="background" args={['#0f172a']} />
      
      {/* Stars background */}
      <Stars radius={100} depth={50} count={2000} factor={4} />
      
      {/* Main 3D Scene */}
      <BharatSphereCore policyData={policyData} activeState={activeState} />
      
      {/* Interactive Controls */}
      <OrbitControls
        autoRotate
        autoRotateSpeed={2}
        enableZoom={true}
        enablePan={true}
        zoomSpeed={1.2}
        rotateSpeed={0.5}
      />
      
      {/* Performance monitor */}
      <mesh position={[0, 0, -5]}>
        <planeGeometry args={[10, 10]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </Canvas>
  );
};

export default BharatSphere3D;
