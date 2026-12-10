// Cadenas-bouclier 3D dans un tunnel de données binaires (three.js, MIT).
// Repli : le cadenas SVG reste affiché si WebGL manque ; animation figée si l'utilisateur réduit les mouvements.
import * as THREE from "./vendor/three.module.min.js";

const host = document.getElementById("lock3d");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const webgl = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } })();

if (host && webgl) {
  const GREEN = 0x5be49b, MINT = 0xb8ffd9, TEAL = 0x2fd6c0, BG = 0x050807;
  const W = () => host.clientWidth, H = () => host.clientHeight;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W(), H());
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  host.classList.add("is-3d");

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(BG, 11, 30);
  const camera = new THREE.PerspectiveCamera(34, W() / H(), 0.1, 100);
  const fit = () => { camera.aspect = W() / H(); camera.position.set(0, 0, Math.max(10.5, 11 / camera.aspect)); camera.updateProjectionMatrix(); };
  fit();

  scene.add(new THREE.HemisphereLight(0xbfffe0, 0x020806, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 6); scene.add(key);
  const rim = new THREE.PointLight(GREEN, 50, 20); rim.position.set(-3, 2, -3); scene.add(rim);

  // Reflets pour les métaux
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene(); env.background = new THREE.Color(0x03100a);
  [[0xffffff, 0, 6, 4], [GREEN, -6, 1, 0], [TEAL, 6, -1, -2]].forEach(([c, x, y, z]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); });
  scene.environment = pmrem.fromScene(env, 0.04).texture;

  // Textures dessinées sur canvas
  const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const haloTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(200,255,228,1)"); gr.addColorStop(0.3, "rgba(91,228,155,.55)"); gr.addColorStop(1, "rgba(91,228,155,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
  const halo = (size, o) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.set(size, size, 1); return s; };

  // ===== Cadenas-bouclier =====
  const lock = new THREE.Group(); scene.add(lock);
  const SW = 1.35, TOP = 1.05, MID = -0.15, TIP = -1.95, R = 0.28;
  const shieldShape = (k = 1) => {
    const s = new THREE.Shape();
    s.moveTo((-SW + R) * k, TOP * k);
    s.lineTo((SW - R) * k, TOP * k); s.quadraticCurveTo(SW * k, TOP * k, SW * k, (TOP - R) * k);
    s.lineTo(SW * k, MID * k);
    s.bezierCurveTo(SW * k, -1.05 * k, 0.55 * k, -1.6 * k, 0, TIP * k);
    s.bezierCurveTo(-0.55 * k, -1.6 * k, -SW * k, -1.05 * k, -SW * k, MID * k);
    s.lineTo(-SW * k, (TOP - R) * k); s.quadraticCurveTo(-SW * k, TOP * k, (-SW + R) * k, TOP * k);
    return s;
  };
  const keyhole = () => {
    const p = new THREE.Path();
    const cy = -0.05, r = 0.22;
    p.absarc(0, cy, r, -Math.PI / 2 + 0.55, Math.PI * 1.5 - 0.55, false);
    p.lineTo(-0.1, cy - 0.62); p.lineTo(0.1, cy - 0.62); p.closePath();
    return p;
  };
  const shape = shieldShape(); shape.holes.push(keyhole());
  const depth = 0.55;
  const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.08, bevelSegments: 5, curveSegments: 40 });
  bodyGeo.translate(0, 0, -depth / 2);
  lock.add(new THREE.Mesh(bodyGeo, new THREE.MeshPhysicalMaterial({ color: 0x0d3b29, metalness: 0.7, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12, emissive: 0x04261a, emissiveIntensity: 0.6 })));

  // Contours néon avant et arrière
  const outline = (z, o) => { const pts = shieldShape(1.06).getPoints(80).map(p => new THREE.Vector3(p.x, p.y, z)); pts.push(pts[0]); return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: MINT, transparent: true, opacity: o })); };
  lock.add(outline(depth / 2 + 0.1, 0.95), outline(-depth / 2 - 0.1, 0.35));

  // Face avant : circuits et hexagones lumineux
  const faceTex = canvasTex(1024, 1024, (g, w, h) => {
    const X = x => (x + SW) / (2 * SW) * w, Y = y => (1 - (y - TIP) / (TOP - TIP)) * h;
    g.lineCap = "round"; g.lineJoin = "round";
    const glow = (col, blur) => { g.strokeStyle = col; g.fillStyle = col; g.shadowColor = col; g.shadowBlur = blur; };
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) {
      const side = i % 2 ? 1 : -1;
      let x = side * (0.35 + rnd() * 0.25), y = -1.2 + rnd() * 2.1;
      glow(rnd() > 0.7 ? "rgba(47,214,192,.85)" : "rgba(91,228,155,.8)", 10);
      g.lineWidth = 3 + rnd() * 2;
      g.beginPath(); g.moveTo(X(x), Y(y));
      for (let k = 0; k < 3; k++) {
        const dx = side * (0.12 + rnd() * 0.3);
        x += dx; if (rnd() > 0.5) y += (rnd() > 0.5 ? 1 : -1) * Math.abs(dx);
        g.lineTo(X(x), Y(y));
      }
      g.stroke();
      g.beginPath(); g.arc(X(x), Y(y), 7, 0, Math.PI * 2); g.lineWidth = 3; g.stroke();
    }
    const hex = (cx, cy, r, fill) => { g.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; g.lineTo(X(cx) + Math.cos(a) * r, Y(cy) + Math.sin(a) * r); } g.closePath(); fill ? g.fill() : g.stroke(); };
    glow("rgba(91,228,155,.9)", 14); g.lineWidth = 3;
    [[-0.85, 0.65, 34, 0], [0.8, 0.55, 26, 1], [-0.7, -0.55, 22, 1], [0.9, -0.35, 38, 0], [0.45, 0.8, 16, 1], [-0.35, -1.1, 18, 0], [0.4, -1.15, 24, 1], [-1.0, 0.0, 16, 0]].forEach(([x, y, r, f]) => {
      if (f) { g.fillStyle = "rgba(91,228,155,.35)"; hex(x, y, r, 1); g.strokeStyle = "rgba(184,255,217,.9)"; hex(x, y, r, 0); g.strokeStyle = "rgba(91,228,155,.9)"; }
      else hex(x, y, r, 0);
    });
    glow("rgba(184,255,217,1)", 24); g.lineWidth = 6;
    g.beginPath(); g.arc(X(0), Y(-0.05), 0.34 / (2 * SW) * w, 0, Math.PI * 2); g.stroke();
  });
  const faceGeo = new THREE.ShapeGeometry(shape, 40);
  const uv = faceGeo.attributes.uv, pos = faceGeo.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + SW) / (2 * SW), (pos.getY(i) - TIP) / (TOP - TIP));
  const face = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  face.position.z = depth / 2 + 0.105; lock.add(face);

  // Lumière au cœur de la serrure
  const core = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.1), new THREE.MeshBasicMaterial({ color: GREEN }));
  core.position.set(0, -0.3, -depth / 2 - 0.02); lock.add(core);
  const coreGlow = halo(1.6, 0.9); coreGlow.position.set(0, -0.25, -depth / 2 - 0.3); lock.add(coreGlow);
  const keyLight = new THREE.PointLight(GREEN, 6, 3); keyLight.position.set(0, -0.3, 1); lock.add(keyLight);

  // Anse : chrome + gaine néon
  const sr = 0.78, base = TOP - 0.05, leg = 0.45;
  const path = new THREE.CurvePath();
  path.add(new THREE.LineCurve3(new THREE.Vector3(-sr, base, 0), new THREE.Vector3(-sr, base + leg, 0)));
  path.add(new THREE.CatmullRomCurve3(new THREE.EllipseCurve(0, base + leg, sr, sr, Math.PI, 0, true).getPoints(48).map(p => new THREE.Vector3(p.x, p.y, 0))));
  path.add(new THREE.LineCurve3(new THREE.Vector3(sr, base + leg, 0), new THREE.Vector3(sr, base, 0)));
  lock.add(new THREE.Mesh(new THREE.TubeGeometry(path, 160, 0.15, 32, false), new THREE.MeshPhysicalMaterial({ color: 0x9fe6c3, metalness: 1, roughness: 0.15, clearcoat: 1, emissive: 0x0a3a24, emissiveIntensity: 0.5 })));
  lock.add(new THREE.Mesh(new THREE.TubeGeometry(path, 160, 0.21, 16, false), new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false })));

  const back = halo(7.5, 0.45); back.position.z = -3; scene.add(back);

  // ===== Tunnel de données : 0, 1 et petits carrés qui viennent vers nous =====
  const glyph = (draw) => canvasTex(64, 64, (g) => { g.fillStyle = "#fff"; g.strokeStyle = "#fff"; draw(g); });
  const digit = d => glyph(g => { g.font = "bold 50px ui-monospace, 'DejaVu Sans Mono', monospace"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(d, 32, 34); });
  const texSq = glyph(g => { g.lineWidth = 6; g.strokeRect(12, 12, 40, 40); g.globalAlpha = 0.35; g.fillRect(12, 12, 40, 40); });
  const NEAR = 7, FAR = -40, SPOKES = 56;
  const streams = [];
  const makeStream = (tex, count, size, colors) => {
    const p = new Float32Array(count * 3), c = new Float32Array(count * 3);
    const col = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const a = Math.floor(Math.random() * SPOKES) / SPOKES * Math.PI * 2 + (Math.random() - 0.5) * 0.04;
      const r = 3.1 + Math.pow(Math.random(), 1.4) * 5.5;
      p[i * 3] = Math.cos(a) * r * 1.45; p[i * 3 + 1] = Math.sin(a) * r; p[i * 3 + 2] = FAR + Math.random() * (NEAR - FAR);
      col.set(colors[Math.floor(Math.random() * colors.length)]).multiplyScalar(0.6 + Math.random() * 0.8);
      c.set([col.r, col.g, col.b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(p, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(c, 3));
    streams.push({ geo, speed: 3 + Math.random() * 1.5 });
    return new THREE.Points(geo, new THREE.PointsMaterial({ map: tex, size, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, alphaTest: 0.02 }));
  };
  const tunnel = new THREE.Group(); scene.add(tunnel);
  tunnel.add(makeStream(digit("0"), 1800, 1.25, [GREEN, GREEN, MINT, TEAL]));
  tunnel.add(makeStream(digit("1"), 1800, 1.25, [GREEN, GREEN, MINT, TEAL]));
  tunnel.add(makeStream(texSq, 1800, 0.85, [GREEN, TEAL, 0x1f8a57]));

  let tx = 0, ty = 0;
  addEventListener("pointermove", e => { tx = (e.clientX / innerWidth - 0.5) * 0.4; ty = (e.clientY / innerHeight - 0.5) * 0.25; });
  addEventListener("resize", () => { renderer.setSize(W(), H()); fit(); });

  const clock = new THREE.Clock(); let last = 0;
  const frame = () => {
    const t = clock.getElapsedTime(), dt = Math.min(t - last, 0.05); last = t;
    lock.rotation.y = Math.sin(t * 0.5) * 0.38 + tx;
    lock.rotation.x = ty;
    lock.position.y = 0.25 + Math.sin(t * 1.1) * 0.07;
    tunnel.rotation.z = t * 0.04;
    tunnel.rotation.y = tx * 0.3; tunnel.rotation.x = ty * 0.3;
    for (const s of streams) {
      const a = s.geo.attributes.position.array;
      for (let i = 2; i < a.length; i += 3) { a[i] += dt * s.speed; if (a[i] > NEAR) a[i] = FAR; }
      s.geo.attributes.position.needsUpdate = true;
    }
    const pulse = 0.7 + Math.sin(t * 2.2) * 0.3;
    core.material.color.setRGB(0.36 * pulse, 0.89 * pulse, 0.61 * pulse);
    coreGlow.material.opacity = 0.5 + pulse * 0.5;
    keyLight.intensity = 3 + pulse * 5;
    back.material.opacity = 0.35 + pulse * 0.12;
    renderer.render(scene, camera);
    if (!reduce) requestAnimationFrame(frame);
  };
  frame();
}
