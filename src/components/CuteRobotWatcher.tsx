"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type RobotMood = "idle" | "read" | "think" | "wave" | "sleep" | "wow" | "yay";

export function CuteRobotWatcher() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [bubbleText, setBubbleText] = useState<string | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const dragOffset = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const pointerStart = useRef<{ x: number; y: number; moved: boolean }>({
    x: 0,
    y: 0,
    moved: false,
  });
  const pushState = useRef<{ active: boolean; t: number }>({
    active: false,
    t: 0,
  });
  const hoveredRef = useRef(false);
  const moodRef = useRef<RobotMood>("idle");
  const lastMouseTime = useRef<number>(0);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    lastMouseTime.current = Date.now();
    const container = containerRef.current;
    if (!container) return;

    const width = 110;
    const height = 120;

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
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0.12, 6.35);

    // Studio lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.45));
    const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.2);
    keyLight.position.set(3.5, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.15);
    rimLight.position.set(-4, 2, -2);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x38bdf8, 0.9, 10);
    fillLight.position.set(0, -1, 3);
    scene.add(fillLight);

    const robotRoot = new THREE.Group();
    scene.add(robotRoot);

    // Materials
    const whiteShellMat = new THREE.MeshPhysicalMaterial({
      color: 0xf7f6f2,
      roughness: 0.22,
      metalness: 0.04,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
    });
    const darkJointMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.45,
      metalness: 0.55,
    });
    const wheelMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.5,
      metalness: 0.35,
    });
    const scarfMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      roughness: 0.72,
    });
    const scarfDarkMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      roughness: 0.75,
    });
    const visorMat = new THREE.MeshPhysicalMaterial({
      color: 0x090d16,
      roughness: 0.06,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.85,
      roughness: 0.1,
    });
    const blueOrbMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x2563eb,
      emissiveIntensity: 1.3,
      roughness: 0.15,
    });
    const backpackMat = new THREE.MeshStandardMaterial({
      color: 0xc29b6f,
      roughness: 0.78,
    });
    const bookCoverMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      roughness: 0.45,
    });
    const bookPagesMat = new THREE.MeshStandardMaterial({
      color: 0xfefce8,
      roughness: 0.8,
    });

    // === BODY ===
    const bodyGroup = new THREE.Group();
    bodyGroup.position.set(0, -0.78, 0);
    robotRoot.add(bodyGroup);

    const torsoGeo = new THREE.SphereGeometry(0.62, 28, 28);
    torsoGeo.scale(1.0, 0.92, 0.9);
    bodyGroup.add(new THREE.Mesh(torsoGeo, whiteShellMat));

    // Kraft Backpack
    const pack = new THREE.Mesh(
      new RoundedBoxGeometry(0.64, 0.56, 0.3, 4, 0.08),
      backpackMat
    );
    pack.position.set(0, 0.06, -0.52);
    bodyGroup.add(pack);

    // Blue Scarf + Tails
    const scarfRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.49, 0.14, 18, 36),
      scarfMat
    );
    scarfRing.rotation.x = Math.PI / 2;
    scarfRing.position.set(0, 0.44, 0.02);
    bodyGroup.add(scarfRing);

    const tail1 = new THREE.Mesh(
      new RoundedBoxGeometry(0.2, 0.42, 0.1, 4, 0.05),
      scarfMat
    );
    tail1.position.set(0.16, 0.24, 0.54);
    tail1.rotation.set(-0.12, 0, -0.18);
    bodyGroup.add(tail1);

    const tail2 = new THREE.Mesh(
      new RoundedBoxGeometry(0.16, 0.34, 0.09, 4, 0.04),
      scarfDarkMat
    );
    tail2.position.set(0.02, 0.25, 0.52);
    tail2.rotation.set(-0.12, 0, 0.14);
    bodyGroup.add(tail2);

    // Wheels
    const makeWheel = (x: number) => {
      const wGroup = new THREE.Group();
      wGroup.position.set(x, -0.48, 0.04);
      const tire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.18, 24),
        wheelMat
      );
      tire.rotation.z = Math.PI / 2;
      wGroup.add(tire);
      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 0.19, 16),
        darkJointMat
      );
      hub.rotation.z = Math.PI / 2;
      wGroup.add(hub);
      return wGroup;
    };
    const leftWheel = makeWheel(-0.48);
    const rightWheel = makeWheel(0.48);
    bodyGroup.add(leftWheel, rightWheel);

    // Arms
    const makeArm = (side: -1 | 1) => {
      const armPivot = new THREE.Group();
      armPivot.position.set(side * 0.58, 0.22, 0.06);
      const upper = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.11, 0.26, 8, 16),
        whiteShellMat
      );
      upper.position.set(side * 0.08, -0.16, 0);
      upper.rotation.z = side * 0.28;
      armPivot.add(upper);
      const hand = new THREE.Mesh(
        new THREE.SphereGeometry(0.115, 16, 16),
        darkJointMat
      );
      hand.position.set(side * 0.16, -0.34, 0.04);
      armPivot.add(hand);
      return armPivot;
    };
    const leftArm = makeArm(-1);
    const rightArm = makeArm(1);
    bodyGroup.add(leftArm, rightArm);

    // === 3D BLUE BOOK (for "read" mood) ===
    const bookGroup = new THREE.Group();
    bookGroup.position.set(0, -0.02, 0.78);
    bookGroup.rotation.x = -0.55;
    bookGroup.scale.set(0, 0, 0);
    const bookCover = new THREE.Mesh(
      new RoundedBoxGeometry(0.68, 0.52, 0.12, 3, 0.03),
      bookCoverMat
    );
    const bookPages = new THREE.Mesh(
      new RoundedBoxGeometry(0.62, 0.46, 0.14, 2, 0.02),
      bookPagesMat
    );
    bookPages.position.z = 0.01;
    const bookMark = new THREE.Mesh(
      new RoundedBoxGeometry(0.08, 0.18, 0.04, 2, 0.01),
      new THREE.MeshStandardMaterial({ color: 0xf97316 })
    );
    bookMark.position.set(0.18, 0.22, 0.07);
    bookGroup.add(bookCover, bookPages, bookMark);
    bodyGroup.add(bookGroup);

    // === BIG ROUND 3D HEAD ("Mundi") ===
    const headPivot = new THREE.Group();
    headPivot.position.set(0, -0.26, 0);
    robotRoot.add(headPivot);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.62, 0);
    headPivot.add(headGroup);

    const headMesh = new THREE.Mesh(
      new RoundedBoxGeometry(1.56, 1.28, 1.32, 8, 0.52),
      whiteShellMat
    );
    headGroup.add(headMesh);

    const visorMesh = new THREE.Mesh(
      new RoundedBoxGeometry(1.16, 0.84, 0.24, 6, 0.28),
      visorMat
    );
    visorMesh.position.set(0, -0.02, 0.58);
    headGroup.add(visorMesh);

    // Ears
    const makeEar = (side: -1 | 1) => {
      const earGroup = new THREE.Group();
      earGroup.position.set(side * 0.78, 0, 0);
      const cup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.14, 24),
        whiteShellMat
      );
      cup.rotation.z = Math.PI / 2;
      earGroup.add(cup);
      const inner = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.15, 0.15, 20),
        darkJointMat
      );
      inner.rotation.z = Math.PI / 2;
      earGroup.add(inner);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.15, 0.025, 10, 24),
        cyanGlowMat
      );
      ring.rotation.y = Math.PI / 2;
      ring.position.set(side * 0.075, 0, 0);
      earGroup.add(ring);
      return earGroup;
    };
    headGroup.add(makeEar(-1), makeEar(1));

    // Antenna
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.04, 0.34, 14),
      darkJointMat
    );
    stem.position.set(0, 0.74, 0);
    headGroup.add(stem);

    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.115, 20, 20),
      blueOrbMat
    );
    bulb.position.set(0, 0.94, 0);
    headGroup.add(bulb);

    // Eyes & Smile
    const eyesGroup = new THREE.Group();
    eyesGroup.position.set(0, 0.04, 0.71);
    headGroup.add(eyesGroup);

    const makeEye = (x: number) => {
      const eyeHolder = new THREE.Group();
      eyeHolder.position.set(x, 0, 0);
      const eyeMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 24, 24),
        cyanGlowMat
      );
      eyeMesh.scale.set(1.05, 1.15, 0.45);
      eyeHolder.add(eyeMesh);
      return eyeHolder;
    };
    const leftEye = makeEye(-0.24);
    const rightEye = makeEye(0.24);
    eyesGroup.add(leftEye, rightEye);

    const smile = new THREE.Mesh(
      new THREE.TorusGeometry(0.1, 0.022, 12, 24, Math.PI),
      cyanGlowMat
    );
    smile.rotation.z = Math.PI;
    smile.position.set(0, -0.14, 0.71);
    headGroup.add(smile);

    // Mouse tracking
    let targetYaw = 0;
    let targetPitch = 0;
    let targetEyeX = 0;
    let targetEyeY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      lastMouseTime.current = Date.now();
      if (moodRef.current === "sleep" && !pushState.current.active) {
        moodRef.current = "idle";
        setBubbleText(null);
      }

      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      const nx = Math.max(-1, Math.min(1, dx / 360));
      const ny = Math.max(-1, Math.min(1, dy / 360));

      targetYaw = nx * 0.65;
      targetPitch = ny * 0.38;
      targetEyeX = nx * 0.055;
      targetEyeY = -ny * 0.04;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Autonomous cute mood cycle ("read", "think", "yay", "sleep", "idle")
    const moodOrder: RobotMood[] = ["idle", "read", "think", "yay", "sleep"];
    let moodIdx = 0;
    const moodInterval = setInterval(() => {
      if (pushState.current.active || hoveredRef.current) return;
      const idleFor = Date.now() - lastMouseTime.current;
      if (idleFor > 9000) {
        moodRef.current = "sleep";
        setBubbleText("Zzz... 💤");
        return;
      }
      moodIdx = (moodIdx + 1) % moodOrder.length;
      const next = moodOrder[moodIdx];
      moodRef.current = next;
      if (next === "read") setBubbleText("Reading AI guides! 📖");
      else if (next === "think") setBubbleText("Hmm... thinking 🤔");
      else if (next === "yay") setBubbleText("Yay! AI is fun! ✨");
      else if (next === "sleep") setBubbleText("Zzz... 💤");
      else setBubbleText(null);
    }, 5200);

    let blinkTimer = 0;
    let isBlinking = false;
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      if (pushState.current.active) {
        // UNIQUE "PUSHED BACKWARD" FALL & CUTE GET-UP
        pushState.current.t += dt;
        const ft = pushState.current.t;

        if (ft < 0.38) {
          // Sudden push knockback!
          const p = ft / 0.38;
          const easeOut = 1 - Math.pow(1 - p, 3);
          robotRoot.position.y = Math.sin(p * Math.PI) * 0.28 - easeOut * 0.45;
          robotRoot.position.z = -easeOut * 0.65;
          robotRoot.rotation.x = -easeOut * 1.38; // Knocked backward onto its back!
          robotRoot.rotation.z = Math.sin(p * Math.PI) * 0.16;
          headPivot.rotation.x = -easeOut * 0.32;
          leftArm.rotation.z = -easeOut * 1.6;
          rightArm.rotation.z = easeOut * 1.6;
          leftWheel.rotation.x = -p * 4;
          rightWheel.rotation.x = -p * 4;
          leftEye.scale.set(1.2, 1.2, 1); // Wide surprised eyes
          rightEye.scale.set(1.2, 1.2, 1);
          bookGroup.scale.set(0, 0, 0);
        } else if (ft < 1.35) {
          // Sitting/lying dazed on its back & wiggling wheels
          const wt = ft - 0.38;
          robotRoot.position.y = -0.45 + Math.abs(Math.sin(wt * 12)) * 0.04;
          robotRoot.position.z = -0.65;
          robotRoot.rotation.x = -1.38 + Math.sin(wt * 13) * 0.12;
          robotRoot.rotation.z = Math.sin(wt * 9) * 0.14;
          headPivot.rotation.y = Math.sin(wt * 11) * 0.3;
          leftArm.rotation.z = -1.2 + Math.sin(wt * 18) * 0.35;
          rightArm.rotation.z = 1.2 - Math.sin(wt * 18) * 0.35;
          leftEye.scale.set(1.05, 0.22, 1);
          rightEye.scale.set(1.05, 0.22, 1);
        } else if (ft < 2.3) {
          // Cute push-up & celebratory bounce
          const up = (ft - 1.35) / 0.95;
          const easeBack = 1 - Math.pow(1 - up, 3);
          robotRoot.position.y = -0.45 * (1 - easeBack);
          robotRoot.position.z = -0.65 * (1 - easeBack);
          robotRoot.rotation.x = -1.38 * (1 - easeBack);
          robotRoot.rotation.z = 0;
          headPivot.rotation.y =
            up > 0.35 ? Math.sin((up - 0.35) * 26) * 0.28 * (1 - up) : 0;
          headPivot.rotation.x = -0.32 * (1 - easeBack);
          const cheer = Math.sin(up * Math.PI);
          leftArm.rotation.z = -cheer * 2.1;
          rightArm.rotation.z = cheer * 2.1;
          leftEye.scale.set(1, 0.4 + easeBack * 0.6, 1);
          rightEye.scale.set(1, 0.4 + easeBack * 0.6, 1);
        } else {
          pushState.current.active = false;
          pushState.current.t = 0;
          robotRoot.position.set(0, 0, 0);
          robotRoot.rotation.set(0, 0, 0);
          leftArm.rotation.z = 0;
          rightArm.rotation.z = 0;
          leftEye.scale.set(1, 1, 1);
          rightEye.scale.set(1, 1, 1);
          setBubbleText(null);
        }
      } else {
        const mood = hoveredRef.current ? "wave" : moodRef.current;

        if (mood === "sleep") {
          // Sit down & snooze pose like reference "sleep"
          robotRoot.position.y += (-0.32 + Math.sin(elapsed * 1.6) * 0.025 - robotRoot.position.y) * 0.08;
          robotRoot.rotation.x += (0.14 - robotRoot.rotation.x) * 0.08;
          robotRoot.rotation.z += (0 - robotRoot.rotation.z) * 0.08;
          headPivot.rotation.x += (0.28 - headPivot.rotation.x) * 0.08;
          headPivot.rotation.y += (0 - headPivot.rotation.y) * 0.08;
          headPivot.rotation.z += (0.08 - headPivot.rotation.z) * 0.08;
          leftEye.scale.y += (0.16 - leftEye.scale.y) * 0.2;
          rightEye.scale.y += (0.16 - rightEye.scale.y) * 0.2;
          leftArm.rotation.z += (0.18 - leftArm.rotation.z) * 0.1;
          rightArm.rotation.z += (-0.18 - rightArm.rotation.z) * 0.1;
          bookGroup.scale.lerp(new THREE.Vector3(0, 0, 0), 0.15);
        } else {
          // Awake hover bob
          robotRoot.position.y += (Math.sin(elapsed * 2.2) * 0.06 - robotRoot.position.y) * 0.12;
          robotRoot.rotation.z += (0 - robotRoot.rotation.z) * 0.15;
          robotRoot.rotation.x += (0 - robotRoot.rotation.x) * 0.15;

          if (mood === "read") {
            // Holding & reading the 3D blue book!
            headPivot.rotation.x += (0.26 - headPivot.rotation.x) * 0.12;
            headPivot.rotation.y += (Math.sin(elapsed * 1.8) * 0.16 - headPivot.rotation.y) * 0.1;
            headPivot.rotation.z += (0 - headPivot.rotation.z) * 0.1;
            leftArm.rotation.z += (-0.75 - leftArm.rotation.z) * 0.15;
            rightArm.rotation.z += (0.75 - rightArm.rotation.z) * 0.15;
            bookGroup.scale.lerp(new THREE.Vector3(1, 1, 1), 0.15);
          } else if (mood === "think") {
            headPivot.rotation.y += (-0.25 - headPivot.rotation.y) * 0.1;
            headPivot.rotation.x += (-0.12 - headPivot.rotation.x) * 0.1;
            headPivot.rotation.z += (0.14 - headPivot.rotation.z) * 0.1;
            rightArm.rotation.z += (1.35 - rightArm.rotation.z) * 0.15;
            leftArm.rotation.z += (0 - leftArm.rotation.z) * 0.15;
            leftEye.scale.y += (0.65 - leftEye.scale.y) * 0.2;
            rightEye.scale.y += (1 - rightEye.scale.y) * 0.2;
            bookGroup.scale.lerp(new THREE.Vector3(0, 0, 0), 0.15);
          } else if (mood === "yay") {
            robotRoot.position.y = Math.abs(Math.sin(elapsed * 6)) * 0.14;
            headPivot.rotation.y += (0 - headPivot.rotation.y) * 0.15;
            headPivot.rotation.x += (-0.1 - headPivot.rotation.x) * 0.15;
            leftArm.rotation.z += (-2.1 - leftArm.rotation.z) * 0.2;
            rightArm.rotation.z += (2.1 - rightArm.rotation.z) * 0.2;
            bookGroup.scale.lerp(new THREE.Vector3(0, 0, 0), 0.15);
          } else {
            // Normal cursor-tracking + wave on hover
            headPivot.rotation.y += (targetYaw - headPivot.rotation.y) * 0.14;
            headPivot.rotation.x += (targetPitch - headPivot.rotation.x) * 0.14;
            headPivot.rotation.z += (targetYaw * 0.14 - headPivot.rotation.z) * 0.1;

            if (mood === "wave") {
              rightArm.rotation.z +=
                (2.2 + Math.sin(elapsed * 10) * 0.35 - rightArm.rotation.z) * 0.2;
            } else {
              rightArm.rotation.z += (0 - rightArm.rotation.z) * 0.15;
            }
            leftArm.rotation.z += (0 - leftArm.rotation.z) * 0.15;
            bookGroup.scale.lerp(new THREE.Vector3(0, 0, 0), 0.15);
          }

          // Eye tracking & blinking
          eyesGroup.position.x += (targetEyeX - eyesGroup.position.x) * 0.2;
          eyesGroup.position.y += (0.04 + targetEyeY - eyesGroup.position.y) * 0.2;

          if (mood !== "think") {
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
            } else {
              leftEye.scale.y += (1 - leftEye.scale.y) * 0.2;
              rightEye.scale.y += (1 - rightEye.scale.y) * 0.2;
            }
          }
        }
      }

      blueOrbMat.emissiveIntensity = 1.1 + Math.sin(elapsed * 3.5) * 0.45;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(moodInterval);
      window.removeEventListener("mousemove", handleMouseMove);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const triggerPushedFall = () => {
    if (pushState.current.active) return;
    pushState.current = { active: true, t: 0 };
    setBubbleText("Hey! Who pushed me?! 😲");
    setTimeout(() => {
      if (pushState.current.active) setBubbleText("Oof... dizzy! 😵‍💫");
    }, 400);
    setTimeout(() => {
      if (pushState.current.active) setBubbleText("Hmph! I'm back! 💪✨");
    }, 1350);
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
      const maxX = Math.max(0, window.innerWidth - 110);
      const maxY = Math.max(0, window.innerHeight - 120);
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
      triggerPushedFall();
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
          : { top: "78px", right: "18px" }
      }
      className={`hidden md:flex fixed z-30 select-none flex-col items-end touch-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Speech Bubble */}
      <div
        className={`mb-0.5 px-3 py-1 rounded-full bg-[#0F172A] text-white text-[11px] font-semibold shadow-lg border border-blue-400/40 transition-all duration-200 pointer-events-none ${
          bubbleText || (hovered && !dragging)
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-1"
        }`}
      >
        {bubbleText ?? "Hi! Click or drag me! 🤖"}
      </div>

      {/* Real 3D WebGL Canvas */}
      <div
        ref={containerRef}
        className="w-[110px] h-[120px] drop-shadow-[0_10px_14px_rgba(15,23,42,0.2)]"
      />
    </div>
  );
}
