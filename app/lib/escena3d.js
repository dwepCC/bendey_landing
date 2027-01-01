// Maqueta 3D de la portada (tienda y restaurante). Sin imágenes externas: todo se modela o se dibuja aquí.
// Se carga aparte y solo en el navegador; mientras tanto, o si el equipo no puede, queda la foto de la maqueta.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const AB = 4.4, AH = 2.75, Y0 = 0.5, ANCHO = 5.5, FONDO = 2.5; // abertura y edificio
const TEMAS = {
  tienda: { muro: '#ffd978', muro2: '#f7c444', zocalo: '#2b5f9e', raya: '#1f4f8f', letrero: '#17406f', texto: 'Tu tienda', piso: '#dfe7ee', borde: '#b7c5d2', pasto: '#9ccf8a', sol: '#fff1d0', cielo: '#dcecff', suelo: '#ffe9b8', fuerza: 2.5, interior: '#eef4fa' },
  resto: { muro: '#f2a68c', muro2: '#e38468', zocalo: '#8c2f33', raya: '#b93a3a', letrero: '#7a1f22', texto: 'Tu restaurante', piso: '#eadfd8', borde: '#cbb5aa', pasto: '#8dba82', sol: '#ffd3a1', cielo: '#ffe3d6', suelo: '#f4b9a0', fuerza: 2.4, interior: '#fdeee6' }
};
const PIEL = ['#d99a6c', '#c98757', '#e3ab7f'];
const ROPA = { tienda: ['#d6493f', '#3a8a63', '#4a80d6'], resto: ['#3a8a63', '#4a80d6', '#e0a021'] };
const PELO = ['#2b1a12', '#a7adb4', '#4a2a18'];

export function crear(lienzo, opciones) {
  const quieto = opciones.quieto;
  const r = new T.WebGLRenderer({ canvas: lienzo, alpha: true, antialias: true, powerPreference: 'low-power' });
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  r.localClippingEnabled = true; r.toneMapping = T.NoToneMapping;
  const esc = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 0.1, 100);
  const hemi = new T.HemisphereLight('#ffffff', '#ffffff', 1.5), sol = new T.DirectionalLight('#ffffff', 2.4);
  sol.position.set(5, 8, 7); sol.castShadow = true; sol.shadow.mapSize.set(1536, 1536); sol.shadow.radius = 5; sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.03;
  Object.assign(sol.shadow.camera, { left: -6, right: 6, top: 6.5, bottom: -4, near: 1, far: 24 });
  esc.add(hemi, sol);
  const corte = new T.Plane(new T.Vector3(0, -1, 0), Y0 + AH);

  let mundo, cortina, gente = [], luces = [], modo = opciones.modo, abierta = false, servidos = 0;
  let pC = 0, pK = 0, jalon = 0, mx = 0, my = 0, sx = 0, sy = 0, W = 1, H = 1, panelW = 600, vivo = true, visible = true, pedido = 0, antes = 0;

  const mat = (color, o) => new T.MeshStandardMaterial({ color, roughness: 0.78, ...o });
  const pon = (g, geo, m, x = 0, y = 0, z = 0, sombra = true) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); q.castShadow = sombra; q.receiveShadow = true; g.add(q); return q; };
  const caja = (w, h, d, rr = 0.06) => new RoundedBoxGeometry(w, h, d, 4, Math.min(rr, w / 2.01, h / 2.01, d / 2.01));

  function rotulo(texto, color, w, h, px) {
    const c = document.createElement('canvas'); c.width = w * 200; c.height = h * 200;
    const k = c.getContext('2d'); k.fillStyle = color; k.textAlign = 'center'; k.textBaseline = 'middle';
    let t = px; do { k.font = `${t}px "Lilita One", "Arial Black", sans-serif`; t -= 4; } while (k.measureText(texto).width > c.width * 0.94);
    k.fillText(texto, c.width / 2, c.height * 0.54);
    const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 8;
    return new T.MeshStandardMaterial({ map: x, transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2 });
  }
  const forma = (w, h, a, abajo) => { // rectángulo de esquinas redondas
    const s = new T.Shape(), x = -w / 2; const b = abajo ? a : 0.001;
    s.moveTo(x + b, 0); s.lineTo(x + w - b, 0); s.quadraticCurveTo(x + w, 0, x + w, b); s.lineTo(x + w, h - a); s.quadraticCurveTo(x + w, h, x + w - a, h); s.lineTo(x + a, h); s.quadraticCurveTo(x, h, x, h - a); s.lineTo(x, b); s.quadraticCurveTo(x, 0, x + b, 0); return s;
  };
  const saca = (s, d, b = 0.05) => new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 24 });

  function persona(i, t) {
    const g = new T.Group(), alto = [1, 1.08, 0.8][i];
    const ropa = mat(ROPA[t][i]), piel = mat(PIEL[i]), pelo = mat(PELO[i]), ojo = mat('#1d1d22', { roughness: 0.3 });
    const perfil = [[0, 0], [0.3, 0], [0.34, 0.06], [0.33, 0.3], [0.27, 0.62], [0.17, 0.82], [0.0, 0.88]].map((p) => new T.Vector2(...p));
    pon(g, new T.LatheGeometry(new T.SplineCurve(perfil).getPoints(28), 32), ropa);
    pon(g, new T.SphereGeometry(0.27, 32, 24), piel, 0, 1.08, 0);
    const casco = pon(g, new T.SphereGeometry(0.292, 32, 20, 0, Math.PI * 2, 0, Math.PI * (i === 1 ? 0.42 : 0.5)), pelo, 0, 1.1, -0.025); casco.rotation.x = -0.32;
    if (i !== 1) { const c = pon(g, new T.SphereGeometry(0.2, 24, 18), pelo, 0, 0.98, -0.16); c.scale.set(1.2, 1.25, 0.8); }
    for (const s of [-1, 1]) { pon(g, new T.SphereGeometry(0.031, 12, 10), ojo, s * 0.095, 1.09, 0.25, false); const b = pon(g, new T.CapsuleGeometry(0.065, 0.3, 6, 12), ropa, s * 0.31, 0.52, 0.06); b.rotation.z = s * 0.28; pon(g, new T.SphereGeometry(0.07, 14, 12), piel, s * 0.37, 0.33, 0.08); }
    const risa = new T.Mesh(new T.TorusGeometry(0.07, 0.012, 8, 20, Math.PI * 0.8), ojo); risa.position.set(0, 1.03, 0.262); risa.rotation.z = Math.PI * 1.1; g.add(risa);
    g.scale.setScalar(alto * 0.98); return g;
  }
  function planta(g, x, z, e = 1) {
    const p = new T.Group(); pon(p, new T.CylinderGeometry(0.24, 0.17, 0.38, 28), mat('#c9744e'), 0, 0.19, 0);
    const v = mat('#4f9a5b'); [[0, 0.62, 0, 0.27], [0.16, 0.5, 0.08, 0.19], [-0.17, 0.52, 0.03, 0.2], [0.02, 0.82, -0.02, 0.17]].forEach((q) => pon(p, new T.IcosahedronGeometry(q[3], 3), v, q[0], q[1], q[2]));
    p.position.set(x, 0, z); p.scale.setScalar(e); g.add(p);
  }
  function cajon(g, x, z, color, giro = 0, y = 0) {
    const c = new T.Group(), m = mat('#c99257'); pon(c, caja(0.72, 0.08, 0.5, 0.02), m, 0, 0.05, 0);
    for (const s of [-1, 1]) { pon(c, caja(0.72, 0.24, 0.045, 0.02), m, 0, 0.17, s * 0.24); pon(c, caja(0.045, 0.24, 0.5, 0.02), m, s * 0.34, 0.17, 0); }
    const f = mat(color, { roughness: 0.5 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) pon(c, new T.SphereGeometry(0.088, 18, 14), f, -0.24 + i * 0.16, 0.26 + ((i + j) % 2) * 0.03, -0.15 + j * 0.15);
    c.position.set(x, y, z); c.rotation.y = giro; g.add(c);
  }

  function armar(tema) {
    if (mundo) { esc.remove(mundo); mundo.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } }); }
    const t = TEMAS[tema], g = mundo = new T.Group(); gente = []; luces = [];
    hemi.color.set(t.cielo); hemi.groundColor.set(t.suelo); hemi.intensity = 2.05; sol.color.set(t.sol); sol.intensity = t.fuerza;
    const muro = mat(t.muro), muro2 = mat(t.muro2), blanco = mat('#fffdf8'), raya = mat(t.raya), madera = mat('#c48a4c');
    // isla redonda
    const isla = (rx, rz, h, y, m) => { const q = pon(g, new T.CylinderGeometry(1, 0.985, h, 96), m, 0, y, 0.35); q.scale.set(rx, 1, rz); return q; };
    isla(4.15, 3.05, 0.16, -0.08, mat(t.piso)); isla(4.45, 3.35, 0.2, -0.2, mat(t.borde)); isla(4.8, 3.7, 0.34, -0.42, mat(t.pasto));
    // fachada con remate curvo y hueco
    const f = new T.Shape(), x = ANCHO / 2, hm = 4.15;
    f.moveTo(-x + 0.001, 0); f.lineTo(x, 0); f.lineTo(x, hm - 0.35); f.quadraticCurveTo(x, hm, x - 0.35, hm);
    f.lineTo(1.75, hm); f.bezierCurveTo(1.35, hm, 1.35, hm + 0.72, 0, hm + 0.72); f.bezierCurveTo(-1.35, hm + 0.72, -1.35, hm, -1.75, hm);
    f.lineTo(-x + 0.35, hm); f.quadraticCurveTo(-x, hm, -x, hm - 0.35); f.lineTo(-x, 0);
    const hueco = new T.Path(), a = AB / 2, e = 0.16, y1 = Y0 + AH;
    hueco.moveTo(-a + e, Y0); hueco.quadraticCurveTo(-a, Y0, -a, Y0 + e); hueco.lineTo(-a, y1); hueco.lineTo(a, y1); hueco.lineTo(a, Y0 + e); hueco.quadraticCurveTo(a, Y0, a - e, Y0); hueco.lineTo(-a + e, Y0); f.holes.push(hueco);
    pon(g, saca(f, 0.16, 0.045), muro, 0, 0, -0.16);
    // cuerpo
    const pared = (w, h, d, px, py, pz, m) => pon(g, caja(w, h, d, 0.1), m, px, py, pz);
    pared(0.2, 3.95, FONDO, -x + 0.06, 1.98, -FONDO / 2 - 0.05, muro2); pared(0.2, 3.95, FONDO, x - 0.06, 1.98, -FONDO / 2 - 0.05, muro2);
    pared(ANCHO - 0.1, 0.2, FONDO, 0, 3.86, -FONDO / 2 - 0.05, muro2); pared(ANCHO - 0.1, 3.95, 0.16, 0, 1.98, -FONDO - 0.02, muro2);
    for (const s of [-1, 1]) pon(g, caja(0.5, 0.52, 0.12, 0.05), mat(t.zocalo), s * (x - 0.27), 0.26, 0.03);
    pon(g, caja(ANCHO + 0.06, 0.34, 0.1, 0.05), mat(t.zocalo), 0, 0.17, 0.02);
    for (const s of [-1, 1]) { const v = pon(g, caja(0.06, 1.1, 0.9, 0.03), mat('#bfe0f2', { roughness: 0.25 }), s * (x + 0.055), 2.1, -1.25); pon(g, caja(0.05, 1.3, 1.1, 0.03), blanco, s * (x + 0.035), 2.1, -1.25); v.castShadow = false; }
    // mostrador y repisas
    pon(g, caja(AB + 0.16, 0.12, 0.62, 0.05), madera, 0, Y0 - 0.02, -0.02);
    pon(g, new T.PlaneGeometry(AB + 0.5, AH + 0.5), mat(t.interior), 0, Y0 + AH / 2, -1.2, false);
    const col = tema === 'tienda' ? ['#e4572e', '#f5b800', '#3a6fc4', '#57a773', '#ffffff', '#f08a4b'] : ['#ffffff', '#d9a05b', '#7a3b2e', '#57a773', '#f5b800', '#ffffff'];
    for (let k = 0; k < 3; k++) { const y = Y0 + 0.5 + k * 0.78; pon(g, caja(AB - 0.1, 0.07, 0.4, 0.03), madera, 0, y, -0.95); for (let i = 0; i < 11; i++) { const q = (i * 5 + k * 3) % 6, m = mat(col[q], { roughness: 0.5 }), px = -1.95 + i * 0.39; if (q % 3 === 0) pon(g, new T.CylinderGeometry(0.1, 0.1, 0.3, 20), m, px, y + 0.19, -0.92); else if (q % 3 === 1) pon(g, caja(0.22, 0.36, 0.15, 0.03), m, px, y + 0.22, -0.92); else { pon(g, new T.CapsuleGeometry(0.085, 0.2, 6, 16), m, px, y + 0.22, -0.92); pon(g, new T.CylinderGeometry(0.035, 0.035, 0.12, 12), blanco, px, y + 0.46, -0.92); } } }
    // cortina metálica
    cortina = new T.Group(); const lama = new T.MeshStandardMaterial({ color: '#e3eaf1', roughness: 0.42, metalness: 0.15, clippingPlanes: [corte] }), gl = caja(AB + 0.1, 0.15, 0.075, 0.035), n = 19;
    for (let i = 0; i < n; i++) pon(cortina, gl, lama, 0, Y0 + 0.09 + i * 0.146, -0.1);
    const mt = rotulo('Hay 3 clientes esperando', t.letrero, 3.8, 0.8, 92); mt.clippingPlanes = [corte]; pon(cortina, new T.PlaneGeometry(3.8, 0.8), mt, 0, Y0 + 1.2, -0.055, false);
    const jal = new T.MeshStandardMaterial({ color: t.zocalo, roughness: 0.4, clippingPlanes: [corte] }); pon(cortina, caja(0.85, 0.1, 0.12, 0.05), jal, 0, Y0 + 0.2, -0.02);
    g.add(cortina);
    // toldo curvo a rayas
    const nt = 11, wt = (AB + 0.5) / nt, pasos = 14, perfil = (s) => [0.02 + 1.02 * Math.sin(s * Math.PI / 2), 0.62 * (Math.cos(s * Math.PI / 2) - 1)];
    const toldo = new T.Group(); toldo.position.set(0, y1 + 0.42, 0);
    for (let i = 0; i < nt; i++) {
      const pos = [], idx = [], xa = -(AB + 0.5) / 2 + i * wt;
      for (let s = 0; s <= pasos; s++) { const [z, y] = perfil(s / pasos); pos.push(xa, y, z, xa + wt, y, z); if (s < pasos) { const q = s * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } }
      const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); ge.setIndex(idx); ge.computeVertexNormals();
      const m = (i % 2 ? blanco : raya).clone(); m.side = T.DoubleSide; pon(toldo, ge, m);
      const o = new T.Shape(); o.moveTo(0, 0); o.lineTo(wt, 0); o.lineTo(wt, -0.1); o.absarc(wt / 2, -0.1, wt / 2, 0, -Math.PI, true); o.lineTo(0, 0);
      pon(toldo, new T.ExtrudeGeometry(o, { depth: 0.035, bevelEnabled: false, curveSegments: 16 }), m, xa, -0.62, 1.02);
    }
    g.add(toldo);
    // letrero
    const pl = saca(forma(3.1, 0.66, 0.3, true), 0.09, 0.03); pon(g, pl, mat(t.letrero), 0, 3.9, 0.06); pon(g, new T.PlaneGeometry(2.95, 0.6), rotulo(t.texto, '#fffdf6', 2.95, 0.6, 92), 0, 4.23, 0.2, false);
    // farol
    const far = new T.Group(); pon(far, new T.CylinderGeometry(0.045, 0.06, 2.7, 18), mat('#3b4653'), 0, 1.35, 0); pon(far, new T.CylinderGeometry(0.16, 0.2, 0.12, 24), mat('#3b4653'), 0, 0.06, 0); pon(far, new T.SphereGeometry(0.2, 28, 20), mat('#fff3cf', { emissive: '#ffd36b', emissiveIntensity: tema === 'resto' ? 0.9 : 0.25 }), 0, 2.84, 0, false); far.position.set(-3.45, 0, 1.1); g.add(far);
    if (tema === 'tienda') { cajon(g, -2.15, 0.75, '#f08a24', 0.15); cajon(g, -2.2, 0.72, '#d6493f', -0.1, 0.36); cajon(g, -1.3, 0.95, '#8dbb3c', -0.12); planta(g, 3.15, 0.15, 1.1); planta(g, -3.1, -0.3, 0.95); }
    else {
      const mesa = (px, pz) => { const q = new T.Group(); pon(q, new T.CylinderGeometry(0.5, 0.5, 0.06, 40), blanco, 0, 0.74, 0); pon(q, new T.CylinderGeometry(0.05, 0.05, 0.72, 16), mat('#3b4653'), 0, 0.37, 0); pon(q, new T.CylinderGeometry(0.24, 0.27, 0.05, 28), mat('#3b4653'), 0, 0.03, 0); pon(q, new T.CylinderGeometry(0.2, 0.15, 0.04, 28), mat('#fdf3ea'), 0.1, 0.79, 0.08); pon(q, new T.SphereGeometry(0.1, 20, 14), mat('#e0a021'), 0.1, 0.83, 0.08).scale.y = 0.6; pon(q, new T.CylinderGeometry(0.06, 0.05, 0.17, 18), mat('#7c2f55', { roughness: 0.3 }), -0.2, 0.86, 0.02); for (const s of [-1, 1]) { pon(q, caja(0.4, 0.07, 0.4, 0.03), raya, s * 0.78, 0.44, 0); pon(q, caja(0.07, 0.5, 0.4, 0.03), raya, s * 0.97, 0.7, 0); pon(q, new T.CylinderGeometry(0.17, 0.13, 0.42, 16), mat('#3b4653'), s * 0.78, 0.21, 0); } q.position.set(px, 0, pz); g.add(q); };
      mesa(-2.0, 1.35); planta(g, 3.15, 0.1, 1.1); planta(g, -3.15, -0.3, 1);
      const cc = new T.CatmullRomCurve3([new T.Vector3(-3.45, 2.75, 1.1), new T.Vector3(-3.0, 2.75, 0.7), new T.Vector3(-x, 3.7, 0.1)]);
      pon(g, new T.TubeGeometry(cc, 30, 0.012, 6), mat('#5a3a33'), 0, 0, 0, false); cc.getPoints(5).slice(1, -1).forEach((p) => luces.push(pon(g, new T.SphereGeometry(0.06, 16, 12), mat('#ffe9a8', { emissive: '#ffc44d', emissiveIntensity: 1 }), p.x, p.y - 0.07, p.z, false)));
    }
    // clientes
    const sit = tema === 'tienda' ? [[0.55, 1.75, 0.35], [1.55, 1.9, 0.1], [2.45, 1.75, -0.2]] : [[0.75, 1.9, 0.3], [1.65, 1.95, 0.1], [2.5, 1.75, -0.2]];
    for (let i = 0; i < 3; i++) { const p = persona(i, tema); p.position.set(sit[i][0], 0, sit[i][1]); p.rotation.y = sit[i][2]; p.userData = { x: sit[i][0], z: sit[i][1], ida: 0, giro: sit[i][2] }; g.add(p); gente.push(p); }
    const foco = new T.PointLight('#fff1cf', 7, 6, 1.6); foco.position.set(0, Y0 + AH - 0.3, -0.35); g.add(foco); esc.add(g);
  }

  const suave = (v) => v * v * (3 - 2 * v), mezcla = (a, b, k) => a + (b - a) * k;
  const ppuFin = () => panelW / AB;
  const altoVal = () => Y0 + AH + 0.42 - 0.62 - 0.1 - (AB + 0.5) / 22; // borde de los flecos
  function camaras(k) {
    const tan = Math.tan(T.MathUtils.degToRad(cam.fov / 2)), asp = W / H;
    const d1 = Math.max(6.9 / (2 * tan), 10.9 / (2 * tan * asp));
    const ang = 0.46 + sx * 0.3, ele = 0.22 - sy * 0.1, mira = [0.12, 1.72, 0.3];
    const a = [Math.sin(ang) * Math.cos(ele) * d1, mira[1] + Math.sin(ele) * d1, mira[2] + Math.cos(ang) * Math.cos(ele) * d1];
    const d2 = H / (2 * ppuFin() * tan), ppu = ppuFin();
    // el remate se corta un poco arriba para dar sitio al panel
    const cy = 4.95 - (H / 2 + (W < 560 ? 12 : 62)) / ppu, dz = d2;
    cam.position.set(mezcla(a[0], sx * 0.25 * k, k), mezcla(a[1], cy, k), mezcla(a[2], dz, k));
    cam.lookAt(mezcla(mira[0], 0, k), mezcla(mira[1], cy, k), mezcla(mira[2], 0, k));
  }
  function medidas() { // dónde va el panel, ya con la cámara de frente
    const g1 = [sx, sy]; sx = 0; sy = 0; camaras(1); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    const v = new T.Vector3(0, altoVal(), 1.05).project(cam); [sx, sy] = g1; return { arriba: Math.round((1 - v.y) / 2 * H), ancho: panelW };
  }
  function pinta(t) {
    pedido = 0; if (!vivo) return; const dt = Math.min(0.05, (t - antes) / 1000 || 0.016); antes = t;
    const paso = quieto ? 1 : dt; let sigue = false;
    const meta = abierta ? 1 : 0; if (pC !== meta) { pC = T.MathUtils.clamp(pC + Math.sign(meta - pC) * paso / 0.95, 0, 1); sigue = true; }
    const mk = abierta && pC > 0.45 ? 1 : abierta ? pK : 0; if (pK !== mk) { pK = T.MathUtils.clamp(pK + Math.sign(mk - pK) * paso / 0.9, 0, 1); sigue = true; }
    sx += (mx - sx) * Math.min(1, dt * 5); sy += (my - sy) * Math.min(1, dt * 5); if (Math.abs(mx - sx) + Math.abs(my - sy) > 0.002) sigue = true;
    cortina.position.y = Math.max(suave(pC) * (AH + 0.1), jalon / Math.max(60, H) * 5.5);
    gente.forEach((p, i) => {
      const u = p.userData, va = i < servidos ? 1 : 0; if (u.ida !== va) { u.ida = T.MathUtils.clamp(u.ida + Math.sign(va - u.ida) * paso / 1.1, 0, 1); sigue = true; }
      const q = suave(u.ida), w = t / 1000; p.position.x = u.x + q * 2.2; p.position.z = u.z + q * 0.5; p.rotation.y = mezcla(u.giro, 1.4, Math.min(1, q * 3)); p.visible = u.ida < 1;
      p.position.y = quieto ? 0 : u.ida > 0 ? Math.abs(Math.sin(w * 11)) * 0.09 : Math.max(0, Math.sin(w * 2.1 + i * 1.9)) * 0.055;
      p.rotation.z = quieto ? 0 : Math.sin(w * 1.5 + i * 2) * 0.03;
    });
    camaras(suave(pK)); r.render(esc, cam);
    // la cola se mueve mientras se ve; con el panel abierto se descansa
    if (visible && !quieto && (sigue || pK < 1)) programa();
  }
  const programa = () => { if (!pedido && vivo) pedido = requestAnimationFrame(pinta); };
  const api = {
    tamano(w, h, pw) { W = w; H = h; panelW = pw; r.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 500 ? 1.75 : 2)); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); const m = medidas(); programa(); return m; },
    modo(m) { if (m === modo) return; modo = m; abierta = false; pC = 0; pK = 0; servidos = 0; armar(m); programa(); },
    abre(v) { abierta = v; jalon = 0; programa(); }, jala(v) { jalon = v; programa(); }, servido(n) { servidos = n; programa(); },
    apunta(x, y) { if (quieto) return; mx = x; my = y; programa(); }, ve(v) { visible = v; if (v) programa(); },
    fin() { vivo = false; cancelAnimationFrame(pedido); mundo.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); }); r.dispose(); }
  };
  armar(modo); return api;
}
