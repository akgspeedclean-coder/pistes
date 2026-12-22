// Scène 3D de l'appartement (three.js). Expose window.Room pour game.js.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const canvas = document.getElementById('gl');
const LOW = matchMedia('(pointer: coarse)').matches || Math.min(window.screen.width, window.screen.height) < 700;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !LOW, powerPreference: 'high-performance' });
let PR = Math.min(devicePixelRatio, LOW ? 1 : 1.75); renderer.setPixelRatio(PR);
renderer.shadowMap.enabled = !LOW;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
RectAreaLightUniformsLib.init();

const scene = new THREE.Scene();
scene.background = new THREE.Color('#05080f');
scene.fog = new THREE.Fog('#0a1020', 14, 60);
const camera = new THREE.PerspectiveCamera(48, 1, 0.08, 60);

/* ---------- Textures procédurales ---------- */
const cv = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };
const tex = (c, rep = [1, 1], srgb = true) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const noise = (g, w, h, a, n = w * h / 6) => { for (let i = 0; i < n; i++) { const v = rnd() * 255 | 0; g.fillStyle = `rgba(${v},${v},${v},${a})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); } };

const woodC = cv(1024, 1024, (g, w, h) => {
  const ph = h / 8;
  for (let i = 0; i < 8; i++) {
    const base = [118 + rnd() * 30, 78 + rnd() * 18, 50 + rnd() * 12];
    g.fillStyle = `rgb(${base})`; g.fillRect(0, i * ph, w, ph);
    for (let k = 0; k < 90; k++) {
      const y = i * ph + rnd() * ph, d = rnd() * 0.25;
      g.strokeStyle = `rgba(${rnd() > .5 ? '40,22,10' : '170,120,80'},${0.08 + d})`; g.lineWidth = 0.6 + rnd() * 1.6;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x / 90 + k) * 3 * rnd()); g.stroke();
    }
    g.fillStyle = 'rgba(20,10,5,.75)'; g.fillRect(0, i * ph, w, 2);
    const cut = rnd() * w; g.fillRect(cut, i * ph, 2, ph);
  }
  noise(g, w, h, 0.05);
});
const woodRough = cv(512, 512, (g, w, h) => { g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, w, h); noise(g, w, h, .25); });
const plasterC = cv(512, 512, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); noise(g, w, h, .18, w * h / 2); });
const fabricC = cv(256, 256, (g, w, h) => { g.fillStyle = '#7f7f7f'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(0,0,0,${.08 + rnd() * .1})`; g.fillRect(0, y, w, 1); } for (let x = 0; x < w; x += 2) { g.fillStyle = `rgba(255,255,255,${.04 + rnd() * .06})`; g.fillRect(x, 0, 1, h); } noise(g, w, h, .15); });
const rugC = cv(1024, 512, (g, w, h) => {
  g.fillStyle = '#6d2a25'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c98b5b'; g.lineWidth = 14; g.strokeRect(40, 40, w - 80, h - 80);
  g.strokeStyle = '#2b1a1d'; g.lineWidth = 8; g.strokeRect(70, 70, w - 140, h - 140);
  g.fillStyle = '#a0463a';
  for (let x = 140; x < w - 120; x += 110) for (let y = 130; y < h - 110; y += 110) { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-26, -26, 52, 52); g.restore(); }
  noise(g, w, h, .2, w * h / 2);
});
const posterC = cv(1024, 1440, (g, w, h) => { g.scale(2, 2); w = 512; h = 720;
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0e1838'); gr.addColorStop(.65, '#3b2a55'); gr.addColorStop(1, '#c4553f');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,220,160,${rnd() * .8})`; g.fillRect(rnd() * w, 380 + rnd() * 160, 4, 6); }
  g.fillStyle = '#05070d'; for (let x = 0; x < w; x += 46) { const bh = 120 + rnd() * 180; g.fillRect(x, 560 - bh, 44, bh + 40); }
  g.fillStyle = '#05070d'; g.beginPath(); g.ellipse(256, 470, 34, 90, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(256, 360, 28, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(205, 345); g.lineTo(307, 345); g.lineTo(280, 330); g.lineTo(232, 330); g.fill();
  g.fillStyle = '#f2e6d6'; g.font = '700 74px Outfit, sans-serif'; g.textAlign = 'center'; g.fillText('NUIT', 256, 140); g.fillText('BLANCHE', 256, 215);
  g.font = '500 22px Outfit, sans-serif'; g.fillStyle = 'rgba(242,230,214,.8)'; g.fillText('UN FILM DE L. ARNAUD', 256, 668);
  noise(g, w, h, .03);
});
const cityC = cv(2048, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w;) {
    const bw = 40 + rnd() * 110, bh = 80 + rnd() * 330, y = h - bh;
    g.fillStyle = `rgb(${10 + rnd() * 10},${14 + rnd() * 10},${28 + rnd() * 16})`; g.fillRect(x, y, bw, bh);
    for (let wy = y + 8; wy < h - 6; wy += 11) for (let wx = x + 5; wx < x + bw - 6; wx += 9) if (rnd() > .7) { const c = rnd() > .3 ? '255,206,140' : '170,210,255'; g.fillStyle = `rgba(${c},${.35 + rnd() * .6})`; g.fillRect(wx, wy, 4, 6); }
    if (rnd() > .8) { g.fillStyle = '#ff4433'; g.fillRect(x + bw / 2, y - 6, 3, 3); }
    x += bw + rnd() * 6;
  }
});
const winC = cv(256, 512, (g, w, h) => {
  g.fillStyle = '#0d1220'; g.fillRect(0, 0, w, h);
  for (let y = 6; y < h; y += 18) for (let x = 6; x < w; x += 16) { const on = rnd() > .82; g.fillStyle = on ? `rgba(${rnd() > .3 ? '255,200,130' : '160,200,255'},${.5 + rnd() * .5})` : '#151b2b'; g.fillRect(x, y, 9, 11); }
});
const dropsC = cv(512, 512, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = rnd() * w, y = rnd() * h, r = 1 + rnd() * 4; const gr = g.createRadialGradient(x - r / 3, y - r / 3, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(160,190,230,.05)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
  for (let i = 0; i < 26; i++) { const x = rnd() * w, y = rnd() * h, l = 30 + rnd() * 120; g.strokeStyle = 'rgba(200,220,255,.18)'; g.lineWidth = 1 + rnd() * 1.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + rnd() * 6 - 3, y + l / 2, x + rnd() * 4 - 2, y + l); g.stroke(); }
});
const skyC = cv(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#03050c'); gr.addColorStop(.55, '#0b1430'); gr.addColorStop(.85, '#2b2547'); gr.addColorStop(1, '#5a3348'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });

/* ---------- Matériaux ---------- */
const std = (o) => new THREE.MeshStandardMaterial(o);
const plasterT = tex(plasterC, [4, 2], false);
const M = {
  wall: std({ color: '#5b6f72', roughness: .95, bumpMap: plasterT, bumpScale: .6 }),
  wall2: std({ color: '#4c5f63', roughness: .95, bumpMap: plasterT, bumpScale: .6 }),
  ceil: std({ color: '#3a4244', roughness: 1 }),
  floor: std({ map: tex(woodC, [3, 3]), roughnessMap: tex(woodRough, [3, 3], false), roughness: .55, metalness: 0 }),
  base: std({ color: '#e9e4da', roughness: .6 }),
  frame: std({ color: '#e6e0d6', roughness: .5 }),
  couch: new THREE.MeshPhysicalMaterial({ color: '#3d4d7a', roughness: .95, sheen: 1, sheenColor: new THREE.Color('#8ea0d8'), sheenRoughness: .6, bumpMap: tex(fabricC, [6, 6], false), bumpScale: .5 }),
  pillow: new THREE.MeshPhysicalMaterial({ color: '#c9573f', roughness: .9, sheen: 1, sheenColor: new THREE.Color('#ffb59c'), bumpMap: tex(fabricC, [3, 3], false), bumpScale: .4 }),
  wood: std({ color: '#6b4630', roughness: .5, map: tex(woodC, [.5, .5]) }),
  darkWood: std({ color: '#3a2418', roughness: .45, map: tex(woodC, [.6, .6]) }),
  metal: std({ color: '#1b1d22', roughness: .35, metalness: .8 }),
  black: std({ color: '#0b0c10', roughness: .4, metalness: .2 }),
  plastic: std({ color: '#16181d', roughness: .55 }),
  desk: std({ color: '#2a2b30', roughness: .38, metalness: .05 }),
  chair: new THREE.MeshPhysicalMaterial({ color: '#1c1e25', roughness: .55, clearcoat: .4, clearcoatRoughness: .5 }),
  chairAcc: std({ color: '#c9473a', roughness: .6 }),
  rug: std({ map: tex(rugC), roughness: 1, bumpMap: tex(fabricC, [8, 4], false), bumpScale: .8 }),
  ceramic: std({ color: '#eae6de', roughness: .25 }),
  leaf: std({ color: '#2f6b3c', roughness: .7, side: THREE.DoubleSide }),
  pot: std({ color: '#b7593f', roughness: .8 }),
  paper: std({ color: '#efe7da', roughness: .9 }),
  glass: new THREE.MeshPhysicalMaterial({ color: '#9fb8d8', roughness: .05, metalness: 0, transparent: true, opacity: .12, depthWrite: false }),
  drops: new THREE.MeshBasicMaterial({ map: tex(dropsC, [1.5, 1.2]), transparent: true, opacity: .55, depthWrite: false }),
  shade: std({ color: '#f3d7ae', roughness: .8, emissive: '#ffb070', emissiveIntensity: 1.1, side: THREE.DoubleSide }),
  skin: new THREE.MeshPhysicalMaterial({ color: '#c08660', roughness: .55, sheen: .3, sheenColor: new THREE.Color('#ffccaa') }),
  hair: std({ color: '#1d130e', roughness: .7 }),
  hoodie: new THREE.MeshPhysicalMaterial({ color: '#b8463a', roughness: .92, sheen: 1, sheenColor: new THREE.Color('#ff9c88'), sheenRoughness: .5, bumpMap: tex(fabricC, [4, 4], false), bumpScale: .5 }),
  hoodieDark: new THREE.MeshPhysicalMaterial({ color: '#8f3329', roughness: .95, sheen: 1, sheenColor: new THREE.Color('#ff9c88') }),
  pants: new THREE.MeshPhysicalMaterial({ color: '#23283a', roughness: .85, sheen: .6, sheenColor: new THREE.Color('#6a7395'), bumpMap: tex(fabricC, [6, 6], false), bumpScale: .4 }),
  shoe: std({ color: '#ecebe8', roughness: .55 }),
  sole: std({ color: '#c9c4bb', roughness: .8 }),
  eye: std({ color: '#120c0a', roughness: .2 })
};
const rgbMats = [];
const emis = (c, i = 2) => { const m = std({ color: '#000', emissive: c, emissiveIntensity: i, roughness: .4 }); return m; };

/* ---------- Helpers ---------- */
const box = (w, h, d, m, r = 0) => new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d), m);
const cyl = (rt, rb, h, m, s = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, s), m);
const sph = (r, m, s = 24) => new THREE.Mesh(new THREE.SphereGeometry(r, s, s), m);
const cap = (r, l, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 8, 16), m);
const add = (parent, mesh, x = 0, y = 0, z = 0, shadow = true) => { mesh.position.set(x, y, z); if (shadow) { mesh.castShadow = true; mesh.receiveShadow = true; } parent.add(mesh); return mesh; };
const hot = []; const tag = (obj, say) => { obj.traverse(o => { o.userData.say = say; }); hot.push(obj); return obj; };

/* ---------- Pièce ---------- */
const W = 7, D = 5, H = 2.8, BZ = -D / 2;
const floor = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(W, D + 3), M.floor), 0, 0, .5, false); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
const ceil = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(W, D + 3), M.ceil), 0, H, .5, false); ceil.rotation.x = Math.PI / 2;
// Mur du fond avec ouverture de fenêtre
const WX = -.35, WW = 1.9, WY0 = .85, WY1 = 2.35, T = .18;
const wallPiece = (x0, x1, y0, y1) => add(scene, box(x1 - x0, y1 - y0, T, M.wall), (x0 + x1) / 2, (y0 + y1) / 2, BZ - T / 2);
wallPiece(-W / 2, WX - WW / 2, 0, H); wallPiece(WX + WW / 2, W / 2, 0, H); wallPiece(WX - WW / 2, WX + WW / 2, 0, WY0); wallPiece(WX - WW / 2, WX + WW / 2, WY1, H);
const lw = add(scene, box(T, H, D + 3, M.wall2), -W / 2 - T / 2, H / 2, .5); const rw = add(scene, box(T, H, D + 3, M.wall2), W / 2 + T / 2, H / 2, .5);
add(scene, box(W, .1, .03, M.base), 0, .05, BZ + .015); add(scene, box(.03, .1, D + 3, M.base), -W / 2 + .015, .05, .5); add(scene, box(.03, .1, D + 3, M.base), W / 2 - .015, .05, .5);
// Fenêtre
const win = new THREE.Group(); scene.add(win);
const fr = (w, h, x, y) => add(win, box(w, h, .12, M.frame), x, y, BZ - .06);
fr(WW + .1, .07, WX, WY0); fr(WW + .1, .07, WX, WY1); fr(.07, WY1 - WY0, WX - WW / 2, (WY0 + WY1) / 2); fr(.07, WY1 - WY0, WX + WW / 2, (WY0 + WY1) / 2);
fr(.05, WY1 - WY0, WX, (WY0 + WY1) / 2); fr(WW, .05, WX, WY0 + (WY1 - WY0) * .62);
add(win, box(WW + .3, .05, .32, M.frame), WX, WY0 - .03, BZ + .06);
const glass = add(win, new THREE.Mesh(new THREE.PlaneGeometry(WW, WY1 - WY0), M.glass), WX, (WY0 + WY1) / 2, BZ - .07, false);
const drops = add(win, new THREE.Mesh(new THREE.PlaneGeometry(WW, WY1 - WY0), M.drops), WX, (WY0 + WY1) / 2, BZ - .065, false);
tag(win, 'La pluie tape contre la vitre. La ville ne dort jamais. Moi non plus, apparemment.');
// Rideaux
const curtainGeo = new THREE.PlaneGeometry(.75, 2.5, 30, 1); { const p = curtainGeo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 26) * .04); curtainGeo.computeVertexNormals(); }
const curtM = new THREE.MeshPhysicalMaterial({ color: '#3a5a60', roughness: .95, sheen: 1, sheenColor: new THREE.Color('#9cc'), side: THREE.DoubleSide, bumpMap: tex(fabricC, [4, 8], false), bumpScale: .4 });
add(scene, new THREE.Mesh(curtainGeo, curtM), WX - WW / 2 - .3, 1.38, BZ + .12); add(scene, new THREE.Mesh(curtainGeo, curtM), WX + WW / 2 + .3, 1.38, BZ + .12);
add(scene, cyl(.015, .015, WW + 1.6, M.metal), WX, 2.6, BZ + .12).rotation.z = Math.PI / 2;

/* ---------- Extérieur : ciel, ville, pluie ---------- */
const sky = new THREE.Mesh(new THREE.PlaneGeometry(120, 50), new THREE.MeshBasicMaterial({ map: tex(skyC), fog: false })); sky.position.set(0, 14, -50); scene.add(sky);
const moon = sph(1.3, new THREE.MeshBasicMaterial({ color: '#f1ead8', fog: false }), 32); moon.position.set(6, 12, -45); scene.add(moon);
const city = new THREE.Mesh(new THREE.PlaneGeometry(90, 22), new THREE.MeshBasicMaterial({ map: tex(cityC), transparent: true, fog: false })); city.position.set(0, 4, -40); scene.add(city);
const winT = tex(winC, [1, 1]);
for (let i = 0; i < 22; i++) {
  const w = 2.5 + rnd() * 3.5, h = 8 + rnd() * 18, d = 3 + rnd() * 3, t = winT.clone(); t.needsUpdate = true; t.repeat.set(w / 2, h / 4); t.offset.set(rnd(), rnd());
  const m = new THREE.MeshStandardMaterial({ color: '#0b0f18', emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .9, roughness: .9 });
  const b = box(w, h, d, m); b.position.set(-22 + i * 2.2 + rnd() * 2, h / 2 - 9, -16 - rnd() * 20); scene.add(b);
}
const RN = 1400, rainGeo = new THREE.BufferGeometry(), rp = new Float32Array(RN * 6);
for (let i = 0; i < RN; i++) { const x = WX + (rnd() - .5) * 10, y = -4 + rnd() * 14, z = -3 - rnd() * 9; rp.set([x, y, z, x - .01, y - .28, z], i * 6); }
rainGeo.setAttribute('position', new THREE.BufferAttribute(rp, 3));
const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: '#9fb6d8', transparent: true, opacity: .35, fog: false })); scene.add(rain);

/* ---------- Lumières ---------- */
scene.add(new THREE.HemisphereLight('#3a4f80', '#2a1a14', .55));
const charKey = new THREE.SpotLight('#ffd2b0', 6, 6, .5, .8, 1.5); scene.add(charKey, charKey.target);
const crLight = new THREE.PointLight('#ffe6d2', 0, 4, 2); scene.add(crLight);
const moonL = new THREE.DirectionalLight('#7f9cff', 1.1); moonL.position.set(WX + 1.2, 5, -9); moonL.target.position.set(WX - .6, 0, 1); scene.add(moonL, moonL.target);
moonL.castShadow = true; moonL.shadow.mapSize.set(LOW ? 512 : 1024, LOW ? 512 : 1024); Object.assign(moonL.shadow.camera, { left: -4, right: 4, top: 4, bottom: -2, near: 1, far: 20 }); moonL.shadow.bias = -.0005; moonL.shadow.normalBias = .03;
const lampL = new THREE.PointLight('#ffad66', 9, 7, 1.6); lampL.position.set(-3.05, 1.55, -1.95); lampL.castShadow = !LOW; lampL.shadow.mapSize.set(1024, 1024); lampL.shadow.bias = -.002; lampL.shadow.radius = 4; scene.add(lampL);
const fill = new THREE.PointLight('#8a94c8', 4.5, 11, 2); fill.position.set(.4, 2.3, 2.6); scene.add(fill);

/* ---------- Lampadaire ---------- */
const lamp = new THREE.Group(); scene.add(lamp); lamp.position.set(-3.05, 0, -1.95);
add(lamp, cyl(.16, .18, .03, M.metal), 0, .015, 0); add(lamp, cyl(.012, .012, 1.45, M.metal), 0, .74, 0);
add(lamp, cyl(.17, .24, .32, M.shade, 32), 0, 1.6, 0, false);
tag(lamp, 'Seule lumière chaude de l’appart. Je travaille mieux dans la pénombre.');

/* ---------- Canapé ---------- */
const couch = new THREE.Group(); scene.add(couch); couch.position.set(-2.1, 0, -1.85);
add(couch, box(2.2, .38, .95, M.couch, .08), 0, .26, 0); // base
add(couch, box(2.2, .62, .26, M.couch, .1), 0, .62, -.36); // dossier
add(couch, box(.24, .58, .95, M.couch, .1), -1.1, .4, 0); add(couch, box(.24, .58, .95, M.couch, .1), 1.1, .4, 0);
add(couch, box(.96, .16, .7, M.couch, .07), -.49, .5, .08); add(couch, box(.96, .16, .7, M.couch, .07), .49, .5, .08);
add(couch, box(.95, .46, .2, M.couch, .09), -.49, .78, -.2).rotation.x = -.12; add(couch, box(.95, .46, .2, M.couch, .09), .49, .78, -.2).rotation.x = -.12;
const pil = add(couch, box(.42, .4, .14, M.pillow, .07), .78, .76, -.05); pil.rotation.set(-.2, -.35, .15);
for (const [x, z] of [[-1.1, -.4], [1.1, -.4], [-1.1, .4], [1.1, .4]]) add(couch, cyl(.025, .02, .1, M.darkWood), x, .05, z);
const throwB = add(couch, box(.6, .05, .75, new THREE.MeshPhysicalMaterial({ color: '#d9c8a8', roughness: 1, sheen: 1, sheenColor: new THREE.Color('#fff'), bumpMap: tex(fabricC, [4, 4], false), bumpScale: .8 }), .03), -.75, .6, .1); throwB.rotation.z = .05;
tag(couch, 'Mon canapé. Mon QG officiel quand rien ne se passe.');

/* ---------- Tapis, table basse ---------- */
const rug = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2), M.rug), -1.6, .006, -.55, false); rug.rotation.x = -Math.PI / 2; rug.receiveShadow = true;
const table = new THREE.Group(); scene.add(table); table.position.set(-2.1, 0, -.45);
add(table, box(1.1, .05, .55, M.darkWood, .015), 0, .42, 0);
add(table, box(1.0, .03, .45, M.darkWood), 0, .12, 0);
for (const [x, z] of [[-.5, -.22], [.5, -.22], [-.5, .22], [.5, .22]]) add(table, box(.04, .42, .04, M.darkWood), x, .21, z);
const mug = new THREE.Group(); table.add(mug); mug.position.set(-.3, .445, .05);
add(mug, cyl(.045, .04, .1, M.ceramic), 0, .05, 0); const hdl = add(mug, new THREE.Mesh(new THREE.TorusGeometry(.03, .009, 8, 16), M.ceramic), .05, .055, 0); hdl.rotation.y = Math.PI / 2;
add(mug, cyl(.04, .04, .005, std({ color: '#2a170d', roughness: .1 })), 0, .09, 0);
for (let i = 0; i < 3; i++) { const b = add(table, box(.26, .03, .19, std({ color: ['#2f4a7a', '#c9b48a', '#7a2f2f'][i], roughness: .7 })), .25, .46 + i * .03, 0); b.rotation.y = i * .2 - .1; }
add(table, box(.28, .015, .2, std({ color: '#111', roughness: .3 })), -.05, .123, .02); // manette ? tablette
tag(table, 'Café froid. Le troisième de la soirée.');

/* ---------- Plante ---------- */
const plant = new THREE.Group(); scene.add(plant); plant.position.set(.95, 0, -2.05);
add(plant, cyl(.2, .15, .38, M.pot, 32), 0, .19, 0); add(plant, cyl(.19, .19, .02, std({ color: '#2a1d14', roughness: 1 })), 0, .37, 0);
const leafG = new THREE.PlaneGeometry(.12, .55, 1, 6); { const p = leafG.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + .275; p.setX(i, p.getX(i) * Math.sin(Math.PI * y / .55 * .95 + .1)); p.setZ(i, -y * y * .9); } leafG.translate(0, .275, 0); leafG.computeVertexNormals(); }
for (let i = 0; i < 26; i++) { const l = new THREE.Mesh(leafG, M.leaf); l.position.set(0, .38, 0); l.rotation.set(-.15 - rnd() * .6, rnd() * Math.PI * 2, 0, 'YXZ'); const s = .8 + rnd() * .9; l.scale.set(s, s, s); l.castShadow = true; plant.add(l); }
tag(plant, 'Elle s’appelle Fougère. C’est une fougère. Je manque d’imagination.');

/* ---------- Affiche, horloge, étagère ---------- */
const posterM = std({ map: tex(posterC), roughness: .45, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }); posterM.map.anisotropy = 16;
const poster = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(.72, 1.0), posterM), -W / 2 + .032, 1.55, -.3, false); poster.rotation.y = Math.PI / 2;
add(scene, box(.03, 1.04, .76, M.black), -W / 2 + .015, 1.55, -.3);
tag(poster, '« Nuit blanche ». Mon film préféré. Le détective n’y dort jamais non plus.');
const clockC = document.createElement('canvas'); clockC.width = clockC.height = 256; const clockT = new THREE.CanvasTexture(clockC); clockT.colorSpace = THREE.SRGBColorSpace;
const clock = new THREE.Group(); scene.add(clock); clock.position.set(1.05, 1.95, BZ + .03);
add(clock, cyl(.18, .18, .04, M.black, 48), 0, 0, 0).rotation.x = Math.PI / 2;
const face = add(clock, new THREE.Mesh(new THREE.CircleGeometry(.16, 48), std({ map: clockT, roughness: .4 })), 0, 0, .021, false);
function drawClock(h, m) { const g = clockC.getContext('2d'); g.fillStyle = '#efe9df'; g.fillRect(0, 0, 256, 256); g.translate(128, 128); g.strokeStyle = '#222'; for (let i = 0; i < 12; i++) { g.lineWidth = i % 3 ? 3 : 7; g.beginPath(); g.moveTo(0, -100); g.lineTo(0, -84); g.stroke(); g.rotate(Math.PI / 6); } const hand = (a, l, w) => { g.save(); g.rotate(a); g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 12); g.lineTo(0, -l); g.stroke(); g.restore(); }; hand((h % 12 + m / 60) * Math.PI / 6, 55, 9); hand(m * Math.PI / 30, 82, 5); g.fillStyle = '#c9473a'; g.beginPath(); g.arc(0, 0, 7, 0, 7); g.fill(); g.setTransform(1, 0, 0, 1, 0, 0); clockT.needsUpdate = true; }
drawClock(22, 40);
tag(clock, 'Il est tard. Comme d’habitude.');
const shelf = new THREE.Group(); scene.add(shelf); shelf.position.set(2.2, 1.78, BZ + .14);
add(shelf, box(1.5, .04, .26, M.darkWood), 0, 0, 0);
let bx = -.68; for (let i = 0; i < 14; i++) { const w = .03 + rnd() * .04, h = .2 + rnd() * .1; const b = add(shelf, box(w, h, .2, std({ color: ['#c9473a', '#2f4a7a', '#e2d6c0', '#3c6e5a', '#7a5ac9', '#d4a03c', '#1e2a3a'][i % 7], roughness: .7 })), bx + w / 2, h / 2 + .02, 0); if (i === 9) b.rotation.z = -.25; bx += w + .004 + (i === 9 ? .05 : 0); }
const sp = new THREE.Group(); shelf.add(sp); sp.position.set(.5, .02, 0); add(sp, cyl(.07, .055, .12, M.ceramic), 0, .06, 0); for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(leafG, M.leaf); l.scale.setScalar(.35); l.position.y = .12; l.rotation.set(.9 + rnd() * .6, rnd() * 7, 0, 'YXZ'); sp.add(l); }
tag(shelf, 'Des livres sur l’enquête en ligne, le droit, la vie privée. Et trois mangas.');

/* ---------- Bureau gamer ---------- */
const desk = new THREE.Group(); scene.add(desk); desk.position.set(2.25, 0, BZ + .38);
add(desk, box(1.9, .045, .72, M.desk, .01), 0, .75, 0);
for (const x of [-.88, .88]) { add(desk, box(.06, .73, .6, M.metal), x, .365, 0); }
add(desk, box(1.7, .05, .02, M.metal), 0, .6, -.3);
const led = add(desk, box(1.75, .012, .012, emis('#ff5a48', 4)), 0, .72, .34, false); rgbMats.push(led.material);
const ledL = new THREE.PointLight('#ff5a48', 1.2, 2.2, 2); ledL.position.set(0, .55, .3); desk.add(ledL);
const mat = add(desk, box(1.1, .004, .42, std({ color: '#111318', roughness: .9 })), 0, .775, .08, false);
// clavier
const kb = new THREE.Group(); desk.add(kb); kb.position.set(-.02, .78, .14);
add(kb, box(.44, .022, .14, M.plastic, .006), 0, .011, 0);
const keyM = std({ color: '#22252c', roughness: .5, emissive: '#ff6b57', emissiveIntensity: .15 }); rgbMats.push(keyM);
for (let r = 0; r < 5; r++) for (let c = 0; c < 15; c++) add(kb, box(.024, .012, .022, keyM), -.196 + c * .028, .027, -.052 + r * .026, false);
add(desk, box(.065, .025, .11, M.plastic, .012), .34, .79, .14); // souris
// écrans
const scrC = document.createElement('canvas'); scrC.width = 1024; scrC.height = 576; const scrT = new THREE.CanvasTexture(scrC); scrT.colorSpace = THREE.SRGBColorSpace;
const scrM = new THREE.MeshBasicMaterial({ map: scrT, toneMapped: false });
const mon = new THREE.Group(); desk.add(mon); mon.position.set(0, 1.08, -.2);
add(mon, box(.72, .43, .035, M.black, .008), 0, 0, 0);
const screen = add(mon, new THREE.Mesh(new THREE.PlaneGeometry(.69, .388), scrM), 0, .008, .0181, false);
add(mon, box(.05, .28, .03, M.metal), 0, -.24, -.05); add(mon, box(.26, .012, .18, M.metal, .005), 0, -.325, -.02);
const mon2 = new THREE.Group(); desk.add(mon2); mon2.position.set(-.62, 1.1, -.15); mon2.rotation.y = .45;
add(mon2, box(.26, .44, .03, M.black, .008), 0, 0, 0);
const c2 = cv(256, 440, (g, w, h) => { g.fillStyle = '#0c1116'; g.fillRect(0, 0, w, h); for (let y = 16; y < h; y += 14) { let x = 12 + (rnd() * 3 | 0) * 14; const n = 1 + rnd() * 4 | 0; for (let k = 0; k < n; k++) { const l = 14 + rnd() * 60; g.fillStyle = ['#5fc4d6', '#ff8b77', '#d7d0c4', '#b58cff', '#88c070'][rnd() * 5 | 0]; g.fillRect(x, y, l, 6); x += l + 8; if (x > w - 20) break; } } });
const scr2 = add(mon2, new THREE.Mesh(new THREE.PlaneGeometry(.24, .41), new THREE.MeshBasicMaterial({ map: tex(c2), toneMapped: false, color: '#888' })), 0, 0, .016, false);
add(mon2, box(.04, .26, .03, M.metal), 0, -.27, -.04); add(mon2, box(.16, .012, .14, M.metal), 0, -.39, -.02);
const scrLight = LOW ? new THREE.PointLight('#a8d4ff', 0, 3, 2) : new THREE.RectAreaLight('#a8d4ff', 0, .69, .39); scrLight.position.set(2.25, 1.08, BZ + .2); scrLight.lookAt(2.25, 1.0, 2); scene.add(scrLight);
tag(mon, 'monitor'); tag(mon2, 'Mon deuxième écran. Pour les notes, les scripts, et la musique.');
// tour PC vitrée
const tower = new THREE.Group(); desk.add(tower); tower.position.set(.72, .775, -.08);
add(tower, box(.13, .48, .44, M.black, .01), .045, .24, 0);
for (const [w, h, d, y, z] of [[.1, .012, .44, .474, 0], [.1, .012, .44, .006, 0], [.1, .48, .012, .24, .214], [.1, .48, .012, .24, -.214]]) add(tower, box(w, h, d, M.black), -.06, y, z);
add(tower, new THREE.Mesh(new THREE.PlaneGeometry(.4, .42), new THREE.MeshPhysicalMaterial({ color: '#223', transparent: true, opacity: .3, roughness: .05, depthWrite: false })), -.112, .24, 0, false).rotation.y = -Math.PI / 2;
const fanM = []; for (const [y, z] of [[.34, .08], [.14, .08], [.34, -.12]]) { const m = emis('#ff6b57', 3); fanM.push(m); rgbMats.push(m); const f = add(tower, new THREE.Mesh(new THREE.TorusGeometry(.055, .008, 8, 32), m), -.07, y, z, false); f.rotation.y = Math.PI / 2; }
const towerL = new THREE.PointLight('#ff6b57', 1.3, 2.2, 2); towerL.position.set(-.2, .3, 0); tower.add(towerL);
tag(tower, 'Ma tour. Des ventilos qui brillent. Ça ne sert à rien, mais c’est beau.');
// enceintes, lampe, casque
for (const x of [-.85, .45]) { const s = add(desk, box(.11, .2, .13, M.plastic, .01), x, .875, -.12); add(desk, cyl(.03, .03, .005, M.metal), x, .9, -.054).rotation.x = Math.PI / 2; }
// équipements débloquables
const eqMeta = new THREE.Group(); desk.add(eqMeta); eqMeta.position.set(-.55, .78, .2); add(eqMeta, box(.12, .025, .08, std({ color: '#3a3f4c', roughness: .3, metalness: .6 }), .006), 0, .012, 0); const metaLed = add(eqMeta, sph(.005, emis('#5fd0ff', 6)), .05, .026, .03, false);
const eqLoupe = new THREE.Group(); desk.add(eqLoupe); eqLoupe.position.set(.25, .78, .3); eqLoupe.rotation.y = .6; { const r = add(eqLoupe, new THREE.Mesh(new THREE.TorusGeometry(.045, .006, 10, 32), std({ color: '#c9a04a', metalness: .9, roughness: .3 })), 0, .007, 0); r.rotation.x = Math.PI / 2; add(eqLoupe, new THREE.Mesh(new THREE.CircleGeometry(.044, 32), new THREE.MeshPhysicalMaterial({ color: '#cfe', transparent: true, opacity: .3, roughness: 0 })), 0, .008, 0).rotation.x = -Math.PI / 2; add(eqLoupe, box(.09, .012, .016, M.darkWood, .005), .09, .007, 0); }
const eqArch = new THREE.Group(); desk.add(eqArch); eqArch.position.set(.6, 0, .0); add(eqArch, box(.2, .26, .24, M.black, .01), 0, .13, 0); const archLeds = []; for (let i = 0; i < 4; i++) archLeds.push(add(eqArch, sph(.006, emis(i % 2 ? '#5fd0ff' : '#7dff9a', 6)), -.06 + i * .04, .2, .121, false));
[eqMeta, eqLoupe, eqArch].forEach(e => e.visible = false);
tag(eqMeta, 'Méta, mon lecteur de métadonnées. Une photo ne ment jamais sur sa date.'); tag(eqLoupe, 'La Loupe. Une photo volée finit toujours par se trahir.'); tag(eqArch, 'Le boîtier Archives. Ce qui a été publié ne disparaît jamais vraiment.');

/* ---------- Chaise gamer ---------- */
const chair = new THREE.Group(); scene.add(chair);
{ const base = new THREE.Group(); chair.add(base);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const leg = add(base, box(.3, .03, .05, M.metal, .01), Math.cos(a) * .15, .07, Math.sin(a) * .15); leg.rotation.y = -a; add(base, sph(.03, M.plastic, 12), Math.cos(a) * .3, .03, Math.sin(a) * .3); }
  add(base, cyl(.03, .03, .3, M.metal), 0, .23, 0); add(base, cyl(.05, .05, .1, M.plastic), 0, .36, 0); }
const seat = new THREE.Group(); chair.add(seat);
add(seat, box(.52, .09, .5, M.chair, .04), 0, .44, 0);
add(seat, box(.5, .74, .1, M.chair, .05), 0, .86, -.25).rotation.x = -.1;
add(seat, box(.16, .7, .102, M.chairAcc, .04), 0, .86, -.245).rotation.x = -.1;
add(seat, box(.2, .1, .08, M.chair, .03), 0, 1.15, -.19);
for (const x of [-.29, .29]) { add(seat, box(.05, .2, .05, M.metal), x, .55, -.05); add(seat, box(.08, .03, .26, M.chair, .012), x, .66, -.02); add(seat, box(.06, .08, .48, M.chairAcc, .03), x * .95, .5, 0); }
const CHAIR_IDLE = { x: 2.25, z: -1.12, r: .35 }, CHAIR_DESK = { x: 2.25, z: -1.55, r: Math.PI };
chair.position.set(CHAIR_IDLE.x, 0, CHAIR_IDLE.z); chair.rotation.y = CHAIR_IDLE.r;

/* ---------- Téléphone ---------- */
const phone = new THREE.Group();
add(phone, box(.075, .15, .009, M.black, .006), 0, 0, 0);
const phoneScr = add(phone, new THREE.Mesh(new THREE.PlaneGeometry(.068, .14), new THREE.MeshBasicMaterial({ color: '#9fd8ff', toneMapped: false })), 0, 0, .0051, false);
const phoneL = new THREE.PointLight('#9fd8ff', .35, .9, 2); phoneL.position.set(0, 0, .1); phone.add(phoneL);

/* ---------- Personnage (style cartoon 3D, personnalisable) ---------- */
const P = {}; // articulations
const body = new THREE.Group(); scene.add(body);
const mix = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
const gauss = (x, y, cx, cy, sx, sy) => Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));
const UP = new THREE.Vector3(0, 1, 0);
// Tête cartoon : sphère unité déformée (n = direction) -> position locale
function headPt(nx, ny, nz, fem) {
  let x = nx * .09, y = ny * .102, z = nz * .094;
  if (nz < 0) z *= 1.06;
  if (ny < -.2) { const k = -ny - .2; x *= 1 - k * (fem ? .42 : .34); z *= 1 - k * .08; }
  if (ny > .5) x *= 1 - (ny - .5) * .12;
  if (nz > 0) {
    const pf = nz * nz;
    x += nx * .006 * gauss(nx, ny, 0, -.3, .7, .2) * pf; // joues rondes
    z += .011 * gauss(nx, ny, 0, -.14, .085, .12) * pf; // petit nez
    z += .004 * gauss(nx, ny, 0, -.62, .22, .1) * pf; // menton
    z += .003 * gauss(nx, ny, 0, .26, .5, .08) * pf; // front
  }
  return [x, y, z];
}
function sculpt(geo, fem, inflate = 0) {
  const p = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const [x, y, z] = headPt(v.x, v.y, v.z, fem); p.setXYZ(i, x * (1 + inflate), y * (1 + inflate), z * (1 + inflate)); }
  geo.computeVertexNormals(); return geo;
}
// Calotte de cheveux épousant exactement le crâne (pas de trou près des oreilles)
function hairShell(fem, inflate, ok) {
  const g = new THREE.SphereGeometry(1, 96, 64), p = g.attributes.position, dirs = [], v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) dirs.push(ok(...v.fromBufferAttribute(p, i).normalize().toArray()));
  sculpt(g, fem, inflate);
  const idx = g.index.array, keep = [];
  for (let i = 0; i < idx.length; i += 3) { const n = dirs[idx[i]] + dirs[idx[i + 1]] + dirs[idx[i + 2]]; if (n >= 2) keep.push(idx[i], idx[i + 1], idx[i + 2]); }
  g.setIndex(keep); g.computeVertexNormals(); return g;
}
const hairOK = (nx, ny, nz) => ny > -.42 + (nz + 1) / 2 * .84 - (nz > .55 ? 0 : 0); // ligne des cheveux
// Texture du visage (UV sphère : face au centre u=0.25 -> x=256 ; y = theta/pi*512)
function faceTex(c) {
  return cv(1024, 512, (g, w, h) => {
    g.fillStyle = c.skin; g.fillRect(0, 0, w, h);
    const rad = (x, y, r, col) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
    for (const s of [-1, 1]) rad(256 + s * 78, 292, 48, c.fem ? 'rgba(235,105,105,.32)' : 'rgba(215,95,85,.2)');
    rad(256, 268, 22, 'rgba(255,255,255,.12)');
    // barbe
    const bc = mix(c.hairC, '#000', .15);
    const dots = (n, a, ok) => { for (let i = 0; i < n; i++) { const dx = (rnd() - .5) * 300, y = 270 + rnd() * 180; if (!ok(dx, y)) continue; g.fillStyle = bc; g.globalAlpha = a * (.5 + rnd() * .5); g.fillRect(256 + dx, y, 1.8, 2.8); } g.globalAlpha = 1; };
    const mouthHole = (dx, y) => !(Math.abs(dx) < 30 && y > 316 && y < 338);
    if (c.beard === 1) dots(30000, .55, (dx, y) => y > 300 + Math.abs(dx) * .12 && Math.abs(dx) < 138 - (y - 300) * .1 && mouthHole(dx, y) && !(Math.abs(dx) > 115 && y < 330));
    if (c.beard === 2) dots(70000, .85, (dx, y) => y > 286 + Math.abs(dx) * .1 && Math.abs(dx) < 145 - (y - 300) * .08 && mouthHole(dx, y) && !(Math.abs(dx) > 120 && y < 320));
    if (c.beard === 3) dots(40000, .9, (dx, y) => (y > 304 && y < 318 && Math.abs(dx) < 34) || (y > 338 && y < 395 && Math.abs(dx) < 30 - (y - 338) * .2) || (y > 316 && y < 345 && Math.abs(dx) > 26 && Math.abs(dx) < 36));
    // bouche souriante
    const lip = c.fem ? '#c9606a' : mix(c.skin, '#a0504c', .5);
    g.fillStyle = lip; g.beginPath(); g.moveTo(232, 324); g.quadraticCurveTo(256, 346, 280, 324); g.quadraticCurveTo(256, 332, 232, 324); g.fill();
    g.strokeStyle = 'rgba(70,25,20,.9)'; g.lineWidth = 3.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(228, 321); g.quadraticCurveTo(256, 334, 284, 321); g.stroke();
    if (c.fem) { g.fillStyle = mix(lip, '#000', .1); g.beginPath(); g.moveTo(236, 321); g.quadraticCurveTo(248, 314, 256, 318); g.quadraticCurveTo(264, 314, 276, 321); g.quadraticCurveTo(256, 324, 236, 321); g.fill(); }
    // narines
    g.fillStyle = 'rgba(90,40,30,.35)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(256 + s * 8, 292, 4, 2.5, 0, 0, 7); g.fill(); }
  });
}
function hairTex(c) {
  return cv(512, 256, (g, w, h) => {
    g.fillStyle = c.hairC; g.fillRect(0, 0, w, h);
    const d = mix(c.hairC, '#000', .35), l = mix(c.hairC, '#fff', .12);
    for (let i = 0; i < 700; i++) { const x = rnd() * w; g.strokeStyle = rnd() > .4 ? d : l; g.globalAlpha = .25 + rnd() * .3; g.lineWidth = 1 + rnd() * 2; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (rnd() - .5) * 20, h); g.stroke(); }
  });
}
function irisTex(col) {
  return cv(128, 128, (g, w, h) => { // rangées : haut = centre (pupille), bas = bord
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#050505'); gr.addColorStop(.42, '#050505'); gr.addColorStop(.46, mix(col, '#000', .4)); gr.addColorStop(.62, mix(col, '#fff', .25)); gr.addColorStop(.85, col); gr.addColorStop(.94, mix(col, '#000', .6)); gr.addColorStop(1, '#1a1a1a');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 80; i++) { const x = rnd() * w; g.strokeStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},.18)`; g.beginPath(); g.moveTo(x, h * .45); g.lineTo(x, h * .92); g.stroke(); }
  });
}
const denimC = cv(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.28)'; for (let i = -h; i < w; i += 3) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); } noise(g, w, h, .25); });
const knitC = cv(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) for (let y = 0; y < h; y += 8) { g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(x + 2, y + 4, 2, 4, .5, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + 6, y + 4, 2, 4, -.5, 0, 7); g.fill(); } });
const lathe = (pts, m, seg = 40) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m);
const tcyl = (r1, r2, h, m) => cyl(r1, r2, h, m, 28);
const PANTS = { jean: ['#3d5a86', denimC], noir: ['#24262e', denimC], beige: ['#c4ae88', fabricC], cargo: ['#5b6148', fabricC] };
let LOOK = { name: 'Alex', fem: 0, skin: '#e8b993', hair: 'court', hairC: '#16110e', beard: 3, glasses: 1, eyes: '#4a2e1c', top: 'bomber', topC: '#1c1d22', trim: '#5ef0a0', pants: 'noir', shoes: 'baskets' };

// Mèches : grosse mèche plate, courbée vers le crâne
const _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _m = new THREE.Matrix4();
function tuft(par, m, n, flow, len, r, fem, k = .985) {
  const g = new THREE.ConeGeometry(r, len, 14, 6); g.translate(0, len / 2, 0);
  const pa = g.attributes.position; for (let i = 0; i < pa.count; i++) { const y = pa.getY(i) / len; pa.setX(i, pa.getX(i) * 1.5); pa.setZ(i, pa.getZ(i) * .42 - y * y * len * .45); } g.computeVertexNormals();
  const t = new THREE.Mesh(g, m); const [x, y, z] = headPt(n.x, n.y, n.z, fem); t.position.set(x * k, y * k, z * k);
  _y.copy(flow).normalize(); _z.copy(n).addScaledVector(_y, -n.dot(_y)).normalize(); _x.crossVectors(_y, _z).normalize(); _m.makeBasis(_x, _y, _z); t.quaternion.setFromRotationMatrix(_m);
  par.add(t); return t;
}
const tang = (n, d, lift) => d.clone().projectOnPlane(n).normalize().addScaledVector(n, lift);
const rdir = () => { const v = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1); return v.lengthSq() > 1 || v.lengthSq() < .01 ? rdir() : v.normalize(); };
// Rideau de mèches (cheveux longs / carré)
function strands(par, m, L, curl, fem, from = .28, to = 1.72, N = 40) {
  const pos = [], idx = []; let vi = 0;
  for (let s = 0; s < N; s++) {
    const a = Math.PI * (from + (to - from) * (s + rnd() * .6) / N), Ls = (L + .03) * (.85 + rnd() * .2), w = .036 + rnd() * .012, seg = 10;
    const dir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)), tan = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a));
    for (let i = 0; i <= seg; i++) {
      const t = i / seg, y = .075 - t * Ls, base = y > -.03 ? .092 * Math.sqrt(Math.max(.18, 1 - (y / .108) ** 2)) : .086, rr = base + .014 + t * .028 - (curl ? Math.max(0, t - .7) * .09 : 0);
      const c = dir.clone().multiplyScalar(rr).setY(y), hw = w / 2 * (1 - t * .45);
      pos.push(c.x - tan.x * hw, c.y, c.z * 1.06 - tan.z * hw, c.x + tan.x * hw, c.y, c.z * 1.06 + tan.z * hw);
      if (i) idx.push(vi - 2, vi - 1, vi, vi - 1, vi + 1, vi); vi += 2;
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return add(par, new THREE.Mesh(g, m), 0, 0, 0);
}


/* ---------- Fusion des pièces (moins d'appels de dessin) ---------- */
const matKey = m => { const c = x => x && x.isColor ? x.getHexString() : ''; return [m.type, c(m.color), c(m.emissive), m.emissiveIntensity, m.roughness, m.metalness, m.map?.uuid, m.bumpMap?.uuid, m.bumpScale, m.side, m.transparent, m.opacity, m.sheen, c(m.sheenColor), m.clearcoat, m.toneMapped, m.depthWrite].join('/'); };
function mergeTree(root, keep) {
  const nodes = []; root.traverse(o => nodes.push(o));
  for (const node of nodes) {
    const groups = new Map();
    for (const m of node.children) {
      if (!m.isMesh || m.children.length || keep.has(m) || !m.visible || Array.isArray(m.material)) continue;
      const g = m.geometry, attrs = Object.keys(g.attributes).sort().join(',');
      if (!g.attributes.normal || !g.attributes.position) continue;
      const key = matKey(m.material) + '|' + attrs + '|' + (m.userData.say || '') + '|' + m.renderOrder;
      if (!groups.has(key)) groups.set(key, []); groups.get(key).push(m);
    }
    for (const list of groups.values()) {
      if (list.length < 2) continue;
      const geos = list.map(m => {
        m.updateMatrix(); let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
        for (const k of Object.keys(g.morphAttributes)) delete g.morphAttributes[k];
        g.applyMatrix4(m.matrix);
        if (m.matrix.determinant() < 0) for (const a of Object.values(g.attributes)) { const n = a.itemSize, arr = a.array; for (let i = 0; i < a.count; i += 3) for (let j = 0; j < n; j++) { const t = arr[(i + 1) * n + j]; arr[(i + 1) * n + j] = arr[(i + 2) * n + j]; arr[(i + 2) * n + j] = t; } }
        g.clearGroups(); return g;
      });
      const mg = mergeGeometries(geos, false); if (!mg) continue;
      const mm = new THREE.Mesh(mg, list[0].material);
      mm.castShadow = list.some(m => m.castShadow); mm.receiveShadow = list.some(m => m.receiveShadow);
      mm.userData = Object.assign({}, list[0].userData); mm.renderOrder = list[0].renderOrder;
      list.forEach(m => { node.remove(m); m.geometry.dispose(); }); node.add(mm);
    }
  }
}
function buildToon(c) {
  while (body.children.length) body.remove(body.children[0]);
  const fem = !!c.fem;
  const skinM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: tex(faceTex(c), [1, 1]), roughness: .62, sheen: .6, sheenColor: new THREE.Color(mix(c.skin, '#ff9a80', .4)), sheenRoughness: .5 });
  skinM.map.wrapS = skinM.map.wrapT = THREE.ClampToEdgeWrapping;
  const nailM = new THREE.MeshPhysicalMaterial({ color: mix(c.skin, '#fbe3dc', .55), roughness: .25, clearcoat: .6, clearcoatRoughness: .2 });
  const limbSkin = new THREE.MeshPhysicalMaterial({ color: c.skin, roughness: .62, sheen: .6, sheenColor: new THREE.Color(mix(c.skin, '#ff9a80', .4)), sheenRoughness: .5 });
  const isJ = c.top === 'bomber' || c.top === 'veste';
  const topM = new THREE.MeshPhysicalMaterial({ color: c.topC, roughness: c.top === 'bomber' ? .42 : .88, sheen: c.top === 'bomber' ? .3 : 1, sheenColor: new THREE.Color(mix(c.topC, '#fff', .4)), sheenRoughness: .5, bumpMap: tex(c.top === 'pull' ? knitC : fabricC, [5, 5], false), bumpScale: c.top === 'pull' ? 1.2 : .4, clearcoat: c.top === 'bomber' ? .6 : 0, clearcoatRoughness: .35 });
  const topD = topM.clone(); topD.color = new THREE.Color(mix(c.topC, '#000', .25));
  const trimM = c.trim ? std({ color: '#111', emissive: c.trim, emissiveIntensity: .9, roughness: .4 }) : std({ color: '#c9c9c9', metalness: .8, roughness: .3 });
  const teeM = new THREE.MeshPhysicalMaterial({ color: c.tee || '#f1efe9', roughness: .9, sheen: .6, sheenColor: new THREE.Color('#fff') });
  const [pc, pt] = PANTS[c.pants] || PANTS.jean;
  const pantsM = new THREE.MeshPhysicalMaterial({ color: pc, roughness: .8, sheen: .5, sheenColor: new THREE.Color(mix(pc, '#fff', .4)), bumpMap: tex(pt, [4, 4], false), bumpScale: .6 });
  const hairM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: tex(hairTex(c), [2, 1]), roughness: .55, specularIntensity: .5, sheen: .4, sheenColor: new THREE.Color(mix(c.hairC, '#fff', .35)), sheenRoughness: .35, side: THREE.DoubleSide });
  const shoeM = std({ color: c.shoes === 'bottes' ? '#4a2e1c' : c.shoes === 'noires' ? '#1b1c20' : '#f4f3ef', roughness: .5 });
  const soleM = std({ color: c.shoes === 'bottes' ? '#1a120c' : '#f8f8f6', roughness: .7 });

  const hips = new THREE.Group(); body.add(hips); P.hips = hips;
  const pelvis = add(hips, sph(.1, pantsM, 32), 0, 0, 0); pelvis.scale.set(fem ? 1.78 : 1.7, 1, 1.15);
  // ceinture
  add(hips, tcyl(fem ? .172 : .168, fem ? .172 : .168, .035, std({ color: '#2a1d16', roughness: .5 })), 0, .055, 0).scale.z = .74;
  add(hips, box(.04, .03, .02, std({ color: '#b9a06a', metalness: .8, roughness: .3 }), .005), 0, .055, .128, false);
  const spine = new THREE.Group(); hips.add(spine); spine.position.y = .06; P.spine = spine;
  const W = fem ? .93 : 1;
  const prof = [[0, -.02], [.168, -.02], [.172, .08], [.18, .2], [.198, .32], [.205, .39], [.18, .45], [.1, .5], [.05, .515], [0, .52]].map(([r, y]) => [r * W * (fem && y > .25 && y < .4 ? 1.03 : 1), y]);
  const open = c.top === 'bomber' || c.top === 'veste';
  if (open) {
    // t-shirt dessous + veste ouverte devant
    add(spine, lathe(prof.map(([r, y]) => [r * .965, y]), teeM), 0, 0, 0).scale.z = .7;
    const gap = .62, jp = prof.map(([r, y]) => [r * 1.045 + (y < .05 ? .012 : 0), y < .05 ? y - .045 : y + .004]);
    const jg = new THREE.LatheGeometry(jp.map(([r, y]) => new THREE.Vector2(r, y)), 48, gap / 2, Math.PI * 2 - gap);
    const jk = add(spine, new THREE.Mesh(jg, topM), 0, 0, 0); jk.scale.z = .72; topM.side = THREE.DoubleSide;
    // bords de la veste (zip ou boutonnière)
    for (const sd of [-1, 1]) {
      const pts = jp.slice(1, 7).map(([r, y]) => new THREE.Vector3(Math.sin(sd * gap / 2) * r, y, Math.cos(gap / 2) * r * .72));
      add(spine, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, c.top === 'bomber' ? .006 : .009, 8), c.top === 'bomber' ? trimM : topD), 0, 0, 0, false);
    }
    if (c.top === 'bomber') {
      add(spine, new THREE.Mesh(new THREE.TorusGeometry(.085, .022, 12, 32, Math.PI * 2 - .7), topD), 0, .47, -.012).rotation.set(Math.PI / 2 - .12, 0, Math.PI / 2 + .35);
      add(spine, tcyl(.172 * W * 1.04, .17 * W * 1.04, .05, topD), 0, -.04, 0).scale.z = .73;
      for (const sd of [-1, 1]) add(spine, box(.008, .07, .012, trimM), sd * .115, .1, .118, false).rotation.z = sd * .25;
      const lg = add(spine, new THREE.Mesh(new THREE.TorusGeometry(.016, .003, 6, 20), trimM), .11, .36, .14, false); add(spine, box(.003, .016, .003, trimM), .123, .346, .14, false).rotation.z = .7;
    } else {
      for (const sd of [-1, 1]) { const f = add(spine, box(.075, .1, .012, topM, .006), sd * .085, .45, .085, false); f.rotation.set(-.55, sd * .35, sd * .5); }
      for (const sd of [-1, 1]) { add(spine, box(.075, .07, .016, topD, .008), sd * .1, .33, .13, false); add(spine, box(.08, .026, .02, topM, .008), sd * .1, .37, .135, false); add(spine, sph(.006, std({ color: '#c9b48a', metalness: .6 })), sd * .1, .36, .147, false); }
    }
    add(spine, new THREE.Mesh(new THREE.TorusGeometry(.06, .009, 8, 28, Math.PI), teeM), 0, .495, .01, false).rotation.set(Math.PI / 2 + .25, 0, Math.PI);
  } else {
    const tm = add(spine, lathe(prof.map(([r, y]) => [r * 1.02, y - (y < .05 ? .03 : 0)]), topM), 0, 0, 0); tm.scale.z = .72;
    add(spine, tcyl(.175 * W, .175 * W, .05, topD), 0, -.035, 0).scale.z = .74;
    if (c.top === 'sweat') {
      const pk = add(spine, box(.22, .11, .03, topD, .025), 0, .12, .118, false); pk.rotation.x = -.06;
      const hood = add(spine, new THREE.Mesh(new THREE.TorusGeometry(.095, .05, 16, 32, Math.PI * 1.3), topD), 0, .48, -.045); hood.rotation.set(Math.PI / 2 + .35, 0, Math.PI * .85);
      add(spine, sph(.08, topD, 20), 0, .43, -.1).scale.set(1.3, .8, .7);
      for (const sd of [-1, 1]) { add(spine, cyl(.0055, .0055, .14, std({ color: '#f2f2f2', roughness: .7 })), sd * .035, .41, .135, false).rotation.x = .18; add(spine, cyl(.008, .006, .015, std({ color: '#ccc', metalness: .7 })), sd * .035, .338, .148, false); }
    } else {
      add(spine, new THREE.Mesh(new THREE.TorusGeometry(.066, .018, 12, 32), topD), 0, .5, .005).rotation.x = Math.PI / 2 + .15;
      for (let k = 0; k < 9; k++) add(spine, box(.006, .045, .01, topD), -.08 + k * .02, -.03, .128, false);
    }
  }
  if (fem) for (const sd of [-1, 1]) add(spine, sph(.058, open ? teeM : topM), sd * .062, .31, .085).scale.set(1, .85, .7);
  const neck = new THREE.Group(); spine.add(neck); neck.position.y = .47; P.neck = neck;
  add(neck, tcyl(.046, .052, .1, limbSkin), 0, .04, 0);
  const head = new THREE.Group(); neck.add(head); head.position.y = .07; P.head = head;
  const hd = new THREE.Group(); head.add(hd); hd.position.set(0, .115, .012); hd.scale.setScalar(fem ? 1.28 : 1.32);
  add(hd, new THREE.Mesh(sculpt(new THREE.SphereGeometry(1, 96, 72), fem), skinM));
  for (const s of [-1, 1]) { const ear = add(hd, sph(.02, limbSkin, 16), s * .087, -.005, -.006); ear.scale.set(.4, 1.1, .75); }
  // yeux
  const eyeW = new THREE.MeshPhysicalMaterial({ color: '#fbfaf7', roughness: .08, clearcoat: 1 });
  const irisM = new THREE.MeshPhysicalMaterial({ map: tex(irisTex(c.eyes), [1, 1]), roughness: .1, clearcoat: 1 });
  const lashM = std({ color: '#120c0a', roughness: .5 }), browM = std({ color: mix(c.hairC, '#000', .2), roughness: .7 });
  const lidM = limbSkin.clone(); lidM.color = new THREE.Color(mix(c.skin, '#7a4a3a', .12));
  for (const s of [-1, 1]) {
    const [x, y, z] = headPt(s * .37, .04, .93, fem);
    const e = new THREE.Group(); hd.add(e); e.position.set(x * .98, y, z - .011); e.rotation.y = s * .32;
    add(e, sph(.0195, eyeW, 28), 0, 0, 0, false);
    const ir = add(e, new THREE.Mesh(new THREE.SphereGeometry(.0198, 28, 10, 0, Math.PI * 2, 0, .62), irisM), 0, 0, 0, false); ir.rotation.order = 'YXZ'; ir.rotation.x = Math.PI / 2; ir.rotation.y = s * -.3;
    add(e, sph(.0034, new THREE.MeshBasicMaterial({ color: '#fff' }), 10), -.005, .006, .0185, false);
    const lid = add(e, new THREE.Mesh(new THREE.SphereGeometry(.0208, 24, 12, 0, Math.PI * 2, 0, Math.PI * .4), lidM), 0, 0, 0, false); lid.rotation.x = -.05; P['lid' + s] = lid;
    const lash = add(e, new THREE.Mesh(new THREE.TorusGeometry(.0205, fem ? .0022 : .0013, 6, 24, Math.PI), lashM), 0, .002, .003, false); lash.rotation.set(-.35, 0, 0);
    if (fem) for (let k = 0; k < 3; k++) { const l = add(e, box(.0016, .006, .001, lashM), s * (.009 + k * .0045), .016 - k * .0015, .011 - k * .002, false); l.rotation.z = -s * (.5 + k * .3); }
    // sourcil
    const pts = [-.018, -.006, .007, .019].map((dx, i) => { const nx = s * .37 + s * dx * 7.5, ny = .3 + [0, .05, .05, .0][i] - (fem ? .01 : 0); const [bx, by, bz] = headPt(nx, ny, Math.sqrt(Math.max(.05, 1 - nx * nx - ny * ny)), fem); return new THREE.Vector3(bx * 1.02, by, bz * 1.03 + .002); });
    add(hd, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, fem ? .0028 : .0045, 6), browM), 0, 0, 0, false);
  }
  if (c.glasses) {
    const gm = std({ color: '#151515', roughness: .3, metalness: .4 }), lens = new THREE.MeshPhysicalMaterial({ color: '#cfe0ea', transparent: true, opacity: .14, roughness: 0 });
    for (const s of [-1, 1]) { const [x, y, z] = headPt(s * .37, .04, .93, fem); const r = add(hd, new THREE.Mesh(new THREE.TorusGeometry(.03, .0028, 8, 32), gm), x, y, z + .016, false); r.rotation.y = s * .2; add(hd, new THREE.Mesh(new THREE.CircleGeometry(.029, 24), lens), x, y, z + .015, false).rotation.y = s * .2; const tm = add(hd, box(.003, .003, .09, gm), s * .085, y + .006, z - .03, false); tm.rotation.y = s * -.15; }
    const [, by, bz] = headPt(0, .06, 1, fem); add(hd, new THREE.Mesh(new THREE.TorusGeometry(.009, .0025, 6, 12, Math.PI), gm), 0, by - .002, bz + .008, false);
  }
  // cheveux
  const sty = c.hair;
  if (sty === 'rase') { const m = hairM.clone(); m.roughness = .9; m.map = tex(hairTex(c), [4, 2]); m.transparent = true; m.opacity = .92; add(hd, new THREE.Mesh(hairShell(fem, .012, (x, y, z) => hairOK(x, y, z) || (y > -.1 && z < .15) || (z < -.2 && y > -.6)), m), 0, 0, 0, false); }
  else {
    add(hd, new THREE.Mesh(hairShell(fem, .022, (x, y, z) => hairOK(x, y, z) || (y > -.12 && z < .15) || (z < -.2 && y > -.62)), hairM), 0, 0, 0, false);
    add(hd, new THREE.Mesh(hairShell(fem, .034, (x, y, z) => hairOK(x, y - .06, z)), hairM), 0, 0, 0, false);
    const N = sty === 'court' ? 60 : sty === 'meche' ? 50 : 0;
    for (let i = 0; i < N; i++) {
      const n = rdir(); if (!hairOK(n.x, n.y, n.z) || n.y < .05) { i--; continue; }
      const j = new THREE.Vector3((rnd() - .5) * .5, (rnd() - .5) * .3, (rnd() - .5) * .3);
      if (sty === 'court') tuft(hd, hairM, n, tang(n, new THREE.Vector3(0, .35, 1).add(j), .22 + rnd() * .18), .048 + rnd() * .02, .028 + rnd() * .008, fem, .985);
      else tuft(hd, hairM, n, tang(n, new THREE.Vector3(.45, .3, -1).add(j), .1 + (n.z > .4 ? .16 : 0)), .06 + rnd() * .025, .032 + rnd() * .008, fem, .985);
    }
    if (sty === 'boucles') { const cm = std({ color: c.hairC, roughness: .75, bumpMap: tex(fabricC, [2, 2], false), bumpScale: 1.2 }); for (let i = 0; i < 520; i++) { const n = rdir(); if (!hairOK(n.x, n.y, n.z) && !(n.y > -.2 && n.z < .3)) continue; const [x, y, z] = headPt(n.x, n.y, n.z, fem); const k = 1.08 + rnd() * .16; add(hd, sph(.011 + rnd() * .009, cm, 8), x * k, y * k + .004, z * k, false); } }
    if (sty !== 'court' && sty !== 'meche' && sty !== 'boucles') { // frange balayée
      for (let i = 0; i < 8; i++) { const a = -.6 + i * .16, n = new THREE.Vector3(a, .66, .74).normalize(); tuft(hd, hairM, n, tang(n, new THREE.Vector3(.8, -.6, 0), .12), .075 + rnd() * .02, .03, fem, .985); }
    }
    if (sty === 'long') strands(hd, hairM, .34, false, fem);
    if (sty === 'carre') strands(hd, hairM, .17, true, fem);
    if (sty === 'queue') { let y = .02, z = -.1; for (let i = 0; i < 6; i++) { const r = .045 - i * .006; add(hd, sph(r, hairM, 16), 0, y, z, false).scale.set(1, 1.3, 1); y -= .045; z -= .012 - i * .005; } add(hd, new THREE.Mesh(new THREE.TorusGeometry(.03, .008, 8, 20), std({ color: c.topC, roughness: .6 })), 0, .045, -.095, false).rotation.x = 1.2; }
    if (sty === 'chignon') { add(hd, sph(.05, hairM, 24), 0, .105, -.075, false); add(hd, new THREE.Mesh(new THREE.TorusGeometry(.038, .01, 8, 24), hairM), 0, .085, -.062, false).rotation.x = .9; }
  }
  // bras (manches amples)
  const sw = fem ? .185 : .2;
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); spine.add(sh); sh.position.set(s * sw, .41, 0); P['sh' + s] = sh;
    add(sh, sph(.074, topM, 24), 0, 0, 0).scale.set(1, .95, .92);
    add(sh, tcyl(.07, .061, .27, topM), 0, -.14, 0);
    const fold = add(sh, new THREE.Mesh(new THREE.TorusGeometry(.064, .006, 6, 24), topM), 0, -.24, 0, false); fold.rotation.set(Math.PI / 2 + .3, 0, 0);
    const el = new THREE.Group(); sh.add(el); el.position.y = -.29; P['el' + s] = el;
    add(el, sph(.062, topM, 20), 0, 0, 0);
    add(el, tcyl(.06, .054, .19, topM), 0, -.095, 0);
    const fold2 = add(el, new THREE.Mesh(new THREE.TorusGeometry(.057, .006, 6, 24), topM), 0, -.08, 0, false); fold2.rotation.set(Math.PI / 2 - .25, 0, 0);
    add(el, tcyl(.052, .05, .045, topD), 0, -.205, 0);
    if (c.top === 'bomber') add(el, tcyl(.0525, .0525, .007, trimM), 0, -.186, 0);
    const hand = new THREE.Group(); el.add(hand); hand.position.set(0, -.25, 0); hand.scale.setScalar(1.15); hand.rotation.y = -s * 1.35; P['hand' + s] = hand;
    // poignet, paume (dos bombé, coussinet), jointures
    add(hand, tcyl(.022, .026, .034, limbSkin), 0, .006, 0);
    const palm = add(hand, box(.064, .066, .026, limbSkin, .012), 0, -.038, 0); palm.scale.set(1, 1, 1);
    add(hand, sph(.03, limbSkin, 20), 0, -.042, .004).scale.set(1.02, 1.05, .42);
    add(hand, sph(.022, limbSkin, 16), .014 * -s, -.03, -.01).scale.set(1, 1.2, .45);
    const fing = [];
    const FD = [[-.022, .0094, .025, .017, .014], [-.0073, .0099, .028, .019, .015], [.0073, .0095, .026, .018, .014], [.0212, .0084, .021, .015, .012]];
    FD.forEach(([x, r, l1, l2, l3], f) => {
      const k0 = new THREE.Group(); hand.add(k0); k0.position.set(x * -s, -.068 + Math.abs(f - 1.3) * .003, .001); k0.rotation.z = (f - 1.5) * .025 * s;
      add(k0, sph(r * 1.05, limbSkin, 12), 0, 0, .004).scale.set(1, .8, .9);
      const segs = []; let par = k0;
      [l1, l2, l3].forEach((l, j) => {
        const g = new THREE.Group(); par.add(g); if (j) g.position.y = -[l1, l2][j - 1];
        const rr = r * (1 - j * .1); add(g, cap(rr, Math.max(.002, l - rr * .6), limbSkin), 0, -l / 2, 0);
        if (j === 2) add(g, sph(rr * .82, nailM, 10), 0, -l * .62, rr * .62, false).scale.set(.95, 1.25, .32);
        segs.push(g); par = g;
      });
      fing.push(segs);
    });
    const tb = new THREE.Group(); hand.add(tb); tb.position.set(.03 * -s, -.016, -.004); tb.rotation.set(.35, .5 * s, s * .62);
    add(tb, sph(.0125, limbSkin, 12), 0, 0, 0).scale.set(1, 1.3, .9);
    const t1 = new THREE.Group(); tb.add(t1); t1.position.y = -.012; add(t1, cap(.0105, .013, limbSkin), 0, -.012, 0);
    const t2 = new THREE.Group(); t1.add(t2); t2.position.y = -.024; add(t2, cap(.0098, .01, limbSkin), 0, -.01, 0);
    add(t2, sph(.0082, nailM, 10), 0, -.013, .0065, false).scale.set(1, 1.2, .32);
    P['fing' + s] = fing; P['thumb' + s] = [tb, t1, t2];
  }
  // jambes (pantalon ample, ourlet, poches)
  const seamM = std({ color: mix(pc, '#e0b060', .35), roughness: .8 });
  for (const s of [-1, 1]) {
    const hp = new THREE.Group(); hips.add(hp); hp.position.set(s * (fem ? .1 : .095), -.04, 0); P['hp' + s] = hp;
    add(hp, tcyl(fem ? .094 : .092, .072, .38, pantsM), 0, -.19, 0);
    if (c.pants === 'cargo') add(hp, box(.03, .09, .07, pantsM, .012), s * .085, -.25, 0);
    else add(hp, box(.004, .3, .006, seamM), s * .088, -.22, 0, false);
    const kn0 = new THREE.Group(); hp.add(kn0); kn0.position.y = -.38; P['kn' + s] = kn0;
    add(kn0, sph(.072, pantsM, 20), 0, 0, 0);
    const kn = new THREE.Group(); kn0.add(kn); kn.position.y = .05;
    add(kn, tcyl(.07, .066, .33, pantsM), 0, -.2, 0);
    add(kn, tcyl(.07, .07, .035, pantsM), 0, -.345, 0);
    if (c.shoes === 'bottes') { add(kn, tcyl(.058, .062, .1, shoeM), 0, -.37, 0); add(kn, box(.112, .085, .25, shoeM, .038), 0, -.425, .045); add(kn, box(.118, .028, .26, soleM, .01), 0, -.463, .045); }
    else {
      const toe = add(kn, sph(.06, shoeM, 20), 0, -.43, .12); toe.scale.set(1, .72, 1.05);
      add(kn, box(.12, .085, .2, shoeM, .04), 0, -.418, .02);
      add(kn, box(.128, .034, .29, soleM, .014), 0, -.462, .05);
      const lc = c.shoes === 'noires' ? '#f2f2f2' : '#cfcfcf'; for (let k = 0; k < 4; k++) add(kn, box(.055, .006, .009, std({ color: lc, roughness: .6 })), 0, -.37 - k * .008, .085 - k * .02, false).rotation.x = .55;
      for (const sd of [-1, 1]) add(kn, box(.004, .03, .1, std({ color: c.shoes === 'noires' ? '#fff' : mix(c.topC, '#999', .3), roughness: .6 })), sd * .061, -.425, .04, false);
    }
  }
  P.hand1.add(phone); phone.position.set(-.004, -.07, -.026); phone.rotation.set(-1.3, 0, -.2); phone.scale.setScalar(1 / 1.15);
  body.scale.setScalar(fem ? .965 : 1);
  body.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  head.traverse(o => { if (o.isMesh) o.castShadow = false; }); neck.traverse(o => { if (o.isMesh) o.castShadow = false; });
  lite(body); mergeTree(body, new Set([P.lid1, P['lid-1']]));
}
/* ---------- Personnage low-poly ---------- */
function buildLow(c) {
  while (body.children.length) body.remove(body.children[0]);
  const fem = !!c.fem;
  const F = (col, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: col, flatShading: true, roughness: .82 }, o));
  const ico = (r, m, d = 0) => new THREE.Mesh(new THREE.IcosahedronGeometry(r, d), m);
  const lc = (r1, r2, h, m, s = 7) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, s), m);
  const skin = F(c.skin), skinD = F(mix(c.skin, '#5a2a1a', .18));
  const hairM = F(c.hairC, { roughness: .7 }), hairL = F(mix(c.hairC, '#fff', .14), { roughness: .7 });
  const topM = F(c.topC, { roughness: c.top === 'bomber' ? .5 : .85 }), topD = F(mix(c.topC, '#000', .28));
  const tee = F(c.tee || '#f1efe9'), [pc] = PANTS[c.pants] || PANTS.jean, pants = F(pc), pantsD = F(mix(pc, '#000', .25));
  const trim = c.trim ? F('#111', { emissive: c.trim, emissiveIntensity: .9 }) : F('#bdbdbd', { metalness: .7, roughness: .35 });
  const shoe = F(c.shoes === 'bottes' ? '#4a2e1c' : c.shoes === 'noires' ? '#1b1c20' : '#f4f3ef'), sole = F(c.shoes === 'bottes' ? '#1a120c' : '#e9e7e2');
  const dark = F('#1a1210', { roughness: .4 });

  const hips = new THREE.Group(); body.add(hips); P.hips = hips;
  add(hips, lc(fem ? .17 : .16, fem ? .165 : .155, .16, pants, 7), 0, -.01, 0).scale.z = .72;
  const spine = new THREE.Group(); hips.add(spine); spine.position.y = .06; P.spine = spine;
  const t1 = add(spine, lc(fem ? .145 : .16, fem ? .158 : .162, .22, topM, 7), 0, .1, 0); t1.scale.z = .7;
  const t2 = add(spine, lc(fem ? .16 : .19, fem ? .145 : .16, .24, topM, 7), 0, .32, 0); t2.scale.z = .7;
  add(spine, lc(.11, fem ? .16 : .19, .06, topM, 7), 0, .47, 0).scale.z = .7;
  add(spine, lc(fem ? .158 : .165, fem ? .158 : .165, .045, topD, 7), 0, .0, 0).scale.z = .72;
  if (fem) for (const s of [-1, 1]) add(spine, ico(.055, topM), s * .06, .3, .075).scale.set(1, .85, .7);
  if (c.top === 'bomber' || c.top === 'veste') {
    add(spine, box(.1, .44, .02, tee), 0, .25, fem ? .118 : .122, false);
    for (const s of [-1, 1]) add(spine, box(.012, .45, .014, trim), s * .055, .25, fem ? .124 : .128, false);
    const col = add(spine, new THREE.Mesh(new THREE.TorusGeometry(.08, .022, 4, 8, Math.PI * 1.3), topD), 0, .49, -.005); col.rotation.set(Math.PI / 2 - .2, 0, Math.PI * .85);
    if (c.top === 'veste') for (const s of [-1, 1]) add(spine, box(.07, .06, .016, topD), s * .1, .34, .11, false);
    else { for (const s of [-1, 1]) add(spine, box(.01, .07, .01, trim), s * .1, .1, .112, false).rotation.z = s * .3; add(spine, new THREE.Mesh(new THREE.TorusGeometry(.016, .004, 3, 6), trim), .1, .36, .114, false); }
  } else if (c.top === 'sweat') {
    add(spine, box(.24, .1, .025, topD), 0, .13, .112, false);
    const hood = add(spine, new THREE.Mesh(new THREE.TorusGeometry(.1, .048, 4, 9, Math.PI * 1.25), topD), 0, .49, -.04); hood.rotation.set(Math.PI / 2 + .3, 0, Math.PI * .87);
    for (const s of [-1, 1]) add(spine, box(.008, .13, .008, F('#f2f2f2')), s * .035, .42, .118, false);
  } else add(spine, new THREE.Mesh(new THREE.TorusGeometry(.068, .02, 4, 8), topD), 0, .5, .005).rotation.x = Math.PI / 2;

  const neck = new THREE.Group(); spine.add(neck); neck.position.y = .47; P.neck = neck;
  add(neck, lc(.048, .054, .1, skinD, 6), 0, .04, 0);
  const head = new THREE.Group(); neck.add(head); head.position.y = .07; P.head = head;
  const hd = new THREE.Group(); head.add(hd); hd.position.set(0, .11, .01); hd.scale.setScalar(fem ? 1.16 : 1.2);
  const hg = new THREE.IcosahedronGeometry(1, 2); { const p = hg.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y < -.2) { const k = -y - .2; x *= 1 - k * (fem ? .45 : .38); } p.setXYZ(i, x * .09, y * .104, z * (z < 0 ? .1 : .094)); } hg.computeVertexNormals(); }
  add(hd, new THREE.Mesh(hg, skin), 0, 0, 0, false);
  for (const s of [-1, 1]) add(hd, ico(.02, skinD), s * .088, -.005, -.006, false).scale.set(.45, 1.1, .8);
  // visage
  const eyeM = F(mix(c.eyes, '#000', .45), { roughness: .25 }), hi = new THREE.MeshBasicMaterial({ color: '#fff' });
  for (const s of [-1, 1]) {
    const e = add(hd, new THREE.Mesh(new THREE.SphereGeometry(1, 7, 5), eyeM), s * .034, .006, .088, false); e.scale.set(.0105, fem ? .016 : .014, .006);
    add(hd, new THREE.Mesh(new THREE.TetrahedronGeometry(.0035), hi), s * .034 - .004, .012, .094, false);
    const br = add(hd, box(.03, .007, .008, hairM), s * .035, .036 + (fem ? .002 : 0), .09, false); br.rotation.z = s * (fem ? -.12 : -.06); P['lid' + s] = null;
    if (fem) add(hd, box(.006, .006, .004, dark), s * .047, .018, .088, false).rotation.z = s * -.6;
    add(hd, new THREE.Mesh(new THREE.CircleGeometry(.014, 6), F(fem ? '#ee8f8f' : mix(c.skin, '#d06050', .35))), s * .055, -.022, .081, false).rotation.y = s * .45;
  }
  P.lid1 = P['lid-1'] = null;
  const nose = add(hd, new THREE.Mesh(new THREE.ConeGeometry(.012, .026, 4), skinD), 0, -.012, .098, false); nose.rotation.x = Math.PI / 2;
  const smile = add(hd, new THREE.Mesh(new THREE.TorusGeometry(.017, .0032, 3, 6, Math.PI), fem ? F('#7a2a30') : dark), 0, -.034, .088, false); smile.rotation.z = Math.PI;
  if (c.beard) {
    const bm = hairM;
    if (c.beard === 3) { add(hd, new THREE.Mesh(new THREE.ConeGeometry(.018, .035, 5), bm), 0, -.083, .07, false).rotation.x = Math.PI + .5; add(hd, box(.04, .008, .012, bm), 0, -.026, .094, false); }
    else { const bg = new THREE.SphereGeometry(1, 9, 6, Math.PI * .05, Math.PI * .9, Math.PI * .55, Math.PI * .38); const b = add(hd, new THREE.Mesh(bg, bm), 0, 0, 0, false); b.scale.set(.093, .108, .1 + (c.beard === 2 ? .012 : 0)); b.rotation.y = Math.PI; b.rotation.x = .05; add(hd, box(.042, .009, .012, bm), 0, -.026, .094, false); }
  }
  if (c.glasses) { const gm = F('#121212', { roughness: .3 }); for (const s of [-1, 1]) { const r = add(hd, new THREE.Mesh(new THREE.TorusGeometry(.024, .0035, 3, 6), gm), s * .035, .006, .099, false); r.rotation.z = Math.PI / 6; add(hd, box(.004, .004, .085, gm), s * .085, .012, .06, false); } add(hd, box(.018, .004, .004, gm), 0, .012, .1, false); }
  // cheveux
  const sty = c.hair;
  const shell = (th, inf, m = hairM) => { const g = new THREE.SphereGeometry(1, 9, 6, 0, Math.PI * 2, 0, th); const sh = add(hd, new THREE.Mesh(g, m), 0, 0, 0, false); sh.scale.set(.09 * inf, .104 * inf, .1 * inf); return sh; };
  const chunk = (m, x, y, z, rx, rz, r, h, sides = 4) => { const k = add(hd, new THREE.Mesh(new THREE.ConeGeometry(r, h, sides), m), x, y, z, false); k.rotation.set(rx, 0, rz); return k; };
  if (sty === 'rase') shell(Math.PI * .55, 1.02).rotation.x = -.4;
  else {
    shell(Math.PI * .58, 1.1).rotation.x = -.45;
    const bk = new THREE.SphereGeometry(1, 9, 6, Math.PI * .1, Math.PI * .8, Math.PI * .3, Math.PI * .45); const b = add(hd, new THREE.Mesh(bk, hairM), 0, 0, 0, false); b.scale.set(.096, .108, .106); b.rotation.y = Math.PI;
    if (sty === 'court') for (let i = 0; i < 9; i++) { const a = -1 + i * .25; chunk(i % 2 ? hairL : hairM, a * .06, .1 + Math.cos(a) * .012, .035 - Math.abs(a) * .02, -.35 - rnd() * .3, -a * .5, .028, .07 + rnd() * .02); }
    if (sty === 'meche') { for (let i = 0; i < 5; i++) chunk(i % 2 ? hairL : hairM, -.03 + i * .018, .105, .05 - i * .012, -.9, -.9 + i * .1, .035, .1); }
    if (sty === 'boucles') for (let i = 0; i < 46; i++) { const th = rnd() * Math.PI * .55, ph = rnd() * Math.PI * 2, nx = Math.sin(th) * Math.cos(ph), ny = Math.cos(th), nz = Math.sin(th) * Math.sin(ph); if (nz > .45 && ny < .5) continue; add(hd, ico(.024 + rnd() * .01, i % 3 ? hairM : hairL), nx * .1, ny * .115, nz * .11, false).rotation.set(rnd() * 3, rnd() * 3, 0); }
    if (/long|carre|queue|chignon/.test(sty)) for (let i = 0; i < 4; i++) { const f = add(hd, box(.036, .034, .02, i % 2 ? hairL : hairM), -.045 + i * .03, .068 - Math.abs(i - 1.5) * .004, .082 - Math.abs(i - 1.5) * .008, false); f.rotation.set(-.35, (i - 1.5) * -.25, (i - 1.5) * .12); }
    if (sty === 'long' || sty === 'carre') { const L = sty === 'long' ? .3 : .15; const cg = new THREE.CylinderGeometry(.1, sty === 'long' ? .125 : .11, L, 9, 2, true, Math.PI * .3, Math.PI * 1.4); const cu = add(hd, new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ color: c.hairC, flatShading: true, roughness: .7, side: THREE.DoubleSide })), 0, .05 - L / 2, -.01, false); cu.scale.z = 1.05; }
    if (sty === 'queue') { let y = .03, z = -.11; for (let i = 0; i < 4; i++) { add(hd, ico(.042 - i * .007, i % 2 ? hairL : hairM), 0, y, z, false).scale.set(1, 1.3, 1); y -= .05; z -= .006; } add(hd, new THREE.Mesh(new THREE.TorusGeometry(.028, .008, 3, 6), F(c.topC)), 0, .05, -.1, false).rotation.x = 1.2; }
    if (sty === 'chignon') add(hd, ico(.05, hairM, 1), 0, .11, -.07, false);
  }
  // casque autour du cou
  const hsM = F('#141519', { roughness: .4 });
  const hs = add(neck, new THREE.Mesh(new THREE.TorusGeometry(.1, .012, 3, 10, Math.PI), hsM), 0, 0, -.03, false); hs.rotation.set(-1.25, 0, 0);
  for (const s of [-1, 1]) add(neck, lc(.042, .042, .032, hsM, 6), s * .1, .01, .02, false).rotation.z = Math.PI / 2;
  // bras
  const sw = fem ? .18 : .2;
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); spine.add(sh); sh.position.set(s * sw, .44, 0); P['sh' + s] = sh;
    add(sh, ico(.066, topM), 0, 0, 0);
    add(sh, lc(.06, .052, .27, topM, 6), 0, -.14, 0);
    const el = new THREE.Group(); sh.add(el); el.position.y = -.29; P['el' + s] = el;
    add(el, ico(.054, topM), 0, 0, 0);
    add(el, lc(.052, .047, .2, topM, 6), 0, -.1, 0);
    add(el, lc(.05, .05, .04, topD, 6), 0, -.215, 0);
    const hand = new THREE.Group(); el.add(hand); hand.position.set(0, -.25, 0); P['hand' + s] = hand;
    add(hand, box(.06, .085, .035, skin), 0, -.03, 0);
    add(hand, box(.06, .03, .034, skinD), 0, -.085, .008).rotation.x = .4;
    add(hand, box(.02, .045, .02, skin), .035 * -s, -.03, .015).rotation.z = s * .5;
  }
  // jambes
  for (const s of [-1, 1]) {
    const hp = new THREE.Group(); hips.add(hp); hp.position.set(s * (fem ? .095 : .09), -.04, 0); P['hp' + s] = hp;
    add(hp, lc(fem ? .082 : .08, .066, .44, pants, 6), 0, -.22, 0);
    const kn = new THREE.Group(); hp.add(kn); kn.position.y = -.44; P['kn' + s] = kn;
    add(kn, ico(.066, pants), 0, 0, 0);
    add(kn, lc(.063, .057, .36, pants, 6), 0, -.19, 0);
    add(kn, lc(.06, .06, .03, pantsD, 6), 0, -.36, 0);
    if (c.shoes === 'bottes') add(kn, lc(.058, .062, .12, shoe, 6), 0, -.35, 0);
    add(kn, box(.115, .08, .26, shoe), 0, -.42, .05); add(kn, box(.12, .03, .27, sole), 0, -.457, .05);
    if (c.shoes !== 'bottes') add(kn, box(.05, .012, .09, F(c.shoes === 'noires' ? '#fff' : '#d0d0d0')), 0, -.378, .09, false).rotation.x = .3;
  }
  P.hand1.add(phone); phone.position.set(-.02, -.07, .04); phone.rotation.set(-1.3, 0, -.2); phone.scale.setScalar(1);
  body.scale.setScalar(fem ? .965 : 1);
  body.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  head.traverse(o => { if (o.isMesh) o.castShadow = false; });
}
function buildChar(c) { (c.style === 'low' ? buildLow : buildToon)(c); }
buildChar(LOOK);

// Poses : valeurs des articulations
const POSES = {
  stand: { c1: .22, c_1: .22, w1: 0, w_1: 0, y: .82, sp: 0, hd: 0, s1: [.05, .1], s_1: [.05, -.1], e1: -.25, e_1: -.25, h1: 0, h_1: 0, k1: .02, k_1: .02 },
  sit: { c1: .3, c_1: .3, w1: 0, w_1: 0, y: .52, sp: -.05, hd: .05, s1: [-.2, -.1], s_1: [-.2, .1], e1: -1.1, e_1: -1.1, h1: -1.5, h_1: -1.5, k1: 1.45, k_1: 1.45 },
  couch: { c1: .8, c_1: .3, w1: 0, w_1: 0, y: .58, sp: -.18, hd: .42, s1: [-.55, -.25], s_1: [-.45, .35], e1: -1.55, e_1: -1.5, h1: -1.35, h_1: -1.42, k1: 1.25, k_1: 1.4 },
  desk: { c1: .25, c_1: .25, w1: -1.7, w_1: -1.7, y: .52, sp: .1, hd: .1, s1: [-.75, -.18], s_1: [-.75, .18], e1: -.95, e_1: -.95, h1: -1.45, h_1: -1.45, k1: 1.25, k_1: 1.55 }
};
const cur = JSON.parse(JSON.stringify(POSES.couch)); let target = POSES.couch, walkAmt = 0, walkPh = 0, blend = 5;
function applyPose(dt, t) {
  const k = 1 - Math.exp(-blend * dt);
  for (const key in target) { if (Array.isArray(target[key])) { cur[key][0] += (target[key][0] - cur[key][0]) * k; cur[key][1] += (target[key][1] - cur[key][1]) * k; } else cur[key] += (target[key] - cur[key]) * k; }
  const w = walkAmt, s = Math.sin(walkPh), c = Math.cos(walkPh);
  const breathe = Math.sin(t * 1.6) * .012;
  P.hips.position.y = cur.y + w * Math.abs(c) * .035 - w * .02;
  P.hips.rotation.y = w * s * .08;
  P.spine.rotation.x = cur.sp + w * .06 + breathe; P.spine.rotation.y = -w * s * .1;
  P.neck.rotation.x = cur.hd * .4 - w * .04; P.head.rotation.x = cur.hd * .6;
  P.sh1.rotation.x = cur.s1[0] + w * -s * .55; P.sh1.rotation.z = cur.s1[1];
  P['sh-1'].rotation.x = cur.s_1[0] + w * s * .55; P['sh-1'].rotation.z = cur.s_1[1];
  P.el1.rotation.x = cur.e1 - w * (.25 + Math.max(0, s) * .3); P['el-1'].rotation.x = cur.e_1 - w * (.25 + Math.max(0, -s) * .3);
  for (const sd of [1, -1]) { const F = P['fing' + sd], T = P['thumb' + sd]; if (!F) continue; const base = (sd === 1 ? cur.c1 : cur.c_1) + w * .15, typing = target === POSES.desk && camMode !== 'creator';
    F.forEach((sg, f) => { const tp = typing ? Math.max(0, Math.sin(t * 11 + f * 2.1 + sd)) ** 4 * .35 : 0, cv = Math.min(1.25, base * (1 + f * .07) + tp); sg[0].rotation.x = cv * .95; sg[1].rotation.x = cv * 1.15; sg[2].rotation.x = cv * .8; });
    P['hand' + sd].rotation.y = -sd * 1.35 + sd * (sd === 1 ? cur.w1 : cur.w_1);
    T[1].rotation.x = base * .45; T[2].rotation.x = base * .6; T[0].rotation.y = .5 * sd - base * .25 * sd; }
  P.hp1.rotation.x = cur.h1 + w * s * .55; P['hp-1'].rotation.x = cur.h_1 - w * s * .55;
  P.kn1.rotation.x = cur.k1 + w * Math.max(0, Math.sin(walkPh + 1.6)) * 1.0; P['kn-1'].rotation.x = cur.k_1 + w * Math.max(0, Math.sin(walkPh + 1.6 + Math.PI)) * 1.0;
}
// placement initial : sur le canapé
const COUCH_SEAT = new THREE.Vector3(-1.7, 0, -1.72);
body.position.copy(COUCH_SEAT); body.rotation.y = 0;

/* ---------- Écran du PC (texture) ---------- */
let scrState = 'off', notifyOn = false;
function drawScreen(t) {
  const g = scrC.getContext('2d'), w = 1024, h = 576;
  if (scrState === 'off') { g.fillStyle = '#05070a'; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, 'rgba(255,255,255,.05)'); gr.addColorStop(.5, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); scrT.needsUpdate = true; return; }
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#0f3a4a'); gr.addColorStop(.55, '#1c2547'); gr.addColorStop(1, '#5b2b45'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) { const r = g.createRadialGradient(150 + i * 160, 380 - i * 30, 0, 150 + i * 160, 380 - i * 30, 140); r.addColorStop(0, `rgba(${i % 2 ? '255,120,90' : '90,200,220'},.25)`); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); }
  g.fillStyle = 'rgba(8,12,18,.65)'; g.fillRect(0, 0, w, 30); g.fillStyle = '#ffd2c8'; g.font = '600 18px Outfit, sans-serif'; g.fillText('PistesOS', 16, 21);
  g.fillStyle = 'rgba(255,255,255,.16)'; roundRect(g, w / 2 - 170, h - 74, 340, 60, 18); g.fill();
  ['#ff6b57', '#7a5ac9', '#e0a52a', '#1f7a8c'].forEach((c, i) => { g.fillStyle = c; roundRect(g, w / 2 - 150 + i * 80, h - 64, 44, 40, 10); g.fill(); });
  if (scrState === 'mail') {
    const p = .5 + .5 * Math.sin(t * 4);
    g.fillStyle = 'rgba(10,16,22,.78)'; roundRect(g, w / 2 - 220, 150, 440, 200, 22); g.fill();
    g.fillStyle = '#fbf7f2'; roundRect(g, w / 2 - 60, 180, 120, 82, 10); g.fill();
    g.strokeStyle = '#ff6b57'; g.lineWidth = 8; g.beginPath(); g.moveTo(w / 2 - 56, 186); g.lineTo(w / 2, 228); g.lineTo(w / 2 + 56, 186); g.stroke();
    g.fillStyle = `rgba(255,107,87,${.6 + p * .4})`; g.beginPath(); g.arc(w / 2 + 62, 182, 18, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = '700 30px Outfit, sans-serif'; g.textAlign = 'center'; g.fillText('Nouveau message', w / 2, 310); g.textAlign = 'start';
  }
  scrT.needsUpdate = true;
}
function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

/* ---------- Post-traitement ---------- */
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), .55, .5, .82); composer.addPass(bloom);
composer.addPass(new OutputPass());
const grain = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, t: { value: 0 }, fade: { value: 0 } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform sampler2D tDiffuse;uniform float t;uniform float fade;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453);}void main(){vec4 c=texture2D(tDiffuse,vUv);vec2 d=vUv-.5;float v=smoothstep(.85,.25,length(d*vec2(1.1,1.)));c.rgb*=mix(.55,1.,v);c.rgb+=(h(vUv*vec2(913.,577.))-.5)*.045;c.rgb=mix(c.rgb,vec3(0.),fade);gl_FragColor=c;}'
});
composer.addPass(grain);

/* ---------- Mode léger (téléphones) ---------- */
function lite(root) {
  if (!LOW) return;
  root.traverse(o => {
    if (!o.isMesh || !o.material || !o.material.isMeshPhysicalMaterial) return;
    const m = o.material, n = new THREE.MeshStandardMaterial({ color: m.color, map: m.map, roughness: m.roughness, metalness: m.metalness, bumpMap: m.bumpMap, bumpScale: m.bumpScale, emissive: m.emissive, emissiveIntensity: m.emissiveIntensity, emissiveMap: m.emissiveMap, side: m.side, transparent: m.transparent, opacity: m.opacity, depthWrite: m.depthWrite });
    o.material = n;
  });
}
if (LOW) { [towerL, ledL, phoneL].forEach(l => l.parent && l.parent.remove(l)); lite(scene); }

/* ---------- Fusion du décor ---------- */
{ const keep = new Set([metaLed, ...archLeds, phoneScr]); mergeTree(scene, keep); }

/* ---------- Caméra ---------- */
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), camPosT = new THREE.Vector3(), camLookT = new THREE.Vector3();
let camMode = 'idle', camSmooth = 2.2, fovT = 48;
function idleView() { const a = camera.aspect; if (a < .9) { camPosT.set(-.2, 1.9, 5.9); camLookT.set(.1, 1.0, -1.4); fovT = 66; } else { camPosT.set(.2, 1.7, 4.3); camLookT.set(-.05, 1.0, -1.3); fovT = a < 1.4 ? 56 : 46; } }
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); if (camMode === 'idle') idleView(); }
addEventListener('resize', resize); resize(); idleView(); camPos.copy(camPosT); camLook.copy(camLookT); camera.fov = fovT;

/* ---------- Tweens ---------- */
const tweens = [];
const tw = (dur, fn) => new Promise(r => tweens.push({ t: 0, dur, fn, r }));
const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const lerpA = (a, b, k) => { let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; return a + d * k; };
async function walkTo(pts, speed = 1.25) {
  target = POSES.stand; walkAmt = 0;
  for (const [x, z] of pts) {
    const sx = body.position.x, sz = body.position.z, dx = x - sx, dz = z - sz, dist = Math.hypot(dx, dz); if (dist < .01) continue;
    const r0 = body.rotation.y, r1 = Math.atan2(dx, dz);
    await tw(.28, k => { body.rotation.y = lerpA(r0, r1, ease(k)); walkAmt = Math.max(walkAmt, k * .6); });
    await tw(dist / speed, k => { body.position.x = sx + dx * k; body.position.z = sz + dz * k; walkAmt = Math.min(1, walkAmt + .05); walkPh = (sx === body.position.x && sz === body.position.z) ? walkPh : walkPh; });
  }
  await tw(.3, k => { walkAmt = 1 - k; });
}
let stepAcc = 0;
async function turnTo(r1, d = .4) { const r0 = body.rotation.y; await tw(d, k => body.rotation.y = lerpA(r0, r1, ease(k))); }

let busy = false, crRot = 0, crView = 'body', crDrag = null;
const Room = {
  onSay: null, onMonitor: null, onStep: null,
  async toDesk() {
    if (busy) return; busy = true; camMode = 'follow';
    target = POSES.stand; blend = 4;
    await tw(.9, k => { body.position.z = COUCH_SEAT.z + ease(k) * .55; });
    await walkTo([[-1.0, -.95], [1.55, -.6], [2.25, -.62]]);
    await turnTo(0, .45);
    // s'asseoir sur la chaise tournée vers la pièce
    const cx = chair.position.x, cz = chair.position.z, cr = chair.rotation.y;
    target = POSES.sit; blend = 4;
    await Promise.all([tw(.9, k => { body.position.z = -.62 + (cz + .02 - -.62) * ease(k); }), tw(.6, k => { chair.rotation.y = lerpA(cr, 0, ease(k)); })]);
    camMode = 'shoulder';
    target = POSES.desk; blend = 3;
    await tw(1.1, k => { const e = ease(k); const r = lerpA(0, Math.PI, e); chair.rotation.y = r; body.rotation.y = r; chair.position.z = cz + (CHAIR_DESK.z - cz) * e; body.position.z = chair.position.z + .02 * Math.cos(r); body.position.x = cx; });
    busy = false;
  },
  async zoomScreen() { camMode = 'screen'; await tw(1.3, () => {}); await tw(.35, k => grain.uniforms.fade.value = k); },
  async unzoom() { camMode = 'shoulder'; await tw(.4, k => grain.uniforms.fade.value = 1 - k); await tw(.9, () => {}); },
  async toCouch() {
    if (busy) return; busy = true; camMode = 'follow';
    const cz = chair.position.z;
    target = POSES.sit; blend = 3;
    await tw(1.0, k => { const e = ease(k); const r = lerpA(Math.PI, 0, e); chair.rotation.y = r; body.rotation.y = r; chair.position.z = cz + (CHAIR_IDLE.z - cz) * e; body.position.z = chair.position.z + .02 * Math.cos(r); });
    target = POSES.stand; blend = 4;
    await tw(.8, k => { body.position.z = CHAIR_IDLE.z + ease(k) * .5; });
    const cr = chair.rotation.y; tw(.8, k => chair.rotation.y = lerpA(cr, CHAIR_IDLE.r, ease(k)));
    await walkTo([[1.55, -.6], [-1.0, -.95], [COUCH_SEAT.x, COUCH_SEAT.z + .55]]);
    await turnTo(0, .4);
    target = POSES.couch; blend = 3;
    await tw(1.0, k => { body.position.z = COUCH_SEAT.z + .55 * (1 - ease(k)); });
    camMode = 'idle'; idleView(); busy = false;
  },
  placeDesk() { chair.position.set(CHAIR_DESK.x, 0, CHAIR_DESK.z); chair.rotation.y = Math.PI; body.position.set(CHAIR_DESK.x, 0, CHAIR_DESK.z - .02); body.rotation.y = Math.PI; target = POSES.desk; Object.assign(cur, JSON.parse(JSON.stringify(POSES.desk))); camMode = 'screen'; phone.visible = false; },
  setScreen(s) { scrState = s; },
  pause(on) { paused = !!on; if (!on) { last = performance.now(); } },
  setNotify(on) { notifyOn = on; },
  setTime(h, m) { drawClock(h, m); },
  setEquip(list) { eqMeta.visible = list.includes('meta'); eqLoupe.visible = list.includes('loupe'); eqArch.visible = list.includes('arch'); },
  setLook(c) { LOOK = Object.assign({}, LOOK, c); buildChar(LOOK); },
  creator(on) {
    if (on) { camMode = 'creator'; body.position.set(.15, 0, .35); body.rotation.y = 0; crRot = 0; target = POSES.stand; Object.assign(cur, JSON.parse(JSON.stringify(POSES.stand))); walkAmt = 0; }
    else { body.position.copy(COUCH_SEAT); body.rotation.y = 0; target = POSES.couch; Object.assign(cur, JSON.parse(JSON.stringify(POSES.couch))); camMode = 'idle'; idleView(); }
  },
  creatorView(v) { crView = v; },
  get busy() { return busy; }
};
window.Room = Room;

/* ---------- Interaction (survol / clic) ---------- */
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let downAt = null;
const pick = e => { ptr.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); ray.setFromCamera(ptr, camera); const h = ray.intersectObjects(hot, true)[0]; return h && h.object.userData.say; };
canvas.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; if (camMode === 'creator') crDrag = { x: e.clientX, r: crRot }; });
addEventListener('pointerup', () => crDrag = null);
addEventListener('pointermove', e => { if (crDrag) crRot = crDrag.r + (e.clientX - crDrag.x) * .01; });
canvas.addEventListener('pointerup', e => { if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6 || busy || camMode !== 'idle') return; const s = pick(e); if (!s) return; if (s === 'monitor') Room.onMonitor?.(); else Room.onSay?.(s); });
let lastMove = 0; canvas.addEventListener('pointermove', e => { const n = performance.now(); if (n - lastMove < 80) return; lastMove = n; canvas.style.cursor = camMode === 'idle' && !busy && pick(e) ? 'pointer' : 'default'; });

/* ---------- Boucle ---------- */
const bubble = document.getElementById('bubble');
const bubbleAt = new THREE.Vector3(2.25, 1.42, BZ + .2), tmp = new THREE.Vector3(), headW = new THREE.Vector3();
const perf = { n: -40, acc: 0, lvl: 0 }; let paused = false;
const clockT0 = performance.now(); let last = performance.now(), scrTick = 0;
const COLS = ['#ff6b57', '#5fc4d6', '#b58cff'].map(c => new THREE.Color(c));
function frame(now) {
  if (paused) { last = now; requestAnimationFrame(frame); return; }
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  if (perf.n < 1e9) { perf.n++; if (perf.n > 0) perf.acc += dt; if (perf.acc > 3) { const fps = perf.n / perf.acc; perf.n = 0; perf.acc = 0; if (fps < 28 && perf.lvl < 3) { perf.lvl++; if (perf.lvl === 1) { lampL.castShadow = false; PR = Math.min(PR, 1); renderer.setPixelRatio(PR); composer.setPixelRatio(PR); resize(); } else if (perf.lvl === 2) { bloom.enabled = false; } else { renderer.shadowMap.enabled = false; scene.traverse(o => { if (o.material) o.material.needsUpdate = true; }); } } else if (fps >= 28) perf.n = 1e9; } } const t = (now - clockT0) / 1000;
  for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i]; w.t += dt; const k = Math.min(1, w.t / w.dur); w.fn(k); if (k >= 1) { tweens.splice(i, 1); w.r(); } }
  if (walkAmt > .05) { const prev = Math.sin(walkPh); walkPh += dt * 8.2; if (Math.sign(Math.sin(walkPh)) !== Math.sign(prev)) Room.onStep?.(); }
  applyPose(dt, t);
  { const bl = (t % 4.3) < .12 ? 1.3 : -.05; if (P.lid1 && P['lid-1']) { P.lid1.rotation.x = bl; P['lid-1'].rotation.x = bl; } }
  phone.visible = target === POSES.couch || (target === POSES.stand && body.position.x < -1.2 && camMode !== 'follow');
  // pluie
  const p = rain.geometry.attributes.position.array; for (let i = 0; i < p.length; i += 6) { p[i + 1] -= dt * 9; p[i + 4] -= dt * 9; if (p[i + 4] < -4) { p[i + 1] += 14; p[i + 4] += 14; } } rain.geometry.attributes.position.needsUpdate = true;
  M.drops.map.offset.y = (t * .004) % 1;
  // RGB
  const ph = ((t * .12) % 1 + 1) % 1, ci = Math.floor(ph * 3), ck = ph * 3 - ci, col = COLS[ci].clone().lerp(COLS[(ci + 1) % 3], ck);
  rgbMats.forEach(m => m.emissive.copy(col)); towerL.color.copy(col); ledL.color.copy(col);
  metaLed.visible = Math.sin(t * 5) > 0; archLeds.forEach((l, i) => l.visible = Math.sin(t * (3 + i) + i) > -.2);
  lampL.intensity = 9 + Math.sin(t * 13) * .05;
  // écran
  scrTick += dt; if (scrTick > (LOW ? .25 : .08)) { scrTick = 0; drawScreen(t); }
  scrLight.intensity += ((scrState === 'off' ? 0 : LOW ? 1.6 : 4) - scrLight.intensity) * Math.min(1, dt * 3);
  // caméra
  body.getWorldPosition(headW); headW.y += 1.35;
  charKey.position.set(camera.position.x * .6 + headW.x * .4, 2.6, camera.position.z * .5 + headW.z * .5); charKey.target.position.copy(headW); charKey.intensity = camMode === 'screen' ? 0 : camMode === 'creator' ? 4 : 5;
  crLight.position.copy(camera.position).add(new THREE.Vector3(-.3, -.15, 0)); crLight.intensity = camMode === 'creator' ? (crView === 'face' ? .9 : 3) : 0;
  if (camMode === 'idle') { idleView(); camPosT.x += Math.sin(t * .15) * .18; camPosT.y += Math.sin(t * .11) * .05; camSmooth = 1.2; }
  else if (camMode === 'follow') { const a = camera.aspect < .9; camPosT.set(body.position.x * .55, 1.75, a ? 3.6 : 2.9); camLookT.set(body.position.x * .9, 1.05, body.position.z - .4); fovT = a ? 66 : 50; camSmooth = 2.2; }
  else if (camMode === 'shoulder') { camPosT.set(2.95, 1.9, .25); camLookT.set(2.15, 1.0, BZ + .25); fovT = camera.aspect < .9 ? 72 : 50; camSmooth = 2; }
  else if (camMode === 'creator') {
    const port = camera.aspect < .9, bx = body.position.x, bz = body.position.z;
    const hy = 1.56 * body.scale.y;
    if (crView === 'face') { camPosT.set(bx + (port ? 0 : .2), hy + .03, bz + (port ? 1.3 : 1.0)); camLookT.set(bx + (port ? 0 : .2), port ? hy - .16 : hy - .04, bz); fovT = port ? 40 : 32; }
    else { camPosT.set(bx + (port ? 0 : .6), port ? 1.25 : 1.15, bz + (port ? 3.4 : 2.7)); camLookT.set(bx + (port ? 0 : .6), port ? .62 : .92, bz); fovT = port ? 52 : 44; }
    if (!crDrag) crRot += dt * .3; body.rotation.y = crRot; camSmooth = 3;
  }
  else if (camMode === 'screen') { camPosT.set(2.25, 1.088, BZ + .2 + (camera.aspect < 1 ? 1.1 : .52)); camLookT.set(2.25, 1.088, BZ + .2); fovT = 42; camSmooth = 2.6; }
  const k = 1 - Math.exp(-camSmooth * dt); camPos.lerp(camPosT, k); camLook.lerp(camLookT, k); camera.fov += (fovT - camera.fov) * k; camera.updateProjectionMatrix();
  camera.position.copy(camPos); camera.lookAt(camLook);
  // bulle HTML
  if (notifyOn && camMode === 'idle') { tmp.copy(bubbleAt).project(camera); bubble.style.transform = `translate(${(tmp.x * .5 + .5) * innerWidth}px,${(-tmp.y * .5 + .5) * innerHeight}px) translate(-50%,-100%)`; bubble.hidden = false; } else bubble.hidden = true;
  grain.uniforms.t.value = t % 100;
  if (LOW) { renderer.render(scene, camera); canvas.style.opacity = String(1 - grain.uniforms.fade.value); }
  else composer.render(dt);
  requestAnimationFrame(frame);
}
drawScreen(0);
requestAnimationFrame(frame);
document.getElementById('loading')?.remove();
window.dispatchEvent(new Event('room-ready'));
