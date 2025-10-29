import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text3D, Box, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const FloatingBin: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <cylinderGeometry args={[0.3, 0.4, 0.8, 8]} />
      <meshPhongMaterial color="#2e7d32" />
    </mesh>
  );
};

const SmartCity: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Buildings */}
      {Array.from({ length: 8 }, (_, i) => (
        <Box
          key={i}
          position={[
            (i % 4 - 1.5) * 2,
            Math.random() * 2 + 1,
            Math.floor(i / 4) * 2 - 1
          ]}
          args={[0.6, Math.random() * 2 + 1, 0.6]}
        >
          <meshPhongMaterial color={`hsl(${217}, 91%, ${20 + Math.random() * 20}%)`} />
        </Box>
      ))}
      
      {/* Floating waste bins */}
      <FloatingBin position={[-2, 1, -2]} />
      <FloatingBin position={[2, 1.2, -1]} />
      <FloatingBin position={[0, 1.1, 2]} />
      <FloatingBin position={[-1, 1.3, 1]} />
      
      {/* QR Code representation */}
      <Sphere position={[0, 3, 0]} args={[0.2]}>
        <meshPhongMaterial color="#00e676" emissive="#00e676" emissiveIntensity={0.3} />
      </Sphere>
    </group>
  );
};

const SmartCityScene: React.FC = () => {
  return (
    <div className="w-full h-[500px] relative">
      <Canvas camera={{ position: [5, 5, 5], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[0, 5, 0]} intensity={0.5} color="#00e676" />
        
        <SmartCity />
        
        {/* Controls for interaction */}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          maxDistance={10}
          minDistance={3}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
      
      {/* Overlay info */}
      <div className="absolute inset-0 pointer-events-none flex items-end justify-center pb-8">
        <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 text-center">
          <p className="text-sm text-muted-foreground">Smart City Waste Management</p>
          <p className="text-xs text-muted-foreground mt-1">Real-time QR-based tracking</p>
        </div>
      </div>
    </div>
  );
};

export default SmartCityScene;