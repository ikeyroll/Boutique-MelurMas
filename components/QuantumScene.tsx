/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Plane, Environment } from '@react-three/drei';
import * as THREE from 'three';

const SilkMesh = () => {
  const mesh = useRef<THREE.Mesh>(null);
  
  // Create a dense grid for smooth waves
  const args = useMemo(() => [15, 15, 64, 64] as [number, number, number, number], []);

