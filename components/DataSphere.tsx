
"use client";

import { useEffect, useRef } from "react";
// @ts-ignore: Add @types/three to the project to enable strict type checking.
import * as THREE from "three";

export default function DataSphere() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      50,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.z = 9;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const streamGroup = new THREE.Group();
    scene.add(streamGroup);

    // Create thousands of flowing data particles
    const particleCount = 3000;
    const positions = new Float32Array(particleCount * 3);
    const particleData: {
      t: number;
      angle: number;
      strand: number;
      speed: number;
    }[] = [];

    for (let i = 0; i < particleCount; i++) {
      particleData.push({
        t: Math.random(),
        angle: Math.random() * Math.PI * 2,
        strand: Math.floor(Math.random() * 3),
        speed: 0.04 + Math.random() * 0.08,
      });
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
      color: "#B879FF",
      size: 0.025,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    streamGroup.add(particles);

    // Glowing connecting paths
    const paths: THREE.Line[] = [];

    for (let strand = 0; strand < 3; strand++) {
      const points: THREE.Vector3[] = [];

      for (let i = 0; i <= 150; i++) {
        const t = i / 150;

        points.push(
          new THREE.Vector3(
            (t - 0.5) * 10,
            Math.sin(t * Math.PI * 3 + strand) * 0.8,
            strand * 0.25 - 0.25
          )
        );
      }

      const pathGeometry =
        new THREE.BufferGeometry().setFromPoints(points);

      const pathMaterial = new THREE.LineBasicMaterial({
        color: strand === 1 ? "#9B4DFF" : "#6730A8",
        transparent: true,
        opacity: 0.35,
      });

      const path = new THREE.Line(pathGeometry, pathMaterial);
      streamGroup.add(path);
      paths.push(path);
    }

    let animationId = 0;
    let scrollProgress = 0;
    let time = 0;

    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      scrollProgress =
        maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleResize);
    handleScroll();

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      time += 0.008;

      const progress = scrollProgress;
      const positionAttribute =
        geometry.attributes.position as THREE.BufferAttribute;

      const viewHeight =
        2 * camera.position.z *
        Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));

      const viewWidth = viewHeight * camera.aspect;

      for (let i = 0; i < particleCount; i++) {
        const particle = particleData[i];

        let t = (particle.t + time * particle.speed) % 1;

        const phase = progress * Math.PI * 4;

        const wave =
          Math.sin(t * Math.PI * 3 + phase) * 0.9 +
          Math.cos(t * Math.PI * 2 - phase) * 0.35;

        const strandOffset = (particle.strand - 1) * 0.55;

        const radius = 0.15 + particle.angle * 0.025;

        const x = (t - 0.5) * viewWidth * 0.85;

        const y =
          wave +
          strandOffset +
          Math.cos(particle.angle + time) * radius;

        const z =
          Math.sin(particle.angle + time) * radius +
          Math.cos(t * Math.PI * 4 + phase) * 0.35;

        positionAttribute.setXYZ(i, x, y, z);
      }

      positionAttribute.needsUpdate = true;

      // The stream changes direction as visitors scroll
      streamGroup.rotation.y =
        Math.sin(progress * Math.PI * 2) * 0.25;

      streamGroup.rotation.z =
        Math.sin(progress * Math.PI * 2) * 0.12;

      streamGroup.position.y =
        Math.sin(progress * Math.PI * 2) * 0.5;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      geometry.dispose();
      material.dispose();

      paths.forEach((path) => {
        path.geometry.dispose();
        (path.material as THREE.Material).dispose();
      });

      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="h-full w-full"
      aria-hidden="true"
    />
  );
}
