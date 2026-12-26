// Delapan bab "Kenapa baterai HP cepat habis?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bahan, bola, campur, centang, cincin, grup, hadir, halus, hp, jamTangan, jepit, kanvas, kotak, kotakBulat, kunci,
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
const warnaIsi = (v) => (v > 0.45 ? TERANG : v > 0.22 ? ORANYE : '#e2574c');

// ---------- tokoh dan benda ----------
/** Si galon: baterai HP. atur(t, { isi 0..1, cemas, lihat, tulisan }). Mulut galon ada di y = 3.6. */
function galon() {
  const kaca = bahan('#dff3ff', { transparent: true, opacity: 0.34, depthWrite: false, roughness: 0.2 });
  const badan = tabung(1.05, 1.05, 2.5, kaca, [0, 2.0, 0], 40), bahu = tabung(0.5, 1.05, 0.35, kaca, [0, 3.42, 0], 40), air = tabung(0.95, 0.95, 1, bahan(TERANG), [0, 1, 0], 40);
  badan.castShadow = bahu.castShadow = false; badan.renderOrder = bahu.renderOrder = 2;
  const k = kanvas(400, 150, (x, w, h, s) => { kotakBulat(x, 0, 0, w, h, 70, GELAP); tulis(x, s ?? '100%', w / 2, h / 2 + 6, 104, '#ffffff', 'center', 900, w - 50); }), petir = kanvas(200, 260, (x) => segi(x, [[120, 5], [30, 145], [95, 145], [75, 255], [170, 100], [105, 100]], '#ffffff'));
  const g = grup(kotak(2.5, 0.72, 1.9, '#2a3963', [0, 0.36, 0], 0.16), layar(0.4, 0.52, petir.tex, [0, 0.38, 0.96]), badan, bahu, air, cincin(0.52, 0.09, '#2a3963', [0, 3.6, 0]), ...[0.85, 3.18].map((y) => { const c = cincin(1.06, 0.06, '#9cc9e6', [0, y, 0]); c.rotation.x = Math.PI / 2; return c; }));
  g.children[5].rotation.x = Math.PI / 2;
  const m = wajah(0.34, 0.14, 1.06, 2.35), p = layar(1.28, 0.48, k.tex, [0, 1.42, 1.1]); p.renderOrder = 3; m.scale.setScalar(1.05); g.add(m, p);
  g.userData.atur = (t, { isi = 1, cemas = 0, lihat = [0, 0], tulisan } = {}) => {
    const v = Math.max(0.03, isi); air.scale.set(1, 2.36 * v, 1); air.position.y = 0.8 + 1.18 * v; air.material = bahan(warnaIsi(isi));
    m.userData.atur(t, lihat, cemas); k.ulang(tulisan ?? `${Math.round(isi * 100)}%`);
  };
  g.userData.atur(0);
  return g;
}
/** Sedotan dari peminum (titik pertama) ke galon (titik terakhir). atur(t, panjang 0..1, laju, tebal). */
function sedotan(titik, warna = '#ff7a6b') {
  const kv = new THREE.CatmullRomCurve3(titik.map((p) => new THREE.Vector3(...p))), geo = new THREE.TubeGeometry(kv, 60, 0.085, 10), m = new THREE.Mesh(geo, bahan(warna)); m.castShadow = true;
  const n = geo.index.count, tetes = Array.from({ length: 5 }, () => bola(0.16, '#5fe3a1', [0, 0, 0], 12)), g = grup(m, ...tetes);
  g.userData.atur = (t, panjang = 1, laju = 0.5) => {
    geo.setDrawRange(0, Math.floor((n * jepit(panjang)) / 60) * 60); m.visible = panjang > 0.01;
    tetes.forEach((o, i) => { const k = 1 - ((t * laju + i / 5) % 1), q = kv.getPointAt(k * 0.86); taruh(o, [q.x, q.y, q.z], panjang >= 1 && laju > 0 ? 1 : 0); });
  };
  g.userData.atur(0, 0);
  return g;
}
/** Si layar: HP bermata dengan sinar. atur(t, { terang 0..1, gelap, lihat, cemas }). */
function siLayar() {
  const lampu = new THREE.MeshBasicMaterial({ color: '#ffffff' }), muka = new THREE.Mesh(kotak(1.5, 2.3, 0.06, '#ffffff', [0, 0, 0], 0.03).geometry, lampu); muka.position.set(0, 0, 0.17);
  const m = wajah(0.3, 0.13, 0.24, 0.3), m2 = wajah(0.3, 0.13, 0.24, 0.3, '#ffffff'), sinar = Array.from({ length: 12 }, () => kotak(0.13, 0.46, 0.1, KUNING, [0, 0, -0.1], 0.05));
  const b = grup(kotak(1.74, 2.6, 0.3, '#141d38', [0, 0, 0], 0.16), muka, m, m2, ...sinar), g = grup(b, ...[-0.4, 0.4].map((x) => kotak(0.34, 0.4, 0.42, '#2a3963', [x, 0.18, 0], 0.1)));
  const c1 = new THREE.Color('#8b8f86'), c2 = new THREE.Color('#fff7c9'), c3 = new THREE.Color('#1f2742'), c4 = new THREE.Color('#0d1226');
  g.userData.atur = (t, { terang = 0.5, gelap = 0, lihat = [0, 0], cemas = 0 } = {}) => {
    b.position.y = 1.62 + Math.sin(t * 2.4) * 0.02; lampu.color.copy(gelap ? c4 : c1).lerp(gelap ? c3 : c2, terang); m.visible = !gelap; m2.visible = !!gelap;
    m.userData.atur(t, lihat, cemas); m2.userData.atur(t, lihat, cemas);
    sinar.forEach((s, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.15, r = 1.62 + Math.sin(t * 5 + i) * 0.03; s.position.set(Math.sin(a) * r * 0.92, Math.cos(a) * r * 1.12, -0.1); s.rotation.z = -a; s.scale.setScalar(Math.max(0.001, (gelap ? 0.45 : 1) * terang * 1.25)); });
  };
  g.userData.atur(0);
  return g;
}
/** Si antena. atur(t, { teriak 0..1, lihat }): makin teriak makin besar gelombangnya. */
function antena() {
  const mulut = bola(0.17, '#6d1f22', [0, -0.22, 0.6], 16); mulut.scale.z = 0.3;
  const m = wajah(0.28, 0.12, 0.62, 0.16), b = grup(kotak(1.5, 1.3, 1.1, '#2fa58c', [0, 0, 0], 0.22), m, mulut, tabung(0.06, 0.08, 1.2, '#14604f', [0, 1.2, 0], 12), bola(0.17, '#ff6b57', [0, 1.85, 0]));
  const gel = Array.from({ length: 6 }, (_, i) => { const c = cincin(0.5, 0.06, '#ff6b57', [0, 1.85, 0], 1.5); c.castShadow = false; c.rotation.z = i % 2 ? Math.PI - 0.75 : -0.75; b.add(c); return c; });
  const g = grup(b, ...[-0.4, 0.4].map((x) => kotak(0.32, 0.4, 0.42, '#14604f', [x, 0.18, 0], 0.1)));
  g.userData.atur = (t, { teriak = 0, lihat = [0, 0] } = {}) => {
    b.position.set(teriak * Math.sin(t * 40) * 0.02, 0.98 + Math.sin(t * 2.6) * 0.02, 0); m.userData.atur(t, lihat, 0); m.children[2].visible = teriak < 0.4;
    mulut.visible = teriak >= 0.4; mulut.scale.set(1, 0.8 + Math.abs(Math.sin(t * 9)) * 0.7, 0.3);
    gel.forEach((c, i) => { const k = (t * 0.9 + Math.floor(i / 2) / 3) % 1; c.scale.setScalar(Math.max(0.001, (0.45 + k * (0.5 + teriak * 1.6)) * Math.min(1, (1 - k) * 4))); });
  };
  g.userData.atur(0);
  return g;
}
const IKON = {
  lokasi: ['#e2574c', (x) => { segi(x, [[42, 66], [86, 66], [64, 108]], '#fff'); lingkar(x, 64, 52, 27, '#fff'); lingkar(x, 64, 52, 11, '#e2574c'); }],
  suara: ['#8a63e6', (x) => { x.fillStyle = '#fff'; x.fillRect(48, 30, 9, 58); x.fillRect(86, 24, 9, 56); segi(x, [[48, 26], [95, 18], [95, 36], [48, 44]], '#fff'); lingkar(x, 43, 90, 15, '#fff'); lingkar(x, 81, 82, 15, '#fff'); }],
  data: ['#3aa7d8', (x) => { x.fillStyle = '#fff'; x.fillRect(56, 22, 16, 44); segi(x, [[34, 58], [94, 58], [64, 90]], '#fff'); kotakBulat(x, 28, 96, 72, 12, 6, '#fff'); }],
  video: ['#c2410c', (x) => segi(x, [[46, 32], [46, 96], [100, 64]], '#fff')],
  gim: ['#2fae74', (x) => { kotakBulat(x, 16, 40, 96, 54, 27, '#fff'); x.fillStyle = '#2fae74'; x.fillRect(32, 62, 26, 9); x.fillRect(40.5, 53.5, 9, 26); lingkar(x, 82, 58, 7, '#2fae74'); lingkar(x, 94, 74, 7, '#2fae74'); }],
};
function ikon2d(x, i, a, b, u) { const [w, f] = IKON[i]; x.save(); x.translate(a, b); x.scale(u / 128, u / 128); kotakBulat(x, 0, 0, 128, 128, 30, w); f(x); x.restore(); }
/** Aplikasi bermata dan berkaki. */
function app(i) {
  const k = kanvas(128, 128, (x) => ikon2d(x, i, 0, 0, 128)), w = IKON[i][0], m = wajah(0.2, 0.085, 0.3, -0.42), b = grup(kotak(1.3, 1.5, 0.5, w, [0, 0, 0], 0.18), layar(0.86, 0.86, k.tex, [0, 0.22, 0.256]), m);
  const m2 = wajah(0.2, 0.085, 0.3, -0.42, '#ffffff'); m.visible = false; b.add(m2);
  const g = grup(b, ...[-0.3, 0.3].map((x) => kotak(0.25, 0.3, 0.34, '#2a3963', [x, 0.14, 0], 0.08)));
  g.userData.atur = (t, { lihat = [0, 0], cemas = 0 } = {}) => { b.position.y = 1.0 + Math.abs(Math.sin(t * 2.6)) * 0.05; m2.userData.atur(t, lihat, cemas); };
  g.userData.atur(0);
  return g;
}
function lonceng() {
  const b = grup(tabung(0.3, 0.75, 1.0, KUNING, [0, 0, 0], 32), bola(0.31, KUNING, [0, 0.48, 0]), tabung(0.86, 0.86, 0.14, '#e0ac1f', [0, -0.52, 0], 32), bola(0.18, '#a87410', [0, -0.68, 0]), cincin(0.13, 0.05, '#e0ac1f', [0, 0.86, 0])), m = wajah(0.2, 0.09, 0.62, -0.08); b.add(m);
  b.userData.atur = (t, bunyi = 0) => { b.rotation.z = bunyi * Math.sin(t * 26) * 0.28; m.userData.atur(t); };
  b.userData.atur(0);
  return b;
}
function menara() {
  const g = grup(); for (const s of [-1, 1]) { const k = kotak(0.12, 3.6, 0.12, '#e2574c', [s * 0.36, 1.75, 0], 0.03); k.rotation.z = s * 0.17; g.add(k); }
  for (let i = 0; i < 4; i++) g.add(kotak(1.2 - i * 0.27, 0.1, 0.1, '#ffffff', [0, 0.5 + i * 0.85, 0], 0.03));
  g.add(bola(0.18, KUNING, [0, 3.65, 0]), ...[-1, 1].map((s) => kotak(0.16, 0.6, 0.22, '#ffffff', [s * 0.3, 3.2, 0.1], 0.05)));
  return g;
}
function matahari() { const g = grup(bola(0.75, bahan('#ffc53d', { emissive: '#ff9d1f', emissiveIntensity: 0.35 }), [0, 0, 0]), ...Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2, k = kotak(0.17, 0.42, 0.14, '#ff9d3d', [Math.sin(a) * 1.12, Math.cos(a) * 1.12, 0], 0.05); k.rotation.z = -a; return k; })), m = wajah(0.24, 0.1, 0.72, 0.05); g.add(m); return g; }
function termometer() {
  const isi = tabung(0.13, 0.13, 1, '#e2574c', [0, 0, 0.12], 16), g = grup(kotak(0.62, 2.9, 0.3, '#ffffff', [0, 0.35, 0], 0.28), bola(0.46, '#e2574c', [0, -1.25, 0.05]), isi, ...[0, 1, 2, 3, 4].map((i) => kotak(0.16, 0.05, 0.04, ABU, [0.2, -0.35 + i * 0.45, 0.16], 0.01)));
  g.userData.atur = (k) => { isi.scale.y = 0.4 + 2.0 * k; isi.position.y = -1.0 + (0.4 + 2.0 * k) / 2; };
  g.userData.atur(0.3);
  return g;
}
function mobil() {
  const roda = [-1.25, 1.25].map((x) => { const r = tabung(0.5, 0.5, 0.4, '#20222b', [x, 0.5, 0.85], 28); r.rotation.x = Math.PI / 2; return r; }), v = [-1.25, 1.25].map((x) => { const r = tabung(0.22, 0.22, 0.42, '#cfd6e4', [x, 0.5, 0.86], 20); r.rotation.x = Math.PI / 2; return r; });
  return grup(kotak(4.5, 1.0, 1.7, '#e2574c', [0, 1.0, 0], 0.3), kotak(2.9, 1.35, 1.5, '#e2574c', [-0.1, 1.95, 0], 0.3), kotak(2.5, 0.95, 0.1, '#bfe6fa', [-0.1, 2.02, 0.75], 0.12), kotak(0.3, 0.24, 0.1, '#fff3a8', [2.1, 1.15, 0.82], 0.05), kotak(0.1, 0.8, 0.12, '#c9443a', [-0.1, 2.02, 0.78], 0.02), ...roda, ...v);
}
function tas() { return grup(kotak(2.7, 2.9, 1.1, '#c77d3b', [0, 1.45, 0], 0.4), kotak(2.0, 1.15, 0.3, '#a9622a', [0, 0.95, 0.6], 0.16), kotak(0.5, 0.2, 0.12, KUNING, [0, 1.3, 0.78], 0.05), cincin(0.5, 0.11, '#8a4f20', [0, 2.95, 0], Math.PI)); }
const batangSinyal = () => { const b = [0, 1, 2, 3].map((i) => kotak(0.34, 0.45 + i * 0.38, 0.3, '#cfd6e4', [(i - 1.5) * 0.5, (0.45 + i * 0.38) / 2, 0], 0.07)), g = grup(...b); g.userData.atur = (n, w = TERANG) => b.forEach((q, i) => { q.material = bahan(i < n ? w : '#cfd6e4'); }); return g; };

// ---------- layar HP ----------
const terisi = (x, a, b, w, h, v, warna) => { kotakBulat(x, a, b, w, h, h / 2, '#d5ddec'); if (v > 0) kotakBulat(x, a, b, Math.max(h, w * v), h, h / 2, warna); };
function layarHp(x, w, h, s) {
  const dasar = (q) => { x.fillStyle = q; x.fillRect(0, 0, w, h); }, judul = (q, c = TINTA) => tulis(x, q, w / 2, 165, 72, c, 'center', 900, w - 80);
  if (s.j === 'baterai') {
    dasar('#eef3fb'); tulis(x, s.jam, w / 2, 210, 120, TINTA); const c = warnaIsi(s.v);
    kotakBulat(x, 150, 380, 300, 520, 50, '#2a3963'); kotakBulat(x, 235, 340, 130, 50, 16, '#2a3963'); kotakBulat(x, 172, 402, 256, 476, 34, '#ffffff'); const t = 456 * s.v; kotakBulat(x, 182, 868 - t, 236, t, 26, c); tulis(x, `${Math.round(s.v * 100)}%`, w / 2, 1040, 170, s.v < 0.23 ? MERAH : TINTA);
  } else if (s.j === 'tidur') { dasar('#0b1020'); if (s.n) { kotakBulat(x, 40, 380, w - 80, 220, 40, '#ffffff'); lingkar(x, 125, 490, 46, KUNING); tulis(x, 'Pesan baru', 200, 465, 56, TINTA, 'left'); tulis(x, 'baru saja', 200, 535, 42, ABU, 'left', 800); } else if (s.n === 0) tulis(x, 'z z z', w / 2, 600, 110, '#3d4a78'); }
  else if (s.j === 'atur') { dasar('#eef3fb'); judul('Pengaturan'); [['WiFi', BIRU], ['Layar', ORANYE], ['Baterai', TERANG], ['Suara', UNGU]].forEach(([q, c], i) => { const y = 260 + i * 210; kotakBulat(x, 36, y, w - 72, 180, 36, i === 2 && s.p ? '#c9f3dc' : '#ffffff'); lingkar(x, 120, y + 90, 46, c); tulis(x, q, 200, y + 94, 68, TINTA, 'left'); tulis(x, '›', w - 80, y + 88, 90, ABU); }); }
  else if (s.j === 'daftar') { dasar('#eef3fb'); judul('Pemakaian baterai'); [['video', 'Video', 0.46], ['gim', 'Gim', 0.24], ['lokasi', 'Peta', 0.14], ['suara', 'Musik', 0.07]].forEach(([i, q, v], n) => { const y = 260 + n * 225; kotakBulat(x, 30, y, w - 60, 200, 36, n === 0 && s.p ? '#ffdcd5' : '#ffffff'); ikon2d(x, i, 56, y + 40, 120); tulis(x, q, 205, y + 62, 56, TINTA, 'left'); tulis(x, `${Math.round(v * 100 * s.k)}%`, w - 56, y + 62, 56, n ? ABU : MERAH, 'right'); terisi(x, 205, y + 118, w - 261, 36, v * 2 * s.k, n ? BIRU : '#e2574c'); }); }
  else if (s.j === 'pesawat') { dasar(s.p ? '#dfeaff' : '#eef3fb'); judul('Mode pesawat'); x.save(); x.translate(w / 2, 560); x.rotate(-0.6); const c = s.p ? BIRU : '#a9b4cc'; kotakBulat(x, -190, -34, 380, 68, 34, c); segi(x, [[70, 0], [-50, -190], [-110, -190], [-40, 0], [-110, 190], [-50, 190]], c); segi(x, [[-140, 0], [-190, -90], [-225, -90], [-195, 0], [-225, 90], [-190, 90]], c); x.restore(); saklar(x, w / 2, 980, s.p); }
  else if (s.j === 'terang') { dasar(s.v > 0.6 ? '#fffbe0' : '#e3e7ef'); judul('Kecerahan'); lingkar(x, w / 2, 500, 90 + 30 * s.v, ORANYE); for (let i = 0; i < 8; i++) { x.save(); x.translate(w / 2, 500); x.rotate((i * Math.PI) / 4); kotakBulat(x, -14, -190 - 50 * s.v, 28, 40 + 50 * s.v, 14, ORANYE); x.restore(); } terisi(x, 60, 820, w - 120, 90, s.v, ORANYE); tulis(x, 'Otomatis', 60, 1030, 60, TINTA, 'left'); saklar(x, w - 130, 1030, s.p); }
  else if (s.j === 'waktu') { dasar('#eef3fb'); judul('Layar mati setelah'); ['30 detik', '1 menit', '5 menit'].forEach((q, i) => { const y = 300 + i * 240, u = i === (s.p ? 0 : 2); kotakBulat(x, 40, y, w - 80, 200, 40, u ? '#c9f3dc' : '#ffffff'); tulis(x, q, 90, y + 104, 74, TINTA, 'left'); lingkar(x, w - 110, y + 100, 34, u ? TERANG : '#cfd8ea'); }); }
  else if (s.j === 'wifi') { dasar('#eef3fb'); judul('WiFi'); x.lineCap = 'round'; x.lineWidth = 46; x.strokeStyle = s.p ? BIRU : '#c3cad9'; for (const r of [90, 180, 270]) { x.beginPath(); x.arc(w / 2, 700, r, -Math.PI * 0.77, -Math.PI * 0.23); x.stroke(); } lingkar(x, w / 2, 700, 34, s.p ? BIRU : '#c3cad9'); saklar(x, w / 2, 960, s.p); }
  else if (s.j === 'batasi') { dasar('#eef3fb'); judul('Aplikasi boros'); [['video', 'Video'], ['gim', 'Gim']].forEach(([i, q], n) => { const y = 270 + n * 300; kotakBulat(x, 36, y, w - 72, 260, 40, '#ffffff'); ikon2d(x, i, 66, y + 65, 130); tulis(x, q, 225, y + 90, 62, TINTA, 'left'); tulis(x, s.p ? 'dibatasi' : 'bebas', 225, y + 170, 54, s.p ? HIJAU : MERAH, 'left'); }); kotakBulat(x, 36, 880, w - 72, 240, 40, '#ffffff'); tulis(x, 'Notifikasi promo', w / 2, 945, 54, TINTA); saklar(x, w / 2, 1048, !s.q, 0.75); }
  else if (s.j === 'hemat') { dasar(s.p ? '#fff0c2' : '#eef3fb'); judul('Hemat daya'); kotakBulat(x, 110, 430, 350, 210, 44, '#2a3963'); kotakBulat(x, 466, 490, 30, 90, 10, '#2a3963'); kotakBulat(x, 130, 450, 310, 170, 28, '#ffffff'); kotakBulat(x, 138, 458, 60, 154, 20, s.p ? ORANYE : '#e2574c'); tulis(x, '18%', 325, 538, 90, TINTA); saklar(x, w / 2, 860, s.p); }
}
function saklar(x, a, b, ya, k = 1) { kotakBulat(x, a - 95 * k, b - 52 * k, 190 * k, 104 * k, 52 * k, ya ? TERANG : '#b9c2d6'); lingkar(x, a + (ya ? 43 : -43) * k, b, 42 * k, '#ffffff'); }
const PAGI = { j: 'baterai', v: 1, jam: '07.00' };

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), h = hp(layarHp, PAGI), J = jamTangan(), G = galon(), sil = [0, 1, 2].map((i) => { const b = grup(kotak([1.5, 1.6, 1.3][i], [2.7, 1.9, 1.5][i], 0.5, '#2c3763', [0, [1.35, 0.95, 0.75][i], 0], 0.2)), m = wajah(0.28, 0.13, 0.28, [1.6, 1.2, 0.9][i], '#ffffff'); if (i === 1) b.add(tabung(0.07, 0.07, 1, '#2c3763', [0, 2.3, 0], 10), bola(0.17, '#2c3763', [0, 2.85, 0])); b.add(m); b.userData.m = m; return b; }), q = [0, 1, 2].map((i) => papan(0.8, 0.8, [['?', 0.6, [MERAH, UNGU, BIRU][i]]], {}));
  scene.add(orang, h, J, G, ...sil, ...q);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), sg = K.W(0, 'Baru') - 0.2, tr = K.W(0, 'tinggal') - 0.1, judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [campur(-4.2, -3.9, halus(maju(t, judul, 0.7))), 0, 0.4], 0.95);
    orang.userData.atur(t, { kanan: t > s1 && t < s3 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t < sg || t > s3, kejut: t > tr && t < s1 + 1 ? 0.9 : 0 });
    const k = halus(maju(t, sg, tr - sg + 0.4)), v = campur(1, 0.2, k), men = Math.round(campur(0, 330, k) / 10) * 10;
    taruh(h, [campur(1.0, 1.4, halus(maju(t, s1, 0.5))), 2.35 + goyang(t), 0], 1.08 * hadir(t, -1, s2 - 0.05), 0.06 + (t > tr && t < tr + 0.7 ? Math.sin(t * 36) * 0.05 : 0)); h.userData.layar({ j: 'baterai', v: +v.toFixed(2), jam: `${String(7 + Math.floor(men / 60)).padStart(2, '0')}.${String(men % 60).padStart(2, '0')}` });
    taruh(J, [4.1, 2.7 + goyang(t, 1), 0], 1.15 * hadir(t, 0.3, s2 - 0.05)); J.userData.jarum.rotation.z = -0.6 - k * 9;
    sil.forEach((o, i) => { taruh(o, [-0.6 + i * 2.5, 0, 0], hadir(t, s2 + i * 0.18, s3 - 0.05)); o.userData.m.userData.atur(t + i, [Math.sin(t * 2.2) * 0.7, 0], 0); });
    q.forEach((o, i) => taruh(o, [-0.6 + i * 2.5, 3.65 + goyang(t, i, 0.12), 0.3], hadir(t, s2 + 0.3 + i * 0.18, s3 - 0.05)));
    const e = halus(maju(t, judul, 0.6)); taruh(G, [campur(1.5, 1.6, e), campur(0, -0.1, e), campur(0.2, 0.6, e)], campur(1.15, 0.62, e) * hadir(t, s3)); G.userData.atur(t, { isi: 0.2 + 0.02 * Math.sin(t * 2), tulisan: '20%', cemas: 1, lihat: [Math.sin(t * 1.5) * 0.6, 0] });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.1]], [judul, [0, 3, 11.8]]]));
    O.lencana('Pagi: penuh', 1560, 170, hadir(t, 0.5, sg)); O.lencana('Siang: tinggal 20%', 1560, 170, hadir(t, tr + 0.3, s1 - 0.1)); O.lencana('Siapa pelakunya?', 1240, 130, hadir(t, s2 + 0.6, s3 - 0.1));
    if (t > judul) O.judulBesar(['Baterai HP', 'cepat habis?'], 'SIAPA YANG MINUM DIAM-DIAM?', 1240, 300, maju(t, judul + 0.05, 0.9), '#0f4f6e');
  } };
}

// ---------- 1. galon ----------
function galonBab(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), G = galon(), L = siLayar(), A = antena(), P = app('video'), X = 1.75;
  const sd = [sedotan([[-0.88, 1.62, 0.52], [-0.4, 1.7, 0.75], [0.0, 2.7, 0.65], [1.0, 4.4, 0.2], [X, 4.3, 0], [X, 2.6, 0]], '#ff7a6b'), sedotan([[3.3, 0.62, 1.1], [3.95, 0.75, 1.15], [4.0, 2.2, 0.8], [2.9, 4.2, 0.3], [X + 0.12, 4.1, 0], [X + 0.12, 2.4, 0]], '#6b8bff'), sedotan([[4.92, 0.48, 0.42], [5.38, 0.65, 0.5], [5.3, 2.4, 0.3], [4.2, 4.4, 0.1], [2.8, 4.75, 0], [X + 0.2, 4.45, -0.1], [X + 0.2, 2.5, -0.1]], '#ffb13d')];
  scene.add(orang, G, L, A, P, ...sd);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), w = [K.W(1, 'layar') - 0.2, K.W(1, 'antena') - 0.2, K.W(1, 'aplikasi') - 0.2], sdt = K.W(1, 'Masing-masing') - 0.1, bg = K.W(0, 'galon air') - 0.3;
  const sm = [K.mulai, sdt, s2, s3, K.selesai], isi = (t) => kunci(t, [[sm[0], 1], [sm[1] + 0.6, 1], [s2, 0.86], [K.E(2), 0.2], [sm[4], 0.12]], (x) => x);
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s2, kejut: t > s2 + 1 && t < s3 ? 0.7 : 0, kanan: t > s3 ? 'pikir' : 'tunjuk' });
    const v = isi(t); taruh(G, [X, 0, 0], 1.08 * hadir(t, bg)); G.userData.atur(t, { isi: v, cemas: v < 0.6 ? 1 : 0, lihat: [Math.sin(t * 1.4) * 0.6, 0] });
    const k = t > s2; taruh(L, [-0.95, 0, 0.2], 0.92 * hadir(t, w[0])); L.userData.atur(t, { terang: k ? 0.9 : 0.4, lihat: [0.5, 0.2] }); taruh(A, [3.35, 0, 0.6], 0.8 * hadir(t, w[1])); A.userData.atur(t, { teriak: k ? 0.5 : 0, lihat: [-0.5, 0.2] }); taruh(P, [4.95, 0, 0.1], 0.95 * hadir(t, w[2])); P.userData.atur(t, { lihat: [-0.5, 0.2] });
    sd.forEach((o, i) => o.userData.atur(t, maju(t, sdt + i * 0.25, 0.7), k ? 1.3 : 0.45));
    kamBiasa(c, t, K);
    O.lencana('Baterai = galon air', 1240, 130, hadir(t, bg + 0.6, s1 - 0.1)); O.lencana('Banyak yang minum', 1080, 95, hadir(t, sdt + 0.9, s2 - 0.1)); O.lencana('Sedotan kuat = cepat kosong', 1080, 95, hadir(t, s2 + 0.5, s3 - 0.1)); O.lencana('Siapa yang paling haus?', 1080, 95, hadir(t, s3 + 0.2));
  } };
}

// ---------- 2. layar ----------
function layarBab(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), G = galon(), L = siLayar(), D = siLayar(), tanya = papan(1.0, 1.0, [['?', 0.72, MERAH]], {}), X = 3.75;
  const sd = sedotan([[0.37, 2.12, 0.68], [0.95, 2.2, 0.95], [1.45, 3.3, 0.8], [2.7, 4.5, 0.2], [X, 4.2, 0], [X, 2.5, 0]]);
  const geser = kanvas(700, 170, (x, w, h, s) => { kotakBulat(x, 0, 0, w, h, 60, '#ffffff'); lingkar(x, 85, 85, 34, ORANYE); for (let i = 0; i < 8; i++) { x.save(); x.translate(85, 85); x.rotate((i * Math.PI) / 4); kotakBulat(x, -6, -62, 12, 20, 6, ORANYE); x.restore(); } terisi(x, 170, 55, 480, 60, s ?? 0.3, ORANYE); }), gs = layar(2.9, 0.704, geser.tex, [0, 0, 0]);
  const sel = kanvas(1100, 760, (x, w, h, s) => { kotakBulat(x, 0, 0, w, h, 50, '#0b1020'); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const a = 40 + i * 172, b = 40 + j * 172, mati = i >= 3 && s; kotakBulat(x, a, b, 160, 160, 30, mati ? '#121830' : '#26304f'); ['#ff5a52', '#4fe08c', '#5a9bff'].forEach((c, n) => kotakBulat(x, a + 16 + n * 45, b + 22, 38, 116, 19, mati ? '#1c2440' : c)); } }), oled = grup(kotak(5.0, 3.5, 0.2, '#2a3963', [0, 0, 0], 0.16), layar(4.75, 3.28, sel.tex, [0, 0, 0.107]));
  const nt = [label('nyala: minum', 2.0, ORANYE, 0.28, TINTA), label('padam: hampir tidak', 2.3, GELAP, 0.25)], lb = [label('Mode terang', 1.9, ORANYE, 0.28, TINTA), label('Mode gelap', 1.8, GELAP, 0.28)];
  scene.add(orang, G, L, D, tanya, sd, gs, oled, ...nt, ...lb);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), tr = K.W(0, 'Makin') - 0.1, md = K.W(1, 'mode') - 0.1, bl = K.W(1, 'Belum') - 0.1, ht = K.W(2, 'hitam') - 0.1, n1 = K.W(3, '3 sampai') - 0.3, tn = K.W(5, 'turunkan') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true, kanan: t > s1 && t < s2 ? 'pikir' : 'tunjuk' });
    const satu = t < s1 - 0.02, akhir = t > s5 - 0.1, dua = !satu && t < s2 + 0.1, angka = t > s3 - 0.1 && !akhir;
    const te = satu ? campur(0.25, 1, halus(maju(t, tr, 1.6))) : akhir ? campur(1, 0.25, halus(maju(t, tn, 0.9))) : angka ? (t > s4 ? campur(0.35, 1, halus(maju(t, s4, 0.7))) : 0.35) : 0.7;
    const a = satu ? hadir(t, K.mulai, s1 - 0.02) : akhir ? hadir(t, s5 - 0.05) : 0, b = dua ? hadir(t, s1) * (1 - halus(maju(t, s2 - 0.2, 0.2))) : angka ? hadir(t, s3 - 0.05, s5 - 0.1) : 0;
    taruh(L, a > 0 ? [0.3, 0, 0.3] : angka ? [-0.1, 0.35, 0.3] : [0.2, 0.55, 0], a > 0 ? 1.2 * a : (angka ? 0.8 : 1.15) * b); L.userData.atur(t, { terang: te, lihat: [0.5, 0.2] });
    taruh(D, angka ? [2.9, 0.35, 0.3] : [3.7, 0.55, 0], angka ? 0.8 * b : 1.15 * hadir(t, md, s2 - 0.02)); D.userData.atur(t, { terang: te, gelap: 1, lihat: [-0.4, 0] });
    lb.forEach((o, i) => taruh(o, angka ? [[-0.1, 2.9][i], 1.08, 0.6] : [[0.2, 3.7][i], 1.6, 0.35], angka ? 0.68 * b : i ? hadir(t, md + 0.2, s2 - 0.02) : dua ? b : 0));
    const v = satu ? kunci(t, [[K.mulai, 0.95], [tr, 0.88], [s1, 0.35]], (x) => x) : 0.6 - 0.04 * maju(t, s5, 4); taruh(G, [X, 0, 0], 1.02 * a); G.userData.atur(t, { isi: v, cemas: satu ? (t > tr + 0.6 ? 1 : 0) : t < tn + 0.5 ? 1 : 0, lihat: [-0.6, 0] });
    sd.userData.atur(t, a > 0.9 ? maju(t, satu ? K.mulai + 1.6 : s5 + 0.3, 0.5) : 0, 0.3 + te * 1.1);
    taruh(gs, [0.3, 4.35, 0.5], a); geser.ulang(+te.toFixed(2));
    taruh(tanya, [1.95, 3.0 + goyang(t, 0, 0.12), 0.6], 1.2 * hadir(t, bl, s2 - 0.05));
    const z = hadir(t, s2, s3 - 0.05); taruh(oled, [1.7, 2.65 + goyang(t, 0, 0.04), 0], z); sel.ulang(t > ht ? 1 : 0); nt.forEach((o, i) => taruh(o, [0.5 + i * 2.45, 0.55, 0.5], i ? hadir(t, ht + 0.3, s3 - 0.05) : z));
    kamBiasa(c, t, K);
    const S = 'Purdue University, 2021: rata-rata beberapa HP OLED';
    O.lencana('Mode gelap = hemat?', 1240, 110, hadir(t, md + 0.4, s2 - 0.1)); O.lencana('Layar OLED dari dekat', 1240, 110, hadir(t, s2 + 0.3, s3 - 0.1));
    O.angka('3–9%', 'hemat di kecerahan 30–50%', S, 1200, 215, 0.8 * hadir(t, n1, s4 - 0.1)); O.lencana('Kecerahan 30–50%', 1200, 215, hadir(t, s3 + 0.5, n1 - 0.05));
    O.angka('39–47%', 'hemat di kecerahan penuh', S, 1200, 215, 0.8 * hadir(t, s4 + 0.3, s5 - 0.1));
  } };
}

// ---------- 3. sinyal ----------
function sinyal(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), teman = tokoh({ jaket: '#e07a9b', rambut: '#33251d', rambut2: '#51392c', kacamata: false, kumis: false, panjang: true }), A = antena(), B = batangSinyal(), M = menara(), T = tas(), G = galon(), h = hp(layarHp, { j: 'pesawat', p: 0 });
  const tb = [['Sinyal kuat', 1.5, TERANG], ['Sinyal lemah', 1.5 * 1.52, '#e2574c']].map(([q, y, w], i) => { const b = kotak(1.35, 1, 1.1, w, [0, 0.5, 0], 0.08), g = grup(b), n = label(q, 2.1, TINTA, 0.29); n.position.set(0, 0.05, 0.9); return { g, n, y, i }; });
  const intip = hp(layarHp, { j: 'tidur' });
  scene.add(orang, teman, A, B, M, T, G, h, intip, ...tb.flatMap((q) => [q.g, q.n]));
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), dk = K.W(1, 'dekat') - 0.2, at = K.W(2, 'Antena') - 0.15, n1 = K.W(3, '52') - 0.3, pw = K.W(5, 'nyalakan') - 0.1;
  return { scene, gambar(t, c, O) {
    const bs = t > dk + 0.5 && t < s2, tr = t > s2 + 0.3 && t < at;
    pandu(orang, t, O, { senyum: t < s3 || t > s5, kanan: bs || tr ? 'jelas' : 'tunjuk', kiri: tr ? 'jelas' : 'turun', kejut: tr ? 0.8 : 0 });
    // si antena sendirian, lalu bersama menara yang jauh
    const a0 = hadir(t, K.mulai, s1 - 0.05), a1 = hadir(t, at, s3 - 0.05); taruh(A, a0 > 0 ? [0.6, 0, 0.3] : [0.3, 0, 0.5], 1.35 * a0 + 1.15 * a1); A.userData.atur(t, { teriak: a1 > 0 ? 1 : 0, lihat: [0.6, 0.2] });
    taruh(B, [3.7, 1.3, 0], 1.35 * a0); B.userData.atur(t > K.W(0, 'sinyal') ? 1 : 4, t > K.W(0, 'sinyal') ? '#e2574c' : TERANG);
    taruh(M, [4.6, 0.3, -3.5], a1);
    const j = halus(maju(t, s2 - 0.1, 0.7)); taruh(teman, campur([-0.9, 0, 0.6], [4.4, 0.25, -3.6], j), 0.88 * hadir(t, s1, at - 0.05), -0.25); teman.userData.atur(t, { jalan: j > 0 && j < 1 ? 1 : 0, lihat: [-0.6, 0], senyum: true, kiri: t > s2 + 1 ? 'atas' : 'turun' });
    tb.forEach(({ g, n, y, i }) => { const k = hadir(t, s3 + 0.3 + i * 0.4, s4 - 0.05), p = [0.2 + i * 2.9, 0, 0.2]; taruh(g, p, k > 0 ? 1 : 0); g.scale.set(Math.max(k, 1e-3), Math.max(1e-3, k * y * 0.95), Math.max(k, 1e-3)); taruh(n, [p[0], 0.85, 0.85], k); });
    const b4 = hadir(t, s4, s5 - 0.05); taruh(T, [0.3, 0, 0.3], 1.05 * b4); taruh(intip, [0.3, 3.0 + goyang(t), -0.05], 0.5 * b4, 0.1); taruh(G, [3.6, 0, 0.3], 0.95 * b4); G.userData.atur(t, { isi: campur(0.85, 0.2, maju(t, s4 + 0.3, 4.6)), cemas: 1, lihat: [-0.6, 0] });
    taruh(h, [1.7, 2.35 + goyang(t), 0], 1.1 * hadir(t, s5), -0.05); h.userData.layar({ j: 'pesawat', p: t > pw + 0.5 ? 1 : 0 });
    kamBiasa(c, t, K);
    if (bs) O.gelembung('psst, sini...', orang, [0.6, 4.75, 0], hadir(t, dk + 0.5, s2 - 0.1)); if (tr) O.gelembung('HALOOO! DENGAR TIDAK?', orang, [1.5, 4.9, 0], 1.25 * hadir(t, s2 + 0.3, at - 0.05), KUNING);
    O.lencana('Tersangka 2: sinyal lemah', 1240, 130, hadir(t, K.W(0, 'sinyal'), s1 - 0.1)); O.lencana('Dekat: cukup berbisik', 1180, 130, hadir(t, dk + 0.7, s2 - 0.1)); O.lencana('Menaranya jauh, antena berteriak', 1130, 165, hadir(t, at + 0.4, s3 - 0.1));
    O.angka('+52%', 'energi untuk data yang sama', 'Ding dkk., SIGMETRICS 2013: jaringan 3G, unduhan 100 KB', 1200, 215, 0.8 * hadir(t, n1, s4 - 0.1)); O.lencana('Di dalam tas pun tetap haus', 1240, 110, hadir(t, K.W(4, 'baterai') - 0.1, s5 - 0.1)); O.lencana('Nyalakan mode pesawat', 1150, 92, hadir(t, pw + 0.6));
  } };
}

// ---------- 4. aplikasi di latar ----------
function latar(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), h = hp(layarHp, { j: 'tidur', n: 0 }), G = galon(), P = ['lokasi', 'suara', 'data'].map(app), N = lonceng(), h2 = hp(layarHp, { j: 'atur', p: 0 }), X = 4.1;
  const PX = [-1.1, 0.55, 2.2];
  const sd = PX.map((x, i) => sedotan([[x + 0.04, 0.56, 0.86], [x + 0.62, 0.68, 1.0], [x + 0.85, 2.3, 0.9], [2.6 + i * 0.35, 4.3 - i * 0.2, 0.3], [X - 0.15 + i * 0.12, 4.05, 0], [X - 0.15 + i * 0.12, 2.4, 0]], ['#e2574c', '#8a63e6', '#3aa7d8'][i]));
  scene.add(orang, h, G, ...P, N, h2, ...sd);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), w = ['melacak', 'memutar', 'mengambil'].map((q) => K.W(1, q) - 0.3), bn = K.W(2, 'Setiap') - 0.1, pl = K.W(3, 'pilih') - 0.1, br = K.W(4, 'paling') - 0.1, tetap = K.W(0, 'tetap') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s3, kejut: t > w[0] && t < s2 ? 0.6 : 0 });
    // HP tidur, aplikasi mengintip dari belakang
    const a = hadir(t, K.mulai, s1 - 0.05), b = hadir(t, s1, s2 - 0.05), d = hadir(t, s2, s3 - 0.05); taruh(h, a > 0 ? [1.2, 2.35, 0.4] : [0.2, 2.35, 0], 1.08 * (a || d), 0.04); h.userData.layar({ j: 'tidur', n: d > 0 && (t - bn) > 0.2 ? 1 : a > 0 ? 0 : null });
    P.forEach((o, i) => {
      if (t < s1 - 0.02) { const k = halus(maju(t, tetap + i * 0.25, 0.5)), q = [[-0.1, 1.2, -0.3], [2.55, 0.4, -0.3], [2.5, 2.2, -0.35]][i], m = [[-0.85, 1.2, -0.3], [3.3, 0.4, -0.3], [3.25, 2.2, -0.35]][i]; taruh(o, campur(q, m, k), 0.9 * a * (k > 0 ? 1 : 0)); } else taruh(o, [PX[i], 0, 0.5], 1.05 * hadir(t, w[i], s2 - 0.05));
      o.userData.atur(t + i * 0.4, { lihat: [t < s1 ? Math.sin(t * 3) * 0.7 : 0.5, 0.1] });
    });
    sd.forEach((o, i) => o.userData.atur(t, t < s2 - 0.1 ? maju(t, w[i] + 0.35, 0.5) : 0, 0.8));
    taruh(G, d > 0 ? [4.6, 0, -0.2] : [X, 0, 0], 0.95 * b + 0.72 * d); G.userData.atur(t, { isi: d > 0 ? 0.42 - 0.12 * maju(t, bn, 3) : campur(0.9, 0.45, maju(t, w[0] + 0.6, s2 - w[0])), cemas: 1, lihat: [-0.6, 0] });
    const bunyi = t > bn && (t - bn) % 1.3 < 0.7 ? 1 : 0; taruh(N, [2.55, 2.9 + goyang(t), 0.6], 1.15 * d); N.userData.atur(t, bunyi);
    taruh(h2, [1.7, 2.35 + goyang(t), 0], 1.12 * hadir(t, s3), -0.04); h2.userData.layar(t < pl + 0.75 ? { j: 'atur', p: t > pl + 0.2 ? 1 : 0 } : { j: 'daftar', k: +halus(maju(t, pl + 0.75, 0.9)).toFixed(2), p: t > br ? 1 : 0 });
    kamBiasa(c, t, K); const z = halus(maju(t, s4 - 0.1, 0.8)); if (z > 0) kam(c, campur([0, 3, 11.9], [0.35, 2.95, 11.1], z), campur([0, 2.45, 0], [0.3, 2.5, 0], z));
    O.lencana('Tersangka 3: aplikasi di latar', 1090, 95, hadir(t, tetap, s1 - 0.1)); O.lencana('Minum tanpa dilihat', 1100, 120, hadir(t, w[2] + 0.8, s2 - 0.1)); O.lencana('Notifikasi membangunkan HP', 1100, 95, hadir(t, bn + 0.4, s3 - 0.1)); O.lencana('Pengaturan, lalu Baterai', 1240, 90, hadir(t, pl, s4 - 0.1)); O.lencana('Ini yang paling haus', 1642, 330, hadir(t, br));
  } };
}

// ---------- 5. galon mengecil ----------
function kecil(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), G = galon(), G2 = galon(), nb = [label('Baru', 1.3, HIJAU, 0.32), label('1.000 siklus', 2.1, MERAH, 0.32)], S = matahari(), T = termometer(), M = mobil(), h = hp(layarHp, { j: 'baterai', v: 0.6, jam: '13.00' }), x1 = silang(), c1 = [papan(1.9, 1.5, [['Senin', 0.32, ABU], ['50%', 0.62, BIRU]], {}), papan(1.9, 1.5, [['Selasa', 0.32, ABU], ['50%', 0.62, UNGU]], {}), papan(2.6, 1.6, [['1 siklus', 0.56, '#ffffff']], { warna: HIJAU }), papan(0.7, 0.7, [['+', 0.6, TINTA]], {}), papan(0.7, 0.7, [['=', 0.6, TINTA]], {})];
  scene.add(orang, G, G2, ...nb, S, T, M, h, x1, ...c1);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), mg = K.W(0, 'mengecil') - 0.5, d8 = K.W(2, '80') - 0.3, ts = K.W(3, 'totalnya') - 0.4, ap = K.W(4, 'suhu') - 0.2, rs = K.W(4, 'merusak') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s3 && t < s4, kejut: (t > mg && t < s1) || t > s4 ? 0.6 : 0 });
    const a = hadir(t, K.mulai, s2 - 0.05), k0 = t < s1 ? campur(1.2, 0.78, halus(maju(t, mg, 0.7))) : campur(1.2, 0.8, maju(t, s1, s2 - s1 - 0.4)), baru = hadir(t, s2, s3 - 0.05), pn = hadir(t, s4, s5 - 0.05);
    const pulang = t > s1 && t < s2 ? 0.55 + 0.45 * Math.cos((t - s1) * 3.6) : 1;
    taruh(G, a > 0 ? [1.6, 0, 0] : baru > 0 ? [0.1, 0, 0] : [0.4, 0, 0.3], a > 0 ? a * k0 : baru > 0 ? 1.02 * baru : campur(1.05, 0.85, halus(maju(t, rs, 0.8))) * pn); G.userData.atur(t, { isi: a > 0 ? pulang : pn > 0 ? 0.75 : 1, tulisan: a > 0 && t < s1 ? 'penuh' : a > 0 ? (Math.sin((t - s1) * 3.6) > 0 ? 'dipakai' : 'diisi') : pn > 0 ? 'panas!' : '100%', cemas: (a > 0 && t > mg) || pn > 0 ? 1 : 0, lihat: [pn > 0 ? 0.5 : 0, pn > 0 ? 0.5 : 0] });
    taruh(G2, [3.6, 0, 0], 1.02 * hadir(t, d8 - 0.4, s3 - 0.05)); G2.userData.atur(t, { isi: 0.8, lihat: [-0.4, 0] }); nb.forEach((o, i) => taruh(o, [0.1 + i * 3.5, 4.2 + goyang(t, i), 0.3], i ? hadir(t, d8 - 0.2, s3 - 0.05) : baru));
    const P = [[-1.1, 3.2, 0], [1.9, 3.2, 0], [1.7, 1.15, 0.3], [0.4, 3.2, 0.1], [3.6, 3.2, 0.1]], w = [s3 + 0.1, ts - 0.2, ts + 0.9, ts - 0.2, ts + 0.7]; c1.forEach((o, i) => taruh(o, [P[i][0] + 0.1, P[i][1] + goyang(t, i, 0.04), P[i][2]], (i === 2 ? 1.15 : 1) * hadir(t, w[i], s4 - 0.05)));
    const m5 = hadir(t, s5); taruh(S, m5 > 0 ? [4.6, 4.1 + goyang(t), -0.8] : [4.5, 3.55 + goyang(t), 0], 1.0 * pn + 0.85 * m5); S.rotation.z = Math.sin(t * 0.8) * 0.1; taruh(T, [2.75, 2.1, 0.5], 1.15 * hadir(t, ap - 0.4, s5 - 0.05)); T.userData.atur(campur(0.25, 1, halus(maju(t, ap, 1.4))));
    taruh(M, [1.4, 0, 0], 1.12 * m5); taruh(h, [1.0, 2.25, 1.05], 0.24 * m5); h.rotation.z = 0.25; taruh(x1, [1.0, 2.3, 1.5], 1.0 * hadir(t, s5 + 1.2));
    kamBiasa(c, t, K);
    O.lencana('Daya tampung mengecil', 1240, 110, hadir(t, mg + 0.6, s1 - 0.1)); O.lencana('Diisi, dipakai, diisi lagi', 1240, 110, hadir(t, s1 + 0.4, s2 - 0.1)); O.lencana('iPhone 15, kondisi ideal', 1240, 100, hadir(t, s2 + 0.5, s3 - 0.1), 'rancangan menurut Apple'); O.lencana('Bukan sekali colok', 1200, 110, hadir(t, K.W(3, 'bukan') - 0.1, s4 - 0.1)); O.lencana('Hindari suhu di atas 35 derajat', 1130, 100, hadir(t, ap + 0.8, s5 - 0.1)); O.lencana('Jangan ditinggal di sini', 1130, 100, hadir(t, s5 + 1.3));
  } };
}

// ---------- 6. cara menghemat ----------
function hemat(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), h = hp(layarHp, { j: 'terang', v: 1, p: 0 }), G = galon(), no = ['#ffd05c', '#7cc6f5', '#f59ab5', '#8fe0b0', '#c9b6ff'].map((w, i) => papan(1.0, 1.3, [[String(i + 1), 0.8]], { warna: w, tebal: 0.35 })), y1 = centang();
  scene.add(orang, h, G, ...no, y1);
  const s = [0, 1, 2, 3, 4, 5].map((i) => K.S(i)), au = K.W(1, 'otomatis') - 0.3, nf = K.W(4, 'matikan') + 0.3;
  const aksi = [K.W(1, 'turunkan'), K.W(2, 'lebih') + 0.2, K.W(3, 'WiFi') + 0.2, K.W(4, 'batasi') + 0.4, K.W(5, 'nyalakan') + 0.3], teks = ['1. Turunkan kecerahan', '2. Layar cepat mati', '3. Pilih WiFi', '4. Batasi yang boros', '5. Mode hemat daya'];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    no.forEach((o, i) => taruh(o, [-1.2 + i * 1.45, 2.4 + Math.abs(Math.sin(t * 3 + i * 0.7)) * 0.25, 0], 1.1 * hadir(t, K.mulai + 1.5 + i * 0.12, s[1] - 0.05)));
    const n = Math.max(0, s.slice(1).findLastIndex((q) => t >= q - 0.05)), a = t < s[1] - 0.05 ? 0 : hadir(t, s[1] - 0.05), ya = t > aksi[n] + 0.1, lp = maju(t, s[n + 1] - 0.05, 0.4);
    taruh(h, [0.9, 2.35 + goyang(t), 0], 1.1 * a, n ? (1 - halus(lp)) * 0.7 : 0);
    h.userData.layar([{ j: 'terang', v: +campur(0.95, 0.35, halus(maju(t, aksi[0], 0.8))).toFixed(2), p: t > au ? 1 : 0 }, { j: 'waktu', p: ya ? 1 : 0 }, { j: 'wifi', p: ya ? 1 : 0 }, { j: 'batasi', p: ya ? 1 : 0, q: t > nf ? 1 : 0 }, { j: 'hemat', p: ya ? 1 : 0 }][n]);
    taruh(G, [4.1, 0, 0], 1.0 * a); G.userData.atur(t, { isi: n === 4 ? 0.18 : 0.72 + n * 0.03, cemas: n === 4 && !ya ? 1 : 0, lihat: [-0.6, 0] }); taruh(y1, [2.3, 3.95, 0.8], 0.85 * (a > 0 ? hadir(t, aksi[n] + 0.5, n < 4 ? s[n + 2] - 0.1 : 1e9) : 0));
    kamBiasa(c, t, K); if (a > 0) O.lencana(teks[n], 1240, 95, hadir(t, s[n + 1] + 0.1, n < 4 ? s[n + 2] - 0.1 : 1e9));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), G = galon(), G2 = galon(), L = siLayar(), A = antena(), P = app('video'), h = hp(layarHp, { j: 'daftar', k: 1, p: 1 }), X = 2.1, sd = sedotan([[-0.14, 1.74, 0.6], [0.36, 1.85, 0.85], [0.7, 3.0, 0.7], [1.4, 4.3, 0.2], [X, 4.1, 0], [X, 2.4, 0]]), nk = label('mengecil', 1.6, MERAH, 0.3);
  const km = papan(4.6, 2.5, [['Paling haus di HP-ku:', 0.36, ABU], ['aplikasi ........ ?', 0.46, MERAH]], {}), ekor = kotak(0.7, 0.7, 0.14, '#ffffff', [-1.2, -1.2, 0], 0.05); ekor.rotation.z = 0.785; km.add(ekor);
  scene.add(orang, G, G2, L, A, P, h, sd, nk, km);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2, mk = K.W(0, 'atau') - 0.1;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)); taruh(orang, [campur(-4.0, -3.5, halus(maju(t, akhir, 0.7))), 0, 0.3], 0.95);
    orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    const a = hadir(t, K.mulai, s1 - 0.05), b = hadir(t, s3 - 0.05), f = campur(1, 0.72, e), lo = (i) => Math.abs(Math.sin(t * 4 + i)) * 0.18;
    taruh(L, d ? [campur(-0.6, 0.0, e), lo(0), 0.6] : [-0.2, 0, 0.3], (d ? 0.9 * f : 1.0) * (a || b)); L.userData.atur(t, { terang: d ? 0.35 : 0.9, lihat: [d ? 0 : 0.5, 0.1] });
    taruh(G, d ? [campur(1.4, 1.6, e), lo(1), 0.2] : [X, 0, 0], (d ? 0.95 * f * (1 - e * 0.12) : 1.0) * (a || b)); G.userData.atur(t, { isi: d ? 1 : campur(0.8, 0.3, maju(t, K.mulai + 1.6, 4)), cemas: d ? 0 : 1, lihat: [d ? 0 : -0.5, 0] });
    taruh(A, [campur(3.15, 3.15, e), lo(2), 0.6], 0.9 * f * b); A.userData.atur(t); taruh(P, [campur(4.75, 4.6, e), lo(3), 0.5], 0.95 * f * b); P.userData.atur(t);
    sd.userData.atur(t, a > 0.95 ? maju(t, K.mulai + 1.6, 0.5) : 0, 1.3); taruh(G2, [4.65, 0, 0.3], 0.62 * hadir(t, mk, s1 - 0.05)); G2.userData.atur(t, { isi: 1, tulisan: 'kecil', cemas: 1 }); taruh(nk, [4.65, 2.75 + goyang(t), 0.5], hadir(t, mk + 0.3, s1 - 0.05));
    taruh(h, [1.7, 2.35 + goyang(t), 0], 1.1 * hadir(t, s1, s2 - 0.05), -0.05); taruh(km, [1.7, 2.7 + goyang(t), 0], 1.05 * hadir(t, s2, s3 - 0.05));
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [s3, [0, 3, 11.8]], [K.selesai, [0, 3, 11.2]]]), [0, 2.4, 0]);
    O.lencana('Cek catatan baterai', 1240, 95, hadir(t, s1 + 0.4, s2 - 0.1)); O.lencana('Tulis di komentar', 1240, 150, hadir(t, K.W(2, 'Tulis') - 0.1, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 260, maju(t, akhir, 0.8), '#8c1d45');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e9fbef', tirai: '#6fd398', lantai: '#c3eed3' });
  const orang = tokoh(), G = galon(), L = siLayar(), sd = sedotan([[0.62, 1.06, 1.18], [1.1, 1.12, 1.4], [1.45, 1.95, 1.2], [2.3, 2.7, 0.8], [3.5, 2.55, 0.3], [3.5, 1.2, 0.3]]);
  taruh(orang, [-4.1, -0.95, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'atas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(G, [3.5, -0.6, 0.3], 0.86); G.userData.atur(0.5, { isi: 0.2, cemas: 1, lihat: [-0.6, 0] }); taruh(L, [0.55, -0.4, 0.9], 0.82); L.userData.atur(0.5, { terang: 0.9, lihat: [0.6, 0] }); sd.userData.atur(0.5, 1, 0.5);
  scene.add(orang, G, L, sd);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['BATERAI HP', 'CEPAT HABIS?'], 'SIAPA YANG MINUM DIAM-DIAM?'); } };
}

export const BAB = { pembuka, galon: galonBab, layar: layarBab, sinyal, latar, kecil, hemat, penutup };
export const WARNA_BAB = { pembuka: ['#a9e0f5', '#0f4f6e'], galon: ['#a4ecbf', '#14603a'], layar: ['#ffe08a', '#7a4a00'], sinyal: ['#a9e0f5', '#0f4f6e'], latar: ['#cdbcf8', '#43259b'], kecil: ['#ffb9a3', '#8c2a12'], hemat: ['#a4ecbf', '#14603a'], penutup: ['#ffc3d6', '#8c1d45'] };
