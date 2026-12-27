// Perlengkapan panggung 3D: bahan, lampu, latar, tokoh, properti, dan alat waktu.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export { THREE };
export const FONT = 'Figtree';
export const TINTA = '#101a33';

// ---------- waktu ----------
export const jepit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const halus = (x) => ((x = jepit(x)), x * x * (3 - 2 * x));
export const keluar = (x) => 1 - (1 - jepit(x)) ** 3;
export const pegas = (x) => ((x = jepit(x)), x === 0 ? 0 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2);
export const campur = (a, b, k) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k);
export const maju = (t, a, d = 0.6) => jepit((t - a) / d);
/** Muncul pada a, hilang pada b, dengan pegas saat masuk. */
export const hadir = (t, a, b = 1e9, d = 0.5) => pegas(maju(t, a, d)) * (1 - halus(maju(t, b - 0.3, 0.3)));
/** Kunci animasi [[waktu, nilai], ...] dengan perpindahan halus. */
export function kunci(t, k, f = halus) {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) return campur(k[i - 1][1], k[i][1], f((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])));
  return k.at(-1)[1];
}
export const acak = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
/** Lompatan dari a ke b setinggi h. */
export const lompat = (a, b, h, k) => { k = jepit(k); const p = campur(a, b, k); return [p[0], p[1] + h * 4 * k * (1 - k), p[2]]; };

// ---------- bahan dan bentuk ----------
const simpanBahan = new Map();
export function bahan(warna, o = {}) {
  const id = JSON.stringify([warna, o]);
  if (!simpanBahan.has(id)) simpanBahan.set(id, new THREE.MeshStandardMaterial({ color: warna, roughness: 0.62, metalness: 0, ...o }));
  return simpanBahan.get(id);
}
const simpanBentuk = new Map();
const bentuk = (id, f) => { if (!simpanBentuk.has(id)) simpanBentuk.set(id, f()); return simpanBentuk.get(id); };
function jala(g, m, p = [0, 0, 0]) {
  const j = new THREE.Mesh(g, typeof m === 'string' ? bahan(m) : m);
  j.position.set(...p);
  j.castShadow = j.receiveShadow = true;
  return j;
}
export const kotak = (w, h, d, m, p, r = 0.08) => jala(bentuk(`k${[w, h, d, r]}`, () => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01))), m, p);
export const bola = (r, m, p, s = 24) => jala(bentuk(`b${[r, s]}`, () => new THREE.SphereGeometry(r, s, s / 2)), m, p);
export const tabung = (r1, r2, h, m, p, s = 28) => jala(bentuk(`t${[r1, r2, h, s]}`, () => new THREE.CylinderGeometry(r1, r2, h, s)), m, p);
export const cincin = (r, tebal, m, p, busur = Math.PI * 2) => jala(bentuk(`c${[r, tebal, busur]}`, () => new THREE.TorusGeometry(r, tebal, 10, 40, busur)), m, p);
export const permata = (r, m, p, d = 0) => jala(bentuk(`p${[r, d]}`, () => new THREE.IcosahedronGeometry(r, d)), typeof m === 'string' ? bahan(m, { flatShading: true }) : m, p);
export const pipa = (titik, r, m, seg = 80) => jala(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(titik.map((p) => new THREE.Vector3(...p))), seg, r, 10), m);
export function grup(...isi) {
  const g = new THREE.Group();
  if (isi.length) g.add(...isi);
  return g;
}
export const taruh = (o, p, s = 1, ry) => {
  o.position.set(...p);
  o.scale.setScalar(Math.max(s, 1e-4));
  o.visible = s > 0.002;
  if (ry !== undefined) o.rotation.y = ry;
  return o;
};

// ---------- kanvas sebagai tekstur ----------
export function kanvas(w, h, gambar) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  let lama;
  const ulang = (keadaan) => {
    const s = JSON.stringify(keadaan ?? 0);
    if (s === lama) return;
    lama = s;
    x.clearRect(0, 0, w, h);
    gambar(x, w, h, keadaan);
    tex.needsUpdate = true;
  };
  ulang();
  return { tex, ulang };
}
export function kotakBulat(x, a, b, w, h, r, isi) {
  x.beginPath(); x.roundRect(a, b, w, h, r);
  if (isi) { x.fillStyle = isi; x.fill(); }
}
export function tulis(x, teks, a, b, ukuran, warna, rata = 'center', bobot = 900, lebar) {
  x.font = `${bobot} ${ukuran}px ${FONT}`;
  if (lebar) while (x.measureText(teks).width > lebar) x.font = `${bobot} ${(ukuran -= 1)}px ${FONT}`;
  x.textAlign = rata; x.textBaseline = 'middle'; x.fillStyle = warna;
  x.fillText(teks, a, b);
}
/** Label pembuat di pojok kanan atas; sama di semua episode. */
export function labelNama(x, lebarLayar = 1920, nama = 'Pangestu Rahmat N') {
  x.font = `800 28px ${FONT}`;
  const w = x.measureText(nama).width + 44, a = lebarLayar - 34 - w;
  kotakBulat(x, a, 44, w, 60, 30, 'rgba(255,255,255,.72)');
  tulis(x, nama, a + w / 2, 75, 28, TINTA, 'center', 800);
}
export function layar(w, h, tex, p, o = {}) {
  const j = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, ...o }));
  j.position.set(...p);
  return j;
}
/** Papan 3D dengan tulisan: baris = [[teks, ukuranRelatif, warna], ...] */
export function papan(w, h, baris, o = {}) {
  const S = 220;
  const g = grup(kotak(w, h, o.tebal ?? 0.16, o.warna ?? '#ffffff', [0, 0, 0], o.r ?? 0.12));
  const k = kanvas(Math.round(w * S), Math.round(h * S), (x, cw, ch) => {
    const tot = baris.reduce((n, b) => n + b[1] * 1.22, 0);
    let y = ch / 2 - (tot * S) / 2;
    for (const [teks, u, warna = TINTA] of baris) {
      y += u * S * 0.61;
      tulis(x, teks, cw / 2, y, u * S, warna, 'center', 900, cw * 0.9);
      y += u * S * 0.61;
    }
  });
  g.add(layar(w, h, k.tex, [0, 0, (o.tebal ?? 0.16) / 2 + 0.006]));
  return g;
}

// ---------- panggung ----------
export function panggung({ atas, bawah, tirai, lantai = bawah, ruang = true }) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(atas);
  s.fog = new THREE.Fog(bawah, 17, 34);
  s.add(new THREE.HemisphereLight('#ffffff', lantai, 2.15));
  const utama = new THREE.DirectionalLight('#fff3df', 1.75);
  utama.position.set(-5, 9, 8);
  utama.castShadow = true;
  utama.shadow.mapSize.set(1024, 1024);
  Object.assign(utama.shadow.camera, { left: -9, right: 9, top: 8, bottom: -5, near: 1, far: 30 });
  utama.shadow.radius = 5;
  utama.shadow.bias = -0.0006;
  utama.shadow.normalBias = 0.03;
  s.add(utama, utama.target);
  const isi = new THREE.DirectionalLight('#dfe8ff', 0.5);
  isi.position.set(7, 3, 4);
  s.add(isi);
  if (ruang) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), new THREE.MeshLambertMaterial({ color: lantai }));
    f.rotation.x = -Math.PI / 2;
    f.receiveShadow = true;
    s.add(f);
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 440;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 440);
    g.addColorStop(0, atas); g.addColorStop(1, bawah);
    x.fillStyle = g; x.fillRect(0, 0, 1024, 440);
    x.filter = 'blur(7px)';
    for (let i = 0; i < 13; i++) { x.fillStyle = i % 2 ? tirai : bawah; x.globalAlpha = 0.5; x.fillRect(215 + i * 15, -20, 15, 400); }
    x.filter = 'blur(16px)';
    x.globalAlpha = 0.75; x.fillStyle = '#fff8e6'; x.fillRect(610, 60, 105, 170); x.fillRect(730, 60, 105, 170);
    x.filter = 'none';
    x.globalAlpha = 1;
    const g2 = x.createLinearGradient(0, 300, 0, 440);
    g2.addColorStop(0, bawah + '00'); g2.addColorStop(1, bawah);
    x.fillStyle = g2; x.fillRect(0, 300, 1024, 140);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const w = new THREE.Mesh(new THREE.PlaneGeometry(44, 18.9), new THREE.MeshBasicMaterial({ map: tex, fog: false }));
    w.position.set(0, 7.6, -9);
    s.add(w);
    s.add(taruh(tanaman(), [-7.2, 0, -3.6], 1.25), taruh(tanaman(), [7.6, 0, -4.2], 1.35, 1.3));
  }
  s.userData.utama = utama;
  return s;
}
export function tanaman() {
  return grup(tabung(0.62, 0.45, 0.85, '#fbeee6', [0, 0.43, 0]), tabung(0.09, 0.11, 1.3, '#b98a6a', [0, 1.3, 0], 10),
    permata(0.78, '#9fd37a', [-0.1, 2.35, 0]), permata(0.55, '#b4de8f', [0.55, 1.95, 0.2]), permata(0.5, '#8bc76b', [-0.6, 1.9, 0.15]));
}

// ---------- tokoh utama ----------
export function tokoh({ jaket = '#3f6fc4', rambut = '#4a332a', rambut2 = '#74503f', kacamata = true, celana = '#3b4766', kumis = true, panjang = false } = {}) {
  const KULIT = '#f3dfc8';
  const g = grup();
  const badan = grup();
  g.add(badan);
  const kaki = [-0.36, 0.36].map((x) => grup(kotak(0.52, 0.85, 0.52, celana, [0, 0.5, 0], 0.1), kotak(0.56, 0.22, 0.72, '#ffffff', [0, 0.11, 0.1], 0.1)));
  kaki.forEach((k, i) => { k.position.x = i ? 0.33 : -0.33; g.add(k); });
  badan.add(kotak(1.4, 1.2, 0.84, jaket, [0, 1.45, 0], 0.16), kotak(0.42, 0.34, 0.1, '#ffffff', [0, 1.9, 0.42], 0.05), kotak(0.035, 0.82, 0.04, '#2f5296', [0, 1.36, 0.42], 0.01), kotak(0.4, 0.25, 0.4, KULIT, [0, 2.1, 0], 0.08));
  const kepala = grup();
  kepala.position.set(0, 2.12, 0);
  badan.add(kepala);
  kepala.add(kotak(1.9, 1.66, 1.5, KULIT, [0, 0.86, 0], 0.22));
  kepala.add(kotak(2.02, 0.52, 1.64, rambut, [0, 1.66, 0], 0.16), kotak(1.66, 0.36, 1.36, rambut2, [-0.06, 2.0, -0.02], 0.13), kotak(1.0, 0.24, 1.0, rambut, [0.14, 2.24, -0.08], 0.1), kotak(1.96, 1.1, 0.5, rambut, [0, 1.15, -0.6], 0.16));
  for (const x of [-0.99, 0.99]) kepala.add(kotak(0.16, 0.34, 0.3, KULIT, [x, 0.78, 0.05], 0.07));
  const Z = 0.755;
  const mata = [-0.44, 0.44].map((x) => {
    const m = grup(kotak(0.38, 0.38, 0.03, '#ffffff', [0, 0, 0], 0.03));
    const bij = grup(kotak(0.23, 0.27, 0.03, '#20222b', [0, 0, 0.02], 0.03), kotak(0.08, 0.08, 0.02, '#ffffff', [-0.05, 0.07, 0.04], 0.02), kotak(0.04, 0.04, 0.02, '#ffffff', [0.05, -0.07, 0.04], 0.01));
    m.add(bij);
    m.position.set(x, 0.92, Z);
    m.userData.bij = bij;
    kepala.add(m);
    return m;
  });
  const alis = [-0.44, 0.44].map((x) => { const a = kotak(0.44, 0.09, 0.08, rambut, [x, 1.27, Z + 0.02], 0.03); kepala.add(a); return a; });
  if (kacamata) {
    for (const x of [-0.44, 0.44]) for (const [w, h, dx, dy] of [[0.6, 0.045, 0, 0.27], [0.6, 0.045, 0, -0.27], [0.045, 0.58, -0.28, 0], [0.045, 0.58, 0.28, 0]]) kepala.add(kotak(w, h, 0.05, '#1a2440', [x + dx, 0.92 + dy, Z + 0.07], 0.015));
    kepala.add(kotak(0.32, 0.04, 0.04, '#1a2440', [0, 0.95, Z + 0.07], 0.015));
  }
  for (const x of [-0.66, 0.66]) { const p = tabung(0.17, 0.17, 0.012, '#f2b6a6', [x, 0.56, Z], 20); p.rotation.x = Math.PI / 2; p.scale.z = 0.62; p.castShadow = false; kepala.add(p); }
  kepala.add(kotak(0.17, 0.15, 0.14, '#efcfb2', [0, 0.7, Z + 0.03], 0.05));
  if (kumis) kepala.add(kotak(0.42, 0.07, 0.06, rambut, [0, 0.53, Z + 0.02], 0.03), kotak(0.16, 0.05, 0.04, rambut, [0, 0.14, Z + 0.01], 0.02));
  if (panjang) kepala.add(...[-1, 1].map((s) => kotak(0.3, 1.75, 0.95, rambut, [s * 0.98, 0.72, -0.28], 0.12)), kotak(1.96, 1.7, 0.4, rambut, [0, 0.72, -0.68], 0.14));
  const mulut = grup(kotak(0.32, 0.2, 0.03, '#6d1f22', [0, 0, 0], 0.03), kotak(0.18, 0.07, 0.03, '#ef8f95', [0, -0.05, 0.012], 0.02));
  mulut.position.set(0, 0.35, Z);
  kepala.add(mulut);
  const bibir = cincin(0.17, 0.035, '#6d1f22', [0, 0.42, Z], Math.PI);
  bibir.rotation.z = Math.PI;
  bibir.castShadow = bibir.visible = false;
  kepala.add(bibir);
  const lengan = [-1, 1].map((sisi) => {
    const bahu = grup(kotak(0.42, 0.72, 0.44, jaket, [0, -0.26, 0], 0.13));
    bahu.position.set(sisi * 0.9, 1.86, 0);
    const siku = grup(kotak(0.4, 0.5, 0.42, jaket, [0, -0.18, 0], 0.13), kotak(0.36, 0.34, 0.36, KULIT, [0, -0.54, 0], 0.12));
    siku.position.y = -0.58;
    bahu.add(siku);
    badan.add(bahu);
    return { bahu, siku, sisi };
  });
  g.userData.kepala = kepala;
  const POSE = { // [angkat depan, buka samping, tekuk siku, putar siku]
    turun: [0, 0.1, 0.15, 0], jelas: [0.55, 0.2, 1.15, 0.5], tunjuk: [0.35, 1.35, 0.1, 0], atas: [0.2, 2.5, 0.35, 0], depan: [1.45, 0.05, 0.1, 0], pinggang: [-0.35, 0.65, 1.2, 1.2], pikir: [0.9, -0.1, 1.75, 0.4],
  };
  /** kiri dan kanan menurut layar. bicara 0..1, lihat [x,y] -1..1 */
  g.userData.atur = (t, { kiri = 'turun', kanan = 'turun', kiriK, kananK, bicara = 0, lihat = [0, 0], toleh = 0, kejut = 0, senyum = false, ucap = false, jalan = 0 } = {}) => {
    const ayun = Math.sin(t * 2.1);
    badan.position.y = ayun * 0.018 + bicara * 0.02;
    badan.scale.set(1 - ayun * 0.004, 1 + ayun * 0.006, 1);
    kepala.rotation.set(-lihat[1] * 0.16 + Math.sin(t * 5.3) * 0.025 * bicara, toleh + lihat[0] * 0.22, Math.sin(t * 1.3) * 0.022 + Math.sin(t * 3.7) * 0.02 * bicara);
    const kedip = (t + 0.4) % 3.3 < 0.13 || (t + 1.1) % 7.1 < 0.12 ? 0.12 : 1;
    mata.forEach((m) => { m.scale.y = kedip * (1 + kejut * 0.15); m.userData.bij.position.set(lihat[0] * 0.075, lihat[1] * 0.05, 0); });
    alis.forEach((a, i) => { a.position.y = 1.27 + kejut * 0.1 + bicara * 0.03; a.rotation.z = (i ? -1 : 1) * (0.07 + kejut * 0.1); });
    const diam = senyum && !ucap;
    mulut.visible = !diam;
    bibir.visible = diam;
    mulut.scale.set(1 - bicara * 0.12 + kejut * 0.1, 0.32 + bicara * 1.05 + kejut * 0.5, 1);
    lengan.forEach(({ bahu, siku, sisi }, i) => {
      const [nama, k] = i ? [kanan, kananK] : [kiri, kiriK];
      const p = k ? campur(POSE[k[0]], POSE[k[1]], halus(k[2])) : typeof nama === 'string' ? POSE[nama] : nama;
      bahu.rotation.set(-p[0] + Math.sin(t * 2.6 + i) * 0.05 * (0.4 + bicara) + jalan * Math.sin(t * 9 + i * Math.PI) * 0.6, 0, sisi * p[1]);
      siku.rotation.set(-p[2], 0, -sisi * p[3]);
    });
    kaki.forEach((k, i) => { k.rotation.x = jalan * Math.sin(t * 9 + (1 - i) * Math.PI) * 0.45; });
  };
  return g;
}

// ---------- mata untuk benda ----------
export function wajah(jarak, r, z, y, warna = '#20222b') {
  const w = grup();
  w.position.set(0, y, z);
  const m = [-1, 1].map((s) => { const e = grup(bola(r, warna, [0, 0, 0], 16), bola(r * 0.34, '#ffffff', [-r * 0.28, r * 0.35, r * 0.8], 10)); e.scale.z = 0.35; e.position.x = s * jarak; w.add(e); return e; });
  const mulut = cincin(r * 0.8, r * 0.2, warna, [0, -r * 0.7, 0], Math.PI);
  mulut.rotation.z = Math.PI;
  mulut.castShadow = false;
  w.add(mulut);
  w.userData.atur = (t, lihat = [0, 0], cemas = 0) => {
    const kedip = (t + 1.7) % 2.9 < 0.12 ? 0.1 : 1;
    m.forEach((e, i) => { e.scale.y = kedip; e.position.x = (i ? 1 : -1) * jarak + lihat[0] * r * 0.8; e.position.y = lihat[1] * r * 0.8; });
    mulut.rotation.z = cemas > 0.5 ? 0 : Math.PI;
    mulut.position.y = cemas > 0.5 ? -r * 1.7 : -r * 0.7;
    mulut.position.x = lihat[0] * r * 0.8;
  };
  return w;
}

// ---------- si paket ----------
export function paket(warna = '#ffb648') {
  const g = grup();
  const badan = grup(kotak(1, 0.86, 0.9, warna, [0, 0, 0], 0.13), kotak(0.24, 0.88, 0.92, '#fff0cf', [0, 0, 0], 0.03));
  badan.position.y = 0.68;
  const w = wajah(0.25, 0.1, 0.465, 0.04);
  badan.add(w);
  const kaki = [-0.24, 0.24].map((x) => { const k = grup(kotak(0.17, 0.3, 0.2, '#8a5a2b', [0, -0.12, 0.02], 0.07)); k.position.set(x, 0.3, 0); g.add(k); return k; });
  const gembok = buatGembok();
  gembok.position.set(0, -0.08, 0.62);
  const cap = papan(0.94, 0.26, [['203.0.113.10', 0.15, '#ffffff']], { warna: '#e2574c', tebal: 0.06, r: 0.03 });
  cap.position.set(0, -0.27, 0.47);
  badan.add(cap, gembok);
  g.add(badan);
  g.userData.atur = (t, { jalan = 0, lihat = [0, 0], cemas = 0, ip = 0, kunci: q = 0, gepeng = 0 } = {}) => {
    const f = t * 11;
    badan.position.y = 0.68 + jalan * Math.abs(Math.sin(f)) * 0.1 + Math.sin(t * 3) * 0.012;
    badan.rotation.z = jalan * Math.sin(f) * 0.06;
    badan.scale.set(1 + gepeng * 0.22, 1 - gepeng * 0.25, 1 + gepeng * 0.22);
    kaki.forEach((k, i) => (k.rotation.x = jalan * Math.sin(f + i * Math.PI) * 0.8));
    taruh(cap, [0, -0.27, 0.47], ip);
    taruh(gembok, [0, -0.1, 0.62], q * 0.62);
    w.userData.atur(t, lihat, cemas);
    w.position.y = 0.04 + ip * 0.1 + q * 0.1;
  };
  g.userData.atur(0);
  return g;
}
export function buatGembok(w = '#ffcf3f') {
  const b = cincin(0.24, 0.07, '#cfd6e4', [0, 0.26, 0], Math.PI);
  return grup(kotak(0.76, 0.6, 0.26, w, [0, 0, 0], 0.1), b, kotak(0.07, 0.2, 0.05, '#7a5510', [0, -0.03, 0.14], 0.02), bola(0.075, '#7a5510', [0, 0.07, 0.12], 12));
}

// ---------- hp ----------
export function hp(gambar, awal, o = {}) {
  const g = grup(kotak(2.2, 4.3, 0.26, o.warna ?? '#141d38', [0, 0, 0], 0.13));
  const k = kanvas(600, 1230, (x, w, h, s) => { x.save(); x.beginPath(); x.roundRect(0, 0, w, h, 54); x.clip(); gambar(x, w, h, s ?? awal); x.restore(); kotakBulat(x, w / 2 - 80, 22, 160, 34, 17, '#141d38'); });
  g.add(layar(2.0, 4.1, k.tex, [0, 0, 0.137]));
  g.userData.layar = (s) => k.ulang(s);
  return g;
}

// ---------- server ----------
export function server(nama = 'SERVER', warna = '#1d2a4d') {
  const cat = new THREE.MeshStandardMaterial({ color: warna, roughness: 0.5 });
  const g = grup(kotak(2.3, 3.5, 1.5, cat, [0, 1.85, 0], 0.18), kotak(2.0, 1.15, 0.08, '#cfe9ff', [0, 2.72, 0.74], 0.14));
  const w = wajah(0.42, 0.15, 0.79, 2.78);
  g.add(w);
  const lampu = [];
  for (let i = 0; i < 3; i++) {
    g.add(kotak(2.0, 0.4, 0.08, '#2c3c68', [0, 1.75 - i * 0.5, 0.74], 0.06));
    for (let j = 0; j < 4; j++) { const m = new THREE.MeshBasicMaterial({ color: '#5fe3a1' }); const l = jala(bentuk('led', () => new THREE.SphereGeometry(0.055, 10, 8)), m, [0.3 + j * 0.18, 1.75 - i * 0.5, 0.79]); l.castShadow = false; lampu.push(l); g.add(l); }
    g.add(kotak(0.75, 0.09, 0.04, '#7fc8ff', [-0.48, 1.75 - i * 0.5, 0.79], 0.03));
  }
  if (nama) { const p = papan(1.5, 0.46, [[nama, 0.27, '#ffffff']], { warna: '#3f6fc4', tebal: 0.12 }); p.position.set(0, 3.72, 0.45); g.add(p); }
  const dingin = new THREE.Color(warna);
  const panas = new THREE.Color('#d8453a');
  g.userData.atur = (t, { sibuk = 0.3, panas: q = 0, lihat = [0, 0], cemas = 0, mati = 0 } = {}) => {
    cat.color.copy(dingin).lerp(panas, q * 0.8);
    lampu.forEach((l, i) => l.material.color.set(mati > 0.5 ? '#3a4668' : acak(i + Math.floor(t * (3 + sibuk * 9))) < 0.35 + sibuk * 0.4 ? (q > 0.5 ? '#ff6b57' : '#5fe3a1') : '#33507a'));
    w.userData.atur(t, lihat, cemas);
    g.rotation.z = q * Math.sin(t * 38) * 0.012;
  };
  g.userData.atur(0);
  return g;
}
export function rak() {
  const g = grup(kotak(1.7, 3.6, 1.1, '#2a3963', [0, 1.8, 0], 0.12));
  for (let i = 0; i < 6; i++) g.add(kotak(1.4, 0.36, 0.06, i % 2 ? '#3a4c7d' : '#34457a', [0, 0.55 + i * 0.52, 0.55], 0.04), kotak(0.5, 0.07, 0.03, ['#7fe0b4', '#8fd0ff', '#ffd76a'][i % 3], [-0.3, 0.55 + i * 0.52, 0.59], 0.02));
  return g;
}
export function database(w = '#7a8cf0') {
  const g = grup();
  for (let i = 0; i < 3; i++) g.add(tabung(0.95, 0.95, 0.62, w, [0, 0.36 + i * 0.72, 0], 40), tabung(0.97, 0.97, 0.07, '#ffffff', [0, 0.36 + i * 0.72 + 0.12, 0], 40));
  const p = papan(1.6, 0.4, [['DATABASE', 0.22, '#ffffff']], { warna: '#4a5bc4', tebal: 0.1 });
  p.position.set(0, 1.08, 0.98);
  g.add(p);
  return g;
}
export function buku(w) {
  return grup(kotak(0.62, 0.84, 0.17, w, [0, 0, 0], 0.04), kotak(0.55, 0.76, 0.19, '#fffaf0', [0.05, 0, 0], 0.02), kotak(0.36, 0.09, 0.02, '#ffffff', [0, 0.17, 0.1], 0.02));
}
export function router() {
  const g = grup(kotak(1.7, 0.42, 1, '#ffffff', [0, 0.3, 0], 0.14));
  for (const x of [-0.6, 0.6]) { const a = kotak(0.1, 1.05, 0.1, '#2a3963', [x, 1, -0.35], 0.04); a.rotation.z = -x * 0.25; g.add(a); }
  for (let i = 0; i < 4; i++) g.add(kotak(0.12, 0.07, 0.03, i === 3 ? '#ffc94a' : '#4fd894', [-0.45 + i * 0.24, 0.3, 0.51], 0.02));
  return g;
}
export function centang(warna = '#2fbf7f') {
  const a = kotak(0.16, 0.42, 0.14, '#ffffff', [-0.17, -0.06, 0.12], 0.05); a.rotation.z = 0.8;
  const b = kotak(0.16, 0.74, 0.14, '#ffffff', [0.13, 0.05, 0.12], 0.05); b.rotation.z = -0.65;
  const d = tabung(0.6, 0.6, 0.18, warna, [0, 0, 0], 40); d.rotation.x = Math.PI / 2;
  return grup(d, a, b);
}
export function silang(warna = '#e2574c') {
  const g = grup();
  for (const r of [0.785, -0.785]) { const a = kotak(0.24, 1.2, 0.22, warna, [0, 0, 0], 0.08); a.rotation.z = r; g.add(a); }
  return g;
}
export function kunciEmas() {
  return grup(cincin(0.34, 0.11, bahan('#f2b632', { metalness: 0.25, roughness: 0.35 }), [-0.75, 0, 0]), kotak(1.25, 0.18, 0.18, bahan('#f2b632', { metalness: 0.25, roughness: 0.35 }), [0.25, 0, 0], 0.06), kotak(0.14, 0.36, 0.16, '#f2b632', [0.55, -0.2, 0], 0.03), kotak(0.14, 0.28, 0.16, '#f2b632', [0.8, -0.17, 0], 0.03));
}
export function jamTangan() {
  const d = tabung(1, 1, 0.24, '#ffffff', [0, 0, 0], 48); d.rotation.x = Math.PI / 2;
  const jarum = grup(kotak(0.09, 0.72, 0.08, '#e2574c', [0, 0.3, 0], 0.03)); jarum.position.z = 0.2;
  const g = grup(d, cincin(1, 0.13, '#2a3963', [0, 0, 0.02]), kotak(0.3, 0.3, 0.24, '#2a3963', [0, 1.22, 0], 0.06), bola(0.1, '#2a3963', [0, 0, 0.2]), jarum);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const k = kotak(0.05, 0.15, 0.03, '#8a96b8', [Math.sin(a) * 0.78, Math.cos(a) * 0.78, 0.13], 0.01); k.rotation.z = -a; g.add(k); }
  g.userData.jarum = jarum;
  return g;
}
