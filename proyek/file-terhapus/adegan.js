// Delapan bab "Kenapa file yang sudah dihapus masih bisa kembali?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  TINTA, acak, bahan, bola, buatGembok, campur, centang, cincin, grup, hadir, halus, hp, jamTangan, kanvas, kotak, kotakBulat, kunci,
  layar, lompat, maju, panggung, papan, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', TERANG = '#2fbf7f';
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.06) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.2, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };

// ---------- tokoh dan benda ----------
function pantai(x, a, b, w, h) {
  x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
  x.fillStyle = '#8fd8f5'; x.fillRect(a, b, w, h);
  x.fillStyle = '#ffd45e'; x.beginPath(); x.arc(a + w * 0.75, b + h * 0.27, w * 0.12, 0, 7); x.fill();
  x.fillStyle = '#3aa7d8'; x.fillRect(a, b + h * 0.55, w, h * 0.25);
  x.fillStyle = '#f7dfa0'; x.beginPath(); x.ellipse(a + w * 0.45, b + h * 1.02, w * 0.8, h * 0.3, 0, 0, 7); x.fill();
  x.fillStyle = '#8a5a2b'; x.fillRect(a + w * 0.24, b + h * 0.35, w * 0.05, h * 0.42);
  x.fillStyle = '#59c98f'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(a + w * (0.265 + s * 0.1), b + h * 0.33, w * 0.13, h * 0.07, s * 0.4, 0, 7); x.fill(); }
  x.restore();
}
/** Si file foto "liburan.jpg". atur(t, { jalan, cemas, rusak, lihat, kaki }): rusak 0..1 = bagian bawah gambar yang tertimpa. */
function berkas() {
  const k = kanvas(330, 250, (x, w, h, s) => {
    pantai(x, 0, 0, w, h);
    const r = s?.r ?? 0;
    if (r) for (let i = 0; i < 9; i++) for (let j = 0; j < 12; j++) if (i >= 9 * (1 - r)) { x.fillStyle = ['#6b7690', '#ff4fa3', '#2fd6c3', '#20222b', '#cfd6e4'][Math.floor(acak(i * 13 + j) * 5)]; x.fillRect((j * w) / 12, (i * h) / 9, w / 12 + 1, h / 9 + 1); }
  });
  const b = grup(kotak(1.4, 1.8, 0.26, '#ffffff', [0, 0, 0], 0.12), layar(1.18, 0.86, k.tex, [0, 0.32, 0.137]));
  const nama = papan(1.3, 0.3, [['liburan.jpg', 0.2, '#ffffff']], { warna: BIRU, tebal: 0.08, r: 0.04 }); nama.position.set(0, -0.72, 0.13);
  const m = wajah(0.24, 0.095, 0.15, -0.28); b.add(nama, m);
  const kaki = [-0.3, 0.3].map((x) => { const q = grup(kotak(0.18, 0.34, 0.2, '#2f5296', [0, -0.14, 0], 0.06)); q.position.set(x, 0.3, 0); return q; }), g = grup(b, ...kaki);
  g.userData.atur = (t, { jalan = 0, cemas = 0, rusak = 0, lihat = [0, 0], kaki: kk = 1 } = {}) => {
    b.position.y = 1.18 + jalan * Math.abs(Math.sin(t * 11)) * 0.1 + Math.sin(t * 2.6) * 0.015; b.rotation.z = jalan * Math.sin(t * 11) * 0.06;
    kaki.forEach((q, i) => { q.visible = kk > 0.5; q.rotation.x = jalan * Math.sin(t * 11 + i * Math.PI) * 0.8; });
    m.userData.atur(t, lihat, cemas); k.ulang({ r: +rusak.toFixed(1) });
  };
  g.userData.atur(0);
  return g;
}
/** Tempat sampah bermata dengan tutup yang bisa dibuka. */
function tong() {
  const g = grup(tabung(1.0, 0.78, 1.9, '#5fa8d8', [0, 1.0, 0], 32), tabung(1.05, 1.05, 0.14, '#4588b8', [0, 1.95, 0], 32), tabung(0.92, 0.92, 0.02, '#24506e', [0, 2.03, 0], 32));
  const tutup = grup(tabung(1.08, 1.12, 0.16, '#7cc0ea', [-1.05, 0.08, 0], 32), kotak(0.5, 0.14, 0.18, '#4588b8', [-1.05, 0.23, 0], 0.05)); tutup.position.set(1.05, 2.04, 0); g.add(tutup);
  const m = wajah(0.34, 0.13, 0.96, 1.25); g.add(m);
  g.userData.atur = (t, { buka = 0, cemas = 0, lihat = [0, 0] } = {}) => { tutup.rotation.z = -buka * 1.75; m.userData.atur(t, lihat, cemas); };
  g.userData.atur(0);
  return g;
}
const NAMA = ['lagu', 'tugas', 'video', 'resep', 'surat', 'liburan', 'gim', 'cv', 'musik', 'nilai', 'foto', 'peta'], RUMAH = 5;
const CAT = ['#ffd9a8', '#bfe3ff', '#ffc9d6', '#ffe58f', '#c9f0c4', '#dccfff'];
const slot = (i) => [(i % 4 - 1.5) * 1.12, 3.28 - Math.floor(i / 4) * 1.3, 0.12];
/** Rak perpustakaan 4 x 3. Tempat ke-6 kosong untuk si file; slot(i) = letaknya. */
function rakBuku() {
  const g = grup(kotak(4.9, 4.25, 0.16, '#a9744b', [0, 2.15, -0.42], 0.06));
  for (let i = 0; i < 4; i++) g.add(kotak(4.9, 0.14, 1.05, '#c99a6b', [0, 0.1 + i * 1.3 + (i === 3 ? 0.12 : 0), 0], 0.04));
  for (let i = 0; i < 5; i++) g.add(kotak(0.1, 4.1, 1.0, '#c99a6b', [(i - 2) * 1.12 * (i % 4 ? 1 : 1.07), 2.1, 0], 0.03));
  NAMA.forEach((q, i) => {
    const [x, y] = slot(i), p = papan(0.42, 0.24, [[String(i + 1), 0.18, '#7a4a00']], { warna: '#fff3cf', tebal: 0.05, r: 0.03 }); p.position.set(x, y - 0.57, 0.53); g.add(p);
    if (i !== RUMAH) { const b = papan(0.88, 0.86, [[q, 0.24]], { warna: CAT[i % 6], tebal: 0.5, r: 0.07 }); b.position.set(x, y + 0.02, 0.1); g.add(b); }
  });
  return g;
}
/** Taruh si file di raknya. r = [x, y, z, skala] milik rak. */
const diRak = (r, z = 0) => { const [x, y] = slot(RUMAH); return [r[0] + x * r[3], r[1] + (y - 0.56) * r[3], r[2] + (0.22 + z) * r[3]]; };
const SKF = 0.5; // skala si file di dalam rak
/** Kartu katalog: daftar nama file dan nomor rak. */
function katalog() {
  const k = kanvas(660, 760, (x, w, h, s) => {
    kotakBulat(x, 0, 0, w, h, 40, '#fffaf0'); kotakBulat(x, 0, 0, w, 130, 40, UNGU); x.fillRect(0, 70, w, 60); tulis(x, 'Katalog', w / 2, 70, 76, '#ffffff');
    tulis(x, 'Nama file', 44, 185, 44, ABU, 'left', 800); tulis(x, 'Rak', w - 44, 185, 44, ABU, 'right', 800);
    [['tugas.docx', 2], ['resep.pdf', 4], ['liburan.jpg', 6], ['gim.zip', 7]].forEach(([a, n], i) => {
      const y = 280 + i * 125, u = i === 2; kotakBulat(x, 24, y - 54, w - 48, 108, 22, u ? (s?.c >= 1 ? '#ffe0db' : '#dfeaff') : '#f3ecdc');
      const pudar = u && s?.c >= 1; tulis(x, a, 50, y + 4, 60, pudar ? '#b58a86' : TINTA, 'left'); tulis(x, String(n), w - 60, y + 4, 60, pudar ? '#b58a86' : TINTA, 'right');
      if (u && s?.c > 0) { x.strokeStyle = MERAH; x.lineWidth = 13; x.lineCap = 'round'; x.beginPath(); x.moveTo(40, y + 6); x.lineTo(40 + (w - 80) * s.c, y - 2); x.stroke(); }
    });
  });
  const g = grup(kotak(3.1, 3.55, 0.16, '#43259b', [0, 0, 0], 0.14), layar(2.95, 3.4, k.tex, [0, 0, 0.087]));
  g.userData.coret = (c) => k.ulang({ c: +c.toFixed(2) });
  return g;
}
function detektif() {
  const o = tokoh({ jaket: '#c49a5e', rambut: '#33251d', rambut2: '#463328', kacamata: false, kumis: true, celana: '#5a4630' }), T = '#8a6238';
  o.userData.kepala.add(kotak(2.75, 0.14, 2.3, T, [0, 1.62, 0.08], 0.06), kotak(2.06, 0.95, 1.72, T, [0, 2.12, 0], 0.24), kotak(2.1, 0.2, 1.76, '#3b2a1a', [0, 1.79, 0], 0.05));
  return o;
}
function kaca() {
  const l = tabung(0.62, 0.62, 0.05, bahan('#cfefff', { transparent: true, opacity: 0.32 }), [0, 0, 0], 40); l.rotation.x = Math.PI / 2; l.castShadow = false;
  const p = kotak(0.2, 1.0, 0.2, '#5a4630', [0.75, -0.95, 0], 0.08); p.rotation.z = 0.67;
  return grup(l, cincin(0.65, 0.1, KUNING, [0, 0, 0]), p);
}
function disk(nama) {
  const p = tabung(0.72, 0.72, 0.08, '#dfe8f7', [0, 0.18, 0.2], 40); p.rotation.x = Math.PI / 2;
  const titik = grup(bola(0.06, '#8a96b8', [0.52, 0, 0], 10), bola(0.06, '#8a96b8', [-0.52, 0, 0], 10)), lengan = grup(kotak(0.1, 0.72, 0.06, '#2a3963', [0, 0.3, 0], 0.03)); titik.position.set(0, 0.18, 0.25); lengan.position.set(0.52, -0.62, 0.3);
  const badan = kotak(1.8, 2.3, 0.36, '#5b78b8', [0, 0, 0], 0.14), g = grup(badan, p, titik, bola(0.13, '#2a3963', [0, 0.18, 0.26], 14), lengan);
  if (nama) { const q = label(nama, 1.9, TINTA, 0.3); q.position.set(0, -1.5, 0.1); g.add(q); }
  g.userData.atur = (t, w = '#5b78b8') => { titik.rotation.z = t * 8; lengan.rotation.z = 0.5 + Math.sin(t * 5) * 0.12; badan.material = bahan(w); };
  g.userData.atur(0);
  return g;
}
/** SSD: petugas kebersihan yang membawa sapu. */
function ssd() {
  const b = grup(kotak(1.7, 2.1, 0.5, '#2fa58c', [0, 0, 0], 0.16), kotak(1.44, 0.95, 0.08, '#d6fff3', [0, 0.42, 0.24], 0.12)), m = wajah(0.32, 0.125, 0.29, 0.47), n = label('SSD', 1.1, '#14604f', 0.36); n.position.set(0, -0.55, 0.28);
  const topi = grup(kotak(1.5, 0.34, 0.6, KUNING, [0, 1.16, 0], 0.12), kotak(1.2, 0.08, 0.35, '#e0ac1f', [0, 1.03, 0.42], 0.03)); b.add(m, n, topi);
  const sapu = grup(tabung(0.06, 0.06, 2.3, '#8a5a2b', [0, 0.1, 0], 10), kotak(0.75, 0.2, 0.3, '#e2574c', [0, -1.05, 0], 0.05), kotak(0.7, 0.42, 0.26, '#f3cf72', [0, -1.32, 0], 0.04)); sapu.position.set(-1.2, 0.1, 0.45); b.add(sapu);
  const g = grup(b, ...[-0.4, 0.4].map((x) => kotak(0.34, 0.34, 0.5, '#14604f', [x, 0.17, 0], 0.1)));
  g.userData.atur = (t, { sapu: s = 0, lihat = [0, 0] } = {}) => { b.position.y = 1.4 + Math.sin(t * 2.7) * 0.02 + s * Math.abs(Math.sin(t * 7)) * 0.06; sapu.rotation.z = s * Math.sin(t * 7) * 0.4; m.userData.atur(t, lihat); };
  g.userData.atur(0);
  return g;
}
/** Laptop dengan layar kanvas 900 x 560. */
function laptop(gambar, awal = {}) {
  const k = kanvas(900, 560, (x, w, h, s) => { x.save(); x.beginPath(); x.roundRect(0, 0, w, h, 24); x.clip(); gambar(x, w, h, s ?? awal); x.restore(); });
  const g = grup(kotak(4.3, 2.8, 0.16, '#2a3963', [0, 1.62, 0], 0.12), layar(4.05, 2.52, k.tex, [0, 1.62, 0.087]), kotak(4.5, 0.16, 1.7, '#dfe5f2', [0, 0.1, 0.8], 0.07), kotak(3.7, 0.03, 0.85, '#aab4cb', [0, 0.19, 0.65], 0.01));
  g.userData.layar = (s) => k.ulang(s);
  return g;
}
const dasar = (x, w, h, judul, warna = BIRU) => { x.fillStyle = '#eef3fb'; x.fillRect(0, 0, w, h); x.fillStyle = warna; x.fillRect(0, 0, w, 100); tulis(x, judul, w / 2, 54, 54, '#ffffff'); };
function layarFolder(x, w, h, s) {
  dasar(x, w, h, 'Foto saya');
  for (let i = 0; i < 3; i++) { const a = 60 + i * 270; if (i === 1 && !s.ada) { x.setLineDash([16, 12]); x.lineWidth = 6; x.strokeStyle = '#a9b4cc'; x.strokeRect(a, 160, 240, 190); x.setLineDash([]); } else { kotakBulat(x, a - 10, 150, 260, 270, 20, '#ffffff'); pantai(x, a, 160, 240, 190); tulis(x, ['pagi', 'liburan', 'sore'][i], a + 120, 387, 40, TINTA); } }
}
function layarSampahHp(x, w, h) {
  x.fillStyle = '#eef3fb'; x.fillRect(0, 0, w, h); tulis(x, 'Baru dihapus', w / 2, 160, 74, TINTA);
  for (let i = 0; i < 6; i++) { const a = 40 + (i % 2) * 270, b = 250 + Math.floor(i / 2) * 270; pantai(x, a, b, 250, 240); kotakBulat(x, a + 12, b + 170, 170, 58, 20, 'rgba(16,26,51,.8)'); tulis(x, `${[30, 28, 21, 15, 9, 2][i]} hari`, a + 97, b + 201, 40, '#ffffff'); }
  kotakBulat(x, 60, 1080, w - 120, 110, 55, HIJAU); tulis(x, 'Pulihkan', w / 2, 1138, 60, '#ffffff');
}
const daftarCek = (judul, isi, warna) => (x, w, h, s) => {
  x.fillStyle = '#eef3fb'; x.fillRect(0, 0, w, h); const tinggi = h > w, a = tinggi ? 200 : 110, u = tinggi ? 60 : 50; x.fillStyle = warna; x.fillRect(0, 0, w, a); tulis(x, judul, w / 2, tinggi ? 130 : 58, tinggi ? 68 : 58, '#ffffff');
  const H = (h - a) / isi.length; isi.forEach((q, i) => { const y = a + H * i, ya = s.n > i; kotakBulat(x, 28, y + 14, w - 56, H - 28, 26, ya ? '#d9f6e5' : '#ffffff'); const cx = 92, cy = y + H / 2; x.beginPath(); x.arc(cx, cy, 38, 0, 7); x.fillStyle = ya ? TERANG : '#cfd8ea'; x.fill(); if (ya) { x.strokeStyle = '#ffffff'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - 16, cy); x.lineTo(cx - 4, cy + 13); x.lineTo(cx + 18, cy - 13); x.stroke(); } else tulis(x, String(i + 1), cx, cy + 3, 44, ABU); tulis(x, q, 154, cy + 3, u, TINTA, 'left', 900, w - 200); });
};
function flashdisk() { const g = grup(kotak(1.5, 2.0, 0.6, UNGU, [0, 1.0, 0], 0.16), kotak(0.85, 0.7, 0.35, '#cfd6e4', [0, 2.25, 0], 0.05), ...[-0.2, 0.2].map((x) => kotak(0.15, 0.2, 0.05, '#5b6785', [x, 2.35, 0.17], 0.02))); const m = wajah(0.3, 0.12, 0.32, 1.1); g.add(m); g.userData.atur = (t, l = [0, 0]) => m.userData.atur(t, l); return g; }
function awan() { const w = bahan('#ffffff', { roughness: 0.9 }), g = grup(bola(0.95, w, [0, 0.25, 0]), bola(0.7, w, [-0.95, -0.05, 0]), bola(0.75, w, [0.95, 0, 0]), kotak(2.7, 0.7, 0.9, w, [0, -0.4, 0], 0.34)); const m = wajah(0.3, 0.12, 0.93, 0.2); g.add(m); return g; }
const dusPemulih = () => { const g = grup(kotak(1.7, 1.7, 0.9, '#ff9d6b', [0, 0, 0], 0.1)), p = papan(1.5, 0.95, [['software', 0.28, '#ffffff'], ['pemulih', 0.28, '#ffffff']], { warna: '#c2410c', tebal: 0.06 }); p.position.set(0, 0, 0.46); g.add(p); return g; };
const tanya = (w = MERAH) => papan(1.0, 1.0, [['?', 0.72, w]], {});
function rambu() { const o = tabung(1.15, 1.15, 0.2, '#ffffff', [0, 0, 0], 8), i = tabung(1.04, 1.04, 0.24, '#d8362b', [0, 0, 0], 8); for (const q of [o, i]) { q.rotation.x = Math.PI / 2; q.rotation.y = Math.PI / 8; } const k = kanvas(400, 200, (x, w, h) => tulis(x, 'STOP', w / 2, h / 2 + 6, 150, '#ffffff')); return grup(o, i, layar(1.8, 0.9, k.tex, [0, 0, 0.135])); }

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), F = berkas(), T = tong(), q = [tanya(), tanya(UNGU)], R = rakBuku();
  scene.add(orang, F, T, ...q, R);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ms = K.W(0, 'dihapus') - 0.2, ks = K.W(0, 'dikosongkan') - 0.2, mc = K.W(1, 'muncul') - 0.2, judul = K.E(3) + 0.1;
  const r = [1.7, 0, -0.2, 0.92];
  return { scene, gambar(t, c, O) {
    taruh(orang, [campur(-4.2, -3.9, halus(maju(t, judul, 0.7))), 0, 0.4], 0.95);
    orang.userData.atur(t, { kanan: t > s2 && t < s3 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t < s1 || t > s3, kejut: t > mc && t < s3 ? 0.9 : 0 });
    const tg = hadir(t, -1, s3 - 0.05), kocok = t > ks && t < ks + 0.8 ? Math.sin(t * 34) * 0.07 : 0;
    taruh(T, [2.6, 0, 0], 1.15 * tg); T.rotation.z = kocok; T.userData.atur(t, { buka: t < ms + 0.7 ? 1 : halus(maju(t, mc - 0.25, 0.25)), lihat: [-0.5, 0], cemas: t > mc ? 1 : 0 });
    const masuk = maju(t, ms, 0.7), keluar = maju(t, mc, 0.8);
    let p = [0.2, 0, 0.6], s = 1.15;
    if (t > ms) { p = lompat([0.2, 0, 0.6], [2.6, 0.9, 0], 2.6, masuk); s = campur(1.15, 0.5, masuk); }
    if (masuk >= 1) s = 0;
    if (t > mc) { p = lompat([2.6, 0.9, 0], [0.2, 0, 0.8], 2.6, keluar); s = campur(0.5, 1.15, keluar); }
    if (t > s3) { const k = halus(maju(t, s3, 0.7)); p = campur([0.2, 0, 0.8], diRak(r), k); s = campur(1.15, SKF * r[3], k); }
    if (t > judul) { const k = halus(maju(t, judul, 0.6)); p = campur(diRak(r), [1.75, 0, 1.2], k); s = campur(SKF * r[3], 0.98, k); }
    taruh(F, p, s); F.userData.atur(t, { jalan: t > judul ? 1 : 0, lihat: [t < s1 ? 0.4 : 0, 0], cemas: t < ms + 1 && t > ms - 0.6 ? 1 : 0, kaki: t > s3 + 0.5 && t < judul ? 0 : 1 });
    q.forEach((o, i) => taruh(o, [[-1.5, 4.5][i], 3.7 + goyang(t, i, 0.12), 0.3], hadir(t, s2 + 0.1 + i * 0.25, s3 - 0.05)));
    taruh(R, r, r[3] * hadir(t, s3 - 0.05, judul + 0.2));
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.1]], [judul, [0, 3, 11.8]]]));
    O.lencana('Tempat sampah: kosong', 1300, 170, hadir(t, ks + 0.3, mc - 0.1)); O.lencana('Kembali lagi!', 1180, 170, hadir(t, mc + 0.6, s2 - 0.1)); O.lencana('Di dalam penyimpanan', 1240, 120, hadir(t, s3 + 0.4, judul - 0.1));
    if (t > judul) O.judulBesar(['Sudah dihapus,', 'kok bisa', 'kembali?'], 'MASUK KE DALAM PENYIMPANAN', 1240, 300, maju(t, judul + 0.05, 0.9), '#0f4f6e');
  } };
}

// ---------- 1. tempat sampah ----------
function sampah(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), L = laptop(layarFolder, { ada: 1 }), F = berkas(), T = tong(), h = ['iPhone', 'Google Foto'].map(() => hp(layarSampahHp, {})), nh = [label('iPhone', 1.9, TINTA, 0.32), label('Google Foto', 2.2, BIRU, 0.32)], q = tanya();
  scene.add(orang, L, F, T, ...h, ...nh, q);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), pd = K.W(0, 'pindah') - 0.3, bl = K.W(1, 'dikembalikan') - 0.3, ks = K.W(3, 'dikosongkan') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s3, kanan: t > s3 ? 'pikir' : 'tunjuk' });
    const a = hadir(t, K.mulai, s2 - 0.05); taruh(L, [0.1, 0.5, -0.4], 0.95 * a); L.userData.layar({ ada: t < pd || t > bl + 0.75 ? 1 : 0 });
    const akhir = hadir(t, s3 - 0.05); taruh(T, [t < s2 + 0.4 ? 4.2 : 1.7, 0, 0.5], 0.95 * a + 1.3 * akhir); T.rotation.z = t > ks && t < ks + 0.9 ? Math.sin(t * 34) * 0.07 : 0;
    T.userData.atur(t, { buka: t < s2 ? halus(maju(t, pd - 0.2, 0.4)) : 1 - halus(maju(t, ks + 0.7, 0.4)), lihat: [t < s2 ? -0.6 : 0, 0] });
    let p = [0.1, 1.55, 0], s = 0;
    if (t > pd) { const k = maju(t, pd, 0.8); p = lompat([0.1, 1.55, 0.1], [4.2, 1.15, 0.35], 1.7, k); s = campur(0.5, 0.75, k); }
    if (t > bl) { const k = maju(t, bl, 0.8); p = lompat([4.2, 1.15, 0.35], [0.1, 1.55, 0.1], 1.7, k); s = k >= 1 ? 0 : campur(0.75, 0.5, k); }
    if (t > s3) { const k = maju(t, ks, 0.6); p = [1.7, campur(1.75, 0.4, halus(k)), 0.4]; s = 0.95 * akhir * (1 - k); }
    taruh(F, p, t > s2 - 0.3 && t < s3 ? 0 : s); F.userData.atur(t, { kaki: 0, cemas: t > s3 ? 1 : 0, lihat: [-0.4, 0] });
    h.forEach((o, i) => { const w = i ? K.W(2, 'Google') - 0.1 : K.W(2, 'iPhone') - 0.3, b = hadir(t, w, s3 - 0.05); taruh(o, [0.1 + i * 3.3, 2.75 + goyang(t, i), 0], 0.92 * b, i ? -0.08 : 0.08); taruh(nh[i], [0.1 + i * 3.3, 0.45 + goyang(t, i), 0.4], b); });
    taruh(q, [4.4, 3.7 + goyang(t, 0, 0.12), 0.3], 1.2 * hadir(t, ks + 0.9));
    kamBiasa(c, t, K);
    O.lencana('Cuma pindah tempat', 1240, 170, hadir(t, pd + 0.6, s1 - 0.1)); O.lencana('Masih utuh', 1240, 170, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('Disimpan 30 hari', 1240, 90, hadir(t, K.W(2, '30 hari') - 0.2, s3 - 0.1));
  } };
}

// ---------- 2. daftar isi ----------
function daftar(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), R = rakBuku(), F = berkas(), D = katalog(), boleh = label('boleh dipakai', 1.9, HIJAU, 0.27), x1 = silang(), api = grup(...[[0, 0.3, 0.42, '#ff7a3d'], [-0.28, 0.14, 0.28, '#ff9d3d'], [0.28, 0.16, 0.3, '#ff9d3d'], [0, 0.18, 0.24, '#ffe06b']].map(([x, y, r, w], i) => { const g = grup(bola(r, w, [x, y, i === 3 ? 0.28 : 0], 16), tabung(0.01, r * 0.88, r * 1.9, w, [x, y + r * 1.15, i === 3 ? 0.28 : 0], 16)); return g; }));
  const bar = kanvas(1100, 620, (x, w, h, s) => { [['Menyalin file besar', s?.a ?? 0, BIRU], ['Menghapus file besar', s?.b ?? 0, HIJAU]].forEach(([q, p, c], i) => { const y = i * 310; kotakBulat(x, 0, y + 10, w, 285, 40, '#ffffff'); tulis(x, q, 50, y + 88, 74, TINTA, 'left'); if (p >= 1) tulis(x, 'selesai!', w - 50, y + 88, 66, HIJAU, 'right'); kotakBulat(x, 50, y + 165, w - 100, 80, 40, '#dfe5f2'); if (p > 0) kotakBulat(x, 50, y + 165, Math.max(80, (w - 100) * p), 80, 40, c); }); }), panelBar = layar(5.6, 3.16, bar.tex, [0, 0, 0]);
  scene.add(orang, R, F, D, boleh, x1, api, panelBar);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), cr = K.W(3, 'dicoret') - 0.1, rk = K.W(3, 'raknya') - 0.1, bk = K.W(0, 'File-nya') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    const g = halus(maju(t, s1 - 0.1, 0.6)), ada = hadir(t, K.mulai, s5 - 0.05), r = [campur(1.6, 3.25, g), campur(0, 0.3, g), 0, campur(0.98, 0.8, g)];
    taruh(R, r, r[3] * ada); taruh(F, diRak(r), SKF * r[3] * ada * (t > bk ? 1 + 0.12 * Math.max(0, Math.sin((t - bk) * 6)) * (t < s1 ? 1 : 0) : 1)); F.userData.atur(t, { kaki: 0, cemas: t > s2 && t < K.W(2, 'tidak') ? 1 : 0, lihat: [t > s1 ? -0.5 : 0, 0] });
    taruh(D, [-0.95, 2.3 + goyang(t), 0.2], 0.98 * hadir(t, s1, s5 - 0.05), 0.08); D.userData.coret(maju(t, cr, 0.5));
    const b = K.W(2, 'membakar') - 0.3; const f = hadir(t, b, s3 - 0.05); taruh(api, [diRak(r)[0], 1.55, 1.1], 1.15 * f * (1 + Math.sin(t * 17) * 0.05)); taruh(x1, [diRak(r)[0], 2.15, 1.8], 1.35 * hadir(t, b + 0.4, s3 - 0.05));
    taruh(boleh, [diRak(r)[0], 1.42, 1.0], hadir(t, rk, s5 - 0.05));
    taruh(panelBar, [1.6, 2.5 + goyang(t), 0.2], hadir(t, s5)); bar.ulang({ a: +(0.55 * maju(t, s5 + 0.2, 4)).toFixed(3), b: +maju(t, K.W(5, 'secepat') - 0.1, 0.18).toFixed(2) });
    kamBiasa(c, t, K);
    const z = halus(maju(t, s4, 0.8)) * (1 - halus(maju(t, s5 - 0.5, 0.5))); if (z > 0) kam(c, campur([0, 3, 12], [1.0, 2.8, 9.9], z), campur([0, 2.45, 0], [1.1, 2.5, 0], z));
    O.lencana('File = buku di rak', 1230, 130, hadir(t, bk + 0.2, s1 - 0.1)); O.lencana('Yang dicoret cuma kartunya', 1240, 130, hadir(t, cr + 0.4, s4 - 0.1)); O.lencana('Masih ada, tapi tidak terdaftar', 1130, 90, hadir(t, s4 + 0.3, s5 - 0.1));
  } };
}

// ---------- 3. cara file kembali ----------
function pulih(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), D = detektif(), Z = kaca(), R = rakBuku(), F = berkas(), F2 = berkas(), U = flashdisk(), y1 = centang(), ktl = katalog();
  const kode = kanvas(1160, 520, (x, w, h, s) => { kotakBulat(x, 0, 0, w, h, 40, '#1b2340'); tulis(x, 'isi file, dari awal', 50, 66, 50, '#9fb0dc', 'left', 800); const B = 'FF D8 FF E0 00 10 4A 46 49 46 00 01 01 01 00 48'.split(' '); B.forEach((q, i) => { const a = 40 + (i % 6) * 182, b = 125 + Math.floor(i / 6) * 124, u = i < 3 && s?.n; kotakBulat(x, a, b, 166, 106, 20, u ? '#ffcf3f' : '#2c3763'); tulis(x, q, a + 83, b + 56, 70, u ? TINTA : '#d5def7'); }); }), pk = grup(kotak(5.0, 2.36, 0.16, '#101a33', [0, 0, 0], 0.12), layar(4.85, 2.18, kode.tex, [0, 0, 0.087]));
  scene.add(orang, D, Z, R, F, F2, U, y1, pk, ktl);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), pr = K.W(1, 'atau') - 0.1, kd = K.W(2, 'selalu') - 0.1, sl = K.W(3, 'disalin') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true, kejut: t > sl + 0.7 ? 0.6 : 0 });
    // detektif, lalu katalog, lalu rak yang diperiksa satu per satu
    taruh(D, [1.7, 0, 0.2], 1.0 * hadir(t, K.mulai, s1 - 0.05), -0.1); D.userData.atur(t, { kiri: 'jelas', kanan: 'pinggang', lihat: [Math.sin(t * 1.6) * 0.8, 0], senyum: true });
    taruh(ktl, [1.6, 2.35 + goyang(t), 0], 1.08 * hadir(t, s1, pr + 0.1)); ktl.userData.coret(1);
    const r = [1.65, 0, 0, 0.98], ad = hadir(t, pr, s2 - 0.05) + hadir(t, s3 - 0.05), r3 = t > s3 - 0.1 ? [0.75, 0.2, 0, 0.86] : r; taruh(R, r3, r3[3] * ad); taruh(F, diRak(r3), SKF * r3[3] * ad); F.userData.atur(t, { kaki: 0 });
    let z = [0.35, 1.5, 1.35], sz = 1.0;
    if (t > s1) { z = [campur(0.6, 2.6, 0.5 + 0.5 * Math.sin(t * 3)), 1.75, 1.0]; }
    if (t > pr) { const i = Math.min(RUMAH, Math.floor((t - pr) / 0.32)), a = slot(i), b = slot(Math.max(0, i - 1)), k = halus(((t - pr) / 0.32 - i) * 2); const q = i === RUMAH && t > pr + 0.32 * 6 ? a : campur(b, a, k); z = [r[0] + q[0] * r[3], q[1] * r[3], 1.1]; }
    if (t > s3 - 0.1) { const q = diRak(r3); z = [q[0], q[1] + 0.5, 1.1]; sz = 1.05; }
    taruh(Z, z, sz * (hadir(t, K.mulai + 0.2, s2 - 0.05) + hadir(t, s3 - 0.05, sl)));
    taruh(pk, [1.6, 2.3 + goyang(t), 0], 1.08 * hadir(t, s2, s3 - 0.05)); kode.ulang({ n: t > kd ? 1 : 0 });
    taruh(U, [4.45, 0, 0.6], 1.0 * hadir(t, K.W(3, 'isinya') - 0.3)); U.userData.atur(t, [-0.6, 0]);
    const k = maju(t, sl, 0.9), a = diRak(r3); taruh(F2, lompat(a, [4.45, 2.35, 0.6], 1.2, k), t > sl ? campur(SKF * r3[3], 0.95, k) : 0); F2.userData.atur(t, { jalan: k >= 1 ? 0.6 : 0, kaki: 1 });
    taruh(y1, [diRak(r3)[0] + 0.55, diRak(r3)[1] + 1.0, 1.0], 0.55 * hadir(t, K.W(3, 'cocok') - 0.1));
    kamBiasa(c, t, K);
    O.lencana('Software pemulih', 1240, 130, hadir(t, K.W(0, 'software'), s1 - 0.1)); O.lencana('Cara 1: sisa catatan', 1240, 130, hadir(t, s1 + 0.4, pr - 0.05)); O.lencana('Cara 2: periksa tiap rak', 1240, 130, hadir(t, pr + 0.2, s2 - 0.1)); O.lencana('Pembuka foto JPG: FF D8 FF', 1240, 170, hadir(t, kd + 0.2, s3 - 0.1)); O.lencana('Kembali!', 1300, 130, hadir(t, sl + 0.9));
  } };
}

// ---------- 4. musuhnya: file baru ----------
function timpa(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), D = detektif(), J = jamTangan(), R = rakBuku(), F = berkas(), baru = papan(0.88, 0.86, [['baru', 0.27, '#ffffff']], { warna: '#e2574c', tebal: 0.5, r: 0.07 }), boleh = label('boleh dipakai', 1.9, HIJAU, 0.27);
  const rusak = berkas(), hilang = papan(2.4, 3.0, [['?', 1.3, '#b9c2d6'], ['tertimpa', 0.42, MERAH]], { warna: '#ffffff' }), h = hp((x, w, hh) => { x.fillStyle = '#eef3fb'; x.fillRect(0, 0, w, hh); tulis(x, 'Terhapus!', w / 2, 330, 96, MERAH); x.setLineDash([22, 16]); x.lineWidth = 6; x.strokeStyle = '#a9b4cc'; x.strokeRect(60, 480, w - 120, 420); }, {}), stop = rambu(), dus = dusPemulih(), x1 = silang();
  scene.add(orang, D, J, R, F, baru, boleh, rusak, hilang, h, stop, dus, x1);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), br = K.W(1, 'file baru') - 0.2, sb = K.W(2, 'Kalau baru') - 0.1, st = K.W(3, 'langsung') - 0.1, mn = K.W(4, 'Nanti') - 0.2, r = [1.65, 0, 0, 0.98], q = diRak(r);
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s1, kejut: (t > br && t < s3) || t > mn ? 0.7 : 0 });
    const a = hadir(t, K.mulai, s1 - 0.05); taruh(D, [0.4, 0, 0.5], 0.95 * a, 0.45); D.userData.atur(t, { jalan: 1, lihat: [0.4, 0], kejut: 0.4 }); taruh(J, [3.6, 2.5, 0], 1.35 * a); J.userData.jarum.rotation.z = -t * 3.4;
    const ad = hadir(t, s1, s2 - 0.05) + hadir(t, s4 - 0.05), kr = halus(maju(t, br + 0.65, 0.2)), kena = t > s4 - 0.1 ? 0 : kr; taruh(R, r, r[3] * ad); taruh(F, q, SKF * r[3] * ad * (1 - kena) * (t > mn + 0.6 ? 0 : 1)); F.userData.atur(t, { kaki: 0, cemas: t > br ? 1 : 0, lihat: [0.2, 0.5] });
    taruh(baru, lompat([5.2, 0.6, 1.8], [q[0], q[1] + 0.56, 0.12], 1.6, maju(t, br, 0.8)), 0.98 * hadir(t, br - 0.2, s2 - 0.05)); taruh(boleh, [q[0], q[1] - 0.02, 0.95], hadir(t, s1 + 0.3, br + 0.3));
    taruh(hilang, [0.1, 2.3 + goyang(t), 0], hadir(t, s2, s3 - 0.05)); taruh(rusak, [3.4, 0.6, 0.3], 1.55 * hadir(t, sb, s3 - 0.05)); rusak.userData.atur(t, { rusak: 0.5, cemas: 1 });
    taruh(h, [0.2, 2.4 + goyang(t), 0], 1.0 * hadir(t, s3, s4 - 0.05), 0.08); taruh(stop, [3.3, 2.6 + goyang(t, 1), 0.4], 1.35 * hadir(t, st, s4 - 0.05));
    const j = maju(t, mn, 0.6), d0 = [4.75, 2.4, 1.2]; taruh(dus, lompat(d0, [q[0], q[1] + 0.62, 0.95], 1.2, j), campur(0.8, 0.72, j) * hadir(t, s4 + 0.1)); dus.rotation.z = goyang(t, 0, 0.05) * (1 - j); taruh(x1, [q[0], q[1] + 0.65, 1.9], 1.3 * hadir(t, mn + 0.8));
    kamBiasa(c, t, K);
    O.lencana('Tertimpa: isi lama hilang', 960, 130, hadir(t, s2 + 0.4, sb - 0.05)); O.lencana('Tertimpa sebagian: rusak', 1240, 130, hadir(t, sb + 0.2, s3 - 0.1)); O.lencana('Berhenti memakai dulu', 1240, 100, hadir(t, st + 0.3, s4 - 0.1)); O.lencana('Pasang di tempat lain', 1240, 130, hadir(t, mn + 1.1));
  } };
}

// ---------- 5. SSD dan HP beda ----------
function ssdBab(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), HD = disk('Harddisk'), S = ssd(), L = laptop(layarFolder, { ada: 0 }), surat = papan(2.5, 1.35, [['TRIM', 0.46, UNGU], ['rak 6 sudah kosong', 0.24]], { warna: '#fffaf0' }), R = rakBuku(), F = berkas(), kil = Array.from({ length: 7 }, (_, i) => bola(0.09 + (i % 3) * 0.03, i % 2 ? '#ffffff' : KUNING, [0, 0, 0], 10));
  const pb = [['Harddisk', 'sering masih bisa', '#dfeaff', HIJAU], ['SSD', 'peluangnya kecil', '#d6fff3', MERAH]].map(([a, b, w, c]) => papan(3.0, 1.35, [[a, 0.42], [b, 0.29, c]], { warna: w }));
  const h = hp((x, w, hh, s) => { x.fillStyle = '#1b2340'; x.fillRect(0, 0, w, hh); for (let i = 0; i < 13; i++) for (let j = 0; j < 7; j++) tulis(x, '7#kQ@x9%Zr&4mW!p2'[Math.floor(acak(i * 9 + j + s.n * 31) * 17)], 60 + j * 80, 130 + i * 84, 62, i % 3 ? '#5f74b8' : '#5fe3a1'); }, { n: 0 }), gb = buatGembok();
  scene.add(orang, HD, S, L, surat, R, F, ...kil, ...pb, h, gb);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), ps = K.W(0, 'SSD') - 0.2, tr = K.W(1, 'memberi') - 0.1, bs = K.W(2, 'membersihkan') - 0.2, r = [0.9, 0.2, -0.2, 0.86], q = diRak(r);
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    const b3 = hadir(t, s3, s4 - 0.05); taruh(HD, [-0.2, 2.6 + goyang(t), 0], 1.12 * hadir(t, K.mulai, s1 - 0.05) + 0.85 * b3); if (t > s3) HD.position.y = 3.35; HD.userData.atur(t);
    const S0 = [3.75, 0, 0.3], S2 = [4.35, 0, 0.9]; taruh(S, t < s2 ? S0 : t < s3 - 0.1 ? campur(S0, S2, halus(maju(t, s2, 0.5))) : [3.45, 1.55, 0], (t < s3 - 0.1 ? campur(1.25, 1.0, halus(maju(t, s2, 0.5))) * hadir(t, ps, s3 - 0.1) : 1.05 * b3)); S.userData.atur(t, { sapu: (t > s2 && t < s3) ? 1 : 0.15, lihat: [t < s3 ? -0.5 : 0, 0] });
    taruh(L, [-0.3, 0.7, -0.3], 0.82 * hadir(t, s1, s2 - 0.05)); L.userData.layar({ ada: 0 }); const k = maju(t, tr, 1.1); taruh(surat, lompat([-0.3, 2.1, 0.4], [2.5, 3.9, 1.0], 0.7, k), campur(0.3, 1.0, k) * hadir(t, tr, s2 - 0.05));
    const ar = hadir(t, s2, s3 - 0.05); taruh(R, r, r[3] * ar); const hl = halus(maju(t, bs, 1.0)); taruh(F, q, SKF * r[3] * ar * (1 - hl)); F.userData.atur(t, { kaki: 0, cemas: 1, lihat: [0.6, 0] });
    kil.forEach((o, i) => { const g = maju(t, bs + i * 0.12, 0.9); taruh(o, [q[0] + Math.cos(i * 0.9) * g * 0.9, q[1] + 0.5 + Math.sin(i * 0.9) * g * 0.8, 1.0], g > 0 && g < 1 ? Math.sin(g * Math.PI) * 1.4 : 0); });
    pb.forEach((o, i) => taruh(o, [-0.2 + i * 3.65, 0.85, 0.7], b3 * hadir(t, s3 + 0.2 + i * 0.6)));
    const e = hadir(t, s4); taruh(h, [1.2, 2.4 + goyang(t), 0], 1.05 * e, -0.05); h.userData.layar({ n: Math.floor(t * 3) }); taruh(gb, [3.6, 2.4 + goyang(t, 1), 0.3], 2.1 * hadir(t, K.W(4, 'mengunci') - 0.1), -0.2);
    kamBiasa(c, t, K);
    O.lencana('Petugas kebersihan', 1290, 130, hadir(t, K.W(0, 'petugas') - 0.1, s1 - 0.1)); O.lencana('Raknya dibersihkan', 1200, 130, hadir(t, bs + 0.5, s3 - 0.1)); O.lencana('Enkripsi: isinya terkunci', 1240, 120, hadir(t, K.W(4, 'enkripsi') - 0.1));
  } };
}

// ---------- 6. sebelum dijual ----------
function jual(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), L = laptop((x, w, h) => { dasar(x, w, h, 'Laptop bekas', '#c2410c'); tulis(x, 'DIJUAL', w / 2, 320, 190, MERAH); }), HD = disk('Harddisk'), banyak = Array.from({ length: 12 }, () => disk());
  const W = laptop(daftarCek('Reset PC', ['Reset PC ini', 'Hapus semuanya', 'Bersihkan data'], BIRU), { n: 0 }), h = hp(daftarCek('Sebelum dijual', ['Cadangkan', 'Keluar akun', 'Reset pabrik'], HIJAU), { n: 0 });
  scene.add(orang, L, HD, ...banyak, W, h);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), n1 = K.W(1, '159') - 0.1, n2 = K.W(2, '42') - 0.1, C1 = ['pilih', 'hapus semuanya', 'pembersihan'].map((q) => K.W(3, q)), C2 = ['cadangkan', 'keluar', 'reset'].map((q) => K.W(4, q));
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s2 || t > s3, kejut: t > n2 && t < s3 ? 0.9 : 0 });
    const a = hadir(t, K.mulai, s1 - 0.05); taruh(L, [0.4, 0.4, 0], a); taruh(HD, [4.2, 2.2 + goyang(t), 0.4], 0.95 * hadir(t, K.W(0, 'harddisk') - 0.2, s1 - 0.05)); HD.userData.atur(t);
    banyak.forEach((o, i) => { taruh(o, [-1.35 + (i % 6) * 1.18, 1.65 - Math.floor(i / 6) * 1.2, 0.2], 0.44 * hadir(t, s1 + 0.1 + i * 0.07, s3 - 0.05)); o.userData.atur(t + i, t > n2 && [0, 2, 5, 7, 10].includes(i) ? '#e2574c' : '#5b78b8'); });
    taruh(W, [1.6, 0.3, 0], 1.3 * hadir(t, s3, s4 - 0.05)); W.userData.layar({ n: C1.filter((q) => t > q + 0.3).length });
    taruh(h, [1.6, 2.5 + goyang(t), 0], 1.12 * hadir(t, s4)); h.userData.layar({ n: C2.filter((q) => t > q + 0.3).length });
    kamBiasa(c, t, K);
    O.angka('159', 'penyimpanan bekas dibeli', 'Blancco dan Ontrack, 2019: AS, Inggris, Jerman, Finlandia', 1215, 215, 0.8 * hadir(t, n1, n2 - 0.1)); O.angka('42%', 'masih menyimpan data sensitif', 'Blancco dan Ontrack, 2019: AS, Inggris, Jerman, Finlandia', 1215, 215, 0.8 * hadir(t, n2, s3 - 0.1));
    O.lencana('Jangan cuma dihapus', 1240, 110, hadir(t, s3 + 0.2, s4 - 0.1));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), D = katalog(), R = rakBuku(), F = berkas(), S = ssd(), sv = [berkas(), berkas(), berkas()], L = laptop(layarFolder, { ada: 1 }), U = flashdisk(), A = awan(), nm = [label('Laptop', 1.7, TINTA, 0.3), label('Disk luar', 1.8, UNGU, 0.3), label('Cloud', 1.5, BIRU, 0.3)];
  scene.add(orang, D, R, F, S, ...sv, L, U, A, ...nm);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2, bs = K.W(1, 'ditimpa'), cd = K.W(2, 'Simpan') - 0.1, r = [0.9, 0.2, -0.2, 0.86], q = diRak(r);
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1; taruh(orang, [campur(-4.0, -3.5, halus(maju(t, akhir, 0.7))), 0, 0.3], 0.95);
    orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    taruh(D, [1.6, 2.4 + goyang(t), 0], 1.12 * hadir(t, K.mulai, s1 - 0.05), -0.05); D.userData.coret(maju(t, K.W(0, 'mencoret') - 0.1, 0.5));
    const a = hadir(t, s1, s2 - 0.05); taruh(R, r, r[3] * a); taruh(S, [4.35, 0, 0.9], a); S.userData.atur(t, { sapu: 1, lihat: [-0.5, 0] });
    const e = halus(maju(t, akhir - 0.2, 0.5));
    if (t < s3 - 0.1) { taruh(F, q, SKF * r[3] * a * (1 - halus(maju(t, bs + 0.2, 0.8)))); F.userData.atur(t, { kaki: 0, cemas: 1 }); } else { taruh(F, [campur(1.6, 1.7, e), campur(0.4, 0, e), campur(0.4, 1.2, e)], campur(1.5, 0.95, e) * hadir(t, s3 - 0.05)); F.userData.atur(t, { jalan: 1 }); }
    const b = hadir(t, s2, s3 - 0.05), P = [[-0.9, 1.0, 0], [1.8, 0.85, 0.2], [4.2, 2.3, 0]]; taruh(L, P[0], 0.52 * b); L.userData.layar({ ada: 1 }); taruh(U, P[1], 0.75 * hadir(t, cd, s3 - 0.05)); U.userData.atur(t); taruh(A, [P[2][0], 1.75 + goyang(t), 0], 0.72 * hadir(t, cd + 0.3, s3 - 0.05));
    nm.forEach((o, i) => taruh(o, [P[i][0], 0.45, 0.7], i ? hadir(t, cd + 0.3 * (i - 1), s3 - 0.05) : b));
    const tj = [[-0.9, 2.55, 0], [1.8, 2.75, 0.2], [4.2, 2.6, 0]]; sv.forEach((o, i) => { taruh(o, i ? lompat(tj[0], tj[i], 0.8, maju(t, cd + 0.35 * i, 0.8)) : tj[0], 0.85 * (i ? hadir(t, cd + 0.35 * i, s3 - 0.05) : b)); o.userData.atur(t + i, {}); });
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [s3, [0, 3, 11.8]], [K.selesai, [0, 3, 11.2]]]), [0, 2.4, 0]);
    O.lencana('Ditimpa atau dibersihkan', 1200, 120, hadir(t, bs, s2 - 0.1)); O.lencana('Simpan cadangan', 1200, 120, hadir(t, cd + 0.9, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 330, maju(t, akhir, 0.8), '#8c1d45');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#8fd0ff', bawah: '#dff2ff', tirai: '#5fb4ee', lantai: '#c4e4f8' });
  const orang = tokoh(), T = tong(), F = berkas();
  taruh(orang, [-3.8, -0.6, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'atas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(T, [3.4, -0.5, 0.3], 1.15, -0.1); T.userData.atur(0.5, { buka: 1, lihat: [-0.6, 0], cemas: 1 }); taruh(F, [0.75, -0.25, 1.2], 1.2, 0.05); F.userData.atur(0.5, { lihat: [0, 0] }); F.rotation.z = 0.06;
  scene.add(orang, T, F);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['SUDAH DIHAPUS', 'KOK KEMBALI?'], 'FILE-NYA SEMBUNYI DI MANA?'); } };
}

export const BAB = { pembuka, sampah, daftar, pulih, timpa, ssd: ssdBab, jual, penutup };
export const WARNA_BAB = { pembuka: ['#a9e0f5', '#0f4f6e'], sampah: ['#a4ecbf', '#14603a'], daftar: ['#cdbcf8', '#43259b'], pulih: ['#ffe08a', '#7a4a00'], timpa: ['#ffb9a3', '#8c2a12'], ssd: ['#a9e0f5', '#0f4f6e'], jual: ['#ffe08a', '#7a4a00'], penutup: ['#ffc3d6', '#8c1d45'] };
