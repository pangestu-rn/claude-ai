// Sembilan bab "Apa itu Git, dan kenapa programmer tidak takut salah?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  TINTA, acak, bola, campur, centang, cincin, grup, hadir, halus, jepit, kanvas, kotak, kotakBulat, kunci, layar,
  lompat, maju, panggung, papan, pipa, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b4fd0', KUNING = '#ffcf3f', ABU = '#5b6785', JINGGA = '#d9661f', TOSKA = '#167d86', GRIS = '#c3cbdd', MALAM = '#1b2350';
const LX = 1130, LY = 72;
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.3, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const kedap = (t, a) => (t >= a ? jepit(1 - (t - a) / 0.45) : 0);

/** Papan kanvas: gambar(x, w, h, keadaan) dalam 200 piksel per satuan. */
function papanUbah(w, h, gambar, awal, warna = '#ffffff') {
  const g = grup(kotak(w + 0.14, h + 0.14, 0.18, warna, [0, 0, 0], 0.14));
  const k = kanvas(Math.round(w * 200), Math.round(h * 200), (x, a, b, s) => gambar(x, a, b, s ?? awal));
  g.add(layar(w, h, k.tex, [0, 0, 0.1])); g.userData.layar = (s) => k.ulang(s); return g;
}
const UNGU_LATAR = { atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' };
const LATAR = { final: { atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f8a27c', lantai: '#fbdccb' }, foto: { atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' }, sidik: { atas: '#9fe3e6', bawah: '#e4f8f9', tirai: '#74cfd3', lantai: '#c5ecee' }, balik: { atas: '#a4ecbf', bawah: '#e6faee', tirai: '#79d79d', lantai: '#c8f0d7' }, cabang: { atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' }, biang: { atas: '#d3ec9a', bawah: '#f4fadf', tirai: '#b8d973', lantai: '#e3f0c0' }, batas: { atas: '#ffb9d2', bawah: '#ffeaf2', tirai: '#f795b8', lantai: '#fbd5e2' } };

// ---------- properti episode ini ----------
/** Si Git: kamera berwajah dengan tangan dan kaki. */
function siGit() {
  const g = grup(), badan = grup(), O1 = '#f0653f', O2 = '#ffd2bf';
  const datar = (o) => { o.rotation.x = Math.PI / 2; return o; };
  badan.add(kotak(2.5, 1.9, 0.95, O1, [0, 0, 0], 0.26), kotak(2.54, 0.34, 0.99, O2, [0, 0.42, 0], 0.08), kotak(0.95, 0.36, 0.6, '#2a3963', [0, 1.08, 0], 0.1), kotak(0.4, 0.2, 0.4, '#2a3963', [-0.85, 1.02, 0], 0.07));
  badan.add(datar(tabung(0.76, 0.8, 0.34, '#2a3963', [0, -0.12, 0.56], 40)), datar(tabung(0.62, 0.62, 0.1, '#ffffff', [0, -0.12, 0.72], 40)));
  const w = wajah(0.24, 0.12, 0.79, -0.04, TINTA), lampu = kotak(0.5, 0.26, 0.08, '#fff2b8', [0.86, 0.72, 0.46], 0.05), cap = papan(0.8, 0.34, [['GIT', 0.26, '#ffffff']], { warna: '#2a3963', tebal: 0.08, r: 0.04 });
  cap.position.set(-0.82, 0.7, 0.5); badan.add(w, lampu, cap); g.add(badan);
  const kaki = [-0.55, 0.55].map((x) => { const o = kotak(0.36, 0.62, 0.42, '#2a3963', [x, 0.3, 0], 0.12); g.add(o); return o; });
  const tangan = [-1, 1].map((s) => { const o = grup(kotak(0.24, 0.7, 0.26, O2, [0, -0.28, 0], 0.1), bola(0.19, '#ffffff', [0, -0.7, 0], 14)); o.position.set(s * 1.33, 0.05, 0); badan.add(o); return o; });
  g.userData.atur = (t, { lihat = [0, 0], cemas = 0, kiri = 0.3, kanan = 0.3, jepret = 0, jalan = 0 } = {}) => {
    badan.position.y = 1.52 + Math.sin(t * 2.4) * 0.035 + jalan * Math.abs(Math.sin(t * 9)) * 0.08; badan.scale.set(1 + jepret * 0.05, 1 - jepret * 0.07, 1); badan.rotation.z = Math.sin(t * 1.5) * 0.015;
    w.userData.atur(t, lihat, cemas); lampu.scale.set(1 + jepret * 0.9, 1 + jepret * 1.3, 1 + jepret);
    tangan[0].rotation.z = -kiri + Math.sin(t * 3) * 0.05; tangan[1].rotation.z = kanan + Math.sin(t * 3 + 1) * 0.05; kaki.forEach((o, i) => (o.rotation.x = jalan * Math.sin(t * 9 + i * Math.PI) * 0.5));
  };
  g.userData.atur(0); return g;
}
/** Dokumen berwajah dengan nama file di depannya. */
function berkas(nama, warna, w = 1.75) {
  const g = grup(), badan = grup(kotak(1.5, 1.95, 0.24, '#ffffff', [0, 0, 0], 0.1)), m = wajah(0.27, 0.12, 0.14, 0.05, TINTA), l = papan(w, 0.5, [[nama, 0.25, '#ffffff']], { warna, tebal: 0.12 });
  for (let i = 0; i < 2; i++) badan.add(kotak(1.0 - i * 0.3, 0.09, 0.03, GRIS, [-0.05 - i * 0.12, 0.72 - i * 0.2, 0.13], 0.02));
  l.position.set(0, -0.72, 0.2); badan.add(m, l); g.add(badan);
  g.userData.atur = (t, lihat = [0, 0], cemas = 0) => m.userData.atur(t, lihat, cemas); g.userData.atur(0); return g;
}
/** HP berisi warung online. keadaan: { h: harga, mati: aplikasi rusak }. */
function warung() {
  const g = grup(kotak(2.1, 3.5, 0.24, '#141d38', [0, 0, 0], 0.16));
  const k = kanvas(480, 820, (x, a, b, s) => {
    const { h = 'Rp8.000', mati = 0 } = s ?? {};
    kotakBulat(x, 0, 0, a, b, 34, mati ? '#ffd9d3' : '#fff8ec'); kotakBulat(x, 0, 0, a, 150, 34, mati ? MERAH : JINGGA); tulis(x, 'Warung Online', a / 2, 88, 58, '#ffffff', 'center', 900, a - 50);
    if (mati) { tulis(x, 'x_x', a / 2, 370, 150, MERAH); tulis(x, 'Aplikasi rusak', a / 2, 560, 58, MERAH, 'center', 900, a - 40); return; }
    kotakBulat(x, 40, 190, a - 80, 270, 26, '#f3d9b8'); kotakBulat(x, 165, 265, 130, 150, 26, '#8a5a2b'); x.strokeStyle = '#8a5a2b'; x.lineWidth = 18; x.beginPath(); x.arc(300, 330, 36, -1.4, 1.4); x.stroke();
    tulis(x, 'Kopi susu', a / 2, 520, 62, TINTA); const nol = h === 'Rp0'; kotakBulat(x, 70, 575, a - 140, 120, 28, nol ? MERAH : '#e2f5ea'); tulis(x, h, a / 2, 640, 78, nol ? '#ffffff' : HIJAU);
  });
  g.add(layar(1.9, 3.26, k.tex, [0, 0, 0.126])); g.userData.layar = (s) => k.ulang(s); return g;
}
/** Foto proyek: polaroid berisi tiga file dan kode commit. ubah = nomor file yang berubah. */
function foto(judul, kode, { ubah = -1, warna = BIRU, w = 1.7, h = 2.15 } = {}) {
  return papanUbah(w, h, (x, a, b, s) => {
    const kd = s?.kode ?? kode, w2 = s?.warna ?? warna;
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); kotakBulat(x, 16, 16, a - 32, b * 0.56, 14, '#e6edfa');
    [0, 1, 2].forEach((i) => { const y = 34 + i * b * 0.175, u = s?.ubah ?? ubah; kotakBulat(x, 34, y, a - 68, b * 0.145, 10, u === i ? KUNING : '#ffffff'); kotakBulat(x, 48, y + b * 0.055, a * (0.55 - i * 0.09), 14, 7, u === i ? '#8a5a00' : GRIS); });
    tulis(x, s?.judul ?? judul, a / 2, b * 0.71, b * 0.115, TINTA, 'center', 900, a - 30); kotakBulat(x, 40, b * 0.79, a - 80, b * 0.155, 14, w2); tulis(x, kd, a / 2, b * 0.872, b * 0.1, '#ffffff', 'center', 800, a - 100);
  }, null);
}
/** Terminal: keadaan = jumlah huruf yang sudah diketik. */
const terminal = (perintah, w = 4.4, hasil) => papanUbah(w, hasil ? 1.5 : 0.95, (x, a, b, n) => { x.fillStyle = MALAM; x.fillRect(0, 0, a, b); tulis(x, '$', 44, 98, 74, '#7fe0b4', 'left'); tulis(x, perintah.slice(0, n), 110, 98, 70, '#ffffff', 'left', 800, a - 140); if (hasil && n > perintah.length) tulis(x, hasil, 44, 220, 58, '#ffe08a', 'left', 800, a - 80); }, 0, MALAM);
const ketik = (o, t, a, n, laju = 16) => o.userData.layar(Math.max(0, Math.min(n + 1, Math.floor((t - a) * laju))));
const laptop = () => { const g = grup(kotak(3.4, 2.2, 0.18, '#2a3963', [0, 1.35, 0], 0.12), kotak(3.8, 0.18, 1.3, '#cfd6e4', [0, 0.12, 0.6], 0.07)); return g; };
const rantai = () => { const g = grup(); [-0.2, 0.2].forEach((x, i) => { const c = cincin(0.24, 0.075, '#7a86a8', [x, 0, 0]); c.scale.y = 0.72; c.rotation.x = i ? 0.9 : -0.3; g.add(c); }); return g; };
const kaca = () => { const g = grup(cincin(0.7, 0.1, '#2a3963', [0, 0, 0]), taruh(kotak(0.2, 1.0, 0.2, '#8a5a2b', [0, 0, 0], 0.06), [0.86, -0.86, 0])); g.children[1].rotation.z = 0.785; return g; };
function awan(teks, w = 3.0) { const l = papan(w * 0.72, 0.62, [[teks, 0.4, '#ffffff']], { warna: TINTA, tebal: 0.12 }); l.position.set(0, -0.12, 0.95); return grup(...[[-0.95, -0.1, 0.72], [0, 0.25, 0.95], [0.95, -0.08, 0.75], [0.35, -0.25, 0.7], [-0.4, -0.25, 0.7]].map(([x, y, r]) => bola(r, '#ffffff', [x, y, 0])), l); }
/** Lokomotif kecil berwajah yang menghadap kanan-depan. */
function kereta(warna, teks) {
  const g = grup(kotak(1.35, 0.72, 0.7, warna, [0, 0.62, 0], 0.16), kotak(0.55, 0.5, 0.66, warna, [-0.36, 1.12, 0], 0.1), kotak(0.7, 0.12, 0.8, '#2a3963', [-0.36, 1.42, 0], 0.05), tabung(0.13, 0.1, 0.36, '#2a3963', [0.38, 1.12, 0], 16)), m = wajah(0.17, 0.085, 0.36, 0.7, TINTA); m.position.x = 0.28;
  for (const x of [-0.42, 0, 0.42]) { const r = tabung(0.18, 0.18, 0.8, '#2a3963', [x, 0.2, 0], 20); r.rotation.x = Math.PI / 2; g.add(r); }
  g.add(m); if (teks) { const l = label(teks, 1.5, TINTA, 0.28); l.position.set(0, 1.85, 0); g.add(l); g.userData.nama = l; }
  g.userData.atur = (t, cemas = 0) => m.userData.atur(t, [0.4, 0], cemas); g.userData.atur(0); return g;
}
/** Rel dengan bantalan mengikuti titik-titik. */
function rel(titik, warna = '#7a86a8') {
  const g = grup(...[-0.24, 0.24].map((z) => pipa(titik.map(([x, y]) => [x, y, z]), 0.06, warna)));
  for (let i = 0; i < titik.length - 1; i++) { const [a, b] = [titik[i], titik[i + 1]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.42)); for (let j = 0; j < n; j++) { const q = kotak(0.16, 0.08, 0.78, '#a8713a', [campur(a[0], b[0], j / n), campur(a[1], b[1], j / n) - 0.08, 0], 0.03); q.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); g.add(q); } }
  return g;
}

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), W = warung(), G = siGit(), T = terminal('git revert', 3.7), hp = label('Terhapus!', 2.3, MERAH, 0.44), km = label('Seperti kemarin', 3.0, HIJAU, 0.38), ct = centang(), kr = grup(...[-0.45, 0, 0.45].map((x, i) => bola(0.12, '#8fd0ff', [x, i % 2 ? 0.2 : 0, 0], 14)));
  scene.add(orang, W, G, T, hp, km, ct, kr);
  const s1 = K.S(1), s2 = K.S(2), rs = K.W(0, 'salah') + 0.3, kt = K.W(1, 'mengetik') - 0.1, pl = K.W(1, 'lalu') - 0.05, gt = s2 + 0.05, judul = K.E(2) + 0.1;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul - 0.2, 0.5)), rusak = t > rs && t < pl, panik = t > rs + 0.4 && t < s1;
    taruh(orang, [-4.3, 0, 0.6], 0.92, 0.12); orang.userData.atur(t, { kiri: panik ? 'atas' : 'turun', kanan: panik ? 'atas' : t > kt && t < pl + 0.3 ? 'depan' : t < s1 ? 'tunjuk' : t < kt ? 'pinggang' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: panik ? 1 : 0, senyum: t > s1 });
    W.userData.layar({ mati: rusak ? 1 : 0 }); taruh(W, [campur(1.2, -0.2, halus(maju(t, s1, 0.6))), 2.4 + goyang(t) + (panik ? Math.sin(t * 40) * 0.025 : 0), 0.3], 1.08 * hadir(t, 0.05, s2)); taruh(hp, [3.9, 3.1 + goyang(t, 1), 0.4], hadir(t, rs + 0.2, s1)); taruh(kr, [-4.3, 4.75 + Math.sin(t * 9) * 0.08, 0.7], hadir(t, rs + 0.4, s1));
    ketik(T, t, kt, 10, 13); taruh(T, [3.35, 3.55, 0.3], hadir(t, kt - 0.3, s2)); taruh(km, [3.35, 2.1 + goyang(t), 0.4], hadir(t, pl + 0.2, s2)); taruh(ct, [1.0, 4.0, 0.7], 0.75 * hadir(t, pl + 0.2, s2));
    taruh(G, [campur(1.6, 1.3, j), 0, 0.2], campur(1.35, 0.95, j) * hadir(t, gt)); G.userData.atur(t, { lihat: [-0.3, 0], kanan: 2.2 + Math.sin(t * 8) * 0.25 * (1 - j), jepret: kedap(t, K.W(2, 'Git') + 0.35) });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
    O.lencana('Kok bisa santai?', LX, LY, hadir(t, s1 + 0.2, kt)); O.lencana('Namanya Git', LX, LY, hadir(t, K.W(2, 'Git') - 0.1, judul));
    if (t > judul) O.judulBesar(['Apa itu Git?'], 'KENAPA PROGRAMMER TIDAK TAKUT SALAH', 1180, 220, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. final ----------
function final(K) {
  const scene = panggung(LATAR.final);
  const orang = tokoh(), B = [['final', BIRU], ['final_revisi', JINGGA], ['final_banget', MERAH]].map(([q, w]) => berkas(q, w, 1.95)), X = [['final_v2', TOSKA], ['fix_final', UNGU], ['final_asli', HIJAU], ['final_fix2', ABU], ['jangan_dihapus', MERAH]].map(([q, w]) => berkas(q, w, 1.95)), tb = label('Yang terbaru?', 2.8, MERAH, 0.4), bd = label('Apa bedanya?', 2.8, UNGU, 0.4),
    F = Array.from({ length: 60 }, (_, i) => kotak(0.34, 0.44, 0.1, ['#ffffff', '#ffe3a3', '#cfe3ff', '#d5f5e4'][i % 4], [0, 0, 0], 0.04)), tim = [['#2fa66f', '#22232e', false], ['#c25fa8', '#4a332a', true], ['#e08a2f', '#74503f', false]].map(([jaket, rambut, panjang]) => tokoh({ jaket, rambut, rambut2: rambut, kacamata: false, kumis: false, panjang })),
    L = tokoh({ jaket: '#2a3963', rambut: '#8a5a3a', rambut2: '#a8713a', kumis: false }), nl = label('Linus Torvalds', 2.7, TINTA, 0.36), th = label('2005', 1.7, MERAH, 0.56), G = siGit(), hr = papan(2.6, 1.05, [['± 10 hari', 0.46, JINGGA], ['sampai bisa dipakai', 0.23, ABU]]);
  scene.add(orang, ...B, ...X, tb, bd, ...F, ...tim, L, nl, th, G, hr);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), w0 = [K.S(0) + 0.25, K.W(0, 'Skripsi final revisi'), K.W(0, 'Skripsi final banget')], tr = K.W(1, 'mana') - 0.1, be = K.W(1, 'apa bedanya') - 0.1, rb = K.W(2, 'filenya') - 0.1, or = K.W(2, 'yang mengubah') - 0.1, gt = K.W(3, 'membuat') - 0.1, hh = K.W(3, 'Sekitar') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > s1 && t < s2 ? 'pikir' : 'tunjuk', kejut: t > w0[2] && t < s2 ? 0.6 : 0 });
    B.forEach((o, i) => { const k = halus(maju(t, s1 + 0.1, 0.6)); taruh(o, [campur(-1.2 + i * 2.5, -1.1 + i * 1.75, k), campur(2.6, 3.8, k) + goyang(t, i), 0.3], campur(1.15, 0.82, k) * hadir(t, w0[i] - 0.15, s2)); o.userData.atur(t, [Math.sin(t + i) * 0.5, 0], t > tr ? 1 : 0); });
    X.forEach((o, i) => { taruh(o, [i < 2 ? 4.15 : -1.1 + (i - 2) * 1.75, (i ? 1.98 : 3.8) + goyang(t, i), 0.3], 0.82 * hadir(t, s1 + 0.35 + i * 0.25, s2)); o.userData.atur(t, [Math.sin(t + i * 2) * 0.6, 0], t > tr ? 1 : 0); });
    taruh(tb, [0.0, 0.98 + goyang(t), 0.9], 0.88 * hadir(t, tr, s2)); tb.rotation.z = 0.05; taruh(bd, [3.1, 0.98 + goyang(t, 1), 0.9], 0.88 * hadir(t, be, s2)); bd.rotation.z = -0.05;
    F.forEach((o, i) => { taruh(o, [-1.3 + (i % 15) * 0.42, 2.95 + Math.floor(i / 15) * 0.52 + goyang(t, i, 0.03), 0], hadir(t, (i < 30 ? s2 : rb) + i * 0.025, s3)); });
    tim.forEach((o, i) => { taruh(o, [-0.5 + i * 2.1, 0, 0.7], 0.62 * hadir(t, or + i * 0.18, s3)); o.userData.atur(t + i, { kiri: 'atas', kanan: i % 2 ? 'atas' : 'jelas', lihat: [0, 0.5], senyum: true }); });
    taruh(L, [-0.4, 0, 0.3], 0.82 * hadir(t, s3)); L.userData.atur(t + 0.5, { kanan: t > gt ? 'tunjuk' : 'jelas', lihat: [t > gt ? 0.6 : 0, 0], senyum: true }); taruh(nl, [-0.4, 0.98, 1.25], 0.9 * hadir(t, K.W(3, 'Linus') - 0.1)); taruh(th, [-0.4, 4.4 + goyang(t), 0.3], 0.7 * hadir(t, K.W(3, '2005') - 0.1));
    taruh(G, [3.1, 0, 0.3], 1.08 * hadir(t, gt)); G.userData.atur(t, { lihat: [-0.6, 0], kiri: 1.6, kanan: 1.6 }); taruh(hr, [3.1, 3.75 + goyang(t, 1), 0.3], hadir(t, hh));
    kamBiasa(c, t, K);
    O.lencana('Kenal file ini?', LX, LY, hadir(t, K.S(0) + 0.2, s1 - 0.1)); O.lencana('Makin banyak, makin bingung', LX, LY, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Ribuan file, banyak orang', LX, LY, hadir(t, rb, s3 - 0.1)); O.lencana('Lahirlah Git', LX, LY, hadir(t, gt));
  } };
}

// ---------- 2. foto ----------
function potret(K) {
  const scene = panggung(LATAR.foto);
  const orang = tokoh(), G = siGit(), P = ['Menu', 'Harga', 'Logo'].map((q, i) => berkas(q, [BIRU, JINGGA, UNGU][i], 1.5)), F0 = foto('Proyekmu', '7f3a9c'),
    D = papanUbah(5.6, 3.2, (x, a, b, k) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); kotakBulat(x, 0, 0, a, 130, 20, BIRU); tulis(x, 'commit 7f3a9c', a / 2, 70, 72, '#ffffff'); [['Siapa', 'Pangestu'], ['Kapan', 'Senin, 09.12'], ['Pesan', 'Tambah kopi susu']].forEach(([p, q], i) => { if (k <= i) return; const y = 225 + i * 150; kotakBulat(x, 40, y - 58, a - 80, 116, 20, ['#e6edfa', '#fff0c9', '#e2f5ea'][i]); tulis(x, p, 80, y + 4, 64, ABU, 'left', 800); tulis(x, q, 340, y + 4, 68, TINTA, 'left', 900, a - 420); }); }, 0),
    A = [0, 1].map((n) => foto(n ? 'Foto baru' : 'Foto lama', n ? 'b21e04' : '7f3a9c', { w: 2.2, h: 2.8, ubah: n ? 1 : -1, warna: n ? HIJAU : BIRU })), pn = [0, 2].map((i) => { const y = 1.0 - i * 0.49, o = grup(kotak(1.75, 0.09, 0.09, MERAH, [0, 0, 0], 0.03), taruh(tabung(0.005, 0.17, 0.32, MERAH, [0, 0, 0], 16), [-0.95, 0, 0])); o.children[1].rotation.z = Math.PI / 2; o.userData.y = y; return o; }), sm = label('cukup ditunjuk', 2.5, MERAH, 0.34), br = label('baru', 1.1, '#8a5a00', 0.34),
    AL = ['Hari 1', 'Hari 2', 'Hari 3', 'Hari 4', 'Hari ini'].map((q, i) => foto(q, ['7f3a9c', 'b21e04', '93dc5f', '0ae7b8', 'e54c21'][i], { ubah: [0, 1, 2, 0, 1][i], w: 1.3, h: 1.7, warna: i === 4 ? HIJAU : BIRU })), tali = kotak(6.9, 0.08, 0.08, '#8a5a2b', [0, 0, 0], 0.03);
  scene.add(orang, G, ...P, F0, D, ...A, ...pn, sm, br, ...AL, tali);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), jp = K.W(0, 'dipotret') + 0.1, td = K.W(2, 'Tidak.') - 0.1, tj = K.W(2, 'cukup') - 0.1, isi = ['siapa', 'kapan', 'pesan'].map((q) => K.W(1, q) - 0.1);
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    const g3 = t > s3 - 0.2; taruh(G, [g3 ? 1.35 : 3.7, 0, g3 ? 0.6 : 0.2], (g3 ? 0.72 : 1.05) * (g3 ? hadir(t, s3) : hadir(t, K.mulai + 0.1, s1)), g3 ? 0 : -0.45); G.userData.atur(t, { lihat: g3 ? [Math.sin(t) * 0.6, 0.6] : [-0.6, 0], jepret: kedap(t, jp), kiri: g3 ? 2.3 : 0.6, kanan: g3 ? 2.3 : 0.3 });
    P.forEach((o, i) => { taruh(o, [[-1.35, 0.4, -0.45][i], [3.5, 3.5, 1.65][i] + goyang(t, i), 0.2], 0.88 * hadir(t, K.mulai + 0.2 + i * 0.12, jp + 0.5)); o.userData.atur(t, [0.5, 0]); });
    const q0 = (t - jp - 0.1) / 0.6; taruh(F0, lompat([3.4, 1.6, 0.9], [-0.4, 2.75, 0.4], 1, q0), campur(0.3, 1.3, jepit(q0)) * hadir(t, jp + 0.1, s1)); F0.rotation.z = Math.sin(jepit(q0) * Math.PI) * 0.4;
    D.userData.layar(isi.filter((a) => t > a).length); taruh(D, [1.45, 2.8 + goyang(t, 0, 0.03), 0], 1.04 * hadir(t, s1, s2));
    A.forEach((o, i) => taruh(o, [i ? 3.5 : -0.5, 2.95 + goyang(t, 0, 0.03), 0.1], hadir(t, i ? s2 + 0.3 : s2, s3))); pn.forEach((o, i) => taruh(o, [1.5, 2.95 + o.userData.y + goyang(t, 0, 0.03), 0.3], hadir(t, tj + i * 0.2, s3))); taruh(sm, [1.5, 1.2 + goyang(t, 1), 0.5], hadir(t, tj + 0.4, s3)); taruh(br, [3.5, 1.15, 0.5], hadir(t, td, s3));
    AL.forEach((o, i) => { taruh(o, [-1.45 + i * 1.45, 3.4, 0.1], 0.95 * hadir(t, s3 + 0.15 + i * 0.25)); o.rotation.z = Math.sin(t * 1.6 + i) * 0.04; }); taruh(tali, [1.45, 4.36, 0], hadir(t, s3));
    kamBiasa(c, t, K);
    O.lencana('Git itu seperti kamera', LX, LY, hadir(t, K.S(0) + 0.2, s1 - 0.1)); O.lencana('Satu foto = satu commit', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Hemat tempat', LX, LY, hadir(t, td, s3 - 0.1)); O.lencana('Album perjalanan proyek', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 3. sidik ----------
function sidik(K) {
  const scene = panggung(LATAR.sidik);
  const KD = ['7f3a9c', 'b21e04', '93dc5f'], orang = tokoh(), F = foto('Tambah kopi', KD[0], { w: 2.3, h: 2.9, ubah: 0 }),
    J = papanUbah(2.5, 2.9, (x, a, b, k) => { x.fillStyle = '#e4f8f9'; x.fillRect(0, 0, a, b); x.lineCap = 'round'; x.lineWidth = 15; x.strokeStyle = TOSKA; for (let i = 0; i < 7; i++) { x.beginPath(); x.ellipse(a / 2, 290 + i * 6, 28 + i * 27, 38 + i * 32, 0, Math.PI * (0.88 + acak(i) * 0.1), Math.PI * (0.88 + (1.24 + acak(i + 9) * 0.14) * k)); x.stroke(); } kotakBulat(x, 40, b - 132, a - 80, 104, 20, TINTA); tulis(x, KD[0].slice(0, Math.round(k * 6)), a / 2, b - 76, 72, '#ffffff'); }, 0),
    R = ['Tambah kopi', 'Ubah harga', 'Ganti logo'].map((q, i) => foto(q, KD[i], { w: 1.65, h: 2.1, ubah: i })), sb = KD.slice(0, 2).map((q) => papan(1.75, 0.72, [['sebelumnya', 0.2, ABU], [q, 0.28, BIRU]])), H = [0, 1].map(rantai), M = tokoh({ jaket: '#2b2d3a', rambut: '#22232e', rambut2: '#3a3c4a', kacamata: false }), tp = kotak(1.95, 0.4, 0.12, '#15171f', [0, 0, 0], 0.05), x1 = silang(), bd = label('kode beda!', 2.0, MERAH, 0.38), G = siGit(), ms = label('Ketahuan!', 2.4, MERAH, 0.46);
  scene.add(orang, F, J, ...R, ...sb, ...H, M, x1, bd, G, ms); M.userData.kepala.add(tp); tp.position.set(0, 0.95, 0.86); tp.visible = false;
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), kd = K.W(0, 'dihitung') - 0.1, ct = K.W(1, 'kode') - 0.1, rt = K.W(1, 'tersambung') - 0.1, ub = K.W(2, 'mengubah') + 0.2, kb = K.W(2, 'kodenya') - 0.1, pt = K.W(2, 'rantainya') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > pt && t < s3 ? 0.8 : 0, senyum: t > s3 });
    taruh(F, [-0.35, 2.8 + goyang(t), 0.1], 1.02 * hadir(t, K.mulai + 0.1, s1)); J.userData.layar(+halus(maju(t, kd, 1.6)).toFixed(2)); taruh(J, [3.2, 2.8 + goyang(t, 1), 0.1], 1.02 * hadir(t, K.W(0, 'kode') - 0.1, s1));
    const g = halus(maju(t, s2, 0.6)), putus = t > pt;
    R.forEach((o, i) => { if (!i) o.userData.layar(t > kb ? { kode: 'c80d6e', warna: MERAH, ubah: 0, judul: 'Tambah teh' } : t > ub ? { ubah: 0, judul: 'Tambah teh' } : { ubah: 0 }); taruh(o, [-1.0 + i * 2.5, 3.2 + goyang(t, 0, 0.03), 0.1], hadir(t, s1 + i * 0.25, t > s3 - 1 ? 1e9 : 1e9)); });
    sb.forEach((o, i) => taruh(o, [1.5 + i * 2.5, 1.7 + goyang(t, 0, 0.03), 0.2], hadir(t, ct + i * 0.3)));
    H.forEach((o, i) => { taruh(o, [0.25 + i * 2.5, 3.2, 0.25], 1.0 * hadir(t, rt + i * 0.25)); o.rotation.z = putus && !i ? Math.sin(t * 24) * 0.12 * (t < s3 ? 1 : 0) : 0; }); taruh(x1, [0.25, 3.2, 0.55], 0.62 * hadir(t, pt + 0.1));
    tp.visible = true; taruh(M, [-1.0, -0.05 - (1 - g) * 1.5, 1.7], 0.5 * hadir(t, s2, s3), 0.0); M.userData.atur(t, { kiri: 'atas', kanan: 'atas', lihat: [Math.sin(t * 3) * 0.7, 0] });
    taruh(bd, [-1.0, 4.6 + goyang(t), 0.4], 0.62 * hadir(t, kb + 0.2)); taruh(G, [3.95, 0, 1.6], 0.55 * hadir(t, s3)); G.userData.atur(t, { lihat: [-0.7, 0.4], kiri: 1.7, kanan: 0.4 }); taruh(ms, [0.9, 0.98 + goyang(t), 1.2], 0.9 * hadir(t, K.W(3, 'ketahuan') - 0.1));
    kamBiasa(c, t, K);
    O.lencana('Kode dari isinya', LX, LY, hadir(t, kd, s1 - 0.1)); O.lencana('Tersambung seperti rantai', LX, LY, hadir(t, rt, s2 - 0.1)); O.lencana('Diubah? Kodenya beda', LX, LY, hadir(t, kb + 0.1, s3 - 0.1)); O.lencana('Sulit diubah diam-diam', LX, LY, hadir(t, s3 + 0.1));
  } };
}

// ---------- 4. balik ----------
function balik(K) {
  const scene = panggung(LATAR.balik);
  const orang = tokoh(), W = warung(), wd = label('Rp0?!', 1.9, MERAH, 0.56), pb = tokoh({ jaket: '#e08a2f', rambut: '#22232e', rambut2: '#3a3c4a', kacamata: false, kumis: false }), gr = label('Gratis, nih!', 2.2, HIJAU, 0.36), T1 = terminal('git restore menu', 4.4), T2 = terminal('git revert e54c21', 4.4), FL = foto('Foto terakhir', '0ae7b8', { w: 1.8, h: 2.25 }), c1 = centang(),
    R = [['Rp8.000', '0ae7b8', BIRU], ['Rp0', 'e54c21', MERAH], ['Rp8.000 lagi', '3bd915', HIJAU]].map(([q, k, w], i) => foto(q, k, { w: 1.65, h: 2.1, ubah: i ? 1 : -1, warna: w })), H = [0, 1].map(rantai), lb = [['salah', MERAH], ['kebalikannya', HIJAU]].map(([q, w], i) => label(q, i ? 2.3 : 1.4, w, 0.33)), G = siGit(), tc = label('tetap tercatat', 2.3, ABU, 0.32);
  scene.add(orang, W, wd, pb, gr, T1, T2, FL, c1, ...R, ...H, ...lb, G, tc);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), nol = K.W(0, 'nol') - 0.2, pr = K.W(1, 'Perintah') - 0.1, kb = K.W(1, 'mengembalikan') + 0.2, pk = K.W(2, 'Pakai') - 0.1, br = K.W(2, 'membuat') - 0.1, kl = K.W(2, 'kebalikan') - 0.1, tt = K.W(3, 'Tetap') - 0.1, bt = K.W(3, 'sudah') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > nol && t < s1 ? 1 : 0, kanan: t > pr && t < s2 ? 'depan' : 'tunjuk', senyum: t > kb });
    const k = halus(maju(t, s1 - 0.1, 0.5)); W.userData.layar({ h: t > nol && t < kb ? 'Rp0' : 'Rp8.000' }); taruh(W, [campur(0.6, -0.5, k), 2.4 + goyang(t), 0.2], 1.0 * hadir(t, K.mulai + 0.1, s2)); taruh(wd, [0.6, 4.5 + goyang(t, 1), 0.5], 0.62 * hadir(t, nol + 0.1, s1));
    taruh(pb, [3.7, 0, 0.5], 0.78 * hadir(t, nol + 0.3, s1), -0.3); pb.userData.atur(t, { kiri: 'atas', kanan: 'atas', senyum: true, lihat: [-0.6, 0], kejut: 0.4 }); taruh(gr, [3.7, 4.3 + goyang(t, 2), 0.3], 0.9 * hadir(t, nol + 0.6, s1));
    ketik(T1, t, pr + 0.2, 16); taruh(T1, [3.0, 4.0, 0.2], 0.92 * hadir(t, pr, s2)); taruh(FL, lompat([3.0, 2.0, 0.4], [3.0, 2.0, 0.4], 0, 0), 0.95 * hadir(t, s1 + 0.2, s2)); taruh(c1, [0.75, 4.1, 0.6], 0.72 * hadir(t, kb + 0.1, s2));
    ketik(T2, t, pk + 0.2, 17, 13); taruh(T2, [1.5, 4.45, 0.1], 0.74 * hadir(t, pk, s3)); const tr = halus(maju(t, s3 - 0.1, 0.5));
    R.forEach((o, i) => { taruh(o, [-1.0 + i * 2.5, campur(2.75, 3.4, tr) + goyang(t, 0, 0.03), 0.1], hadir(t, i < 2 ? s2 + i * 0.2 : br)); }); H.forEach((o, i) => taruh(o, [0.25 + i * 2.5, campur(2.75, 3.4, tr), 0.25], hadir(t, i ? br + 0.3 : s2 + 0.4)));
    lb.forEach((o, i) => taruh(o, [1.5 + i * 2.5, campur(1.25, 1.95, tr) + goyang(t, i), 0.4], 0.95 * hadir(t, i ? kl : s2 + 0.5, i ? bt : tt))); taruh(tc, [1.5, 1.95 + goyang(t), 0.4], 0.95 * hadir(t, tt)); taruh(c1, t < s2 ? [0.75, 4.1, 0.6] : [4.85, 4.45, 0.5], 0.72 * (t < s2 ? hadir(t, kb + 0.1, s2) : hadir(t, bt)));
    taruh(G, [-0.9, 0, 1.4], 0.6 * hadir(t, s3 + 0.1)); G.userData.atur(t, { lihat: [0.6, 0.5], kanan: 2.1, kiri: 0.5 });
    kamBiasa(c, t, K);
    O.lencana('Harga kopi jadi nol', LX, LY, hadir(t, nol, s1 - 0.1)); O.lencana('Belum di-commit: git restore', LX, LY, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('Sudah di-commit: git revert', LX, LY, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('Salahnya tetap tercatat', LX, LY, hadir(t, s3 + 0.1));
  } };
}

// ---------- 5. cabang ----------
function cabang(K) {
  const scene = panggung(LATAR.cabang);
  const YU = 1.35, YS = 3.05, orang = tokoh(), utama = rel([[-2.0, YU], [0, YU], [2, YU], [5.6, YU]]), JL = [[-1.0, YU], [-0.4, YU + 0.35], [0.4, YS - 0.35], [1.0, YS], [2.2, YS]], samping = rel(JL, JINGGA), sambung = rel([[2.2, YS], [2.9, YS - 0.35], [3.7, YU + 0.35], [4.3, YU]], JINGGA), ka = kereta('#5b9bf0', 'utama'), kb = kereta('#ff9a5c', 'ide aneh'), bm = kotak(0.2, 0.8, 0.9, MERAH, [0, 0, 0], 0.05), x1 = silang(), ct = centang(), nb = label('branch', 1.8, JINGGA, 0.44), nm = label('merge', 1.7, HIJAU, 0.42), ide = papan(2.6, 1.2, [['Kopi rasa', 0.36, TINTA], ['rendang?', 0.42, MERAH]]),
    KF = papanUbah(5.6, 2.9, (x, a, b, k) => { x.fillStyle = MALAM; x.fillRect(0, 0, a, b); [['Budi', 'harga = Rp8.000', '#2f5d9b'], ['Sari', 'harga = Rp9.000', '#a04c18']].forEach(([p, q, w], i) => { const y = 40 + i * 180; kotakBulat(x, 36, y, a - 72, 150, 20, w); tulis(x, p, 70, y + 78, 58, '#ffe08a', 'left', 800); tulis(x, q, 270, y + 78, 72, '#ffffff', 'left', 900, a - 340); }); tulis(x, k ? 'Pilih yang mana?' : '...', a / 2, b - 88, 80, '#ffffff'); }, 0, MALAM), G = siGit();
  scene.add(orang, utama, samping, sambung, ka, kb, bm, x1, ct, nb, nm, ide, KF, G);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), br = K.W(0, 'Buat') - 0.1, nbr = K.W(0, 'Namanya') - 0.1, sp = K.W(1, 'sementara') - 0.1, tg = K.W(2, 'tinggalkan') - 0.1, mg = K.W(3, 'gabungkan') - 0.1, dua = K.W(3, 'Kalau dua') - 0.1, pl = K.W(3, 'minta') - 0.1;
  // posisi kereta samping sepanjang cabang, q 0..1 naik ke atas, 1..2 turun kembali
  const jalur = (q) => { const T = [...JL, [2.9, YS - 0.35], [3.7, YU + 0.35], [4.3, YU]], n = q * 4, i = Math.min(T.length - 2, Math.floor(n)), f = Math.min(1, n - i), [a, b] = [T[i], T[i + 1]]; return [campur(a[0], b[0], f), campur(a[1], b[1], f), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > dua ? 'pikir' : 'tunjuk', senyum: t > mg && t < dua });
    const ak = dua + 0.25, sel = t < s3 - 0.1, gg = halus(maju(t, mg, 1.1));
    taruh(utama, [0, 0, 0], hadir(t, K.mulai + 0.05, ak)); taruh(samping, [0, 0, -0.45], hadir(t, br, ak)); taruh(sambung, [0, 0, -0.45], hadir(t, mg - 0.2, ak));
    const pu = t < s1 ? -1.2 + 0 * t : t < s3 ? campur(-1.2, 4.6, halus(maju(t, s1 + 0.1, 3.4))) : -0.6 + gg * 2.1; ka.userData.nama.visible = true; taruh(ka, [pu, YU + 0.05, 0.05], 0.88 * (t < s3 ? hadir(t, K.mulai + 0.15, s3) : hadir(t, s3, ak))); ka.userData.atur(t);
    const q = t < s3 - 0.1 ? campur(0.4, 0.9, halus(maju(t, sp, 1.6))) : campur(0.9, 1.75, gg), [px, py, r] = jalur(q); taruh(kb, [px, py + 0.05, -0.4], 0.88 * hadir(t, sp - 0.4, ak)); kb.rotation.z = r; kb.userData.atur(t, t > s2 && sel ? 1 : 0);
    taruh(ide, [3.8, 4.0 + goyang(t), 0.2], hadir(t, K.S(0) + 0.1, sp - 0.2)); taruh(nb, [0.6, 4.3 + goyang(t, 1), 0.3], hadir(t, nbr, sp - 0.4));
    taruh(bm, [2.75, YS + 0.45, 0], hadir(t, s2, s3)); taruh(x1, [3.6, YS + 0.6, 0.3], 0.75 * hadir(t, tg, s3)); taruh(ct, [3.35, YU + 0.7, 0.5], 0.62 * hadir(t, K.W(2, 'tidak') - 0.1, s3)); taruh(nm, [3.2, 4.3 + goyang(t), 0.3], hadir(t, K.W(3, 'Namanya') - 0.1, ak));
    KF.userData.layar(t > pl ? 1 : 0); taruh(KF, [0.95, 3.0 + goyang(t, 0, 0.03), 0], 0.95 * hadir(t, dua + 0.25)); taruh(G, [4.45, 0, 1.0], 0.66 * hadir(t, dua + 0.2), -0.35); G.userData.atur(t, { lihat: [-0.6, 0.2], cemas: 1, kiri: 1.8, kanan: 1.8 });
    kamBiasa(c, t, K);
    O.lencana('Buat jalur sendiri', LX, LY, hadir(t, br, s1 - 0.1)); O.lencana('Dua jalur, tidak tabrakan', LX, LY, hadir(t, sp, s2 - 0.1)); O.lencana('Gagal? Tinggalkan saja', LX, LY, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('Berhasil? Gabungkan', LX, LY, hadir(t, s3 + 0.1, dua - 0.1)); O.lencana('Bentrok? Manusia memilih', LX, LY, hadir(t, dua + 0.1));
  } };
}

// ---------- 6. biang ----------
function biang(K) {
  const scene = panggung(LATAR.biang);
  const orang = tokoh(), W = [0, 1].map(warung), nw = [['Bulan lalu', HIJAU], ['Hari ini', MERAH]].map(([q, w]) => label(q, 2.0, w, 0.36)), pn = grup(kotak(1.2, 0.2, 0.2, ABU, [0, 0, 0], 0.05), taruh(tabung(0.01, 0.3, 0.5, ABU, [0, 0, 0], 20), [0.75, 0, 0])), kc = kaca(), G = siGit(), sb = label('1.000 commit', 3.0, TINTA, 0.46), bs = label('Rusak', 1.5, MERAH, 0.38), bk = label('Baik', 1.4, HIJAU, 0.38), tg = label('?', 0.95, MERAH, 0.6);
  pn.children[1].rotation.z = -Math.PI / 2;
  // 40 x 25 = 1.000 petak commit; biang = petak pelaku; rentang menyempit setiap langkah
  const BIANG = 636, LANG = []; { let a = 0, b = 1000; while (b - a > 1) { const m = (a + b) >> 1; LANG.push([a, b, m, BIANG >= m]); if (BIANG >= m) a = m; else b = m; } LANG.push([a, b, a, false]); }
  const P = papanUbah(6.4, 3.0, (x, a, b, s) => { const [n, cek] = s ?? [0, 0], [lo, hi, m] = LANG[Math.min(n, LANG.length - 1)], u = a / 40; x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); for (let i = 0; i < 1000; i++) { const p = i % 40, q = Math.floor(i / 40), on = i >= lo && i < hi; x.fillStyle = on ? (n >= LANG.length - 1 ? MERAH : '#6fa8f5') : '#e3e7f0'; x.fillRect(p * u + 3, q * (b / 25) + 3, u - 6, b / 25 - 6); } if (cek || n >= LANG.length - 1) { x.fillStyle = MERAH; x.strokeStyle = MERAH; const p = m % 40, q = Math.floor(m / 40); x.lineWidth = 9; x.strokeRect(p * u - 12, q * (b / 25) - 12, u + 24, b / 25 + 24); } }, null);
  const hit = papanUbah(2.9, 0.85, (x, a, b, n) => { x.fillStyle = TINTA; x.fillRect(0, 0, a, b); tulis(x, `Cek ke-${n}`, a / 2, b / 2 + 4, 92, KUNING); }, 1, TINTA), sisa = papanUbah(2.9, 0.85, (x, a, b, n) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); tulis(x, `Sisa ${n}`, a / 2, b / 2 + 4, 92, BIRU, 'center', 900, a - 30); }, 1000), dp = label('Ketemu!', 2.1, MERAH, 0.48);
  scene.add(orang, ...W, ...nw, pn, kc, G, sb, bs, bk, tg, P, hit, sisa, dp);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), hr = K.W(0, 'hari') - 0.1, bl = K.W(0, 'padahal') - 0.1, th = K.W(2, 'tengah') - 0.1, ru = K.W(2, 'Rusak') - 0.1, ba = K.W(2, 'atau') - 0.1, cr = K.W(2, 'Separuhnya') + 0.2, akhir = K.W(3, 'sepuluh') + 0.2;
  const N = LANG.length - 1, jarak = (akhir - s3 - 0.1) / (N - 1);
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > s1 && t < s2 ? 'pikir' : 'tunjuk', senyum: t > akhir });
    W.forEach((o, i) => { o.userData.layar({ mati: i }); const a = i ? hr : bl; taruh(o, [i ? 3.6 : -0.7, 2.75 + goyang(t, i), 0.1], 0.92 * hadir(t, a, s1)); taruh(nw[i], [i ? 3.6 : -0.7, 0.98, 0.5], 0.95 * hadir(t, a + 0.1, s1)); }); taruh(pn, [1.35, 2.75, 0.2], hadir(t, bl + 0.4, s1));
    const n = t < cr ? 0 : t < s3 ? 1 : Math.min(N, 1 + Math.floor((t - s3 - 0.1) / jarak + 1e-6)), [lo, hi, m] = LANG[n];
    P.userData.layar([Math.max(0, n), t > th && t < cr ? 1 : 0]); taruh(P, [1.45, 2.5, 0], 0.98 * hadir(t, s1));
    taruh(sb, [1.45, 4.42 + goyang(t), 0.3], 0.7 * hadir(t, s1 + 0.2, s2)); taruh(tg, [1.45 + Math.sin(t * 1.4) * 2, 2.8 + Math.cos(t * 1.9) * 0.6, 0.5], 0.85 * hadir(t, K.W(1, 'Mana') - 0.1, s2));
    taruh(hit, [0.0, 4.42, 0.2], 0.68 * hadir(t, th)); hit.userData.layar(Math.max(1, Math.min(N, t < s3 ? 1 : n + (n < N ? 1 : 0)))); taruh(sisa, [2.9, 4.42, 0.2], 0.68 * hadir(t, cr)); sisa.userData.layar(hi - lo);
    const [mx, my] = [m % 40, Math.floor(m / 40)], kx = 1.45 + (-3.2 + (mx + 0.5) * 0.16) * 0.98, ky = 2.5 + (1.5 - (my + 0.5) * 0.12) * 0.98; taruh(kc, [kx, ky, 0.5], 0.62 * (t < s3 ? hadir(t, th, cr) : hadir(t, s3)));
    taruh(bs, [0.2, 2.0 + goyang(t), 0.7], hadir(t, ru, cr)); taruh(bk, [2.7, 2.0 + goyang(t, 1), 0.7], hadir(t, ba, cr)); taruh(dp, [2.9, 1.55 + goyang(t), 0.8], hadir(t, akhir)); if (t < s1) taruh(G, [1.5, 0, 0.3], 1.15 * hadir(t, K.mulai + 0.1, hr), 0); else taruh(G, [4.35, 0, 1.4], 0.5 * hadir(t, s2), -0.3); G.userData.atur(t, { lihat: [-0.6, 0.5], kiri: 1.9, kanan: t > akhir ? 2.3 : 0.4 });
    kamBiasa(c, t, K);
    O.lencana('Kapan mulai rusak?', LX, LY, hadir(t, hr, s1 - 0.1)); O.lencana('Pelakunya satu dari seribu', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('git bisect: belah dua terus', LX, LY, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('Seribu commit, 10 kali cek', LX, LY, hadir(t, s3 + 0.1));
  } };
}

// ---------- 7. batas ----------
function batas(K) {
  const scene = panggung(LATAR.batas);
  const no = ['1', '2', '3'].map((q) => label(q, 0.85, '#8f1f4b', 0.56)), orang = tokoh(), AB = ['Hari 1', 'Hari 2'].map((q, i) => foto(q, ['7f3a9c', 'b21e04'][i], { w: 1.5, h: 1.95 })), B = berkas('belum commit', MERAH, 2.0), am = label('aman', 1.4, HIJAU, 0.36), hl = label('bisa hilang', 2.0, MERAH, 0.36), DB = Array.from({ length: 14 }, (_, i) => kotak(0.18, 0.18, 0.1, i % 2 ? '#ffffff' : GRIS, [0, 0, 0], 0.03)),
    L = laptop(), LF = foto('Album', '0ae7b8', { w: 1.3, h: 1.65 }), SL = foto('Salinan', '0ae7b8', { w: 1.3, h: 1.65, warna: HIJAU }), x1 = silang(), A = awan('GitHub'), G = siGit(), al = label('alatnya', 1.8, JINGGA, 0.42), tp = label('tempat menyimpan', 3.1, TINTA, 0.36), bd = label('beda!', 1.4, MERAH, 0.44),
    F1 = [0, 1].map((n) => papanUbah(2.4, 2.9, (x, a, b) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); kotakBulat(x, 18, 18, a - 36, 340, 16, n ? '#e6edfa' : '#fff0c9'); if (n) { tulis(x, '(sudah', a / 2, 150, 70, ABU); tulis(x, 'dihapus)', a / 2, 230, 70, ABU); } else { tulis(x, 'password =', a / 2, 140, 66, TINTA, 'center', 900, a - 60); tulis(x, 'kopi123', a / 2, 230, 88, MERAH); } tulis(x, n ? 'Besok' : 'Hari ini', a / 2, 430, 74, TINTA); kotakBulat(x, 60, 480, a - 120, 74, 18, n ? HIJAU : BIRU); tulis(x, n ? 'b21e04' : '7f3a9c', a / 2, 520, 54, '#ffffff'); }, 0)), rt = rantai(), ms = label('Masih ada!', 2.6, MERAH, 0.44);
  scene.add(orang, ...no, ...AB, B, am, hl, ...DB, L, LF, SL, x1, A, G, al, tp, bd, ...F1, rt, ms);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), pb = K.W(0, 'Perubahan') - 0.1, il = K.W(0, 'hilang') - 0.1, ru = K.W(1, 'Kalau') + 0.4, kr = K.W(1, 'kirim') - 0.1, at = K.W(2, 'alatnya') - 0.1, tm = K.W(2, 'GitHub salah') - 0.1, hp = K.W(3, 'Dihapus') - 0.1, ma = K.W(3, 'masih') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: (t > ru && t < kr) || t > ma ? 0.8 : 0 });
    no.forEach((o, i) => taruh(o, [-1.75, 4.45 + goyang(t), 0.5], hadir(t, [K.S(0), s1, s3][i] - 0.05, [s1, s2, 1e9][i])));
    AB.forEach((o, i) => taruh(o, [-0.6 + i * 1.75, 2.85 + goyang(t, i), 0.1], hadir(t, K.S(0) + 0.1 + i * 0.2, s1))); taruh(am, [0.28, 1.35, 0.4], hadir(t, K.S(0) + 0.6, s1));
    const hi = halus(maju(t, il, 0.9)); taruh(B, [3.75, 2.85 + goyang(t, 2), 0.1], 1.12 * (1 - hi) * hadir(t, pb, s1)); B.userData.atur(t, [-0.5, 0], 1); taruh(hl, [3.75, 1.35, 0.5], hadir(t, il, s1)); DB.forEach((o, i) => { taruh(o, [3.75 + (acak(i) - 0.5) * (1 + hi * 2.4), 2.9 + (acak(i + 30) - 0.5) * 1.8 + hi * 1.0, 0.3], t < s1 && t > il ? Math.sin(hi * Math.PI) * 1.3 : 0); o.rotation.z = t * 2 + i; });
    const mt = t > ru; taruh(L, [0.4, 0.55, 0.1], 1.12 * hadir(t, s1, s2)); L.rotation.z = mt ? -0.09 + (t < ru + 0.5 ? Math.sin(t * 45) * 0.03 : 0) : 0; taruh(LF, [0.4, 2.1, 0.32], 0.98 * hadir(t, s1 + 0.2, ru + 0.3)); taruh(x1, [0.4, 2.1, 0.5], 1.1 * hadir(t, ru + 0.2, s2));
    const q = (t - kr) / 0.9; taruh(SL, lompat([0.6, 2.3, 0.8], [3.75, 2.05, 0.8], 1.2, q), 0.85 * hadir(t, kr, s2));
    const p2 = halus(maju(t, s2 - 0.1, 0.5)); taruh(A, [3.6, campur(3.75, 3.1, p2) + goyang(t), 0], campur(0.92, 1.15, p2) * hadir(t, kr - 0.4, s3)); taruh(G, [-0.1, 0.45, 0.3], 1.1 * hadir(t, s2, s3)); G.userData.atur(t, { lihat: [0.5, 0], kanan: 1.3 });
    taruh(al, [-0.1, 4.25 + goyang(t), 0.4], hadir(t, at, s3)); taruh(tp, [3.75, 1.35 + goyang(t, 1), 0.5], hadir(t, tm, s3)); taruh(bd, [1.75, 4.35 + goyang(t, 2), 0.6], hadir(t, K.W(2, 'beda') - 0.1, at));
    F1.forEach((o, i) => taruh(o, [i ? 3.35 : -0.15, 2.95 + goyang(t, i, 0.03), 0.1], hadir(t, i ? hp : s3 + 0.1))); taruh(rt, [1.6, 2.95, 0.2], 1.3 * hadir(t, hp + 0.2)); taruh(ms, [-0.15, 1.12 + goyang(t), 0.7], hadir(t, ma + 0.1));
    kamBiasa(c, t, K);
    O.lencana('Hanya ingat yang di-commit', LX, LY, hadir(t, K.S(0) + 0.2, s1 - 0.1)); O.lencana('Punya salinan di tempat lain', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Git bukan GitHub', LX, LY, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('Jangan commit password', LX, LY, hadir(t, s3 + 0.1));
  } };
}

// ---------- 8. penutup ----------
function penutup(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), G = siGit(), R = ['Awal', 'Salah', 'Pulang'].map((q, i) => foto(q, ['7f3a9c', 'e54c21', '3bd915'][i], { w: 1.5, h: 1.95, warna: [BIRU, MERAH, HIJAU][i], ubah: i ? 1 : -1 })), H = [0, 1].map(rantai), M = [['Kecil', JINGGA], ['Sering', BIRU], ['Pesan jelas', HIJAU]].map(([q, w]) => label(q, 2.2, w, 0.38)), D = [['final_fix', JINGGA], ['final_oke', BIRU], ['final_100%', UNGU]].map(([q, w]) => berkas(q, w, 1.8)), dp = tokoh({ jaket: '#6b4fd0', rambut: '#c3cbdd', rambut2: '#e3e7f0' }), md = label('Kamu di masa depan', 3.2, UNGU, 0.34);
  scene.add(orang, G, ...R, ...H, ...M, ...D, dp, md);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2, m = ['kecil', 'sering', 'pesan'].map((q) => K.W(1, q) - 0.1), kd = K.W(1, 'Kamu') - 0.1, h = [K.mulai + 0.2, K.W(0, 'salah') - 0.1, K.W(0, 'jalan') - 0.1];
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5)), g2 = t > kd && t < s2;
    taruh(orang, [campur(-4.3, -3.6, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    R.forEach((o, i) => taruh(o, [-0.9 + i * 2.35, 3.35 + goyang(t, 0, 0.03), 0], hadir(t, h[i], s1))); H.forEach((o, i) => taruh(o, [0.27 + i * 2.35, 3.35, 0.2], hadir(t, h[i + 1] + 0.1, s1)));
    const k1 = halus(maju(t, s1 - 0.1, 0.5)), k2 = halus(maju(t, s2 - 0.1, 0.5)) - halus(maju(t, s3 - 0.1, 0.5)); taruh(G, [campur(campur(1.45, -0.1, k1), 1.45, Math.max(k2, halus(maju(t, s3 - 0.1, 0.5)))), 0, 0.9], campur(campur(0.62, 1.05, k1), 0.62, k2) * hadir(t, K.mulai + 0.1)); G.userData.atur(t, { lihat: [d ? 0 : 0.4, k2 > 0.5 || t < s1 ? 0.5 : 0], kiri: d ? 0.5 : 0.6, kanan: d ? 2.3 + Math.sin(t * 9) * 0.25 : 1.7 });
    M.forEach((o, i) => taruh(o, [-1.0 + i * 2.45, 4.35 + goyang(t, i), 0.3], hadir(t, m[i], s2)));
    taruh(dp, [3.6, 0, 0.3], 0.82 * hadir(t, kd, s2), -0.2); dp.userData.atur(t, { kiri: 'atas', kanan: 'jelas', senyum: true, lihat: [-0.5, 0] }); taruh(md, [3.6, 0.98, 1.2], 0.8 * hadir(t, kd + 0.2, s2));
    D.forEach((o, i) => { taruh(o, [-0.8 + i * 2.3, 3.4 + goyang(t, i, 0.07), 0.1], 1.02 * hadir(t, s2 + 0.2 + i * 0.3, s3 - 0.05)); o.userData.atur(t + i, [Math.sin(t * 1.3 + i) * 0.5, 0], i === 2 ? 1 : 0); });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Selalu ada jalan pulang', LX, LY, hadir(t, h[2], s1 - 0.1)); O.lencana('Tulis di komentar, ya', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung(LATAR.foto);
  const orang = tokoh(), G = siGit(), B = [['final', BIRU], ['final_banget', MERAH]].map(([q, w]) => berkas(q, w, 1.95)); scene.add(orang, G, ...B);
  taruh(orang, [-4.0, -0.98, 0.4], 1.08, 0.25); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'pinggang', bicara: 0.6, ucap: true, kejut: 0.4, lihat: [0.9, 0.1] });
  taruh(G, [-0.1, -0.75, 0.6], 1.15, 0.08); G.userData.atur(1.0, { lihat: [0.4, 0.1], kiri: 0.6, kanan: 0.5, jepret: 0.6 }); B.forEach((o, i) => { taruh(o, [2.6 + i * 1.75, 1.2 + i * 0.35, 0.2 + i * 0.3], 0.95, -0.15); o.rotation.z = i ? -0.1 : 0.08; o.userData.atur(1, [-0.5, 0], 1); });
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['SALAH HAPUS?', 'TENANG, ADA GIT'], 'RAHASIA PROGRAMMER TIDAK PANIK'); } };
}

export const BAB = { pembuka, final, foto: potret, sidik, balik, cabang, biang, batas, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], final: ['#ffc3a6', '#8a3300'], foto: ['#a9d3f5', '#134a7c'], sidik: ['#9fe3e6', '#0f5a60'], balik: ['#a4ecbf', '#14603a'], cabang: ['#ffdf8f', '#7a4a00'], biang: ['#d3ec9a', '#4a6410'], batas: ['#ffb9d2', '#8f1f4b'], penutup: ['#c9c0fb', '#43259b'] };
