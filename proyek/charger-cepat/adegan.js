// Delapan bab "Kenapa charger cepat bisa mengisi HP begitu cepat?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, acak, bahan, bola, campur, centang, cincin, grup, hadir, halus, hp, jamTangan, jepit, kotak, kotakBulat, kunci,
  lompat, maju, panggung, papan, pipa, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', TERANG = '#2fbf7f', ORANYE = '#f2a13a';
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.3, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const lingkar = (x, a, b, r, w) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); };
const segi = (x, p, w) => { x.beginPath(); p.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); x.closePath(); x.fillStyle = w; x.fill(); };
const lurus = (q) => q;
const LENCANA = [1130, 72];
/** Gerak berulang: nilai 0..1 dan besarnya yang mengecil di kedua ujung. */
const ulang = (p) => { p = ((p % 1) + 1) % 1; return [p, Math.min(1, p * 8, (1 - p) * 8)]; };

// ---------- setrum, penumpang listrik ----------
const petirBentuk = new THREE.ExtrudeGeometry(new THREE.Shape([[0.12, 0.5], [-0.24, -0.06], [-0.02, -0.06], [-0.12, -0.5], [0.24, 0.1], [0.02, 0.1]].map((p) => new THREE.Vector2(...p))), { depth: 0.12, bevelEnabled: false });
const petir = (s, w, p) => { const j = new THREE.Mesh(petirBentuk, bahan(w)); j.scale.setScalar(s); j.position.set(...p); j.castShadow = true; return j; };
/** Bola kuning berwajah dengan petir di kepala. */
function setrum(i = 0) {
  const m = wajah(0.13, 0.062, 0.31, 0.03), b = grup(bola(0.34, i % 2 ? '#ffd84d' : '#ffc42e', [0, 0, 0], 20), m, petir(0.42, '#ff8a2a', [0, 0.45, -0.03]));
  const g = grup(b); g.userData.atur = (t, lihat, cemas) => { m.userData.atur(t + i * 0.37, lihat, cemas); b.position.y = Math.abs(Math.sin(t * 5 + i * 1.3)) * 0.05; }; g.userData.atur(0); return g;
}

// ---------- bus ----------
/** Bus atap terbuka menghadap kiri. Penumpang (paling banyak 10) diatur lewat atur(t, { isi, jalan }). */
function bus(penuh = 9, warna = '#ff7a59', nama = '') {
  const badan = grup(kotak(2.7, 0.82, 1.2, warna, [0, 0.78, 0], 0.18), kotak(2.72, 0.14, 1.22, '#ffffff', [0, 0.62, 0], 0.05), kotak(0.12, 0.22, 0.8, '#fff3a8', [-1.34, 0.78, 0], 0.05), kotak(0.12, 0.62, 1.1, '#bfe6fa', [-1.22, 1.42, 0], 0.05));
  const roda = [-0.85, 0.85].map((x) => { const r = tabung(0.32, 0.32, 0.3, '#20222b', [x, 0.32, 0.55], 24), v = tabung(0.13, 0.13, 0.32, '#cfd6e4', [x, 0.32, 0.56], 16); r.rotation.x = v.rotation.x = Math.PI / 2; return [r, v]; }).flat();
  const m = wajah(0.17, 0.085, 0.62, 0.98); m.position.x = -0.85; badan.add(m);
  if (nama) { const n = papan(1.35, 0.44, [[nama, 0.3, '#ffffff']], { warna: TINTA, tebal: 0.06, r: 0.08 }); n.position.set(0.45, 0.93, 0.62); badan.add(n); }
  const org = Array.from({ length: penuh }, (_, i) => { const o = setrum(i); o.position.set(-0.86 + Math.floor(i / 2) * Math.min(0.85, 1.92 / Math.max(1, Math.ceil(penuh / 2) - 1)), 1.4 + (i % 2 ? 0.22 : 0), i % 2 ? -0.28 : 0.3); badan.add(o); return o; });
  const g = grup(badan, ...roda);
  g.userData.atur = (t, { isi = penuh, jalan = 1, cemas = 0 } = {}) => {
    badan.position.y = Math.abs(Math.sin(t * 8)) * 0.05 * jalan; m.userData.atur(t, [-0.4, 0], cemas);
    org.forEach((o, i) => { const s = jepit(isi - i); o.visible = s > 0.02; o.scale.setScalar(Math.max(0.001, s * 0.82)); o.userData.atur(t, [-0.3, 0], cemas); });
  };
  g.userData.atur(0); return g;
}

// ---------- charger, HP, kabel ----------
/** Kepala charger berwajah; colokannya di sisi kanan, lubang kabel di kiri. */
function charger(nama, warna = '#ffffff', w = 1.9) {
  const m = wajah(0.3, 0.13, 0.72, 0.42), n = papan(w * 0.86, 0.62, [[nama, 0.42, '#ffffff']], { warna: TINTA, tebal: 0.08, r: 0.12 }); n.position.set(0, -0.42, 0.72);
  const b = grup(kotak(w, 2.0, 1.4, warna, [0, 0, 0], 0.3), ...[-0.32, 0.32].map((y) => tabung(0.1, 0.1, 0.55, '#8a96b8', [w / 2 + 0.22, y, 0], 14)), kotak(0.14, 0.3, 0.5, '#2a3963', [-w / 2, -0.1, 0], 0.05), m, n);
  b.children[1].rotation.z = b.children[2].rotation.z = Math.PI / 2;
  const g = grup(b); g.userData.atur = (t, { lihat = [-0.4, 0], cemas = 0, girang = 0 } = {}) => { m.userData.atur(t, lihat, cemas); b.position.y = Math.abs(Math.sin(t * 6)) * 0.08 * girang; b.rotation.z = Math.sin(t * 2.2) * 0.02; }; g.userData.atur(0); return g;
}
const warnaIsi = (v) => (v > 0.45 ? TERANG : v > 0.2 ? ORANYE : '#e2574c');
/** HP berwajah. Keadaan: { v: isi 0..1, muka: 'senang' | 'cemas', panas 0..1, cas, game } */
function hpMuka() {
  const o = hp((x, w, h, s) => {
    x.fillStyle = s.panas > 0.5 ? '#ffc2b3' : '#e6f3ff'; x.fillRect(0, 0, w, h);
    if (s.game) {
      x.fillStyle = '#3a2f7d'; x.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) lingkar(x, acak(i) * w, acak(i + 40) * h, 6, '#b9b2f0');
      segi(x, [[300, 850], [230, 1010], [300, 970], [370, 1010]], KUNING); [[150, 330], [300, 250], [450, 380]].forEach(([a, b], i) => { lingkar(x, a, b + Math.sin(s.game + i) * 30, 56, ['#ff7a9a', '#5fe3a1', '#7fd0ff'][i]); lingkar(x, a - 18, b + Math.sin(s.game + i) * 30, 9, TINTA); lingkar(x, a + 18, b + Math.sin(s.game + i) * 30, 9, TINTA); });
      kotakBulat(x, 292, 800 - ((s.game * 90) % 400), 16, 50, 8, '#ffffff'); tulis(x, 'GAME', w / 2, 1120, 100, '#ffffff'); return;
    }
    const c = s.muka === 'cemas'; for (const d of [-105, 105]) { lingkar(x, w / 2 + d, 260, 46, TINTA); lingkar(x, w / 2 + d - 14, 244, 15, '#ffffff'); lingkar(x, w / 2 + d * 1.75, 345, 32, '#ffb3a6'); }
    x.lineWidth = 17; x.lineCap = 'round'; x.strokeStyle = TINTA; x.beginPath(); if (c) x.arc(w / 2, 385, 44, Math.PI * 1.15, Math.PI * 1.85); else x.arc(w / 2, 320, 50, 0.3, Math.PI - 0.3); x.stroke();
    const W = 340, a = (w - W) / 2, y = 500; kotakBulat(x, w / 2 - 60, y - 38, 120, 60, 18, '#2a3963'); kotakBulat(x, a, y, W, 420, 50, '#2a3963'); kotakBulat(x, a + 22, y + 22, W - 44, 376, 34, '#ffffff');
    const t = Math.max(34, 356 * s.v); kotakBulat(x, a + 32, y + 388 - t, W - 64, t, 24, warnaIsi(s.v));
    if (s.cas) segi(x, [[330, 560], [235, 730], [295, 730], [270, 860], [365, 685], [305, 685]], KUNING);
    tulis(x, `${Math.round(s.v * 100)}%`, w / 2, 1060, 190, s.v < 0.2 ? MERAH : TINTA);
  }, { v: 0.05, muka: 'cemas', panas: 0 });
  const atur = o.userData.layar; o.userData.layar = (s) => atur({ muka: 'senang', panas: 0, ...s, v: +(s.v ?? 0).toFixed(2), ...(s.game ? { game: +s.game.toFixed(1) } : {}) });
  return o;
}
const kabel = (a, b, turun = 0.9, warna = '#ffffff', r = 0.08) => pipa([a, campur(a, b, 0.2).map((v, i) => (i === 1 ? v - turun : v)), campur(a, b, 0.5).map((v, i) => (i === 1 ? v - turun * 1.25 : v)), campur(a, b, 0.8).map((v, i) => (i === 1 ? v - turun : v)), b], r, warna);

// ---------- baterai, chip, bioskop, termometer, kipas ----------
/** Baterai berwajah; tua > 0 memunculkan kumis dan alis putih. */
function baterai(warna = TERANG) {
  const m = wajah(0.32, 0.13, 0.72, 0.35), isi = kotak(1.62, 1, 1.24, warna, [0, 0, 0], 0.08), kaca = kotak(1.86, 2.6, 1.4, bahan('#ffffff', { transparent: true, opacity: 0.38, depthWrite: false }), [0, 0, 0], 0.2); kaca.castShadow = false; kaca.renderOrder = 2;
  const tua = grup(...[-1, 1].map((s) => { const k = kotak(0.42, 0.15, 0.14, '#ffffff', [s * 0.21, 0.02, 0.78], 0.06); k.rotation.z = -s * 0.3; return k; }), ...[-1, 1].map((s) => { const k = kotak(0.36, 0.11, 0.1, '#ffffff', [s * 0.33, 0.66, 0.76], 0.05); k.rotation.z = -s * 0.2; return k; }));
  const g = grup(isi, kaca, kotak(0.8, 0.26, 0.7, '#2a3963', [0, 1.42, 0], 0.08), kotak(1.95, 0.2, 1.5, '#2a3963', [0, -1.3, 0], 0.08), m, tua);
  g.userData.atur = (t, { isi: v = 0.5, cemas = 0, lihat = [0, 0], umur = 0 } = {}) => { isi.scale.y = 2.4 * Math.max(0.04, v); isi.position.y = -1.2 + 1.2 * Math.max(0.04, v); m.userData.atur(t, lihat, cemas); tua.visible = umur > 0.02; tua.scale.setScalar(Math.max(0.001, umur)); }; g.userData.atur(0); return g;
}
/** Chip pengubah volt, berupa gerbang yang bisa dilewati bus. */
function chip() {
  const m = wajah(0.42, 0.16, 0.86, 3.25), n = label('volt jadi ampere', 2.3, HIJAU, 0.27);
  n.position.set(0, 2.62, 0.88); const kaki = [-0.75, 0, 0.75].map((x) => kotak(0.18, 0.4, 0.3, '#cfd6e4', [x, 4.0, 0], 0.04));
  const g = grup(kotak(2.7, 1.6, 1.6, '#2a3963', [0, 3.05, 0], 0.16), ...[-1, 1].map((s) => kotak(0.34, 2.4, 0.4, '#2a3963', [s * 1.18, 1.2, -0.75], 0.08)), kotak(2.4, 2.3, 0.1, '#17203f', [0, 1.15, -0.9], 0.04), ...kaki, m, n);
  g.userData.atur = (t, kerja = 0) => { m.userData.atur(t, [0, -0.3]); g.scale.y = g.scale.x * (1 + Math.sin(t * 14) * 0.012 * kerja); }; return g;
}
const TEMPAT = Array.from({ length: 20 }, (_, i) => [(i % 5) * 0.84 - 1.68, 0.5 + Math.floor(i / 5) * 0.82, 1.1 - Math.floor(i / 5) * 0.5]);
const URUTAN = [7, 12, 2, 16, 9, 5, 18, 11, 3, 14, 0, 8, 19, 6, 13, 1, 15, 4, 10, 17]; // kursi yang terisi lebih dulu
/** Bioskop di dalam baterai: 20 kursi. atur(t, n, cemas) mengisi n kursi. */
function bioskop() {
  const kursi = TEMPAT.map(([x, y, z]) => grup(kotak(0.66, 0.2, 0.42, '#d9475f', [x, y - 0.22, z], 0.06), kotak(0.66, 0.6, 0.14, '#c23a52', [x, y + 0.08, z - 0.26], 0.07)));
  const undak = [0, 1, 2, 3].map((r) => kotak(4.5, 0.2 + r * 0.82, 0.52, r % 2 ? '#5d6fa8' : '#6d80bb', [0, (0.2 + r * 0.82) / 2, 1.1 - r * 0.5], 0.04));
  const org = URUTAN.map((k, i) => { const o = setrum(i); o.position.set(TEMPAT[k][0], TEMPAT[k][1] + 0.2, TEMPAT[k][2] + 0.04); return o; });
  const g = grup(kotak(5.0, 4.1, 0.24, '#2a3963', [0, 2.05, -0.95], 0.2), ...[-1, 1].map((s) => kotak(0.26, 4.1, 1.5, '#2a3963', [s * 2.42, 2.05, -0.3], 0.1)), kotak(1.7, 0.36, 0.7, '#2a3963', [0, 4.25, -0.75], 0.1), ...undak, ...kursi, ...org);
  g.userData.atur = (t, n) => org.forEach((o, i) => { const s = halus(jepit(n - i)); o.visible = s > 0.02; o.scale.setScalar(Math.max(0.001, s * 0.92)); o.userData.atur(t); });
  g.userData.atur(0, 0); return g;
}
function termometer() {
  const isi = tabung(0.13, 0.13, 1, '#e2574c', [0, 0, 0.12], 16), g = grup(kotak(0.66, 2.9, 0.26, '#ffffff', [0, 0.35, 0], 0.28), bola(0.48, '#e2574c', [0, -1.25, 0.05]), isi, ...[0, 1, 2, 3, 4].map((i) => kotak(0.16, 0.05, 0.04, ABU, [0.22, -0.35 + i * 0.45, 0.16], 0.01)));
  g.userData.atur = (k) => { isi.scale.y = 0.4 + 2.0 * k; isi.position.y = -1.0 + (0.4 + 2.0 * k) / 2; }; return g;
}
function kipas() {
  const bilah = grup(...[0, 1, 2, 3].map((i) => { const q = grup(kotak(0.42, 0.95, 0.06, '#7fd0ff', [0, 0.6, 0], 0.18)); q.rotation.z = (i * Math.PI) / 2; return q; }), bola(0.2, '#ffffff', [0, 0, 0.05])); bilah.position.set(0, 2.0, 0.2);
  const g = grup(cincin(1.2, 0.09, BIRU, [0, 2.0, 0.2]), kotak(0.18, 1.2, 0.18, '#ffffff', [0, 0.6, 0], 0.05), tabung(0.6, 0.7, 0.2, '#ffffff', [0, 0.1, 0]), bilah); g.userData.atur = (t) => { bilah.rotation.z = -t * 13; }; return g;
}
/** Daftar kemampuan charger; baris pilihan disorot. */
function daftar() {
  const D = ['5 volt', '9 volt', '15 volt', '20 volt'], b = D.map((q, i) => { const a = label(q, 2.2, '#8a96b8', 0.38), p = label(q, 2.2, TERANG, 0.38); a.position.set(0, 0.62 - i * 0.78, 0.12); p.position.set(0, 0.62 - i * 0.78, 0.16); return [a, p]; }), j = papan(2.4, 0.6, [['Aku bisa:', 0.36, TINTA]], { tebal: 0.04 }); j.position.set(0, 1.36, 0.08);
  const g = grup(kotak(2.8, 3.7, 0.18, '#ffffff', [0, -0.12, 0], 0.16), j, ...b.flat()); g.userData.pilih = (k) => b.forEach(([, p], i) => { p.visible = i === 1 && k > 0.02; p.scale.setScalar(Math.max(0.001, k * 1.08)); }); return g;
}
/** Jalan layang setinggi TJ, supaya roda bus tidak tertutup takarir. */
const TJ = 0.62;
const jalan = (w = 8, h = TJ) => grup(kotak(w, h, 1.7, '#5b6785', [0, h / 2, 0], 0.05), ...Array.from({ length: Math.round(w / 0.9) }, (_, i) => kotak(0.42, 0.03, 0.09, '#ffffff', [-w / 2 + 0.5 + i * 0.9, h + 0.005, 0.72], 0.01)));

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), A = hpMuka(), B = hpMuka(), c1 = charger('LAMA', '#d5dcec', 1.5), c2 = charger('CEPAT', '#7fd0ff', 1.7), k1 = kabel([0, 0, 0], [1.45, 0, 0], 0.5), k2 = kabel([0, 0, 0], [1.45, 0, 0], 0.5), R = bus(9, '#ff7a59'), J = jamTangan(), J2 = jalan(9); scene.add(orang, A, B, c1, c2, k1, k2, R, J, J2);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.0, 0, 0.6], 0.92); orang.userData.atur(t, { kanan: t < s1 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.6, 0], kejut: t < s1 ? 0.9 : t > s2 ? 0.5 : 0, senyum: t > s2 });
    const g = halus(maju(t, s1 - 0.2, 0.5)), a = hadir(t, -1, s3 - 0.05), b = hadir(t, s2 - 0.1, s3 - 0.05);
    taruh(A, [campur(1.0, -1.25, g), 2.75, 0], campur(0.95, 0.82, g) * a, 0.05); A.rotation.z = t < s1 ? Math.sin(t * 22) * 0.025 : 0; A.userData.layar({ v: kunci(t, [[s1 + 0.6, 0.05], [s3, 0.1]], lurus), muka: 'cemas', cas: t > s1 + 0.4 });
    taruh(c1, [0.95, 2.3, 0], 0.68 * hadir(t, s1, s3 - 0.05)); c1.userData.atur(t, { cemas: 1 }); taruh(k1, [-0.35, 1.55, 0.35], t > s1 + 0.3 ? 0.62 * a : 0);
    taruh(B, [3.0, 2.75, 0], 0.82 * b, 0.05); B.userData.layar({ v: kunci(t, [[s2 + 0.6, 0.05], [K.E(2), 0.5]]), muka: t > s2 + 1.2 ? 'senang' : 'cemas', cas: t > s2 + 0.4 }); taruh(c2, [5.1, 2.3, 0], 0.7 * b); c2.userData.atur(t, { girang: 1 }); taruh(k2, [3.9, 1.55, 0.35], t > s2 + 0.2 ? 0.62 * b : 0);
    taruh(J, [3.9, 3.3, 0], 0.95 * hadir(t, K.S(0) + 1.4, s1 - 0.1)); J.userData.jarum.rotation.z = -t * 2.2;
    const z = hadir(t, s3 - 0.05); taruh(J2, [2.6, 0, 0.9], z); taruh(R, [kunci(t, [[s3, 7.5], [s3 + 1.8, 2.4], [judul, 1.9]]), TJ, 0.9], 1.05 * z); R.userData.atur(t);
    kam(c, kunci(t, [[0, [0, 3.4, 13]], [s1, [0, 3.2, 12.6]], [judul, [0, 3.2, 12.2]]]));
    O.lencana('Tinggal 5 persen!', 1130, 72, hadir(t, 0.8, s1 - 0.1)); O.lencana('Waktunya sama, hasilnya beda', 1130, 72, hadir(t, s2 + 1.2, s3 - 0.1));
    if (t > judul) O.judulBesar(['Charger cepat,', 'kok bisa?'], 'IKUTI BUS LISTRIKNYA', 1230, 230, maju(t, judul + 0.05, 0.9), '#14603a');
  } };
}

// ---------- 1. bus ----------
function busBab(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), C = charger('27 WATT', '#ffffff', 2.4), L = [['volt', UNGU], ['ampere', BIRU], ['watt', HIJAU]].map(([q, w]) => label(q, 1.9, w, 0.46)), V = bus(9, '#8f7bf0', 'VOLT'), R = Array.from({ length: 3 }, () => bus(5, '#4f9be8')), J = jalan(9), J2 = jalan(6.9, 0.12);
  const a5 = Array.from({ length: 2 }, () => bus(5, '#9aa7c4', '5 V')), a9 = Array.from({ length: 3 }, () => bus(9, '#ff7a59', '9 V')), w10 = label('10 watt', 2.1, ABU, 0.46), w27 = label('27 watt', 2.3, HIJAU, 0.5), H = hpMuka(), F = Array.from({ length: 4 }, () => bus(9, '#ff7a59', '9 V')); scene.add(orang, C, ...L, V, ...R, J, J2, ...a5, ...a9, w10, w27, H, ...F);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), by = K.W(0, 'Bayangkan') - 0.1, am = K.W(1, 'Ampere') - 0.1, t9 = K.W(2, 'Charger 9') - 0.1, l27 = K.W(2, 'Langsung') - 0.1;
  const kata = [K.W(0, 'volt'), K.W(0, 'ampere'), K.W(0, 'watt')];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s1, kejut: t > l27 && t < s3 ? 0.8 : 0 });
    const g = halus(maju(t, by, 0.6)); taruh(C, t < s3 ? [campur(1.7, 1.9, g), campur(3.0, 3.75, g), 0] : [3.6, 3.7, -0.4], t < s3 ? campur(1.15, 0.8, g) * hadir(t, K.mulai, s1 - 0.05) : 0.85 * hadir(t, s3)); C.userData.atur(t, { girang: 1 });
    L.forEach((o, i) => { taruh(o, [[-0.95, 4.35, 4.35][i], [3.2, 4.0, 2.1][i] + goyang(t, i), 0.6], hadir(t, kata[i] - 0.1, by - 0.05)); });
    // jalan bawah dipakai semua kalimat
    taruh(J, [2.4, 0, 1.0], hadir(t, by)); R.forEach((o, i) => { const [p, s] = ulang((t - by) * 0.17 + i / 3); const on = (t > by && t < s1) || (t > am && t < s2); taruh(o, [campur(6.2, -1.9, p), TJ, 1.0], on ? 0.82 * s : 0); o.userData.atur(t); });
    taruh(V, [1.9, TJ, 1.0], 1.2 * hadir(t, s1, am - 0.02)); V.userData.atur(t, { jalan: 0.3, isi: jepit((t - s1 - 0.15) * 13, 0, 9) });
    // perbandingan 5 V x 2 A dan 9 V x 3 A: jumlah penumpangnya sungguh 10 dan 27
    const d = hadir(t, s2, s3 - 0.05); taruh(J2, [1.75, 2.75, -0.2], 0.9 * d); a5.forEach((o, i) => { taruh(o, [kunci(t, [[s2, 6 + i * 2], [s2 + 1.4, -0.1 + i * 2.05]]), 2.86, -0.2], 0.7 * d); o.userData.atur(t, { jalan: t < s2 + 1.4 ? 1 : 0.2 }); });
    a9.forEach((o, i) => { taruh(o, [kunci(t, [[t9, 6.5 + i * 2.1], [t9 + 1.4, -0.4 + i * 2.1]]), TJ, 1.1], t > t9 ? 0.76 * hadir(t, t9, s3 - 0.05, 0.1) : 0); o.userData.atur(t, { jalan: t < t9 + 1.4 ? 1 : 0.2 }); });
    taruh(w10, [4.35, 4.1, 0.2], hadir(t, K.W(2, '10 watt') - 0.1, s3 - 0.05)); taruh(w27, [3.7, 2.85, 1.0], 1.0 * hadir(t, l27, s3 - 0.05));
    taruh(H, [-1.0, 3.6, -0.6], 0.62 * hadir(t, s3), 0.12); H.userData.layar({ v: kunci(t, [[s3, 0.1], [K.selesai, 0.6]], lurus), muka: 'senang', cas: 1 }); F.forEach((o, i) => { const [p, s] = ulang((t - s3) * 0.3 + i / 4); taruh(o, [campur(6.6, -1.6, p), TJ, 1.0], t > s3 ? 0.8 * s * hadir(t, s3) : 0); o.userData.atur(t); });
    kamBiasa(c, t, K);
    O.lencana('Volt = isi tiap bus', ...LENCANA, hadir(t, s1 + 0.2, am - 0.05)); O.lencana('Ampere = banyaknya bus', ...LENCANA, hadir(t, am + 0.1, s2 - 0.1)); O.lencana('Volt × ampere = watt', ...LENCANA, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Lebih penuh, lebih banyak', ...LENCANA, hadir(t, s3 + 0.3));
  } };
}

// ---------- 2. kenalan ----------
function kenalan(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f59ab8', lantai: '#fbd9e4' });
  const orang = tokoh(), H = hpMuka(), C = charger('CEPAT', '#7fd0ff', 2.0), X = charger('LAIN', '#d3c5fb', 2.0), G = charger('100 WATT', '#ffffff', 2.6), k = kabel([1.12, 1.3, 0], [2.85, 2.75, 0], 0.5), D = daftar(), xx = silang(), ca = centang(), p5 = label('5 volt saja', 2.5, ORANYE, 0.42, TINTA), R = bus(3, '#ff7a59'), J = jalan(6); scene.add(orang, H, C, X, G, k, D, xx, ca, p5, R, J);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ob = K.W(0, 'mengobrol') - 0.4, pl = K.W(1, 'HP lalu') - 0.1, am = K.W(2, 'mereka') - 0.1, sp = K.W(3, 'HP cuma') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > pl && t < s2, kejut: t > s2 && t < am ? 0.7 : 0 });
    const kecil = halus(maju(t, s3 - 0.1, 0.6)), geser = halus(maju(t, s1 - 0.1, 0.6)) * (1 - halus(maju(t, s2 - 0.2, 0.5)));
    taruh(H, [campur(campur(0.2, -0.95, geser), -0.6, kecil), campur(2.7, 1.75, kecil), 0], campur(0.88, 0.58, kecil) * hadir(t, K.mulai), 0.08); H.userData.layar({ v: 0.12 + 0.1 * jepit((t - pl) / 8), muka: t > s2 && t < am ? 'cemas' : 'senang', cas: (t > pl && t < s2) || t > am });
    const dx = campur(3.9, 4.5, geser); taruh(C, [dx, 2.9, 0], campur(1.0, 0.72, geser) * hadir(t, K.mulai + 0.2, s2 - 0.05)); C.userData.atur(t, { girang: t > ob && t < s1 ? 1 : 0 });
    taruh(X, [3.9, 2.9, 0], hadir(t, s2, s3 - 0.05)); X.userData.atur(t, { cemas: t < am ? 1 : 0 });
    taruh(k, [0, 0, 0], (t < s1 - 0.1 && t > K.S(0) + 1.6) || (t > s2 + 0.1 && t < s3 - 0.1) ? 1 : 0);
    taruh(D, [1.75, 2.75, 0.4], 1.0 * hadir(t, s1, s2 - 0.05), -0.05); D.userData.pilih(hadir(t, pl + 0.3)); taruh(ca, [3.15, 2.62, 0.9], 0.55 * hadir(t, pl + 0.6, s2 - 0.05));
    taruh(xx, [2.15, 2.9, 0.6], 0.8 * hadir(t, s2 + 1.0, am - 0.02)); taruh(p5, [2.5, 4.4, 0.6], hadir(t, am + 0.5, s3 - 0.05));
    taruh(G, [3.6, 2.6, -0.3], 1.35 * hadir(t, s3)); G.userData.atur(t); taruh(J, [1.2, 0, 1.6], hadir(t, sp - 0.2)); taruh(R, [kunci(t, [[sp, 4.6], [sp + 1.6, 1.0]]), TJ, 1.6], 0.72 * hadir(t, sp)); R.userData.atur(t, { jalan: t < sp + 1.6 ? 1 : 0.2 });
    kamBiasa(c, t, K);
    O.titik('Halo, kamu butuh apa?', [3.7, 4.05, 0.4], hadir(t, ob, s1 - 0.1)); O.titik('Kenalan dulu, ya', [0.1, 4.7, 0.4], hadir(t, ob + 0.7, s1 - 0.1)); O.titik('Yang 9 volt!', [-0.95, 4.65, 0.4], hadir(t, pl + 0.3, s2 - 0.1)); O.titik('???', [0.1, 4.7, 0.4], hadir(t, s2 + 0.8, am - 0.05)); O.titik('Segini cukup', [-0.6, 3.1, 0.4], hadir(t, sp + 0.3));
    O.lencana('Daftar kemampuan', ...LENCANA, hadir(t, s1 + 0.2, pl - 0.05)); O.lencana('HP yang memilih', ...LENCANA, hadir(t, pl + 0.2, s2 - 0.1)); O.lencana('Tidak cocok? Pelan, tapi aman', ...LENCANA, hadir(t, am + 0.2, s3 - 0.1)); O.lencana('HP mengambil seperlunya', ...LENCANA, hadir(t, sp));
  } };
}

// ---------- 3. pecah ----------
function pecah(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), V = bus(8, '#ff7a59', '8 V'), P = [bus(4, '#4fbf8a', '4 V'), bus(4, '#4fbf8a', '4 V')], Q = chip(), J = jalan(9), B = baterai(), B2 = [baterai(), baterai()], palang = grup(kotak(0.24, 3.0, 0.24, '#ffffff', [0, 1.5, 0], 0.06), kotak(0.24, 0.26, 2.0, '#e2574c', [0, 1.72, 0.9], 0.06), kotak(0.25, 0.27, 0.4, '#ffffff', [0, 1.72, 0.9], 0.04)), tinggi = label('ketinggian!', 2.2, MERAH, 0.38), T = [0, 1].map(() => bus(4, '#4fbf8a')); scene.add(orang, V, ...P, Q, J, B, ...B2, palang, tinggi, ...T);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tr = K.W(0, 'Jadi') - 0.1, pc = K.W(2, 'dipecah') - 0.3, tk = K.W(1, 'menukar') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2, kejut: t > K.S(0) + 1.5 && t < s1 ? 0.6 : 0 });
    taruh(J, [2.2, 0, 0.9], hadir(t, K.mulai, s3 - 0.05));
    // baterai di ujung jalan, palang yang terlalu rendah, lalu chip menggantikan palang
    const a = hadir(t, K.mulai, s1 - 0.05); taruh(B, [-0.55, 2.05, -0.3], 1.05 * a); B.userData.atur(t, { isi: 0.25, lihat: [0.5, 0], cemas: 1 }); taruh(palang, [1.5, TJ, 0.35], a, 0.55); taruh(tinggi, [1.6, 4.15, 0.4], hadir(t, tr - 1.2, s1 - 0.05));
    const lewat = t > pc, hx = kunci(t, [[K.mulai, 6.8], [K.S(0) + 1.6, 3.35], [s1, 3.35], [s1 + 0.8, 4.55], [s2, 4.55], [pc, 1.75]]);
    taruh(V, [hx, TJ, 0.9], 0.92 * hadir(t, K.mulai) * (lewat ? 1 - halus(maju(t, pc, 0.3)) : 1)); V.userData.atur(t, { cemas: t < s1 ? 1 : 0, jalan: (t < K.S(0) + 1.6) || (t > s2 && t < pc) ? 1 : 0.15 });
    taruh(Q, [1.75, TJ, 0.4], 0.92 * hadir(t, s1, s3 - 0.05)); Q.userData.atur(t, (t > s2 && t < pc + 1.2) || (t > tk && t < s2) ? 1 : 0);
    P.forEach((o, i) => { taruh(o, [kunci(t, [[pc + 0.1, 1.6], [pc + 1.5, i ? -0.75 : -0.95]]), TJ, campur(0.9, i ? -0.25 : 1.75, halus(maju(t, pc + 0.3, 1.0)))], 0.72 * hadir(t, pc + 0.1, s3 - 0.05, 0.3)); o.userData.atur(t, { jalan: t < pc + 1.5 ? 1 : 0.2 }); });
    B2.forEach((o, i) => { taruh(o, [0.55 + i * 3.4, 2.05, -0.7], 1.25 * hadir(t, s3 + 0.1 + i * 0.25)); o.userData.atur(t, { isi: kunci(t, [[s3 + 0.8, 0.15], [K.selesai, 0.7]], lurus) }); });
    T.forEach((o, i) => { const [p, s] = ulang((t - s3) * 0.42 + i * 0.12); taruh(o, [2.55 + i * 3.4 - p * 2.3, 0.45, 1.3], t > s3 + 0.5 ? 0.72 * s : 0); o.userData.atur(t); });
    kamBiasa(c, t, K);
    O.lencana('Voltnya diturunkan dulu', ...LENCANA, hadir(t, tr, s1 - 0.1)); O.lencana('Volt ditukar jadi ampere', ...LENCANA, hadir(t, tk, s2 - 0.1)); O.lencana('1 bus besar = 2 bus kecil', ...LENCANA, hadir(t, pc + 0.4, s3 - 0.1)); O.lencana('Baterai dibagi dua', ...LENCANA, hadir(t, s3 + 0.4));
  } };
}

// ---------- 4. kursi ----------
function kursiBab(K) {
  const scene = panggung({ atas: '#bccbfb', bawah: '#eaf0ff', tirai: '#93a9f3', lantai: '#d6e0fc' });
  const orang = tokoh(), B = bioskop(), cari = setrum(3), H = hpMuka(), J = jamTangan(), C = charger('40 WATT', '#ffffff', 2.2), nama = label('BIOSKOP BATERAI', 3.0, UNGU, 0.34), m20 = label('20 menit', 2.2, BIRU, 0.44), p80 = label('80% terisi', 2.4, HIJAU, 0.42), antre = Array.from({ length: 2 }, (_, i) => setrum(i)); scene.add(orang, B, cari, H, J, C, nama, m20, p80, ...antre);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ko = K.W(0, 'Saat') - 0.1, ap = K.W(2, 'sampai') - 0.1, dl = K.W(2, '20 menit') - 0.1, sg = K.W(3, 'pengisian') - 0.1;
  const isi = (t) => (t < s1 ? jepit((t - ko - 0.3) * 3.2, 0, 10) : t < s2 ? campur(10, 17, maju(t, s1, 1.6)) : 16 + kunci(t, [[sg, 0], [K.selesai, 2]], lurus));
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > ko && t < s1, kejut: t > s1 && t < s2 ? 0.4 : 0 });
    const b = hadir(t, K.mulai, s2 - 0.05) + hadir(t, s3); taruh(B, [1.35, 0.3, 0], 0.94 * b, -0.06); B.userData.atur(t, isi(t)); taruh(nama, [1.35, 4.35, 0.2], hadir(t, K.S(0) + 0.6, s2 - 0.05)); taruh(p80, [1.35, 4.35, 0.2], hadir(t, s3 + 0.3));
    taruh(cari, [1.35 + Math.sin((t - s1) * 1.5) * 2.0, 0.62 + Math.abs(Math.sin(t * 7)) * 0.12, 2.3], 1.15 * hadir(t, s1 + 1.4, s2 - 0.05)); cari.userData.atur(t, [Math.sin(t * 3) * 0.8, 0.5], 1);
    antre.forEach((o, i) => { taruh(o, [4.05 + i * 0.66, 0.6, 1.3 + i * 0.1], 1.0 * hadir(t, s3 + 0.5 + i * 0.15)); o.userData.atur(t, [-0.6, 0], i ? 1 : 0); });
    const d = hadir(t, s2, s3 - 0.05); taruh(H, [0.1, 2.65, 0.2], 0.95 * d, 0.08); const q = kunci(t, [[ap, 0], [dl + 0.3, 1]]); H.userData.layar({ v: 0.5 * q, cas: 1, muka: 'senang' }); taruh(J, [3.6, 3.6, 0], 1.05 * d); J.userData.jarum.rotation.z = (-q * 2 * Math.PI) / 3; taruh(m20, [3.6, 2.05, 0.3], hadir(t, dl, s3 - 0.05)); taruh(C, [3.6, 0.95, 0.4], 0.72 * hadir(t, K.W(2, '40 watt') - 0.2, s3 - 0.05)); C.userData.atur(t, { girang: 1 });
    kamBiasa(c, t, K);
    O.lencana('Kosong? Langsung duduk', ...LENCANA, hadir(t, ko, s1 - 0.1)); O.lencana('Hampir penuh? Pelan-pelan', ...LENCANA, hadir(t, s1 + 1, s2 - 0.1)); O.lencana('iPhone 17: 50% dalam 20 menit', ...LENCANA, hadir(t, dl, s3 - 0.1), 'angka dari Apple, kira-kira'); O.lencana('Sengaja dipelankan', ...LENCANA, hadir(t, sg));
    O.titik('Kursinya mana, ya?', [1.35 + Math.sin((t - s1) * 1.5) * 2.0, 1.45, 2.3], hadir(t, s1 + 2, s2 - 0.2));
  } };
}

// ---------- 5. panas ----------
function panas(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), H = hpMuka(), T = termometer(), S = Array.from({ length: 10 }, (_, i) => setrum(i)), uap = Array.from({ length: 6 }, () => bola(0.3, bahan('#ffffff', { transparent: true, opacity: 0.6 }), [0, 0, 0], 16)), rem = label('REM', 1.5, MERAH, 0.5), C = charger('CEPAT', '#7fd0ff', 2.0), tanya = label('?', 0.95, KUNING, 0.6, TINTA), B = baterai(), mt = grup(bola(0.75, bahan('#ffc53d', { emissive: '#ff9d1f', emissiveIntensity: 0.35 }), [0, 0, 0]), ...Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2, k = kotak(0.17, 0.42, 0.14, '#ff9d3d', [Math.sin(a) * 1.12, Math.cos(a) * 1.12, 0], 0.05); k.rotation.z = -a; return k; })); scene.add(orang, H, T, ...S, ...uap, rem, C, tanya, B, mt);
  uap.forEach((o) => (o.castShadow = false)); const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), rm = K.W(1, 'HP langsung') - 0.1, tu = K.W(3, 'karena') + 0.6;
  return { scene, gambar(t, c, O) {
    const suhu = kunci(t, [[K.S(0), 0.15], [K.E(0), 0.85], [rm, 0.95], [s2, 0.35]]), a = hadir(t, K.mulai, s2 - 0.05);
    pandu(orang, t, O, { senyum: t > rm && t < s2, kejut: suhu > 0.7 && t < rm + 0.8 ? 0.8 : 0 });
    taruh(H, [0.3, 2.65, 0], 0.95 * a, 0.08); H.rotation.z = suhu > 0.7 && t < rm + 0.6 ? Math.sin(t * 30) * 0.015 : 0; H.userData.layar({ v: 0.3 + (t - K.mulai) * 0.012, cas: 1, muka: suhu > 0.55 ? 'cemas' : 'senang', panas: suhu > 0.55 ? 1 : 0 });
    taruh(T, [2.65, 2.75, 0.2], a); T.userData.atur(suhu);
    let fase = t < rm ? (t - K.mulai) * 0.75 : (rm - K.mulai) * 0.75 + (t - rm) * 0.12; S.forEach((o, i) => { const [p, s] = ulang(fase + i / 10); const banyak = t < rm + 0.5 ? 10 : 3; taruh(o, [campur(6.2, 1.0, p), 0.55 + Math.abs(Math.sin(p * 18 + i)) * 0.25, 1.3], i < banyak ? 1.05 * s * a : 0); o.userData.atur(t, [-0.4, 0], suhu > 0.7 ? 1 : 0); });
    uap.forEach((o, i) => { const [p, s] = ulang(t * 0.5 + i / 6); taruh(o, [0.3 + (i % 3 - 1) * 0.7, 4.7 + p * 0.9, 0], suhu > 0.55 ? s * (0.6 + p * 0.7) * a : 0); });
    taruh(rem, [4.4, 3.2, 0.4], 1.1 * hadir(t, rm + 0.2, s2 - 0.05)); rem.rotation.z = -0.08;
    taruh(C, [1.7, 2.7, 0], 1.4 * hadir(t, s2, s3 - 0.05)); C.userData.atur(t, { lihat: [0, 0], cemas: 1 }); taruh(tanya, [3.9, 3.9 + goyang(t, 1, 0.08), 0.6], 1.15 * hadir(t, s2 + 0.4, s3 - 0.05));
    taruh(B, [0.9, 2.3, 0.2], 1.45 * hadir(t, s3)); const u = hadir(t, tu); B.userData.atur(t, { isi: campur(0.8, 0.55, halus(maju(t, tu, 1.2))), umur: u, cemas: t > s3 + 0.5 ? 1 : 0, lihat: [0.5, 0.3] }); taruh(mt, [4.0, 3.5, 0], 1.1 * hadir(t, s3 + 0.3)); mt.rotation.z = t * 0.3;
    kamBiasa(c, t, K);
    O.lencana('Makin cepat, makin panas', ...LENCANA, hadir(t, K.S(0) + 0.6, s1 - 0.1)); O.lencana('Kepanasan? HP mengerem', ...LENCANA, hadir(t, rm, s2 - 0.1)); O.lencana('Merusak baterai?', ...LENCANA, hadir(t, s2 + 0.3, s3 - 0.1)); O.lencana('Yang dijaga: panasnya', ...LENCANA, hadir(t, s3 + 0.3));
  } };
}

// ---------- 6. tips ----------
function tips(K) {
  const scene = panggung({ atas: '#c9b8fb', bawah: '#f1ebff', tirai: '#a994f1', lantai: '#e0d6fb' });
  const orang = tokoh(), H = hpMuka(), C = charger('45 WATT', '#7fd0ff', 2.2), hw = label('HP: 25 watt', 2.5, BIRU, 0.38), pas = label('dapat 25 watt', 2.9, HIJAU, 0.38), k0 = kabel([1.12, 1.4, 0], [2.7, 2.65, 0], 0.5), ca = centang(), xx = silang(), F = kipas(), J = jamTangan();
  const gulung = (w, rusak) => { const g = grup(...[0, 1, 2].map((i) => cincin(0.85, 0.12, w, [0, 0, i * 0.2 - 0.2])), kotak(0.42, 0.6, 0.24, '#2a3963', [-0.85, -1.15, 0], 0.08), kotak(0.28, 0.24, 0.12, '#cfd6e4', [-0.85, -1.52, 0], 0.03), kotak(0.24, 0.5, 0.24, w, [-0.85, -0.7, 0], 0.1)); if (rusak) for (let i = 0; i < 4; i++) { const q = kotak(0.07, 0.5, 0.07, ['#e2574c', '#d98a3a', TERANG, '#20222b'][i], [0.55 + i * 0.12, 0.62 - i * 0.05, 0.35], 0.02); q.rotation.z = -0.7 + i * 0.4; g.add(q); } return g; };
  const G1 = gulung('#ffffff'), G2 = gulung('#c9b37e', 1), l1 = label('bagus', 1.7, HIJAU, 0.4), l2 = label('rusak', 1.7, MERAH, 0.4); scene.add(orang, H, C, hw, pas, k0, ca, xx, F, J, G1, G2, l1, l2);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ck = K.W(0, 'Cek') - 0.1, rs = K.W(1, 'Kabel rusak') - 0.1, sj = K.W(2, 'taruh') - 0.1, dp = K.W(3, '80 persen') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true, ucap: O.ucap });
    const a = hadir(t, K.mulai, s1 - 0.05), b = hadir(t, s1, s2 - 0.05), d = hadir(t, s2, s3 - 0.05), e = hadir(t, s3), main = t > s2 && t < sj;
    taruh(H, t < s3 - 0.02 ? [campur(0.2, 0.6, maju(t, s1, 0.1)), 2.75, 0] : [0.5, 2.7, 0], (t < s1 ? 0.88 : 0.92) * (a + d + e), 0.08); H.userData.layar(main ? { game: 1 + t * 2 } : { v: t > s3 ? kunci(t, [[s3 + 0.2, 0.1], [dp + 0.3, 0.8]]) : 0.3 + (t - K.mulai) * 0.01, cas: 1 });
    taruh(C, [3.8, 2.8, 0], a); C.userData.atur(t); taruh(k0, [0, 0, 0], t > K.mulai + 0.6 && t < s1 - 0.2 ? 1 : 0); taruh(hw, [0.2, 0.62, 1.1], hadir(t, ck + 0.4, s1 - 0.05)); taruh(pas, [3.8, 1.2, 0.8], hadir(t, ck + 1.6, s1 - 0.05));
    taruh(G1, [0.2, 3.1 + goyang(t), 0.2], 1.15 * b); taruh(l1, [0.2, 0.9, 0.5], b); taruh(G2, [3.7, 3.1 + goyang(t, 2), 0.2], 1.15 * hadir(t, rs, s2 - 0.05)); taruh(l2, [3.7, 0.9, 0.5], hadir(t, rs + 0.1, s2 - 0.05));
    if (t < s2) { taruh(ca, [1.35, 4.15, 0.8], 0.7 * hadir(t, s1 + 0.7, s2 - 0.05)); taruh(xx, [4.8, 4.1, 0.8], 0.72 * hadir(t, rs + 0.6, s2 - 0.05)); } else { taruh(xx, [2.2, 2.7, 1.0], 1.0 * hadir(t, s2 + 0.8, sj - 0.02)); taruh(ca, t < s3 ? [1.75, 1.2, 1.0] : [1.75, 1.2, 1.0], 0.75 * (hadir(t, sj + 0.8, s3 - 0.05) + hadir(t, dp + 0.4))); }
    taruh(F, [3.8, 0.3, 0], 1.25 * hadir(t, sj, s3 - 0.05), -0.35); F.userData.atur(t); taruh(J, [3.9, 2.9, 0], 1.2 * e); J.userData.jarum.rotation.z = -kunci(t, [[s3, 0], [dp + 0.3, 3.4]]);
    kamBiasa(c, t, K);
    O.lencana('Cek watt HP dan charger', ...LENCANA, hadir(t, ck, s1 - 0.1)); O.lencana('Pakai kabel yang bagus', ...LENCANA, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Jangan sambil main game', ...LENCANA, hadir(t, s2 + 0.3, sj - 0.05)); O.lencana('Taruh di tempat sejuk', ...LENCANA, hadir(t, sj + 0.1, s3 - 0.1)); O.lencana('Buru-buru? Cukup 80 persen', ...LENCANA, hadir(t, dp));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), R = bus(9, '#ff7a59', '9 V'), J2 = jalan(3.6), H = hpMuka(), C = charger('CEPAT', '#7fd0ff', 2.0), B = bioskop(), n = [['1', BIRU], ['2', UNGU], ['3', MERAH]].map(([q, w]) => label(q, 0.75, w, 0.5)), HB = hpMuka(), J = jamTangan(), tanya = label('? menit', 2.0, KUNING, 0.46, TINTA); scene.add(orang, R, J2, H, C, B, ...n, HB, J, tanya);
  const s1 = K.S(1), s2 = K.S(2), b1 = K.W(0, 'Busnya') - 0.1, b2 = K.W(0, 'obrolannya') - 0.1, b3 = K.W(0, 'dan') - 0.1, akhir = K.E(2) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s2 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)), z = hadir(t, s2), A = (m) => hadir(t, m, s1 - 0.05);
    taruh(orang, [campur(-4.0, -3.4, e), 0, 0.3], 0.95); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    taruh(R, d ? [1.0, TJ * z, 1.2] : [-0.2, TJ, 1.2], d ? 1.05 * z : 0.85 * A(b1)); R.userData.atur(t, { jalan: 0.6 }); taruh(J2, [d ? 1.0 : -0.2, 0, 1.2], d ? z : A(b1)); taruh(n[0], [-0.95, 3.0, 1.2], A(b1 + 0.1));
    taruh(H, d ? [4.1, 1.95, 0.4] : [0.75, 3.75, -0.6], d ? 0.64 * z : 0.5 * A(b2), 0.05); H.userData.layar({ v: d ? 1 : 0.4, cas: 1 }); taruh(C, [2.3, 3.6, -0.6], 0.62 * A(b2)); C.userData.atur(t, { girang: 1 }); taruh(n[1], [1.5, 4.35, -0.2], A(b2 + 0.1));
    taruh(B, [4.05, 0.3, -0.1], 0.66 * A(b3), -0.12); B.userData.atur(t, 7); taruh(n[2], [4.05, 3.65, 0.2], A(b3 + 0.1));
    const y = hadir(t, s1, s2 - 0.05); taruh(HB, [0.6, 2.75, 0], 0.92 * y, 0.08); HB.userData.layar({ v: 0.5, cas: 1 }); taruh(J, [3.7, 3.3, 0], 1.15 * y); J.userData.jarum.rotation.z = -t * 1.6; taruh(tanya, [3.7, 1.35, 0.5], y);
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
    O.lencana('3 rahasia charger cepat', 1130, 72, A(K.S(0) + 0.4)); O.lencana('Tulis di komentar', 1240, 72, hadir(t, K.W(1, 'Tulis') - 0.1, s2 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#14603a');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#effcf3', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), H = hpMuka(), R = bus(9, '#ff7a59', '9 V');
  taruh(orang, [-4.05, -0.98, 0.4], 1.05, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.2] });
  taruh(H, [4.3, 1.3, 0], 0.72, -0.12); H.userData.layar({ v: 0.8, cas: 1 }); taruh(R, [0.75, 0.1, 1.6], 1.12, 0.12); R.userData.atur(0.9);
  scene.add(orang, H, R);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['CHARGER CEPAT', 'KOK BISA?'], 'RAHASIA BUS LISTRIK'); } };
}

export const BAB = { pembuka, bus: busBab, kenalan, pecah, kursi: kursiBab, panas, tips, penutup };
export const WARNA_BAB = { pembuka: ['#a4ecbf', '#14603a'], bus: ['#a9e0f5', '#0f4f6e'], kenalan: ['#ffc3d6', '#8c1d45'], pecah: ['#ffe08a', '#7a4a00'], kursi: ['#bccbfb', '#2b3c9b'], panas: ['#ffb9a3', '#8c2a12'], tips: ['#c9b8fb', '#4a2a9e'], penutup: ['#a4ecbf', '#14603a'] };
