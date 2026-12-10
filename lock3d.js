// Cadenas 3D animé de la page d'accueil (three.js, MIT). Repli : le cadenas SVG reste affiché si WebGL manque.
import * as THREE from "./vendor/three.module.min.js";

const host = document.getElementById("lock3d");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function supportsWebGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); }
  catch { return false; }
}

if (host && supportsWebGL()) {
  const GREEN = 0x5be49b, DEEP = 0x0b2a1d;
  const W = () => host.clientWidth, H = () => host.clientHeight;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W(), H());
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  host.classList.add("is-3d");

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, W() / H(), 0.1, 100);
  const fit = () => { camera.aspect = W() / H(); camera.position.set(0, 0.6, Math.max(11.5, 19.5 / camera.aspect)); camera.updateProjectionMatrix(); };
  fit();

  // Lumières : ambiance verte, lumière clé blanche, contre-jour vert néon
  scene.add(new THREE.HemisphereLight(0xbfffe0, 0x020806, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(4, 5, 6); scene.add(key);
  const rim = new THREE.PointLight(GREEN, 60, 20); rim.position.set(-4, 2, -3); scene.add(rim);
  const under = new THREE.PointLight(0x2fd6ff, 18, 12); under.position.set(3, -3, 2); scene.add(under);

  // Environnement simple pour les reflets métalliques
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x03100a);
  const panel = (color, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); envScene.add(m); };
  panel(0xffffff, 0, 6, 4); panel(0x5be49b, -6, 1, 0); panel(0x1a8f5c, 6, -1, -2);
  scene.environment = pmrem.fromScene(envScene, 0.04).texture;

  const lock = new THREE.Group();
  scene.add(lock);

  // Corps : rectangle arrondi extrudé avec biseau
  const bw = 2.6, bh = 2.0, r = 0.32;
  const s = new THREE.Shape();
  s.moveTo(-bw / 2 + r, -bh / 2);
  s.lineTo(bw / 2 - r, -bh / 2); s.quadraticCurveTo(bw / 2, -bh / 2, bw / 2, -bh / 2 + r);
  s.lineTo(bw / 2, bh / 2 - r); s.quadraticCurveTo(bw / 2, bh / 2, bw / 2 - r, bh / 2);
  s.lineTo(-bw / 2 + r, bh / 2); s.quadraticCurveTo(-bw / 2, bh / 2, -bw / 2, bh / 2 - r);
  s.lineTo(-bw / 2, -bh / 2 + r); s.quadraticCurveTo(-bw / 2, -bh / 2, -bw / 2 + r, -bh / 2);
  // Trou de serrure découpé dans la forme
  const hole = new THREE.Path();
  hole.absarc(0, 0.12, 0.24, 0, Math.PI * 2, false);
  s.holes.push(hole);
  const depth = 0.8;
  const bodyGeo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 6, curveSegments: 24 });
  bodyGeo.translate(0, -0.55, -depth / 2);
  const metal = new THREE.MeshPhysicalMaterial({ color: 0x1f8a57, metalness: 0.85, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.15, emissive: DEEP, emissiveIntensity: 0.4 });
  const body = new THREE.Mesh(bodyGeo, metal);
  lock.add(body);

  // Arêtes néon du corps
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(bodyGeo, 25), new THREE.LineBasicMaterial({ color: GREEN, transparent: true, opacity: 0.9 }));
  lock.add(edges);

  // Bandes lumineuses gravées sur la face
  const stripMat = new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.85 });
  for (const y of [-1.25, 0.25]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.3, 0.025, 0.02), stripMat);
    strip.position.set(0, y, depth / 2 + 0.13); lock.add(strip);
  }

  // Cœur lumineux de la serrure (visible à travers le trou)
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, depth + 0.1, 32), new THREE.MeshBasicMaterial({ color: GREEN }));
  core.rotation.x = Math.PI / 2; core.position.set(0, -0.43, 0); lock.add(core);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.55, 0.05), new THREE.MeshBasicMaterial({ color: GREEN }));
  slot.position.set(0, -0.82, depth / 2 + 0.11); lock.add(slot);
  const keyLight = new THREE.PointLight(GREEN, 6, 3); keyLight.position.set(0, -0.5, 1); lock.add(keyLight);

  // Anse : tube en U
  const sr = 0.82, leg = 0.55;
  const path = new THREE.CurvePath();
  path.add(new THREE.LineCurve3(new THREE.Vector3(-sr, 0.3, 0), new THREE.Vector3(-sr, 0.3 + leg, 0)));
  const arc = new THREE.EllipseCurve(0, 0.3 + leg, sr, sr, Math.PI, 0, true);
  const arcPts = arc.getPoints(48).map(p => new THREE.Vector3(p.x, p.y, 0));
  path.add(new THREE.CatmullRomCurve3(arcPts));
  path.add(new THREE.LineCurve3(new THREE.Vector3(sr, 0.3 + leg, 0), new THREE.Vector3(sr, 0.3, 0)));
  const shackleMat = new THREE.MeshPhysicalMaterial({ color: 0xcfeee0, metalness: 1, roughness: 0.12, clearcoat: 1 });
  const shackle = new THREE.Mesh(new THREE.TubeGeometry(path, 160, 0.17, 32, false), shackleMat);
  lock.add(shackle);
  // Filet néon le long de l'anse
  const glowTube = new THREE.Mesh(new THREE.TubeGeometry(path, 160, 0.185, 12, false), new THREE.MeshBasicMaterial({ color: GREEN, wireframe: true, transparent: true, opacity: 0.12 }));
  lock.add(glowTube);

  // Anneaux orbitaux et cercle « holographique » au sol
  const rings = new THREE.Group(); scene.add(rings);
  const ringMat = o => new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: o, side: THREE.DoubleSide });
  const r1 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.012, 8, 160), ringMat(0.7)); r1.rotation.x = Math.PI / 2.3; rings.add(r1);
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.008, 8, 160), ringMat(0.35)); r2.rotation.set(Math.PI / 1.8, 0.5, 0); /* r2 retiré */
  const dotGeo = new THREE.SphereGeometry(0.06, 16, 16), dotMat = new THREE.MeshBasicMaterial({ color: 0xb8ffd9 });
  const sat1 = new THREE.Mesh(dotGeo, dotMat), sat2 = new THREE.Mesh(dotGeo, dotMat);
  r1.add(sat1);

  const floor = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.4, 96, 1), ringMat(0.12));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.75; scene.add(floor);
  const floorLine = new THREE.Mesh(new THREE.RingGeometry(2.38, 2.42, 96), ringMat(0.6));
  floorLine.rotation.x = -Math.PI / 2; floorLine.position.y = -1.75; scene.add(floorLine);
  // Rayon de balayage qui monte et descend
  const scan = new THREE.Mesh(new THREE.RingGeometry(1.95, 2.0, 96), ringMat(0.5));
  scan.rotation.x = -Math.PI / 2; scene.add(scan);

  // Particules
  const N = 260, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * Math.PI * 2, rad = 2 + Math.random() * 2.6;
    pos[i * 3] = Math.cos(a) * rad; pos[i * 3 + 1] = (Math.random() - 0.5) * 4.4; pos[i * 3 + 2] = Math.sin(a) * rad;
  }
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: GREEN, size: 0.035, transparent: true, opacity: 0.8 }));
  scene.add(particles);

  // ===== Bouclier cyber : prisme hexagonal en fil de fer + hexagones lumineux =====
  const shield = new THREE.Group(); scene.add(shield);
  const hexPts = (rad, z) => Array.from({ length: 7 }, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return new THREE.Vector3(Math.cos(a) * rad, Math.sin(a) * rad, z); });
  const lineMat = (o, c = GREEN) => new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: o });
  const front = hexPts(2.35, 0.9), back = hexPts(2.35, -0.9);
  shield.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(front), lineMat(0.75)));
  shield.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(back), lineMat(0.3)));
  const struts = []; for (let i = 0; i < 6; i++) struts.push(front[i], back[i]);
  shield.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(struts), lineMat(0.25)));
  const inner = new THREE.Line(new THREE.BufferGeometry().setFromPoints(hexPts(2.05, 0.9)), lineMat(0.35)); shield.add(inner);
  // coins de l'hexagone : petites balises
  const tickMat = new THREE.MeshBasicMaterial({ color: 0xb8ffd9 });
  front.slice(0, 6).forEach(v => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.09), tickMat); m.position.copy(v); shield.add(m); });
  shield.position.y = 0.05;

  // Texture de halo (dégradé radial) pour les ampoules et les impulsions
  const haloTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(220,255,236,1)"); gr.addColorStop(0.25, "rgba(91,228,155,.85)"); gr.addColorStop(1, "rgba(91,228,155,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const halo = (size, o = 1) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.set(size, size, 1); return sp; };

  // ===== Réseau : pistes de circuit vers des « ampoules » =====
  const net = new THREE.Group(); scene.add(net);
  // [côté, y de départ, coude x, y d'arrivée, x d'arrivée, z]
  const routes = [
    [-1, 0.9, -2.9, 1.9, -4.6, -0.6], [-1, 0.0, -3.1, 0.3, -5.2, -0.8], [-1, -0.9, -2.8, -1.4, -4.4, -0.4],
    [-1, 1.6, -2.0, 2.6, -3.0, -1.2],
    [1, 0.9, 2.9, 1.9, 4.6, -0.6], [1, 0.0, 3.1, -0.2, 5.2, -0.8], [1, -0.9, 2.8, -1.5, 4.4, -0.4],
    [1, 1.6, 2.0, 2.6, 3.0, -1.2],
  ];
  const links = [], bulbs = [];
  routes.forEach(([side, y0, kx, y1, ex, z], i) => {
    const sx = side * 2.35;
    const pts = [new THREE.Vector3(sx, y0, z * 0.2), new THREE.Vector3(kx - side * 0.35, y0, z * 0.6), new THREE.Vector3(kx, y1, z), new THREE.Vector3(ex, y1, z)];
    const curve = new THREE.CurvePath(); for (let k = 0; k < pts.length - 1; k++) curve.add(new THREE.LineCurve3(pts[k], pts[k + 1]));
    net.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat(0.55)));
    // point de soudure au départ
    const pad = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), new THREE.MeshBasicMaterial({ color: GREEN })); pad.position.copy(pts[0]); net.add(pad);
    // ampoule : verre + filament + halo
    const bulb = new THREE.Group(); bulb.position.copy(pts[3]);
    const glass = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 24), new THREE.MeshPhysicalMaterial({ color: 0x9dffc8, emissive: GREEN, emissiveIntensity: 1.2, transparent: true, opacity: 0.9, roughness: 0.1 }));
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.14, 16), new THREE.MeshStandardMaterial({ color: 0x9fb8ac, metalness: 1, roughness: 0.3 }));
    base.rotation.z = side * Math.PI / 2; base.position.x = -side * 0.2;
    const h = halo(1.3, 0.9);
    bulb.add(glass, base, h); net.add(bulb);
    bulbs.push({ glass, h, phase: i * 0.9 });
    // impulsion de données qui court le long de la piste
    const pulse = halo(0.35); net.add(pulse);
    links.push({ curve, pulse, speed: 0.22 + (i % 3) * 0.07, offset: i * 0.37 });
  });

  // Inclinaison suivant la souris
  let tx = 0, ty = 0;
  addEventListener("pointermove", e => { tx = (e.clientX / innerWidth - 0.5) * 0.5; ty = (e.clientY / innerHeight - 0.5) * 0.3; });

  addEventListener("resize", () => { renderer.setSize(W(), H()); fit(); });

  const clock = new THREE.Clock();
  const pose = t => {
    lock.rotation.y = -0.5 + Math.sin(t * 0.45) * 0.7 + tx;
    lock.rotation.x = 0.12 + ty;
    lock.position.y = Math.sin(t * 1.1) * 0.08;
    rings.rotation.y = t * 0.25;
    sat1.position.set(Math.cos(t * 1.2) * 2.6, Math.sin(t * 1.2) * 2.6, 0);
    particles.rotation.y = -t * 0.06;
    shield.rotation.y = Math.sin(t * 0.3) * 0.25 + tx * 0.6; shield.rotation.x = ty * 0.6;
    inner.rotation.z = t * 0.2;
    net.rotation.y = tx * 0.35; net.rotation.x = ty * 0.4;
    links.forEach(l => { const u = (t * l.speed + l.offset) % 1; l.pulse.position.copy(l.curve.getPointAt(u)); l.pulse.material.opacity = Math.sin(u * Math.PI); });
    bulbs.forEach(b => { const k = 0.55 + 0.45 * Math.max(0, Math.sin(t * 1.6 + b.phase)); b.h.material.opacity = k; b.glass.material.emissiveIntensity = 0.5 + k * 1.2; });
    scan.position.y = -1.75 + ((t * 0.6) % 3.8);
    scan.material.opacity = 0.5 * (1 - ((t * 0.6) % 3.8) / 3.8);
    const pulse = 0.75 + Math.sin(t * 2.4) * 0.25;
    core.material.color.setRGB(0.36 * pulse, 0.89 * pulse, 0.61 * pulse);
    keyLight.intensity = 4 + pulse * 4;
  };
  const loop = () => { pose(clock.getElapsedTime()); renderer.render(scene, camera); if (!reduce) requestAnimationFrame(loop); };
  loop();
}
