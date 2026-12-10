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
  camera.position.set(0, 0.9, 10);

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
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.008, 8, 160), ringMat(0.35)); r2.rotation.set(Math.PI / 1.8, 0.5, 0); rings.add(r2);
  const dotGeo = new THREE.SphereGeometry(0.06, 16, 16), dotMat = new THREE.MeshBasicMaterial({ color: 0xb8ffd9 });
  const sat1 = new THREE.Mesh(dotGeo, dotMat), sat2 = new THREE.Mesh(dotGeo, dotMat);
  r1.add(sat1); r2.add(sat2);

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

  // Inclinaison suivant la souris
  let tx = 0, ty = 0;
  addEventListener("pointermove", e => { tx = (e.clientX / innerWidth - 0.5) * 0.5; ty = (e.clientY / innerHeight - 0.5) * 0.3; });

  addEventListener("resize", () => { renderer.setSize(W(), H()); camera.aspect = W() / H(); camera.updateProjectionMatrix(); });

  const clock = new THREE.Clock();
  const pose = t => {
    lock.rotation.y = -0.5 + Math.sin(t * 0.45) * 0.7 + tx;
    lock.rotation.x = 0.12 + ty;
    lock.position.y = Math.sin(t * 1.1) * 0.08;
    rings.rotation.y = t * 0.25;
    sat1.position.set(Math.cos(t * 1.2) * 2.6, Math.sin(t * 1.2) * 2.6, 0);
    sat2.position.set(Math.cos(-t * 0.8) * 3.0, Math.sin(-t * 0.8) * 3.0, 0);
    particles.rotation.y = -t * 0.06;
    scan.position.y = -1.75 + ((t * 0.6) % 3.8);
    scan.material.opacity = 0.5 * (1 - ((t * 0.6) % 3.8) / 3.8);
    const pulse = 0.75 + Math.sin(t * 2.4) * 0.25;
    core.material.color.setRGB(0.36 * pulse, 0.89 * pulse, 0.61 * pulse);
    keyLight.intensity = 4 + pulse * 4;
  };
  const loop = () => { pose(clock.getElapsedTime()); renderer.render(scene, camera); if (!reduce) requestAnimationFrame(loop); };
  loop();
}
