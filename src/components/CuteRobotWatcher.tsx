"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function CuteRobotWatcher() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [reactionText, setReactionText] = useState<string | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const dragOffset = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const pointerStart = useRef<{ x: number; y: number; moved: boolean }>({
    x: 0,
    y: 0,
    moved: false,
  });
  const fallState = useRef<{ active: boolean; t: number }>({
    active: false,
    t: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = 124;
    const height = 132;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 5.2);

    // Studio Lighting for true 3D depth
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5eb, 2.2);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.1);
    rimLight.position.set(-4, 2, -2);
    scene.add(rimLight);

    const orangeBounce = new THREE.PointLight(0xf97316, 1.4, 8);
    orangeBounce.position.set(1.5, -1.5, 2.5);
    scene.add(orangeBounce);

    // Root floating group
    const robotRoot = new THREE.Group();
    scene.add(robotRoot);

    // Materials
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.18,
      metalness: 0.05,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });

    const accentOrangeMat = new THREE.MeshPhysicalMaterial({
      color: 0xf97316,
      roughness: 0.22,
      metalness: 0.15,
      clearcoat: 0.85,
    });

    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.35,
      metalness: 0.8,
    });

    const visorMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1120,
      roughness: 0.08,
      metalness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });

    const eyeGlowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.6,
      roughness: 0.1,
    });

    const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const cheekMat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.75,
    });

    // Stationary 3D Torso & Neck
    const torsoGeo = new RoundedBoxGeometry(0.92, 0.44, 0.72, 4, 0.18);
    const torso = new THREE.Mesh(torsoGeo, shellMat);
    torso.position.set(0, -0.82, 0);
    robotRoot.add(torso);

    const coreGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const core = new THREE.Mesh(coreGeo, accentOrangeMat);
    core.position.set(0, -0.8, 0.33);
    robotRoot.add(core);

    const neckGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.26, 20);
    const neck = new THREE.Mesh(neckGeo, metalMat);
    neck.position.set(0, -0.54, 0);
    robotRoot.add(neck);

    // 3D Rotating Head ("Mundi") pivoting on neck
    const headPivot = new THREE.Group();
    headPivot.position.set(0, -0.42, 0);
    robotRoot.add(headPivot);

    const headMeshGroup = new THREE.Group();
    headMeshGroup.position.set(0, 0.56, 0);
    headPivot.add(headMeshGroup);

    // Rounded 3D Head Shell
    const headGeo = new RoundedBoxGeometry(1.48, 1.14, 1.18, 6, 0.36);
    const headMesh = new THREE.Mesh(headGeo, shellMat);
    headMeshGroup.add(headMesh);

    // 3D Dark Glossy Visor
    const visorGeo = new RoundedBoxGeometry(1.16, 0.7, 0.22, 5, 0.16);
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 0.02, 0.52);
    headMeshGroup.add(visorMesh);

    // 3D Ear Pods (Left & Right)
    const earGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.16, 24);
    const leftEar = new THREE.Mesh(earGeo, accentOrangeMat);
    leftEar.rotation.z = Math.PI / 2;
    leftEar.position.set(-0.78, 0.02, 0);
    headMeshGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, accentOrangeMat);
    rightEar.rotation.z = Math.PI / 2;
    rightEar.position.set(0.78, 0.02, 0);
    headMeshGroup.add(rightEar);

    // 3D Antenna + Glowing Orb
    const stemGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.26, 14);
    const stem = new THREE.Mesh(stemGeo, metalMat);
    stem.position.set(0, 0.68, 0);
    headMeshGroup.add(stem);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xf97316,
      emissiveIntensity: 1.5,
      roughness: 0.15,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), bulbMat);
    bulb.position.set(0, 0.84, 0);
    headMeshGroup.add(bulb);

    // 3D Eyes inside Visor
    const eyesGroup = new THREE.Group();
    eyesGroup.position.set(0, 0.08, 0.62);
    headMeshGroup.add(eyesGroup);

    const makeEye = (x: number) => {
      const eyeHolder = new THREE.Group();
      eyeHolder.position.set(x, 0, 0);

      const eyeBall = new THREE.Mesh(
        new THREE.SphereGeometry(0.135, 24, 24),
        eyeGlowMat
      );
      eyeBall.scale.set(0.95, 1.1, 0.55);
      eyeHolder.add(eyeBall);

      const glint = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 12, 12),
        catchlightMat
      );
      glint.position.set(-0.04, 0.045, 0.06);
      eyeHolder.add(glint);

      return eyeHolder;
    };

    const leftEye = makeEye(-0.25);
    const rightEye = makeEye(0.25);
    eyesGroup.add(leftEye, rightEye);

    // Cute Smile & Blush Cheeks
    const smileGeo = new THREE.TorusGeometry(0.11, 0.022, 12, 24, Math.PI);
    const smile = new THREE.Mesh(smileGeo, eyeGlowMat);
    smile.rotation.z = Math.PI;
    smile.position.set(0, -0.1, 0.62);
    headMeshGroup.add(smile);

    const cheekGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const leftCheek = new THREE.Mesh(cheekGeo, cheekMat);
    leftCheek.scale.set(1.3, 0.7, 0.4);
    leftCheek.position.set(-0.37, -0.09, 0.61);
    headMeshGroup.add(leftCheek);

    const rightCheek = new THREE.Mesh(cheekGeo, cheekMat);
    rightCheek.scale.set(1.3, 0.7, 0.4);
    rightCheek.position.set(0.37, -0.09, 0.61);
    headMeshGroup.add(rightCheek);

    // Cursor tracking state
    let targetYaw = 0;
    let targetPitch = 0;
    let targetEyeX = 0;
    let targetEyeY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      const nx = Math.max(-1, Math.min(1, dx / 360));
      const ny = Math.max(-1, Math.min(1, dy / 360));

      targetYaw = nx * 0.68; // ~39 deg real 3D head turn
      targetPitch = ny * 0.42; // ~24 deg up/down tilt
      targetEyeX = nx * 0.055;
      targetEyeY = -ny * 0.04;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let blinkTimer = 0;
    let isBlinking = false;
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Gentle 3D floating bob or Cute Fall & Get-Up sequence
      if (fallState.current.active) {
        fallState.current.t += dt;
        const ft = fallState.current.t;

        if (ft < 0.45) {
          // Stage 1: Startled hop & fall backward (-X rotation)
          const p = ft / 0.45;
          const easeOut = 1 - Math.pow(1 - p, 3);
          robotRoot.position.y = Math.sin(p * Math.PI) * 0.2 - easeOut * 0.36;
          robotRoot.position.z = -easeOut * 0.25;
          robotRoot.rotation.x = -easeOut * 1.25;
          robotRoot.rotation.z = easeOut * 0.1;
          headPivot.rotation.x = -easeOut * 0.25;
          leftEye.scale.y = 0.25;
          rightEye.scale.y = 0.25;
          cheekMat.opacity = 1;
        } else if (ft < 1.25) {
          // Stage 2: Cute wiggle while lying on its back
          const wt = ft - 0.45;
          robotRoot.position.y = -0.36 + Math.abs(Math.sin(wt * 12)) * 0.04;
          robotRoot.position.z = -0.25;
          robotRoot.rotation.x = -1.25 + Math.sin(wt * 14) * 0.1;
          robotRoot.rotation.z = Math.sin(wt * 10) * 0.12;
          headPivot.rotation.y = Math.sin(wt * 10) * 0.22;
          leftEye.scale.y = 0.22;
          rightEye.scale.y = 0.22;
          cheekMat.opacity = 1;
        } else if (ft < 2.15) {
          // Stage 3: Cute push-up from back & puppy head-shake
          const up = (ft - 1.25) / 0.9;
          const easeBack = 1 - Math.pow(1 - up, 3);
          robotRoot.position.y = -0.36 * (1 - easeBack);
          robotRoot.position.z = -0.25 * (1 - easeBack);
          robotRoot.rotation.x = -1.25 * (1 - easeBack);
          robotRoot.rotation.z = 0;
          headPivot.rotation.y =
            up > 0.4 ? Math.sin((up - 0.4) * 28) * 0.32 * (1 - up) : 0;
          headPivot.rotation.x = -0.25 * (1 - easeBack);
          leftEye.scale.y = 0.4 + easeBack * 0.6;
          rightEye.scale.y = 0.4 + easeBack * 0.6;
          cheekMat.opacity = 0.75;
        } else {
          // Stage 4: Back to normal!
          fallState.current.active = false;
          fallState.current.t = 0;
          robotRoot.position.z = 0;
          robotRoot.rotation.set(0, 0, 0);
          leftEye.scale.y = 1;
          rightEye.scale.y = 1;
          setReactionText(null);
        }
      } else {
        robotRoot.position.y = Math.sin(elapsed * 2.2) * 0.06;
        robotRoot.rotation.z += (0 - robotRoot.rotation.z) * 0.15;
        robotRoot.rotation.x += (0 - robotRoot.rotation.x) * 0.15;

        // Smoothly rotate 3D head ("mundi") toward cursor
        headPivot.rotation.y += (targetYaw - headPivot.rotation.y) * 0.14;
        headPivot.rotation.x += (targetPitch - headPivot.rotation.x) * 0.14;
        headPivot.rotation.z += (targetYaw * 0.15 - headPivot.rotation.z) * 0.1;

        // Subtle eye shift inside visor
        eyesGroup.position.x += (targetEyeX - eyesGroup.position.x) * 0.2;
        eyesGroup.position.y += (0.08 + targetEyeY - eyesGroup.position.y) * 0.2;

        // Periodic blink
        blinkTimer += dt;
        if (blinkTimer > 3.6 && !isBlinking) {
          isBlinking = true;
          blinkTimer = 0;
        }
        if (isBlinking) {
          const b = Math.sin((blinkTimer / 0.16) * Math.PI);
          const sy = Math.max(0.1, 1 - b);
          leftEye.scale.y = sy;
          rightEye.scale.y = sy;
          if (blinkTimer >= 0.16) {
            isBlinking = false;
            leftEye.scale.y = 1;
            rightEye.scale.y = 1;
          }
        }
      }

      // Soft antenna pulse
      bulbMat.emissiveIntensity = 1.2 + Math.sin(elapsed * 3.5) * 0.45;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const triggerCuteFall = () => {
    if (fallState.current.active) return;
    fallState.current = { active: true, t: 0 };
    setReactionText("Whoa! Oops! 😵");
    setTimeout(() => {
      if (fallState.current.active) setReactionText("Ow... wait! 🥺");
    }, 450);
    setTimeout(() => {
      if (fallState.current.active) setReactionText("I'm okay! Hehe ✨");
    }, 1250);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    dragOffset.current = {
      dx: e.clientX - rect.left,
      dy: e.clientY - rect.top,
    };
    pointerStart.current = { x: e.clientX, y: e.clientY, moved: false };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const movedDist = Math.hypot(
      e.clientX - pointerStart.current.x,
      e.clientY - pointerStart.current.y
    );
    if (movedDist > 6) {
      pointerStart.current.moved = true;
      const maxX = Math.max(0, window.innerWidth - 124);
      const maxY = Math.max(0, window.innerHeight - 132);
      const nextX = Math.max(
        0,
        Math.min(maxX, e.clientX - dragOffset.current.dx)
      );
      const nextY = Math.max(
        0,
        Math.min(maxY, e.clientY - dragOffset.current.dy)
      );
      setPos({ x: nextX, y: nextY });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!pointerStart.current.moved) {
      triggerCuteFall();
    }
  };

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label="Cute 3D AI Robot Assistant"
      style={
        pos
          ? { left: `${pos.x}px`, top: `${pos.y}px` }
          : { top: "80px", right: "20px" }
      }
      className={`hidden md:flex fixed z-30 select-none flex-col items-end touch-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Cute Speech Bubble on Hover or Click Reaction */}
      <div
        className={`mb-0.5 px-3 py-1 rounded-full bg-[#0F172A] text-white text-[11px] font-semibold shadow-lg border border-orange-400/40 transition-all duration-200 pointer-events-none ${
          reactionText || (hovered && !dragging)
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-1"
        }`}
      >
        {reactionText ?? "Click or drag me! 🤖"}
      </div>

      {/* Real 3D WebGL Canvas Container */}
      <div
        ref={containerRef}
        className="w-[124px] h-[132px] drop-shadow-[0_10px_14px_rgba(15,23,42,0.18)]"
      />
    </div>
  );
}
