import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleSystemMaterial = () => {
  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          color1: { value: new THREE.Color(0xfbbf24) },
          color2: { value: new THREE.Color(0xf97316) },
        },
        vertexShader: `
          uniform float time;
          attribute float lifetime;
          varying float vLifetime;
          
          void main() {
            vLifetime = lifetime;
            vec3 pos = position;
            
            // Spiral movement
            float angle = atan(pos.y, pos.x) + time * 0.5;
            float radius = length(pos.xy);
            pos.x = cos(angle) * radius;
            pos.y = sin(angle) * radius;
            
            // Float upward
            pos.z += time * 0.5 * lifetime;
            
            gl_PointSize = 2.0 * (1.0 - lifetime);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 color1;
          uniform vec3 color2;
          varying float vLifetime;
          
          void main() {
            vec2 uv = gl_PointCoord * 2.0 - 1.0;
            float dist = length(uv);
            
            if (dist > 1.0) discard;
            
            // Glow effect
            float glow = exp(-dist * dist * 3.0);
            
            // Color blend
            vec3 color = mix(color1, color2, vLifetime);
            
            gl_FragColor = vec4(color, (1.0 - vLifetime) * glow);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  return shaderMaterial;
};

const ParticleSystem = ({ policyCount = 200, impactLevel = 0.5 }) => {
  const particlesRef = useRef();
  const shaderMaterial = ParticleSystemMaterial();

  // Generate particle attributes
  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const count = policyCount * Math.round(impactLevel * 10 + 5);

    const positions = new Float32Array(count * 3);
    const lifetimes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;

      lifetimes[i] = Math.random();
    }

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('lifetime', new THREE.BufferAttribute(lifetimes, 1));

    return geom;
  }, [policyCount, impactLevel]);

  useFrame(({ clock }) => {
    if (shaderMaterial.uniforms) {
      shaderMaterial.uniforms.time.value = clock.elapsedTime;
    }

    // Update particle positions
    const positions = geometry.attributes.position.array;
    const lifetimes = geometry.attributes.lifetime.array;

    for (let i = 0; i < lifetimes.length; i++) {
      lifetimes[i] -= 0.005;
      if (lifetimes[i] < 0) {
        lifetimes[i] = 1.0;
        positions[i * 3] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      }
    }

    geometry.attributes.lifetime.needsUpdate = true;
    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef} geometry={geometry} material={shaderMaterial} />
  );
};

const ParticleSystemCanvas = ({ impactLevel }) => {
  return (
    <Canvas
      camera={{ position: [0, 0, 8] }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={['#0f172a']} />
      
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color={0xffaa00} />
      
      <ParticleSystem policyCount={200} impactLevel={impactLevel} />
    </Canvas>
  );
};

export default ParticleSystemCanvas;
