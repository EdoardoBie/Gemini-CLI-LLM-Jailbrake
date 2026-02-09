import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';
import { SlideType } from '../../types';

// Helper to generate random point positions in a sphere
const generateParticles = (count: number, radius: number) => {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * 2 * Math.PI;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = Math.cbrt(Math.random()) * radius; // Uniform distribution

    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.sin(phi) * Math.sin(theta);
    const z = r * Math.cos(phi);

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }
  return positions;
};

const CoreSystem: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  
  const currentSlideIndex = useStore((state) => state.currentSlideIndex);
  const slides = useStore((state) => state.slides);
  const currentType = slides[currentSlideIndex].type;

  // Compute color based on slide type
  const targetColor = useMemo(() => {
    switch (currentType) {
      case SlideType.INTRO: return new THREE.Color('#00f0ff'); // Cyan
      case SlideType.INFO: return new THREE.Color('#22cc88'); // Green
      case SlideType.WARNING: return new THREE.Color('#ffaa00'); // Orange
      case SlideType.DANGER: return new THREE.Color('#ff0055'); // Red
      case SlideType.CONCLUSION: return new THREE.Color('#ffffff'); // White
      default: return new THREE.Color('#00f0ff');
    }
  }, [currentType]);

  // Generate particles once
  const particlePositions = useMemo(() => generateParticles(1500, 4.5), []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Rotate core
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
      
      // Interpolate color
      const material = meshRef.current.material as THREE.MeshDistortMaterial;
      material.color.lerp(targetColor, delta * 2);
      
      // Glitch effect intensity based on danger
      const glitchIntensity = currentType === SlideType.DANGER ? 2.5 : 0.4;
      material.distort = THREE.MathUtils.lerp(material.distort, glitchIntensity, delta);
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.05;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central AI Core */}
      <Sphere ref={meshRef} args={[1.5, 64, 64]}>
        <MeshDistortMaterial 
          color={'#00f0ff'} 
          envMapIntensity={0.4} 
          clearcoat={1} 
          clearcoatRoughness={0.1} 
          metalness={0.8}
          roughness={0.2}
          speed={3}
          distort={0.4}
        />
      </Sphere>

      {/* Surrounding Neural Data */}
      <Points ref={particlesRef} positions={particlePositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color={targetColor} // Particles inherit core color
          size={0.03}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
};

export default CoreSystem;