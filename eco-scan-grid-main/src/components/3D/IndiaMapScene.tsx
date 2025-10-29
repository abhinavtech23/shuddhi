import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text3D, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const IndiaShape: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  // Create a simplified India shape using multiple geometries
  const indiaShape = new THREE.Shape();
  
  // Simplified outline of India (approximate coordinates scaled down)
  indiaShape.moveTo(0, -2);
  indiaShape.lineTo(0.5, -1.8);
  indiaShape.lineTo(1.2, -1.5);
  indiaShape.lineTo(1.5, -1);
  indiaShape.lineTo(1.8, -0.5);
  indiaShape.lineTo(1.9, 0);
  indiaShape.lineTo(1.7, 0.5);
  indiaShape.lineTo(1.4, 1);
  indiaShape.lineTo(1, 1.3);
  indiaShape.lineTo(0.5, 1.5);
  indiaShape.lineTo(0, 1.6);
  indiaShape.lineTo(-0.5, 1.5);
  indiaShape.lineTo(-1, 1.2);
  indiaShape.lineTo(-1.3, 0.8);
  indiaShape.lineTo(-1.5, 0.3);
  indiaShape.lineTo(-1.6, -0.2);
  indiaShape.lineTo(-1.4, -0.8);
  indiaShape.lineTo(-1.2, -1.3);
  indiaShape.lineTo(-0.8, -1.7);
  indiaShape.lineTo(-0.3, -1.9);
  indiaShape.lineTo(0, -2);

  const extrudeSettings = {
    depth: 0.3,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 2,
    bevelSize: 0.05,
    bevelThickness: 0.05
  };

  return (
    <group>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <extrudeGeometry args={[indiaShape, extrudeSettings]} />
        <meshPhongMaterial 
          color="#ff9933" 
          transparent 
          opacity={0.9}
          emissive="#ff9933"
          emissiveIntensity={0.1}
        />
      </mesh>
      
      {/* Add some glow effect */}
      <mesh position={[0, 0, -0.1]}>
        <extrudeGeometry args={[indiaShape, { ...extrudeSettings, depth: 0.35 }]} />
        <meshPhongMaterial 
          color="#138808" 
          transparent 
          opacity={0.3}
        />
      </mesh>
    </group>
  );
};

const FloatingElements: React.FC = () => {
  const elements = [
    { position: [-2, 1.5, 1], color: "#ff9933", size: 0.1 },
    { position: [2, 1.2, -1], color: "#ffffff", size: 0.08 },
    { position: [1.5, -1, 1.5], color: "#138808", size: 0.12 },
    { position: [-1.5, -0.5, -1.5], color: "#ff9933", size: 0.09 },
  ];

  return (
    <>
      {elements.map((element, index) => (
        <FloatingSphere 
          key={index}
          position={element.position as [number, number, number]}
          color={element.color}
          size={element.size}
        />
      ))}
    </>
  );
};

const FloatingSphere: React.FC<{ 
  position: [number, number, number], 
  color: string, 
  size: number 
}> = ({ position, color, size }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.3;
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshPhongMaterial 
        color={color} 
        emissive={color}
        emissiveIntensity={0.2}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
};

const IndiaMapScene: React.FC = () => {
  return (
    <div className="w-full h-[500px] relative">
      <Canvas camera={{ position: [4, 3, 4], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
        <pointLight position={[0, 5, 0]} intensity={0.8} color="#ff9933" />
        <pointLight position={[3, -2, 3]} intensity={0.5} color="#138808" />
        
        <IndiaShape />
        <FloatingElements />
        
        {/* Controls for interaction */}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          maxDistance={8}
          minDistance={2}
          autoRotate
          autoRotateSpeed={1}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>
      
      {/* Overlay info */}
      <div className="absolute inset-0 pointer-events-none flex items-end justify-center pb-8">
        <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 text-center">
          <p className="text-sm text-muted-foreground">Digital India Initiative</p>
          <p className="text-xs text-muted-foreground mt-1">Smart Waste Management Across India</p>
        </div>
      </div>
    </div>
  );
};

export default IndiaMapScene;