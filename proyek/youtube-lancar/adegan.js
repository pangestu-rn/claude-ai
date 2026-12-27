// Delapan bab "Kenapa video YouTube bisa lancar walau internet pelan?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bola, campur, centang, cincin, grup, hadir, halus, hp, jepit, kotak, kotakBulat, kunci,
  layar, lompat, maju, kanvas, panggung, papan, server, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', PINK = '#ff9dbb';
const PELANGI = ['#ffb648', '#7fd0ff', '#ff8fb1', '#7fdca4', '#b59bf5'];
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.3, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const lingkar = (x, a, b, r, w) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); };
const persegi = (x, a, b, w, h, isi) => { x.fillStyle = isi; x.fillRect(a, b, w, h); };
const lurus = (q) => q;

// ---------- film contoh: bola memantul di depan rumah (bidang 320 x 180) ----------
const posBola = (f) => [160 + Math.sin(f * 1.3) * 118, 142 - Math.abs(Math.sin(f * 3.2)) * 88];
function latarFilm(x) {
  persegi(x, 0, 0, 320, 180, '#9fdcff'); lingkar(x, 268, 36, 20, '#ffe27a');
  [[50, 190, 90, '#8fd47f'], [190, 210, 110, '#79c56c'], [310, 190, 80, '#8fd47f']].forEach((q) => lingkar(x, ...q)); persegi(x, 0, 150, 320, 30, '#63b05c');
  persegi(x, 40, 88, 74, 64, '#fff1d6'); x.beginPath(); x.moveTo(30, 90); x.lineTo(77, 52); x.lineTo(124, 90); x.fillStyle = '#e2574c'; x.fill();
  persegi(x, 68, 116, 20, 36, '#8a5a2b'); persegi(x, 48, 100, 15, 15, '#7fc3f0'); persegi(x, 93, 100, 15, 15, '#7fc3f0');
}
function bolaFilm(x, f) {
  const [a, b] = posBola(f); lingkar(x, a, b, 19, TINTA); lingkar(x, a, b, 17, '#ff8a2a'); lingkar(x, a - 6, b - 3, 3, TINTA); lingkar(x, a + 6, b - 3, 3, TINTA);
  x.beginPath(); x.arc(a, b + 2, 6, 0.2, 2.9); x.lineWidth = 2; x.strokeStyle = TINTA; x.stroke();
}
let kecil;
/** Film pada kotak [a, b, w, h]; q = lebar gambar dalam piksel, jadi q kecil berarti buram. */
function film(x, a, b, w, h, f, q = 960) {
  kecil ??= document.createElement('canvas'); kecil.width = q; kecil.height = Math.round((q * 9) / 16);
  const y = kecil.getContext('2d'); y.scale(q / 320, q / 320); latarFilm(y); bolaFilm(y, f);
  x.imageSmoothingEnabled = q > 200; x.drawImage(kecil, a, b, w, h); x.imageSmoothingEnabled = true;
}

// ---------- HP mendatar yang memutar video ----------
/** Keadaan: { f, q, main, buf, putar, jeda }; main dan buf 0..1 pada garis waktu, putar = sudut lingkaran tunggu. */
function hpVideo() {
  const k = kanvas(960, 600, (x, w, h, s) => {
    s ||= { f: 0 }; x.save(); x.beginPath(); x.roundRect(0, 0, w, h, 34); x.clip(); persegi(x, 0, 0, w, h, TINTA);
    if (s.kosong) persegi(x, 0, 0, w, 540, '#26314f'); else film(x, 0, 0, w, 540, s.f, s.q);
    if (s.putar != null || s.jeda) { persegi(x, 0, 0, w, 540, 'rgba(16,26,51,.45)'); }
    if (s.putar != null) { x.lineWidth = 24; x.lineCap = 'round'; x.strokeStyle = 'rgba(255,255,255,.3)'; x.beginPath(); x.arc(w / 2, 270, 82, 0, 7); x.stroke(); x.strokeStyle = '#ffffff'; x.beginPath(); x.arc(w / 2, 270, 82, s.putar, s.putar + 1.7); x.stroke(); }
    if (s.jeda) [-52, 18].forEach((d) => kotakBulat(x, w / 2 + d, 195, 36, 150, 10, '#ffffff'));
    const L = w - 80; kotakBulat(x, 40, 558, L, 22, 11, '#4a5578'); if (s.buf) kotakBulat(x, 40, 558, L * s.buf, 22, 11, '#d5dcec'); if (s.main) kotakBulat(x, 40, 558, L * s.main, 22, 11, '#ff3b30'); lingkar(x, 40 + L * (s.main ?? 0), 569, 19, '#ff3b30');
    x.restore();
  });
  const g = grup(kotak(5.0, 3.2, 0.26, '#26314f', [0, 0, 0], 0.18), layar(4.72, 2.95, k.tex, [0, 0, 0.137]));
  g.userData.layar = (s) => k.ulang({ ...s, f: +(s.f ?? 0).toFixed(2), main: +(s.main ?? 0).toFixed(3), buf: +(s.buf ?? 0).toFixed(3) });
  g.userData.layar({ f: 0 }); return g;
}
/** Browser yang halamannya tidak kunjung terbuka. */
function halaman() {
  const k = kanvas(600, 460, (x, w, h, s = 0) => { persegi(x, 0, 0, w, h, '#ffffff'); persegi(x, 0, 0, w, 64, '#cfd9ee'); kotakBulat(x, 110, 14, 460, 36, 18, '#ffffff'); ['#ff6b57', '#ffc94a', '#4fd894'].forEach((q, i) => lingkar(x, 24 + i * 28, 32, 9, q)); x.lineWidth = 20; x.lineCap = 'round'; x.strokeStyle = '#dbe3f3'; x.beginPath(); x.arc(w / 2, 210, 62, 0, 7); x.stroke(); x.strokeStyle = BIRU; x.beginPath(); x.arc(w / 2, 210, 62, s, s + 1.6); x.stroke(); tulis(x, 'Memuat...', w / 2, 360, 62, ABU, 'center', 800); });
  const g = grup(kotak(3.1, 2.42, 0.18, TINTA, [0, 0, 0], 0.12), layar(2.92, 2.24, k.tex, [0, 0, 0.1])); g.userData.layar = (a) => k.ulang(+a.toFixed(2)); return g;
}

// ---------- potongan video ----------
/** Sepotong pita film berwajah. */
function potongan(i = 0, nomor = i + 1) {
  const w = PELANGI[i % 5], m = wajah(0.2, 0.09, 0.32, -0.02), g = grup(kotak(1.12, 1.16, 0.56, TINTA, [0, 0, 0], 0.09), kotak(1.13, 0.68, 0.6, w, [0, 0, 0], 0.05), m);
  for (const y of [-0.45, 0.45]) for (let j = 0; j < 4; j++) { const l = kotak(0.14, 0.13, 0.03, '#ffffff', [-0.4 + j * 0.265, y, 0.28], 0.03); l.castShadow = false; g.add(l); }
  if (nomor) { const n = papan(0.46, 0.46, [[String(nomor), 0.34, '#ffffff']], { warna: BIRU, tebal: 0.12, r: 0.16 }); n.position.set(0.5, 0.6, 0.34); g.add(n); }
  g.userData.atur = (t, lihat, cemas) => m.userData.atur(t + i * 0.4, lihat, cemas); g.userData.atur(0); return g;
}
const deret = (n, nomor) => Array.from({ length: n }, (_, i) => potongan(i, nomor === false ? 0 : i + 1));

// ---------- si siput, alias internet pelan ----------
/** Menghadap kiri; barang diletakkan di atas cangkangnya. */
function siput() {
  const badan = kotak(2.5, 0.42, 0.8, '#ffe0a3', [0, 0.23, 0], 0.2), leher = kotak(0.55, 1.0, 0.6, '#ffe0a3', [-1.05, 0.68, 0], 0.22), m = wajah(0.15, 0.07, 0.36, 0.86);
  m.position.x = -1.05; const tanduk = [-0.16, 0.16].map((d) => { const q = grup(tabung(0.045, 0.045, 0.5, '#ffe0a3', [0, 0.25, 0], 10), bola(0.1, '#e8a95b', [0, 0.52, 0], 12)); q.position.set(-1.05 + d, 1.1, 0); q.rotation.z = -d * 1.6; return q; });
  const rumah = grup(tabung(0.88, 0.88, 0.72, '#8f7bf0', [0, 0, 0], 40)); rumah.children[0].rotation.x = Math.PI / 2; [0.62, 0.36, 0.12].forEach((r, i) => rumah.add(cincin(r, 0.07, i % 2 ? '#c9befc' : '#e5defd', [0, 0, 0.37]))); rumah.position.set(0.25, 1.05, 0);
  const papanNama = label('internet', 1.5, TINTA, 0.32); papanNama.position.set(0.25, 1.0, 0.5); const g = grup(badan, leher, m, ...tanduk, rumah, papanNama);
  g.userData.atur = (t, { jalan = 1, cemas = 0, lihat = [-0.4, 0] } = {}) => { m.userData.atur(t, lihat, cemas); badan.scale.x = 1 + Math.sin(t * 5) * 0.05 * jalan; rumah.rotation.z = Math.sin(t * 5) * 0.05 * jalan; tanduk.forEach((q, i) => (q.rotation.x = Math.sin(t * 3 + i) * 0.15)); };
  g.userData.atur(0); return g;
}

// ---------- celengan ----------
/** Celengan babi tembus pandang; potongan di dalamnya diatur oleh isi(n) 0..6. */
function celengan() {
  const kaca = new THREE.MeshStandardMaterial({ color: PINK, transparent: true, opacity: 0.34, roughness: 0.2, depthWrite: false }), b = bola(1.5, kaca, [0, 1.85, 0], 40); b.scale.set(1.18, 0.95, 0.9); b.castShadow = false; b.renderOrder = 3;
  const kepala = grup(bola(0.72, PINK, [0, 0, 0], 28), kotak(0.56, 0.4, 0.34, '#ff7fa6', [0, -0.12, 0.66], 0.14), ...[-0.12, 0.12].map((d) => bola(0.055, '#8c1d45', [d, -0.12, 0.84], 10)), ...[-0.42, 0.42].map((d) => { const q = kotak(0.32, 0.36, 0.14, '#ff7fa6', [d, 0.62, 0], 0.09); q.rotation.z = -d * 0.9; return q; }));
  const m = wajah(0.27, 0.09, 0.64, 0.18); m.children[2].visible = false; kepala.add(m); kepala.position.set(-1.55, 2.0, 0.55); kepala.rotation.y = -0.25;
  const isi = deret(6, false); isi.forEach((o, i) => { o.position.set(-0.55 + (i % 3) * 0.62, 1.2 + Math.floor(i / 3) * 0.75, 0); o.scale.setScalar(0.55); });
  const g = grup(b, kepala, kotak(0.75, 0.1, 0.3, '#8c1d45', [0.1, 3.27, 0], 0.04), ...[-0.8, 0.8].flatMap((x) => [-0.45, 0.45].map((z) => kotak(0.42, 0.62, 0.4, PINK, [x, 0.3, z], 0.13))), cincin(0.2, 0.06, PINK, [1.85, 2.0, 0]), ...isi);
  g.userData.atur = (t, n = 0, cemas = 0) => { m.userData.atur(t, [0.3, 0]); kepala.rotation.z = cemas ? Math.sin(t * 16) * 0.05 : Math.sin(t * 2) * 0.03; isi.forEach((o, i) => { const s = jepit(n - i); o.visible = s > 0.02; o.scale.setScalar(Math.max(0.001, 0.55 * s)); o.userData.atur(t); }); };
  g.userData.atur(0); return g;
}

// ---------- gambar film satu per satu ----------
/** jenis: 'utuh' | 'bola' (hanya bagian yang berubah) */
function lembar(f, jenis = 'utuh', w = 2.1) {
  const k = kanvas(480, 270, (x) => { if (jenis === 'utuh') film(x, 0, 0, 480, 270, f, 480); else { persegi(x, 0, 0, 480, 270, '#ffffff'); for (let i = 0; i < 16; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2) persegi(x, i * 30, j * 30, 30, 30, '#e4e9f4'); x.scale(1.5, 1.5); bolaFilm(x, f); } });
  return grup(kotak(w + 0.14, (w * 9) / 16 + 0.14, 0.08, jenis === 'utuh' ? '#ffffff' : '#ff8a2a', [0, 0, 0], 0.05), layar(w, (w * 9) / 16, k.tex, [0, 0, 0.046]));
}

// ---------- gudang, pengukur kecepatan ----------
function gudang() {
  const atap = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 2.0, 3, 1), new THREE.MeshStandardMaterial({ color: '#e2574c', roughness: 0.6 })); atap.rotation.x = -Math.PI / 2; atap.scale.set(1, 1, 0.55); atap.position.set(0, 2.88, 0); atap.castShadow = true;
  const m = wajah(0.36, 0.13, 1.02, 2.0), g = grup(kotak(2.7, 2.4, 1.8, '#fff1d6', [0, 1.2, 0], 0.1), kotak(1.7, 1.25, 0.1, '#4a5578', [0, 0.65, 0.9], 0.05), ...[0, 1, 2].map((i) => kotak(1.7, 0.05, 0.12, '#6d7fa8', [0, 0.35 + i * 0.35, 0.91], 0.01)), m, atap);
  g.userData.atur = (t, lihat = [-0.4, 0]) => m.userData.atur(t, lihat); return g;
}
function pengukur() {
  const jarum = grup(kotak(0.1, 1.05, 0.08, TINTA, [0, 0.45, 0], 0.04)); jarum.position.z = 0.28;
  const busur = ['#e2574c', '#ffcf3f', '#2fbf7f'].map((w, i) => { const c = cincin(1.12, 0.17, w, [0, 0, 0.12], Math.PI / 3 - 0.05); c.rotation.z = Math.PI - ((i + 1) * Math.PI) / 3 + 0.025; return c; });
  const alas = tabung(1.5, 1.5, 0.16, '#ffffff', [0, 0.1, 0], 48); alas.rotation.x = Math.PI / 2; const nama = label('kecepatan', 1.8, TINTA, 0.32); nama.position.set(0, -0.62, 0.2);
  const g = grup(alas, ...busur, jarum, bola(0.15, TINTA, [0, 0, 0.28], 16), nama); g.userData.atur = (k) => { jarum.rotation.z = campur(1.25, -1.25, k); }; return g;
}
/** Menu kualitas; keadaan = nomor pilihan. */
const PILIH = ['Otomatis', 'Hemat data', '1080p', '720p', '360p'];
const menuHp = () => hp((x, w, h, s) => {
  persegi(x, 0, 0, w, h, '#f4f6fc'); film(x, 0, 70, w, 338, 1.4, 960); tulis(x, 'Kualitas', 46, 490, 74, TINTA, 'left');
  PILIH.forEach((q, i) => { const y = 560 + i * 126, on = s === i; kotakBulat(x, 34, y, w - 68, 108, 26, on ? BIRU : '#ffffff'); tulis(x, q, 74, y + 56, 60, on ? '#ffffff' : TINTA, 'left', 800); lingkar(x, w - 88, y + 54, 26, on ? '#ffffff' : '#c5cde0'); lingkar(x, w - 88, y + 54, on ? 14 : 19, on ? BIRU : '#ffffff'); });
}, -1);

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#ffcf9e', bawah: '#fff0dd', tirai: '#f7ab62', lantai: '#fbdfbf' });
  const orang = tokoh(), V = hpVideo(), H = halaman(), Sp = siput(), P = deret(5), T = label('?', 0.95, KUNING, 0.6, TINTA); scene.add(orang, V, H, Sp, ...P, T);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [-3.8, 0, 0.6], 0.92); orang.userData.atur(t, { kanan: t > s2 && t < s3 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.6, 0], kejut: t > K.W(0, 'Tapi') && t < s3 ? 0.8 : 0 });
    const g = halus(maju(t, s1 - 0.1, 0.6)), a = hadir(t, -1, s3 - 0.05);
    taruh(V, [campur(1.9, 0.55, g), campur(3.35, 3.6, g), 0], campur(0.94, 0.68, g) * a, -0.06); V.userData.layar({ f: t, main: 0.1 + t * 0.03, buf: 0.45 + t * 0.03 });
    taruh(H, [4.0, 3.55, 0.1], hadir(t, s1 + 0.1, s3 - 0.05), -0.12); H.userData.layar(t * 5); taruh(T, [2.4, 2.1 + goyang(t, 1, 0.08), 1.0], 1.15 * hadir(t, s2, s3 - 0.05));
    taruh(Sp, [kunci(t, [[0, 4.6], [s3, 0.6]], lurus), 0, 1.4], 0.92 * hadir(t, -1, s3 - 0.05)); Sp.userData.atur(t);
    P.forEach((o, i) => { taruh(o, [-1.0 + i * 1.25, 1.35 + Math.abs(Math.sin(t * 3 + i * 0.6)) * 0.2, 0.8], 1.05 * hadir(t, s3 + 0.5 + i * 0.2)); o.userData.atur(t); });
    kam(c, kunci(t, [[0, [0, 3.6, 13]], [s1, [0, 3.4, 12.6]], [judul, [0, 3.2, 12.2]]]));
    if (t > judul) O.judulBesar(['Internet pelan,', 'video lancar?'], '5 TRIK DI BALIK YOUTUBE', 1230, 230, maju(t, judul + 0.05, 0.9), '#8a3d00');
  } };
}

// ---------- 1. potong ----------
function potong(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), P = deret(5), V = hpVideo(), Sp = siput(), X = silang(), D = label('beberapa detik', 2.7, HIJAU, 0.36), ca = centang(); scene.add(orang, ...P, V, Sp, X, D, ca);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ds = K.W(0, 'Kalau') - 0.1, bl = K.W(1, 'dipotong') - 0.1, dt = K.W(1, 'Satu') - 0.1, U = 2.0;
  // Tiap potongan digendong siput dari kanan ke HP, satu per satu.
  const tiba = [s3 - 0.1, s3 + U, s3 + 2 * U], berangkat = [s2 + 0.3, s3, s3 + U];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s3, kejut: t > ds && t < s1 ? 0.8 : 0 });
    const pisah = halus(maju(t, bl, 0.7)), pergi = halus(maju(t, s2 - 0.1, 0.6)), besar = hadir(t, K.mulai);
    const n = tiba.filter((q) => t >= q).length, ke = berangkat.findLastIndex((q) => t >= q), pj = ke < 0 ? 0 : maju(t, berangkat[ke], tiba[ke] - berangkat[ke]);
    const xs = campur(3.85, 2.3, pj);
    P.forEach((o, i) => {
      const jarak = campur(1.12, 1.4, pisah), awal = [2.1 + (i - 2) * jarak, 3.0 + pisah * (Math.sin(t * 2.5 + i) * 0.09), 0], anti = [3.45 + (i % 3) * 0.85, 4.2 - Math.floor(i / 3) * 0.95, -0.2];
      let p = campur(awal, anti, pergi), s = campur(1.0, 0.56, pergi);
      if (i <= ke && t < tiba[i]) p = campur(p, [xs + 0.25, 2.35, 1.4], halus(maju(t, berangkat[i] - 0.0, 0.35)));
      if (t >= tiba[i]) { const m = maju(t, tiba[i], 0.4); p = lompat([2.55, 2.35, 1.4], [0.6, 2.8, 0.2], 0.5, m); s *= 1 - halus(m); }
      taruh(o, p, s * besar); o.userData.atur(t);
    });
    taruh(D, [2.1, 1.55, 0.3], hadir(t, dt, s2 - 0.05)); taruh(X, [2.1, 3.0, 1.0], 1.3 * hadir(t, ds + 1.0, s1 - 0.1));
    taruh(V, [0.1, 3.0, -0.2], 0.78 * hadir(t, s2), 0.05); V.userData.layar(n ? { f: t, main: Math.min(0.9, (t - s3) * 0.05), buf: n * 0.2 } : { f: 0, kosong: 1, putar: t * 5 });
    taruh(Sp, t < s2 ? [campur(4.3, 3.0, maju(t, ds, 5)), 0, 1.4] : [xs, 0, 1.4], (t < s2 ? 0.7 * hadir(t, ds, s1) : 0.92 * hadir(t, s2))); Sp.userData.atur(t, { cemas: t < s1 ? 1 : 0 }); taruh(ca, [-1.75, 4.2, 0.6], 0.6 * hadir(t, s3 + 0.6));
    kamBiasa(c, t, K);
    O.lencana('Satu video utuh: berat!', 1130, 72, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Dipotong beberapa detik', 1130, 72, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Diminta satu per satu', 1130, 72, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Potongan 1 sampai, langsung putar', 1130, 72, hadir(t, s3 + 0.2));
  } };
}

// ---------- 2. tabung ----------
function tabungan(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f59ab8', lantai: '#fbd9e4' });
  const orang = tokoh(), V = hpVideo(), C = celengan(), Sp = siput(), P = deret(3, false), B = label('BUFFER', 2.1, MERAH, 0.46), Z = label('Zzz', 1.1, UNGU, 0.42); scene.add(orang, V, C, Sp, ...P, B, Z);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), nm = K.W(1, 'Namanya') - 0.1, gr = K.W(1, 'garis') - 0.1, hb = K.W(3, 'habis') + 0.1;
  const isi = (t) => kunci(t, [[K.S(0) + 0.8, 0], [s1 + 1.6, 4], [s2 - 0.3, 6], [s2 + 1, 6], [s3, 2], [hb, 0]], lurus);
  return { scene, gambar(t, c, O) {
    const habis = t > hb, macet = t > s2, n = isi(t), z = halus(maju(t, gr - 0.2, 0.7)) * (1 - halus(maju(t, s2 - 0.3, 0.6)));
    pandu(orang, t, O, { senyum: t < s3, kejut: habis ? 1 : 0 });
    const main = 0.08 + (Math.min(t, hb) - K.mulai) * 0.022; taruh(V, [campur(0.3, 1.9, z), campur(3.7, 3.0, z), campur(0, 1.6, z)], campur(0.72, 0.98, z) * hadir(t, K.mulai)); V.userData.layar({ f: Math.min(t, hb), main, buf: Math.min(0.96, main + n * 0.07), ...(habis ? { putar: t * 5 } : {}) });
    taruh(C, [3.55, 0, -0.2], campur(0.9, 0.8, z) * hadir(t, K.mulai + 0.4)); C.userData.atur(t, n, t > s3 ? 1 : 0);
    // potongan melompat dari siput ke celengan
    taruh(Sp, [campur(0.9, 0.6, z), 0, 1.5], 0.84 * hadir(t, K.S(0)) * (1 - z)); Sp.userData.atur(t, { jalan: macet ? 0 : 1, cemas: macet ? 1 : 0 }); taruh(Z, [-0.5, 1.95 + goyang(t, 0, 0.08), 1.5], hadir(t, s2 + 0.3));
    P.forEach((o, i) => { const p = ((t - K.S(0)) * 0.5 + i / 3) % 1; taruh(o, lompat([1.1, 1.8, 1.5], [3.65, 3.0, 0.2], 1.0, p), t > K.S(0) + 0.4 && t < gr - 0.4 ? 0.6 * Math.min(1, p * 7, (1 - p) * 7) : 0); });
    taruh(B, [3.45, 3.55, 1.5], hadir(t, nm, gr - 0.1));
    kamBiasa(c, t, K);
    O.lencana('Diam-diam menabung', 1130, 72, hadir(t, K.S(0) + 0.3, nm - 0.1)); O.lencana('Buffer = tabungan video', 1130, 72, hadir(t, nm, s2 - 0.1)); O.lencana('Internet tersendat? Pakai tabungan', 1130, 72, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Tabungan habis', 1130, 72, hadir(t, hb));
    O.titik('Ini tabungannya', [2.75, 1.95, 1.8], hadir(t, gr + 0.4, s2 - 0.3));
  } };
}

// ---------- 3. ukuran ----------
function ukuran(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const kartu = [960, 72, 40].map((q, i) => { const k = kanvas(480, 270, (x) => film(x, 0, 0, 480, 270, 1.4, q)), n = label(['tajam', 'sedang', 'buram'][i], 1.5, [HIJAU, BIRU, MERAH][i], 0.36), w = [2.5, 1.95, 1.45][i]; n.position.set(0, -(w * 9) / 32 - 0.42, 0.1); return grup(kotak(w + 0.16, (w * 9) / 16 + 0.16, 0.14, '#ffffff', [0, 0, 0], 0.07), layar(w, (w * 9) / 16, k.tex, [0, 0, 0.076]), n); });
  const batang = [[5, HIJAU, '1080p', '5 Mbps'], [0.7, MERAH, '360p', '0,7 Mbps']].map(([v, w, n, m]) => { const a = kotak(1, 0.85, 0.7, w, [0.5, 0, 0], 0.08), l = label(n, 1.5, TINTA, 0.42), r = label(m, 1.9, '#ffffff', 0.4, w); l.position.set(0.75, 0.88, 0.2); const g = grup(a, l, r); g.userData.atur = (k, s) => { a.scale.x = Math.max(0.01, v * 0.92 * k); a.position.x = v * 0.46 * k; r.visible = s > 0.01; r.scale.setScalar(Math.max(s, 0.001)); r.position.set(v > 1 ? 3.6 : 1.8, 0, 0.42); }; return g; });
  const orang = tokoh(), V = hpVideo(), G = pengukur(), P = [potongan(3, 0), potongan(2, 0)], Sp = siput(); scene.add(orang, ...kartu, ...batang, V, G, ...P, Sp);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), k5 = K.W(1, '5 Mbps') - 0.1, y3 = K.W(1, 'Yang 360p') - 0.1, k7 = K.W(1, '0,7') - 0.1, lb = K.W(2, 'melambat') - 0.1, br = K.W(3, 'mendadak') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s2 || t > s3 + 3, kejut: t > lb && t < s3 ? 0.7 : 0 });
    kartu.forEach((o, i) => { taruh(o, [[0.3, 2.95, 4.9][i], 3.0 + goyang(t, i, 0.04), 0.3], hadir(t, K.S(0) + 0.5 + i * 0.7, s1 - 0.05)); });
    taruh(batang[0], [-0.5, 3.45, 0.2], hadir(t, s1, s2 - 0.05)); batang[0].userData.atur(halus(maju(t, s1 + 0.2, 1.2)), hadir(t, k5)); taruh(batang[1], [-0.5, 1.4, 0.2], hadir(t, y3, s2 - 0.05)); batang[1].userData.atur(halus(maju(t, y3 + 0.2, 0.6)), hadir(t, k7));
    const d = hadir(t, s2), buram = t > br, z = halus(maju(t, s3 - 0.1, 0.7));
    taruh(V, campur([0.75, 3.35, 0], [1.9, 3.2, 0.8], z), campur(0.78, 0.95, z) * d); V.userData.layar({ f: t, q: buram ? 44 : 960, main: 0.2 + (t - s2) * 0.02, buf: 0.45 + (t - s2) * 0.02 });
    taruh(G, [4.15, 3.05, 0], 0.9 * d * (1 - z)); G.userData.atur(kunci(t, [[lb - 0.1, 0.85], [lb + 0.8, 0.12]]) + Math.sin(t * 7) * 0.02);
    P.forEach((o, i) => { const on = i ? t > lb + 0.7 : t < lb + 0.7, p = ((t - s2) * 0.42) % 1; taruh(o, lompat([5.1, 1.0, 1.2], [1.4, 1.6, 0.6], 0.5, p), on && t < s3 ? (i ? 0.5 : 1.0) * d * Math.min(1, p * 7, (1 - p) * 7) : 0); o.userData.atur(t); });
    taruh(Sp, [kunci(t, [[s3, 4.2], [K.selesai, 1.0]], lurus), 0, 1.9], 0.72 * hadir(t, s3)); Sp.userData.atur(t);
    kamBiasa(c, t, K);
    O.lencana('Satu potongan, banyak ukuran', 1130, 72, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Kebutuhan internet', 1130, 72, hadir(t, s1 + 0.3, s2 - 0.1), 'angka dari YouTube, kira-kira'); O.lencana('Kecepatan terus dipantau', 1130, 72, hadir(t, s2 + 0.3, lb - 0.05)); O.lencana('Melambat? Ambil yang kecil', 1130, 72, hadir(t, lb + 0.2, s3 - 0.1)); O.lencana('Buram, tapi tetap jalan', 1130, 72, hadir(t, br + 0.3));
  } };
}

// ---------- 4. berubah ----------
function berubah(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const F = Array.from({ length: 5 }, (_, i) => lembar(0.35 + i * 0.22)), T = Array.from({ length: 16 }, (_, i) => lembar(i * 0.2, 'utuh', 2.3)), R = Array.from({ length: 6 }, (_, i) => lembar(0.35 + i * 0.22, i ? 'bola' : 'utuh', 1.75)), X = silang();
  const k = kanvas(960, 540, (x, w, h, s = { f: 0, m: 0 }) => { x.save(); x.scale(3, 3); latarFilm(x); x.globalAlpha = 0.62 * s.m; persegi(x, 0, 0, 320, 180, '#e9eef8'); x.globalAlpha = 1; bolaFilm(x, s.f); if (s.m > 0.5) { const [a, b] = posBola(s.f); x.lineWidth = 4; x.strokeStyle = '#e2574c'; x.setLineDash([8, 5]); x.strokeRect(a - 26, b - 26, 52, 52); } x.restore(); });
  const V = grup(kotak(5.5, 3.2, 0.2, '#ffffff', [0, 0, 0], 0.12), layar(5.3, 2.98, k.tex, [0, 0, 0.11])), orang = tokoh(); scene.add(orang, ...F, ...T, ...R, X, V);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), n30 = K.W(0, '30') - 0.1, sl = K.W(2, 'Selebihnya') - 0.1, rm = K.W(3, 'Rumah') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2, kejut: t > s1 && t < s2 ? 0.8 : 0 });
    F.forEach((o, i) => { taruh(o, [-0.9 + i * 1.15, 3.95 - i * 0.55 + goyang(t, i, 0.03), 0.1 + i * 0.3], 0.95 * hadir(t, K.S(0) + 0.3 + i * 0.3, s1 - 0.05), -0.12); });
    T.forEach((o, i) => { const m = s1 + 0.1 + i * 0.16, j = maju(t, m, 0.3); taruh(o, [2.2 + Math.sin(i * 2.4) * 0.16, 0.25 + i * 0.235 + 2.2 * (1 - halus(j)), 0.3], t > m ? hadir(t, m, s2 - 0.05, 0.25) : 0); o.rotation.x = -1.15; o.rotation.z = Math.sin(i * 3.1) * 0.06; });
    taruh(X, [4.55, 2.6, 0.9], 1.0 * hadir(t, s1 + 2.6, s2 - 0.05));
    R.forEach((o, i) => { taruh(o, [0.15 + (i % 3) * 2.12, 3.75 - Math.floor(i / 3) * 1.65 + goyang(t, i, 0.03), 0.3], hadir(t, i ? sl + (i - 1) * 0.28 : s2 + 0.3, s3 - 0.05)); });
    taruh(V, [2.0, 2.75, 0], hadir(t, s3), -0.05); k.ulang({ f: +t.toFixed(2), m: +halus(maju(t, rm, 0.7)).toFixed(2) });
    kamBiasa(c, t, K);
    O.lencana('30 gambar setiap detik', 1130, 72, hadir(t, n30, s1 - 0.1)); O.lencana('Semua utuh? Berat!', 1130, 72, hadir(t, s1 + 0.5, s2 - 0.1)); O.lencana('Kirim yang berubah saja', 1130, 72, hadir(t, sl, s3 - 0.1)); O.lencana('Yang diam tidak dikirim lagi', 1130, 72, hadir(t, rm + 0.2));
    O.titik('Gambar utuh', [0.15, 4.35, 0.4], 0.9 * hadir(t, s2 + 0.6, sl + 0.1));
  } };
}

// ---------- 5. gudang ----------
function gudangBab(K) {
  const scene = panggung({ atas: '#bccbfb', bawah: '#eaf0ff', tirai: '#93a9f3', lantai: '#d6e0fc' });
  const orang = tokoh(), S = server('PUSAT DATA'), V = hpVideo(), G = gudang(), P = deret(4, false), J = deret(3, false), gn = label('GUDANG VIDEO', 2.6, BIRU, 0.36), ramai = label('lagi ramai!', 2.0, MERAH, 0.38), ca = centang();
  const jauh = (p) => [campur(2.2, -0.1, p) + Math.sin(p * Math.PI) * 3.3, 0.12, campur(-3.6, 1.6, p) + Math.sin(p * Math.PI * 2) * 0.9], titik = Array.from({ length: 34 }, (_, i) => { const q = tabung(0.1, 0.1, 0.05, '#6d7fa8', jauh(i / 33), 14); q.castShadow = false; return q; }); const jalan = grup(...titik), dekat = grup(...Array.from({ length: 7 }, (_, i) => tabung(0.14, 0.14, 0.06, HIJAU, [campur(2.7, 0.7, i / 6), 0.06, 1.75], 14)));
  scene.add(orang, S, V, G, ...P, ...J, gn, ramai, ca, jalan, dekat);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), jh = K.W(0, 'Video') - 0.1, rm = K.W(2, 'ramai') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2 });
    taruh(S, [2.3, 0, -4.0], 0.95 * hadir(t, K.mulai), -0.2); S.userData.atur(t, { sibuk: 0.8, lihat: [-0.6, 0] }); taruh(V, [-0.7, 1.75, 0.8], 0.6 * hadir(t, K.mulai), 0.12); V.userData.layar({ f: t, main: 0.2 + (t - K.mulai) * 0.02, buf: 0.45 + (t - K.mulai) * 0.02 });
    taruh(jalan, [0, 0, 0], t > jh ? 1 : 0); titik.forEach((o, i) => o.scale.setScalar(Math.max(0.001, hadir(t, jh + i * 0.05))));
    J.forEach((o, i) => { const p = ((t - jh) * (t > s3 ? 0.07 : 0.11) + i / 3) % 1, q = jauh(p); taruh(o, [q[0], 0.55 + Math.abs(Math.sin(t * 6 + i)) * 0.08, q[2]], t > jh + 1 && t < s1 ? 0.62 * Math.min(1, p * 8, (1 - p) * 8) * hadir(t, jh + 1, s1 - 0.05) : 0); o.userData.atur(t); });
    taruh(G, [3.5, 0, 0.6], 0.98 * hadir(t, s1 + 0.4), -0.15); G.userData.atur(t); taruh(gn, [3.5, 4.2, 0.7], hadir(t, s1 + 1.0));
    P.forEach((o, i) => { let p = [2.2 + i * 0.76, 0.95 + goyang(t, i), 1.95], s = 0.6 * hadir(t, s2 + 0.4 + i * 0.35, s3 - 0.05); if (t > s2) p = lompat([2.3, 3.6, -2.6], p, 1.0, halus(maju(t, s2 + 0.4 + i * 0.35, 0.6))); if (t > s3) { const q = ((t - s3) * 0.8 + i / 4) % 1; p = lompat([3.2, 0.95, 1.8], [0.5, 1.5, 1.4], 0.35, q); s = 0.62 * Math.min(1, q * 7, (1 - q) * 7); } taruh(o, p, s); o.userData.atur(t); });
    taruh(ramai, [3.45, 2.85, 2.0], hadir(t, rm, s3 - 0.05)); taruh(dekat, [0, 0, 0], t > s3 ? 1 : 0); taruh(ca, [-1.75, 3.1, 1.0], 0.62 * hadir(t, s3 + 0.9));
    kamBiasa(c, t, K);
    O.lencana('Pusat data bisa sangat jauh', 1130, 72, hadir(t, jh + 0.4, s1 - 0.1)); O.lencana('Server di penyedia internet', 1130, 72, hadir(t, s1 + 0.5, s2 - 0.1)); O.lencana('Menyimpan video yang ramai', 1130, 72, hadir(t, s2 + 0.4, s3 - 0.1)); O.lencana('Jalannya jadi pendek', 1130, 72, hadir(t, s3 + 0.2));
  } };
}

// ---------- 6. tips ----------
function tips(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), M = menuHp(), V = hpVideo(), C = celengan(), ca = centang(), P = deret(3, false); scene.add(orang, M, V, C, ca, ...P);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ot = K.W(1, 'otomatis') - 0.1, hm = K.W(2, 'hemat') - 0.1, br = K.W(2, 'Gambarnya') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s1 });
    const macet = t < ot || (t > s2 && t < hm), a = hadir(t, K.mulai, s3 - 0.05), z = hadir(t, s3); taruh(M, [0.35, 2.55, 0.3], 1.0 * a, 0.08); M.userData.layar(t < ot ? 2 : t < hm ? 0 : 1);
    taruh(V, t < s3 ? [3.75, 3.3, 0] : [0.7, 3.4, 0], 0.72 * (a + z), t < s3 ? -0.1 : 0); const main = 0.2 + (Math.min(t, s3 + 0.5) - K.mulai) * 0.015;
    V.userData.layar(t > s3 + 0.5 ? { f: s3 + 0.5, jeda: 1, main, buf: Math.min(0.95, main + 0.05 + (t - s3) * 0.13) } : { f: macet ? 1.4 : t, q: t > br - 0.6 ? 60 : 960, main, buf: main + (macet ? 0 : 0.25), ...(macet ? { putar: t * 5 } : {}) });
    taruh(ca, [4.0, 1.35, 0.6], 0.75 * (hadir(t, ot + 0.5, s2 - 0.05) + hadir(t, hm + 0.5, s3 - 0.05)));
    taruh(C, [3.6, 0, 0], 0.92 * z); const n = jepit((t - s3 - 0.6) * 2.2, 0, 6); C.userData.atur(t, n); P.forEach((o, i) => { const p = ((t - s3) * 0.9 + i / 3) % 1; taruh(o, [3.7, campur(4.75, 3.1, p), 0.2], t > s3 + 0.5 && n < 6 ? 0.55 * Math.min(1, p * 7, (1 - p) * 7) : 0); });
    kamBiasa(c, t, K);
    O.lencana('Buka Setelan, lalu Kualitas', 1130, 72, hadir(t, K.S(0) + 1.4, s1 - 0.1)); O.lencana('Pilih otomatis', 1130, 72, hadir(t, ot, s2 - 0.1)); O.lencana('Pilih hemat data', 1130, 72, hadir(t, hm, s3 - 0.1)); O.lencana('Jeda sebentar, biar menabung', 1130, 72, hadir(t, s3 + 0.2));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffcf9e', bawah: '#fff0dd', tirai: '#f7ab62', lantai: '#fbdfbf' });
  const orang = tokoh(), Sp = siput(), V = hpVideo(), A = hpVideo(), B = hpVideo(), P = potongan(0, 0), l1 = label('tajam, macet', 2.5, MERAH, 0.38), l2 = label('buram, lancar', 2.6, HIJAU, 0.38), at = label('atau', 1.1, KUNING, 0.38, TINTA); scene.add(orang, Sp, V, A, B, P, l1, l2, at);
  const s1 = K.S(1), s2 = K.S(2), aj = K.W(1, 'Gambar') - 0.1, bu = K.W(1, 'atau') - 0.1, akhir = K.E(2) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s2 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)), a = hadir(t, K.mulai, s1 - 0.05), z = hadir(t, s2);
    taruh(orang, [campur(-4.0, -3.4, e), 0, 0.3], 0.95); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    taruh(V, [2.1, 3.45, 0], 0.88 * a, -0.05); V.userData.layar({ f: t, main: 0.5 + (t - K.mulai) * 0.03, buf: 0.9 });
    taruh(Sp, d ? [2.2, 0, 0.8] : [kunci(t, [[K.mulai, 4.2], [s1, 1.2]], lurus), 0, 1.4], 0.92 * a + 1.15 * z); Sp.userData.atur(t, { lihat: d ? [0, 0] : [-0.4, 0] }); taruh(P, [2.5, 2.8 + Math.abs(Math.sin(t * 4)) * 0.15, 0.8], 0.95 * z * (1 - e)); P.userData.atur(t);
    taruh(A, [0.35, 3.2, 0], 0.66 * hadir(t, aj, s2 - 0.05)); A.userData.layar({ f: 1.4, main: 0.3, buf: 0.3, putar: t * 5 }); taruh(l1, [0.35, 1.55, 0.3], hadir(t, aj + 0.3, s2 - 0.05));
    taruh(B, [4.05, 3.2, 0], 0.66 * hadir(t, bu, s2 - 0.05)); B.userData.layar({ f: t, q: 44, main: 0.3 + (t - s1) * 0.03, buf: 0.8 }); taruh(l2, [4.05, 1.55, 0.3], hadir(t, bu + 0.3, s2 - 0.05)); taruh(at, [2.2, 2.4, 0.8], hadir(t, bu, s2 - 0.05));
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
    O.lencana('Internet pelan, video pintar', 1130, 72, hadir(t, K.W(0, 'Videonya') - 0.1, s1 - 0.1)); O.lencana('Tulis di komentar', 1240, 72, hadir(t, K.W(1, 'Tulis') - 0.1, s2 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#8a3d00');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#ffcf9e', bawah: '#fff4e6', tirai: '#f7ab62', lantai: '#fbdfbf' });
  const orang = tokoh(), V = hpVideo(), Sp = siput();
  taruh(orang, [-4.05, -0.98, 0.4], 1.05, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.2] });
  taruh(V, [3.35, 1.25, 0], 0.78, -0.12); V.userData.layar({ f: 1.05, main: 0.45, buf: 0.8 }); taruh(Sp, [0.25, -0.5, 1.6], 0.95, 0.1); Sp.userData.atur(0.9);
  scene.add(orang, V, Sp);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['INTERNET PELAN', 'VIDEO LANCAR?'], '5 TRIK YOUTUBE'); } };
}

export const BAB = { pembuka, potong, tabung: tabungan, ukuran, berubah, gudang: gudangBab, tips, penutup };
export const WARNA_BAB = { pembuka: ['#ffcf9e', '#8a3d00'], potong: ['#a9e0f5', '#0f4f6e'], tabung: ['#ffc3d6', '#8c1d45'], ukuran: ['#ffe08a', '#7a4a00'], berubah: ['#a4ecbf', '#14603a'], gudang: ['#bccbfb', '#2b3c9b'], tips: ['#ffb9a3', '#8c2a12'], penutup: ['#ffcf9e', '#8a3d00'] };
