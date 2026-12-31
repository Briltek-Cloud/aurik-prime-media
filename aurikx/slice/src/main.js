import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { EffectComposer, RenderPass, EffectPass, BloomEffect, VignetteEffect, SMAAEffect, ToneMappingEffect, ToneMappingMode } from 'postprocessing';

// ---------- quality ----------
const qp = new URLSearchParams(location.search).get('q');
const touch = matchMedia('(pointer: coarse)').matches;
const mem = navigator.deviceMemory || 4, cores = navigator.hardwareConcurrency || 4;
let Q = qp || (touch ? (mem >= 6 && cores >= 8 ? 'med' : 'low') : (cores >= 8 ? 'high' : 'med'));
const QS = { low: { dpr: 1, shadow: 1024, post: false, grass: 500, trees: 30, dust: 150 }, med: { dpr: 1.5, shadow: 2048, post: true, grass: 1400, trees: 60, dust: 400 }, high: { dpr: 2, shadow: 4096, post: true, grass: 3000, trees: 110, dust: 900 } }[Q];

// ---------- renderer ----------
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !QS.post, powerPreference: 'high-performance', stencil: false, depth: true, preserveDrawingBuffer: !!new URLSearchParams(location.search).get('shot') });
renderer.setPixelRatio(Math.min(devicePixelRatio, QS.dpr));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = QS.post ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(innerHeight > innerWidth ? 72 : 55, innerWidth / innerHeight, 0.1, 700);
scene.fog = new THREE.Fog(0xe3c9a6, 90, 380);

// sky dome
const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color(0x4f86c6) }, mid: { value: new THREE.Color(0xb9d3e6) }, hor: { value: new THREE.Color(0xf2d4a8) }, sunDir: { value: new THREE.Vector3(0.55, 0.32, 0.4).normalize() } },
  vertexShader: 'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform vec3 top;uniform vec3 mid;uniform vec3 hor;uniform vec3 sunDir;varying vec3 vP;void main(){float h=clamp(vP.y,0.,1.);vec3 c=mix(hor,mid,smoothstep(0.,0.18,h));c=mix(c,top,smoothstep(0.18,0.8,h));float s=max(dot(vP,sunDir),0.);c+=vec3(1.,.82,.55)*pow(s,280.)*2.5+vec3(1.,.7,.4)*pow(s,8.)*.25;gl_FragColor=vec4(c,1.);}'
}));
scene.add(sky);

// lights
const hemi = new THREE.HemisphereLight(0xdfeaff, 0x8a4a28, 0.55); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe2b8, 3.2);
sun.position.set(55, 32, 40); sun.castShadow = true;
sun.shadow.mapSize.set(QS.shadow, QS.shadow); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 160 });
scene.add(sun, sun.target);

new RGBELoader().load('assets/quarry_01_1k.hdr', (t) => {
  t.mapping = THREE.EquirectangularReflectionMapping;
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromEquirectangular(t).texture; scene.environmentIntensity = 0.4; t.dispose(); pm.dispose();
});

// ---------- procedural textures ----------
function noiseCanvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; }
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const soilTex = noiseCanvas(512, 512, (x, w, h) => {
  x.fillStyle = '#a4542c'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { const r = rnd(); x.fillStyle = r < .5 ? `rgba(120,55,28,${.25 * rnd()})` : r < .8 ? `rgba(196,112,62,${.25 * rnd()})` : `rgba(90,60,40,${.35 * rnd()})`; const s = 1 + rnd() * 6; x.fillRect(rnd() * w, rnd() * h, s, s); }
  for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(80,40,20,${.08 * rnd()})`; x.beginPath(); x.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 60, 10 + rnd() * 40, rnd() * 3, 0, 7); x.fill(); }
});
soilTex.repeat.set(60, 60);
const concreteTex = noiseCanvas(256, 256, (x, w, h) => {
  x.fillStyle = '#a39d92'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) { x.fillStyle = `rgba(${rnd() < .5 ? '70,66,60' : '200,196,188'},${.15 * rnd()})`; x.fillRect(rnd() * w, rnd() * h, 2, 2); }
  const g = x.createLinearGradient(0, h * .6, 0, h); g.addColorStop(0, 'rgba(150,70,35,0)'); g.addColorStop(1, 'rgba(150,70,35,.55)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
});
const steelTex = noiseCanvas(512, 512, (x, w, h) => {
  x.fillStyle = '#d9d3c6'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 12; i++) { x.fillStyle = `rgba(0,0,0,${.03 + .03 * rnd()})`; x.fillRect(0, i * h / 12, w, 2); }
  for (let i = 0; i < 90; i++) { const sx = rnd() * w, sy = rnd() * h * .4, len = 40 + rnd() * 220, wd = 2 + rnd() * 6; const g = x.createLinearGradient(0, sy, 0, sy + len); g.addColorStop(0, `rgba(150,70,25,${.5 * rnd()})`); g.addColorStop(1, 'rgba(150,70,25,0)'); x.fillStyle = g; x.fillRect(sx, sy, wd, len); }
  const g = x.createLinearGradient(0, h * .82, 0, h); g.addColorStop(0, 'rgba(120,55,25,0)'); g.addColorStop(1, 'rgba(120,55,25,.75)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
});
const woodTex = noiseCanvas(128, 128, (x, w, h) => { x.fillStyle = '#7a5130'; x.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { x.strokeStyle = `rgba(40,25,10,${.2 * rnd()})`; x.beginPath(); x.moveTo(0, rnd() * h); x.lineTo(w, rnd() * h); x.stroke(); } });
const corrTex = noiseCanvas(128, 128, (x, w, h) => { for (let i = 0; i < w; i += 8) { const g = x.createLinearGradient(i, 0, i + 8, 0); g.addColorStop(0, '#8c8f90'); g.addColorStop(.5, '#c9cccd'); g.addColorStop(1, '#8c8f90'); x.fillStyle = g; x.fillRect(i, 0, 8, h); } for (let i = 0; i < 30; i++) { x.fillStyle = `rgba(140,70,30,${.3 * rnd()})`; x.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 10, 2 + rnd() * 20); } });

const mat = {
  soil: new THREE.MeshStandardMaterial({ map: soilTex, roughness: 1 }),
  concrete: new THREE.MeshStandardMaterial({ map: concreteTex, roughness: 0.92 }),
  steel: new THREE.MeshStandardMaterial({ map: steelTex, roughness: 0.55, metalness: 0.35 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x3a3a38, roughness: 0.5, metalness: 0.6 }),
  rail: new THREE.MeshStandardMaterial({ color: 0xe8b23a, roughness: 0.45, metalness: 0.3 }),
  pipe: new THREE.MeshStandardMaterial({ color: 0x3f78b5, roughness: 0.4, metalness: 0.4 }),
  motor: new THREE.MeshStandardMaterial({ color: 0x2e5f8f, roughness: 0.4, metalness: 0.5 }),
  carbon: new THREE.MeshStandardMaterial({ color: 0x2a2b2c, roughness: 0.45, metalness: 0.55 }),
  silo: new THREE.MeshStandardMaterial({ map: steelTex, color: 0xf2efe8, roughness: 0.5, metalness: 0.2 }),
  wood: new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.9 }),
  roof: new THREE.MeshStandardMaterial({ map: corrTex, roughness: 0.5, metalness: 0.6 }),
  water: new THREE.MeshStandardMaterial({ color: 0x55767a, roughness: 0.18, metalness: 0.35 }),
  slurry: new THREE.MeshStandardMaterial({ color: 0x6b5a45, roughness: 0.25, metalness: 0.1 }),
  liner: new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.3 }),
  bark: new THREE.MeshStandardMaterial({ color: 0x4f3a28, roughness: 1 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x5f7d34, roughness: 0.9 }),
  grass: new THREE.MeshStandardMaterial({ color: 0xc2a25a, roughness: 1, side: THREE.DoubleSide }),
  rock: new THREE.MeshStandardMaterial({ color: 0x8a6a52, roughness: 0.95, flatShading: true }),
};
const mesh = (g, m, x = 0, y = 0, z = 0, p = scene) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; p.add(o); return o; };

// ---------- terrain ----------
const tg = new THREE.PlaneGeometry(700, 700, 180, 180); const tp = tg.attributes.position;
for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), y = tp.getY(i), d = Math.hypot(x, y); let h = 0.15 * Math.sin(x * .3) * Math.cos(y * .27); if (d > 75) h += Math.pow((d - 75) / 55, 1.7) * 5 * (1 + .5 * Math.sin(x * .025 + 1) + .4 * Math.cos(y * .031)); tp.setZ(i, h); }
tg.computeVertexNormals();
const ground = new THREE.Mesh(tg, mat.soil); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

// ---------- plant ----------
const colliders = { circles: [], boxes: [] };
const box = (x, z, w, d) => colliders.boxes.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 });
// bund pad + walls (entrance gap at front centre)
mesh(new THREE.BoxGeometry(46, 0.3, 18), mat.concrete, 0, 0.15, 0);
const wallG = (w, d) => new THREE.BoxGeometry(w, 1.3, d);
mesh(wallG(46, .5), mat.concrete, 0, .95, -9); box(0, -9, 46, .6);
mesh(wallG(20, .5), mat.concrete, -13, .95, 9); box(-13, 9, 20, .6);
mesh(wallG(20, .5), mat.concrete, 13, .95, 9); box(13, 9, 20, .6);
mesh(wallG(.5, 18), mat.concrete, -23, .95, 0); box(-23, 0, .6, 18);
mesh(wallG(.5, 18), mat.concrete, 23, .95, 0); box(23, 0, .6, 18);
// tanks
const TX = [-15, -5, 5, 15], agitators = [], tankSlurry = [];
TX.forEach((x, i) => {
  mesh(new THREE.CylinderGeometry(3.8, 3.8, 7.5, 48, 1, true), mat.steel, x, 4.05, 0);
  mesh(new THREE.CylinderGeometry(3.95, 3.95, .35, 48), mat.dark, x, 7.85, 0);
  const sl = mesh(new THREE.CircleGeometry(3.75, 40), mat.slurry.clone(), x, 7.6, 0); sl.rotation.x = -Math.PI / 2; tankSlurry.push(sl);
  mesh(new THREE.BoxGeometry(8.6, .35, 1.1), mat.dark, x, 8.2, 0);
  mesh(new THREE.BoxGeometry(1.3, 1.3, 1.3), mat.motor, x, 9, 0);
  const ag = new THREE.Group(); ag.position.set(x, 8.2, 0); scene.add(ag);
  mesh(new THREE.CylinderGeometry(.12, .12, 1.6, 8), mat.dark, 0, .8, 0, ag);
  mesh(new THREE.BoxGeometry(1.8, .12, .25), mat.rail, 0, 1.65, 0, ag); agitators.push(ag);
  mesh(new THREE.TorusGeometry(3.82, .07, 6, 48), mat.dark, x, 2.2, 0).rotation.x = Math.PI / 2;
  mesh(new THREE.TorusGeometry(3.82, .07, 6, 48), mat.dark, x, 5.5, 0).rotation.x = Math.PI / 2;
  // ladder
  for (let k = 0; k < 2; k++) mesh(new THREE.BoxGeometry(.08, 7.6, .08), mat.rail, x + (k ? .35 : -.35), 4.1, 3.9);
  for (let s = 0; s < 14; s++) mesh(new THREE.BoxGeometry(.7, .06, .06), mat.rail, x, .8 + s * .52, 3.9);
  colliders.circles.push({ x, z: 0, r: 4.25 });
});
for (let i = 0; i < 3; i++) mesh(new THREE.BoxGeometry(5.6, .45, .8), mat.dark, (TX[i] + TX[i + 1]) / 2, 7.1, 0);
// walkway + railings along back
mesh(new THREE.BoxGeometry(40, .2, 1.8), mat.dark, 0, 8.05, -5);
for (let x = -20; x <= 20; x += 2) mesh(new THREE.BoxGeometry(.07, 1.1, .07), mat.rail, x, 8.7, -5.9);
mesh(new THREE.BoxGeometry(40, .07, .07), mat.rail, 0, 9.25, -5.9);
for (let x = -20; x <= 20; x += 10) mesh(new THREE.BoxGeometry(.3, 8, .3), mat.dark, x, 4, -5.6);
// air header + blower
const hp = mesh(new THREE.CylinderGeometry(.32, .32, 34, 14), mat.pipe, 0, 9.6, -6.8); hp.rotation.z = Math.PI / 2;
TX.forEach(x => { const p = mesh(new THREE.CylinderGeometry(.18, .18, 7.4, 10), mat.pipe, x, 6, -3.4); p.rotation.x = .48; });
const BLOWER = { x: -20, z: 15 };
mesh(new THREE.BoxGeometry(4.2, 2.4, 3), mat.motor, BLOWER.x, 1.2, BLOWER.z); box(BLOWER.x, BLOWER.z, 4.4, 3.2);
mesh(new THREE.CylinderGeometry(.9, .9, 3, 20), mat.dark, BLOWER.x + 2.6, 1.2, BLOWER.z).rotation.z = Math.PI / 2;
const blowerLamp = mesh(new THREE.SphereGeometry(.25, 12, 8), new THREE.MeshStandardMaterial({ color: 0x33dd77, emissive: 0x33dd77, emissiveIntensity: 2 }), BLOWER.x - 1.4, 2.6, BLOWER.z + 1.2);
mesh(new THREE.CylinderGeometry(.32, .32, 8, 12), mat.pipe, BLOWER.x, 5.2, BLOWER.z - 1.2);
const bp = mesh(new THREE.CylinderGeometry(.32, .32, 22, 12), mat.pipe, BLOWER.x, 9.2, 4.3); bp.rotation.x = Math.PI / 2;
// lime silo + feeder
const LIME = { x: -32, z: 2 };
mesh(new THREE.CylinderGeometry(2.3, 2.3, 9, 32), mat.silo, LIME.x, 7.5, LIME.z);
mesh(new THREE.ConeGeometry(2.3, 2.6, 32), mat.silo, LIME.x, 1.75, LIME.z).rotation.x = Math.PI;
for (const [dx, dz] of [[1.8, 1.8], [-1.8, 1.8], [1.8, -1.8], [-1.8, -1.8]]) mesh(new THREE.BoxGeometry(.2, 4, .2), mat.dark, LIME.x + dx, 2, LIME.z + dz);
mesh(new THREE.BoxGeometry(1.6, 1.2, 1.6), mat.rail, LIME.x + 3, .6, LIME.z + 3);
const lime = mesh(new THREE.CylinderGeometry(.18, .18, 12, 8), mat.dark, LIME.x + 9, 1.2, LIME.z + 1); lime.rotation.z = Math.PI / 2;
colliders.circles.push({ x: LIME.x, z: LIME.z, r: 3 });
const LIMEF = { x: LIME.x + 3, z: LIME.z + 3 };
// carbon columns
for (let i = 0; i < 3; i++) { mesh(new THREE.CylinderGeometry(1.2, 1.2, 7, 24), mat.carbon, 30, 3.5, -5 + i * 3.4); colliders.circles.push({ x: 30, z: -5 + i * 3.4, r: 1.5 }); }
// gold room
const GR = { x: 31, z: 14 };
mesh(new THREE.BoxGeometry(8, 3.4, 6), mat.concrete, GR.x, 1.7, GR.z);
const rf = mesh(new THREE.BoxGeometry(8.8, .2, 6.8), mat.roof, GR.x, 3.6, GR.z); rf.rotation.x = .08;
mesh(new THREE.BoxGeometry(1.6, 2.4, .1), mat.rail, GR.x - 2, 1.2, GR.z + 3.02);
box(GR.x, GR.z, 8.2, 6.2);
// drums + IBC
for (let i = 0; i < 6; i++) { const d = mesh(new THREE.CylinderGeometry(.6, .6, 1.7, 18), new THREE.MeshStandardMaterial({ color: i % 2 ? 0x2f6f96 : 0x1f6b40, roughness: .5, metalness: .4 }), 24 + (i % 3) * 1.4, .85, 18 + Math.floor(i / 3) * 1.4); }
colliders.circles.push({ x: 25.4, z: 18.7, r: 2.4 });
// tailings pond with HDPE liner
mesh(new THREE.BoxGeometry(20, .1, 13), mat.liner, 4, .05, 30);
const water = new THREE.Mesh(new THREE.PlaneGeometry(18.6, 11.6), mat.water); water.rotation.x = -Math.PI / 2; water.position.set(4, .16, 30); scene.add(water);
// ore stockpile
mesh(new THREE.ConeGeometry(7, 5, 40), new THREE.MeshStandardMaterial({ map: soilTex, color: 0xb88a6a, roughness: 1 }), -36, 2.5, 20); colliders.circles.push({ x: -36, z: 20, r: 6.5 });

// ---------- vegetation (instanced) ----------
function scatter(n, rMin, rMax, avoid) { const out = []; let guard = 0; while (out.length < n && guard++ < n * 20) { const a = rnd() * Math.PI * 2, d = rMin + rnd() * (rMax - rMin); const x = Math.cos(a) * d, z = Math.sin(a) * d; if (avoid && avoid(x, z)) continue; out.push([x, z]); } return out; }
const nearPlant = (x, z) => (Math.abs(x) < 42 && z > -16 && z < 40);
const treeSpots = scatter(QS.trees, 45, 170, nearPlant);
const trunkG = mergeGeometries([new THREE.CylinderGeometry(.25, .45, 4, 6).translate(0, 2, 0), new THREE.CylinderGeometry(.15, .22, 2, 5).rotateZ(.7).translate(.8, 4.2, 0), new THREE.CylinderGeometry(.15, .22, 2, 5).rotateZ(-.7).translate(-.8, 4.2, 0)]);
const canopyG = mergeGeometries([new THREE.CylinderGeometry(3.4, 2.6, 1.1, 12).translate(0, 5.3, 0), new THREE.CylinderGeometry(2.2, 1.8, .8, 10).translate(1.2, 5.9, .4)]);
const trunks = new THREE.InstancedMesh(trunkG, mat.bark, treeSpots.length), canopies = new THREE.InstancedMesh(canopyG, mat.leaf, treeSpots.length);
const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc = new THREE.Vector3(), pv = new THREE.Vector3();
treeSpots.forEach(([x, z], i) => { const s = .8 + rnd() * .8; qq.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6); m4.compose(pv.set(x, 0, z), qq, sc.set(s, s * (.9 + rnd() * .3), s)); trunks.setMatrixAt(i, m4); canopies.setMatrixAt(i, m4); });
[trunks, canopies].forEach(m => { m.castShadow = true; m.receiveShadow = true; scene.add(m); });
treeSpots.filter(([x, z]) => Math.hypot(x, z) < 70).forEach(([x, z]) => colliders.circles.push({ x, z, r: .7 }));
const blade = (a, lean) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-.05, 0, 0, .05, 0, 0, lean, .9, 0], 3)); g.computeVertexNormals(); return g.rotateY(a); };
const grassG = mergeGeometries([0, 1, 2, 3, 4, 5, 6].map(i => blade(i * .9, (i % 3 - 1) * .18).translate(Math.cos(i) * .12, 0, Math.sin(i) * .12)));
const grass = new THREE.InstancedMesh(grassG, mat.grass, QS.grass);
scatter(QS.grass, 26, 140, (x, z) => (Math.abs(x) < 26 && z > -11 && z < 37)).forEach(([x, z], i) => { const s = .6 + rnd() * 1.1; qq.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6); m4.compose(pv.set(x, 0, z), qq, sc.set(s, s, s)); grass.setMatrixAt(i, m4); });
grass.receiveShadow = true; scene.add(grass);
const rocks = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), mat.rock, 60);
scatter(60, 28, 120, nearPlant).forEach(([x, z], i) => { const s = .3 + rnd() * 1.2; qq.setFromEuler(new THREE.Euler(rnd(), rnd() * 6, rnd())); m4.compose(pv.set(x, s * .3, z), qq, sc.set(s * 1.3, s * .7, s)); rocks.setMatrixAt(i, m4); });
rocks.castShadow = rocks.receiveShadow = true; scene.add(rocks);
// dust motes
const dustG = new THREE.BufferGeometry(); const dv = new Float32Array(QS.dust * 3); for (let i = 0; i < QS.dust; i++) dv.set([-60 + rnd() * 120, rnd() * 12, -40 + rnd() * 90], i * 3);
dustG.setAttribute('position', new THREE.BufferAttribute(dv, 3));
const dust = new THREE.Points(dustG, new THREE.PointsMaterial({ color: 0xf3d9b0, size: .09, transparent: true, opacity: .55, depthWrite: false })); scene.add(dust);
// aeration bubbles on tank tops
const bubG = new THREE.BufferGeometry(); const bv = new Float32Array(4 * 60 * 3); bubG.setAttribute('position', new THREE.BufferAttribute(bv, 3));
const bubbles = new THREE.Points(bubG, new THREE.PointsMaterial({ color: 0xe9e2d2, size: .14, transparent: true, opacity: .8 })); scene.add(bubbles);

// ---------- operator ----------
const op = new THREE.Group(); scene.add(op);
const vestTex = noiseCanvas(128, 128, (x, w, h) => { x.fillStyle = '#f1c21b'; x.fillRect(0, 0, w, h); x.fillStyle = '#d8dde0'; x.fillRect(0, h * .55, w, h * .1); x.fillRect(0, h * .78, w, h * .08); });
const vestM = new THREE.MeshStandardMaterial({ map: vestTex, roughness: .7 }), skinM = new THREE.MeshStandardMaterial({ color: 0x5a3a28, roughness: .7 }), pantsM = new THREE.MeshStandardMaterial({ color: 0x2f3a2a, roughness: .9 }), bootM = new THREE.MeshStandardMaterial({ color: 0x2a2018, roughness: .8 }), hatM = new THREE.MeshStandardMaterial({ color: 0xf4f4f2, roughness: .35 });
const torso = mesh(new THREE.CapsuleGeometry(.36, .7, 4, 12), vestM, 0, 1.35, 0, op); torso.scale.set(1.1, 1, .8);
mesh(new THREE.SphereGeometry(.24, 16, 12), skinM, 0, 2.08, 0, op);
const hat = mesh(new THREE.SphereGeometry(.27, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), hatM, 0, 2.14, 0, op); mesh(new THREE.CylinderGeometry(.33, .33, .03, 18), hatM, 0, 2.14, .03, op);
function limb(len, r, m, x, y) { const g = new THREE.Group(); g.position.set(x, y, 0); op.add(g); mesh(new THREE.CapsuleGeometry(r, len, 3, 8), m, 0, -len / 2 - r, 0, g); return g; }
const armL = limb(.55, .1, vestM, -.47, 1.7), armR = limb(.55, .1, vestM, .47, 1.7), legL = limb(.62, .13, pantsM, -.18, .92), legR = limb(.62, .13, pantsM, .18, .92);
[legL, legR].forEach(l => mesh(new THREE.BoxGeometry(.24, .14, .36), bootM, 0, -.98, .06, l));
op.position.set(0, 0, 22); op.rotation.y = Math.PI;

// ---------- input ----------
const keys = {}; addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; if (e.key === 'e' || e.key === ' ') actBtn.click(); }); addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);
const pad = { up: 0, down: 0, left: 0, right: 0, rl: 0, rr: 0 };
document.querySelectorAll('[data-dir]').forEach(b => { const d = b.dataset.dir; const on = e => { e.preventDefault(); pad[d] = 1; b.classList.add('on'); }, off = () => { pad[d] = 0; b.classList.remove('on'); }; b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off); });
const joy = { x: 0, y: 0, id: null, ox: 0, oy: 0 }; let camYaw = 0, camDrag = null;
const stick = document.getElementById('stick'), knob = document.getElementById('knob');
canvas.addEventListener('pointerdown', e => {
  if (e.clientX < innerWidth * .45 && touch) { joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; stick.style.display = 'block'; stick.style.left = e.clientX - 60 + 'px'; stick.style.top = e.clientY - 60 + 'px'; }
  else camDrag = { id: e.pointerId, x: e.clientX };
});
addEventListener('pointermove', e => {
  if (e.pointerId === joy.id) { let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy; const l = Math.hypot(dx, dy), m = 50; if (l > m) { dx *= m / l; dy *= m / l; } joy.x = dx / m; joy.y = dy / m; knob.style.transform = `translate(${dx}px,${dy}px)`; }
  if (camDrag && e.pointerId === camDrag.id) { camYaw -= (e.clientX - camDrag.x) * .006; camDrag.x = e.clientX; }
});
addEventListener('pointerup', e => { if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; stick.style.display = 'none'; knob.style.transform = ''; } if (camDrag && e.pointerId === camDrag.id) camDrag = null; });

function collide(p) {
  for (const c of colliders.circles) { const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = c.r + .45; if (d < m) { p.x = c.x + dx / d * m; p.z = c.z + dz / d * m; } }
  for (const b of colliders.boxes) { const r = .45; if (p.x > b.x0 - r && p.x < b.x1 + r && p.z > b.z0 - r && p.z < b.z1 + r) { const dl = p.x - (b.x0 - r), dr = b.x1 + r - p.x, dt = p.z - (b.z0 - r), db = b.z1 + r - p.z, m = Math.min(dl, dr, dt, db); if (m === dl) p.x = b.x0 - r; else if (m === dr) p.x = b.x1 + r; else if (m === dt) p.z = b.z0 - r; else p.z = b.z1 + r; } }
  const d = Math.hypot(p.x, p.z); if (d > 70) { p.x *= 70 / d; p.z *= 70 / d; }
}


// ---------- audio: generative calm music + Tekena voice ----------
let AC = null, master, musicBus, voiceBus, musicOn = true, voiceOn = true; const vo = {};
const VO_FILES = ['intro', 'blower', 'blower-ok', 'lime', 'lime-ok', 'end-good', 'end-retry'];
function initAudio() {
  if (AC) return; AC = new (window.AudioContext || window.webkitAudioContext)();
  master = AC.createGain(); master.gain.value = .9; master.connect(AC.destination);
  musicBus = AC.createGain(); musicBus.gain.value = .32; musicBus.connect(master);
  voiceBus = AC.createGain(); voiceBus.gain.value = 1; voiceBus.connect(master);
  const verb = AC.createConvolver(); const len = AC.sampleRate * 3, ir = AC.createBuffer(2, len, AC.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5); }
  verb.buffer = ir; const wet = AC.createGain(); wet.gain.value = .5; verb.connect(wet); wet.connect(musicBus);
  const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800; lp.connect(musicBus); lp.connect(verb);
  // pads
  const chords = [[57, 60, 64, 71], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 66]];
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  let ci = 0;
  function pad() { const t = AC.currentTime; chords[ci % 4].forEach((m, k) => { [0, 7].forEach(det => { const o = AC.createOscillator(), g = AC.createGain(); o.type = k ? 'sine' : 'triangle'; o.frequency.value = mtof(m - 12); o.detune.value = det - 3; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.045, t + 3); g.gain.linearRampToValueAtTime(.035, t + 7); g.gain.linearRampToValueAtTime(0, t + 10.5); o.connect(g); g.connect(lp); o.start(t); o.stop(t + 11); }); }); ci++; }
  pad(); setInterval(pad, 8000);
  // kalimba / mbira plucks (pentatonic)
  const scale = [69, 72, 74, 76, 79, 81, 84, 86];
  function pluck() { const t = AC.currentTime + .05, m = scale[Math.floor(Math.random() * scale.length)]; const o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o2.type = 'sine'; o.frequency.value = mtof(m); o2.frequency.value = mtof(m) * 4.02; const g2 = AC.createGain(); g2.gain.value = .25; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + .01); g.gain.exponentialRampToValueAtTime(.0005, t + 2.2); o.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp); o.start(t); o2.start(t); o.stop(t + 2.3); o2.stop(t + 2.3); setTimeout(pluck, 700 + Math.random() * 2300); }
  setTimeout(pluck, 1500);
  // soft wind
  const nb = AC.createBuffer(1, AC.sampleRate * 4, AC.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const ns = AC.createBufferSource(); ns.buffer = nb; ns.loop = true; const nf = AC.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 500; nf.Q.value = .6; const ng = AC.createGain(); ng.gain.value = .05; ns.connect(nf); nf.connect(ng); ng.connect(master); ns.start();
  const lfo = AC.createOscillator(), lg = AC.createGain(); lfo.frequency.value = .07; lg.gain.value = .03; lfo.connect(lg); lg.connect(ng.gain); lfo.start();
  VO_FILES.forEach(n => fetch(`assets/vo/${n}.mp3`).then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(buf => vo[n] = buf).catch(() => {}));
}
let curVo = null;
function say(name) {
  if (!AC || !voiceOn) return; const play = () => { const buf = vo[name]; if (!buf) return; try { curVo?.stop(); } catch (e) {} const src = AC.createBufferSource(); src.buffer = buf; src.connect(voiceBus); const t = AC.currentTime; musicBus.gain.cancelScheduledValues(t); musicBus.gain.setTargetAtTime(musicOn ? .1 : 0, t, .15); src.onended = () => { if (curVo === src) musicBus.gain.setTargetAtTime(musicOn ? .32 : 0, AC.currentTime, .6); }; src.start(); curVo = src; };
  if (vo[name]) play(); else setTimeout(() => vo[name] && play(), 1200);
}

// ---------- simulation ----------
const SHIFT_SECONDS = 150;
const S = { t: 0, running: false, over: false, blower: 1, lime: 1, tanks: TX.map((_, i) => ({ o2: 7.6, ph: 10.6, cn: 250, x: [0.28, 0.48, 0.64, 0.76][i] })), gold: 0, cost: 0, hcnExposure: 0, events: [], fix: {} };
const FEED_G_PER_S = 0.65;
function step(dt) {
  S.t += dt; const plantH = S.t / SHIFT_SECONDS * 12;
  if (S.t > 22 && !S.fix.blowerTrip) { S.fix.blowerTrip = S.t; S.blower = .25; log('03:40', 'warn', 'Blower AB-201 tripped: oxygen falling'); coach('Oxygen is dropping in the tanks. The air blower has tripped. Walk over to AB-201 and restart it before the gold stops dissolving.', 'blower'); }
  if (S.t > 78 && !S.fix.limeBlock) { S.fix.limeBlock = S.t; S.lime = 0; log('06:15', 'warn', 'Lime feeder blocked: pH falling'); coach('pH is falling. The lime feeder is blocked. Go to the lime silo and clear it. Below pH 9.5 cyanide starts turning into poison gas.', 'lime'); }
  S.tanks.forEach((k, i) => {
    const targetO2 = 2.2 + 6 * S.blower - (i === 2 ? 1.1 * (1 - S.blower) * 2 : 0);
    k.o2 += (targetO2 - k.o2) * dt * .35;
    k.ph += ((S.lime ? 10.6 : 9.0) - k.ph) * dt * (S.lime ? .25 : .05);
    k.cn += ((k.ph < 9.6 ? 200 : 250) - k.cn) * dt * .2;
    const fO2 = Math.min(1, k.o2 / 7), fCN = Math.min(1, k.cn / 250), fpH = k.ph < 9.4 ? .55 : k.ph < 10.2 ? .85 : 1;
    const kRate = .012 * fO2 * fCN * fpH; k.x += (0.93 - k.x) * kRate * dt; k.x = Math.min(k.x, 0.93);
    if (k.ph < 9.5) S.hcnExposure += dt;
  });
  const rec = S.tanks[3].x; S.gold += FEED_G_PER_S * rec * dt; S.cost += dt * (0.9 + (S.blower > .5 ? .35 : 0) + (S.lime ? .15 : 0));
  if (S.t >= SHIFT_SECONDS) endShift();
  return plantH;
}
function act(id) {
  if (id === 'blower' && S.blower < .9) { S.blower = 1; S.fix.blowerFixed = S.t; blowerLamp.material.color.set(0x33dd77); blowerLamp.material.emissive.set(0x33dd77); log(clock(), 'ok', 'Blower restarted'); coach('Good work. Air is back on. Watch the oxygen climb in tank 3.', 'blower-ok'); }
  else if (id === 'lime' && !S.lime) { S.lime = 1; S.fix.limeFixed = S.t; log(clock(), 'ok', 'Lime feeder cleared'); coach('Feeder cleared. pH is recovering. Always keep lime ahead of cyanide.', 'lime-ok'); }
  else if (id === 'tank3') openPanel(2);
}

// ---------- HUD ----------
const $ = id => document.getElementById(id);
const actBtn = $('act'), coachEl = $('coach'), coachTxt = $('coachTxt');
let actTarget = null;
actBtn.onclick = () => { if (actTarget) act(actTarget); };
let coachTimer; function coach(t, v) { if (v) say(v); coachTxt.textContent = t; coachEl.classList.add('on'); clearTimeout(coachTimer); coachTimer = setTimeout(() => coachEl.classList.remove('on'), 9000); }
function log(time, kind, text) { S.events.push({ time, kind, text }); }
function clock() { const h = S.t / SHIFT_SECONDS * 12; const hh = Math.floor(h), mm = Math.floor((h - hh) * 60); return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; }
const tagDefs = [
  ...TX.map((x, i) => ({ id: 'lt' + i, label: `LT-10${i + 1}`, p: new THREE.Vector3(x, 10.4, 0) })),
  { id: 'ab', label: 'AB-201 Air blower', p: new THREE.Vector3(BLOWER.x, 3.4, BLOWER.z) },
  { id: 'lime', label: 'Lime feeder', p: new THREE.Vector3(LIMEF.x, 2, LIMEF.z) },
  { id: 'gr', label: 'Gold room', p: new THREE.Vector3(GR.x, 4.4, GR.z) },
  { id: 'cc', label: 'Carbon columns', p: new THREE.Vector3(30, 7.8, -1.6) },
];
const tagLayer = $('tags'); tagDefs.forEach(t => { t.el = document.createElement('div'); t.el.className = 'tag'; tagLayer.appendChild(t.el); });
function openPanel(i) { const k = S.tanks[i]; $('panel').classList.add('on'); $('panelT').textContent = `LT-10${i + 1} · Leach tank ${i + 1}`; $('pO2').textContent = k.o2.toFixed(1) + ' mg/L'; $('pPH').textContent = k.ph.toFixed(2); $('pX').textContent = Math.round(k.x * 100) + '%'; }
$('panelX').onclick = () => $('panel').classList.remove('on');
function setChip(id, val, warn) { const e = $(id); e.querySelector('b').textContent = val; e.classList.toggle('warn', !!warn); }
const v3 = new THREE.Vector3();
function hud() {
  const k3 = S.tanks[2], avgPH = S.tanks.reduce((a, k) => a + k.ph, 0) / 4, avgO2 = S.tanks.reduce((a, k) => a + k.o2, 0) / 4;
  $('clock').textContent = clock();
  setChip('cRec', Math.round(S.tanks[3].x * 100) + '%', S.tanks[3].x < .8 && S.t > 40);
  setChip('cPH', avgPH.toFixed(1), avgPH < 10);
  setChip('cO2', k3.o2.toFixed(1), k3.o2 < 6);
  setChip('cCN', Math.round(S.tanks.reduce((a, k) => a + k.cn, 0) / 4), false);
  setChip('cAu', S.gold.toFixed(1) + ' g', false);
  $('cSafe').querySelector('b').textContent = S.hcnExposure > 0 ? 'HCN risk' : 'Clear'; $('cSafe').classList.toggle('warn', S.hcnExposure > 0 && avgPH < 9.5);
  $('o1').className = S.fix.blowerFixed ? 'done' : S.fix.blowerTrip ? 'now' : '';
  $('o2').className = S.fix.limeFixed ? 'done' : S.fix.limeBlock ? 'now' : '';
  $('o3').className = S.over ? (S.tanks[3].x >= .88 ? 'done' : '') : '';
  if ($('panel').classList.contains('on')) openPanel(2);
  // tags
  tagDefs.forEach((t, i) => {
    let alarm = false, txt = t.label;
    if (t.id === 'lt2' && k3.o2 < 6) { alarm = true; txt += ' · Low O₂'; }
    if (t.id === 'ab' && S.blower < .9) { alarm = true; txt += ' · Tripped'; }
    if (t.id === 'lime' && !S.lime) { alarm = true; txt += ' · Blocked'; }
    v3.copy(t.p).project(camera); const dist = camera.position.distanceTo(t.p);
    const vis = v3.z < 1 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1 && (dist < 42 || alarm);
    t.el.style.display = vis ? 'block' : 'none'; if (!vis) return;
    t.el.style.transform = `translate(${(v3.x + 1) / 2 * innerWidth}px,${(1 - v3.y) / 2 * innerHeight}px) translate(-50%,-100%)`;
    t.el.innerHTML = `<i></i>${txt}`; t.el.classList.toggle('alarm', alarm);
  });
  // action
  const p = op.position; let target = null, label = '';
  if (S.blower < .9 && Math.hypot(p.x - BLOWER.x, p.z - BLOWER.z) < 5) { target = 'blower'; label = 'Restart blower'; }
  else if (!S.lime && Math.hypot(p.x - LIMEF.x, p.z - LIMEF.z) < 4.5) { target = 'lime'; label = 'Clear lime feeder'; }
  else if (Math.hypot(p.x - TX[2], p.z - 0) < 7) { target = 'tank3'; label = 'Inspect LT-103'; }
  actTarget = target; actBtn.style.display = target ? 'flex' : 'none'; if (target) actBtn.textContent = label;
  // waypoint arrow
  const goal = (S.fix.blowerTrip && !S.fix.blowerFixed) ? BLOWER : (S.fix.limeBlock && !S.fix.limeFixed) ? LIMEF : null;
  if (goal) { v3.set(goal.x, 1, goal.z).project(camera); const onScreen = v3.z < 1 && Math.abs(v3.x) < .9 && Math.abs(v3.y) < .9; const ang = Math.atan2(goal.x - p.x, goal.z - p.z) - camYaw; const d = Math.hypot(goal.x - p.x, goal.z - p.z); $('way').style.display = onScreen ? 'none' : 'block'; $('way').style.transform = `translateX(-50%) rotate(${(-ang + Math.PI) * 180 / Math.PI}deg)`; $('wayTxt').textContent = Math.round(d) + ' m'; $('wayTxt').style.display = onScreen ? 'none' : 'block'; }
  else { $('way').style.display = 'none'; $('wayTxt').style.display = 'none'; }
}
function endShift() {
  if (S.over) return; S.over = true; S.running = false;
  const rec = S.tanks[3].x, resp = S.fix.blowerFixed ? S.fix.blowerFixed - S.fix.blowerTrip : null, respL = S.fix.limeFixed ? S.fix.limeFixed - S.fix.limeBlock : null;
  let score = Math.round(rec * 60 + (resp != null ? Math.max(0, 20 - resp / 2) : 0) + (respL != null ? Math.max(0, 15 - respL / 2) : 0) + (S.hcnExposure === 0 ? 5 : 0));
  score = Math.min(100, score);
  const stars = score >= 85 ? 3 : score >= 65 ? 2 : 1;
  $('rScore').textContent = score; $('rStars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('rRec').textContent = Math.round(rec * 100) + '%'; $('rAu').textContent = S.gold.toFixed(1) + ' g'; $('rCost').textContent = '$' + Math.round(S.cost);
  $('rB').textContent = resp != null ? `${(resp / SHIFT_SECONDS * 12 * 60).toFixed(0)} min (plant time)` : 'Not fixed'; $('rL').textContent = respL != null ? `${(respL / SHIFT_SECONDS * 12 * 60).toFixed(0)} min (plant time)` : (S.fix.limeBlock ? 'Not fixed' : '—');
  $('rS').textContent = S.hcnExposure > 0 ? 'pH dropped below 9.5: gas risk' : 'No incidents';
  $('rLog').innerHTML = S.events.map(e => `<li class="${e.kind}"><span>${e.time}</span>${e.text}</li>`).join('');
  $('report').classList.add('on');
  coach(stars === 3 ? 'Excellent shift. You kept the gold dissolving and everyone safe.' : 'Shift over. Check your report and try to respond faster next time.', stars === 3 ? 'end-good' : 'end-retry');
}
$('again').onclick = () => location.reload();
$('mMusic').onclick = () => { musicOn = !musicOn; $('mMusic').classList.toggle('off', !musicOn); if (AC) musicBus.gain.setTargetAtTime(musicOn ? .32 : 0, AC.currentTime, .2); };
$('mVoice').onclick = () => { voiceOn = !voiceOn; $('mVoice').classList.toggle('off', !voiceOn); if (!voiceOn) { try { curVo?.stop(); } catch (e) {} } };
$('start').onclick = () => { initAudio(); AC.resume(); $('intro').classList.remove('on'); S.running = true; setTimeout(() => coach('Welcome to the leach plant. Keep the gold dissolving all shift. Use the arrows to walk, and drag to look around.', 'intro'), 600); log('00:00', 'ok', 'Shift started'); };

// ---------- post ----------
let composer = null;
if (QS.post) {
  composer = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType });
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new EffectPass(camera, new SMAAEffect(), new BloomEffect({ intensity: .35, luminanceThreshold: .92, mipmapBlur: true }), new VignetteEffect({ darkness: .42, offset: .3 }), new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC })));
}
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.fov = innerHeight > innerWidth ? 72 : 55; camera.updateProjectionMatrix(); composer?.setSize(innerWidth, innerHeight); });

// ---------- loop ----------
const clk = new THREE.Clock(); let walkT = 0, frames = 0, fpsT = 0, lowFps = 0;
const camPos = new THREE.Vector3(), look = new THREE.Vector3();
const shot = new URLSearchParams(location.search).get('shot');
if (shot) { $('intro').classList.remove('on'); S.running = true; S.t = +shot; S.fix.blowerTrip = 22.1; S.blower = .25; S.tanks.forEach(k => k.o2 = 4.6); S.tanks[2].o2 = 3.9; op.position.set(-6, 0, 17); camYaw = 0.5; coach('Oxygen is dropping in the tanks. The air blower has tripped. Walk over to AB-201 and restart it before the gold stops dissolving.'); blowerLamp.material.color.set(0xff5533); blowerLamp.material.emissive.set(0xff5533); }
function loop() {
  const dt = Math.min(clk.getDelta(), .05), t = clk.elapsedTime;
  if (S.running) step(dt);
  if (S.blower < .9) { blowerLamp.material.color.set(0xff5533); blowerLamp.material.emissive.set(0xff5533); blowerLamp.material.emissiveIntensity = 1 + Math.sin(t * 8); }
  // move
  camYaw += (pad.rl - pad.rr) * dt * 1.8;
  let mx = (keys.d || keys.arrowright || pad.right ? 1 : 0) - (keys.a || keys.arrowleft || pad.left ? 1 : 0) + joy.x, mz = (keys.s || keys.arrowdown || pad.down ? 1 : 0) - (keys.w || keys.arrowup || pad.up ? 1 : 0) + joy.y;
  const ml = Math.hypot(mx, mz); let speed = 0;
  if (ml > .1 && !S.over) { mx /= Math.max(1, ml); mz /= Math.max(1, ml); const s = Math.sin(camYaw), c = Math.cos(camYaw); const vx = mx * c + mz * s, vz = -mx * s + mz * c; const run = keys.shift ? 9 : 6; op.position.x += vx * run * dt; op.position.z += vz * run * dt; speed = Math.min(1, ml); const ty = Math.atan2(vx, vz); let dy = ty - op.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); op.rotation.y += dy * Math.min(1, dt * 12); }
  collide(op.position);
  walkT += dt * (speed ? 9 : 0); const sw = Math.sin(walkT) * .7 * speed;
  legL.rotation.x = sw; legR.rotation.x = -sw; armL.rotation.x = -sw * .8; armR.rotation.x = sw * .8; torso.position.y = 1.35 + Math.abs(Math.sin(walkT)) * .05 * speed;
  // camera
  const dist = touch ? 13 : 12, h = touch ? 7.5 : 6.4; camPos.set(op.position.x + Math.sin(camYaw) * dist, op.position.y + h, op.position.z + Math.cos(camYaw) * dist);
  camera.position.lerp(camPos, shot ? 1 : Math.min(1, dt * 5)); look.set(op.position.x, 3.2, op.position.z); camera.lookAt(look);
  sun.position.set(op.position.x + 55, 32, op.position.z + 40); sun.target.position.copy(op.position);
  // world anim
  agitators.forEach((a, i) => a.rotation.y += dt * 2.4);
  const pos = bubG.attributes.position;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 60; j++) { const idx = (i * 60 + j) * 3, a = j * 2.4 + t * .7, r = 0.4 + (j % 10) * .33, on = S.blower > .5 || (j % 4 === 0); pos.array[idx] = TX[i] + Math.cos(a) * r; pos.array[idx + 1] = on ? 7.65 + ((t * .6 + j * .13) % .25) : -50; pos.array[idx + 2] = Math.sin(a) * r; }
  pos.needsUpdate = true;
  const dp = dustG.attributes.position; for (let i = 0; i < QS.dust; i++) { dp.array[i * 3] += Math.sin(t * .2 + i) * .004; dp.array[i * 3 + 1] += .003; if (dp.array[i * 3 + 1] > 12) dp.array[i * 3 + 1] = 0; } dp.needsUpdate = true;
  tankSlurry.forEach((sl, i) => sl.material.color.setHSL(.08, .2, .28 + .05 * (S.tanks[i].o2 / 8)));
  hud();
  composer ? composer.render(dt) : renderer.render(scene, camera);
  // adaptive quality
  frames++; fpsT += dt; if (fpsT > 2) { const fps = frames / fpsT; frames = 0; fpsT = 0; if (fps < 26 && !shot) { lowFps++; if (lowFps >= 2 && renderer.getPixelRatio() > .75) { renderer.setPixelRatio(Math.max(.75, renderer.getPixelRatio() - .25)); composer?.setSize(innerWidth, innerHeight); lowFps = 0; } } $('fps').textContent = `${Math.round(fps)} fps · ${Q}`; }
  requestAnimationFrame(loop);
}
loop();
window.__ready = true;
