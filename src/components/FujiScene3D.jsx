import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const MOODS = {
  night: {
    skyTop: '#070b1a',
    skyMid: '#131d3d',
    skyHorizon: '#2a2d5a',
    fog: '#182144',
    fogDensity: 0.022,
    sunColor: '#fff6da',
    sunGlow: '#ffd98e',
    sunY: 8.6,
    sunScale: 3.1,
    ambient: 0x6f84c4,
    ambientInt: 0.95,
    keyColor: 0xbfd4ff,
    keyInt: 1.55,
    fujiBase: new THREE.Color('#1c2648'),
    fujiMid: new THREE.Color('#2b365e'),
    fujiSnow: new THREE.Color('#e6edff'),
    waterColor: 0x0c1630,
    waterSpec: 0x8bb0ff,
    ridgeColor: 0x111936,
    petalColor: 0xffb7cc,
    showStars: true,
    lanternGlow: 1.4,
  },
  sunset: {
    skyTop: '#1f1130',
    skyMid: '#7d2a49',
    skyHorizon: '#f29559',
    fog: '#9a3d4e',
    fogDensity: 0.019,
    sunColor: '#ffe0a3',
    sunGlow: '#ff6f42',
    sunY: 4.5,
    sunScale: 4.4,
    ambient: 0xffa080,
    ambientInt: 1.05,
    keyColor: 0xffbe7b,
    keyInt: 1.9,
    fujiBase: new THREE.Color('#301a38'),
    fujiMid: new THREE.Color('#4f2645'),
    fujiSnow: new THREE.Color('#ffd9c8'),
    waterColor: 0x261630,
    waterSpec: 0xff9b6a,
    ridgeColor: 0x23132b,
    petalColor: 0xffb0b8,
    showStars: false,
    lanternGlow: 1.15,
  },
  sunrise: {
    skyTop: '#4a88c7',
    skyMid: '#8ec2eb',
    skyHorizon: '#ffd5de',
    fog: '#d7cce0',
    fogDensity: 0.016,
    sunColor: '#fff9e6',
    sunGlow: '#ffc2d1',
    sunY: 7.4,
    sunScale: 3.4,
    ambient: 0xffe4ec,
    ambientInt: 1.35,
    keyColor: 0xfff0d4,
    keyInt: 2.0,
    fujiBase: new THREE.Color('#45618d'),
    fujiMid: new THREE.Color('#5a7ba8'),
    fujiSnow: new THREE.Color('#fff9fa'),
    waterColor: 0x3b6d9c,
    waterSpec: 0xffdde6,
    ridgeColor: 0x395477,
    petalColor: 0xff9ab8,
    showStars: false,
    lanternGlow: 0.55,
  },
};

function makeSkyTexture(top, mid, horizon) {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, top);
  g.addColorStop(0.56, mid);
  g.addColorStop(1, horizon);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowTexture(inner, outer) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 128);
  g.addColorStop(0, inner);
  g.addColorStop(0.35, outer);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePetalTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(32, 58);
  ctx.bezierCurveTo(6, 46, 6, 14, 24, 10);
  ctx.quadraticCurveTo(32, 18, 32, 18);
  ctx.quadraticCurveTo(32, 18, 40, 10);
  ctx.bezierCurveTo(58, 14, 58, 46, 32, 58);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildFujiGeometry() {
  const segR = 72;
  const segH = 26;
  const geo = new THREE.CylinderGeometry(1.15, 13.5, 9.6, segR, segH, true);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = Math.max(0, Math.min(1, (y + 4.8) / 9.6)); // clamp avoids NaN in Math.pow
    const angle = Math.atan2(z, x);
    // Iconic graceful concave Mount Fuji curve
    const baseRadius = 1.15 + (1 - t) * (13.5 - 1.15);
    const sculpted = 1.15 + Math.pow(Math.max(0, 1 - t), 1.48) * 12.6;
    const ridgeNoise =
      Math.sin(angle * 7 + t * 1.4) * 0.16 * (1 - t * 0.5) +
      Math.cos(angle * 13 - t * 2.1) * 0.08 * (1 - t * 0.6);
    const scale = (sculpted + ridgeNoise) / Math.max(0.01, baseRadius);
    pos.setX(i, x * scale);
    pos.setZ(i, z * scale);
    // Subtle crater rim undulation at top
    if (t > 0.96) {
      pos.setY(i, y + Math.sin(angle * 5) * 0.12 - (t > 0.99 ? 0.15 : 0));
    }
  }
  geo.computeVertexNormals();
  return geo;
}

function paintFujiColors(geo, mood) {
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = (y + 4.8) / 9.6;
    const angle = Math.atan2(z, x);
    // Organic snowy tongues dipping down Fuji ridges
    const snowLine = 0.58 + Math.sin(angle * 6) * 0.055 + Math.cos(angle * 11) * 0.03;

    if (t >= snowLine) {
      const blend = THREE.MathUtils.smoothstep(t, snowLine - 0.02, snowLine + 0.06);
      tmp.copy(mood.fujiMid).lerp(mood.fujiSnow, blend);
    } else {
      const blend = THREE.MathUtils.smoothstep(t, 0.05, snowLine);
      tmp.copy(mood.fujiBase).lerp(mood.fujiMid, blend);
    }
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

function buildToriiGroup() {
  const g = new THREE.Group();
  const vermilion = new THREE.MeshStandardMaterial({
    color: 0xc9352b,
    roughness: 0.42,
    metalness: 0.12,
  });
  const blackMat = new THREE.MeshStandardMaterial({
    color: 0x17181d,
    roughness: 0.5,
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x3b3f4a,
    roughness: 0.85,
  });

  // Two pillars (hashira) + stone bases
  [-1.7, 1.7].forEach((x) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.23, 3.8, 16), vermilion);
    pillar.position.set(x, 1.8, 0);
    g.add(pillar);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.55, 16), stoneMat);
    base.position.set(x, 0.12, 0);
    g.add(base);
  });

  // Lower crossbeam (nuki)
  const nuki = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.24, 0.2), vermilion);
  nuki.position.set(0, 2.75, 0);
  g.add(nuki);

  // Center tablet (gakuzuka)
  const tablet = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.62, 0.18), blackMat);
  tablet.position.set(0, 3.12, 0);
  g.add(tablet);

  // Upper beam (shimagi)
  const shimagi = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.26, 0.32), vermilion);
  shimagi.position.set(0, 3.55, 0);
  g.add(shimagi);

  // Curved top cap (kasagi)
  const kasagi = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.22, 0.42), blackMat);
  kasagi.position.set(0, 3.8, 0);
  g.add(kasagi);

  [-2.85, 2.85].forEach((x, idx) => {
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.2, 0.4), blackMat);
    tip.position.set(x, 3.9, 0);
    tip.rotation.z = idx === 0 ? -0.22 : 0.22;
    g.add(tip);
  });

  return g;
}

function buildPagodaGroup() {
  const g = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xc93b32, roughness: 0.55 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x1b202b, roughness: 0.6 });
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffd07a });

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.5, 1.9), new THREE.MeshStandardMaterial({ color: 0x3b404c }));
  base.position.y = 0.25;
  g.add(base);

  for (let i = 0; i < 5; i += 1) {
    const scale = 1 - i * 0.125;
    const y = 0.72 + i * 0.86;
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.2 * scale, 0.54, 1.2 * scale), wallMat);
    body.position.y = y;
    g.add(body);

    const win = new THREE.Mesh(new THREE.BoxGeometry(0.28 * scale, 0.26, 1.24 * scale), winMat);
    win.position.y = y;
    g.add(win);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.52 * scale, 0.42, 4), roofMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = y + 0.42;
    g.add(roof);
  }

  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 1.2, 8), new THREE.MeshStandardMaterial({ color: 0xd9a84c, metalness: 0.7, roughness: 0.3 }));
  spire.position.y = 5.45;
  g.add(spire);

  return g;
}

function buildSakuraTree(petalMat) {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x362426, roughness: 0.9 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.22, 2.2, 8), trunkMat);
  trunk.position.y = 1.0;
  trunk.rotation.z = 0.12;
  g.add(trunk);

  const offsets = [
    [0, 2.3, 0, 1.05],
    [-0.75, 2.0, 0.35, 0.78],
    [0.8, 2.15, -0.25, 0.82],
    [0.2, 2.85, 0.3, 0.7],
    [-0.35, 2.7, -0.45, 0.68],
  ];
  offsets.forEach(([x, y, z, r]) => {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), petalMat);
    puff.position.set(x, y, z);
    puff.scale.set(1.2, 0.78, 1.05);
    g.add(puff);
  });
  return g;
}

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

    // Lights
    const ambient = new THREE.AmbientLight(initialMood.ambient, initialMood.ambientInt);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(initialMood.keyColor, initialMood.keyInt);
    keyLight.position.set(-8, 14, -14);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xffb5c8, 0.65);
    rimLight.position.set(10, 6, 12);
    scene.add(rimLight);

    // Glowing Sun / Moon behind Fuji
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
    scene.add(sunDisc);

    const sunGlow = new THREE.Sprite(sunSpriteMat);
    sunGlow.scale.set(initialMood.sunScale * 5.2, initialMood.sunScale * 5.2, 1);
    sunGlow.position.set(-1.5, initialMood.sunY, -34.5);
    scene.add(sunGlow);

    // Stars (night mode)
    const starCount = 260;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      starPositions[i * 3] = (Math.random() - 0.5) * 90;
      starPositions[i * 3 + 1] = 4 + Math.random() * 26;
      starPositions[i * 3 + 2] = -40 - Math.random() * 20;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.22, transparent: true, opacity: initialMood.showStars ? 0.85 : 0 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Mount Fuji
    const fujiGeo = buildFujiGeometry();
    paintFujiColors(fujiGeo, initialMood);
    const fujiMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.82,
      metalness: 0.05,
    });
    const fuji = new THREE.Mesh(fujiGeo, fujiMat);
    fuji.position.set(0, 4.4, -22);
    scene.add(fuji);

    // Foothills flanking Fuji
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

    // Vermilion Torii Gate on the water
    const torii = buildToriiGroup();
    torii.position.set(-2.3, 0, 2.2);
    torii.rotation.y = 0.22;
    scene.add(torii);

    // Chureito-style 5-tier Pagoda perched on right ridge
    const pagoda = buildPagodaGroup();
    pagoda.position.set(7.4, 0.55, -2.5);
    pagoda.rotation.y = -0.35;
    pagoda.scale.setScalar(1.12);
    scene.add(pagoda);

    // Sakura trees framing left & right
    const blossomMat = new THREE.MeshStandardMaterial({
      color: initialMood.petalColor,
      emissive: initialMood.petalColor,
      emissiveIntensity: 0.14,
      roughness: 0.85,
    });
    const treeL = buildSakuraTree(blossomMat);
    treeL.position.set(-7.6, -0.2, 4.4);
    treeL.scale.setScalar(1.25);
    scene.add(treeL);

    const treeR = buildSakuraTree(blossomMat);
    treeR.position.set(6.2, 0.2, 2.1);
    treeR.scale.setScalar(1.05);
    treeR.rotation.y = 1.6;
    scene.add(treeR);

    // 3 Floating Lake Lanterns (Tōrō)
    const lanterns = [];
    const lanternMat = new THREE.MeshBasicMaterial({ color: 0xffc86b });
    [
      [-0.4, 5.2],
      [1.8, 3.8],
      [-4.6, 6.4],
    ].forEach(([lx, lz]) => {
      const lGroup = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.45), new THREE.MeshStandardMaterial({ color: 0x3b261b }));
      lGroup.add(base);
      const glowBox = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.26), lanternMat);
      glowBox.position.y = 0.2;
      lGroup.add(glowBox);
      const pl = new THREE.PointLight(0xffb857, initialMood.lanternGlow, 6);
      pl.position.y = 0.35;
      lGroup.add(pl);
      lGroup.position.set(lx, 0.02, lz);
      scene.add(lGroup);
      lanterns.push({ group: lGroup, light: pl, phase: Math.random() * Math.PI * 2 });
    });

    // Drifting Sakura Petals (140) with organic notched blossom shape
    const petalCount = 140;
    const petalTex = makePetalTexture();
    const petalGeo = new THREE.PlaneGeometry(0.28, 0.28);
    const petalInstMat = new THREE.MeshBasicMaterial({
      color: initialMood.petalColor,
      map: petalTex,
      alphaTest: 0.2,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
    });
    const petals = new THREE.InstancedMesh(petalGeo, petalInstMat, petalCount);
    const petalMeta = Array.from({ length: petalCount }, () => ({
      x: (Math.random() - 0.5) * 26,
      y: Math.random() * 11,
      z: -6 + Math.random() * 22,
      vx: -0.35 - Math.random() * 0.45,
      vy: -0.35 - Math.random() * 0.35,
      rx: Math.random() * Math.PI,
      ry: Math.random() * Math.PI,
      spin: 0.8 + Math.random() * 1.4,
      scale: 0.7 + Math.random() * 0.7,
    }));
    const dummy = new THREE.Object3D();
    scene.add(petals);

    // Apply mood changes cleanly without rebuilding renderer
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
      lanterns.forEach((l) => {
        l.light.intensity = m.lanternGlow;
      });
    };

    // Pointer parallax & drag orbit
    let targetYaw = 0;
    let targetPitch = 0;
    let currentYaw = 0;
    let currentPitch = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        targetYaw = THREE.MathUtils.clamp(targetYaw - dx * 0.0045, -0.55, 0.55);
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0025, -0.18, 0.22);
      } else {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        targetYaw = THREE.MathUtils.lerp(targetYaw, -nx * 0.26, 0.14);
        targetPitch = THREE.MathUtils.lerp(targetPitch, ny * 0.12, 0.14);
      }
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const startTime = performance.now();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = (performance.now() - startTime) / 1000;

      if (moodRef.current !== activeMoodKey) {
        activeMoodKey = moodRef.current;
        applyMood(activeMoodKey);
      }

      // Camera smooth orbit + breathing
      const sway = prefersReduced ? 0 : Math.sin(t * 0.22) * 0.06;
      currentYaw = THREE.MathUtils.lerp(currentYaw, targetYaw + sway, 0.045);
      currentPitch = THREE.MathUtils.lerp(currentPitch, targetPitch, 0.045);
      camera.position.x = Math.sin(currentYaw) * 16.5;
      camera.position.z = Math.cos(currentYaw) * 16.5;
      camera.position.y = 3.2 + currentPitch * 5.2;
      camera.lookAt(0, 2.75, -12);

      // Gentle lake ripples
      if (!prefersReduced) {
        const wArr = waterGeo.attributes.position.array;
        for (let i = 0; i < wArr.length; i += 3) {
          const wx = waterBaseY[i];
          const wz = waterBaseY[i + 2];
          wArr[i + 1] =
            Math.sin(wx * 0.35 + t * 0.9) * 0.08 + Math.cos(wz * 0.45 + t * 0.7) * 0.06;
        }
        waterGeo.attributes.position.needsUpdate = true;

        // Floating lanterns pulse & bob
        lanterns.forEach((l) => {
          l.group.position.y = 0.02 + Math.sin(t * 1.4 + l.phase) * 0.05;
          l.group.rotation.y = Math.sin(t * 0.5 + l.phase) * 0.15;
          l.light.intensity =
            (MOODS[activeMoodKey]?.lanternGlow || 1.1) * (0.88 + Math.sin(t * 3.1 + l.phase) * 0.12);
        });

        // Drifting Sakura petals
        for (let i = 0; i < petalCount; i += 1) {
          const p = petalMeta[i];
          p.x += p.vx * 0.025 + Math.sin(t * 0.9 + i) * 0.008;
          p.y += p.vy * 0.025;
          p.rx += 0.02 * p.spin;
          p.ry += 0.015 * p.spin;
          if (p.y < 0.05 || p.x < -14) {
            p.x = 13 + Math.random() * 4;
            p.y = 6 + Math.random() * 6;
            p.z = -4 + Math.random() * 19;
          }
          dummy.position.set(p.x, p.y, p.z);
          dummy.rotation.set(p.rx, p.ry, 0);
          dummy.scale.setScalar(p.scale);
          dummy.updateMatrix();
          petals.setMatrixAt(i, dummy.matrix);
        }
        petals.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      if (scene.background?.dispose) scene.background.dispose();
      petalTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglOk) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-b from-[#0b1228] via-[#2a2d5a] to-[#e06a5c] ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className={`w-full h-full cursor-grab active:cursor-grabbing select-none ${className}`}
      aria-label="Pemandangan 3D Gunung Fuji, Gerbang Torii, Pagoda, dan kelopak Sakura"
    />
  );
}
