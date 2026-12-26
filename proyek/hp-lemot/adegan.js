// Delapan bab "Kenapa HP makin lama makin lemot?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  TINTA, bahan, bola, campur, centang, cincin, grup, hadir, halus, hp, jamTangan, jepit, kanvas, kotak, kotakBulat, kunci,
  layar, lompat, maju, panggung, papan, silang, tabung, taruh, tokoh, tulis,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', TERANG = '#2fbf7f', KUNING = '#ffcf3f', ORANYE = '#c2610c';
const kam = (c, p, l) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.06) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });

// ---------- ikon aplikasi (gambar umum, bukan logo merek) ----------
const IKON = [
  ['#3aa7d8', (x) => { kotakBulat(x, 22, 38, 84, 58, 14, '#fff'); kotakBulat(x, 46, 27, 36, 20, 7, '#fff'); lingkar(x, 64, 67, 20, '#3aa7d8'); lingkar(x, 64, 67, 11, '#fff'); }], // kamera
  ['#2fae74', (x) => { kotakBulat(x, 20, 28, 88, 60, 22, '#fff'); segi(x, [[36, 80], [36, 106], [62, 84]], '#fff'); [44, 64, 84].forEach((a) => lingkar(x, a, 58, 6, '#2fae74')); }], // obrolan
  ['#e2574c', (x) => segi(x, [[46, 32], [46, 96], [100, 64]], '#fff')], // video
  ['#8a63e6', (x) => { x.fillStyle = '#fff'; x.fillRect(48, 30, 9, 58); x.fillRect(86, 24, 9, 56); segi(x, [[48, 26], [95, 18], [95, 36], [48, 44]], '#fff'); lingkar(x, 43, 90, 15, '#fff'); lingkar(x, 81, 82, 15, '#fff'); }], // musik
  ['#e8892b', (x) => { kotakBulat(x, 16, 40, 96, 54, 27, '#fff'); x.fillStyle = '#e8892b'; x.fillRect(32, 62, 26, 9); x.fillRect(40.5, 53.5, 9, 26); lingkar(x, 82, 58, 7, '#e8892b'); lingkar(x, 94, 74, 7, '#e8892b'); }], // game
  ['#d9589a', (x) => { kotakBulat(x, 24, 44, 80, 60, 10, '#fff'); x.strokeStyle = '#fff'; x.lineWidth = 9; x.beginPath(); x.arc(64, 46, 20, Math.PI, 0); x.stroke(); }], // belanja
];
function lingkar(x, a, b, r, w) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); }
function segi(x, p, w) { x.beginPath(); p.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); x.closePath(); x.fillStyle = w; x.fill(); }
function ikon2d(x, i, a, b, u) { const [w, f] = IKON[i % IKON.length]; x.save(); x.translate(a, b); x.scale(u / 128, u / 128); kotakBulat(x, 0, 0, 128, 128, 30, w); f(x); x.restore(); }
function app(i) {
  const k = kanvas(128, 128, (x) => ikon2d(x, i, 0, 0, 128));
  return grup(kotak(0.9, 0.9, 0.42, IKON[i % IKON.length][0], [0, 0.45, 0], 0.16), layar(0.86, 0.86, k.tex, [0, 0.45, 0.216]));
}
function pemandangan(x, a, b, w, h) {
  x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
  x.fillStyle = '#8fd8f5'; x.fillRect(a, b, w, h); lingkar(x, a + w * 0.77, b + h * 0.25, w * 0.11, '#ffd45e');
  segi(x, [[a - w * 0.1, b + h * 0.8], [a + w * 0.28, b + h * 0.3], [a + w * 0.66, b + h * 0.8]], '#59c98f'); x.fillStyle = '#7ed09b'; x.fillRect(a, b + h * 0.72, w, h * 0.3); x.restore();
}
function foto() {
  const k = kanvas(256, 200, (x, w, h) => pemandangan(x, 0, 0, w, h));
  return grup(kotak(0.98, 0.86, 0.12, '#ffffff', [0, 0.43, 0], 0.05), layar(0.86, 0.68, k.tex, [0, 0.45, 0.066]));
}

// ---------- layar HP ----------
function putaran(x, a, b, r, p, w) { x.lineWidth = r * 0.28; x.lineCap = 'round'; x.strokeStyle = 'rgba(140,155,190,.35)'; x.beginPath(); x.arc(a, b, r, 0, 7); x.stroke(); x.strokeStyle = w; x.beginPath(); x.arc(a, b, r, p, p + 1.7); x.stroke(); }
function layarHp(x, w, h, s) {
  const dasar = (q) => { x.fillStyle = q; x.fillRect(0, 0, w, h); };
  if (s.jenis === 'beranda') {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#b9ccff'); g.addColorStop(1, '#ffd9ec'); dasar(g);
    tulis(x, '09.41', w / 2, 210, 130, TINTA);
    for (let i = 0; i < 6; i++) ikon2d(x, i, 60 + (i % 3) * 170, 560 + Math.floor(i / 3) * 190, 140);
    if (s.buka > 0) { const q = s.buka, i = s.i, a = 60 + (i % 3) * 170, b = 560 + Math.floor(i / 3) * 190; kotakBulat(x, a * (1 - q), b * (1 - q), 140 + (w - 140) * q, 140 + (h - 140) * q, 40, IKON[i][0]); ikon2d(x, i, campur(a, w / 2 - 130, q), campur(b, h / 2 - 130, q), 140 + 120 * q); }
  } else if (s.jenis === 'kamera') {
    dasar('#1b2238'); tulis(x, 'Kamera', w / 2, 170, 64, '#ffffff');
    putaran(x, w / 2, 540, 100, s.p, '#7cc6f5'); tulis(x, 'Tunggu...', w / 2, 760, 62, '#ffffff'); lingkar(x, w / 2, 1040, 74, '#ffffff'); lingkar(x, w / 2, 1040, 58, '#c9d2e6');
  } else if (s.jenis === 'mati') { dasar('#0b1020'); } else if (s.jenis === 'baterai') {
    dasar('#eef3fb'); tulis(x, 'Baterai', w / 2, 180, 76, TINTA);
    kotakBulat(x, 110, 320, w - 220, 230, 40, '#2a3963'); kotakBulat(x, w - 106, 390, 26, 90, 10, '#2a3963'); kotakBulat(x, 130, 340, (w - 260) * 0.74, 190, 26, '#f2a13a');
    tulis(x, 'Kesehatan', w / 2, 690, 60, '#5b6785'); tulis(x, 'Lemah', w / 2, 800, 110, MERAH); kotakBulat(x, 70, 960, w - 140, 130, 65, '#1f9d63'); tulis(x, 'Ganti baterai', w / 2, 1027, 56, '#ffffff');
  } else if (s.jenis === 'simpan') {
    dasar('#eef3fb'); tulis(x, 'Penyimpanan', w / 2, 180, 74, TINTA);
    const penuh = s.n > 0.9; tulis(x, `${Math.round(s.n * 100)}%`, w / 2, 420, 190, penuh ? MERAH : HIJAU); tulis(x, 'terpakai', w / 2, 560, 60, '#5b6785');
    kotakBulat(x, 50, 660, w - 100, 80, 40, '#cfd8ea'); kotakBulat(x, 50, 660, (w - 100) * s.n, 80, 40, penuh ? '#e2574c' : TERANG);
    tulis(x, penuh ? 'Hampir penuh' : 'Lega', w / 2, 860, 72, penuh ? MERAH : HIJAU);
  } else if (s.jenis === 'pembaruan') {
    dasar('#eef3fb'); const u = s.p >= 1; tulis(x, 'Pembaruan', w / 2, 190, 78, TINTA); tulis(x, 'sistem', w / 2, 280, 78, TINTA);
    if (u) { lingkar(x, w / 2, 560, 130, TERANG); x.strokeStyle = '#fff'; x.lineWidth = 34; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(240, 565); x.lineTo(285, 612); x.lineTo(365, 512); x.stroke(); } else putaran(x, w / 2, 560, 115, s.p * 14, BIRU);
    kotakBulat(x, 60, 810, w - 120, 44, 22, '#cfd8ea'); kotakBulat(x, 60, 810, Math.max(44, (w - 120) * s.p), 44, 22, TERANG); tulis(x, u ? 'Terpasang' : 'Memasang...', w / 2, 940, 64, u ? HIJAU : TINTA);
  } else if (s.jenis === 'ulang') { dasar('#0b1020'); putaran(x, w / 2, 560, 120, s.p, '#7cc6f5'); tulis(x, 'Memulai', w / 2, 800, 70, '#ffffff'); tulis(x, 'ulang...', w / 2, 885, 70, '#ffffff'); } else if (s.jenis === 'reset') {
    dasar('#eef3fb'); tulis(x, 'Urutannya', w / 2, 180, 80, TINTA);
    [['1. Cadangkan', 'semua data'], ['2. Reset', 'pengaturan pabrik']].forEach(([a, b], i) => { const j = s.n > i, y = 310 + i * 340; kotakBulat(x, 36, y, w - 72, 290, 40, j ? (i ? '#ffe3b0' : '#d5f3e2') : '#ffffff'); tulis(x, a, 76, y + 105, 68, TINTA, 'left'); tulis(x, b, 76, y + 195, 52, '#4c587a', 'left', 800, w - 150); });
  }
}

// ---------- tokoh benda ----------
function muka(jarak, r, y, z, warna = '#20222b') {
  const w = grup(); w.position.set(0, y, z);
  const m = [-1, 1].map((s) => { const e = grup(bola(r, warna, [0, 0, 0], 16), bola(r * 0.34, '#ffffff', [-r * 0.28, r * 0.35, r * 0.8], 10)); e.scale.z = 0.35; e.position.x = s * jarak; w.add(e); return e; });
  const b = cincin(r * 0.85, r * 0.22, warna, [0, -r * 0.8, 0], Math.PI); b.castShadow = false; w.add(b);
  w.userData.atur = (t, lihat = [0, 0], cemas = 0) => {
    const kedip = (t + 1.3) % 3.1 < 0.12 ? 0.1 : 1;
    m.forEach((e, i) => { e.scale.y = kedip * (cemas ? 1.12 : 1); e.position.set((i ? 1 : -1) * jarak + lihat[0] * r * 0.7, lihat[1] * r * 0.7, 0); });
    b.rotation.z = cemas ? 0 : Math.PI; b.position.set(lihat[0] * r * 0.7, cemas ? -r * 2.0 : -r * 0.8, 0);
  };
  return w;
}
function kakiTangan(g, badan, { x, y, warna, lx, ly }) {
  const kaki = [-x, x].map((a) => { const k = grup(kotak(0.24, 0.42, 0.26, warna, [0, -0.17, 0], 0.08), kotak(0.3, 0.16, 0.42, '#ffffff', [0, -0.36, 0.06], 0.07)); k.position.set(a, y, 0); g.add(k); return k; });
  const lengan = [-1, 1].map((s) => { const l = grup(kotak(0.22, 0.75, 0.24, warna, [0, -0.32, 0], 0.09), bola(0.17, '#ffffff', [0, -0.74, 0], 14)); l.position.set(s * lx, ly, 0.05); badan.add(l); return l; });
  return { kaki, lengan };
}
/** Si prosesor: keping bermuka yang jadi pekerja di dalam HP. */
function prosesor() {
  const g = grup(), badan = grup(), cat = [bahan('#33498f'), bahan('#c9483d')];
  const inti = kotak(1.7, 1.7, 0.5, cat[0], [0, 0, 0], 0.16);
  badan.add(inti, kotak(1.3, 1.3, 0.1, '#dbe6ff', [0, 0, 0.24], 0.1));
  for (let i = 0; i < 5; i++) badan.add(kotak(0.12, 0.2, 0.14, KUNING, [-0.6 + i * 0.3, 0.92, 0], 0.03));
  const m = muka(0.3, 0.13, 0.12, 0.31); badan.add(m);
  const helm = grup(kotak(1.2, 0.36, 0.72, KUNING, [0, 0.18, 0], 0.16), kotak(1.5, 0.1, 0.95, KUNING, [0, 0, 0.08], 0.05)); helm.position.set(0, 1.04, 0); badan.add(helm);
  const { kaki, lengan } = kakiTangan(g, badan, { x: 0.42, y: 0.46, warna: '#22336b', lx: 0.98, ly: 0.2 });
  const kr = [0, 1, 2].map(() => { const q = bola(0.09, '#66c4f5', [0, 0, 0], 12); q.scale.y = 1.4; badan.add(q); return q; });
  g.add(badan);
  g.userData.atur = (t, { kerja = 0, laju = 9, jalan = 0, lelah = 0, panas = 0, lihat = [0, 0], tangan = null } = {}) => {
    const f = jalan ? 10 : laju;
    badan.position.y = 1.42 + jalan * Math.abs(Math.sin(t * 10)) * 0.1 + Math.sin(t * 2.4) * 0.02 - lelah * 0.06;
    badan.rotation.set(lelah * 0.08, 0, jalan * Math.sin(t * 10) * 0.05);
    inti.material = cat[panas > 0.5 ? 1 : 0];
    kaki.forEach((k, i) => { k.rotation.x = jalan * Math.sin(t * 10 + i * Math.PI) * 0.7; });
    lengan.forEach((l, i) => { const s = i ? 1 : -1, a = tangan?.[i]; l.rotation.set(a !== undefined ? a[0] : kerja * (-1.25 + Math.sin(t * f + i * Math.PI) * 0.5) + jalan * Math.sin(t * 10 + i * 2) * 0.5, 0, s * (a !== undefined ? a[1] : 0.22)); });
    kr.forEach((q, i) => { const k = (t * 0.9 + i / 3) % 1; taruh(q, [(i % 2 ? 1 : -1) * (0.75 + k * 0.45), 1.05 + Math.sin(k * 3) * 0.35 - k * 0.5, 0.3], lelah > 0.4 ? Math.sin(k * Math.PI) : 0); q.scale.y *= 1.4; });
    m.userData.atur(t, lihat, lelah > 0.4 ? 1 : 0);
  };
  g.userData.atur(0);
  return g;
}
/** Si baterai: isi 0..1, tua = warna kusam dan muka lelah. */
function baterai() {
  const g = grup(), badan = grup(), W = [TERANG, '#f2a13a', '#e2574c'];
  const kulit = kotak(1.5, 2.1, 0.9, '#ffffff', [0, 0, 0], 0.22), isi = [0, 1, 2, 3].map((i) => kotak(1.22, 0.38, 0.08, TERANG, [0, -0.72 + i * 0.47, 0.44], 0.08));
  badan.add(kulit, kotak(0.62, 0.26, 0.5, '#2a3963', [0, 1.14, 0], 0.08), ...isi);
  const m = muka(0.3, 0.13, 0.12, 0.52); badan.add(m);
  const { kaki, lengan } = kakiTangan(g, badan, { x: 0.36, y: 0.46, warna: '#2a3963', lx: 0.86, ly: 0.15 });
  const plester = grup(kotak(0.62, 0.2, 0.04, '#e9b48c', [0, 0, 0], 0.05), kotak(0.2, 0.2, 0.05, '#f7d5b8', [0, 0, 0.005], 0.03)); plester.position.set(-0.4, 0.72, 0.5); plester.rotation.z = 0.5; badan.add(plester);
  g.add(badan);
  g.userData.atur = (t, { isi: n = 4, tua = 0, jalan = 0, lihat = [0, 0], angkat = 0, getar = 0 } = {}) => {
    badan.position.y = 1.62 + Math.sin(t * 2.2) * 0.02 - tua * 0.05; badan.rotation.set(tua * 0.1, 0, getar * Math.sin(t * 42) * 0.03);
    kulit.material = bahan(tua ? '#d9d3c4' : '#ffffff'); plester.visible = !!tua;
    isi.forEach((q, i) => { q.material = bahan(i < n ? W[n <= 1 ? 2 : n <= 2 ? 1 : 0] : '#c3cad9'); });
    kaki.forEach((k, i) => { k.rotation.x = jalan * Math.sin(t * 10 + i * Math.PI) * 0.7; });
    lengan.forEach((l, i) => { l.rotation.set(0, 0, (i ? 1 : -1) * (0.2 + angkat * 2.2 + goyang(t, i, 0.05))); });
    m.userData.atur(t, lihat, tua);
  };
  g.userData.atur(0);
  return g;
}
function meja(w = 3.4, nama = 'RAM') {
  const g = grup(kotak(w, 0.2, 1.5, '#e7b27c', [0, 1.25, 0], 0.08), ...[-1, 1].flatMap((s) => [0.5, -0.5].map((z) => kotak(0.18, 1.2, 0.18, '#b98050', [s * (w / 2 - 0.25), 0.6, z], 0.05))));
  if (nama) { const l = label(nama, 1.5, '#6b3fe0', 0.36); l.position.set(0, 0.86, 0.78); g.add(l); }
  return g;
}
const ATAS = 1.35; // tinggi permukaan meja
/** Lemari penyimpanan 4x4. isi(n): banyak slot terisi, boleh pecahan. */
function lemari() {
  const L = 3.2, T = 3.9, g = grup(kotak(L, T, 0.12, '#5b78b8', [0, T / 2, -0.5], 0.05), ...[-1, 1].map((s) => kotak(0.16, T, 1.15, '#7c97d3', [s * L / 2, T / 2, 0], 0.05)), ...[0, 1, 2, 3, 4].map((i) => kotak(L + 0.1, 0.13, 1.15, '#7c97d3', [0, 0.1 + i * 0.93, 0], 0.04)));
  const barang = Array.from({ length: 16 }, (_, i) => { const b = i % 3 === 1 ? foto() : i % 3 === 2 ? map(['#ffb648', '#59c98f', '#f59ab5'][i % 4 % 3]) : app(i); g.add(b); return b; });
  const l = label('PENYIMPANAN', 2.7, BIRU, 0.32); l.position.set(0, T + 0.28, 0.3); g.add(l);
  g.userData.isi = (n, goncang = 0, t = 0) => barang.forEach((b, i) => { taruh(b, [-1.14 + (i % 4) * 0.76, 0.18 + Math.floor(i / 4) * 0.93, 0.12], 0.76 * jepit(n - i)); b.rotation.z = goncang * Math.sin(t * 9 + i * 2) * 0.1; });
  g.userData.isi(16);
  return g;
}
function map(w) { return grup(kotak(0.95, 0.72, 0.2, w, [0, 0.36, 0], 0.06), kotak(0.42, 0.18, 0.18, w, [-0.24, 0.74, 0], 0.05), kotak(0.5, 0.1, 0.03, '#ffffff', [0.12, 0.4, 0.11], 0.03)); }
function kucing() {
  const O = '#f3a95f', M = '#fff3e2', T = '#20222b';
  const kepala = grup(kotak(1.5, 1.2, 1.1, O, [0, 0, 0], 0.26), kotak(0.7, 0.42, 0.1, M, [0, -0.26, 0.54], 0.14), kotak(0.16, 0.1, 0.08, '#e8638c', [0, -0.12, 0.6], 0.03));
  for (const s of [-1, 1]) { const tl = tabung(0.01, 0.3, 0.5, O, [s * 0.48, 0.74, 0], 4); kepala.add(tl, bola(0.13, T, [s * 0.38, 0.1, 0.5], 16), bola(0.045, '#ffffff', [s * 0.38 - 0.04, 0.15, 0.62], 8)); for (const y of [-0.16, -0.32]) { const k = kotak(0.5, 0.025, 0.025, T, [s * 0.68, y, 0.55], 0.01); k.rotation.z = s * (y + 0.24) * 1.6; kepala.add(k); } }
  kepala.position.set(0, 1.75, 0.2);
  const ekor = grup(kotak(0.2, 1.1, 0.2, O, [0, 0.5, 0], 0.09)); ekor.position.set(0.6, 0.4, -0.3);
  const g = grup(kotak(1.15, 1.15, 0.95, O, [0, 0.65, 0], 0.28), kotak(0.62, 0.7, 0.1, M, [0, 0.62, 0.45], 0.16), kotak(0.34, 0.26, 0.45, M, [-0.3, 0.13, 0.42], 0.1), kotak(0.34, 0.26, 0.45, M, [0.3, 0.13, 0.42], 0.1), ekor, kepala);
  g.userData.atur = (t) => { ekor.rotation.z = -0.5 + Math.sin(t * 3) * 0.25; kepala.rotation.z = Math.sin(t * 1.7) * 0.08; };
  return g;
}
function petir(w = KUNING) { const a = kotak(0.26, 0.85, 0.2, w, [0.1, 0.32, 0], 0.03), b = kotak(0.26, 0.85, 0.2, w, [-0.1, -0.32, 0], 0.03), c = kotak(0.62, 0.2, 0.2, w, [0, 0, 0], 0.03); a.rotation.z = b.rotation.z = -0.42; return grup(a, b, c); }
function kipasAngin() { const b = grup(...[0, 1, 2, 3].map((i) => { const a = kotak(0.3, 0.72, 0.07, '#7cc6f5', [0, 0.44, 0], 0.1); a.rotation.y = 0.45; const q = grup(a); q.rotation.z = (i * Math.PI) / 2; return q; }), bola(0.17, '#2a3963', [0, 0, 0.04], 16)); b.position.set(0, 2.2, 0.2); const g = grup(cincin(0.95, 0.08, '#ffffff', [0, 2.2, 0.15]), kotak(0.18, 1.4, 0.18, '#ffffff', [0, 0.7, 0], 0.05), kotak(1.1, 0.16, 0.8, '#ffffff', [0, 0.08, 0], 0.07), b); g.userData.putar = (t) => { b.rotation.z = -t * 11; }; return g; }
function tempatSampah() { const g = grup(tabung(0.85, 0.65, 1.5, '#8a96b8', [0, 0.75, 0], 32), tabung(0.92, 0.92, 0.14, '#5b6785', [0, 1.5, 0], 32)); for (let i = -1; i < 2; i++) g.add(kotak(0.1, 0.95, 0.08, '#6b7690', [i * 0.38, 0.75, 0.76 - Math.abs(i) * 0.1], 0.03)); return g; }
/** Peti pijakan supaya muka prosesor terlihat di atas benda di meja. */
const peti = (h) => grup(kotak(1.9, h, 0.9, '#c99a6b', [0, h / 2, 0], 0.08));

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), h = hp(layarHp, { jenis: 'beranda', buka: 0, i: 0 }), kc = kucing(), jam = jamTangan(), tanya = [0, 1].map(() => papan(1.05, 1.05, [['?', 0.75, MERAH]], {})), pr = prosesor();
  const garis = Array.from({ length: 5 }, () => kotak(1.0, 0.09, 0.09, '#ffffff', [0, 0, 0], 0.04));
  scene.add(orang, h, kc, jam, pr, ...tanya, ...garis);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    const J = t > judul;
    taruh(orang, [campur(-3.3, -3.6, halus(maju(t, judul, 0.7))), 0, 0.3], 1);
    orang.userData.atur(t, { kanan: J ? 'tunjuk' : t < s2 ? 'jelas' : t < s3 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t < s1 || t > s3, kejut: t > s1 && t < s3 ? 0.6 : 0 });
    const masuk = halus(maju(t, s3 + 0.5, judul - s3 - 0.4));
    taruh(h, [0.6, 2.45 + goyang(t), 0], 1.05 * hadir(t, 0.1, judul + 0.3), 0.08);
    const q = (t - 0.5) / 0.75, n = Math.max(0, Math.floor(q)), f = jepit((q - n) * 2.6);
    h.userData.layar(t < s1 ? { jenis: 'beranda', i: [1, 2, 4, 3][n % 4], buka: q < 0 ? 0 : +halus(f).toFixed(2) } : t < s3 ? { jenis: 'kamera', p: +(t * 4).toFixed(2) } : { jenis: 'beranda', i: 0, buka: 0 });
    garis.forEach((g, i) => { const k = (t * 1.9 + i * 0.37) % 1; taruh(g, [campur(2.2, 5.2, k), 0.9 + i * 0.75, -0.3], t < s1 - 0.1 ? Math.sin(k * Math.PI) : 0); });
    // kucing yang mau difoto keburu pergi
    const pergi = halus(maju(t, K.W(1, 'menunggu') - 0.1, 1.6)); taruh(kc, [campur(3.6, 8.5, pergi), Math.abs(Math.sin(pergi * 14)) * 0.25, 0.6], 0.95 * hadir(t, s1 - 0.1), pergi > 0 && pergi < 1 ? 0.9 : -0.2); kc.userData.atur(t);
    taruh(jam, [3.6, 4.0, -0.3], 0.62 * hadir(t, s1 + 0.6, s2 + 0.1)); jam.userData.jarum.rotation.z = -t * 5;
    tanya.forEach((o, i) => { taruh(o, [2.9 + i * 1.4, 3.0 + i * 0.7 + goyang(t, i, 0.12), 0.2], hadir(t, K.W(2, 'Kok') - 0.3 + i * 0.2, s3)); o.rotation.z = (i ? -1 : 1) * 0.12; });
    taruh(pr, [2.3, 0, 1.4], 0.6 * hadir(t, judul + 0.8), -0.15); pr.userData.atur(t, { tangan: [undefined, [0, 2.5 + Math.sin(t * 8) * 0.25]].map((a) => a ?? [0, 0.25]), lihat: [-0.3, 0] });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s2, [0.1, 3, 11.9]], [s3 + 0.4, [0.1, 3, 11.8]]]).map((v, i) => (J ? [0, 3.1, 11.8][i] : campur(v, [0.6, 2.6, 5.4][i], masuk))), J ? [0, 2.45, 0] : campur([0, 2.45, 0], [0.6, 2.45, 0], masuk));
    if (J) O.judulBesar(['Kenapa HP', 'makin lama', 'makin lemot?'], 'TIGA PENYEBAB DAN CARA MENGATASINYA', 1210, 330, maju(t, judul + 0.05, 0.9), '#0f4f6e');
  } };
}

// ---------- 1. isi HP ----------
function isi(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), pr = prosesor(), mj = meja(), lm = lemari(), bt = baterai(), A = [0, 1, 3].map(app), ln = label('PROSESOR', 2.2, TINTA, 0.34), lb = label('BATERAI', 1.8, HIJAU, 0.32), pt = [0, 1, 2].map(() => petir()), pj = peti(0.6), x3 = [0, 1, 2, 3].map(() => papan(0.8, 0.8, [['!', 0.6, '#ffffff']], { warna: '#e2574c' }));
  scene.add(orang, pr, mj, pj, lm, bt, ...A, ln, lb, ...pt, ...x3);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5);
  return { scene, gambar(t, c, O) {
    const semua = halus(maju(t, s3 - 0.4, 0.7));
    taruh(orang, [campur(-3.9, -6.3, semua), 0, 0.6], campur(0.95, 0.5, semua) * (semua < 1 ? 1 : 0), 0.2); orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: true });
    // pekerja muncul besar, lalu pindah ke mejanya
    const geser = halus(maju(t, s2 - 0.2, 0.6)), px = campur(campur(1.2, 0.0, geser), -2.6, semua);
    taruh(pj, [px, 0, -0.95], hadir(t, s2 - 0.2)); taruh(pr, [px, 0.6 * geser, campur(0.6, -0.95, geser)], campur(1.5, 1.25, geser) * hadir(t, K.W(0, 'pekerja') - 0.5)); pr.userData.atur(t, { kerja: t > s1 + 1.2 ? 1 : 0, laju: 11, tangan: t < s1 ? [[0, 0.3], [0, 2.4 + Math.sin(t * 9) * 0.25]] : null, lihat: [0, t > s2 ? -0.4 : 0] });
    taruh(ln, [1.2, 4.35, 0.4], hadir(t, K.W(1, 'prosesor') - 0.1, s2 - 0.2));
    taruh(mj, [px, 0, 0.6], 1.12 * hadir(t, K.W(2, 'meja') - 0.3)); A.forEach((a, i) => taruh(a, lompat([px + 3.2, 3.6, 0.8], [px - 1.15 + i * 1.15, ATAS * 1.12, 0.85], 0.6, halus(maju(t, K.W(2, 'Aplikasi') + i * 0.3, 0.6))), 0.85 * hadir(t, K.W(2, 'Aplikasi') + i * 0.3)));
    taruh(lm, [1.7, 0, -0.3], 0.95 * hadir(t, K.W(3, 'lemari') - 0.3)); lm.userData.isi(campur(0, 10, maju(t, K.W(3, 'Foto') - 0.2, 2.4)));
    taruh(bt, [4.75, 0, 0.5], 1.05 * hadir(t, s4 - 0.1)); bt.userData.atur(t, { angkat: 0.9 }); taruh(lb, [4.75, 3.45, 0.5], hadir(t, K.W(4, 'baterai')));
    pt.forEach((o, i) => { const k = (t * 0.8 + i / 3) % 1; taruh(o, lompat([4.3, 2.6, 1.0], [-1.6, 2.6, 0.9], 1.0, k), t > K.W(4, 'datang') - 0.2 && t < s5 ? 0.42 * Math.sin(k * Math.PI) : 0); });
    x3.forEach((o, i) => { const p = [[-4.15, 3.5, 0.3], [-1.0, 0.75, 1.5], [3.55, 4.6, 0.4], [4.75, 4.3, 0.5]][i]; taruh(o, [p[0], p[1] + goyang(t, i), p[2]], hadir(t, K.W(5, 'lemot') + i * 0.22)); });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s2, [0, 3, 11.8]], [s3 - 0.4, [0, 3, 11.8]], [s3 + 0.4, [0.3, 3.2, 13.2]], [K.selesai, [0.3, 3.1, 12.6]]]), kunci(t, [[s3 - 0.4, [0, 2.45, 0]], [s3 + 0.4, [0.3, 2.35, 0]]]));
    O.lencana('RAM = meja kerja', 1130, 190, hadir(t, K.W(2, 'RAM'), s3 - 0.4)); O.lencana('Penyimpanan = lemari', 640, 190, hadir(t, K.W(3, 'memori'), s4 - 0.1));
  } };
}

// ---------- 2. lemari penuh ----------
function lemariBab(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), pr = prosesor(), lm = lemari(), baru = foto(), tumpuk = [app(2), foto(), map('#ffb648'), app(4)], jam = jamTangan(), h = hp(layarHp, { jenis: 'simpan', n: 0.95 }), batang = grup(kotak(6.4, 1.0, 0.5, '#ffffff', [0, 0, 0], 0.2)), penuh = kotak(5.5, 0.76, 0.2, '#8a63e6', [-0.33, 0, 0.2], 0.12), kosong = kotak(0.6, 0.76, 0.2, '#e2574c', [2.76, 0, 0.2], 0.12), lk = label('Kosong: kurang dari 10%', 4.5, MERAH, 0.32), lt = label('Terpakai', 1.7, '#6b3fe0', 0.32);
  batang.add(penuh, kosong); scene.add(orang, pr, lm, baru, ...tumpuk, jam, h, batang, lk, lt);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), beres = K.W(2, 'beres-beres'), simpan = K.W(2, 'menyimpan');
  return { scene, gambar(t, c, O) {
    const akhir = t > s3 - 0.1;
    taruh(orang, [-4.2, 0, 0.6], 0.88, 0.2); orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0.1], kejut: t < s1 ? 0.5 : 0 });
    const a = hadir(t, K.mulai, s3 - 0.1); taruh(lm, [3.1, 0, -0.4], 1.02 * a, -0.12);
    const keluar = halus(maju(t, beres, 0.6)), balik = halus(maju(t, simpan + 0.7, 0.6)), n = 16 - 4 * (keluar - balik * 0.75);
    lm.userData.isi(t < s1 ? 11 + 5 * maju(t, K.mulai + 1.5, 1.4) : t < beres ? 16 : n, t > s1 && t < beres ? 0.4 : 0, t);
    tumpuk.forEach((o, i) => taruh(o, lompat([2.4 + i * 0.4, 3.0, 0.6], [-2.05 + (i % 2) * 0.85, Math.floor(i / 2) * 0.76, 1.1], 0.9, halus(maju(t, beres + i * 0.18, 0.6))), (akhir ? 0 : 0.85) * hadir(t, beres + i * 0.18, simpan + 1.3 + i * 0.08)));
    const gagal = t > s1 + 1.2 && t < beres; taruh(pr, [0.1 + (gagal ? Math.max(0, Math.sin(t * 5)) * 0.35 : 0), 0, 0.5], 1.2 * a, 0.35); pr.userData.atur(t, { lelah: t > s2 - 0.3 ? 1 : 0, kerja: t > beres && t < simpan + 1.4 ? 1 : 0, laju: 14, tangan: t > s1 && t < beres ? [[-1.5, 0.05], [-1.5, 0.05]] : null, lihat: [0.6, 0.2] });
    const masuk = halus(maju(t, simpan + 0.9, 0.7)); taruh(baru, lompat([0.6 + (gagal ? Math.max(0, Math.sin(t * 5)) * 0.35 : 0), 1.35, 1.7], [3.9, 3.0, 0.3], 0.5, masuk), (akhir ? 0 : 0.95) * hadir(t, K.W(1, 'data') - 0.6, simpan + 1.7));
    taruh(jam, [0.0, 4.15, 0], 0.62 * hadir(t, K.W(2, 'Itu') - 0.4, s3 - 0.1)); jam.userData.jarum.rotation.z = -t * 6;
    const b = hadir(t, s3); taruh(h, [-1.05, 2.3 + goyang(t), 0], 0.9 * b, 0.1); h.userData.layar({ jenis: 'simpan', n: +campur(0.7, 0.95, halus(maju(t, s3 + 0.4, 2))).toFixed(2) });
    taruh(batang, [2.85, 2.55, 0], 0.76 * hadir(t, s3 + 0.5)); taruh(lt, [2.4, 1.75, 0.2], hadir(t, s3 + 0.9)); const kl = hadir(t, K.W(3, 'kurang') - 0.1); taruh(lk, [2.95, 3.4, 0.2], kl); kosong.scale.y = 1 + (kl > 0.5 ? Math.sin(t * 7) * 0.08 : 0);
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12]], [s2, [0, 3, 11.7]], [s3, [0, 3, 12]], [K.selesai, [0, 3, 11.7]]]), [0, 2.45, 0]);
    O.lencana('Penyebab 1: lemari penuh', 850, 190, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Tidak ada tempat kosong', 850, 190, hadir(t, s1 + 1.4, s2 - 0.1)); O.lencana('Beres-beres dulu', 720, 190, hadir(t, beres, K.W(2, 'Itu') - 0.5));
    O.lencana('Mulai bermasalah', 1370, 200, hadir(t, K.W(3, 'bermasalah')), 'Sumber: Bantuan Android, Google');
  } };
}

// ---------- 3. aplikasi makin berat ----------
function berat(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), pr = prosesor(), mj = meja(3.4), A = [1, 2, 4].map(app), F = ['+ video', '+ stiker', '+ belanja', '+ efek'].map((q, i) => label(q, 1.75, ['#e2574c', '#2f8f63', '#c43d80', '#6b3fe0'][i], 0.32)), lama = [label('Prosesor: tetap', 2.7, TINTA, 0.3), label('RAM: tetap', 2.1, '#6b3fe0', 0.3)], tugas = Array.from({ length: 9 }, (_, i) => kotak(1.5, 0.24, 1.0, ['#ffffff', '#dff1ff', '#ffe3ec'][i % 3], [0, 0, 0], 0.04)), pj = peti(1.0), panah = grup(kotak(0.3, 0.9, 0.24, '#e2574c', [0, 0, 0], 0.05), (() => { const q = tabung(0.01, 0.5, 0.55, '#e2574c', [0, 0.65, 0], 4); return q; })());
  scene.add(orang, pr, mj, pj, ...A, ...F, ...lama, ...tugas, panah);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3);
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.1, 0, 0.6], 0.9, 0.2); orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t > s3 });
    const X = 1.8; taruh(mj, [X, 0, 0.6], 1.12); const gede = halus(maju(t, s0 + 0.6, 1.0)) * 0.35 + halus(maju(t, K.W(1, 'fitur baru'), 1.6)) * 0.45, ke = halus(maju(t, s3 - 0.1, 0.4));
    taruh(pj, [X, 0, -1.2], 1); taruh(pr, [X, 1.0, -1.2], 1.25); pr.userData.atur(t, { kerja: 1, laju: t < s1 ? 8 : 15, lelah: t > s1 + 1.5 ? 1 : 0, lihat: [0, -0.3] });
    A.forEach((a, i) => { const z = campur(0.8, 1.0, gede) + (i === 1 ? gede * 0.08 : 0); taruh(a, [X + (i - 1) * campur(1.1, 1.6, gede), ATAS * 1.12, 0.9 + (i === 1 ? 0.12 : 0)], z * campur(1, 1.18, gede) * (1 - ke)); a.rotation.z = gede > 0.6 ? Math.sin(t * 5 + i) * 0.03 : 0; });
    F.forEach((o, i) => { const w = K.W(1, 'fitur baru') - 0.1 + i * 0.4, p = [[-0.6, 3.7, 0.6], [4.15, 3.7, 0.6], [-0.75, 3.0, 0.8], [4.25, 3.0, 0.8]][i]; taruh(o, [p[0], p[1] + goyang(t, i), p[2]], hadir(t, w, s2 - 0.1)); });
    taruh(lama[0], [-0.75, 3.5, 0.6], hadir(t, K.W(2, 'prosesor') - 0.1, s3 - 0.1)); taruh(lama[1], [4.2, 3.5, 0.6], hadir(t, K.W(2, 'RAM') - 0.1, s3 - 0.1));
    tugas.forEach((o, i) => { const w = s3 + 0.2 + i * 0.32, q = halus(maju(t, w, 0.35)); taruh(o, [X + (i % 2 ? 0.95 : -0.95) + goyang(i, i, 0.1), ATAS * 1.12 + 0.13 + Math.floor(i / 2) * 0.26 + (1 - q) * 2.5, 1.0], hadir(t, w)); o.rotation.y = goyang(i * 3, i, 0.3); });
    taruh(panah, [4.75, 2.6 + Math.sin(t * 5) * 0.12, 0.8], 1.15 * hadir(t, K.W(3, 'Pekerjaannya')));
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12]], [s2, [0, 3, 11.7]], [s3, [0, 3, 12]], [K.selesai, [0, 3, 11.6]]]), [0, 2.45, 0]);
    O.lencana('Penyebab 2: aplikasi makin berat', 1240, 170, hadir(t, s0 + 0.4, s1 - 0.1)); O.lencana('Pekerjaannya yang bertambah', 1240, 170, hadir(t, K.W(3, 'Pekerjaannya')));
  } };
}

// ---------- 4. baterai menua ----------
function bateraiBab(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), muda = baterai(), tua = baterai(), lm = label('Baru', 1.4, HIJAU, 0.32), lt = label('Tua', 1.2, MERAH, 0.32), h = hp(layarHp, { jenis: 'beranda', buka: 0, i: 0 }), pr = prosesor(), pt = [0, 1, 2, 3, 4].map(() => petir()), x3 = silang(), beban = grup(kotak(2.6, 0.7, 0.8, '#5b6785', [0, 0, 0], 0.14)), kp = kipasAngin(), api = [0, 1, 2].map(() => cincin(0.24, 0.06, '#ff6b57', [0, 0, 0], Math.PI)), angin = Array.from({ length: 5 }, () => kotak(0.6, 0.07, 0.07, '#ffffff', [0, 0, 0], 0.03));
  const lb = label('TENAGA BESAR', 2.4, '#5b6785', 0.27); lb.position.set(0, 0, 0.42); beban.add(lb);
  // pengukur laju
  const jarum = grup(kotak(0.1, 1.05, 0.08, '#e2574c', [0, 0.45, 0], 0.03)); jarum.position.z = 0.24;
  const ukur = grup((() => { const d = tabung(1.5, 1.5, 0.24, '#ffffff', [0, 0, 0], 48); d.rotation.x = Math.PI / 2; return d; })(), cincin(1.5, 0.13, '#2a3963', [0, 0, 0.05]), ...[TERANG, '#f2c23a', '#e2574c'].map((w, i) => { const q = cincin(1.15, 0.12, w, [0, 0, 0.13], Math.PI / 3 - 0.06); q.rotation.z = (i * Math.PI) / 3; return q; }), jarum, bola(0.14, '#2a3963', [0, 0, 0.26], 14)), lu = papan(1.5, 0.5, [['LAJU', 0.32, TINTA]], { tebal: 0.06, r: 0.1 }); lu.position.set(0, -0.72, 0.2); ukur.add(lu);
  scene.add(orang, muda, tua, lm, lt, h, pr, ...pt, x3, beban, kp, ...api, ...angin, ukur);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), mati = K.W(2, 'mati'), lambat = K.W(3, 'memperlambat');
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.2, 0, 0.6], 0.88, 0.2); orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t > mati && t < s3 ? 1 : 0 });
    const a = hadir(t, K.mulai, s2 - 0.05); taruh(muda, [-0.7, 0, 0.2], 1.3 * a); muda.userData.atur(t, { angkat: 1 });
    taruh(lm, [-0.7, 4.12, 0.2], hadir(t, K.mulai, K.W(1, 'susah'))); taruh(lt, [3.2, 4.12, 0.2], hadir(t, K.W(0, 'menua') - 0.3, K.W(1, 'susah')));
    const tk = t > s2 - 0.05, bs = K.W(1, 'susah'); taruh(tua, [tk ? 3.7 : 3.2, 0, 0.2], tk ? 1.15 * hadir(t, s2 - 0.05, s3 - 0.05) : 1.3 * hadir(t, K.W(0, 'menua') - 0.4)); tua.userData.atur(t, { tua: 1, isi: t < s1 ? 2 : t < K.W(1, 'habis') ? 2 : 1, angkat: t > bs - 0.2 ? 1 : 0, getar: t > bs ? 1 : 0, lihat: [-0.4, 0] });
    // beban: baterai baru sanggup, baterai tua kewalahan
    const turun = halus(maju(t, bs, 0.6)); taruh(beban, [3.2, campur(5.9, 3.95, turun) + (t > bs + 0.5 ? Math.sin(t * 20) * 0.03 : 0), 0.3], hadir(t, bs - 0.1, s2 - 0.05)); beban.rotation.z = Math.sin(t * 6) * 0.05;
    pt.slice(0, 3).forEach((o, i) => { const k = (t * 1.0 + i / 3) % 1; taruh(o, [-1.5 + i * 0.8, 3.3 + k * 0.9, 0.4], t > K.W(1, 'memberi') - 0.4 && t < s2 ? 0.5 * Math.sin(k * Math.PI) : 0); });
    // HP dipaksa lalu mati, kemudian HP yang memperlambat diri
    taruh(h, [0.4, 2.2 + goyang(t), 0], 0.9 * hadir(t, s2, s4 - 0.05), 0.08);
    const q = ((t * 1.4) % 1); h.userData.layar(t < mati ? { jenis: 'beranda', i: 4, buka: +halus(q * 1.6).toFixed(2) } : t < s3 ? { jenis: 'mati' } : { jenis: 'beranda', i: 4, buka: +halus(((t - s3) * (t > lambat ? 0.28 : 0.9)) % 1).toFixed(2) });
    pt.slice(3).forEach((o, i) => { const k = (t * 1.5 + i / 2) % 1; taruh(o, lompat([3.2, 2.2, 1.2], [1.2, 2.4, 0.8], 0.5, k), t > s2 && t < mati ? 0.45 * Math.sin(k * Math.PI) : 0); });
    taruh(x3, [0.4, 2.2, 0.7], 1.1 * hadir(t, mati + 0.1, s3 - 0.05));
    taruh(ukur, [3.6, 2.6, 0], hadir(t, s3 + 0.1, s4 - 0.05)); jarum.rotation.z = campur(-1.15, 0.95, halus(maju(t, lambat - 0.1, 1.0))) + Math.sin(t * 9) * 0.03;
    // panas
    const p = hadir(t, s4), dingin = t > K.W(4, 'melambat'); taruh(pr, [0.7, 0, 0.4], 1.22 * p); pr.userData.atur(t, { panas: t < K.W(4, 'suhunya') ? 1 : 0, lelah: t < K.W(4, 'suhunya') ? 1 : 0, kerja: 1, laju: dingin ? 4 : 18, lihat: [0.2, 0] });
    api.forEach((o, i) => { const k = (t * 0.8 + i / 3) % 1; taruh(o, [0.0 + i * 0.7, 3.55 + k * 0.6, 0.4], t < K.W(4, 'suhunya') ? p * Math.sin(k * Math.PI) : 0); });
    taruh(kp, [4.2, 0, 0.3], 1.1 * hadir(t, K.W(4, 'melambat') - 0.2), -0.6); kp.userData.putar(t); angin.forEach((o, i) => { const k = (t * 1.1 + i / 5) % 1; taruh(o, [campur(3.3, 2.1, k), 1.3 + i * 0.5, 0.9], dingin ? Math.sin(k * Math.PI) : 0); });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.4]], [s2, [0, 3, 12.2]], [s3, [0, 3, 11.8]], [s4, [0, 3, 12]], [K.selesai, [0, 3, 11.7]]]), [0, 2.45, 0]);
    O.lencana('Penyebab 3: baterai menua', 1130, 170, hadir(t, s0 + 0.4, s1 - 0.1)); O.lencana('Mati tiba-tiba', 1100, 170, hadir(t, mati, s3 - 0.1)); O.lencana('Melambat supaya tidak mati', 1200, 170, hadir(t, lambat, s4 - 0.1)); O.lencana('Panas juga bikin lambat', 1130, 170, hadir(t, s4 + 0.3));
  } };
}

// ---------- 5. mitos ----------
function mitos(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), pr = prosesor(), mj = meja(3.4), lm = lemari(), A = [0, 1, 3].map(app), x3 = silang(), macet = app(4), ya = centang(), cap = papan(2.3, 0.8, [['MACET', 0.5, '#ffffff']], { warna: '#e2574c' }), jam = jamTangan(), pj = peti(0.6);
  scene.add(orang, pr, mj, pj, lm, ...A, x3, macet, ya, cap, jam);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tutup = K.W(2, 'tutup'), ambil = K.W(2, 'mengambilnya');
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.3, 0, 0.7], 0.84, 0.2); orang.userData.atur(t, { kanan: t < s1 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t > s1 });
    const X = -0.4, Y = ATAS * 1.05, balikK = jepit((t - ambil + 0.3) / (s3 - ambil)), jln = t > ambil - 0.3 && t < s3 - 0.1;
    taruh(mj, [X, 0, 0.8], 1.05); taruh(lm, [3.75, 0, -0.5], 0.93, -0.12); lm.userData.isi(12);
    const bolak = jln ? Math.sin(balikK * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5 : 0; taruh(pj, [X, 0, -0.9], 1); taruh(pr, [campur(X, 2.4, bolak), 0.6 * (1 - jepit(bolak * 5)), campur(-0.9, 1.4, jepit(bolak * 4))], 1.12); pr.userData.atur(t, { kerja: jln ? 0 : 1, laju: 9, jalan: jln ? 1 : 0, lelah: jln ? 1 : 0, lihat: [jln ? 0.5 : 0, -0.2], tangan: jln ? [[-1.4, 0.1], [-1.4, 0.1]] : null });
    A.forEach((a, i) => {
      const di = [X - 1.1 + i * 1.1, Y, 1.1], rak = [3.1 + i * 0.6, 1.9, 0.2], pergi = halus(maju(t, tutup + i * 0.15, 0.6)), datang = halus(maju(t, ambil + 0.7 + i * 0.75, 0.7));
      const rapi = t > s1 && t < s2 ? goyang(t * 2, i, 0.05) : 0; taruh(a, datang > 0 ? lompat(rak, di, 1.2, datang) : lompat([di[0], di[1] + rapi, di[2]], rak, 1.2, pergi), 0.85 * (i === 1 ? 1 - halus(maju(t, s3 - 0.2, 0.3)) : 1) * (datang > 0 || pergi < 1 ? 1 : 0.001));
    });
    taruh(x3, [X, 3.0, 1.4], 1.3 * hadir(t, K.W(0, 'menutup') - 0.1, s1)); taruh(ya, [X - 1.7, 3.5, 0.6], hadir(t, K.W(1, 'mengatur') - 0.1, s2 - 0.1));
    taruh(jam, [X - 1.0, 3.6, 0.3], 0.6 * hadir(t, K.W(2, 'Malah') - 0.2, s3 - 0.1)); jam.userData.jarum.rotation.z = -t * 6;
    const m = hadir(t, s3 - 0.1), buang = halus(maju(t, K.W(3, 'macet') + 0.75, 0.6)); taruh(macet, lompat([X, Y, 1.2], [X + 1.5, -1.5, 3], 1.6, buang), 1.0 * m * (1 - buang)); macet.rotation.z = Math.sin(t * 30) * 0.05 + buang * 3; taruh(cap, [X, 3.98, 0.6], 0.72 * hadir(t, K.W(3, 'macet') - 0.4, K.W(3, 'macet') + 0.8), 0); 
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.2]], [s2, [0, 3, 12.2]], [s3, [0, 3, 12]], [K.selesai, [0, 3, 11.6]]]), [0, 2.45, 0]);
    O.lencana('Tidak perlu', 860, 170, hadir(t, K.W(1, 'tidak'), K.W(1, 'HP') + 0.1)); O.lencana('Malah lebih lama', 860, 170, hadir(t, K.W(2, 'Malah') - 0.1, s3 - 0.1)); O.lencana('Tutup yang macet saja', 860, 170, hadir(t, s3 + 0.2));
  } };
}

// ---------- 6. cara mengatasi ----------
function solusi(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), h = hp(layarHp, { jenis: 'simpan', n: 0.95 }), no = ['#ffd05c', '#7cc6f5', '#f59ab5', '#8fe0b0'].map((w, i) => papan(1.35, 1.6, [[String(i + 1), 1.0]], { warna: w, tebal: 0.4 })), ts = tempatSampah(), F = Array.from({ length: 5 }, foto), G = [4, 5, 2, 3].map(app), lama = baterai(), baru = baterai(), ya = centang(), hd = grup(kotak(2.0, 2.5, 0.5, '#5b78b8', [0, 1.25, 0], 0.18), kotak(1.4, 0.12, 0.05, '#7fe0b4', [0, 0.4, 0.26], 0.03)), ld = label('Cadangan', 1.7, TINTA, 0.29), hf = [0, 1, 2].map(foto);
  scene.add(orang, h, ...no, ts, ...F, ...G, lama, baru, ya, hd, ld, ...hf);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), ganti = K.W(4, 'ganti'), reset = K.W(5, 'reset');
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.1, 0, 0.6], 0.9, 0.2); orang.userData.atur(t, { kanan: t < s1 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: true });
    no.forEach((o, i) => { taruh(o, [-1.1 + i * 1.75, 2.4 + Math.sin(t * 3 + i) * 0.1, 0], hadir(t, K.S(0) + 0.1 + i * 0.22, s1 - 0.1)); o.rotation.y = Math.sin(t * 1.6 + i) * 0.25; });
    const v = hadir(t, s1 - 0.05), kosong = K.W(1, 'kosongkan'), pasang = K.W(3, 'pasang'), ulang = K.W(3, 'nyalakan');
    taruh(h, [0.1, 2.2 + goyang(t), 0], 0.92 * v, 0.08);
    const n = t < s2 ? campur(0.95, 0.76, halus(maju(t, kosong + 0.3, 2.2))) : campur(0.76, 0.62, halus(maju(t, s2 + 0.5, 1.8)));
    h.userData.layar(t < s3 ? { jenis: 'simpan', n: +n.toFixed(2) } : t < ulang ? { jenis: 'pembaruan', p: +jepit((t - pasang) / (ulang - pasang - 0.4)).toFixed(2) } : t < s4 ? { jenis: 'ulang', p: +(t * 4).toFixed(2) } : t < s5 ? { jenis: 'baterai' } : { jenis: 'reset', n: t > reset ? 2 : t > s5 + 0.8 ? 1 : 0 });
    taruh(ts, [3.7, 0, 0.3], 1.15 * hadir(t, s1 + 0.1, s3 - 0.1));
    const lempar = (o, i, w) => { const k = halus(maju(t, w, 0.75)); taruh(o, lompat([1.0, 2.2 + (i % 2) * 0.7, 0.8], [3.7, 1.6, 0.3], 1.3, k), 0.8 * hadir(t, w - 0.1, w + 0.85)); o.rotation.z = -k * 2.5; };
    F.forEach((o, i) => lempar(o, i, kosong + 0.3 + i * 0.42)); G.forEach((o, i) => lempar(o, i, s2 + 0.35 + i * 0.42));
    taruh(ya, [3.4, 2.5, 0.2], 1.6 * hadir(t, ulang - 0.5, s4 - 0.1));
    const g = halus(maju(t, ganti, 0.7)); taruh(lama, [campur(3.5, 8.0, g), 0, 0.4], 1.25 * hadir(t, s4) * (g < 1 && t < s5 ? 1 : 0)); lama.userData.atur(t, { tua: 1, isi: 1, jalan: g > 0 ? 1 : 0, lihat: [-0.4, 0] }); taruh(baru, lompat([3.5, 6, 0.4], [3.5, 0, 0.4], 0, halus(maju(t, ganti + 0.45, 0.5))), 1.25 * hadir(t, ganti + 0.4, s5 - 0.1)); baru.userData.atur(t, { angkat: 1 });
    const d = hadir(t, s5 + 0.2); taruh(hd, [3.6, 0, 0], 1.1 * d); taruh(ld, [3.6, 3.15, 0.3], d); hf.forEach((o, i) => { const k = halus(maju(t, s5 + 0.9 + i * 0.45, 0.7)); taruh(o, lompat([1.0, 2.4, 0.8], [3.05 + i * 0.55, 1.05, 0.45], 1.0, k), 0.72 * hadir(t, s5 + 0.8 + i * 0.45)); });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.2]], [s3, [0, 3, 11.8]], [s5, [0, 3, 12]], [K.selesai, [0, 3, 11.6]]]), [0, 2.45, 0]);
    const L = (q, a, b) => O.lencana(q, 1240, 160, hadir(t, a, b)); L('1. Kosongkan penyimpanan', s1 + 0.1, s2 - 0.1); L('2. Hapus yang tidak dipakai', s2 + 0.1, s3 - 0.1); L(t < ulang ? '3. Pasang pembaruan sistem' : '3. Nyalakan ulang', s3 + 0.1, s4 - 0.1); L('4. Cek kesehatan baterai', s4 + 0.1, s5 - 0.1); L('Cadangkan dulu, baru reset', s5 + 0.2);
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), pr = prosesor(), bt = baterai(), lm = lemari(), h = hp(layarHp, { jenis: 'beranda', buka: 0, i: 0 }), kc = kucing(), tugas = Array.from({ length: 5 }, (_, i) => kotak(1.3, 0.24, 0.9, ['#ffffff', '#dff1ff', '#ffe08a'][i % 3], [0, 0, 0], 0.04)), daftar = papan(3.6, 3.1, [['Coba dulu', 0.44, '#8c1d45'], ['Kosongkan penyimpanan', 0.32], ['Hapus aplikasi', 0.32], ['Perbarui, nyalakan ulang', 0.32], ['Cek baterai', 0.32]], {});
  scene.add(orang, pr, bt, lm, h, kc, daftar, ...tugas);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const dadah = t > s3 - 0.1; taruh(orang, [campur(-4.0, -3.3, halus(maju(t, akhir, 0.7))), 0, 0.3], 0.95);
    orang.userData.atur(t, { kanan: dadah ? [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0] : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: dadah ? [0.1, 0] : [0.7, 0], senyum: true });
    taruh(h, [t < s1 ? 1.4 : 0.2, 2.35 + goyang(t), 0], 1.0 * (hadir(t, K.S(0) - 0.3, s1 - 0.05) + (t > s2 - 0.1 ? hadir(t, s2 - 0.05, s3 - 0.05) : 0)), 0.08); h.userData.layar(t < s1 ? { jenis: 'kamera', p: +(t * 4).toFixed(2) } : { jenis: 'beranda', i: [1, 2, 4, 3][Math.floor(t / 0.8) % 4], buka: +halus(((t / 0.8) % 1) * 2.4).toFixed(2) });
    taruh(lm, [-0.6, 0, -0.6], 0.8 * hadir(t, s1 - 0.05, s2 - 0.1)); lm.userData.isi(16);
    const kj = K.W(1, 'pekerjaannya'); const kecil = halus(maju(t, akhir - 0.2, 0.5));
    taruh(pr, dadah ? [campur(0.5, 0.7, kecil), Math.abs(Math.sin(t * 4)) * 0.2 * (1 - kecil * 0.4), 0.9] : [2.1, 0, 0.1], dadah ? campur(1.15, 0.7, kecil) * hadir(t, s3 - 0.05) : 1.05 * hadir(t, kj - 0.2, s2 - 0.1)); pr.userData.atur(t, { lelah: dadah ? 0 : 1, tangan: dadah ? [[0, 0.3], [0, 2.4 + Math.sin(t * 9) * 0.25]] : [[0, 2.6], [0, 2.6]] });
    tugas.forEach((o, i) => { taruh(o, [2.1 + goyang(i, i, 0.1), 3.0 + i * 0.25, 0.1], 1.05 * hadir(t, kj + i * 0.16, s2 - 0.1)); });
    taruh(bt, dadah ? [campur(2.65, 2.4, kecil), Math.abs(Math.sin(t * 4 + 1)) * 0.2 * (1 - kecil * 0.4), 0.9] : [4.4, 0, 0.2], dadah ? campur(1.1, 0.68, kecil) * hadir(t, s3 + 0.1) : 1.0 * hadir(t, K.W(1, 'baterainya') - 0.2, s2 - 0.1)); bt.userData.atur(t, dadah ? { angkat: 0.9 } : { tua: 1, isi: 1 });
    taruh(kc, [campur(4.45, 4.0, kecil), 0, 0.9], campur(0.78, 0.62, kecil) * hadir(t, s3 + 0.25), -0.2); kc.userData.atur(t);
    taruh(daftar, [3.35, 2.45 + goyang(t, 2), 0], hadir(t, s2 + 0.1, s3 - 0.05), -0.06);
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.4]], [s2, [0, 3, 12]], [s3, [0, 3, 11.8]], [K.selesai, [0, 3, 11]]]), [0, 2.4, 0]);
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 330, maju(t, akhir, 0.8), '#8c1d45');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#ffcf6b', bawah: '#fff0c2', tirai: '#f7b43c', lantai: '#f9dc97' });
  const orang = tokoh(), h = hp(layarHp, { jenis: 'kamera', p: 4.2 }), pr = prosesor();
  taruh(orang, [-3.7, -0.6, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'atas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(h, [3.6, 1.05, -0.2], 0.92, -0.2); h.rotation.z = -0.12;
  taruh(pr, [0.9, -0.35, 1.0], 1.05, 0.15); pr.userData.atur(0.55, { lelah: 1, tangan: [[0, 2.3], [0, 2.3]], lihat: [0.3, 0] });
  scene.add(orang, h, pr);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['HP MAKIN', 'LEMOT?'], 'INI TIGA PENYEBABNYA'); } };
}

export const BAB = { pembuka, isi, lemari: lemariBab, berat, baterai: bateraiBab, mitos, solusi, penutup };
export const WARNA_BAB = { pembuka: ['#a9e0f5', '#0f4f6e'], isi: ['#a4ecbf', '#14603a'], lemari: ['#cdbcf8', '#43259b'], berat: ['#ffe08a', '#7a4a00'], baterai: ['#ffb9a3', '#8c2a12'], mitos: ['#a9e0f5', '#0f4f6e'], solusi: ['#a4ecbf', '#14603a'], penutup: ['#ffc3d6', '#8c1d45'] };
