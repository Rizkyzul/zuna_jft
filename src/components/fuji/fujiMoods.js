import * as THREE from 'three';

export const MOODS = {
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

export function makeSkyTexture(top, mid, horizon) {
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

export function makeGlowTexture(inner, outer) {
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

export function makePetalTexture() {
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
