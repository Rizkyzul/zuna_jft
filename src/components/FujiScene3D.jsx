import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { MOODS, makeSkyTexture, makeGlowTexture, makePetalTexture } from './fuji/fujiMoods.js';
import {
  buildFujiGeometry,
  paintFujiColors,
  buildToriiGroup,
  buildPagodaGroup,
  buildSakuraTree,
} from './fuji/fujiGeometry.js';

export function FujiScene3D({ mood = 'night', className = '' }) {
  const containerRef = useRef(null);
  const moodRef = useRef(mood);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      setWebglOk(false);
      return undefined;
    }

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 560;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialMood = MOODS[moodRef.current] || MOODS.night;
    scene.background = makeSkyTexture(initialMood.skyTop, initialMood.skyMid, initialMood.skyHorizon);
    const fog = new THREE.FogExp2(initialMood.fog, initialMood.fogDensity);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 140);
    camera.position.set(0, 3.2, 16.5);
    camera.lookAt(0, 2.7, -10);

    const ambient = new THREE.AmbientLight(initialMood.ambient, initialMood.ambientInt);
    const keyLight = new THREE.DirectionalLight(initialMood.keyColor, initialMood.keyInt);
    keyLight.position.set(-8, 14, -14);
    const rimLight = new THREE.DirectionalLight(0xffb5c8, 0.65);
    rimLight.position.set(10, 6, 12);
    scene.add(ambient, keyLight, rimLight);

    // Sun / Moon behind Fuji
    const sunSpriteMat = new THREE.SpriteMaterial({
      map: makeGlowTexture(initialMood.sunColor, initialMood.sunGlow),
      transparent: true,
      depthWrite: false,
    });
    const sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(initialMood.sunScale * 0.62, 48),
      new THREE.MeshBasicMaterial({ color: initialMood.sunColor })
    );
    sunDisc.position.set(-1.5, initialMood.sunY, -34);
    const sunGlow = new THREE.Sprite(sunSpriteMat);
    sunGlow.scale.set(initialMood.sunScale * 5.2, initialMood.sunScale * 5.2, 1);
    sunGlow.position.set(-1.5, initialMood.sunY, -34.5);
    scene.add(sunDisc, sunGlow);

    // Stars
    const starPositions = new Float32Array(260 * 3);
    for (let i = 0; i < 260; i += 1) {
      starPositions[i * 3] = (Math.random() - 0.5) * 90;
      starPositions[i * 3 + 1] = 4 + Math.random() * 26;
      starPositions[i * 3 + 2] = -40 - Math.random() * 20;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.22, transparent: true, opacity: initialMood.showStars ? 0.85 : 0 });
    scene.add(new THREE.Points(starGeo, starMat));

    // Mount Fuji & foothills
    const fujiGeo = buildFujiGeometry();
    paintFujiColors(fujiGeo, initialMood);
    const fuji = new THREE.Mesh(fujiGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.05 }));
    fuji.position.set(0, 4.4, -22);
    scene.add(fuji);

    const ridgeMat = new THREE.MeshStandardMaterial({ color: initialMood.ridgeColor, roughness: 0.9 });
    [
      [-15, -1, -13, 10, 4.2, 12],
      [14.5, -0.8, -11, 9.5, 4.8, 12],
      [-10.5, -0.9, 2.5, 6.2, 2.4, 6.5],
      [9.5, -0.7, 3.2, 6.5, 2.8, 7],
    ].forEach(([x, y, z, rx, ry, rz]) => {
      const hill = new THREE.Mesh(new THREE.ConeGeometry(rx, ry, 9), ridgeMat);
      hill.position.set(x, y, z);
      hill.scale.z = rz / rx;
      scene.add(hill);
    });

    // Rippling Lake Kawaguchi
    const waterGeo = new THREE.PlaneGeometry(80, 56, 48, 32);
    waterGeo.rotateX(-Math.PI / 2);
    const waterBaseY = waterGeo.attributes.position.array.slice();
    const waterMat = new THREE.MeshStandardMaterial({
      color: initialMood.waterColor,
      emissive: initialMood.waterColor,
      emissiveIntensity: 0.2,
      roughness: 0.22,
      metalness: 0.65,
      flatShading: true,
    });
    const water = new THREE.Mesh(waterGeo, waterMat);
    water.position.set(0, 0, -6);
    scene.add(water);

    // Landmarks: Torii, Pagoda, Sakura trees
    const torii = buildToriiGroup();
    torii.position.set(-2.3, 0, 2.2);
    torii.rotation.y = 0.22;
    const pagoda = buildPagodaGroup();
    pagoda.position.set(7.4, 0.55, -2.5);
    pagoda.rotation.y = -0.35;
    pagoda.scale.setScalar(1.12);
    const blossomMat = new THREE.MeshStandardMaterial({
      color: initialMood.petalColor,
      emissive: initialMood.petalColor,
      emissiveIntensity: 0.14,
      roughness: 0.85,
    });
    const treeL = buildSakuraTree(blossomMat);
    treeL.position.set(-7.6, -0.2, 4.4);
    treeL.scale.setScalar(1.25);
    const treeR = buildSakuraTree(blossomMat);
    treeR.position.set(6.2, 0.2, 2.1);
    treeR.scale.setScalar(1.05);
    treeR.rotation.y = 1.6;
    scene.add(torii, pagoda, treeL, treeR);

    // Floating lanterns
    const lanternMat = new THREE.MeshBasicMaterial({ color: 0xffc86b });
    const lanterns = [[-0.4, 5.2], [1.8, 3.8], [-4.6, 6.4]].map(([lx, lz]) => {
      const lGroup = new THREE.Group();
      lGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.45), new THREE.MeshStandardMaterial({ color: 0x3b261b })));
      const glowBox = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.26), lanternMat);
      glowBox.position.y = 0.2;
      const pl = new THREE.PointLight(0xffb857, initialMood.lanternGlow, 6);
      pl.position.y = 0.35;
      lGroup.add(glowBox, pl);
      lGroup.position.set(lx, 0.02, lz);
      scene.add(lGroup);
      return { group: lGroup, light: pl, phase: Math.random() * Math.PI * 2 };
    });

    // Organic Sakura petals
    const petalCount = 140;
    const petalTex = makePetalTexture();
    const petalInstMat = new THREE.MeshBasicMaterial({
      color: initialMood.petalColor,
      map: petalTex,
      alphaTest: 0.2,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
    });
    const petals = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.28, 0.28), petalInstMat, petalCount);
    const petalMeta = Array.from({ length: petalCount }, () => ({
      x: (Math.random() - 0.5) * 26, y: Math.random() * 11, z: -6 + Math.random() * 22,
      vx: -0.35 - Math.random() * 0.45, vy: -0.35 - Math.random() * 0.35,
      rx: Math.random() * Math.PI, ry: Math.random() * Math.PI,
      spin: 0.8 + Math.random() * 1.4, scale: 0.7 + Math.random() * 0.7,
    }));
    const dummy = new THREE.Object3D();
    scene.add(petals);

    let activeMoodKey = moodRef.current;
    const applyMood = (key) => {
      const m = MOODS[key] || MOODS.night;
      if (scene.background?.dispose) scene.background.dispose();
      scene.background = makeSkyTexture(m.skyTop, m.skyMid, m.skyHorizon);
      fog.color.set(m.fog);
      fog.density = m.fogDensity;
      ambient.color.setHex(m.ambient);
      ambient.intensity = m.ambientInt;
      keyLight.color.setHex(m.keyColor);
      keyLight.intensity = m.keyInt;
      sunDisc.material.color.set(m.sunColor);
      sunDisc.position.y = m.sunY;
      sunDisc.scale.setScalar(m.sunScale / 3.1);
      if (sunSpriteMat.map?.dispose) sunSpriteMat.map.dispose();
      sunSpriteMat.map = makeGlowTexture(m.sunColor, m.sunGlow);
      sunSpriteMat.needsUpdate = true;
      sunGlow.position.y = m.sunY;
      sunGlow.scale.set(m.sunScale * 5.2, m.sunScale * 5.2, 1);
      paintFujiColors(fujiGeo, m);
      fujiGeo.attributes.color.needsUpdate = true;
      ridgeMat.color.setHex(m.ridgeColor);
      waterMat.color.setHex(m.waterColor);
      waterMat.emissive.setHex(m.waterColor);
      blossomMat.color.setHex(m.petalColor);
      blossomMat.emissive.setHex(m.petalColor);
      petalInstMat.color.setHex(m.petalColor);
      starMat.opacity = m.showStars ? 0.85 : 0;
      lanterns.forEach((l) => { l.light.intensity = m.lanternGlow; });
    };

    let targetYaw = 0, targetPitch = 0, currentYaw = 0, currentPitch = 0, isDragging = false, lastX = 0, lastY = 0;
    const onDown = (e) => { isDragging = true; lastX = e.clientX; lastY = e.clientY; };
    const onMove = (e) => {
      if (isDragging) {
        targetYaw = THREE.MathUtils.clamp(targetYaw - (e.clientX - lastX) * 0.0045, -0.55, 0.55);
        targetPitch = THREE.MathUtils.clamp(targetPitch + (e.clientY - lastY) * 0.0025, -0.18, 0.22);
        lastX = e.clientX; lastY = e.clientY;
      } else {
        const rect = container.getBoundingClientRect();
        targetYaw = THREE.MathUtils.lerp(targetYaw, -((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.26, 0.14);
        targetPitch = THREE.MathUtils.lerp(targetPitch, ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 0.12, 0.14);
      }
    };
    const onUp = () => { isDragging = false; };
    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const startTime = performance.now();
    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = (performance.now() - startTime) / 1000;
      if (moodRef.current !== activeMoodKey) { activeMoodKey = moodRef.current; applyMood(activeMoodKey); }

      const sway = prefersReduced ? 0 : Math.sin(t * 0.22) * 0.06;
      currentYaw = THREE.MathUtils.lerp(currentYaw, targetYaw + sway, 0.045);
      currentPitch = THREE.MathUtils.lerp(currentPitch, targetPitch, 0.045);
      camera.position.set(Math.sin(currentYaw) * 16.5, 3.2 + currentPitch * 5.2, Math.cos(currentYaw) * 16.5);
      camera.lookAt(0, 2.75, -12);

      if (!prefersReduced) {
        const wArr = waterGeo.attributes.position.array;
        for (let i = 0; i < wArr.length; i += 3) {
          wArr[i + 1] = Math.sin(waterBaseY[i] * 0.35 + t * 0.9) * 0.08 + Math.cos(waterBaseY[i + 2] * 0.45 + t * 0.7) * 0.06;
        }
        waterGeo.attributes.position.needsUpdate = true;
        lanterns.forEach((l) => {
          l.group.position.y = 0.02 + Math.sin(t * 1.4 + l.phase) * 0.05;
          l.group.rotation.y = Math.sin(t * 0.5 + l.phase) * 0.15;
          l.light.intensity = (MOODS[activeMoodKey]?.lanternGlow || 1.1) * (0.88 + Math.sin(t * 3.1 + l.phase) * 0.12);
        });
        for (let i = 0; i < petalCount; i += 1) {
          const p = petalMeta[i];
          p.x += p.vx * 0.025 + Math.sin(t * 0.9 + i) * 0.008;
          p.y += p.vy * 0.025;
          p.rx += 0.02 * p.spin;
          p.ry += 0.015 * p.spin;
          if (p.y < 0.05 || p.x < -14) { p.x = 13 + Math.random() * 4; p.y = 6 + Math.random() * 6; p.z = -4 + Math.random() * 19; }
          dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(p.rx, p.ry, 0); dummy.scale.setScalar(p.scale); dummy.updateMatrix();
          petals.setMatrixAt(i, dummy.matrix);
        }
        petals.instanceMatrix.needsUpdate = true;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId); ro.disconnect();
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (scene.background?.dispose) scene.background.dispose();
      petalTex.dispose(); renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []);

  if (!webglOk) return <div className={`w-full h-full bg-gradient-to-b from-[#0b1228] via-[#2a2d5a] to-[#e06a5c] ${className}`} aria-hidden="true" />;
  return <div ref={containerRef} className={`w-full h-full cursor-grab active:cursor-grabbing select-none ${className}`} aria-label="Pemandangan 3D Gunung Fuji, Gerbang Torii, Pagoda, dan kelopak Sakura" />;
}
