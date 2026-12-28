// Delapan bab "Apa yang terjadi saat programmer menekan deploy?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bola, campur, centang, cincin, grup, hadir, halus, hp, jamTangan, jepit, kanvas, kotak, kotakBulat, kunci, layar,
  lompat, maju, paket, panggung, papan, server, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', TERANG = '#2fbf7f', GELAP = '#1b2140';
const LX = 1130, LY = 72;
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.3, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const bulat = (k) => +jepit(k).toFixed(2);

// ---------- si kode: paket berkaki dengan nomor versi ----------
function siKode(versi = 'v2.0', warna = '#a58bf5') {
  const g = paket(warna), l = papan(0.74, 0.3, [[versi, 0.22, '#ffffff']], { warna: UNGU, tebal: 0.06, r: 0.03 });
  g.children.at(-1).add(l);
  const dasar = g.userData.atur;
  g.userData.atur = (t, { cap = 1, ...isi } = {}) => { dasar(t, isi); taruh(l, [0, -0.28, 0.48], cap); g.children.at(-1).children[2].position.y += 0.15 * cap; };
  g.userData.atur(0); return g;
}

// ---------- tampilan aplikasi: terang (lama), gelap (baru), atau error ----------
function aplikasi(x, w, h, { gelap = 0, err = 0 }) {
  const latar = gelap ? GELAP : '#ffffff', kartu = gelap ? '#2c3563' : '#e8eefb', garis = gelap ? '#7f8dc9' : '#b4c1df';
  x.fillStyle = latar; x.fillRect(0, 0, w, h);
  if (err) { tulis(x, ':(', w / 2, h * 0.38, w * 0.36, '#e2574c'); tulis(x, 'ERROR', w / 2, h * 0.6, w * 0.2, '#e2574c'); return; }
  kotakBulat(x, 0, 0, w, h * 0.16, 0, gelap ? '#6b3fe0' : '#4f8df0'); tulis(x, 'Tokoku', w / 2, h * 0.105, w * 0.11, '#ffffff');
  for (let i = 0; i < 4; i++) {
    const a = w * (i % 2 ? 0.52 : 0.06), b = h * (0.2 + (i >> 1) * 0.31), l = w * 0.42, q = h * 0.28;
    kotakBulat(x, a, b, l, q, 26, kartu); kotakBulat(x, a + l * 0.2, b + q * 0.12, l * 0.6, q * 0.45, 18, ['#ff9dbb', '#ffcf3f', '#6fd6b4', '#7fb2ff'][i]);
    kotakBulat(x, a + l * 0.12, b + q * 0.68, l * 0.7, q * 0.07, 8, garis); kotakBulat(x, a + l * 0.12, b + q * 0.82, l * 0.45, q * 0.07, 8, garis);
  }
  kotakBulat(x, w * 0.2, h * 0.85, w * 0.6, h * 0.085, 40, gelap ? '#a58bf5' : '#4f8df0'); tulis(x, 'Beli', w / 2, h * 0.894, w * 0.085, gelap ? GELAP : '#ffffff');
}
const ponsel = () => hp(aplikasi, { gelap: 0 });
/** HP kecil berwajah. atur(t, { gelap: 0..1, cemas }) */
function hpKecil() {
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5 }), ka = new THREE.MeshStandardMaterial({ color: '#4f8df0', roughness: 0.5 });
  const w1 = wajah(0.13, 0.06, 0.12, 0.02), w2 = wajah(0.13, 0.06, 0.12, 0.02, '#ffffff'), a = new THREE.Color('#ffffff'), b = new THREE.Color(GELAP), c1 = new THREE.Color('#4f8df0'), c2 = new THREE.Color(UNGU);
  const g = grup(kotak(0.72, 1.12, 0.16, '#5b6785', [0, 0, 0], 0.1), kotak(0.6, 0.98, 0.06, m, [0, 0, 0.07], 0.06), kotak(0.6, 0.17, 0.04, ka, [0, 0.4, 0.1], 0.03), w1, w2);
  g.userData.atur = (t, { gelap = 0, cemas = 0, lihat = [0, 0] } = {}) => { m.color.copy(a).lerp(b, gelap); ka.color.copy(c1).lerp(c2, gelap); w1.visible = gelap < 0.5; w2.visible = !w1.visible; w1.userData.atur(t, lihat, cemas); w2.userData.atur(t, lihat, cemas); g.rotation.y = Math.PI * 2 * (gelap % 1); };
  g.userData.atur(0); return g;
}

// ---------- benda ----------
/** Tombol besar menghadap kamera. atur(t, tekan 0..1) */
function tombol(teks, warna, alas = '#ffffff') {
  const kepala = tabung(0.82, 0.86, 0.42, warna, [0, 0, 0], 48), w = wajah(0.27, 0.12, 0.24, 0.08), k = grup(kepala, w), p = label(teks, 2.1, TINTA, 0.44);
  kepala.rotation.x = Math.PI / 2; k.position.set(0, 0.35, 0.4); p.position.set(0, -0.95, 0.34);
  const g = grup(kotak(2.5, 2.8, 0.5, alas, [0, 0, 0], 0.22), cincin(0.92, 0.07, KUNING, [0, 0.35, 0.27]), k, p);
  g.userData.atur = (t, tekan = 0, cemas = 0) => { k.position.z = 0.44 - 0.26 * tekan; w.userData.atur(t, [0, 0], cemas); }; g.userData.atur(0); return g;
}
const tekanan = (t, a) => halus(maju(t, a - 0.12, 0.12)) * (1 - halus(maju(t, a + 0.18, 0.25)));
const KODE = [['#c792ea', 'function'], ['#82aaff', 'modeGelap'], ['#c3e88d', "warna = 'gelap'"], ['#f78c6c', 'simpan()'], ['#89ddff', '}']];
function laptop() {
  const k = kanvas(960, 600, (x, w, h, s) => {
    if (s?.app) { x.fillStyle = s.gelap ? '#2c3563' : '#dbe6fb'; x.fillRect(0, 0, w, h); x.save(); x.translate(330, 20); x.beginPath(); x.roundRect(0, 0, 300, 560, 26); x.clip(); aplikasi(x, 300, 560, { gelap: s.gelap }); x.restore(); return; }
    x.fillStyle = GELAP; x.fillRect(0, 0, w, h);
    KODE.forEach(([c, q], i) => { const n = Math.max(0, Math.min(q.length, (s?.n ?? 99) - i * 9)); tulis(x, String(i + 1), 60, 90 + i * 105, 46, '#5b6785'); tulis(x, q.slice(0, n), i && i < 4 ? 160 : 110, 90 + i * 105, 62, c, 'left', 800); });
  });
  const tutup = grup(kotak(3.7, 2.4, 0.14, '#5b6785', [0, 1.2, 0], 0.1), layar(3.48, 2.175, k.tex, [0, 1.2, 0.08])); tutup.rotation.x = -0.12; tutup.position.set(0, 0.1, -0.7);
  const g = grup(kotak(3.7, 0.18, 2.0, '#cfd6e4', [0, 0.06, 0.3], 0.08), kotak(3.2, 0.03, 0.9, '#8a96b8', [0, 0.16, 0.2], 0.01), tutup, kotak(4.4, 0.22, 2.6, '#c99a72', [0, -0.16, 0.2], 0.08), ...[-1.8, 1.8].map((x) => kotak(0.22, 1.0, 0.22, '#a97c57', [x, -0.7, 0.2], 0.05)));
  g.userData.layar = (s) => k.ulang(s); return g;
}
function ban(p = 8) {
  const roda = Array.from({ length: Math.round(p / 0.8) }, (_, i) => { const r = grup(tabung(0.2, 0.2, 1.42, '#8a96b8', [0, 0, 0], 18), kotak(0.07, 1.44, 0.3, '#ffffff', [0, 0, 0], 0.02)); r.rotation.x = Math.PI / 2; r.position.set(-p / 2 + 0.4 + i * 0.8, 0, 0); return r; });
  const g = grup(kotak(p, 0.12, 1.3, '#2a3963', [0, 0.25, 0], 0.05), ...roda, kotak(p, 0.12, 1.3, '#2a3963', [0, -0.25, 0], 0.05), ...[-1, 1].map((s) => kotak(0.25, 0.9, 1.0, ABU, [s * (p / 2 - 0.5), -0.7, 0], 0.05)));
  g.userData.atur = (t, k = 1) => roda.forEach((r) => (r.rotation.y = -t * 5 * k)); return g;
}
function mesin(teks) {
  const w = wajah(0.45, 0.17, 0.95, 2.0), l = label(teks, 1.7, TINTA, 0.42), lampu = bola(0.2, KUNING, [0, 3.0, 0], 20), gir = grup(cincin(0.3, 0.12, KUNING, [0, 0, 0]), ...[0, 1, 2, 3].map((i) => { const q = kotak(0.2, 1.0, 0.16, KUNING, [0, 0, -0.03], 0.04); q.rotation.z = (i * Math.PI) / 4; return q; })); l.position.set(0, 1.25, 0.95); gir.position.set(1.28, 2.55, 0.5); gir.scale.setScalar(0.75);
  const badan = grup(kotak(2.6, 2.2, 1.8, '#ff9f6b', [0, 1.75, 0], 0.25), w, l, lampu, gir, ...[-1, 1].map((s) => kotak(0.12, 1.3, 1.2, '#7a3b1c', [s * 1.29, 0.95, 0], 0.05)));
  const g = grup(badan); g.userData.atur = (t, sibuk = 0) => { badan.scale.set(1 + Math.sin(t * 17) * 0.02 * sibuk, 1 - Math.sin(t * 17) * 0.025 * sibuk, 1); gir.rotation.z = t * 3 * sibuk; w.userData.atur(t, [-0.4 * (1 - sibuk), 0]); }; g.userData.atur(0); return g;
}
const berkas = (teks, warna) => { const p = papan(0.95, 0.42, [[teks, 0.24, '#ffffff']], { warna, tebal: 0.06, r: 0.03 }); p.position.set(0, -0.12, 0.09); return grup(kotak(0.98, 1.2, 0.12, '#ffffff', [0, 0, 0], 0.06), kotak(0.6, 0.08, 0.02, '#b4c1df', [-0.05, 0.38, 0.07], 0.01), kotak(0.42, 0.08, 0.02, '#b4c1df', [-0.14, 0.22, 0.07], 0.01), p); };
function daftarUji(soal) {
  const k = kanvas(920, 760, (x, w, h, s) => {
    kotakBulat(x, 0, 0, w, h, 40, '#ffffff'); kotakBulat(x, 0, 0, w, 150, 40, '#2b3c9b'); tulis(x, 'UJIAN', w / 2, 80, 92, '#ffffff');
    soal.forEach((q, i) => {
      const y = 262 + i * 190, v = s?.[i] ?? 0; kotakBulat(x, 36, y - 78, w - 72, 156, 30, ['#eef2fd', '#fff1bf', '#d8f5e5', '#fcdcd8'][v]);
      tulis(x, q, 80, y + 4, 74, TINTA, 'left', 900, 560); x.beginPath(); x.arc(w - 128, y, 54, 0, 7); x.fillStyle = ['#cdd6ec', '#ffcf3f', TERANG, '#e2574c'][v]; x.fill();
      x.strokeStyle = '#ffffff'; x.lineWidth = 17; x.lineCap = 'round'; x.beginPath(); const a = w - 128;
      if (v === 2) { x.moveTo(a - 25, y + 2); x.lineTo(a - 6, y + 22); x.lineTo(a + 27, y - 20); } if (v === 3) { x.moveTo(a - 20, y - 20); x.lineTo(a + 20, y + 20); x.moveTo(a + 20, y - 20); x.lineTo(a - 20, y + 20); } if (v === 1) { for (const d of [-22, 0, 22]) { x.moveTo(a + d, y); x.lineTo(a + d + 0.1, y); } } x.stroke();
    });
  });
  const g = grup(kotak(3.65, 3.05, 0.2, '#2a3963', [0, 0, 0], 0.16), layar(3.45, 2.85, k.tex, [0, 0, 0.11])); g.userData.isi = (s) => k.ulang(s); return g;
}
function kenari() {
  const badan = bola(0.62, '#ffd23f', [0, 0, 0], 32), perut = bola(0.46, '#fff0b0', [0, -0.12, 0.26], 24), w = wajah(0.22, 0.09, 0.6, 0.18), paruh = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.3, 16), new THREE.MeshStandardMaterial({ color: '#ef8a1d', roughness: 0.5 })); badan.scale.y = 1.08; paruh.rotation.x = Math.PI / 2; paruh.position.set(0, 0.03, 0.75); w.children[2].visible = false;
  const sayap = [-1, 1].map((s) => { const q = bola(0.4, '#f2b632', [s * 0.3, -0.1, 0], 20); q.scale.set(1, 0.55, 0.35); const p = grup(q); p.position.set(s * 0.45, 0.05, 0); return p; }), jambul = [-1, 0, 1].map((s) => { const q = kotak(0.08, 0.34, 0.08, '#f2b632', [s * 0.1, 0.78, 0], 0.03); q.rotation.z = -s * 0.4; return q; });
  const g = grup(badan, perut, w, paruh, ...sayap, ...jambul, ...[-0.18, 0.18].map((x) => kotak(0.07, 0.34, 0.07, '#ef8a1d', [x, -0.75, 0.1], 0.02)));
  g.userData.atur = (t, kepak = 0, lihat = [0, 0]) => { sayap.forEach((q, i) => (q.rotation.z = (i ? 1 : -1) * (-0.5 + kepak * Math.sin(t * 24) * 0.8))); w.userData.atur(t, lihat); g.rotation.z = Math.sin(t * 2.4) * 0.06; }; g.userData.atur(0); return g;
}
/** Layar pemantau. isi({ p: panjang garis, naik: lonjakan, turun: pulih }) 0..1 */
function pemantau() {
  const k = kanvas(1100, 680, (x, w, h, s = { p: 1, naik: 0, turun: 0 }) => {
    const buruk = s.naik > 0.35 && s.turun < 0.8; kotakBulat(x, 0, 0, w, h, 36, GELAP); tulis(x, 'Jumlah error', 56, 74, 60, '#ffffff', 'left');
    kotakBulat(x, w - 316, 34, 270, 82, 41, buruk ? '#e2574c' : TERANG); tulis(x, buruk ? 'ANEH!' : 'AMAN', w - 181, 78, 50, '#ffffff');
    x.strokeStyle = '#33407a'; x.lineWidth = 4; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(50, 170 + i * 112); x.lineTo(w - 50, 170 + i * 112); x.stroke(); }
    x.strokeStyle = buruk ? '#ff6b57' : '#5fe3a1'; x.lineWidth = 16; x.lineJoin = x.lineCap = 'round'; x.beginPath();
    const n = Math.max(2, Math.round(60 * s.p)); for (let i = 0; i <= n; i++) { const u = i / 60, a = halus((u - 0.42) / 0.2) * s.naik, b = halus((u - 0.72) / 0.14) * s.turun, y = 560 + Math.sin(i * 1.7) * 11 - 350 * a * (1 - b) + Math.sin(i * 2.9) * 13 * a; i ? x.lineTo(60 + u * (w - 120), y) : x.moveTo(60, y); } x.stroke();
  });
  const g = grup(kotak(4.5, 2.85, 0.2, '#ffffff', [0, 0, 0], 0.16), layar(4.25, 2.63, k.tex, [0, 0, 0.11]), kotak(0.4, 0.9, 0.2, '#cfd6e4', [0, -1.75, -0.05], 0.05), kotak(1.8, 0.16, 0.9, '#cfd6e4', [0, -2.2, 0], 0.06)); g.userData.isi = (s) => k.ulang(s); return g;
}
function kalender(atas, isi, warna = '#e2574c') {
  const a = papan(2.2, 0.62, [[atas, 0.36, '#ffffff']], { warna, tebal: 0.24 }), b = papan(2.2, 1.5, [[isi, 0.6, TINTA]], { warna: '#ffffff', tebal: 0.2 }); a.position.y = 0.95; return grup(b, a, ...[-0.6, 0.6].map((x) => tabung(0.07, 0.07, 0.4, TINTA, [x, 1.3, 0.05], 12)));
}
function payung() {
  const kain = Array.from({ length: 8 }, (_, i) => { const q = new THREE.Mesh(new THREE.ConeGeometry(1.35, 0.75, 6, 1, true, (i * Math.PI) / 4, Math.PI / 4), new THREE.MeshStandardMaterial({ color: i % 2 ? '#ffffff' : '#ff7f9f', roughness: 0.6, side: THREE.DoubleSide })); q.castShadow = true; q.position.y = 1.2; return q; }), l = label('LIBUR', 1.25, '#1f9f78', 0.36); l.position.set(0, 0.35, 0.2);
  return grup(tabung(0.06, 0.06, 2.4, '#c99a72', [0, 0.1, 0], 12), bola(0.1, KUNING, [0, 1.62, 0], 14), ...kain, l);
}
const teman = (isi = {}) => tokoh({ jaket: '#1f9f78', rambut: '#20222b', rambut2: '#3a3d4a', kacamata: false, kumis: false, ...isi });

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#c9bcfb', bawah: '#f0ebff', tirai: '#a893f3', lantai: '#dfd6fc' });
  const orang = tokoh(), B = tombol('DEPLOY', '#e2574c'), H = Array.from({ length: 8 }, hpKecil), P = siKode(); scene.add(orang, B, P, ...H);
  const tk = K.W(0, 'Deploy') + 0.05, s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ub = K.W(1, 'ikut'), bl = K.W(2, 'di balik'), judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [-3.8, 0, 0.5], 0.95); orang.userData.atur(t, { kananK: ['turun', 'tunjuk', maju(t, tk - 0.6, 0.45) * (1 - maju(t, tk + 0.6, 0.4)) + maju(t, s3, 0.4)], kiri: t > bl && t < s3 ? 'pikir' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t > bl && t < s3 ? 0.8 : 0, senyum: t < s2 });
    const kc = halus(maju(t, judul - 0.2, 0.4)); taruh(B, [-0.75, campur(1.95, 1.55, kc), 0.2], 1 - 0.25 * kc + 0.03 * Math.sin(t * 4) * (t < tk ? 1 : 0)); B.userData.atur(t, tekanan(t, tk), t > bl && t < s3 ? 1 : 0);
    H.forEach((o, i) => { taruh(o, [2.1 + (i % 4) * 1.02, 3.3 - (i >> 2) * 1.5 + goyang(t, i, 0.04), 0], 1.1 * hadir(t, 0.4 + i * 0.07)); o.userData.atur(t + i * 0.4, { gelap: halus(maju(t, ub + i * 0.12, 0.6)), lihat: [-0.4, 0] }); });
    const j = halus(maju(t, s3 - 0.1, 1.1)); taruh(P, [campur(0.0, 3.2, j), campur(1.05, 0, halus(maju(t, s3 - 0.1, 0.4))), campur(-0.5, 1.7, halus(maju(t, bl, 0.5)))], 1.05 * hadir(t, bl)); P.userData.atur(t, { jalan: t > s3 && j < 1 ? 1 : 0, cemas: t < s3 ? 1 : 0, lihat: [-0.3, 0] });
    if (t > bl && t < s3) P.position.x = 0.95 * halus(maju(t, bl, 0.5));
    if (t > judul - 0.1) H.forEach((o, i) => i < 4 && taruh(o, [o.position.x, o.position.y, 0], 1.1 * (1 - halus(maju(t, judul - 0.1, 0.3)))));
    kam(c, kunci(t, [[0, [0, 3.4, 13]], [s1, [0, 3.2, 12.4]], [judul, [0, 3.2, 12.2]]]));
    O.lencana('Aplikasinya berubah!', LX, LY + 18, hadir(t, ub + 0.3, s2 - 0.1)); if (t > judul) O.judulBesar(['Satu tombol,', 'lalu apa?'], 'PERJALANAN KODE SAAT DEPLOY', 1270, 262, maju(t, judul + 0.05, 0.9), '#43278f');
  } };
}

// ---------- 1. apa ----------
function apa(K) {
  const scene = panggung({ atas: '#bfe3ff', bawah: '#eaf6ff', tirai: '#93c8f2', lantai: '#d2e8f8' });
  const orang = tokoh(), L = laptop(), P = siKode(), S = server('SERVER'), H = [0, 1, 2, 3].map(hpKecil), M = papan(3.3, 3.5, [['MENU', 0.6, '#8a3d00'], ['Nasi goreng', 0.38], ['Mi ayam', 0.38], ['', 0.5]], { warna: '#fff6e6', tebal: 0.2 }), R = papan(2.7, 0.75, [['Resep baru', 0.4, '#ffffff']], { warna: '#ef6a1d', tebal: 0.14 }), tp = grup(tabung(0.62, 0.56, 0.5, '#ffffff', [0, 0.25, 0], 28), ...[-0.35, 0.35, 0].map((x, i) => bola(0.48, '#ffffff', [x, 0.72 + (i === 2 ? 0.2 : 0), 0], 20))); orang.userData.kepala.add(tp); scene.add(orang, L, P, S, ...H, M, R);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), gl = K.W(1, 'mode gelap'), ms = K.W(2, 'memasang'), sm = K.W(2, 'dipakai'), rs = K.W(3, 'sekarang');
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > gl, kanan: t > s3 ? 'jelas' : 'tunjuk' }); taruh(tp, [0, 2.1, 0], hadir(t, s3));
    const g = halus(maju(t, s2 - 0.2, 0.7)), a = hadir(t, K.mulai + 0.2, s3); taruh(L, [campur(1.6, -0.4, g), 1.5, 0], campur(1.3, 0.78, g) * a); L.userData.layar(t < s1 ? { n: Math.floor(Math.max(0, t - K.S(0) + 0.6) * 13) } : { app: 1, gelap: t > gl ? 1 : 0 });
    const q = maju(t, ms, 0.9); taruh(P, lompat([0.6, 1.8, 1.2], [3.0, 1.9, 1.0], 1.5, q), 0.95 * hadir(t, s2 + 0.1) * (1 - halus(maju(t, ms + 0.7, 0.25)))); P.userData.atur(t, { lihat: [0.4, 0] });
    taruh(S, [3.0, 0.3, 0], 0.92 * hadir(t, s2, s3)); S.userData.atur(t, { sibuk: t > ms + 0.8 ? 1 : 0.3, lihat: [t > sm ? 0.4 : -0.5, 0] });
    H.forEach((o, i) => { taruh(o, [5.0, 4.05 - i * 1.0 + goyang(t, i, 0.03), 0.6], 0.8 * hadir(t, s2 + 0.2 + i * 0.08, s3)); o.userData.atur(t + i, { gelap: halus(maju(t, sm - 0.1 + i * 0.15, 0.6)), lihat: [-0.4, 0] }); });
    taruh(M, [1.0, 2.75, 0], hadir(t, s3)); taruh(R, campur([4.1, 3.4, 0.6], [1.0, 1.62, 0.25], halus(maju(t, rs, 0.8))), hadir(t, s3 + 0.5)); R.rotation.z = -0.15 * (1 - halus(maju(t, rs, 0.8)));
    kamBiasa(c, t, K);
    O.lencana('Baru ada di laptopnya', LX, LY, hadir(t, K.W(0, 'Jadi'), s1 - 0.1)); O.lencana('Fitur baru: mode gelap', LX, LY, hadir(t, gl, s2 - 0.1)); O.lencana('Deploy = memasang kode ke server', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Resepnya masuk menu', LX, LY, hadir(t, rs));
  } };
}

// ---------- 2. bungkus ----------
function bungkus(K) {
  const scene = panggung({ atas: '#ffd9a8', bawah: '#fff3e2', tirai: '#f7b567', lantai: '#fbe3c4' });
  const orang = tokoh(), N = ban(8.2), M = mesin('BUILD'), P = siKode(), F = [['kode', BIRU], ['kode', BIRU], ['gambar', '#1f9f78'], ['kode', BIRU], ['huruf', '#c2410c'], ['kode', BIRU]].map((q) => berkas(...q)), V = ['v1.0', 'v1.1', 'v2.0'].map((s, i) => label(s, 1.5, i === 2 ? UNGU : ABU, 0.42)); scene.add(orang, N, M, P, ...F, ...V);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), jd = K.W(2, 'satu paket') - 0.2, no = K.W(3, 'nomor');
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > jd }); const a = hadir(t, K.mulai + 0.2), nyala = halus(maju(t, K.W(0, 'mulai') - 0.1, 0.4)) * (1 - halus(maju(t, s3, 0.4)));
    taruh(N, [1.75, 1.0, 0], a); N.userData.atur(t, nyala > 0.1 ? 1 : 0); taruh(M, [1.7, 1.0, 0], 1.05 * a); M.userData.atur(t, nyala);
    F.forEach((o, i) => { const m = s1 - 0.4 + i * 0.95, u = maju(t, m, 2.3); taruh(o, [campur(-2.0, 1.4, u), 2.0, 0.05], 0.95 * hadir(t, m, m + 2.2)); });
    const k = halus(maju(t, jd, 1.0)); taruh(P, [campur(2.4, 4.3, k), 1.36, 0.25], 1.35 * hadir(t, jd)); P.userData.atur(t, { cap: hadir(t, no), jalan: k > 0 && k < 1 ? 1 : 0, lihat: [-0.3, 0] });
    V.forEach((o, i) => taruh(o, [[-1.45, -1.45, 4.3][i], [2.05, 2.95, 3.55][i] + goyang(t, i), 0.5], 0.95 * hadir(t, i === 2 ? no : K.W(3, 'masalah') - 0.4 + i * 0.2)));
    kamBiasa(c, t, K);
    O.lencana('Pipeline', LX, LY, hadir(t, K.W(0, 'pipeline') - 0.3, s1 - 0.1), 'rangkaian mesin otomatis'); O.lencana('Tahap 1: build', LX, LY, hadir(t, K.W(1, 'build') - 0.3, s2 - 0.1)); O.lencana('Jadi satu paket siap jalan', LX, LY, hadir(t, jd, s3 - 0.1)); O.lencana('Nomor versi bikin gampang dilacak', LX, LY, hadir(t, no + 0.2));
  } };
}

// ---------- 3. ujian ----------
function ujian(K) {
  const scene = panggung({ atas: '#bccbfb', bawah: '#ebf0ff', tirai: '#92aaf5', lantai: '#d5defc' });
  const orang = tokoh(), D = daftarUji(['Masuk akun', 'Bayar', 'Tombol']), P = siKode(), H = ponsel(), X = label('GAGAL', 1.9, MERAH, 0.46), C = centang(), Z = label('di HP kamu', 1.7, MERAH, 0.28); scene.add(orang, D, P, H, X, C, Z);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), w = ['Bisa masuk', 'Bisa bayar', 'Tombolnya'].map((q) => K.W(1, q)), gg = K.W(2, 'gagal') - 0.1, kb = K.W(2, 'Kodenya'), bg = K.W(3, 'bagus'), dr = K.W(3, 'daripada') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > gg && t < s3 ? 0.7 : 0, senyum: t > bg, kanan: t > kb && t < s3 ? 'depan' : 'tunjuk' });
    const g = halus(maju(t, s3, 0.6)); taruh(D, [campur(2.6, 1.7, g), 2.85, 0], campur(1.12, 1, g) * hadir(t, K.mulai + 0.2));
    D.userData.isi(t > bg ? [2, 2, 2] : w.map((q, i) => (t < q ? 0 : t < (i < 2 ? w[i + 1] - 0.25 : gg) ? 1 : i < 2 ? 2 : 3)));
    const m = halus(maju(t, K.mulai + 1.5, 1.4)), b = halus(maju(t, kb, 1.2)), l = halus(maju(t, bg - 0.8, 0.8)); taruh(P, [campur(campur(campur(-2.6, -0.65, m), -1.9, b), -0.9, l), 0.75, 1.2], 1.2 * hadir(t, K.mulai + 1.4)); P.userData.atur(t, { jalan: (m > 0 && m < 1) || (b > 0 && b < 1) || (l > 0 && l < 1) ? 1 : 0, cemas: (t > s1 && t < w[0]) || (t > gg && t < bg) ? 1 : 0, lihat: [t > kb && t < s3 ? -0.6 : 0.5, 0.3] });
    taruh(X, [2.6, 0.95, 0.9], hadir(t, gg + 0.1, s3)); X.rotation.z = 0.06; taruh(C, [-0.1, 4.3, 0.5], 0.8 * hadir(t, bg));
    taruh(H, [4.5, 2.75, 0.3], 0.6 * hadir(t, dr), -0.1); H.userData.layar({ err: 1 }); taruh(Z, [4.45, 1.05, 0.6], 0.95 * hadir(t, dr + 0.3));
    kamBiasa(c, t, K);
    O.lencana('Tahap 2: ujian otomatis', LX, LY, hadir(t, K.W(0, 'lulus'), s1 - 0.1)); O.lencana('Komputer yang mengecek', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Gagal? Pipeline berhenti', LX, LY, hadir(t, gg, s3 - 0.1)); O.lencana('Lebih baik ketahuan di sini', LX, LY, hadir(t, K.W(3, 'Lebih')));
  } };
}

// ---------- 4. gladi ----------
function gladi(K) {
  const scene = panggung({ atas: '#ffb9c9', bawah: '#ffeaf0', tirai: '#f58fa8', lantai: '#fbd3dd' });
  const orang = tokoh(), T = teman(), P = siKode(), A = ponsel(), B = ponsel(), la = label('asli', 1.2, BIRU, 0.36), lb = label('staging', 1.6, UNGU, 0.36), J = label('STAGING', 3.0, TINTA, 0.55, '#ffcf3f'), X = silang(), U = hpKecil();
  const tirai = [-1, 1].flatMap((s) => [0, 1, 2].map((i) => kotak(0.42, 3.5, 0.3, i % 2 ? '#c93a55' : '#e2536e', [s * (3.25 - i * 0.36), 2.55, -0.4], 0.12))), pg = grup(kotak(7.0, 0.8, 2.6, '#c99a72', [0, 0.4, 0], 0.1), kotak(7.0, 0.12, 2.62, '#a97c57', [0, 0.8, 0], 0.04), kotak(6.9, 0.6, 0.4, '#c93a55', [0, 4.2, -0.35], 0.14), kotak(6.2, 3.4, 0.1, '#ffd9e1', [0, 2.4, -0.75], 0.05), ...tirai);
  const sorot = [-1, 1].map((s) => { const k = new THREE.Mesh(new THREE.ConeGeometry(0.95, 3.4, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#fff2b0', transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })); k.position.set(1.9 + s * 0.9, 2.5, 0.2); k.rotation.z = s * -0.45; return k; }); scene.add(orang, T, P, A, B, la, lb, J, X, U, pg, ...sorot); J.position.z = 0.1;
  const s1 = K.S(1), s2 = K.S(2), ln = K.W(0, 'Banyak'), nm = K.W(0, 'staging'), bs = K.W(1, 'Pengguna'), mr = K.W(2, 'Mirip');
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2 }); taruh(pg, [1.85, 0, -0.2], hadir(t, K.mulai + 0.2)); taruh(J, [1.85, 4.35, 0.1], hadir(t, nm - 0.2));
    const m = halus(maju(t, K.S(0), 1.4)), d = t > s1 && t < s2 ? 0 : 1, joget = t > mr ? 1 : 0; taruh(P, [t > s2 ? 0.55 : campur(-1.0, 1.9, m), 0.86 + joget * Math.abs(Math.sin(t * 6)) * 0.22, 0.4], 1.45 * hadir(t, K.mulai + 0.6) * d * (t > s2 ? hadir(t, s2) : 1 - halus(maju(t, s1 - 0.3, 0.3)))); P.userData.atur(t, { jalan: m > 0 && m < 1 ? 1 : 0, cemas: t < ln && t > K.S(0) + 1.4 ? 1 : 0, lihat: [t > s2 ? 0.4 : 0, 0] });
    sorot.forEach((o) => (o.visible = t > mr || (t > ln && t < s1)));
    const a = hadir(t, s1, s2), z = hadir(t, s2); taruh(A, [0.75, 2.28, 0.2], 0.58 * a, 0.08); A.userData.layar({ gelap: 0 }); if (t < s2) taruh(B, [2.95, 2.28, 0.2], 0.58 * a, -0.08); else taruh(B, [2.2, 2.28, 0.3], 0.58 * z, -0.12); B.userData.layar({ gelap: 1 });
    taruh(la, [0.75, 0.75, 1.2], a); taruh(lb, [2.95, 0.75, 1.2], a);
    const mu = halus(maju(t, bs - 0.3, 0.8)) - 0.35 * halus(maju(t, bs + 0.9, 0.5)); taruh(U, [campur(6.4, 4.55, mu), 2.1 + Math.abs(Math.sin(t * 8)) * 0.06, 1.1], 1.1 * hadir(t, bs - 0.4, s2)); U.userData.atur(t, { cemas: t > bs + 0.7 ? 1 : 0, lihat: [-0.5, 0] }); taruh(X, [4.35, 3.5, 1.2], 0.75 * hadir(t, bs + 0.7, s2));
    taruh(T, [3.95, 0.85, 0.5], 0.72 * z, -0.4); T.userData.atur(t, { kiriK: ['tunjuk', 'jelas', 0.5 + 0.5 * Math.sin(t * 5)], lihat: [-0.6, 0], senyum: true });
    kamBiasa(c, t, K);
    O.lencana('Tahap 3: staging', LX, LY, hadir(t, nm, s1 - 0.1), 'tempat latihan'); O.lencana('Mirip aslinya, tapi khusus tim', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Dicoba seperti pengguna sungguhan', LX, LY, hadir(t, s2 + 0.2, mr)); O.lencana('Gladi resik sebelum konser', LX, LY, hadir(t, mr + 0.1));
  } };
}

// ---------- 5. lepas ----------
function lepas(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), T = teman(), S = server('PRODUCTION'), P = siKode(), G = Array.from({ length: 20 }, hpKecil), N = ['5%', '50%', '100%'].map((s) => label(s, 1.7, HIJAU, 0.62)), B = kenari(), gas = Array.from({ length: 9 }, (_, i) => bola(0.42 + (i % 3) * 0.14, new THREE.MeshStandardMaterial({ color: '#9ccc4a', transparent: true, opacity: 0.75, roughness: 0.9 }), [0, 0, 0], 18)), gua = grup(...[[0, 0, 0], [-1.1, -0.2, 0.1], [1.1, -0.2, 0.1], [0.5, 0.6, -0.2], [-0.5, 0.6, -0.2]].map((p) => bola(1.4, '#7b6a61', p, 9)), bola(1.25, '#2a2430', [0, -0.35, 0.95], 28)), helm = grup(new THREE.Mesh(new THREE.SphereGeometry(1.12, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: KUNING, roughness: 0.5 })), kotak(2.3, 0.12, 1.9, KUNING, [0, 0.0, 0.15], 0.05), bola(0.2, '#ffffff', [0, 0.45, 1.0], 16)), tg = tabung(0.07, 0.07, 1.9, '#a97c57', [0, 0, 0], 12), H1 = ponsel(), H2 = ponsel(); tg.rotation.z = Math.PI / 2; helm.scale.y = 0.8; orang.userData.kepala.add(helm); scene.add(orang, T, S, P, ...G, ...N, B, ...gas, gua, tg, H1, H2);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), li = K.W(1, 'lima'), sp = K.W(2, 'separuh') - 0.1, sm = K.W(2, 'semuanya') - 0.1, bk = K.W(3, 'Namanya'), pn = K.W(3, 'dibawa'), gs = K.W(3, 'bahaya');
  const urut = [7, 0, 12, 18, 3, 14, 5, 16, 9, 10, 1, 2, 4, 6, 8, 11, 13, 15, 17, 19];
  return { scene, gambar(t, c, O) {
    const d = t > s4 - 0.05; pandu(orang, t, O, { kanan: d ? 'pikir' : 'tunjuk', kejut: (t > gs && !d) || d ? 0.7 : 0, senyum: t > sm && t < s3, lihat: [0.7, d ? 0.1 : 0] }); taruh(helm, [0, 1.95, 0], hadir(t, pn - 0.2, s4));
    const a = hadir(t, K.mulai + 0.2, s3), g = halus(maju(t, s1 - 0.2, 0.6)); taruh(S, [campur(1.9, -0.75, g), 0.3, 0], campur(1.1, 0.78, g) * a); S.userData.atur(t, { sibuk: t > s1 ? 0.9 : 0.4, lihat: [0.4, 0] });
    const q = maju(t, K.W(0, 'masuk'), 1.0); taruh(P, lompat([-1.5, 0.75, 1.2], [1.9, 2.0, 1.0], 1.6, q), 1.15 * hadir(t, K.mulai + 1.3) * (1 - halus(maju(t, K.W(0, 'masuk') + 0.8, 0.25)))); P.userData.atur(t, { lihat: [0.5, 0.2] });
    urut.forEach((n, r) => { const o = G[n], w = r === 0 ? li - 0.1 : r < 10 ? sp + r * 0.05 : sm + (r - 10) * 0.05; taruh(o, [1.15 + (n % 5) * 0.98, 4.35 - Math.floor(n / 5) * 1.05, 0.1], 0.84 * hadir(t, s1 - 0.1 + n * 0.02, s3)); o.userData.atur(t + n * 0.7, { gelap: halus(maju(t, w, 0.5)), lihat: [-0.3, 0] }); });
    N.forEach((o, i) => taruh(o, [-0.75, 4.15, 0.6], 0.95 * hadir(t, [li, sp, sm][i], [sp, sm, s3][i])));
    const b = hadir(t, s3, s4), tb = halus(maju(t, s3, 1.2)); taruh(B, campur([5.5, 5.2, 1.2], [0.6, 2.75, 1.0], tb), 1.35 * b); B.userData.atur(t, tb < 1 || t > gs ? 1 : 0.1, [t > gs ? 0.6 : 0, 0]); taruh(tg, [0.6, 1.62, 1.05], b);
    taruh(gua, [3.75, 1.75, -0.3], 1.0 * hadir(t, pn - 0.2, s4)); gas.forEach((o, i) => taruh(o, [3.2 + (i % 3) * 0.55 + goyang(t, i, 0.12) - 0.5 * halus(maju(t, gs, 1.5)), 1.0 + Math.floor(i / 3) * 0.62 + goyang(t, i + 2, 0.1), 1.2], hadir(t, gs - 0.1 + i * 0.05, s4)));
    const e = hadir(t, s4); taruh(H1, [-1.4, 2.75, 0.5], 0.62 * e, 0.12); H1.userData.layar({ gelap: 0 }); taruh(H2, [1.55, 2.75, 0.5], 0.62 * hadir(t, s4 + 0.2), -0.12); H2.userData.layar({ gelap: 1 }); taruh(T, [3.9, 0, 0.5], 0.88 * hadir(t, s4 + 0.1), -0.2); T.userData.atur(t, { kiri: 'tunjuk', lihat: [-0.6, 0], senyum: true });
    kamBiasa(c, t, K);
    O.lencana('Production = server asli', LX, LY, hadir(t, K.W(0, 'Namanya'), s1 - 0.1)); O.lencana('Mulai dari 1 di antara 20', LX, LY, hadir(t, li, s2 - 0.1)); O.lencana('Aman? Tambah lagi', LX, LY, hadir(t, s2, s3 - 0.1)); O.lencana('Canary release', LX, LY, hadir(t, s3 + 0.6, s4 - 0.1), 'canary = burung kenari');
    O.lencana('Fiturnya datang bergiliran', LX, LY, hadir(t, s4 + 0.3));
  } };
}

// ---------- 6. gagal ----------
function gagal(K) {
  const scene = panggung({ atas: '#ffc2b0', bawah: '#fff0ea', tirai: '#f79c80', lantai: '#fbdccf' });
  const orang = tokoh(), M = pemantau(), H = ponsel(), R = tombol('ROLLBACK', '#3f8df0'), S = server('SISTEM SAHAM'), Y = kalender('TAHUN', '2012', BIRU), J = jamTangan(), E = Array.from({ length: 12 }, () => berkas('pesan', '#c2410c')), D = papan(3.7, 1.6, [['Rugi lebih dari', 0.32, '#ffd9d2'], ['$460 juta', 0.72, '#ffffff']], { warna: MERAH, tebal: 0.2 }), F = kalender('HARI', 'JUMAT'), B = tombol('DEPLOY', '#e2574c'), X = silang(), U = payung(), T = teman(), P = siKode(); scene.add(T, P, orang, M, H, R, S, Y, J, ...E, D, F, B, X, U);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), nk = K.W(0, 'error naik'), rb = K.W(1, 'rollback') + 0.1, th = K.W(2, 'Tahun'), jt = K.W(3, 'mengirim') - 0.2, rg = K.W(3, 'Ruginya') - 0.1, jg = K.W(4, 'Jangan'), jm = K.W(4, 'Jumat') - 0.1, rk = K.W(4, 'Kalau');
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: (t > nk && t < rb) || (t > jt && t < s4) || t > rk ? 0.9 : 0, senyum: (t > rb && t < s2) || (t > s4 && t < rk), kiri: t > rk ? 'atas' : 'turun' });
    const a = hadir(t, K.mulai + 0.2, s2), g = halus(maju(t, s1 - 0.2, 0.5)), ak = maju(t, nk, 1.6), pl = halus(maju(t, rb + 0.3, 0.9)); taruh(M, [campur(1.8, 0.75, g), campur(2.95, 3.2, g), -0.2], campur(1.12, 0.84, g) * a); M.userData.isi({ p: bulat(campur(0.42, 0.72, ak) * maju(t, K.mulai + 0.6, 1.2) + 0.28 * pl), naik: bulat(ak), turun: bulat(pl) });
    taruh(H, [4.35, 3.0, 0.2], 0.68 * hadir(t, s1 - 0.1, s2), -0.12); H.userData.layar(t < rb + 0.3 ? { err: 1 } : { gelap: 0 });
    taruh(R, [1.95, 1.4, 1.4], 0.66 * hadir(t, s1 + 0.1, s2)); R.userData.atur(t, tekanan(t, rb));
    const b = hadir(t, s2, s4), k = t > jt ? 1 : 0; taruh(S, [0.4, 0.45, 0], 1.0 * b); S.userData.atur(t, { sibuk: k ? 1 : 0.3, panas: halus(maju(t, jt, 0.8)), cemas: k, lihat: [0.3, 0] }); taruh(Y, [3.6, 2.8, 0.2], 1.15 * hadir(t, th, s3)); Y.rotation.z = goyang(t, 0, 0.03);
    taruh(J, [3.4, 3.35, 0.2], 1.05 * hadir(t, s3 + 0.1, rg)); J.userData.jarum.rotation.z = -Math.PI * 1.5 * halus(maju(t, s3 + 0.3, 1.6));
    E.forEach((o, i) => { const u = ((t - jt) * 0.75 + i / 12) % 1, m = t > jt && (t - jt) * 0.75 + i / 12 >= 1; taruh(o, lompat([0.6, 2.6, 0.9], [2.2 + (i % 4) * 1.15, 0.9 - (i % 3) * 0.2, 1.5], 1.4 + (i % 3) * 0.4, u), m ? 0.72 * Math.min(1, u * 6, (1 - u) * 6) * hadir(t, jt, rg + 0.15) : 0); o.rotation.z = (i % 2 ? 1 : -1) * u * 2; }); taruh(D, [3.45, 3.35, 0.9], hadir(t, rg, s4));
    taruh(T, [3.4, 0, 0.3], 0.88 * hadir(t, s4 - 0.1, jg + 0.05), -0.25); T.userData.atur(t, { kiri: 'jelas', lihat: [-0.5, 0], senyum: true }); taruh(P, [0.6, 0.7 + Math.abs(Math.sin(t * 6)) * 0.2, 0.8], 1.5 * hadir(t, s4, jg + 0.05)); P.userData.atur(t, {});
    taruh(F, [0.1, 2.85, 0.2], 1.15 * hadir(t, jm - 0.3)); taruh(B, [3.4, 2.5, 0.2], 1.1 * hadir(t, jg - 0.1, rk)); B.userData.atur(t, 0, 1); taruh(X, [3.4, 2.9, 1.2], 1.5 * hadir(t, jm, rk));
    const tb = halus(maju(t, K.W(4, 'akhir') + 0.4, 1.3)); taruh(U, [campur(3.4, 4.3, tb), campur(2.1, 3.3, tb) + goyang(t, 1), 0.4], 1.35 * hadir(t, rk + 0.1)); U.rotation.z = -0.55 * tb + goyang(t, 2, 0.06) - 0.12;
    kamBiasa(c, t, K);
    O.lencana('Tahap terakhir: dipantau', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Rollback = kembali ke versi lama', LX, LY, hadir(t, rb, s2 - 0.1)); O.lencana('Kisah nyata: Knight Capital', LX, LY, hadir(t, th + 0.4, s3 - 0.1)); O.lencana('45 menit, jutaan pesanan keliru', LX, LY, hadir(t, s3 + 0.3, s4 - 0.1), 'sumber: SEC, 2013'); O.lencana('Jangan deploy hari Jumat', LX, LY, hadir(t, jg));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#c9bcfb', bawah: '#f0ebff', tirai: '#a893f3', lantai: '#dfd6fc' });
  const kata = ['Dibungkus', 'diuji', 'dicoba', 'dilepas', 'dipantau'], orang = tokoh(), A = kata.map((s, i) => label(`${i + 1}. ${s[0].toUpperCase()}${s.slice(1)}`, 2.7, ['#c2410c', '#2b3c9b', '#b3265a', HIJAU, UNGU][i], 0.42)), P = siKode(), B = tombol('DEPLOY', '#e2574c'), F = kalender('HARI', 'JUMAT'), H = Array.from({ length: 5 }, hpKecil); scene.add(orang, ...A, P, B, F, ...H);
  const s1 = K.S(1), s2 = K.S(2), w = kata.map((k) => K.W(0, k) - 0.05), akhir = K.E(2) + 0.2, tempat = (i) => [-0.75 + i * 1.2, 1.0 + i * 0.72, 0];
  return { scene, gambar(t, c, O) {
    const d = t > s2 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)); taruh(orang, [campur(-4.0, -3.4, e), 0, 0.3], 0.95); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    A.forEach((o, i) => taruh(o, tempat(i), hadir(t, w[i], s1)));
    const n = Math.max(0, w.findLastIndex((q) => t >= q)), q = maju(t, w[n], 0.45), dari = tempat(Math.max(0, n - 1)), ke = tempat(n), naik = ([x, y]) => [x + 0.75, y + 0.36, 0.1];
    if (t < s2) { const p = lompat(naik(dari), naik(ke), 0.5, n ? q : 1); taruh(P, p, 0.68 * hadir(t, w[0], s1)); P.userData.atur(t, { lihat: [0.3, 0.2] }); }
    else { taruh(P, [1.7, 0.8 + Math.abs(Math.sin(t * 5)) * 0.3, 1.0], 1.45 * hadir(t, s2)); P.userData.atur(t, {}); }
    taruh(B, t < s1 ? [1.6, 2.4, 0.2] : [0.3, 2.4, 0.2], 1.15 * (t < s1 ? hadir(t, K.mulai + 0.2, w[0] + 0.05) : hadir(t, s1 + 0.1, s2))); B.userData.atur(t, tekanan(t, K.W(1, 'Jumat') + 0.4) + tekanan(t, K.W(0, 'deploy'))); taruh(F, [3.7, 2.7, 0.2], 1.2 * hadir(t, K.W(1, 'hari') - 0.1, s2)); F.rotation.z = goyang(t, 1, 0.04);
    H.forEach((o, i) => { const x = [-0.75, 0.3, 3.2, 4.25, 5.3][i]; taruh(o, [x, 1.75 + Math.abs(Math.sin(t * 5 + i)) * 0.25, 0.3], 1.1 * hadir(t, s2 + 0.1 + i * 0.08)); o.userData.atur(t + i, { gelap: 1 }); });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Satu tombol, lima tahap', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Berani deploy hari Jumat?', LX, LY, hadir(t, s1 + 0.3, s2 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43278f');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#c9bcfb', bawah: '#f4f0ff', tirai: '#a893f3', lantai: '#dfd6fc' });
  const orang = tokoh(), B = tombol('DEPLOY', '#e2574c'), P = siKode(), H = ponsel();
  taruh(orang, [-4.05, -0.98, 0.4], 1.05, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(B, [0.1, 1.32, 0.3], 0.86, 0.08); B.userData.atur(0.9, 0.6); taruh(P, [2.5, 0.05, 1.0], 1.35, -0.1); P.userData.atur(0.9, { cemas: 1, lihat: [0.4, 0] });
  taruh(H, [4.5, 1.15, 0.2], 0.72, -0.2); H.userData.layar({ err: 1 }); scene.add(orang, B, P, H);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['SATU TOMBOL', 'LALU APA?'], 'YANG TERJADI SAAT DEPLOY'); } };
}

export const BAB = { pembuka, apa, bungkus, ujian, gladi, lepas, gagal, penutup };
export const WARNA_BAB = { pembuka: ['#c9bcfb', '#43278f'], apa: ['#bfe3ff', '#134a7c'], bungkus: ['#ffd9a8', '#8a3d00'], ujian: ['#bccbfb', '#2b3c9b'], gladi: ['#ffb9c9', '#8c1d45'], lepas: ['#a4ecbf', '#14603a'], gagal: ['#ffc2b0', '#8f2a12'], penutup: ['#c9bcfb', '#43278f'] };
