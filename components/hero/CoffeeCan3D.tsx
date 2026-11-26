'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { CoffeeFlavor } from '@/lib/coffeeData';
import CanVisual from './CanVisual';

interface CoffeeCan3DProps {
  flavor: CoffeeFlavor;
}

function drawStarburstBadge(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  circleR: number,
  bgColor: string,
  starColor: string
) {
  ctx.save();
  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.arc(cx, cy, circleR, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = starColor;
  ctx.beginPath();
  const points = 12;
  const outerR = circleR * 0.84;
  const innerR = circleR * 0.34;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function buildCanTexture(flavor: CoffeeFlavor): THREE.CanvasTexture {
  // 2048x1024 matches cylinder circumference (2*pi*0.95 ≈ 5.97) to height (2.45) -> ~2.44:1
  // Using 2048x1024 with subtle 0.82 horizontal compensation keeps circles & serif typography true 1:1
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = flavor.canBodyHex;
    ctx.fillRect(0, 0, 2048, 1024);

    // Metallic cylinder sheen
    const grad = ctx.createLinearGradient(0, 0, 2048, 0);
    grad.addColorStop(0, 'rgba(0,0,0,0.20)');
    grad.addColorStop(0.24, 'rgba(255,255,255,0.22)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.03)');
    grad.addColorStop(0.7, 'rgba(0,0,0,0.16)');
    grad.addColorStop(0.88, 'rgba(255,255,255,0.12)');
    grad.addColorStop(1, 'rgba(0,0,0,0.20)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 2048, 1024);

    // Subtle fine condensation droplets
    for (let i = 0; i < 360; i++) {
      const dx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const dy = (Math.sin(i * 78.233) * 23421.631) % 1;
      const x = Math.abs(dx) * 2048;
      const y = Math.abs(dy) * 1024;
      const r = 1.0 + (i % 3) * 0.7;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.10)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Front (u=0.25 -> x=512) and back (u=0.75 -> x=1536) label panels
    [512, 1536].forEach((cx) => {
      ctx.save();
      ctx.translate(cx, 0);
      ctx.scale(0.82, 1);

      // Top small flavor name
      ctx.fillStyle = flavor.canTextHex;
      ctx.textAlign = 'left';
      ctx.font = '500 32px Georgia, serif';
      const words = flavor.name.split(' ');
      ctx.fillText(words[0] ?? flavor.name, -220, 185);
      if (words[1]) {
        ctx.fillText(words[1], -220, 222);
      }

      // Serif Brand Wordmark
      ctx.fillStyle = flavor.canTextHex;
      ctx.textAlign = 'center';
      ctx.font = '400 132px Georgia, serif';
      ctx.fillText('Steeped', 0, 385);

      // True circular starburst badge
      drawStarburstBadge(ctx, -110, 565, 96, flavor.canStarBg, flavor.canBodyHex);

      // Performance Cold Brew label
      ctx.fillStyle = flavor.canTextHex;
      ctx.textAlign = 'left';
      ctx.font = '500 28px sans-serif';
      ctx.fillText('PERFORMANCE', 18, 490);
      ctx.fillText('COLD BREW', 18, 524);

      ctx.globalAlpha = 0.86;
      ctx.font = '400 19px sans-serif';
      ctx.fillText('Fresh cold brew. Added', 18, 595);
      ctx.fillText('functional fuel for your', 18, 621);
      ctx.fillText('brain. Natural energy with', 18, 647);
      ctx.fillText('enhanced focus. Pure', 18, 673);
      ctx.fillText('craft, stay Steeped.', 18, 699);
      ctx.globalAlpha = 1;

      // Bottom line
      ctx.textAlign = 'center';
      ctx.font = '500 21px sans-serif';
      ctx.fillText('REAL COFFEE DRINK  •  12 FL OZ (355 ML)', 0, 825);

      ctx.restore();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

export default function CoffeeCan3D({ flavor }: CoffeeCan3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const labelMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const canGroupRef = useRef<THREE.Group | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, isDragging: false, dragVel: 0, lastX: 0 });

  useEffect(() => {
    if (labelMatRef.current) {
      const oldMap = labelMatRef.current.map;
      labelMatRef.current.map = buildCanTexture(flavor);
      labelMatRef.current.needsUpdate = true;
      oldMap?.dispose();
    }
    if (canGroupRef.current) {
      pointerRef.current.dragVel = 0.2;
    }
  }, [flavor]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      const raf = requestAnimationFrame(() => setWebglFailed(true));
      return () => cancelAnimationFrame(raf);
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(29, width / height, 0.1, 100);
    // Sweet-spot framing: commanding hero centerpiece without clipping cards or thumbnails
    camera.position.set(0, 0, 7.25);

    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(-4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xfff0e6, 1.5);
    rimLight.position.set(5, 3, 4);
    scene.add(rimLight);

    const topLight = new THREE.DirectionalLight(0xffffff, 1.4);
    topLight.position.set(0, 8, 2);
    scene.add(topLight);

    const canGroup = new THREE.Group();
    canGroup.scale.setScalar(1.0);
    canGroup.rotation.z = -0.15;
    canGroup.rotation.x = 0.08;
    // Rotate -PI/2 so u=0.25 (x=512) faces +Z camera with slight 3/4 depth
    const baseRotY = -Math.PI / 2 + 0.18;
    canGroup.rotation.y = baseRotY;
    scene.add(canGroup);
    canGroupRef.current = canGroup;

    const aluminumMat = new THREE.MeshStandardMaterial({
      color: '#f0f2f5',
      metalness: 0.86,
      roughness: 0.18,
    });

    const labelTex = buildCanTexture(flavor);
    const labelMat = new THREE.MeshStandardMaterial({
      map: labelTex,
      metalness: 0.25,
      roughness: 0.28,
    });
    labelMatRef.current = labelMat;

    const bodyGeo = new THREE.CylinderGeometry(0.95, 0.95, 2.45, 64, 1, true);
    canGroup.add(new THREE.Mesh(bodyGeo, labelMat));

    const topShoulderGeo = new THREE.CylinderGeometry(0.78, 0.95, 0.22, 64);
    const topShoulder = new THREE.Mesh(topShoulderGeo, aluminumMat);
    topShoulder.position.y = 1.335;
    canGroup.add(topShoulder);

    const topLipGeo = new THREE.TorusGeometry(0.78, 0.032, 16, 64);
    const topLip = new THREE.Mesh(topLipGeo, aluminumMat);
    topLip.rotation.x = Math.PI / 2;
    topLip.position.y = 1.445;
    canGroup.add(topLip);

    const topCapGeo = new THREE.CylinderGeometry(0.77, 0.77, 0.03, 48);
    const topCap = new THREE.Mesh(topCapGeo, aluminumMat);
    topCap.position.y = 1.43;
    canGroup.add(topCap);

    const bottomTaperGeo = new THREE.CylinderGeometry(0.95, 0.79, 0.16, 64);
    const bottomTaper = new THREE.Mesh(bottomTaperGeo, aluminumMat);
    bottomTaper.position.y = -1.305;
    canGroup.add(bottomTaper);

    // Compact floating roasted coffee beans around the can
    const beanGeo = new THREE.SphereGeometry(0.085, 16, 12);
    beanGeo.scale(1.38, 0.84, 0.72);
    const beanMat = new THREE.MeshStandardMaterial({
      color: '#3c2419',
      roughness: 0.38,
      metalness: 0.1,
    });

    const beanSeeds = [
      { x: -1.18, y: 1.35, z: 0.7, rx: 0.4, ry: 0.8, s: 1.05 },
      { x: -0.92, y: 0.78, z: 1.05, rx: 1.1, ry: 0.3, s: 1.15 },
      { x: -1.12, y: 0.15, z: 0.8, rx: 0.2, ry: 1.3, s: 0.8 },
      { x: -1.55, y: 0.95, z: 0.35, rx: 0.7, ry: 0.4, s: 0.9 },
      { x: -1.05, y: -0.45, z: 0.85, rx: 0.8, ry: 1.2, s: 0.72 },
      { x: 1.28, y: -1.05, z: 0.55, rx: 0.5, ry: 0.9, s: 0.95 },
      { x: 0.85, y: -1.38, z: 0.85, rx: 1.3, ry: 0.5, s: 0.9 },
      { x: 0.15, y: -1.52, z: 0.95, rx: 0.3, ry: 1.1, s: 0.8 },
      { x: 1.42, y: -1.58, z: 0.35, rx: 0.9, ry: 0.2, s: 1.0 },
    ];

    const beans = beanSeeds.map((seed, idx) => {
      const mesh = new THREE.Mesh(beanGeo, beanMat);
      mesh.position.set(seed.x, seed.y, seed.z);
      mesh.rotation.set(seed.rx, seed.ry, idx * 0.5);
      mesh.scale.setScalar(seed.s);
      scene.add(mesh);
      return { mesh, baseY: seed.y, baseX: seed.x, phase: idx * 0.85 };
    });

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;

      if (pointerRef.current.isDragging) {
        const dx = e.clientX - pointerRef.current.lastX;
        pointerRef.current.dragVel = dx * 0.012;
        pointerRef.current.lastX = e.clientX;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerRef.current.isDragging = true;
      pointerRef.current.lastX = e.clientX;
    };

    const onPointerUp = () => {
      pointerRef.current.isDragging = false;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    let userOffsetY = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle 3/4 presentation sway + full 360 drag momentum when user spins
      userOffsetY += pointerRef.current.dragVel;
      pointerRef.current.dragVel *= 0.92;
      const idleSway = Math.sin(t * 0.55) * 0.16;
      canGroup.rotation.y = baseRotY + idleSway + userOffsetY;

      const targetRotX = 0.08 + pointerRef.current.y * 0.1;
      const targetRotZ = -0.15 - pointerRef.current.x * 0.08;
      canGroup.rotation.x += (targetRotX - canGroup.rotation.x) * 0.06;
      canGroup.rotation.z += (targetRotZ - canGroup.rotation.z) * 0.06;
      canGroup.position.y = Math.sin(t * 1.2) * 0.06;

      beans.forEach((b, idx) => {
        b.mesh.position.y = b.baseY + Math.sin(t * 1.15 + b.phase) * 0.1;
        b.mesh.position.x = b.baseX + pointerRef.current.x * (0.06 + (idx % 3) * 0.02);
        b.mesh.rotation.x += 0.004;
        b.mesh.rotation.y += 0.006;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      bodyGeo.dispose();
      topShoulderGeo.dispose();
      topLipGeo.dispose();
      topCapGeo.dispose();
      bottomTaperGeo.dispose();
      beanGeo.dispose();
      aluminumMat.dispose();
      beanMat.dispose();
      labelMat.map?.dispose();
      labelMat.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (webglFailed) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <CanVisual flavor={flavor} className="w-44 h-64 -rotate-6" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none">
      <div ref={mountRef} className="relative w-full h-full min-h-[300px] sm:min-h-[420px]" />
    </div>
  );
}
