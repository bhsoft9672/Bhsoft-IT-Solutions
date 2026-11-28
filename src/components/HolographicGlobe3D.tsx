'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HolographicGlobe3DProps {
  className?: string;
}

export default function HolographicGlobe3D({ className = '' }: HolographicGlobe3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Verify WebGL availability
    let canvas: HTMLCanvasElement;
    try {
      canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) return;
    } catch {
      return;
    }

    const width = container.clientWidth || 550;
    const height = container.clientHeight || 550;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // 2. Holographic Globe Sphere
    // Outer wireframe mesh
    const outerRadius = 5.2;
    const outerGeo = new THREE.IcosahedronGeometry(outerRadius, 3);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const outerSphere = new THREE.Mesh(outerGeo, outerMat);
    globeGroup.add(outerSphere);

    // Inner glowing cyan core sphere
    const innerGeo = new THREE.IcosahedronGeometry(outerRadius * 0.72, 2);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const innerSphere = new THREE.Mesh(innerGeo, innerMat);
    globeGroup.add(innerSphere);

    // Core pulsing nucleus
    const nucleusGeo = new THREE.SphereGeometry(1.6, 24, 24);
    const nucleusMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.65,
    });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    globeGroup.add(nucleus);

    // 3. Orbital Data Rings
    const rings: THREE.Line[] = [];
    const ringConfigs = [
      { radius: 6.8, rotX: Math.PI / 3, rotY: Math.PI / 6, color: 0x22d3ee, speed: 0.008 },
      { radius: 7.6, rotX: -Math.PI / 4, rotY: Math.PI / 4, color: 0x3b82f6, speed: -0.006 },
      { radius: 8.4, rotX: Math.PI / 2.2, rotY: -Math.PI / 5, color: 0x8b5cf6, speed: 0.005 },
    ];

    ringConfigs.forEach((cfg) => {
      const ringGeo = new THREE.BufferGeometry();
      const points: THREE.Vector3[] = [];
      const segments = 90;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(theta) * cfg.radius, 0, Math.sin(theta) * cfg.radius));
      }
      ringGeo.setFromPoints(points);
      const ringMat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.45,
      });
      const ring = new THREE.Line(ringGeo, ringMat);
      ring.rotation.x = cfg.rotX;
      ring.rotation.y = cfg.rotY;
      ring.userData = { speed: cfg.speed };
      globeGroup.add(ring);
      rings.push(ring);
    });

    // 4. Global Network Nodes on Sphere Surface
    // Worldwide Coordinates (Jaipur, London, San Francisco, Dubai, Singapore, New York, Tokyo, Sydney)
    const citiesLatLong = [
      { lat: 26.91, lon: 75.78 }, // Jaipur
      { lat: 51.5, lon: -0.12 },  // London
      { lat: 37.77, lon: -122.41 }, // San Francisco
      { lat: 25.2, lon: 55.27 },  // Dubai
      { lat: 1.35, lon: 103.81 },  // Singapore
      { lat: 40.71, lon: -74.0 },  // New York
      { lat: 35.67, lon: 139.65 }, // Tokyo
      { lat: -33.86, lon: 151.2 }, // Sydney
      { lat: 52.52, lon: 13.4 },   // Berlin
      { lat: 19.07, lon: 72.87 },  // Mumbai
    ];

    const nodeGroup = new THREE.Group();
    globeGroup.add(nodeGroup);

    citiesLatLong.forEach((city) => {
      const phi = (90 - city.lat) * (Math.PI / 180);
      const theta = (city.lon + 180) * (Math.PI / 180);
      const x = -(outerRadius * Math.sin(phi) * Math.cos(theta));
      const z = outerRadius * Math.sin(phi) * Math.sin(theta);
      const y = outerRadius * Math.cos(phi);

      const nodeGeo = new THREE.SphereGeometry(0.18, 12, 12);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(x, y, z);
      nodeGroup.add(nodeMesh);

      // Node beacon ring
      const beaconGeo = new THREE.RingGeometry(0.25, 0.35, 16);
      const beaconMat = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7,
      });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.set(x * 1.02, y * 1.02, z * 1.02);
      beacon.lookAt(0, 0, 0);
      nodeGroup.add(beacon);
    });

    // 5. Floating Particle Cloud (Stars & Cyber Dust)
    const particleCount = 280;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const cCyan = new THREE.Color(0x22d3ee);
    const cBlue = new THREE.Color(0x3b82f6);
    const cPurple = new THREE.Color(0x8b5cf6);

    for (let i = 0; i < particleCount; i++) {
      const r = outerRadius + 1.5 + Math.random() * 5.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);

      const chosenColor = i % 3 === 0 ? cCyan : i % 3 === 1 ? cBlue : cPurple;
      particleColors[i * 3] = chosenColor.r;
      particleColors[i * 3 + 1] = chosenColor.g;
      particleColors[i * 3 + 2] = chosenColor.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    globeGroup.add(particles);

    // Mouse Tracking for Interactive Parallax
    let targetRotX = 0;
    let targetRotY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotY = x * 0.45;
      targetRotX = -y * 0.35;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Window Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 550;
      const h = container.clientHeight || 550;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation
      globeGroup.rotation.y += (targetRotY + elapsedTime * 0.12 - globeGroup.rotation.y) * 0.05;
      globeGroup.rotation.x += (targetRotX - globeGroup.rotation.x) * 0.05;

      // Inner spheres counter-rotation
      outerSphere.rotation.y = elapsedTime * 0.08;
      innerSphere.rotation.y = -elapsedTime * 0.14;
      innerSphere.rotation.z = Math.sin(elapsedTime * 0.5) * 0.15;

      // Nucleus pulse
      const pulse = 1 + Math.sin(elapsedTime * 2.5) * 0.08;
      nucleus.scale.set(pulse, pulse, pulse);

      // Rings rotation
      rings.forEach((ring) => {
        ring.rotation.z += ring.userData.speed;
      });

      // Particle cloud gentle rotation
      particles.rotation.y = -elapsedTime * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      outerGeo.dispose();
      innerGeo.dispose();
      nucleusGeo.dispose();
      particleGeo.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-[380px] sm:h-[480px] lg:h-[580px] flex items-center justify-center ${className}`}
    />
  );
}
