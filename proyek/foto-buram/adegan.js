// Delapan bab "Kenapa foto jadi buram saat dikirim lewat WhatsApp?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, acak, bahan, bola, campur, centang, cincin, grup, hadir, halus, hp, jepit, kanvas, kotak, kotakBulat, kunci,
  layar, lompat, maju, panggung, papan, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', TERANG = '#2fbf7f', ORANYE = '#f2a13a', GELAP = '#1b2340';
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.06) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.2, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const lingkar = (x, a, b, r, w) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); };
const segi = (x, p, w) => { x.beginPath(); p.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); x.closePath(); x.fillStyle = w; x.fill(); };

// ---------- isi foto dan mutunya ----------
/** Foto liburan 4:3, digambar dalam satuan 400 x 300: warung kopi di pantai dan kucing oranye. */
function pemandangan(x, w, h) {
  x.save(); x.scale(w / 400, h / 300);
  const g = x.createLinearGradient(0, 0, 0, 160); g.addColorStop(0, '#59b8ee'); g.addColorStop(1, '#cdeffc'); x.fillStyle = g; x.fillRect(0, 0, 400, 160);
  lingkar(x, 335, 48, 25, '#ffd84d');
  for (const [a, b, s] of [[55, 38, 1], [215, 52, 0.8]]) for (const [p, q, r] of [[0, 0, 14], [16, -6, 17], [34, 0, 13]]) lingkar(x, a + p * s, b + q * s, r * s, '#ffffff');
  segi(x, [[210, 160], [290, 82], [330, 125], [352, 104], [400, 160]], '#4f9f78'); segi(x, [[275, 97], [290, 82], [306, 99], [297, 104], [288, 98]], '#f4fbff');
  x.fillStyle = '#2f94cf'; x.fillRect(0, 155, 400, 42); x.strokeStyle = '#a8def5'; x.lineWidth = 1.4; for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(240 + acak(i) * 140, 160 + i * 2.1); x.lineTo(256 + acak(i) * 140, 160 + i * 2.1); x.stroke(); }
  x.fillStyle = '#f6dda0'; x.fillRect(0, 194, 400, 106); for (let i = 0; i < 260; i++) { x.fillStyle = i % 2 ? '#e3c27d' : '#fdecc0'; x.fillRect(acak(i) * 400, 198 + acak(i + 500) * 102, 1.6, 1.3); }
  // pohon kelapa
  x.strokeStyle = '#9b6a3f'; x.lineWidth = 9; x.beginPath(); x.moveTo(345, 262); x.quadraticCurveTo(338, 200, 352, 138); x.stroke();
  for (let i = 0; i < 7; i++) { const a = -2.9 + i * 0.48; x.strokeStyle = i % 2 ? '#2f9e5b' : '#48b96f'; x.lineWidth = 6; x.beginPath(); x.moveTo(352, 138); x.quadraticCurveTo(352 + Math.cos(a) * 30, 126 + Math.sin(a) * 26, 352 + Math.cos(a) * 52, 146 + Math.sin(a) * 26); x.stroke(); }
  // warung
  x.fillStyle = '#8a5530'; x.fillRect(52, 118, 8, 140); x.fillRect(240, 118, 8, 140); x.fillStyle = '#f0c48c'; x.fillRect(60, 150, 180, 70);
  for (let i = 0; i < 20; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#e2574c'; x.beginPath(); x.moveTo(50 + i * 10, 92); x.lineTo(60 + i * 10, 92); x.lineTo(60 + i * 10 + (i - 9) * 0.9, 118); x.arc(55 + i * 10 + (i - 9.5) * 0.9, 118, 5.5, 0, Math.PI); x.fill(); }
  x.fillStyle = '#23305a'; x.fillRect(80, 127, 140, 26); tulis(x, 'WARUNG KOPI', 150, 141, 18.5, '#ffffff');
  x.fillStyle = '#a4683c'; x.fillRect(46, 214, 208, 46); x.fillStyle = '#7d4b28'; x.fillRect(42, 209, 216, 8); x.strokeStyle = '#7d4b28'; x.lineWidth = 1; for (let i = 1; i < 13; i++) { x.beginPath(); x.moveTo(46 + i * 16, 217); x.lineTo(46 + i * 16, 260); x.stroke(); }
  x.fillStyle = '#ffffff'; x.fillRect(82, 192, 18, 17); x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.beginPath(); x.arc(101, 200, 5, -1.4, 1.4); x.stroke(); x.fillStyle = '#6b3b1c'; x.fillRect(84, 194, 14, 4);
  // kucing
  x.strokeStyle = '#e88a2c'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(172, 205); x.quadraticCurveTo(196, 204, 190, 182); x.stroke(); x.lineCap = 'butt';
  x.fillStyle = '#f39a3a'; x.beginPath(); x.ellipse(155, 197, 19, 14, 0, 0, 7); x.fill(); segi(x, [[134, 172], [137, 155], [149, 165]], '#f39a3a'); segi(x, [[172, 172], [169, 155], [157, 165]], '#f39a3a'); lingkar(x, 153, 176, 18, '#f39a3a');
  x.strokeStyle = '#b85f14'; x.lineWidth = 2.2; for (const d of [-5, 0, 5]) { x.beginPath(); x.moveTo(153 + d, 159.5); x.lineTo(153 + d, 166); x.stroke(); }
  for (const s of [-1, 1]) { lingkar(x, 153 + s * 7, 174, 3.4, '#1c2030'); lingkar(x, 152 + s * 7, 173, 1.1, '#ffffff'); x.strokeStyle = '#fff6e6'; x.lineWidth = 0.9; for (const d of [-3, 0, 3]) { x.beginPath(); x.moveTo(153 + s * 8, 182 + d * 0.3); x.lineTo(153 + s * 26, 181 + d * 1.6); x.stroke(); } }
  lingkar(x, 153, 180, 2, '#c0453a');
  x.restore();
}
const kv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };
const ubah = (s, w, h, halusin = true) => { const [c, x] = kv(w, h); x.imageSmoothingEnabled = halusin; x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, w, h); return c; };
const COS = Array.from({ length: 8 }, (_, u) => Array.from({ length: 8 }, (_, n) => Math.cos(((2 * n + 1) * u * Math.PI) / 16) * (u ? 0.5 : Math.SQRT1_2 / 2)));
const QL = [16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62, 18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99];
const QC = Array.from({ length: 64 }, (_, i) => ((i >> 3) < 4 && (i & 7) < 4 ? [17, 18, 24, 47, 18, 21, 26, 66, 24, 26, 56, 99, 47, 66, 99, 99][(i >> 3) * 4 + (i & 7)] : 99));
/** Kompresi JPEG sungguhan (warna 4:2:0, DCT 8x8, kuantisasi); mode 'terang' atau 'warna' hanya menampilkan satu lapisan. */
function jpeg(s, mutu, mode) {
  const w = s.width & ~15, h = s.height & ~15, c = ubah(s, w, h), x = c.getContext('2d'), d = x.getImageData(0, 0, w, h), p = d.data, k = mutu < 50 ? 50 / mutu : 2 - mutu / 50;
  const Y = new Float32Array(w * h), cw = w / 2, U = new Float32Array((w * h) / 4), V = new Float32Array((w * h) / 4);
  for (let i = 0; i < w * h; i++) { const r = p[i * 4], g = p[i * 4 + 1], b = p[i * 4 + 2], j = (((i / w) | 0) >> 1) * cw + ((i % w) >> 1); Y[i] = 0.299 * r + 0.587 * g + 0.114 * b - 128; U[j] += (-0.1687 * r - 0.3313 * g + 0.5 * b) / 4; V[j] += (0.5 * r - 0.4187 * g - 0.0813 * b) / 4; }
  const lapis = (a, lw, lh, q) => { const f = new Float32Array(64), m = new Float32Array(64); for (let by = 0; by < lh; by += 8) for (let bx = 0; bx < lw; bx += 8) {
    for (let y = 0; y < 8; y++) for (let u = 0; u < 8; u++) { let n = 0; for (let i = 0; i < 8; i++) n += a[(by + y) * lw + bx + i] * COS[u][i]; m[y * 8 + u] = n; }
    for (let v = 0; v < 8; v++) for (let u = 0; u < 8; u++) { let n = 0; for (let i = 0; i < 8; i++) n += m[i * 8 + u] * COS[v][i]; const z = Math.max(1, q[v * 8 + u] * k); f[v * 8 + u] = Math.round(n / z) * z; }
    for (let v = 0; v < 8; v++) for (let i = 0; i < 8; i++) { let n = 0; for (let u = 0; u < 8; u++) n += f[v * 8 + u] * COS[u][i]; m[v * 8 + i] = n; }
    for (let y = 0; y < 8; y++) for (let i = 0; i < 8; i++) { let n = 0; for (let v = 0; v < 8; v++) n += m[v * 8 + i] * COS[v][y]; a[(by + y) * lw + bx + i] = n; }
  } };
  lapis(Y, w, h, QL); lapis(U, cw, h / 2, QC); lapis(V, cw, h / 2, QC);
  for (let i = 0; i < w * h; i++) { const j = (((i / w) | 0) >> 1) * cw + ((i % w) >> 1), y = mode === 'warna' ? 165 : Y[i] + 128, u = mode === 'terang' ? 0 : U[j], v = mode === 'terang' ? 0 : V[j]; p[i * 4] = y + 1.402 * v; p[i * 4 + 1] = y - 0.3441 * u - 0.7141 * v; p[i * 4 + 2] = y + 1.772 * u; }
  x.putImageData(d, 0, 0);
  return c;
}
const simpan = new Map();
const RESEP = {
  asli: () => { const [c, x] = kv(2400, 1800); pemandangan(x, 2400, 1800); return c; },
  tajam: () => ubah(F('asli'), 1024, 768),
  standar: () => jpeg(ubah(F('asli'), 256, 192), 45),
  kotak: () => ubah(ubah(F('asli'), 40, 30), 1000, 750, false),
  terang: () => jpeg(ubah(F('asli'), 640, 480), 90, 'terang'),
  warna: () => ubah(ubah(jpeg(ubah(F('asli'), 640, 480), 90, 'warna'), 40, 30), 1000, 750, false),
  peras: () => jpeg(ubah(F('asli'), 320, 240), 30),
  rusak: () => jpeg(ubah(F('asli'), 320, 240), 7),
  grid: () => { const c = ubah(F('tajam'), 1024, 768), x = c.getContext('2d'); x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 16; i++) { x.moveTo(i * 64, 0); x.lineTo(i * 64, 768); } for (let i = 0; i <= 12; i++) { x.moveTo(0, i * 64); x.lineTo(1024, i * 64); } x.stroke(); return c; },
};
const ULANG = [[320, 240, 30], [208, 160, 16], [144, 112, 10], [96, 80, 7]];
/** Gambar foto menurut mutunya. 'ulang1'..'ulang4' benar-benar dikompres berantai. */
function F(v) {
  if (!simpan.has(v)) { const u = /^ulang(\d)$/.exec(v); if (u) { const [w, h, q] = ULANG[u[1] - 1]; simpan.set(v, jpeg(ubah(u[1] > 1 ? F(`ulang${u[1] - 1}`) : F('asli'), w, h), q)); } else simpan.set(v, RESEP[v]()); }
  return simpan.get(v);
}
const simpanTex = new Map();
function T(v) { if (!simpanTex.has(v)) { const t = new THREE.CanvasTexture(F(v === 'asli' ? 'tajam' : v)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; simpanTex.set(v, t); } return simpanTex.get(v); }

// ---------- tokoh dan benda ----------
/** Si foto: bingkai putih bermata dan berkaki, tinggi 2.75. atur(t, { v mutu, jalan, cemas, lihat, gepeng }). */
function foto(v0 = 'asli', bermuka = true) {
  const g1 = layar(2.2, 1.65, T(v0), [0, 0.25, 0.1]), m = wajah(0.28, 0.115, 0.11, -0.8), b = grup(kotak(2.44, 2.4, 0.18, '#ffffff', [0, 0, 0], 0.07), g1); m.visible = bermuka; b.add(m);
  const kaki = [-0.5, 0.5].map((x) => { const q = grup(kotak(0.24, 0.42, 0.26, '#d9772b', [0, -0.16, 0], 0.08)); q.position.set(x, 0.36, 0); q.visible = bermuka; return q; }), g = grup(b, ...kaki);
  g.userData.atur = (t, { v = v0, jalan = 0, cemas = 0, lihat = [0, 0], gepeng = 0 } = {}) => {
    g1.material.map = T(v); b.position.y = 1.52 + jalan * Math.abs(Math.sin(t * 11)) * 0.1 + Math.sin(t * 2.4) * 0.02 - gepeng * 0.55; b.rotation.z = jalan * Math.sin(t * 11) * 0.05; b.scale.set(1 + gepeng * 0.12, 1 - gepeng * 0.45, 1);
    kaki.forEach((q, i) => { q.rotation.x = jalan * Math.sin(t * 11 + i * Math.PI) * 0.8; }); m.userData.atur(t, lihat, cemas);
  };
  g.userData.atur(0);
  return g;
}
/** Kurir motor bermata, menghadap kanan, dengan kotak terbuka di belakang (dasar kotak di x -1.05, y 1.55). */
function kurir() {
  const roda = [-1.25, 1.35].map((x) => { const r = grup(tabung(0.52, 0.52, 0.32, '#20222b', [0, 0, 0], 28), tabung(0.24, 0.24, 0.34, '#cfd6e4', [0, 0, 0], 20), kotak(0.12, 0.36, 0.8, '#8a96b8', [0, 0, 0], 0.02)); r.rotation.x = Math.PI / 2; r.children[2].rotation.x = Math.PI / 2; r.children[2].scale.set(1, 1, 0.5); r.position.set(x, 0.52, 0); return r; });
  const w = '#2fae74', stang = kotak(0.16, 1.5, 0.16, '#2a3963', [1.12, 1.55, 0], 0.06); stang.rotation.z = 0.25;
  const m = wajah(0.2, 0.12, 0.42, 1.55); m.position.x = 1.0;
  const bodi = grup(kotak(2.2, 0.5, 0.7, w, [-0.2, 0.95, 0], 0.2), kotak(1.1, 0.3, 0.62, '#2a3963', [-0.05, 1.32, 0], 0.12), kotak(0.95, 0.95, 0.8, w, [1.02, 1.5, 0], 0.26), stang, kotak(0.2, 0.16, 1.2, '#2a3963', [0.94, 2.3, 0], 0.06), bola(0.17, '#fff3a8', [1.5, 1.6, 0]), m,
    kotak(1.5, 0.12, 1.2, '#e2574c', [-1.15, 1.5, 0], 0.04), kotak(1.5, 1.0, 0.1, '#e2574c', [-1.15, 1.98, 0.56], 0.04), kotak(1.5, 1.0, 0.1, '#c9443a', [-1.15, 1.98, -0.56], 0.04), ...[-1.88, -0.42].map((x) => kotak(0.1, 1.0, 1.2, '#d14c42', [x, 1.98, 0], 0.04)));
  const p = label('KURIR', 1.15, '#ffffff', 0.28, MERAH); p.position.set(-1.15, 1.98, 0.63); bodi.add(p);
  const g = grup(bodi, ...roda);
  g.userData.atur = (t, { laju = 0, cemas = 0, lihat = [0, 0] } = {}) => { bodi.position.y = laju * Math.abs(Math.sin(t * 16)) * 0.05; bodi.rotation.z = laju * 0.04; roda.forEach((r) => { r.rotation.y = -t * 12 * laju; }); m.userData.atur(t, lihat, cemas); };
  g.userData.atur(0);
  return g;
}
/** Mesin peras: alas, dua tiang, dan pelat atas. atur(k 0..1). */
function mesin() {
  const pelat = grup(kotak(3.3, 0.36, 1.5, '#e2574c', [0, 0, 0], 0.1), tabung(0.16, 0.16, 1.5, '#cfd6e4', [0, 0.85, 0], 20)), n = label('JPG', 1.1, '#ffffff', 0.27, MERAH); n.position.set(0, 0, 0.8); n.scale.setScalar(0.7); pelat.add(n);
  const g = grup(kotak(4.0, 0.42, 1.9, '#2a3963', [0, 0.21, 0], 0.12), ...[-1.8, 1.8].map((x) => kotak(0.26, 4.0, 0.4, '#3a4c7d', [x, 2.2, -0.2], 0.08)), kotak(4.0, 0.42, 0.7, '#2a3963', [0, 4.25, -0.2], 0.12), pelat);
  g.userData.atur = (k) => { pelat.position.y = 3.55 - k * 1.0; };
  g.userData.atur(0);
  return g;
}
function timbangan() {
  const jarum = grup(kotak(0.08, 0.62, 0.06, '#e2574c', [0, 0.26, 0], 0.02)); jarum.position.set(0, 0.72, 0.86);
  const d = tabung(0.62, 0.62, 0.1, '#ffffff', [0, 0.72, 0.76], 36); d.rotation.x = Math.PI / 2;
  const g = grup(kotak(2.9, 1.4, 1.5, '#8a63e6', [0, 0.7, 0], 0.22), kotak(3.3, 0.2, 1.7, '#cfd6e4', [0, 1.5, 0], 0.08), d, cincin(0.62, 0.06, '#43259b', [0, 0.72, 0.81]), jarum);
  g.userData.atur = (k) => { jarum.rotation.z = 1.2 - 2.4 * k; };
  g.userData.atur(0);
  return g;
}
function tong() {
  const g = grup(tabung(0.78, 0.6, 1.4, '#8a96b8', [0, 0.72, 0], 32), tabung(0.85, 0.85, 0.14, '#5b6785', [0, 1.42, 0], 32)); for (let i = 0; i < 5; i++) { const a = -0.8 + i * 0.4; g.add(kotak(0.07, 1.0, 0.05, '#5b6785', [Math.sin(a) * 0.7, 0.72, Math.cos(a) * 0.7], 0.02)); }
  return g;
}
/** Map dokumen: pelat belakang dan depan, foto bisa diselipkan di antaranya. */
function map() { const n = papan(1.9, 0.6, [['Dokumen', 0.36, '#ffffff']], { warna: BIRU, tebal: 0.08 }); n.position.set(0, 0.75, 0.42); return grup(kotak(3.1, 2.5, 0.14, '#e0a72c', [0, 1.35, -0.3], 0.1), kotak(1.2, 0.4, 0.14, '#e0a72c', [-0.85, 2.7, -0.3], 0.1), kotak(3.1, 1.6, 0.14, '#ffc94a', [0, 0.85, 0.3], 0.1), n); }
function pin() { const k = tabung(0.5, 0.02, 0.95, '#e2574c', [0, 0.48, 0], 28); return grup(k, bola(0.54, '#e2574c', [0, 1.1, 0]), bola(0.22, '#ffffff', [0, 1.14, 0.42])); }
function kaca() { const l = new THREE.Mesh(new THREE.CircleGeometry(0.8, 40), new THREE.MeshBasicMaterial({ color: '#d8f1ff', transparent: true, opacity: 0.35 })), t = kotak(0.24, 1.15, 0.24, '#8a5530', [0, -1.45, 0], 0.1); const g = grup(l, cincin(0.84, 0.1, '#2a3963', [0, 0, 0]), t); g.rotation.z = 0.6; return g; }
/** Dinding piksel 32 x 24 dari kubus kecil. atur(t, mekar 0..1). */
function dinding() {
  const NX = 32, NY = 24, S = 0.125, d = ubah(F('asli'), NX, NY).getContext('2d').getImageData(0, 0, NX, NY).data;
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(S * 0.9, S * 0.9, S * 0.9), new THREE.MeshStandardMaterial({ roughness: 0.6 }), NX * NY), w = new THREE.Color(), M = new THREE.Matrix4(); m.castShadow = true; m.frustumCulled = false;
  for (let i = 0; i < NX * NY; i++) m.setColorAt(i, w.setRGB(d[i * 4] / 255, d[i * 4 + 1] / 255, d[i * 4 + 2] / 255, THREE.SRGBColorSpace));
  const g = grup(m);
  g.userData.atur = (t, k) => {
    for (let i = 0; i < NX * NY; i++) { const a = (i % NX) - (NX - 1) / 2, b = (NY - 1) / 2 - ((i / NX) | 0), r = 1 + k * 0.22; M.makeTranslation(a * S * r, b * S * r, k * (0.15 + acak(i) * 0.9 + Math.sin(t * 2 + i) * 0.05)); m.setMatrixAt(i, M); }
    m.instanceMatrix.needsUpdate = true;
  };
  g.userData.atur(0, 0);
  return g;
}

// ---------- layar HP ----------
function saklar(x, a, b, ya) { kotakBulat(x, a - 95, b - 52, 190, 104, 52, ya ? TERANG : '#b9c2d6'); lingkar(x, a + (ya ? 43 : -43), b, 42, '#ffffff'); }
function fotoZoom(x, w, h, v, z, atas = 0) { // z = 1: selebar layar; makin besar makin dekat ke papan nama dan kucing
  const c = F(v), k = (w * z) / 400, tinggi = 300 * k, fx = campur(200, 150, jepit((z - 1) * 1.5)), fy = campur(150, 163, jepit((z - 1) * 1.5));
  x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(c, w / 2 - fx * k, h / 2 + atas - fy * k, 400 * k, tinggi);
}
function layarHp(x, w, h, s) {
  const dasar = (q) => { x.fillStyle = q; x.fillRect(0, 0, w, h); }, judul = (q) => tulis(x, q, w / 2, 165, 66, TINTA, 'center', 900, w - 70);
  if (s.j === 'zoom') { dasar('#0b1020'); fotoZoom(x, w, h, s.v, s.z); kotakBulat(x, w / 2 - 110, h - 150, 220, 90, 45, 'rgba(16,26,51,.85)'); tulis(x, `${s.z.toFixed(1).replace('.', ',')}x`, w / 2, h - 102, 56, '#ffffff'); }
  else if (s.j === 'kirim') { dasar('#0b1020'); x.drawImage(F(s.v), 0, 400, w, w * 0.75); kotakBulat(x, w / 2 - 105, 160, 210, 120, 34, s.p ? TERANG : '#33405f'); tulis(x, 'HD', w / 2, 224, 84, '#ffffff'); kotakBulat(x, 36, h - 190, w - 210, 120, 60, '#2a3552'); tulis(x, 'Tambah teks', 80, h - 128, 44, '#aeb9d3', 'left', 800); lingkar(x, w - 95, h - 130, 64, TERANG); segi(x, [[w - 122, h - 162], [w - 58, h - 130], [w - 122, h - 98], [w - 108, h - 130]], '#ffffff'); }
  else if (s.j === 'atur') { dasar('#eef3fb');
    const [q, isi, ps] = [['Pengaturan', ['Akun', 'Privasi', 'Notifikasi', 'Penyimpanan dan data'], 3], ['Penyimpanan dan data', ['Kelola penyimpanan', 'Pemakaian data', 'Kualitas unggahan'], 2], ['Kualitas unggahan', ['Kualitas standar', 'Kualitas HD'], 1]][s.n]; judul(q);
    isi.forEach((r, i) => { const y = 270 + i * 215, u = i === ps && s.p; kotakBulat(x, 30, y, w - 60, 185, 36, u ? '#c9f3dc' : '#ffffff'); tulis(x, r, 66, y + 96, 56, TINTA, 'left', 900, i === ps ? w - 160 : w - 210); if (s.n === 2) { lingkar(x, w - 100, y + 92, 34, '#b9c2d6'); lingkar(x, w - 100, y + 92, 24, (i === 1) === !!s.p ? TERANG : '#ffffff'); } else tulis(x, '›', w - 80, y + 86, 90, ABU); }); }
  else if (s.j === 'lampir') { dasar('#eef3fb'); judul('Lampirkan'); [['Galeri', UNGU], ['Kamera', '#e2574c'], ['Dokumen', BIRU], ['Lokasi', TERANG]].forEach(([r, c], i) => { const y = 270 + i * 215, u = i === 2 && s.p; kotakBulat(x, 30, y, w - 60, 185, 36, u ? '#cfe0ff' : '#ffffff'); lingkar(x, 125, y + 92, 52, c); tulis(x, r, 215, y + 96, 62, TINTA, 'left'); }); }
}
const Z = (v, z) => ({ j: 'zoom', v, z: +z.toFixed(2) });

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), A = hp(layarHp, Z('asli', 1)), B = hp(layarHp, Z('standar', 1), { warna: '#33405f' }), P = foto(), q = papan(0.85, 0.85, [['?', 0.62, MERAH]], {}), lb = [label('Di HP-ku', 1.7, HIJAU, 0.3), label('Setelah dikirim', 2.2, MERAH, 0.27)];
  scene.add(orang, A, B, P, q, ...lb);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), zm = K.W(1, 'di-zoom') - 0.3, br = K.W(1, 'buram') - 0.1, judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [campur(-4.2, -3.9, halus(maju(t, judul, 0.7))), 0, 0.4], 0.95);
    orang.userData.atur(t, { kanan: t > s2 && t < s3 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t < br || t > s3, kejut: t > br && t < s3 ? 0.9 : 0 });
    const g = halus(maju(t, s1, 0.5)), z = campur(1, 3.2, halus(maju(t, zm, 0.8))), a = hadir(t, -1, s3 - 0.05), b = hadir(t, s1 + 0.4, s3 - 0.05);
    taruh(A, [campur(1.7, 0.2, g), 2.45 + goyang(t), 0], 1.02 * a, 0.05); A.userData.layar(Z('asli', t < s1 ? campur(1, 2.2, halus(maju(t, K.W(0, 'tajam') - 0.2, 0.7))) : z > 1 ? z : campur(2.2, 1, g)));
    taruh(B, [3.5, 2.45 + goyang(t, 1), 0], 1.02 * b, -0.05); B.userData.layar(Z('standar', z));
    lb.forEach((o, i) => taruh(o, [i ? 3.5 : campur(1.7, 0.2, g), 0.35, 0.6], i ? b : a)); taruh(q, [1.85, 3.5 + goyang(t, 0, 0.12), 0.6], 1.1 * hadir(t, br + 0.2, s3 - 0.05));
    const e = halus(maju(t, judul, 0.6)); taruh(P, [1.6, 0, campur(0.3, 0.7, e)], campur(1.3, 0.78, e) * hadir(t, s3)); P.userData.atur(t, { v: t > judul + 1.2 ? 'kotak' : 'asli', jalan: t < judul ? 1 : 0, cemas: t > judul + 1.2 ? 1 : 0, lihat: [Math.sin(t * 2) * 0.5, 0] });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.3]], [judul, [0, 3, 11.8]]]));
    O.lencana('Tajam!', 1240, 105, hadir(t, K.W(0, 'tajam') - 0.1, s1 - 0.1)); O.lencana('Siapa yang mengubahnya?', 1200, 95, hadir(t, K.W(2, 'Siapa') - 0.1, s3 - 0.1));
    if (t > judul) O.judulBesar(['Foto kok', 'jadi buram?'], 'PADAHAL ASLINYA TAJAM', 1240, 290, maju(t, judul + 0.05, 0.9), '#0f4f6e');
  } };
}

// ---------- 1. titik ----------
function titik(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), D = dinding(), P = foto(), A = foto('asli', false), B = foto('kotak', false), lb = [label('banyak titik', 2.1, HIJAU), label('sedikit titik', 2.1, MERAH)], W = timbangan(), L = kaca();
  scene.add(orang, D, P, A, B, W, L, ...lb);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tt = K.W(0, 'titik-titik') - 0.3, n1 = K.W(1, '12 juta') - 0.3, sd = K.W(2, 'Kalau') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s3, kejut: t > n1 && t < s2 ? 0.6 : 0 });
    taruh(D, [1.6, 2.55, 0], 1.12 * hadir(t, K.mulai, s1 - 0.05), -0.25 + Math.sin(t * 0.7) * 0.12); D.userData.atur(t, kunci(t, [[tt, 0], [tt + 1, 1], [s1 - 0.7, 1], [s1 - 0.1, 0]]));
    const a = hadir(t, s1, s2 - 0.05), b = hadir(t, s3); taruh(P, b > 0 ? [1.7, 1.42, 0] : [1.6, 0, 0.3], a * 0.95 + b * campur(0.75, 1.12, halus(maju(t, s3 + 0.3, 2.2)))); P.userData.atur(t, { cemas: b > 0 ? 1 : 0, lihat: [-0.4, 0] });
    taruh(L, [2.4 + Math.sin(t * 1.3) * 0.5, 1.7 + Math.cos(t * 1.3) * 0.3, 1.2], 0.8 * a);
    taruh(A, [0.1, 0.55, 0], 1.12 * hadir(t, s2, s3 - 0.05)); taruh(B, [3.4, 0.55, 0], 1.12 * hadir(t, sd, s3 - 0.05)); lb.forEach((o, i) => taruh(o, [0.1 + i * 3.3, 0.6, 0.5], i ? hadir(t, sd + 0.2, s3 - 0.05) : hadir(t, s2 + 0.2, s3 - 0.05)));
    taruh(W, [1.7, 0, 0], b); W.userData.atur(halus(maju(t, s3 + 0.3, 2.2)));
    kamBiasa(c, t, K);
    O.lencana('Piksel = titik warna', 1240, 120, hadir(t, K.W(0, 'piksel') - 0.3, s1 - 0.1)); O.angka('12 juta', 'titik dalam satu foto', 'Foto 12 megapiksel: 4032 x 3024', 1190, 170, 0.68 * hadir(t, n1, s2 - 0.1)); O.lencana('Makin banyak titik, makin berat', 1160, 105, hadir(t, K.W(3, 'file-nya') - 0.1));
  } };
}

// ---------- 2. kurir ----------
function kurirBab(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), R = kurir(), P = foto(), x1 = silang(), y = centang(), no = [papan(2.7, 1.9, [['1', 0.7, ORANYE], ['Dikecilkan', 0.44]], {}), papan(2.7, 1.9, [['2', 0.7, UNGU], ['Diperas', 0.44]], {})], garis = [0, 1, 2, 3].map(() => kotak(1.1, 0.09, 0.09, '#ffffff', [0, 0, 0], 0.03));
  scene.add(orang, R, P, x1, y, ...no, ...garis);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), fb = K.W(1, 'Foto') - 0.2, tm = K.W(1, 'tidak') - 0.1, cp = K.W(2, 'kirimnya') - 0.1, dua = K.W(3, 'dua') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < fb || t > s2, kejut: t > tm && t < s2 ? 0.8 : 0 });
    const a = t < s2, mx = t < s1 ? 7.5 : campur(7.5, 2.9, halus(maju(t, s1, 0.8))), pergi = maju(t, cp, 2.2), rx = a ? mx : 2.0 + 7 * pergi * pergi;
    taruh(R, [rx, 0, 0.2], 1.15 * (a ? (t > s1 ? 1 - halus(maju(t, s2 - 0.25, 0.25)) : 0) : t < s3 ? hadir(t, s2) : 0)); R.userData.atur(t, { laju: (t > s1 && t < s1 + 0.7) || t > cp ? 1 : 0.0, cemas: t > fb && t < s2 ? 1 : 0, lihat: [t > fb && a ? -0.6 : 0.3, t > fb && a ? 0.4 : 0] });
    const kx = rx - 1.32; // atas kotak kurir
    if (t < fb) taruh(P, [campur(1.5, -0.6, halus(maju(t, s1, 0.7))), 0, 0.3], 1.2 * hadir(t, K.mulai));
    else if (a) { const k = halus(maju(t, fb, 0.6)); taruh(P, [campur(-0.6, kx, k), campur(0, 2.55, k) + Math.abs(Math.sin(t * 7)) * 0.22 * k, 0.3], 1.0 * (1.2 - 0.2 * k) * (1 - halus(maju(t, s2 - 0.25, 0.25)))); }
    else if (t < s3) taruh(P, [kx, 1.85, 0.15], 0.52 * hadir(t, s2));
    else taruh(P, [1.7, 0, 0.3], 1.3 * hadir(t, s3, dua + 0.1));
    P.userData.atur(t, { v: a || t > s3 ? 'asli' : 'standar', cemas: (t > tm && a) || t > s3 ? 1 : 0, lihat: [a ? 0.4 : 0.2, 0], jalan: t > s1 && t < fb ? 1 : 0 });
    taruh(x1, [4.4, 3.75, 0.5], 0.85 * hadir(t, tm, s2 - 0.05)); taruh(y, [3.5, 3.6 + goyang(t), 0.4], 0.95 * hadir(t, K.W(2, 'ringan'), s3 - 0.05));
    garis.forEach((o, i) => { taruh(o, [rx - 3.3 - acak(i) * 0.9 - ((t * 5 + i) % 1) * 0.6, 0.6 + i * 0.55, 0.4], !a && t > cp && t < s3 && pergi < 1 ? 1 : 0); });
    no.forEach((o, i) => taruh(o, [0.2 + i * 3.2, 2.4 + goyang(t, i), 0], 1.1 * hadir(t, dua + 0.1 + i * 0.35)));
    kamBiasa(c, t, K);
    O.lencana('Dikemas dulu sebelum berangkat', 1120, 110, hadir(t, K.W(0, 'mengemasnya') - 0.2, s1 - 0.1)); O.lencana('Tidak muat!', 800, 210, hadir(t, tm, s2 - 0.1)); O.lencana('Cepat dan hemat kuota', 1200, 110, hadir(t, cp + 0.2, s3 - 0.1)); O.lencana('Dua langkah meringankan foto', 1200, 130, hadir(t, dua, 1e9));
  } };
}

// ---------- 3. dikecilkan ----------
function kecil(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), P = foto(), uk = [label('4032 x 3024', 2.3, BIRU), label('1600 x 1200', 2.3, MERAH)], h = hp(layarHp, Z('standar', 1));
  const tb = [['12 juta', 3.1, TERANG, 'Asli'], ['2 juta', 3.1 * (1.92 / 12.19), '#e2574c', 'Standar']].map(([q, y, w, n], i) => { const b = kotak(1.6, y, 1.1, w, [0, y / 2, 0], 0.08), g = grup(b), p = papan(1.9, 0.95, [[q, 0.42, TINTA], [n, 0.24, ABU]], {}); p.position.set(0, y + 0.62, 0.2); g.add(p); return g; });
  const C = ['#59b8ee', '#4aa6e0', '#7cc9f2', '#f39a3a', '#ffd84d', '#e88a2c'], kb = C.map((w) => kotak(0.95, 0.95, 0.95, w, [0, 0, 0], 0.07)), rata = new THREE.Color(0, 0, 0); C.forEach((w) => rata.add(new THREE.Color(w).multiplyScalar(1 / 6))); const satu = kotak(1.7, 1.7, 1.7, `#${rata.getHexString()}`, [0, 0, 0], 0.1);
  scene.add(orang, P, h, ...uk, ...tb, ...kb, satu);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), kc = K.W(0, 'dikecilkan') - 0.1, st = K.W(0, '1600') - 0.2, n2 = K.W(1, 'sisa') - 0.1, gb = K.W(2, 'digabung') - 0.1, zm = K.W(3, 'di-zoom') - 0.2, ht = K.W(3, 'detailnya') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < zm, kejut: t > zm + 0.5 ? 0.7 : 0 });
    const a = hadir(t, K.mulai, s1 - 0.05); taruh(P, [1.6, 0, 0.3], campur(1.38, 0.72, halus(maju(t, kc, 0.8))) * a); P.userData.atur(t, { v: t > kc + 0.4 ? 'standar' : 'asli', cemas: t > kc ? 1 : 0, lihat: [-0.4, 0.2] });
    uk.forEach((o, i) => taruh(o, [i ? 3.2 : 0.2, 2.95 + goyang(t, i), 0.7], i ? hadir(t, st, s1 - 0.05) : hadir(t, st - 0.4, s1 - 0.05)));
    tb.forEach((o, i) => taruh(o, [0.2 + i * 2.9, 0, 0], hadir(t, i ? n2 : s1, s2 - 0.05)));
    const g = halus(maju(t, gb, 0.7)), b = hadir(t, s2, s3 - 0.05); kb.forEach((o, i) => { const p = [1.6 + ((i % 3) - 1) * 1.15, 3.0 - ((i / 3) | 0) * 1.15, 0]; taruh(o, campur(p, [1.6, 2.4, 0], g), g < 0.98 ? b * (1 - g * 0.3) : 0, 0.25); }); taruh(satu, [1.6, 2.4 + goyang(t), 0], b * (t > gb + 0.55 ? hadir(t, gb + 0.55) : 0), 0.25 + Math.sin(t * 1.4) * 0.2);
    taruh(h, [1.7, 2.35 + goyang(t), 0], 1.12 * hadir(t, s3), -0.04); h.userData.layar(Z('standar', campur(1, 3.2, halus(maju(t, zm, 0.9)))));
    kamBiasa(c, t, K); const z = halus(maju(t, zm, 1)); if (t > s3 && z > 0) kam(c, campur([0, 3, 11.9], [0.25, 2.9, 11.0], z), campur([0, 2.45, 0], [0.2, 2.45, 0], z));
    O.lencana('Kualitas standar', 1240, 110, hadir(t, K.W(0, 'kualitas') - 0.1, s1 - 0.1)); O.lencana('Sekitar seperenamnya', 1500, 170, hadir(t, n2 + 0.7, s2 - 0.1)); O.lencana('6 titik jadi 1', 1240, 120, hadir(t, gb + 0.5, s3 - 0.1)); O.lencana('Masih bagus', 1590, 420, hadir(t, s3 + 0.8, zm)); O.lencana('Detailnya hilang', 1620, 420, hadir(t, ht));
  } };
}

// ---------- 4. diperas ----------
function peras(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), M = mesin(), P = foto(), G = foto('grid', false), A = foto('terang', false), B = foto('warna', false), lb = [label('terang dan gelap', 2.5, GELAP, 0.27), label('warna', 1.6, UNGU, 0.3)], S = tong(), P2 = foto(), serpih = Array.from({ length: 22 }, (_, i) => kotak(0.17, 0.17, 0.17, ['#59b8ee', '#f39a3a', '#ffffff', '#48b96f', '#e2574c', '#f6dda0'][i % 6], [0, 0, 0], 0.03));
  const z1 = kanvas(900, 675, (x, w, h, s) => { const k = campur(1, 2.5, s ?? 0), f = F('rusak'), sw = f.width / k, sh = f.height / k; x.imageSmoothingEnabled = false; x.drawImage(f, jepit(f.width * 0.375 - sw / 2, 0, f.width - sw), jepit(f.height * 0.53 - sh / 2, 0, f.height - sh), sw, sh, 0, 0, w, h); }), besar = grup(kotak(5.0, 3.85, 0.18, '#ffffff', [0, 0, 0], 0.1), layar(4.72, 3.54, z1.tex, [0, 0, 0.1]));
  scene.add(orang, M, P, G, A, B, ...lb, S, P2, ...serpih, besar);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), dp = K.W(0, 'diperas') - 0.1, bg = K.W(0, 'dibagi') - 0.3, wr = K.W(1, 'warna') - 0.4, dk = K.W(1, 'dikurangi') - 0.4, bu = K.W(2, 'dibuang') - 0.6, kt = K.W(3, 'kotaknya') - 0.2, tl = K.W(3, 'pinggiran') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s1 && t < s2, kejut: t > kt ? 0.7 : 0 });
    const a = hadir(t, K.mulai, bg - 0.05), q = t < dp ? 0 : 0.5 - 0.5 * Math.cos(jepit((t - dp) / 1.7) * Math.PI * 2 * 1.0); taruh(M, [1.7, 0, 0], 1.05 * a); M.userData.atur(q); taruh(P, [1.7, 0.42, 0.2], 0.98 * a); P.userData.atur(t, { cemas: t > dp ? 1 : 0, gepeng: jepit((q - 0.35) / 0.65) * 0.85, lihat: [0, 0.5] });
    taruh(G, [1.7, 0.0, 0.3], 1.55 * hadir(t, bg, s1 - 0.05));
    taruh(A, [0.1, 0.55, 0], 1.12 * hadir(t, s1, s2 - 0.05)); taruh(B, [3.4, 0.55, 0], 1.12 * hadir(t, wr, s2 - 0.05)); lb.forEach((o, i) => taruh(o, [0.1 + i * 3.3, 0.6, 0.5], i ? hadir(t, wr + 0.15, s2 - 0.05) : hadir(t, s1 + 0.2, s2 - 0.05)));
    const b = hadir(t, s2, s3 - 0.05); taruh(P2, [0.3, 0, 0.2], 1.25 * b); P2.userData.atur(t, { v: t > bu + 0.8 ? 'peras' : 'asli', lihat: [0.7, 0.1] }); taruh(S, [4.0, 0, 0.3], 1.15 * b);
    serpih.forEach((o, i) => { const k = maju(t, bu - 0.5 + i * 0.07, 0.75), p = lompat([-0.5 + acak(i) * 1.8, 1.7 + acak(i + 40) * 1.5, 0.45], [4.0 + (acak(i + 9) - 0.5) * 0.5, 1.35, 0.3], 1.3, k); taruh(o, p, k > 0 && k < 1 && b > 0 ? 1 : 0); o.rotation.set(t * 4 + i, t * 3, 0); });
    taruh(besar, [1.7, 2.35 + goyang(t, 0, 0.03), 0], hadir(t, s3)); z1.ulang(+halus(maju(t, kt - 0.3, 1.1)).toFixed(2));
    kamBiasa(c, t, K);
    O.lencana('Kotak 8 x 8 titik', 1240, 95, hadir(t, K.W(0, '8 kali') - 0.2, s1 - 0.1), 'digambar lebih besar dari aslinya'); O.lencana('Warnanya boleh kasar', 1240, 110, hadir(t, dk, s2 - 0.1)); O.lencana('Detail halus dibuang', 1240, 110, hadir(t, bu, s3 - 0.1)); O.lencana('Tulisannya jadi kotor', 1240, 90, hadir(t, tl)); O.lencana('Kotaknya kelihatan', 1240, 90, hadir(t, kt, tl - 0.05));
  } };
}

// ---------- 5. diulang ----------
function ulang(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), teman = tokoh({ jaket: '#e07a9b', rambut: '#33251d', rambut2: '#51392c', kacamata: false, kumis: false, panjang: true }), P = foto('peras'), S = tong(), x1 = silang(), h = hp(layarHp, Z('ulang1', 1)), P2 = foto('ulang1'), U = [1, 2, 3, 4].map((i) => foto(`ulang${i}`, i === 4)), nb = [1, 2, 3, 4].map((i) => label(`${i}x`, 0.9, [HIJAU, ORANYE, '#e2574c', MERAH][i - 1], 0.34)), A = foto(), cap = label('ASLI', 1.4, HIJAU, 0.34), kl = layar(2.0, 4.1, kanvas(8, 8, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 8, 8); }).tex, [0, 0, 0.16]); h.add(kl);
  scene.add(orang, teman, P, S, x1, h, P2, ...U, ...nb, A, cap);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tb = K.W(0, 'tidak') - 0.1, ss = K.W(1, 'di-screenshot') + 0.2, kr = K.W(1, 'dikirim') - 0.1, pr = K.W(1, 'diperas') - 0.2, mt = K.W(3, 'minta') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s3, kejut: t > s2 && t < s3 ? 0.7 : 0 });
    const a = hadir(t, K.mulai, s1 - 0.05); taruh(P, [0.5, 0, 0.3], 1.25 * a); P.userData.atur(t, { cemas: 1, lihat: [0.7, 0] }); taruh(S, [4.0, 0, 0.3], 1.2 * a); taruh(x1, [4.0, 2.75 + goyang(t), 0.5], 0.95 * hadir(t, tb, s1 - 0.05));
    const b = hadir(t, s1, s2 - 0.05); taruh(h, [0.2, 2.35 + goyang(t), 0], 1.08 * b, 0.05); h.userData.layar(Z('ulang1', 1)); kl.visible = t > ss && t < ss + 0.18;
    const k = maju(t, ss + 0.3, 0.7); taruh(P2, lompat([0.4, 1.6, 0.4], [3.5, 0, 0.4], 0.9, k), 1.15 * b * (k > 0 ? campur(0.4, 1, k) : 0)); const g = jepit(1 - Math.abs(t - pr - 0.45) / 0.35); P2.userData.atur(t, { v: t > pr + 0.45 ? 'ulang3' : 'ulang1', gepeng: halus(g) * 0.9, cemas: t > pr ? 1 : 0, jalan: t > kr && t < pr ? 1 : 0 });
    U.forEach((o, i) => { const q = hadir(t, s2 + 0.2 + i * 1.05, s3 - 0.05); taruh(o, i < 3 ? [[-1.6, 0.4, 2.35][i], [1.9, 1.2, 0.5][i], [-1.6, -0.8, 0][i]] : [4.05, 0, 0.8], [0.82, 0.86, 0.9, 0.92][i] * q); o.userData.atur(t, { cemas: 1 }); const v = o.position; taruh(nb[i], [v.x - 0.75, v.y + 2.72 * [0.82, 0.86, 0.9, 0.92][i], v.z + 0.35], q); });
    taruh(teman, [3.6, 0, 0.2], 0.95 * hadir(t, s3), -0.25); teman.userData.atur(t, { kiri: t > mt ? 'depan' : 'turun', senyum: true, lihat: [-0.7, 0] }); taruh(A, campur([2.0, 0.5, 1.2], [0.55, 0, 0.9], halus(maju(t, mt + 0.1, 0.9))), 1.12 * hadir(t, mt)); A.userData.atur(t, { jalan: t < mt + 1 ? 1 : 0, lihat: [-0.4, 0] }); taruh(cap, [0.55, 3.45 + goyang(t), 0.9], hadir(t, mt + 0.8));
    kamBiasa(c, t, K);
    O.lencana('Yang dibuang tidak kembali', 1170, 110, hadir(t, tb, s1 - 0.1)); O.lencana('Screenshot + kirim = diperas lagi', 1130, 95, hadir(t, pr, s2 - 0.1)); O.lencana('Fotokopi dari fotokopi', 1240, 110, hadir(t, K.W(2, 'fotokopi') - 0.1, s3 - 0.1)); O.lencana('Minta file aslinya', 1240, 110, hadir(t, mt));
  } };
}

// ---------- 6. cara kirim tajam ----------
function tajam(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), h = hp(layarHp, { j: 'kirim', v: 'standar', p: 0 }), A = foto('standar', false), B = foto('asli', false), lb = [label('Standar', 1.6, MERAH), label('HD', 1.1, HIJAU, 0.34)], D = map(), P = foto(), N = pin(), y = centang(), R = foto();
  scene.add(orang, h, A, B, ...lb, D, P, N, y, R);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), hd = K.W(0, 'HD') - 0.1, w1 = K.W(2, 'penyimpanan') - 0.1, w2 = K.W(2, 'kualitas') - 0.1, w3 = K.W(2, 'Pilih') + 0.1, dk = K.W(3, 'dokumen') - 0.1, ut = K.W(3, 'File-nya') - 0.1, lk = K.W(4, 'lokasi') - 0.3;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s4, kejut: t > s4 ? 0.7 : 0 });
    const a = t < s1 ? hadir(t, K.mulai, s1 - 0.05) : t < s3 ? hadir(t, s2, s3 - 0.05) : hadir(t, s3, ut - 0.02); taruh(h, [1.7, 2.35 + goyang(t), 0], 1.12 * a, -0.04);
    h.userData.layar(t < s1 ? { j: 'kirim', v: t > hd + 0.2 ? 'tajam' : 'standar', p: t > hd + 0.2 ? 1 : 0 } : t < s3 ? (t < w1 + 0.7 ? { j: 'atur', n: 0, p: t > w1 ? 1 : 0 } : t < w3 - 0.35 ? { j: 'atur', n: 1, p: t > w2 ? 1 : 0 } : { j: 'atur', n: 2, p: t > w3 ? 1 : 0 }) : { j: 'lampir', p: t > dk ? 1 : 0 });
    taruh(A, [0.1, 0.75, 0], 0.85 * hadir(t, s1, s2 - 0.05)); taruh(B, [3.3, 0.55, 0], 1.25 * hadir(t, s1 + 0.3, s2 - 0.05)); lb.forEach((o, i) => taruh(o, [0.1 + i * 3.2, 0.6, 0.5], hadir(t, s1 + 0.15 + i * 0.3, s2 - 0.05)));
    const m = hadir(t, ut, s4 - 0.05); taruh(D, [1.7, 0, 0.2], 1.12 * m); taruh(P, [1.7, campur(3.4, 1.15, halus(maju(t, ut + 0.2, 0.7))), 0.2], 0.95 * m); P.userData.atur(t, { lihat: [-0.3, 0] }); taruh(y, [3.75, 3.2 + goyang(t), 0.6], 0.95 * hadir(t, ut + 0.9, s4 - 0.05));
    taruh(R, [0.9, 0, 0.3], 1.35 * hadir(t, s4)); R.userData.atur(t, { cemas: t > lk ? 1 : 0, lihat: [0.7, 0.2] }); const j = maju(t, lk, 0.5); taruh(N, [3.75, campur(5, 0.75, halus(j)) + Math.abs(Math.sin(t * 3)) * 0.16, 0.4], 1.35 * hadir(t, lk));
    kamBiasa(c, t, K);
    O.lencana('Cara 1: tombol HD', 1240, 92, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Lebih tajam, tetap diperas', 1240, 110, hadir(t, K.W(1, 'walaupun') - 0.1, s2 - 0.1)); O.lencana('Biar otomatis HD', 1240, 92, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Cara 2: kirim sebagai dokumen', 1150, 92, hadir(t, dk, s4 - 0.1)); O.lencana('Lokasinya bisa ikut terkirim', 1200, 110, hadir(t, lk + 0.4));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), P = foto(), R = kurir(), Q = foto('standar'), tim = [papan(2.6, 2.0, [['TIM', 0.4, '#ffffff'], ['HD', 0.8, '#ffffff']], { warna: HIJAU }), papan(2.6, 2.0, [['TIM', 0.4, '#ffffff'], ['Dokumen', 0.55, '#ffffff']], { warna: BIRU })], cp = [papan(2.7, 2.0, [['Foto biasa', 0.42], ['standar', 0.36, ABU]], {}), papan(2.7, 2.0, [['Foto penting', 0.42], ['HD / dokumen', 0.36, HIJAU]], {})];
  scene.add(orang, P, R, Q, ...tim, ...cp);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2, kc = K.W(0, 'dikecilkan') - 0.1, pr = K.W(0, 'diperas') - 0.1, sp = K.W(0, 'supaya') - 0.1, pt = K.W(1, 'Untuk foto penting') - 0.1;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)); taruh(orang, [campur(-4.0, -3.5, halus(maju(t, akhir, 0.7))), 0, 0.3], 0.95);
    orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    const lo = (i) => Math.abs(Math.sin(t * 4 + i)) * 0.18, f = campur(1, 0.78, e), b = hadir(t, s3 - 0.05);
    if (t < s1 - 0.02) { const j = maju(t, sp, 0.6), g = jepit(1 - Math.abs(t - pr - 0.35) / 0.35), pg = maju(t, sp + 0.9, 1.2), rx = 3.2 + 6 * pg * pg; taruh(R, [rx, 0, 0.2], 1.05 * hadir(t, K.mulai + 0.3)); R.userData.atur(t, { laju: pg > 0 ? 1 : 0 }); taruh(P, lompat([-0.5, 0, 0.3], [rx - 1.2, 1.7, 0.15], 1, j), hadir(t, K.mulai) * campur(campur(1.15, 0.72, halus(maju(t, kc, 0.5))), 0.48, j)); P.userData.atur(t, { v: t > kc + 0.3 ? 'standar' : 'asli', gepeng: halus(g) * 0.9, lihat: [0.5, 0] }); }
    else { taruh(P, [campur(0.2, 0.5, e), lo(0), 0.6], 0.95 * f * b); P.userData.atur(t); taruh(R, [campur(3.5, 3.3, e), 0, 0], 1.05 * f * b); R.userData.atur(t); }
    taruh(Q, [campur(2.13, 2.23, e), 1.75 * f, 0], 0.5 * f * b); Q.userData.atur(t);
    cp.forEach((o, i) => taruh(o, [0.2 + i * 3.2, 2.5 + goyang(t, i), 0], 1.12 * hadir(t, i ? pt : s1, s2 - 0.05))); tim.forEach((o, i) => taruh(o, [0.2 + i * 3.2, 2.5 + lo(i * 1.5), 0], 1.12 * hadir(t, s2 + 0.2 + i * 0.6, s3 - 0.05)));
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [s3, [0, 3, 11.8]], [K.selesai, [0, 3, 11.2]]]), [0, 2.4, 0]);
    O.lencana('Dikecilkan', 1100, 120, hadir(t, kc, pr - 0.05)); O.lencana('Diperas', 1100, 120, hadir(t, pr, sp - 0.05)); O.lencana('Cepat sampai', 1240, 120, hadir(t, sp + 0.2, s1 - 0.1)); O.lencana('Tulis di komentar', 1240, 130, hadir(t, K.W(2, 'Tulis') - 0.1, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 260, maju(t, akhir, 0.8), '#8c1d45');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff6da', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), A = foto(), B = foto('kotak');
  taruh(orang, [-4.1, -0.95, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'atas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(A, [-0.1, -0.2, 0.4], 1.04, 0.12); A.userData.atur(0.5, { lihat: [0.7, 0] }); taruh(B, [3.7, -0.2, 0.4], 1.04, -0.12); B.userData.atur(0.5, { cemas: 1, lihat: [-0.7, 0] }); const pk = grup(kotak(0.6, 0.26, 0.2, MERAH, [-0.15, 0, 0], 0.04), ...[-1, 1].map((s) => { const q = kotak(0.55, 0.24, 0.2, MERAH, [0.2, s * -0.14, 0], 0.04); q.rotation.z = s * 0.75; return q; })); taruh(pk, [1.78, 1.45, 0.9], 0.85);
  scene.add(orang, A, B, pk);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['FOTO KOK', 'JADI BURAM?'], 'SETELAH DIKIRIM LEWAT WA'); } };
}

export const BAB = { pembuka, titik, kurir: kurirBab, kecil, peras, ulang, tajam, penutup };
export const WARNA_BAB = { pembuka: ['#a9e0f5', '#0f4f6e'], titik: ['#cdbcf8', '#43259b'], kurir: ['#a4ecbf', '#14603a'], kecil: ['#ffe08a', '#7a4a00'], peras: ['#ffb9a3', '#8c2a12'], ulang: ['#ffc3d6', '#8c1d45'], tajam: ['#a4ecbf', '#14603a'], penutup: ['#ffc3d6', '#8c1d45'] };
