// Sembilan bab "Kenapa password panjang lebih kuat dari password rumit?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  TINTA, bola, buatGembok, campur, centang, cincin, grup, hadir, halus, hp, jepit, kanvas, kotak, kotakBulat, kunci,
  layar, lompat, maju, panggung, papan, permata, server, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ORANYE = '#c2610c', ABU = '#5b6785', TERANG = '#2fbf7f';
const KATA = ['kucing', 'payung', 'roket', 'bakso', 'sepeda', 'awan'];
const WARNA_KATA = ['#ffd9a8', '#bfe3ff', '#ffc9d6', '#ffe58f', '#c9f0c4', '#dccfff'];
const HURUF = 'abcdefghijklmnopqrstuvwxyz', CAMPUR = 'aK7#mQ2@xT9!bR4%zG8&', ANGKA = '0123456789';
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.06) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.2, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };

// ---------- tokoh dan benda ----------
/** Gembok beroda n. atur(t, { teks, putar, isi, buka, cemas, lihat }): putar = angka gerak roda, kosong = diam pada teks. */
function gembok({ n, warna = KUNING, roda = 0.46, mewah = false }) {
  const W = Math.max(1.5, n * roda + 0.4), J = roda * 1.6 + 0.12, H = J + 0.95, yj = -H / 2 + 0.12 + J / 2, g = grup(), b = grup(kotak(W, H, 0.86, warna, [0, 0, 0], 0.18));
  g.add(b);
  const r = Math.min(0.6, W * 0.3), belenggu = grup(cincin(r, 0.13, '#cfd6e4', [0, 0.45, 0], Math.PI), tabung(0.13, 0.13, 0.75, '#cfd6e4', [-r, 0.1, 0]), tabung(0.13, 0.13, 0.75, '#cfd6e4', [r, 0.1, 0]));
  b.add(belenggu);
  const m = wajah(0.3, 0.125, 0.44, H / 2 - 0.44); b.add(m);
  const k = kanvas(n * 100, 160, (x, w, h, s) => {
    if (!s) return;
    for (let i = 0; i < n; i++) {
      const a = i * 100;
      x.save(); x.beginPath(); x.roundRect(a + 5, 4, 90, h - 8, 16); x.clip();
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#c3cbdc'); gr.addColorStop(0.3, '#ffffff'); gr.addColorStop(0.7, '#ffffff'); gr.addColorStop(1, '#c3cbdc');
      x.fillStyle = gr; x.fillRect(a, 0, 100, h);
      if (s.p == null) tulis(x, s.teks[i] ?? '', a + 50, h / 2 + 4, 104, /[^a-z]/.test(s.teks[i] ?? '') && mewah ? MERAH : TINTA);
      else { const q = s.p * (1 + (i % 3) * 0.3) + i * 3, d = Math.floor(q), f = q - d; for (const j of [0, 1]) tulis(x, s.isi[(d + j) % s.isi.length], a + 50, h / 2 + 4 + (j - f) * 130, 104, TINTA); }
      x.restore();
    }
  });
  b.add(kotak(n * roda + 0.12, J, 0.06, '#2a3963', [0, yj, 0.42], 0.06), layar(n * roda, roda * 1.6, k.tex, [0, yj, 0.458]));
  if (mewah) {
    for (const s of [-1, 1]) for (const y of [0.45, -0.35]) { const d = tabung(0.01, 0.19, 0.45, '#e2574c', [s * (W / 2 + 0.18), y, 0], 14); d.rotation.z = -s * Math.PI / 2; b.add(d); }
    if (n > 1) for (const [x, w] of [[-1, '#6b3fe0'], [1, '#2fbf7f']]) b.add(permata(0.2, w, [x * W * 0.36, H / 2 - 0.42, 0.42]));
  }
  const kaki = [-1, 1].map((s) => { const q = kotak(0.3, 0.34, 0.42, '#2a3963', [s * W * 0.28, 0.17, 0.06], 0.1); g.add(q); return q; });
  g.userData.atur = (t, { teks = '', putar = null, isi = HURUF, buka = 0, cemas = 0, lihat = [0, 0], kaki: kk = 1 } = {}) => {
    b.position.y = 0.3 + H / 2 + Math.sin(t * 2.4 + n) * 0.02; belenggu.position.set(0, H / 2 - 0.2 + buka * 0.35, 0); belenggu.rotation.y = buka * 0.7;
    k.ulang({ teks, p: putar == null ? null : +putar.toFixed(2), isi }); m.userData.atur(t, lihat, cemas); kaki.forEach((q) => (q.visible = kk > 0.5));
  };
  g.userData.atur(0);
  return g;
}
/** Si Panjang: ulat dari kata-kata acak. */
function ulat(kata = KATA) {
  const L = 1.13, g = grup(), x0 = -((kata.length - 1) * L) / 2 + 0.5;
  const ruas = kata.map((q, i) => { const r = grup(papan(1.1, 0.92, [[q, 0.31]], { warna: WARNA_KATA[i % 6], tebal: 0.9, r: 0.2 }), ...[-0.25, 0.25].map((x) => kotak(0.2, 0.3, 0.3, '#2a3963', [x, -0.55, 0], 0.07))); r.userData.x = x0 + i * L; g.add(r); return r; });
  const kepala = grup(kotak(1.15, 1.15, 1.0, '#8bd36b', [0, 0, 0], 0.26)), m = wajah(0.24, 0.12, 0.51, 0.08);
  for (const s of [-1, 1]) { const a = kotak(0.07, 0.45, 0.07, '#4e8f38', [s * 0.25, 0.72, 0], 0.03); a.rotation.z = -s * 0.25; kepala.add(a, bola(0.12, KUNING, [s * 0.31, 0.98, 0], 12)); }
  kepala.add(m); g.add(kepala);
  g.userData.atur = (t, { ada = () => 1, lihat = [0, 0], jalan = 0.3 } = {}) => {
    ruas.forEach((r, i) => { const s = ada(i); taruh(r, [r.userData.x, 0.72 + Math.max(0, Math.sin(t * 4 - i * 0.8)) * 0.22 * jalan, 0], s); });
    kepala.position.set(x0 - 1.18, 0.86 + Math.sin(t * 4 + 0.8) * 0.07, 0.05); m.userData.atur(t, lihat);
  };
  g.userData.atur(0);
  return g;
}
/** Mesin penebak: robot yang layarnya memperlihatkan tebakan. */
function robot() {
  const g = grup(), b = grup(kotak(1.9, 1.5, 1.1, '#5a4a86', [0, 1.15, 0], 0.18), kotak(1.7, 1.15, 1.1, '#3f3266', [0, 2.6, 0], 0.2), kotak(1.4, 0.8, 0.08, '#ffd8d2', [0, 2.62, 0.54], 0.14), kotak(0.08, 0.4, 0.08, '#2a2148', [0, 3.35, 0], 0.03), bola(0.15, '#ff6b57', [0, 3.6, 0], 14));
  g.add(b, ...[-0.5, 0.5].map((x) => kotak(0.42, 0.42, 0.6, '#2a2148', [x, 0.21, 0], 0.1)));
  const m = wajah(0.32, 0.125, 0.59, 2.68, MERAH); b.add(m);
  const k = kanvas(480, 260, (x, w, h, s) => { kotakBulat(x, 0, 0, w, h, 26, '#1b1533'); tulis(x, 'coba:', w / 2, 58, 50, '#a99be0', 'center', 800); tulis(x, s?.teks ?? '', w / 2, 158, 92, '#5fe3a1', 'center', 900, w - 40); });
  b.add(layar(1.6, 0.87, k.tex, [0, 1.17, 0.556]));
  const L = [-1, 1].map((s) => { const a = grup(kotak(0.3, 0.9, 0.34, '#7a68b0', [0, -0.35, 0], 0.1), bola(0.23, '#2a2148', [0, -0.9, 0], 16)); a.position.set(s * 1.12, 1.65, 0.1); b.add(a); return a; });
  g.userData.atur = (t, { teks = [''], laju = 8, sibuk = 1, lihat = [0, 0], cemas = 0 } = {}) => {
    b.position.y = Math.sin(t * 2.7) * 0.02; m.userData.atur(t, lihat, cemas); k.ulang({ teks: teks[Math.floor(Math.max(0, t) * laju) % teks.length] });
    L.forEach((a, i) => { a.rotation.x = -0.9 * sibuk + Math.sin(t * 22 + i * 2.4) * 0.25 * sibuk; });
  };
  g.userData.atur(0);
  return g;
}
const TEBAK = ['123456', 'admin', 'password', 'P@ssw0rd', 'qwerty123', 'bismillah', 'asd123', 'admin123', '123123'];

// benda kecil untuk enam kata
const benda = {
  kucing() { const o = grup(kotak(1, 0.8, 0.75, '#f2a154', [0, 0.45, 0], 0.18), ...[-0.33, 0.33].map((x) => { const e = tabung(0.01, 0.2, 0.36, '#d9813a', [x, 0.97, 0], 4); return e; })); const m = wajah(0.22, 0.09, 0.39, 0.5); o.add(m); for (const s of [-1, 1]) o.add(kotak(0.3, 0.03, 0.03, '#ffffff', [s * 0.42, 0.33, 0.38], 0.01)); return o; },
  payung() { const g = grup(tabung(0.05, 0.05, 1.2, '#8a5a2b', [0, 0.6, 0], 10)); for (let i = 0; i < 2; i++) g.add(tabung(0.05 + i * 0.4, 0.45 + i * 0.35, 0.24, i ? '#3f8fe0' : '#8cc4ff', [0, 1.28 - i * 0.22, 0], 10)); return g; },
  roket() { const g = grup(tabung(0.32, 0.36, 0.95, '#ffffff', [0, 0.62, 0]), tabung(0.01, 0.32, 0.5, '#e2574c', [0, 1.34, 0]), tabung(0.24, 0.1, 0.2, '#ffb648', [0, 0.06, 0])); for (const s of [-1, 1]) g.add(kotak(0.24, 0.42, 0.1, '#e2574c', [s * 0.42, 0.32, 0], 0.04)); g.add(bola(0.15, '#3f6fc4', [0, 0.78, 0.26], 16)); return g; },
  bakso() { const g = grup(tabung(0.58, 0.32, 0.42, '#ffffff', [0, 0.25, 0]), tabung(0.6, 0.58, 0.07, '#e2574c', [0, 0.45, 0])); for (const [a, b] of [[-0.24, 0.1], [0.2, 0.16], [0.02, -0.2]]) g.add(bola(0.22, '#a8704a', [a, 0.55, b], 16)); return g; },
  sepeda() { const g = grup(...[-0.42, 0.42].map((x) => cincin(0.32, 0.06, '#2a3963', [x, 0.36, 0]))); for (const [x, y, r, l] of [[-0.21, 0.55, -0.85, 0.56], [0.24, 0.55, 0.65, 0.5], [0, 0.74, 1.57, 0.5]]) { const k = kotak(0.07, l, 0.07, '#2fbf7f', [x, y, 0], 0.02); k.rotation.z = r; g.add(k); } g.add(kotak(0.3, 0.08, 0.16, '#2a3963', [-0.2, 0.86, 0], 0.03), kotak(0.1, 0.4, 0.07, '#2a3963', [0.34, 0.85, 0], 0.02), kotak(0.1, 0.07, 0.5, '#2a3963', [0.34, 1.06, 0], 0.02)); return g; },
  awan() { return grup(...[[-0.4, 0.4, 0.3], [0, 0.55, 0.42], [0.42, 0.42, 0.32], [0.05, 0.32, 0.36]].map(([x, y, r]) => bola(r, '#ffffff', [x, y, 0], 18))); },
};
function dadu() {
  const g = grup(kotak(1, 1, 1, '#ffffff', [0, 0, 0], 0.16)), T = [[0, 0], [-0.25, 0.25], [0.25, -0.25], [0.25, 0.25], [-0.25, -0.25]];
  for (const [r, n] of [[[0, 0, 0], 5], [[0, Math.PI / 2, 0], 3], [[0, -Math.PI / 2, 0], 4], [[-Math.PI / 2, 0, 0], 1], [[Math.PI / 2, 0, 0], 2], [[0, Math.PI, 0], 5]]) {
    const s = grup(...(n === 1 ? [[0, 0]] : n === 2 ? T.slice(1, 3) : n === 3 ? T.slice(0, 3) : n === 4 ? T.slice(1) : T).map(([x, y]) => bola(n === 1 ? 0.15 : 0.1, n === 1 ? MERAH : TINTA, [x, y, 0.49], 12))); s.children.forEach((q) => (q.scale.z = 0.25)); s.rotation.set(...r); g.add(s);
  }
  return g;
}
const kartuTeks = (baris, w, h, warna = '#ffffff') => papan(w, h, baris, { warna });
/** Kertas data bocor: nama dan sandi yang tersamar. */
const kertas = () => papan(2.5, 2.2, [['data bocor', 0.32, MERAH], ['budi  x7Kq9…', 0.3], ['sari  p2Vm4…', 0.3], ['andi  t8Zc1…', 0.3]], { warna: '#fffaf0', tebal: 0.08 });
function layarHp(x, w, h, s) {
  x.fillStyle = '#eef3fb'; x.fillRect(0, 0, w, h); x.fillStyle = BIRU; x.fillRect(0, 0, w, 200); tulis(x, 'Masuk akun', w / 2, 130, 72, '#ffffff');
  [['Password', '1'], ['Langkah kedua', '2']].forEach(([a], i) => { kotakBulat(x, 36, 260 + i * 330, w - 72, 280, 36, '#ffffff'); tulis(x, a, w / 2, 335 + i * 330, 62, TINTA); if (i < s.n) { x.beginPath(); x.arc(w / 2, 450 + i * 330, 58, 0, 7); x.fillStyle = TERANG; x.fill(); x.strokeStyle = '#ffffff'; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.moveTo(w / 2 - 25, 450 + i * 330); x.lineTo(w / 2 - 6, 470 + i * 330); x.lineTo(w / 2 + 28, 430 + i * 330); x.stroke(); } });
  kotakBulat(x, 60, 990, w - 120, 140, 70, s.n > 1 ? HIJAU : '#aab4cb'); tulis(x, 'Masuk', w / 2, 1064, 72, '#ffffff');
}

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), G = gembok({ n: 8, warna: KUNING, mewah: true, roda: 0.5 }), R = robot(), U = ulat();
  scene.add(orang, G, R, U);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), judul = K.E(3) + 0.1, bk = K.W(1, 'pasaran') - 0.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [campur(-4.2, -3.8, halus(maju(t, judul, 0.7))), 0, 0.4], 0.95);
    orang.userData.atur(t, { kanan: t > s3 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t < s1 || t > s3, kejut: t > bk && t < s2 ? 0.8 : 0 });
    const g = halus(maju(t, s1 - 0.1, 0.6)); taruh(G, [campur(1.3, 0.2, g), 0, 0.2], campur(1.15, 0.92, g) * hadir(t, -1, s2 - 0.05), Math.sin(t) * 0.06);
    G.userData.atur(t, { teks: 'P@ssw0rd', buka: halus(maju(t, bk, 0.4)), cemas: t > bk ? 1 : 0, lihat: [t > s1 ? 0.6 : 0, 0] });
    taruh(R, [4.2, 0, 0], 1.05 * hadir(t, s1, s2 - 0.05), -0.25); R.userData.atur(t, { teks: t > bk ? ['P@ssw0rd'] : TEBAK, lihat: [-0.6, 0] });
    const e = halus(maju(t, judul - 0.1, 0.5)); taruh(U, [campur(1.6, 1.75, e), campur(0.6, 0, e), campur(0.3, 1.0, e)], campur(0.86, 0.72, e) * hadir(t, s2)); U.userData.atur(t, { jalan: 1 });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.1]], [judul, [0, 3, 11.8]]]));
    ['huruf besar', 'angka', 'simbol'].forEach((q, i) => O.lencana(['Huruf besar', 'Angka', 'Simbol'][i], [840, 1150, 1410][i], 170, hadir(t, K.W(0, q) - 0.1, s1 - 0.1)));
    O.lencana('Langsung tertebak!', 1240, 150, hadir(t, bk + 0.2, s2 - 0.1)); O.lencana('Cuma huruf kecil', 1240, 300, hadir(t, s2 + 0.4, s3 - 0.1)); O.lencana('Bongkar gemboknya', 1240, 300, hadir(t, s3 + 0.4, judul - 0.1));
    if (t > judul) O.judulBesar(['Kenapa password', 'panjang lebih', 'kuat dari rumit?'], 'BONGKAR GEMBOKNYA', 1240, 330, maju(t, judul + 0.05, 0.9), '#8c2a12');
  } };
}

// ---------- 1. mesin penebak ----------
function mesin(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), R = robot(), maling = tokoh({ jaket: '#3b4055', rambut: '#22242f', rambut2: '#2c2f3d', kacamata: false, kumis: false, celana: '#22242f' }), x1 = silang(), sv = server('WEBSITE', '#1d3a7a'), P = kertas(), ket = label('tersamar, belum terbaca', 3.4, UNGU, 0.28);
  scene.add(orang, R, maling, x1, sv, P, ket);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), kp = K.W(0, 'tapi') - 0.1, bw = K.W(2, 'membawa') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > s1 && t < s2 ? 0.7 : 0, senyum: t < s1 });
    taruh(maling, [campur(-0.4, 4.4, t < s2 - 0.05 ? 0 : 1), 0, 0.1], 0.88 * (hadir(t, K.mulai, s1 - 0.05) + hadir(t, s2, s3 - 0.05)), t < s2 ? 0 : -0.25); maling.userData.atur(t, { kiri: 'jelas', kanan: 'jelas', lihat: [t < s2 ? 0 : -0.6, 0], senyum: true });
    taruh(x1, [-0.4, 2.3, 1.3], 1.8 * hadir(t, K.W(0, 'bukan') + 0.1, s1 - 0.05));
    const kr = hadir(t, kp, s1 - 0.05) + hadir(t, s2 + 0.2); const p3 = halus(maju(t, s3 - 0.2, 0.6)); taruh(R, [t < s1 ? 3.4 : campur(0.7, 1.7, p3), 0, 0], campur(1.12, 0.8, p3) * kr, t < s1 ? -0.1 : 0); R.userData.atur(t, { teks: TEBAK, laju: t > s3 ? 24 : 7, lihat: [t > s2 ? 0.4 : 0, 0] });
    const a = hadir(t, s1, s2 + 0.3); taruh(sv, [-0.4, 0, 0], 1.02 * a); sv.userData.atur(t, { sibuk: 1, cemas: 1, panas: 0.5, lihat: [0.5, 0] });
    const j = halus(maju(t, s1 + 0.4, 0.8)), q = halus(maju(t, bw, 0.7)); taruh(P, [campur(campur(-0.4, 3.0, j), 2.75, q), campur(campur(1.8, 2.7, j), 3.6, q) + goyang(t), campur(0.4, 0.9, q)], campur(0.2, 1.05, j) * campur(1, 0.7, q) * hadir(t, s1 + 0.3, s3 - 0.1)); P.rotation.z = goyang(t, 1, 0.03);
    taruh(ket, [3.0, 1.05, 0.6], hadir(t, K.W(1, 'tersamar') - 0.2, s2 - 0.05));
    kamBiasa(c, t, K);
    O.lencana('Tanpa batas salah', 1240, 150, hadir(t, s3 + 0.3, K.W(3, 'Tebakannya') - 0.15));
    O.angka('100.000+', 'tebakan per detik', 'Hive Systems 2026: 16 kartu grafis, password disamarkan dengan bcrypt', 1200, 200, 0.82 * hadir(t, K.W(3, 'Tebakannya')));
  } };
}

// ---------- 2. tambah roda ----------
function roda(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), G = [1, 2, 3, 4, 5].map((n) => gembok({ n, warna: ['#ffcf3f', '#ffb648', '#ff9d6b', '#f58fa5', '#c79af0'][n - 1], roda: 0.62 })), H = gembok({ n: 3, warna: '#8bd36b', roda: 0.62 });
  scene.add(orang, ...G, H);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), W = [K.S(0) + 0.6, s1 - 0.05, K.W(1, 'Tiga') - 0.1, s2 + 0.3, K.W(2, 'mengalikan') + 0.3, s3 - 0.1], N = ['10', '100', '1.000', '10.000', '100.000'];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    G.forEach((o, i) => { taruh(o, [1.5, 0, 0.4], t >= W[i] && t < W[i + 1] ? campur(0.7, 0.88, halus(maju(t, W[i], 0.25))) * (i ? 1 : hadir(t, W[0])) : 0); o.userData.atur(t, { putar: 40 + t * 1.6, isi: ANGKA }); });
    taruh(H, [1.5, 0, 0.4], 0.88 * hadir(t, s3 - 0.1)); H.userData.atur(t, { putar: 40 + t * 1.6 });
    kamBiasa(c, t, K);
    const n = W.findLastIndex((w) => t >= w);
    if (n >= 0 && n < 5) O.angka(N[n], 'kemungkinan', n ? `${Array(n + 1).fill('10').join(' × ')}` : '1 roda berisi angka 0 sampai 9', 1215, 225, 0.8 * (0.8 + 0.2 * halus(maju(t, W[n], 0.25))));
    if (n === 5) O.angka('17.576', 'kemungkinan, cuma dari 3 roda huruf', '26 × 26 × 26', 1215, 225, 0.8 * hadir(t, s3 + 0.1));
  } };
}

// ---------- 3. rumit lawan panjang ----------
function adu(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), A = gembok({ n: 8, warna: '#9fd0ff' }), B = gembok({ n: 8, warna: KUNING, mewah: true }), C = gembok({ n: 16, warna: '#8bd36b', roda: 0.43 }), R = robot();
  const wa = kartuTeks([['8 huruf kecil', 0.3, ABU], ['2 minggu', 0.56, MERAH]], 2.9, 1.4), wb = kartuTeks([['8 campur simbol', 0.3, ABU], ['132 tahun', 0.56, ORANYE]], 2.9, 1.4);
  const D = gembok({ n: 1, warna: KUNING, roda: 0.72, mewah: true }), E = Array.from({ length: 6 }, (_, i) => gembok({ n: i + 3, warna: '#8bd36b', roda: 0.44 })), ld = label('Simbol', 1.8, ORANYE, 0.36), le = label('Panjang', 2.0, HIJAU, 0.36);
  scene.add(orang, A, B, C, R, wa, wb, D, ...E, ld, le);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), pj = K.W(4, 'Panjang') - 0.1, h1 = K.W(1, 'dua') - 0.2, h2 = K.W(2, 'sekitar') - 0.1, h3 = K.W(3, 'sekitar') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s3 || t > s4, kejut: t > h3 && t < s4 ? 1 : 0 });
    const tb = Array.from({ length: 12 }, (_, i) => Array.from({ length: 7 }, (_, j) => CAMPUR[(i * 7 + j * 3 + i * j) % 20]).join(''));
    taruh(R, [1.6, 0, 0], 1.15 * hadir(t, K.mulai, s1 - 0.05)); R.userData.atur(t, { teks: tb, laju: 20 });
    const a = hadir(t, s1, s3 - 0.05), b = hadir(t, s2, s3 - 0.05); taruh(A, [-0.2, 2.7, 0], 0.74 * a); A.userData.atur(t, { putar: t < h1 ? 40 + t * 9 : null, teks: 'qmxtrkwb', buka: halus(maju(t, h1, 0.4)), cemas: t > h1 ? 1 : 0, kaki: 0, lihat: [0.4, 0] });
    taruh(wa, [3.5, 3.6, 0.3], hadir(t, h1, s3 - 0.05)); taruh(B, [-0.2, 0.2, 0.2], 0.74 * b); B.userData.atur(t, { putar: t < h2 ? 40 + t * 9 : null, isi: CAMPUR, teks: 'k7#Qm!2x', lihat: [0.4, 0] }); taruh(wb, [3.5, 1.15, 0.3], hadir(t, h2, s3 - 0.05));
    taruh(C, [1.55, 0, 0.3], 0.98 * hadir(t, s3 - 0.05, s4 - 0.05)); C.userData.atur(t, { putar: 40 + t * 9 });
    const d = hadir(t, s4); taruh(D, [-1.0, 0.1, 0.3], 0.95 * d); D.userData.atur(t, { putar: 40 + t * 3, isi: CAMPUR }); taruh(ld, [-1.0, 4.0, 0.3], d);
    const n = Math.min(5, Math.floor(Math.max(0, t - pj) / 0.38)); E.forEach((o, i) => { taruh(o, [3.1, 0.1, 0.3], i === n ? hadir(t, pj) : 0); o.userData.atur(t, { putar: 40 + t * 3 }); }); taruh(le, [3.1, 4.0, 0.3], hadir(t, pj));
    kamBiasa(c, t, K);
    O.lencana('Semua isinya acak', 1240, 130, hadir(t, K.W(0, 'Semua'), s1 - 0.1));
    O.angka('10 miliar', 'tahun, lebih dari dua kali usia bumi', 'Hitungan dari kecepatan uji Hive Systems 2026', 1215, 215, 0.82 * hadir(t, h3, s4 - 0.1));
  } };
}

// ---------- 4. trik yang ketahuan ----------
function pola(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), G = gembok({ n: 11, warna: '#ffb648', roda: 0.54, mewah: true }), R = robot(), buku = papan(3.6, 3.7, [['Trik manusia', 0.42, '#7a4a00'], ['a jadi @', 0.42], ['o jadi 0', 0.42], ['tambah 123', 0.42], ['', 0.1]], { warna: '#fffaf0' }), y = [centang(), centang(), centang()], P = gembok({ n: 8, warna: KUNING, mewah: true, roda: 0.5 });
  scene.add(orang, G, R, buku, ...y, P);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), T = [K.W(1, 'diganti simbol'), K.W(1, 'diganti nol'), K.W(1, '123') - 0.1];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t < s1 ? 'pikir' : 'tunjuk', senyum: t < s2, kejut: t > s2 ? 0.6 : 0 });
    taruh(G, [1.6, 0.35, 0.2], 1.0 * hadir(t, K.mulai, s2 - 0.05)); const q = T.reduce((n, w) => n + (t > w ? 1 : 0), 0), dekat = T.some((w) => t > w && t < w + 0.35); if (dekat) G.rotation.z = Math.sin(t * 40) * 0.015;
    G.userData.atur(t, { teks: ['password', 'p@ssword', 'p@ssw0rd', 'p@ssw0rd123'][q], lihat: [0, -0.3] });
    const b = hadir(t, s2, s3 - 0.05); taruh(R, [-0.5, 0, 0.1], 1.02 * b, 0.15); R.userData.atur(t, { teks: ['p@ssword', 'passw0rd', 'p@ssw0rd', 'password123', 'p@ssw0rd123'], laju: 5, lihat: [0.6, 0] }); taruh(buku, [3.4, 2.7 + goyang(t), 0], b); y.forEach((o, i) => taruh(o, [5.0, 3.18 - i * 0.52 + goyang(t), 0.3], 0.38 * hadir(t, s2 + 0.8 + i * 0.4, s3 - 0.05)));
    taruh(P, [1.5, 0, 0.4], 0.85 * hadir(t, s3)); P.userData.atur(t, { teks: 'P@ssw0rd', buka: 1, cemas: 1 });
    kamBiasa(c, t, K);
    ['a jadi @', 'o jadi 0', 'tambah 123'].forEach((s, i) => O.lencana(s, 1220, 170, hadir(t, T[i], (T[i + 1] ?? s2) - 0.1)));
    O.angka('67.960×', 'tercatat di daftar', 'NordPass, dikutip detikInet, Desember 2025', 1215, 215, 0.82 * hadir(t, K.W(3, 'tercatat') - 0.3));
  } };
}

// ---------- 5. panjang saja belum cukup ----------
function belum(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), A = gembok({ n: 16, warna: '#8bd36b', roda: 0.43 }), B = gembok({ n: 18, warna: '#9fd0ff', roda: 0.39 }), ub = papan(3.6, 1.35, [['Peringkat 14', 0.46, '#ffffff'], ['di daftar NordPass', 0.32, '#ffffff']], { warna: MERAH });
  const kartu = [['Lirik', 'lagu', '#ffe3ec'], ['Nama', 'anak', '#d9f6e5'], ['Tanggal', 'lahir', '#ffeec2']].map(([a, b, w]) => kartuTeks([[a, 0.46], [b, 0.46]], 2.15, 2.2, w)), x = kartu.map(() => silang());
  const baik = [['1. Panjang', BIRU], ['2. Acak', ORANYE], ['3. Beda tiap akun', HIJAU]].map(([a, w]) => label(a, 4.6, w, 0.52)), y = baik.map(() => centang());
  scene.add(orang, A, B, ub, ...kartu, ...x, ...baik, ...y);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), W = ['Lirik', 'nama', 'tanggal'].map((q) => K.W(3, q) - 0.1), V = ['panjang', 'acak', 'beda'].map((q) => K.W(4, q) - 0.1), gp = K.W(1, 'gampang') - 0.1, ps = K.W(2, 'masuk') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t < s1 ? 'depan' : 'tunjuk', senyum: t > s4, kejut: t < s4 ? 0.5 : 0 });
    taruh(A, [1.55, 0.4, 0.2], 0.98 * hadir(t, K.mulai, s2 - 0.05)); A.userData.atur(t, { teks: t < s1 ? 'panjangbanget...' : 'aaaaaaaaaaaaaaaa', buka: halus(maju(t, gp, 0.4)), cemas: t > gp ? 1 : 0 });
    const b = hadir(t, s2, s3 - 0.05); taruh(B, [1.6, 0.2, 0.2], 0.95 * b); B.userData.atur(t, { teks: 'theworldinyourhand', buka: halus(maju(t, ps, 0.4)), cemas: t > ps ? 1 : 0 }); taruh(ub, [3.6, 3.75 + goyang(t), 0.2], hadir(t, ps, s3 - 0.05));
    kartu.forEach((o, i) => { taruh(o, [-0.95 + i * 2.45, 2.55 + goyang(t, i), 0], hadir(t, W[i], s4 - 0.05)); taruh(x[i], [-0.25 + i * 2.45, 1.55 + goyang(t, i), 0.4], 0.7 * hadir(t, W[i] + 0.45, s4 - 0.05)); });
    baik.forEach((o, i) => { taruh(o, [1.4, 3.85 - i * 1.3 + goyang(t, i, 0.04), 0], hadir(t, V[i])); taruh(y[i], [4.35, 3.85 - i * 1.3 + goyang(t, i, 0.04), 0.2], 0.85 * hadir(t, V[i] + 0.3)); });
    kamBiasa(c, t, K);
    O.lencana('Panjang, tapi berpola', 1240, 190, hadir(t, gp, s2 - 0.1)); O.lencana('18 huruf', 880, 220, hadir(t, s2 + 0.3, s3 - 0.1)); O.lencana('Hindari yang pribadi', 1220, 150, hadir(t, W[2] + 0.3, s4 - 0.1));
  } };
}

// ---------- 6. aturan baru ----------
function aturan(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), dok = papan(5.4, 4.5, [['Pedoman NIST', 0.5, UNGU], ['', 2.9]], { warna: '#fffaf0' }), br = [['Minimal 15 karakter', '#d9f6e5'], ['Wajib campur simbol', '#ffe0db'], ['Wajib ganti berkala', '#ffe0db']].map(([a, w]) => papan(4.8, 0.86, [[a, 0.4]], { warna: w, tebal: 0.08 })), tn = [centang(), silang(), silang()];
  const f = kanvas(1100, 760, (x, w, h, s) => { kotakBulat(x, 0, 0, w, h, 40, '#ffffff'); kotakBulat(x, 0, 0, w, 120, 40, BIRU); x.fillStyle = BIRU; x.fillRect(0, 70, w, 50); tulis(x, 'Buat password', w / 2, 66, 66, '#ffffff'); kotakBulat(x, 40, 170, w - 80, 230, 30, '#eef3fb'); const n = s?.n ?? 0; tulis(x, 'kucing-payung-roket-', 74, 240, 74, TINTA, 'left'); tulis(x, 'bakso-sepeda-awan', 74, 335, 74, TINTA, 'left'); if (n) tulis(x, '-7!', 74 + (x.font = `900 74px Figtree`, x.measureText('bakso-sepeda-awan').width), 335, 74, MERAH, 'left'); kotakBulat(x, 40, 450, w - 80, 110, 26, n ? '#d9f6e5' : '#ffe0db'); tulis(x, n ? 'Sudah ada angka dan simbol' : 'Harus ada angka dan simbol', w / 2, 508, 58, n ? HIJAU : MERAH); kotakBulat(x, 250, 610, w - 500, 110, 55, n ? HIJAU : '#aab4cb'); tulis(x, 'Simpan', w / 2, 668, 62, '#ffffff'); });
  const form = grup(kotak(5.7, 4.0, 0.2, '#2a3963', [0, 0, 0], 0.14), layar(5.5, 3.8, f.tex, [0, 0, 0.107]));
  scene.add(orang, dok, ...br, ...tn, form);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), W = [K.W(1, 'minimal') - 0.1, s2 - 0.05, K.W(2, 'Begitu') - 0.1], Z = [W[0] + 0.5, K.W(2, 'dihapus') - 0.1, W[2] + 0.7], tb = K.W(3, 'tambahkan');
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    taruh(dok, [1.6, 2.35, -0.1], 0.9 * hadir(t, K.mulai, s3 - 0.05));
    br.forEach((o, i) => { taruh(o, [1.6, 2.85 - i * 0.97, 0.05], 0.9 * hadir(t, W[i], s3 - 0.05)); taruh(tn[i], [3.9, 2.85 - i * 0.97, 0.3], 0.65 * hadir(t, Z[i], s3 - 0.05)); });
    taruh(form, [1.6, 2.65 + goyang(t), 0], hadir(t, s3)); f.ulang({ n: t > tb + 0.2 ? 1 : 0 });
    kamBiasa(c, t, K);
    O.lencana('Kalau tanpa langkah kedua', 1200, 140, hadir(t, K.W(1, 'kalau'), s2 - 0.1)); O.lencana('Ganti kalau ada tanda bocor', 1200, 140, hadir(t, W[2] + 1.0, s3 - 0.1));
  } };
}

// ---------- 7. cara membuatnya ----------
function buat(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), U = ulat(), X = KATA.map((k) => benda[k]()), D = Array.from({ length: 5 }, dadu), buku = papan(3.0, 3.6, [['Daftar kata', 0.4, UNGU], ['43121  kucing', 0.31], ['43122  kudapan', 0.31], ['43123  kuning', 0.31], ['43124  kupon', 0.31], ['43125  kursi', 0.31]], { warna: '#fffaf0' });
  const brankas = grup(kotak(3.0, 3.2, 1.2, BIRU, [0, 1.8, 0], 0.2), kotak(2.5, 1.3, 0.08, '#dfeaff', [0, 2.45, 0.6], 0.14)), wb = wajah(0.45, 0.16, 0.66, 2.5); brankas.add(wb); const gb = buatGembok(); gb.position.set(0, 1.05, 0.72); brankas.add(gb);
  const ak = [['Email', 'vT4kqXz8mLwP2rHd'], ['Belanja', 'nB7sYcR3gKfU9eJa'], ['Gim', 'hW5pZt6DxMqC1vSo']].map(([a, b], i) => papan(3.3, 1.05, [[a, 0.32, ABU], [b, 0.31]], { warna: ['#ffe3ec', '#d9f6e5', '#ffeec2'][i] }));
  scene.add(orang, U, ...X, ...D, buku, brankas, ...ak);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), W = KATA.map((k) => K.W(1, k) - 0.1), ld = K.W(3, 'Pakai') - 0.1, U0 = 1.65, SK = 0.87;
  // susunan lucu supaya mudah diingat: kucing berpayung naik roket di atas awan
  const lucu = [[1.5, 3.3, 0.5], [2.15, 3.3, 0.3], [1.5, 2.0, 0.2], [3.4, 2.3, 0.3], [-0.5, 2.3, 0.3], [1.5, 1.6, -0.2]], S2 = [0.7, 0.8, 0.95, 0.95, 1.1, 1.3];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true, kanan: t < s1 ? 'jelas' : 'tunjuk' });
    taruh(U, [U0, 0, 0.6], SK * hadir(t, K.mulai, s3 - 0.05)); U.userData.atur(t, { ada: (i) => (t < s1 ? 0 : hadir(t, W[i])), jalan: 0.35, lihat: [0.5, 0.2] });
    const k = halus(maju(t, s2 + 0.1, 0.8)); X.forEach((o, i) => { const a = [U0 + (-(5 * 1.13) / 2 + 0.5 + i * 1.13) * SK, 1.75 + Math.abs(Math.sin(t * 2 + i)) * 0.1, 0.6], b = [lucu[i][0], lucu[i][1] + goyang(t, 0, 0.1), lucu[i][2]]; taruh(o, campur(a, b, k), campur(0.85, S2[i], k) * hadir(t, W[i] + 0.1, s3 - 0.05), k * Math.sin(t) * 0.1); });
    const d = hadir(t, s3 - 0.05, s4 - 0.05); D.forEach((o, i) => { const g = maju(t, ld + i * 0.12, 1.1), h = Math.abs(Math.sin(g * Math.PI * 2.5)) * (1 - g) * 2.2; taruh(o, [campur(-2.6, -1.75 + i * 0.86, halus(g)), 0.45 + h, -0.5 - (i % 2) * 0.4], 0.82 * hadir(t, ld + i * 0.12, s4 - 0.05)); o.rotation.set((1 - halus(g)) * 9, 0.12 - [0, 1, 3, 0, 1][i] * Math.PI / 2, (1 - halus(g)) * 7); });
    taruh(buku, [3.9, 2.55 + goyang(t), 0], d * hadir(t, ld + 0.4));
    const e = hadir(t, s4); taruh(brankas, [-0.5, 0, 0], 1.0 * e); wb.userData.atur(t, [0.6, 0]); ak.forEach((o, i) => taruh(o, lompat([-0.5, 1.8, 0.8], [3.45, 3.95 - i * 1.3 + goyang(t, i, 0.04), 0.2], 0.6, maju(t, s4 + 0.7 + i * 0.45, 0.6)), hadir(t, s4 + 0.7 + i * 0.45)));
    kamBiasa(c, t, K);
    O.lencana('6 kata acak', 1240, 250, hadir(t, K.W(0, 'enam') - 0.1, s1 - 0.1)); O.lencana('Hanya contoh, jangan dipakai', 1130, 130, hadir(t, K.W(2, 'Tapi'), s3 - 0.1));
    O.lencana('Jangan pilih sendiri', 1180, 250, hadir(t, s3 + 0.3, ld - 0.1)); O.lencana('Beda di tiap akun', 1240, 130, hadir(t, s4 + 2.2));
  } };
}

// ---------- 8. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), G = gembok({ n: 5, warna: KUNING, mewah: true, roda: 0.5 }), P = gembok({ n: 16, warna: '#8bd36b', roda: 0.43 }), h = hp(layarHp, { n: 0 }), U = ulat(), dua = buatGembok('#2fbf7f'), hias = [-1.5, -0.75, 0, 0.75, 1.5].map((x, i) => permata(0.26, ['#e2574c', '#6b3fe0', '#2fbf7f', '#3f6fc4', '#ff9d6b'][i], [x, 0, 0]));
  scene.add(orang, G, P, h, U, dua, ...hias);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2, vd = K.W(2, 'verifikasi');
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1; taruh(orang, [campur(-4.0, -3.4, halus(maju(t, akhir, 0.7))), 0, 0.3], 0.95);
    orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    const a = hadir(t, K.mulai, s1 - 0.05); taruh(G, [1.4, 0, 0.3], 1.15 * a, Math.sin(t) * 0.08); G.userData.atur(t, { teks: 'K7#q!' });
    hias.forEach((o, i) => { const q = (i / 5) * Math.PI * 2 + t * 0.9; taruh(o, [1.4 + Math.cos(q) * 2.5, 2.3 + Math.sin(q) * 1.7, 0.2], hadir(t, K.W(0, 'penuh') - 0.2 + i * 0.08, s1 - 0.05)); });
    taruh(P, [1.55, 0.4, 0.2], 0.98 * hadir(t, s1, s2 - 0.05)); P.userData.atur(t, { putar: 40 + t * 2 });
    taruh(h, [0.7, 2.25 + goyang(t), 0], 0.95 * hadir(t, s2, s3 - 0.05), -0.05); h.userData.layar({ n: t > vd + 0.8 ? 2 : t > vd - 0.3 ? 1 : 0 }); taruh(dua, [3.5, 2.5 + goyang(t, 1), 0.2], 1.9 * hadir(t, vd, s3 - 0.05), -0.2);
    const e = halus(maju(t, akhir - 0.2, 0.5)); taruh(U, [campur(1.75, 1.9, e), campur(0.8, 0, e), campur(0.3, 0.9, e)], campur(0.84, 0.72, e) * hadir(t, s3 - 0.05)); U.userData.atur(t, { jalan: 1 });
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [s3, [0, 3, 11.8]], [K.selesai, [0, 3, 11.2]]]), [0, 2.4, 0]);
    O.lencana('Pendek', 1210, 130, hadir(t, s0(K), s1 - 0.1)); O.lencana('Panjang dan acak', 1210, 190, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Dua langkah, dua gembok', 1150, 130, hadir(t, vd + 0.8, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 330, maju(t, akhir, 0.8), '#8c1d45');
  } };
}
const s0 = (K) => K.W(0, 'pendek') - 0.1;

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#8fd0ff', bawah: '#dff2ff', tirai: '#5fb4ee', lantai: '#c4e4f8' });
  const orang = tokoh(), G = gembok({ n: 8, warna: KUNING, mewah: true, roda: 0.5 }), x1 = silang();
  taruh(orang, [-3.8, -0.6, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'atas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(G, [1.5, -0.35, 0.8], 0.98, -0.08); G.userData.atur(0.5, { teks: 'P@ssw0rd', buka: 1, cemas: 1 }); taruh(x1, [4.1, 2.35, 1.4], 0.95);
  scene.add(orang, G, x1);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['RUMIT', 'TAPI LEMAH?'], 'PASSWORD KAMU BEGINI?'); } };
}

export const BAB = { pembuka, mesin, roda, adu, pola, belum, aturan, buat, penutup };
export const WARNA_BAB = { pembuka: ['#ffb9a3', '#8c2a12'], mesin: ['#cdbcf8', '#43259b'], roda: ['#a9e0f5', '#0f4f6e'], adu: ['#a4ecbf', '#14603a'], pola: ['#ffe08a', '#7a4a00'], belum: ['#ffb9a3', '#8c2a12'], aturan: ['#cdbcf8', '#43259b'], buat: ['#a9e0f5', '#0f4f6e'], penutup: ['#ffc3d6', '#8c1d45'] };
