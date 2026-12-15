"use client";

import { useEffect, useRef } from "react";
// @ts-ignore: Three.js types
import * as THREE from "three";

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
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const getResponsiveFraming = (w: number, h: number) => {
      const mobile = w < 640;
      const tablet = w >= 640 && w < 1024;
      const aspect = w / Math.max(1, h);
      return {
        fov: mobile ? 52 : tablet ? 46 : 42,
        baseZ: mobile ? 14.5 : tablet ? 12.2 : 10.8,
        scale: mobile
          ? 0.66
          : tablet
            ? 0.84
            : Math.min(1.05, Math.max(0.88, aspect * 0.58)),
      };
    };

    let currentFraming = getResponsiveFraming(width, height);
    const camera = new THREE.PerspectiveCamera(
      currentFraming.fov,
      width / height,
      0.1,
      100
    );
    camera.position.set(0, 1.8, currentFraming.baseZ);

    // -------------------------------------------------------------------------
    // LIGHTING (Restrained AIDIS Purple & Lavender)
    // -------------------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight("#2B1040", 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight("#C9A7FF", 2.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#9B4DFF", 1.8);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight("#9B4DFF", 3.5, 18);
    accentPoint.position.set(0, 2.5, 3);
    scene.add(accentPoint);

    // -------------------------------------------------------------------------
    // UNIFIED 3D DATA LANDSCAPE GROUP
    // -------------------------------------------------------------------------
    const landscapeGroup = new THREE.Group();
    landscapeGroup.scale.setScalar(currentFraming.scale);
    scene.add(landscapeGroup);

    // 1. VERTICAL 3D BARS (Hundreds of purple columns)
    const cols = isMobile ? 12 : isTablet ? 18 : 24;
    const rows = isMobile ? 6 : isTablet ? 8 : 10;
    const barCount = cols * rows;

    const barGeometry = new THREE.BoxGeometry(0.24, 1, 0.24);
    // Shift pivot to bottom so bars grow upward cleanly
    barGeometry.translate(0, 0.5, 0);

    const barMaterial = new THREE.MeshStandardMaterial({
      color: "#440D5B",
      emissive: "#240638",
      emissiveIntensity: 0.6,
      roughness: 0.32,
      metalness: 0.55,
      transparent: true,
      opacity: 0.92,
    });

    const barsMesh = new THREE.InstancedMesh(barGeometry, barMaterial, barCount);
    landscapeGroup.add(barsMesh);

    interface BarMeta {
      col: number;
      row: number;
      x: number;
      z: number;
      baseHeight: number;
      phase: number;
    }

    const barMeta: BarMeta[] = [];
    const dummy = new THREE.Object3D();
    const barColor = new THREE.Color();

    const spacingX = isMobile ? 0.62 : 0.68;
    const spacingZ = 0.68;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const x = (c - (cols - 1) / 2) * spacingX;
        const z = (r - (rows - 1) / 2) * spacingZ;
        const wave =
          Math.sin(c * 0.48 + r * 0.65) * 0.75 +
          Math.cos(c * 0.25 - r * 0.4) * 0.45;
        const baseHeight = Math.max(0.55, 1.55 + wave);

        barMeta.push({
          col: c,
          row: r,
          x,
          z,
          baseHeight,
          phase: c * 0.35 + r * 0.5,
        });

        // Subtle color variation across the landscape
        const t = c / Math.max(1, cols - 1);
        barColor.set("#440D5B").lerp(new THREE.Color("#9B4DFF"), t * 0.55);
        barsMesh.setColorAt(idx, barColor);
      }
    }
    if (barsMesh.instanceColor) {
      barsMesh.instanceColor.needsUpdate = true;
    }

    // 2. 3D GRAPH LINE & CONNECTED DATA POINTS
    const graphPointCount = cols;
    const graphPoints: THREE.Vector3[] = [];
    for (let c = 0; c < graphPointCount; c++) {
      const x = (c - (cols - 1) / 2) * spacingX;
      const y =
        2.1 +
        Math.sin(c * 0.52) * 0.72 +
        Math.cos(c * 0.28) * 0.35;
      const z = Math.sin(c * 0.4) * 0.55;
      graphPoints.push(new THREE.Vector3(x, y, z));
    }

    const graphCurve = new THREE.CatmullRomCurve3(graphPoints);
    const graphTubeGeometry = new THREE.TubeGeometry(
      graphCurve,
      96,
      0.038,
      10,
      false
    );
    const graphMaterial = new THREE.MeshStandardMaterial({
      color: "#C9A7FF",
      emissive: "#9B4DFF",
      emissiveIntensity: 1.1,
      roughness: 0.2,
      metalness: 0.3,
    });
    const graphMesh = new THREE.Mesh(graphTubeGeometry, graphMaterial);
    landscapeGroup.add(graphMesh);

    // Connected data point spheres along the graph
    const nodeGeometry = new THREE.SphereGeometry(0.085, 16, 16);
    const nodeMaterial = new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      emissive: "#C9A7FF",
      emissiveIntensity: 1.25,
      roughness: 0.15,
      metalness: 0.2,
    });
    const nodesMesh = new THREE.InstancedMesh(
      nodeGeometry,
      nodeMaterial,
      graphPointCount
    );
    landscapeGroup.add(nodesMesh);

    for (let i = 0; i < graphPointCount; i++) {
      const p = graphPoints[i];
      dummy.position.copy(p);
      dummy.scale.setScalar(i % 5 === 0 ? 1.25 : 1.0);
      dummy.updateMatrix();
      nodesMesh.setMatrixAt(i, dummy.matrix);
    }
    nodesMesh.instanceMatrix.needsUpdate = true;

    // 3. CURVED 3D DATA RIBBONS FLOWING THROUGH THE LANDSCAPE
    const ribbonMeshes: THREE.Mesh[] = [];
    const ribbonGeometries: THREE.TubeGeometry[] = [];
    const ribbonMaterials: THREE.MeshStandardMaterial[] = [];

    const ribbonConfigs = [
      { yOffset: 1.15, zOffset: -0.95, amp: 0.55, color: "#9B4DFF", opacity: 0.42 },
      { yOffset: 1.65, zOffset: 0.85, amp: 0.65, color: "#C9A7FF", opacity: 0.32 },
      { yOffset: 0.85, zOffset: 0.15, amp: 0.45, color: "#36E6B0", opacity: 0.22 },
    ];

    const spanX = (cols - 1) * spacingX + 1.6;

    for (let rIdx = 0; rIdx < ribbonConfigs.length; rIdx++) {
      const cfg = ribbonConfigs[rIdx];
      const pts: THREE.Vector3[] = [];
      const segments = 24;
      for (let s = 0; s <= segments; s++) {
        const u = s / segments;
        const x = (u - 0.5) * spanX;
        const y =
          cfg.yOffset +
          Math.sin(u * Math.PI * 2.5 + rIdx * 1.4) * cfg.amp;
        const z =
          cfg.zOffset +
          Math.cos(u * Math.PI * 2 + rIdx * 1.1) * 0.75;
        pts.push(new THREE.Vector3(x, y, z));
      }

      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeo = new THREE.TubeGeometry(curve, 80, 0.065, 8, false);
      // Flatten tube into an elegant 3D ribbon
      tubeGeo.scale(1, 0.28, 1.4);

      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.65,
        roughness: 0.25,
        metalness: 0.4,
        transparent: true,
        opacity: cfg.opacity,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(tubeGeo, mat);
      landscapeGroup.add(mesh);
      ribbonMeshes.push(mesh);
      ribbonGeometries.push(tubeGeo);
      ribbonMaterials.push(mat);
    }

    // 4. SUBTLE ATMOSPHERIC PARTICLES
    const dustCount = isMobile ? 80 : 180;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * (spanX + 4);
      dustPositions[i * 3 + 1] = Math.random() * 4.5 - 0.5;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 7.0;
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(dustPositions, 3)
    );
    const dustMaterial = new THREE.PointsMaterial({
      color: "#C9A7FF",
      size: 0.045,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeometry, dustMaterial);
    landscapeGroup.add(dustPoints);

    // Center the landscape vertically
    landscapeGroup.position.y = 0;

    // Populate initial bar matrices so Box3 measures the complete landscape
    for (let i = 0; i < barCount; i++) {
      const b = barMeta[i];
      dummy.position.set(b.x, 0, b.z);
      dummy.scale.set(1, b.baseHeight, 1);
      dummy.updateMatrix();
      barsMesh.setMatrixAt(i, dummy.matrix);
    }
    barsMesh.instanceMatrix.needsUpdate = true;

    // Compute actual bounding box to frame the complete 3D object
    const boundingBox = new THREE.Box3().setFromObject(landscapeGroup);
    const boxSize = new THREE.Vector3();
    const boxCenter = new THREE.Vector3();
    boundingBox.getSize(boxSize);
    boundingBox.getCenter(boxCenter);

    const computeFitDistance = (w: number, h: number, fovDeg: number) => {
      const aspect = w / Math.max(1, h);
      const mobile = w < 640;
      const tablet = w >= 640 && w < 1024;
      const margin = mobile ? 1.28 : tablet ? 1.22 : 1.18;
      const vFov = THREE.MathUtils.degToRad(fovDeg);
      const distY = (boxSize.y * 0.5 * margin) / Math.tan(vFov * 0.5);
      const distX =
        (boxSize.x * 0.5 * margin) / (Math.tan(vFov * 0.5) * aspect);
      return Math.max(distY, distX) + boxSize.z * 0.5;
    };

    let fitDistance = computeFitDistance(width, height, currentFraming.fov);
    camera.position.set(boxCenter.x, boxCenter.y + 1.2, fitDistance);
    camera.lookAt(boxCenter);

    // -------------------------------------------------------------------------
    // SCROLL & POINTER STATE
    // -------------------------------------------------------------------------
    let targetScroll = 0;
    let smoothScroll = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    let sectionStops = [0, 0.25, 0.5, 0.75, 1];

    const measureSectionStops = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        sectionStops = [0, 0.25, 0.5, 0.75, 1];
        return;
      }
      const ids = ["home", "services", "portfolio", "about", "contact"];
      const measured = ids.map((id, idx) => {
        const el = document.getElementById(id);
        if (!el) return idx / (ids.length - 1);
        return Math.max(0, Math.min(1, el.offsetTop / maxScroll));
      });
      sectionStops = measured;
    };

    const updateScrollTarget = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      targetScroll =
        maxScroll > 0
          ? Math.max(0, Math.min(1, window.scrollY / maxScroll))
          : 0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    measureSectionStops();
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
      currentFraming = getResponsiveFraming(w, h);
      camera.fov = currentFraming.fov;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      fitDistance = computeFitDistance(w, h, currentFraming.fov);
      measureSectionStops();
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize);

    // -------------------------------------------------------------------------
    // CONTINUOUS CINEMATIC ANIMATION LOOP
    // -------------------------------------------------------------------------
    let animationId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    const targetCamPos = new THREE.Vector3(
      boxCenter.x,
      boxCenter.y + 1.2,
      fitDistance
    );
    const currentLookAt = boxCenter.clone();
    const targetLookAt = boxCenter.clone();

    const updateScene = (delta: number) => {
      elapsed += delta;

      const damp = Math.min(1, delta * 4.5);
      smoothScroll += (targetScroll - smoothScroll) * damp;
      smoothPointerX += (pointerX - smoothPointerX) * Math.min(1, delta * 3.0);
      smoothPointerY += (pointerY - smoothPointerY) * Math.min(1, delta * 3.0);

      // Animate bar heights gently
      for (let i = 0; i < barCount; i++) {
        const b = barMeta[i];
        const pulse = Math.sin(elapsed * 1.1 + b.phase) * 0.18;
        const h = Math.max(0.35, b.baseHeight + pulse);

        dummy.position.set(b.x, 0, b.z);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        barsMesh.setMatrixAt(i, dummy.matrix);
      }
      barsMesh.instanceMatrix.needsUpdate = true;

      // Subtle ribbon undulation
      for (let rIdx = 0; rIdx < ribbonMeshes.length; rIdx++) {
        ribbonMeshes[rIdx].position.y =
          Math.sin(elapsed * 0.6 + rIdx * 1.2) * 0.08;
      }

      // Section-aware continuous camera choreography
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

      // Section-mapped 5-keyframe camera choreography (Hero -> Services -> Portfolio -> About -> Contact)
      const keyframes = [
        { camX: 0, camY: 1.4, camZ: 0, lookX: 0, lookY: 0.1, scale: 1.0, rotY: 0, rotX: 0 },
        { camX: 1.65, camY: 2.1, camZ: 0.8, lookX: 0.45, lookY: 0.15, scale: 0.88, rotY: 0.16, rotX: 0.03 },
        { camX: -1.75, camY: 1.15, camZ: -1.35, lookX: -0.4, lookY: 0.25, scale: 1.06, rotY: -0.18, rotX: 0.07 },
        { camX: 0.75, camY: 2.0, camZ: 1.4, lookX: 0.2, lookY: 0.1, scale: 0.92, rotY: 0.1, rotX: 0.02 },
        { camX: 0, camY: 0.95, camZ: -0.55, lookX: 0, lookY: -0.05, scale: 0.95, rotY: 0, rotX: -0.03 },
      ];

      let segIdx = 0;
      for (let i = 0; i < sectionStops.length - 1; i++) {
        if (smoothScroll >= sectionStops[i]) {
          segIdx = i;
        }
      }
      const startStop = sectionStops[segIdx];
      const endStop = sectionStops[segIdx + 1] ?? 1;
      const rawT =
        endStop > startStop
          ? (smoothScroll - startStop) / (endStop - startStop)
          : 0;
      const t = smoothstep(0, 1, rawT);
      const k0 = keyframes[segIdx];
      const k1 = keyframes[Math.min(keyframes.length - 1, segIdx + 1)];

      const camX =
        boxCenter.x + THREE.MathUtils.lerp(k0.camX, k1.camX, t) + smoothPointerX * 0.35;
      const camY =
        boxCenter.y + THREE.MathUtils.lerp(k0.camY, k1.camY, t) - smoothPointerY * 0.22;
      const camZ =
        fitDistance + THREE.MathUtils.lerp(k0.camZ, k1.camZ, t);

      targetCamPos.set(camX, camY, camZ);
      camera.position.lerp(targetCamPos, damp);

      targetLookAt.set(
        boxCenter.x + THREE.MathUtils.lerp(k0.lookX, k1.lookX, t),
        boxCenter.y + THREE.MathUtils.lerp(k0.lookY, k1.lookY, t),
        boxCenter.z
      );
      currentLookAt.lerp(targetLookAt, damp);
      camera.lookAt(currentLookAt);

      const targetScale =
        currentFraming.scale * THREE.MathUtils.lerp(k0.scale, k1.scale, t);
      const nextScale = THREE.MathUtils.lerp(
        landscapeGroup.scale.x,
        targetScale,
        damp
      );
      landscapeGroup.scale.setScalar(nextScale);

      landscapeGroup.rotation.y =
        Math.sin(elapsed * 0.12) * 0.05 + THREE.MathUtils.lerp(k0.rotY, k1.rotY, t);
      landscapeGroup.rotation.x =
        Math.cos(elapsed * 0.1) * 0.025 + THREE.MathUtils.lerp(k0.rotX, k1.rotX, t);

      dustPoints.rotation.y = elapsed * 0.02;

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

      barGeometry.dispose();
      barMaterial.dispose();
      graphTubeGeometry.dispose();
      graphMaterial.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      ribbonGeometries.forEach((g) => g.dispose());
      ribbonMaterials.forEach((m) => m.dispose());
      dustGeometry.dispose();
      dustMaterial.dispose();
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
