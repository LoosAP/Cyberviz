import { OrbitControls } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as d3 from 'd3';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import * as topojson from 'topojson-client';

const Globe = () => {
  const meshRef = useRef();
  const [worldData, setWorldData] = useState(null);

  // Fetch the TopoJSON data
  useEffect(() => {
    d3.json('/world-110m.json').then(data => {
      setWorldData(data);
    });
  }, []);

  // This expensive texture creation is memoized
  const mapTexture = useMemo(() => {
    if (!worldData) return null;

    const width = 4096;
    const height = 2048;

    // Convert TopoJSON to GeoJSON
    const countries = topojson.feature(worldData, worldData.objects.countries);

    const canvas = d3.create('canvas')
      .attr('width', width)
      .attr('height', height)
      .node();

    const context = canvas.getContext('2d');

    // D3 projection to draw the map
    const projection = d3.geoEquirectangular()
      .fitSize([width, height], { type: "Sphere" });
      
    const path = d3.geoPath(projection, context);

    // Draw the map features
    context.fillStyle = '#2a3a5a'; // Ocean color
    context.fillRect(0, 0, width, height);
    context.strokeStyle = '#88a1d0'; // Border color
    context.lineWidth = 0.5;
    context.fillStyle = '#4a5b82'; // Land color

    context.beginPath();
    path(countries);
    context.fill();
    context.stroke();

    return new THREE.CanvasTexture(canvas);
  }, [worldData]);

  // Optional: Auto-rotate the globe
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.0005;
    }
  });

  if (!mapTexture) return null; // Wait for texture to be created

  return (
    <>
      <OrbitControls enableZoom={true} autoRotate={false} />
      <ambientLight color="#ffffff" intensity={0.5} />
      <directionalLight color="#ffffff" intensity={1} position={[3, 3, 3]} />
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial map={mapTexture} />
      </mesh>
    </>
  );
};

export default Globe;
