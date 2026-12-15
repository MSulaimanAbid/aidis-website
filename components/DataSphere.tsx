"use client";

import { useEffect, useRef } from "react";
// @ts-ignore: Three.js types
import * as THREE from "three";

const PALETTE = {
  deepViolet: new THREE.Color("#440D5B"),
  electricPurple: new THREE.Color("#9B4DFF"),
  softLavender: new THREE.Color("#C9A7FF"),
  mint: new THREE.Color("#36E6B0"),
};

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export default function DataSphere() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 640;
    const isTablet = width >= 640 && width < 1024;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch {
      // Graceful fallback if WebGL is unavailable
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    const streamGroup = new THREE.Group();
    scene.add(streamGroup);

    // Responsive particle & node counts
    const particleCount = isMobile ? 1100 : isTablet ? 2000 : 3200;
    const nodeCount = isMobile ? 30 : isTablet ? 48 : 72;

    // -------------------------------------------------------------------------
    // 1. LUMINOUS STREAM PARTICLES (Custom soft-glow ShaderMaterial)
    // -------------------------------------------------------------------------
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const alphas = new Float32Array(particleCount);

    interface ParticleMeta {
      t: number;
      strand: number;
      speed: number;
      radius: number;
      angle: number;
      zJitter: number;
      gridIndex: number;
    }

    const particleMeta: ParticleMeta[] = [];

    for (let i = 0; i < particleCount; i++) {
      const strand = i % 3;
      const isMint = i % 37 === 0; // ~2.7% mint accent, used very sparingly
      const isLavender = !isMint && i % 4 === 0;
      const baseColor = isMint
        ? PALETTE.mint
        : isLavender
          ? PALETTE.softLavender
          : PALETTE.electricPurple;

      colors[i * 3] = baseColor.r;
      colors[i * 3 + 1] = baseColor.g;
      colors[i * 3 + 2] = baseColor.b;

      sizes[i] = isMint ? 2.8 : 1.2 + Math.random() * 2.2;
      alphas[i] = isMint ? 0.85 : 0.35 + Math.random() * 0.55;

      particleMeta.push({
        t: Math.random(),
        strand,
        speed: 0.025 + Math.random() * 0.045,
        radius: 0.15 + Math.random() * 0.65,
        angle: Math.random() * Math.PI * 2,
        zJitter: (Math.random() - 0.5) * 1.6,
        gridIndex: i,
      });
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particleGeometry.setAttribute(
      "aColor",
      new THREE.BufferAttribute(colors, 3)
    );
    particleGeometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    particleGeometry.setAttribute(
      "aAlpha",
      new THREE.BufferAttribute(alphas, 1)
    );

    const particleMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uPixelRatio: {
          value: Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2),
        },
        uGlowBoost: { value: 1.0 },
      },
      vertexShader: `
        attribute float aSize;
        attribute vec3 aColor;
        attribute float aAlpha;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vColor = aColor;
          vAlpha = aAlpha;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (18.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uGlowBoost;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float glow = smoothstep(0.5, 0.0, dist);
          glow = pow(glow, 1.6);
          gl_FragColor = vec4(vColor * uGlowBoost, glow * vAlpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    streamGroup.add(particles);

    // -------------------------------------------------------------------------
    // 2. NEURAL NETWORK NODES & DYNAMIC CONNECTIONS
    // -------------------------------------------------------------------------
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeColors = new Float32Array(nodeCount * 3);
    const nodeSizes = new Float32Array(nodeCount);
    const nodeAlphas = new Float32Array(nodeCount);

    interface NodeMeta {
      t: number;
      strand: number;
      speed: number;
      offsetY: number;
      offsetZ: number;
    }

    const nodeMeta: NodeMeta[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const isMint = i % 15 === 0;
      const c = isMint ? PALETTE.mint : PALETTE.softLavender;
      nodeColors[i * 3] = c.r;
      nodeColors[i * 3 + 1] = c.g;
      nodeColors[i * 3 + 2] = c.b;
      nodeSizes[i] = isMint ? 4.8 : 3.6;
      nodeAlphas[i] = 0.75;

      nodeMeta.push({
        t: i / nodeCount,
        strand: i % 3,
        speed: 0.015 + (i % 5) * 0.004,
        offsetY: ((i % 7) - 3) * 0.18,
        offsetZ: ((i % 5) - 2) * 0.25,
      });
    }

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(nodePositions, 3)
    );
    nodeGeometry.setAttribute(
      "aColor",
      new THREE.BufferAttribute(nodeColors, 3)
    );
    nodeGeometry.setAttribute("aSize", new THREE.BufferAttribute(nodeSizes, 1));
    nodeGeometry.setAttribute(
      "aAlpha",
      new THREE.BufferAttribute(nodeAlphas, 1)
    );

    const nodes = new THREE.Points(nodeGeometry, particleMaterial);
    streamGroup.add(nodes);

    // Pre-allocated LineSegments for neural connections (no per-frame allocations)
    const maxConnections = nodeCount * 3;
    const linePositions = new Float32Array(maxConnections * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );
    lineGeometry.setDrawRange(0, 0);

    const lineMaterial = new THREE.LineBasicMaterial({
      color: "#9B4DFF",
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const connectionLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    streamGroup.add(connectionLines);

    // -------------------------------------------------------------------------
    // 3. SCROLL & POINTER STATE
    // -------------------------------------------------------------------------
    let targetScroll = 0;
    let smoothScroll = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const updateScrollTarget = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    if (!isMobile) {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio, w < 640 ? 1.5 : 2);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h);
      particleMaterial.uniforms.uPixelRatio.value = dpr;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize);

    // -------------------------------------------------------------------------
    // 4. CONTINUOUS 5-SCENE CHOREOGRAPHY
    // -------------------------------------------------------------------------
    let animationId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const updateScene = (delta: number) => {
      elapsed += delta;

      // Smooth scroll & pointer damping
      const damp = Math.min(1, delta * 5.5);
      smoothScroll += (targetScroll - smoothScroll) * damp;
      smoothPointerX += (pointerX - smoothPointerX) * Math.min(1, delta * 3.0);
      smoothPointerY += (pointerY - smoothPointerY) * Math.min(1, delta * 3.0);

      // Scene weights across scroll [0..1]
      // 01 Home: 0.00 - 0.22
      // 02 Services: 0.22 - 0.45 (3 separated strands)
      // 03 Portfolio: 0.45 - 0.68 (structured geometric lattice)
      // 04 About: 0.68 - 0.86 (unified interconnected torus-ribbon)
      // 05 Contact: 0.86 - 1.00 (converging focal point)
      const wServices =
        smoothstep(0.14, 0.28, smoothScroll) *
        (1 - smoothstep(0.4, 0.52, smoothScroll));
      const wPortfolio =
        smoothstep(0.4, 0.52, smoothScroll) *
        (1 - smoothstep(0.64, 0.74, smoothScroll));
      const wAbout =
        smoothstep(0.64, 0.74, smoothScroll) *
        (1 - smoothstep(0.84, 0.92, smoothScroll));
      const wContact = smoothstep(0.84, 0.98, smoothScroll);

      // Subtle camera & group parallax
      camera.position.x = smoothPointerX * 0.35;
      camera.position.y = -smoothPointerY * 0.25;
      camera.lookAt(0, 0, 0);

      streamGroup.rotation.y =
        Math.sin(elapsed * 0.15) * 0.08 + smoothScroll * 0.35;
      streamGroup.rotation.x = Math.cos(elapsed * 0.12) * 0.04;

      // Lighting intensity boost at Contact convergence
      particleMaterial.uniforms.uGlowBoost.value = 1.0 + wContact * 0.35;
      lineMaterial.opacity = 0.14 + wPortfolio * 0.18 + wAbout * 0.12 - wContact * 0.08;

      const posAttr = particleGeometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;

      const spreadX = isMobile ? 7.5 : 13.5;

      for (let i = 0; i < particleCount; i++) {
        const m = particleMeta[i];
        m.t = (m.t + m.speed * delta) % 1;

        const u = m.t; // [0..1] along stream
        const xBase = (u - 0.5) * spreadX;

        // Scene 01 (Home): Flowing 3D helical ribbon
        const homeAngle = u * Math.PI * 3.5 + elapsed * 0.45 + m.strand * 2.1;
        const homeX = xBase;
        const homeY =
          Math.sin(homeAngle) * 1.25 + Math.cos(m.angle) * m.radius * 0.65;
        const homeZ =
          Math.cos(homeAngle) * 1.4 + Math.sin(m.angle) * m.radius * 0.8 + m.zJitter;

        // Scene 02 (Services): 3 distinct separated strands
        const strandOffset = (m.strand - 1) * 1.65;
        const servX = xBase;
        const servY =
          strandOffset + Math.sin(u * Math.PI * 2.5 + elapsed * 0.5 + m.strand) * 0.38;
        const servZ = Math.cos(u * Math.PI * 2 + m.strand) * 0.7 + m.zJitter * 0.4;

        // Scene 03 (Portfolio): Structured geometric wave / lattice
        const cols = isMobile ? 22 : 40;
        const col = m.gridIndex % cols;
        const row = Math.floor(m.gridIndex / cols) % 12;
        const portX = ((col / cols) - 0.5) * (spreadX * 0.85);
        const portY = ((row / 12) - 0.5) * 4.2 + Math.sin(col * 0.35 + elapsed * 0.8) * 0.35;
        const portZ = Math.cos(col * 0.35 + row * 0.4 + elapsed * 0.6) * 0.9;

        // Scene 04 (About): Unified interconnected torus-ribbon
        const torusU = u * Math.PI * 2 + elapsed * 0.2;
        const torusV = m.angle + elapsed * 0.3;
        const R = isMobile ? 2.1 : 3.0;
        const r = 0.65;
        const aboutX = (R + r * Math.cos(torusV)) * Math.cos(torusU);
        const aboutY = (R + r * Math.cos(torusV)) * Math.sin(torusU) * 0.65;
        const aboutZ = r * Math.sin(torusV);

        // Scene 05 (Contact): Converging toward central focal point
        const convRadius = 0.35 + m.radius * 0.8;
        const convAngle = m.angle + elapsed * 0.7 + u * Math.PI * 2;
        const contactX = Math.cos(convAngle) * convRadius * 1.2;
        const contactY = Math.sin(convAngle) * convRadius * 0.8;
        const contactZ = Math.sin(u * Math.PI * 2 + elapsed) * 0.6;

        // Blend smoothly between scenes
        let x = homeX;
        let y = homeY;
        let z = homeZ;

        x = THREE.MathUtils.lerp(x, servX, wServices);
        y = THREE.MathUtils.lerp(y, servY, wServices);
        z = THREE.MathUtils.lerp(z, servZ, wServices);

        x = THREE.MathUtils.lerp(x, portX, wPortfolio);
        y = THREE.MathUtils.lerp(y, portY, wPortfolio);
        z = THREE.MathUtils.lerp(z, portZ, wPortfolio);

        x = THREE.MathUtils.lerp(x, aboutX, wAbout);
        y = THREE.MathUtils.lerp(y, aboutY, wAbout);
        z = THREE.MathUtils.lerp(z, aboutZ, wAbout);

        x = THREE.MathUtils.lerp(x, contactX, wContact);
        y = THREE.MathUtils.lerp(y, contactY, wContact);
        z = THREE.MathUtils.lerp(z, contactZ, wContact);

        posArr[i * 3] = x;
        posArr[i * 3 + 1] = y;
        posArr[i * 3 + 2] = z;
      }

      posAttr.needsUpdate = true;

      // Update neural nodes
      const nodeAttr = nodeGeometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const nodeArr = nodeAttr.array as Float32Array;

      for (let i = 0; i < nodeCount; i++) {
        const nm = nodeMeta[i];
        nm.t = (nm.t + nm.speed * delta) % 1;
        const u = nm.t;

        const homeX = (u - 0.5) * spreadX * 0.9;
        const homeY = Math.sin(u * Math.PI * 3 + elapsed * 0.4 + nm.strand) * 1.1 + nm.offsetY;
        const homeZ = Math.cos(u * Math.PI * 3 + nm.strand) * 1.1 + nm.offsetZ;

        const servY = (nm.strand - 1) * 1.65 + Math.sin(u * Math.PI * 2 + elapsed * 0.4) * 0.3;
        const aboutAngle = u * Math.PI * 2 + elapsed * 0.2;
        const aboutX = Math.cos(aboutAngle) * (isMobile ? 2.1 : 3.0);
        const aboutY = Math.sin(aboutAngle) * (isMobile ? 1.4 : 2.0);

        let nx = THREE.MathUtils.lerp(homeX, aboutX, wAbout);
        let ny = THREE.MathUtils.lerp(homeY, servY, wServices);
        ny = THREE.MathUtils.lerp(ny, aboutY, wAbout);
        let nz = THREE.MathUtils.lerp(homeZ, 0, wContact * 0.8);

        nx = THREE.MathUtils.lerp(nx, Math.cos(u * Math.PI * 2 + elapsed) * 0.6, wContact);
        ny = THREE.MathUtils.lerp(ny, Math.sin(u * Math.PI * 2 + elapsed) * 0.5, wContact);

        nodeArr[i * 3] = nx;
        nodeArr[i * 3 + 1] = ny;
        nodeArr[i * 3 + 2] = nz;
      }
      nodeAttr.needsUpdate = true;

      // Update dynamic neural connections
      let lineVertexIndex = 0;
      const maxDistSq = isMobile ? 3.2 : 4.0;

      for (let i = 0; i < nodeCount && lineVertexIndex < maxConnections * 2; i++) {
        const ax = nodeArr[i * 3];
        const ay = nodeArr[i * 3 + 1];
        const az = nodeArr[i * 3 + 2];

        for (let j = i + 1; j < nodeCount && lineVertexIndex < maxConnections * 2; j++) {
          const dx = ax - nodeArr[j * 3];
          const dy = ay - nodeArr[j * 3 + 1];
          const dz = az - nodeArr[j * 3 + 2];
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistSq) {
            linePositions[lineVertexIndex * 3] = ax;
            linePositions[lineVertexIndex * 3 + 1] = ay;
            linePositions[lineVertexIndex * 3 + 2] = az;
            lineVertexIndex++;

            linePositions[lineVertexIndex * 3] = nodeArr[j * 3];
            linePositions[lineVertexIndex * 3 + 1] = nodeArr[j * 3 + 1];
            linePositions[lineVertexIndex * 3 + 2] = nodeArr[j * 3 + 2];
            lineVertexIndex++;
          }
        }
      }

      const linePosAttr = lineGeometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      linePosAttr.needsUpdate = true;
      lineGeometry.setDrawRange(0, lineVertexIndex);

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      updateScene(0.016);
    } else {
      const animate = (now: number) => {
        const delta = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        updateScene(delta);
        animationId = requestAnimationFrame(animate);
      };
      animationId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      particleGeometry.dispose();
      particleMaterial.dispose();
      nodeGeometry.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
}
