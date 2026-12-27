import * as THREE from 'three';

export function buildFujiGeometry() {
  const geo = new THREE.CylinderGeometry(1.15, 13.5, 9.6, 72, 26, true);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = Math.max(0, Math.min(1, (y + 4.8) / 9.6));
    const angle = Math.atan2(z, x);
    const baseRadius = 1.15 + (1 - t) * (13.5 - 1.15);
    const sculpted = 1.15 + Math.pow(Math.max(0, 1 - t), 1.48) * 12.6;
    const ridgeNoise =
      Math.sin(angle * 7 + t * 1.4) * 0.16 * (1 - t * 0.5) +
      Math.cos(angle * 13 - t * 2.1) * 0.08 * (1 - t * 0.6);
    const scale = (sculpted + ridgeNoise) / Math.max(0.01, baseRadius);
    pos.setX(i, x * scale);
    pos.setZ(i, z * scale);
    if (t > 0.96) {
      pos.setY(i, y + Math.sin(angle * 5) * 0.12 - (t > 0.99 ? 0.15 : 0));
    }
  }
  geo.computeVertexNormals();
  return geo;
}

export function paintFujiColors(geo, mood) {
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = Math.max(0, Math.min(1, (y + 4.8) / 9.6));
    const angle = Math.atan2(z, x);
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

export function buildToriiGroup() {
  const g = new THREE.Group();
  const vermilion = new THREE.MeshStandardMaterial({ color: 0xc9352b, roughness: 0.42, metalness: 0.12 });
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x17181d, roughness: 0.5 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x3b3f4a, roughness: 0.85 });

  [-1.7, 1.7].forEach((x) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.23, 3.8, 16), vermilion);
    pillar.position.set(x, 1.8, 0);
    g.add(pillar);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.55, 16), stoneMat);
    base.position.set(x, 0.12, 0);
    g.add(base);
  });

  const nuki = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.24, 0.2), vermilion);
  nuki.position.set(0, 2.75, 0);
  g.add(nuki);

  const tablet = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.62, 0.18), blackMat);
  tablet.position.set(0, 3.12, 0);
  g.add(tablet);

  const shimagi = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.26, 0.32), vermilion);
  shimagi.position.set(0, 3.55, 0);
  g.add(shimagi);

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

export function buildPagodaGroup() {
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

  const spire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.06, 1.2, 8),
    new THREE.MeshStandardMaterial({ color: 0xd9a84c, metalness: 0.7, roughness: 0.3 })
  );
  spire.position.y = 5.45;
  g.add(spire);

  return g;
}

export function buildSakuraTree(petalMat) {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x362426, roughness: 0.9 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.22, 2.2, 8), trunkMat);
  trunk.position.y = 1.0;
  trunk.rotation.z = 0.12;
  g.add(trunk);

  [
    [0, 2.3, 0, 1.05],
    [-0.75, 2.0, 0.35, 0.78],
    [0.8, 2.15, -0.25, 0.82],
    [0.2, 2.85, 0.3, 0.7],
    [-0.35, 2.7, -0.45, 0.68],
  ].forEach(([x, y, z, r]) => {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), petalMat);
    puff.position.set(x, y, z);
    puff.scale.set(1.2, 0.78, 1.05);
    g.add(puff);
  });
  return g;
}
