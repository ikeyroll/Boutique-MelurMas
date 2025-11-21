/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';

const SilkMesh = () => {
  const mesh = useRef<THREE.Mesh>(null);
  
  // Create a dense grid for smooth waves
  // width, height, widthSegments, heightSegments
  const args = useMemo(() => [15, 15, 64, 64] as [number, number, number, number], []);
  
  useFrame((state) => {
    const { clock } = state;
    const t = clock.getElapsedTime();
    
    if (mesh.current && mesh.current.geometry) {
      const positionAttribute = mesh.current.geometry.getAttribute('position');
      const vertex = new THREE.Vector3();
      
      for (let i = 0; i < positionAttribute.count; i++) {
        vertex.fromBufferAttribute(positionAttribute, i);
        
        // Calculate wave effect
        // A mix of sine waves to create organic cloth movement
        const z = Math.sin(vertex.x * 0.5 + t * 0.5) * 0.5 + 
                  Math.sin(vertex.y * 0.3 + t * 0.3) * 0.5 +
                  Math.sin(vertex.x * 0.3 + vertex.y * 0.5 + t * 0.2) * 0.2;
                  
        // We manipulate the Z axis to create depth/waves
        positionAttribute.setZ(i, z);
      }
      
      positionAttribute.needsUpdate = true;
      mesh.current.geometry.computeVertexNormals();
    }
  });

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 3, 0, 0]} position={[0, 0, -2]}>
      <planeGeometry args={args} />
      <meshPhysicalMaterial 
        color="#F3E5DC" 
        roughness={0.4}
        metalness={0.1}
        clearcoat={0.5}
        clearcoatRoughness={0.4}
        side={THREE.DoubleSide}
        flatShading={false}
      />
    </mesh>
  );
};

export const SilkBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full -z-10">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#E6CFA0" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#E8D3D3" />
        <SilkMesh />
        <Environment preset="sunset" blur={0.8} />
      </Canvas>
    </div>
  );
};