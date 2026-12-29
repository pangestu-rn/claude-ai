// Sembilan bab "Kenapa AI butuh kartu grafis?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bahan, bola, campur, centang, cincin, grup, hadir, halus, jepit, kanvas, kotak, kotakBulat, kunci, layar,
  maju, panggung, papan, rak, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b4fd0', KUNING = '#ffcf3f', ABU = '#5b6785', JINGGA = '#d9661f', TOSKA = '#167d86';
const LX = 1130, LY = 72;
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const garis = (o, t, i = 0) => goyang(t, i, 0.03) + o;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.3, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };

// ---------- robot ----------
/** Robot AI. Agent ungu membawa sabuk alat; chatbot biru tidak. */
function robot({ nama = 'AGENT', gelap = UNGU, muda = '#a99be8', sabuk = nama === 'AGENT' } = {}) {
  const g = grup(), badan = grup(), kepala = grup();
  const PUTIH = '#f4f1ff', nyala = new THREE.MeshBasicMaterial({ color: '#7fe9ff' });
  g.add(badan);
  badan.add(kotak(1.5, 1.15, 0.95, PUTIH, [0, 1.35, 0], 0.32), tabung(0.42, 0.26, 0.3, muda, [0, 0.68, 0]), tabung(0.22, 0.22, 0.3, muda, [0, 2.0, 0]));
  badan.add(taruh(papan(1.12, 0.36, [[nama, 0.25, '#ffffff']], { warna: gelap, tebal: 0.08, r: 0.03 }), [0, 1.52, 0.49]));
  if (sabuk) badan.add(kotak(1.56, 0.2, 1.02, '#8a5a2b', [0, 1.05, 0], 0.08), kotak(0.24, 0.26, 0.08, KUNING, [0, 1.05, 0.52], 0.04), kotak(0.26, 0.32, 0.16, '#a8713a', [-0.48, 1.0, 0.54], 0.05), kotak(0.26, 0.32, 0.16, '#a8713a', [0.48, 1.0, 0.54], 0.05), kotak(0.08, 0.3, 0.06, '#cfd6e4', [-0.48, 1.24, 0.54], 0.02), kotak(0.08, 0.26, 0.06, '#e2574c', [0.48, 1.22, 0.54], 0.02));
  kepala.position.set(0, 2.1, 0);
  kepala.add(kotak(2.1, 1.55, 1.35, PUTIH, [0, 0.82, 0], 0.36), kotak(1.7, 1.12, 0.1, '#1b2350', [0, 0.82, 0.66], 0.24));
  const antena = grup(tabung(0.05, 0.05, 0.4, muda, [0, 1.75, 0], 10), bola(0.15, '#ffb648', [0, 2.02, 0], 16)); kepala.add(antena);
  for (const s of [-1, 1]) kepala.add(kotak(0.2, 0.6, 0.6, gelap, [s * 1.1, 0.82, 0], 0.09));
  const mata = [-0.4, 0.4].map((x) => { const m = kotak(0.24, 0.36, 0.04, nyala, [x, 0.95, 0.73], 0.1); m.castShadow = false; kepala.add(m); return m; });
  const senyum = cincin(0.17, 0.04, nyala, [0, 0.56, 0.73], Math.PI), mulut = kotak(0.4, 0.2, 0.04, nyala, [0, 0.48, 0.73], 0.08);
  for (const m of [senyum, mulut]) m.castShadow = false;
  const keringat = grup(bola(0.13, '#8fd0ff', [0, 0, 0], 14), taruh(tabung(0.005, 0.11, 0.22, '#8fd0ff', [0, 0, 0], 14), [0, 0.13, 0]));
  const topi = grup(tabung(0.66, 0.62, 0.5, '#ffffff', [0, 0.2, 0]), ...[[0, 0.66, 0, 0.5], [-0.45, 0.6, 0, 0.4], [0.45, 0.6, 0, 0.4], [0, 0.6, 0.4, 0.38]].map(([x, y, z, r]) => bola(r, '#ffffff', [x, y, z])));
  kepala.add(senyum, mulut, keringat, topi); badan.add(kepala);
  const lengan = [-1, 1].map((s) => { const b = grup(kotak(0.32, 0.8, 0.34, muda, [0, -0.32, 0], 0.14), bola(0.23, PUTIH, [0, -0.82, 0], 16)); b.position.set(s * 0.93, 1.72, 0); badan.add(b); return b; });
  const POSE = { turun: [0, 0.15], jelas: [0.9, 0.3], depan: [1.4, 0.1], samping: [0.2, 1.45], atas: [0.1, 2.5], tulis: [1.1, -0.25] };
  g.userData.atur = (t, { kiri = 'turun', kanan = 'turun', lihat = [0, 0], cemas = 0, ucap = false, koki = 0, tidur = false } = {}) => {
    badan.position.y = 0.16 + Math.sin(t * 2.3) * 0.07;
    kepala.rotation.set(-lihat[1] * 0.15, lihat[0] * 0.3, Math.sin(t * 1.5) * 0.03);
    const kedip = tidur || (t + 0.9) % 3.1 < 0.12 ? 0.12 : 1;
    mata.forEach((m, i) => { m.scale.set(1 + cemas * 0.2, kedip * (1 + cemas * 0.2), 1); m.position.x = (i ? 0.4 : -0.4) + lihat[0] * 0.09; });
    mulut.visible = ucap; mulut.scale.y = 0.5 + 0.9 * Math.abs(Math.sin(t * 13));
    senyum.visible = !ucap; senyum.rotation.z = cemas > 0.5 ? 0 : Math.PI; senyum.position.y = cemas > 0.5 ? 0.42 : 0.56;
    taruh(keringat, [0.93, 1.35 - ((t * 0.7) % 1) * 0.35, 0.72], cemas); taruh(topi, [0, 1.52, 0], koki); antena.visible = koki < 0.05;
    [kiri, kanan].forEach((n, i) => { const p = typeof n === 'string' ? POSE[n] : n; lengan[i].rotation.set(-p[0] + (n === 'tulis' ? Math.sin(t * 14 + i * 2) * 0.14 : Math.sin(t * 2.4 + i) * 0.06), 0, (i ? 1 : -1) * p[1]); });
  };
  g.userData.atur(0);
  return g;
}

// ---------- papan yang bisa berubah ----------
/** Papan kanvas: gambar(x, w, h, keadaan) dalam 200 piksel per satuan. */
function papanUbah(w, h, gambar, awal, warna = '#ffffff') {
  const g = grup(kotak(w + 0.14, h + 0.14, 0.18, warna, [0, 0, 0], 0.14));
  const k = kanvas(Math.round(w * 200), Math.round(h * 200), (x, a, b, s) => gambar(x, a, b, s ?? awal));
  g.add(layar(w, h, k.tex, [0, 0, 0.1])); g.userData.layar = (s) => k.ulang(s); return g;
}
const ai = () => robot({ nama: 'AI', gelap: BIRU, muda: '#8fb4ee', sabuk: false });
const batang = (judul, isi, kaki, w = 5.2) => papanUbah(w, 1.25 + isi.length * 0.95, (x, a, b, k) => {
  tulis(x, judul, a / 2, 62, 56, TINTA, 'center', 900, a - 60);
  isi.forEach(([q, v, s, c], i) => { const y = 124 + i * 190; tulis(x, q, 50, y + 26, 48, ABU, 'left', 800); kotakBulat(x, 50, y + 60, a - 100, 80, 24, '#eef2fb'); kotakBulat(x, 50, y + 60, Math.max(14, (a - 100) * v * k), 80, Math.min(24, 7 + v * 60), c); if (s && k > 0.4) tulis(x, s, a - 54, y + 26, 58, c, 'right'); });
  tulis(x, kaki, a / 2, b - 34, 34, ABU, 'center', 700, a - 60);
}, 0);
function laptop() {
  const L = papanUbah(2.9, 1.9, (x, w, h, n) => {
    kotakBulat(x, 0, 0, w, h, 20, '#1d2145');
    [[0, 260, '#ff8fb8'], [1, 330, '#7fd0ff'], [1, 220, '#ffd479'], [2, 270, '#7fe9c0'], [1, 180, '#c9a8ff'], [1, 300, '#7fd0ff'], [0, 90, '#ff8fb8']].forEach(([d, p, c], i) => { const k = jepit(n - i); if (k > 0) kotakBulat(x, 40 + d * 50, 32 + i * 47, Math.max(20, p * k), 24, 12, c); });
  }, 7, '#cfd6e4');
  const g = grup(kotak(3.1, 0.16, 1.7, '#cfd6e4', [0, 0.08, 0.5], 0.06), kotak(2.6, 0.04, 0.9, '#7c86a6', [0, 0.17, 0.4], 0.02), taruh(L, [0, 1.25, -0.38])); L.rotation.x = -0.14;
  g.userData.layar = L.userData.layar; return g;
}
const temanA = () => tokoh({ jaket: '#2fbf7f', rambut: '#4a332a', rambut2: '#74503f', panjang: true, kumis: false, kacamata: false });
const temanB = () => tokoh({ jaket: '#e2574c', rambut: '#22232e', rambut2: '#3a3c4d', kacamata: true, kumis: false });
const temanC = () => tokoh({ jaket: '#6b4fd0', rambut: '#74503f', rambut2: '#4a332a', kacamata: false, kumis: false });
const UNGU_LATAR = { atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' };

// ---------- properti episode ini ----------
/** Kartu grafis berwajah dengan dua kipas. */
function gpu(warna = '#2f9e6b', nama = 'GPU') {
  const kipas = [-1, 1].map((s) => {
    const b = grup(...Array.from({ length: 7 }, (_, i) => { const a = kotak(0.2, 0.56, 0.06, '#5a6a96', [0, 0.36, 0], 0.05); a.rotation.y = 0.5; const q = grup(a); q.rotation.z = (i / 7) * Math.PI * 2; return q; }), bola(0.16, '#cfd6e4', [0, 0, 0.03], 16));
    b.position.set(s * 1.32, 0, 0.4); return b;
  });
  const lubang = [-1, 1].map((s) => { const o = tabung(0.72, 0.72, 0.06, '#1b2350', [s * 1.32, 0, 0.32], 36); o.rotation.x = Math.PI / 2; return o; });
  const w = wajah(0.27, 0.15, 0.4, 0.16), g = grup(kotak(4.5, 1.85, 0.64, warna, [0, 0, 0], 0.16), kotak(4.7, 0.18, 0.5, '#1b2350', [0, 1.0, 0], 0.05), kotak(0.14, 2.35, 0.8, '#cfd6e4', [-2.36, -0.05, 0], 0.03), kotak(1.9, 0.24, 0.16, '#f2b632', [-0.5, -1.03, 0], 0.03), ...lubang, ...[-1, 1].map((s) => cincin(0.74, 0.06, '#ffffff', [s * 1.32, 0, 0.35])), ...kipas, w,
    taruh(papan(0.86, 0.34, [[nama, 0.26, '#ffffff']], { warna: '#1b2350', tebal: 0.06, r: 0.03 }), [0, -0.52, 0.34]));
  g.userData.atur = (t, { putar = 6, lihat = [0, 0], cemas = 0 } = {}) => { kipas.forEach((b, i) => { b.rotation.z = -t * putar + i; }); w.userData.atur(t, lihat, cemas); };
  g.userData.atur(0); return g;
}
/** Keping persegi berwajah: CPU atau TPU. */
function keping(nama = 'CPU', warna = '#3f6fc4') {
  const w = wajah(0.36, 0.17, 0.27, 0.2), kaki = [];
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) kaki.push(kotak(0.14, 0.3, 0.1, '#f2b632', [-0.75 + i * 0.3, s * 1.14, 0], 0.03), kotak(0.3, 0.14, 0.1, '#f2b632', [s * 1.14, -0.75 + i * 0.3, 0], 0.03));
  const g = grup(kotak(2.1, 2.1, 0.34, '#1b2350', [0, 0, 0], 0.1), kotak(1.66, 1.66, 0.2, warna, [0, 0, 0.14], 0.12), ...kaki, w, taruh(papan(0.95, 0.4, [[nama, 0.32, '#ffffff']], { warna: '#1b2350', tebal: 0.06, r: 0.03 }), [0, -0.5, 0.26]));
  g.userData.atur = (t, lihat = [0, 0], cemas = 0) => w.userData.atur(t, lihat, cemas); g.userData.atur(0); return g;
}
const profesor = () => tokoh({ jaket: '#7b86a8', rambut: '#e9ecf4', rambut2: '#ffffff', celana: '#39456b' });
const SERAGAM = ['#e2574c', '#e2574c', '#d94a40'], RAMBUT = ['#22232e', '#4a332a', '#74503f'];
/** Rombongan anak SD kecil. atur(t, tampak, girang). */
function rombongan(kolom, baris, jx = 0.62, jz = 0.62) {
  const A = [];
  for (let r = 0; r < baris; r++) for (let k = 0; k < kolom; k++) {
    const i = r * kolom + k, tangan = grup(kotak(0.12, 0.34, 0.12, '#ffffff', [0, 0.14, 0], 0.04), bola(0.08, '#f3dfc8', [0, 0.35, 0], 8)); tangan.position.set(0.24, 0.46, 0);
    const mata = [-0.09, 0.09].map((x) => kotak(0.06, 0.09, 0.02, '#20222b', [x, 0.86, 0.225], 0.01));
    const o = grup(kotak(0.36, 0.2, 0.28, SERAGAM[i % 3], [0, 0.14, 0], 0.06), kotak(0.38, 0.34, 0.28, '#ffffff', [0, 0.4, 0], 0.08), kotak(0.46, 0.44, 0.42, '#f3dfc8', [0, 0.82, 0], 0.1), kotak(0.5, 0.18, 0.46, RAMBUT[(i * 5) % 3], [0, 1.05, 0], 0.07), ...mata, tangan);
    o.position.set((k - (kolom - 1) / 2) * jx + (r % 2) * jx * 0.35, r * 0.5, -r * jz); o.userData = { i, tangan, y: r * 0.5 }; A.push(o);
  }
  const g = grup(...A);
  g.userData.atur = (t, n = 1, girang = 0) => A.forEach((o) => { const { i, tangan, y } = o.userData; const s = jepit(n * A.length - i); o.scale.setScalar(Math.max(s, 1e-4)); o.visible = s > 0.01; o.position.y = y + girang * Math.abs(Math.sin(t * 6 + i * 1.3)) * 0.13; tangan.rotation.x = girang > 0.3 ? 0 : 1.2 + Math.sin(t * 9 + i) * 0.2; });
  g.userData.atur(0); return g;
}
/** Papan tulis dengan soal perkalian. Keadaan: jumlah soal yang sudah dijawab. */
const SOAL = [[7, 8], [6, 4], [9, 3], [5, 7], [8, 8], [4, 9]];
const papanTulis = (w = 3.4, h = 2.4) => papanUbah(w, h, (x, a, b, n) => {
  kotakBulat(x, 0, 0, a, b, 14, '#1f5a46'); const j = (b - 40) / 3;
  SOAL.forEach(([p, q], i) => { const cx = a * (i % 2 ? 0.75 : 0.25), y = 20 + j * (Math.floor(i / 2) + 0.5); tulis(x, `${p} × ${q} = ${i < n ? p * q : '…'}`, cx, y, 66, i < n ? '#ffe08a' : '#ffffff', 'center', 800, a / 2 - 30); });
}, 0, '#8a5a2b');
/** Pemandangan game sebagai fungsi warna, supaya bisa digambar kasar atau halus. */
function warnaGame(u, v, g) {
  const bukit = 0.62 + Math.sin(u * 7 + 1) * 0.07, awan = Math.hypot((u - 0.25 - g * 0.02) / 1.9, v - 0.2) < 0.06 || Math.hypot((u - 0.33 - g * 0.02) / 1.6, v - 0.17) < 0.055;
  const kx = 0.45, ky = 0.55 - Math.abs(Math.sin(g * 1.6)) * 0.14;
  if (Math.abs(u - kx) < 0.05 && Math.abs(v - ky) < 0.09) return Math.abs(v - ky + 0.03) < 0.022 && (Math.abs(u - kx - 0.02) < 0.01 || Math.abs(u - kx + 0.02) < 0.01) ? '#1b2350' : '#ff8a3d';
  if (Math.hypot((u - 0.68) * 1.78, v - 0.33) < 0.055 || Math.hypot((u - 0.8) * 1.78, v - 0.33) < 0.055) return KUNING;
  if (Math.hypot((u - 0.88) * 1.78, v - 0.14) < 0.09) return '#fff3b0';
  if (v > 0.84) return (Math.floor(u * 16 + g) % 2) ? '#a8643a' : '#b9744a';
  if (v > 0.78) return '#4fae5a';
  if (v > bukit) return '#86d08a';
  return awan ? '#ffffff' : v < 0.4 ? '#7cc6f5' : '#a6dcfa';
}
/** Monitor. Keadaan: [kolom titik, bagian yang sudah berwarna 0..1, langkah gerak]. */
function monitor(w = 4.6) {
  const h = (w * 9) / 16, L = papanUbah(w, h, (x, a, b, [n, isi, g]) => {
    const m = Math.round((n * 9) / 16), p = a / n, q = b / m, celah = n <= 48 ? 2 : 0; x.fillStyle = '#141d38'; x.fillRect(0, 0, a, b);
    for (let i = 0; i < n * m; i++) { if (((i * 7919) % (n * m)) / (n * m) >= isi) continue; const k = i % n, r = Math.floor(i / n); x.fillStyle = warnaGame((k + 0.5) / n, (r + 0.5) / m, g); x.fillRect(k * p, r * q, p - celah + (celah ? 0 : 1), q - celah + (celah ? 0 : 1)); }
  }, [96, 1, 0], '#1b2350');
  const g = grup(L, kotak(0.3, 0.7, 0.2, '#39456b', [0, -h / 2 - 0.3, -0.1], 0.05), kotak(1.5, 0.12, 0.8, '#39456b', [0, -h / 2 - 0.66, 0], 0.05)); g.userData.layar = L.userData.layar; return g;
}
/** Foto latihan sederhana: 0 kucing, 1 mobil, 2 bunga. */
const foto = (j) => papanUbah(1.35, 1.35, (x, a) => {
  x.fillStyle = ['#ffe3b8', '#cfeaff', '#dff5d8'][j]; x.fillRect(0, 0, a, a); const O = (p, q, r, c) => { x.beginPath(); x.arc(p, q, r, 0, 7); x.fillStyle = c; x.fill(); }, S = (P, c) => { x.beginPath(); P.forEach((v, i) => (i ? x.lineTo(...v) : x.moveTo(...v))); x.fillStyle = c; x.fill(); };
  if (j === 0) { S([[62, 120], [70, 40], [125, 80]], '#f0943f'); S([[208, 120], [200, 40], [145, 80]], '#f0943f'); O(135, 145, 82, '#f0943f'); O(105, 135, 13, TINTA); O(165, 135, 13, TINTA); S([[123, 163], [147, 163], [135, 178]], '#8a3a2a'); }
  if (j === 1) { kotakBulat(x, 78, 78, 118, 70, 22, '#7fb3ff'); kotakBulat(x, 30, 125, 210, 66, 24, '#3f6fc4'); O(85, 194, 27, TINTA); O(188, 194, 27, TINTA); O(85, 194, 11, '#fff'); O(188, 194, 11, '#fff'); }
  if (j === 2) { x.fillStyle = '#3f9a52'; x.fillRect(128, 140, 14, 110); for (let i = 0; i < 6; i++) O(135 + Math.cos(i * 1.047) * 46, 108 + Math.sin(i * 1.047) * 46, 32, '#ff7fae'); O(135, 108, 30, KUNING); }
}, 0);
/** Titik inti: satu titik per inti. cpu 24 titik, gpu 160 × 136 = 21.760 titik. */
const inti = (gpuKah) => papanUbah(gpuKah ? 3.3 : 1.9, 3.5, (x, a, b, k) => {
  tulis(x, gpuKah ? 'GPU' : 'CPU', a / 2, 54, 70, gpuKah ? HIJAU : BIRU); tulis(x, gpuKah ? '21.760 inti kecil' : '24 inti', a / 2, b - 50, 54, TINTA, 'center', 900, a - 30);
  if (!gpuKah) { for (let i = 0; i < 24 * k; i++) kotakBulat(x, a / 2 - 138 + (i % 4) * 72, 112 + Math.floor(i / 4) * 78, 58, 62, 12, BIRU); return; }
  const p = (a - 40) / 160, q = (b - 210) / 136; x.fillStyle = '#d5f2e3'; x.fillRect(20, 104, a - 40, b - 210); x.fillStyle = '#1f9a62';
  for (let i = 0, n = 21760 * k; i < n; i++) x.fillRect(20 + (i % 160) * p, 104 + Math.floor(i / 160) * q, p * 0.72, q * 0.72);
}, 0);
const LATAR = { hitung: { atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' }, lomba: { atas: '#a4ecbf', bawah: '#e6faee', tirai: '#79d79d', lantai: '#c8f0d7' }, layar: { atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' }, sejarah: { atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f8a27c', lantai: '#fbdccb' }, beda: { atas: '#d3ec9a', bawah: '#f4fadf', tirai: '#b8d973', lantai: '#e3f0c0' }, pusat: { atas: '#9fe3e6', bawah: '#e4f8f9', tirai: '#74cfd3', lantai: '#c5ecee' }, perlu: { atas: '#ffb9d2', bawah: '#ffeaf2', tirai: '#f795b8', lantai: '#fbd5e2' } };
const ANGKA = ['0,42', '−1,7', '0,08', '2,31', '−0,5', '1,16', '0,93', '−2,4', '0,77', '3,05', '−0,1', '1,88'];
const WA = ['#ffffff', '#ffe08a', '#d9e8ff', '#ffd3e2', '#d5f2e3'];
const angka = (i, u = 0.34) => papan(1.18, 0.6, [[ANGKA[i % 12], u, TINTA]], { warna: WA[i % 5], tebal: 0.24 });

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), M = monitor(4.4), G = gpu(), R = ai(), KG = [0, 1].map(() => gpu('#d9661f')), tn = label('?', 1.1, MERAH, 0.7);
  scene.add(orang, M, G, R, ...KG, tn);
  const s1 = K.S(1), s2 = K.S(2), ju = K.W(1, 'justru') - 0.1, la = K.W(2, 'Lalu') - 0.1, judul = K.E(2) + 0.1;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul - 0.2, 0.5));
    taruh(orang, [-4.3, 0, 0.6], 0.92, 0.12); orang.userData.atur(t, { kanan: t > la && t < judul ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t > ju && t < s2 ? 0.7 : 0, senyum: t > judul });
    M.userData.layar([96, 1, +(Math.floor(t * 15) / 15).toFixed(2)]); taruh(M, [1.5, 3.25, -0.4], hadir(t, 0.05, s1));
    taruh(G, [campur(1.5, campur(0.2, 0.7, j), halus(maju(t, s1 - 0.2, 0.5))), campur(1.25, campur(2.4, 1.35, j), halus(maju(t, s1 - 0.2, 0.5))) + goyang(t), 0.7], campur(0.62, campur(0.8, 0.72, j), halus(maju(t, s1 - 0.2, 0.5))) * hadir(t, 0.2), -0.1); G.userData.atur(t, { putar: 9, lihat: [t > s1 ? 0.7 : 0, t < s1 ? 0.5 : 0] });
    taruh(R, [campur(3.7, 3.7, j), 0, 0.2], campur(0.95, 0.6, j) * hadir(t, ju), -0.3); R.userData.atur(t, { kiri: t < s2 || t > judul ? 'atas' : 'jelas', kanan: t < s2 ? 'atas' : 'jelas', lihat: [-0.5, 0] });
    KG.forEach((o, i) => { taruh(o, [0.2, i ? 4.1 : 0.95, 0.3], 0.55 * hadir(t, ju + 0.35 + i * 0.25, s2)); o.userData.atur(t + i, { putar: 9, lihat: [0.7, 0] }); });
    taruh(tn, [0.2, 4.2 + goyang(t), 0.3], 0.95 * hadir(t, la, judul));
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
    O.lencana('Dibuat untuk game', LX, LY, hadir(t, 0.8, s1 - 0.1)); O.lencana('Sekarang diborong AI', LX, LY, hadir(t, ju, s2 - 0.1));
    if (t > judul) O.judulBesar(['Kenapa AI butuh', 'kartu grafis?'], 'BUKAN BUAT MAIN GAME', 1180, 330, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. hitung ----------
function hitung(K) {
  const scene = panggung(LATAR.hitung);
  const orang = tokoh(), R = ai(), N = Array.from({ length: 12 }, (_, i) => angka(i)), kt = label('kucing', 2.1, JINGGA, 0.44), kali = ['2,31', '×', '0,42', '=', '0,97'].map((q, i) => papan(i % 2 ? 0.55 : 1.4, 0.9, [[q, i % 2 ? 0.6 : 0.48, i === 4 ? '#ffffff' : TINTA]], { warna: i === 4 ? HIJAU : i % 2 ? '#a9d3f5' : '#ffffff', tebal: 0.24 })), H = papan(5.4, 1.5, [['Aku suka makan …', 0.52, TINTA]]), kn = label('nasi', 1.5, HIJAU, 0.44), P = papanUbah(5.0, 1.7, (x, a, b, n) => { tulis(x, n, a / 2, 120, 150, MERAH, 'center', 900, a - 50); tulis(x, 'perkalian untuk satu potong kata', a / 2, 268, 54, TINTA, 'center', 800, a - 50); }, '0'), mudah = papan(2.6, 1.7, [['7 × 8 = 56', 0.44, HIJAU], ['gampang', 0.32, ABU]]), berat = papan(2.6, 1.7, [['× miliaran', 0.46, MERAH], ['ini beratnya', 0.32, ABU]]), bk = papan(1.7, 2.1, [['BUKU', 0.38, '#ffffff'], ['JAWABAN', 0.32, '#ffffff']], { warna: '#8a5a2b', tebal: 0.4 }), x1 = silang();
  scene.add(orang, R, ...N, kt, ...kali, H, kn, P, mudah, berat, bk, x1);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), is = K.W(0, 'Isinya') - 0.1, dk = K.W(1, 'dikalikan') - 0.15, bt = K.W(2, 'butuh') - 0.1, yb = K.W(3, 'Yang berat') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    const kiri = t < s1; taruh(R, kiri ? [-0.1, 0, 0] : [4.0, 0, 0.2], (kiri ? 1.02 : 0.85) * (kiri ? hadir(t, K.mulai + 0.1, s1) : hadir(t, s1, s3)), kiri ? 0.1 : -0.3); R.userData.atur(t, { kiri: kiri ? 'jelas' : 'tulis', kanan: kiri ? 'jelas' : 'tulis', lihat: [kiri ? 0.5 : -0.6, 0], ucap: t > K.W(2, 'memunculkan') && t < K.W(2, 'memunculkan') + 1 });
    taruh(bk, [3.1, 2.7 + goyang(t), 0], 1.05 * hadir(t, K.S(0) + 0.2, is)); taruh(x1, [3.95, 3.65 + goyang(t), 0.5], 0.8 * hadir(t, K.W(0, 'tidak'), is));
    N.forEach((o, i) => { taruh(o, [2.1 + (i % 3) * 1.2, 4.1 - Math.floor(i / 3) * 0.85 + goyang(t, i), 0.2], 0.92 * hadir(t, is + 0.1 + i * 0.1, s1)); });
    const ub = halus(maju(t, s1 + 0.9, 0.5)); taruh(kt, [0.2, 3.95 + goyang(t), 0.2], hadir(t, s1, s2) );
    [1, 2].forEach((_, i) => { const o = N[[3, 8][i]]; if (t > s1) taruh(o, [-0.55 + i * 1.5, 2.85 + goyang(t, i), 0.3], ub * (1 - halus(maju(t, s2 - 0.3, 0.3)))); });
    kali.forEach((o, i) => taruh(o, [[-1.5, -0.55, 0.4, 1.35, 2.3][i], 1.7 + goyang(t, i, 0.03), 0.6], 0.85 * hadir(t, dk + (i === 4 ? 0.9 : i * 0.12), s2)));
    taruh(H, [0.55, garis(3.9, t), 0], 0.88 * hadir(t, s2, s3)); taruh(kn, [2.0, 3.9 + goyang(t), 0.3], 0.95 * hadir(t, bt + 1.6, s3)); taruh(P, [0.55, garis(1.95, t), 0.2], 0.88 * hadir(t, bt, s3));
    P.userData.layar(t < bt + 0.4 ? '1.000' : t < bt + 0.8 ? '1.000.000' : 'MILIARAN');
    taruh(mudah, [-0.4, 2.7 + goyang(t), 0.1], 1.05 * hadir(t, s3)); taruh(berat, [2.8, 2.7 + goyang(t, 1), 0.1], 1.05 * hadir(t, yb));
    kamBiasa(c, t, K);
    O.lencana('Bukan buku jawaban', LX, LY, hadir(t, K.S(0) + 0.2, is - 0.1)); O.lencana('Isinya miliaran angka', LX, LY, hadir(t, is, s1 - 0.1)); O.lencana('Kata jadi angka', LX, LY, hadir(t, s1 + 0.2, dk - 0.1)); O.lencana('Lalu dikali dan dijumlah', LX, LY, hadir(t, dk, s2 - 0.1)); O.lencana('Mudah, tapi banyak', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 2. lomba ----------
function lomba(K) {
  const scene = panggung(LATAR.lomba);
  const orang = tokoh(), P = profesor(), A = rombongan(7, 3), TK = papanTulis(4.4, 1.5), a1 = label('1 PROFESOR', 2.4, ABU, 0.38), a2 = label('1.000 ANAK SD', 3.0, MERAH, 0.38), J = papan(4.2, 1.9, [['10.000', 0.86, HIJAU], ['soal perkalian', 0.36, TINTA]]), C = keping('CPU'), G = gpu(), w1 = papan(2.7, 1.25, [['± 2 jam 47 menit', 0.32, MERAH], ['1 detik per soal', 0.24, ABU]]), w2 = papan(2.7, 1.25, [['50 detik', 0.5, HIJAU], ['5 detik per soal', 0.24, ABU]]), ct = centang();
  scene.add(orang, P, A, TK, a1, a2, J, C, G, w1, w2, ct);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), an = K.W(1, 'atau') - 0.1, kg = K.W(3, 'Kartu') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > K.W(0, 'Siapa') && t < s1 ? 'pikir' : 'tunjuk' });
    taruh(J, [1.4, 3.65 + goyang(t), 0], hadir(t, K.S(0) + 0.3, s1)); taruh(TK, [1.4, 1.75 + goyang(t, 1, 0.03), 0.2], 0.95 * hadir(t, K.W(0, 'soal'), s1));
    taruh(P, [-0.9, 0.35, 0.2], 0.66 * hadir(t, s1), 0.15); P.userData.atur(t, { kanan: t < s2 ? 'jelas' : 'turun', lihat: [t > s2 ? 0.7 : 0.2, t > s2 && t < s3 ? 0 : 0.2], kejut: t > s2 && t < s3 ? 1 : 0 });
    taruh(A, [2.95, 0.5, 0.9], 0.88 * hadir(t, an)); A.userData.atur(t, jepit((t - an) / 1.2), t > s2 && t < s3 ? 1 : 0.1);
    taruh(a1, [-0.9, 3.95 + goyang(t), 0.3], 0.88 * hadir(t, s1 + 0.3, s2)); taruh(a2, [2.9, 3.45 + goyang(t, 1), 0.3], 0.95 * hadir(t, an + 0.3, s2));
    taruh(w1, [-0.9, 4.0 + goyang(t), 0.3], 0.86 * hadir(t, s2 + 1.3, s3)); taruh(w2, [2.9, 3.75 + goyang(t, 1), 0.3], 0.95 * hadir(t, s2 + 0.2, s3)); taruh(ct, [4.35, 4.3, 0.5], 0.5 * hadir(t, s2 + 0.5, s3));
    taruh(C, [-0.9, 4.08 + goyang(t), 0.3], 0.5 * hadir(t, s3)); C.userData.atur(t, [0, -0.6]); taruh(G, [2.9, 3.75 + goyang(t, 1), 0.3], 0.68 * hadir(t, kg)); G.userData.atur(t, { lihat: [0, -0.5] });
    kamBiasa(c, t, K);
    O.lencana('Siapa lebih cepat?', LX, LY, hadir(t, K.W(0, 'Siapa'), s2 - 0.1)); O.lencana('Contoh hitungan', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('CPU = profesor', LX, LY, hadir(t, s3 + 0.2, kg - 0.1)); O.lencana('GPU = rombongan anak SD', LX, LY, hadir(t, kg));
  } };
}

// ---------- 3. layar ----------
function layarBab(K) {
  const scene = panggung(LATAR.layar);
  const orang = tokoh(), M = monitor(5.4), A = rombongan(8, 1, 0.66), k1 = papan(2.5, 1.3, [['1920 × 1080', 0.36, TINTA], ['2.073.600 titik', 0.3, MERAH]]), k2 = papan(2.5, 1.3, [['60 kali', 0.46, BIRU], ['tiap detik', 0.32, TINTA]]), B1 = papanUbah(2.6, 2.3, (x, a, b) => { tulis(x, 'GAME', a / 2, 52, 66, JINGGA); for (let i = 0; i < 40; i++) { x.fillStyle = warnaGame(((i % 8) + 0.5) / 8, (Math.floor(i / 8) + 0.5) / 5, 0); x.fillRect(56 + (i % 8) * 52, 104 + Math.floor(i / 8) * 52, 47, 47); } tulis(x, 'jutaan titik', a / 2, b - 40, 48, TINTA, 'center', 800); }, 0), B2 = papanUbah(2.6, 2.3, (x, a, b) => { tulis(x, 'AI', a / 2, 52, 66, BIRU); for (let i = 0; i < 12; i++) { kotakBulat(x, 44 + (i % 3) * 146, 104 + Math.floor(i / 3) * 66, 136, 56, 12, WA[1 + (i % 4)]); tulis(x, ANGKA[i], 112 + (i % 3) * 146, 133 + Math.floor(i / 3) * 66, 38, TINTA); } tulis(x, 'miliaran angka', a / 2, b - 40, 48, TINTA, 'center', 800); }, 0), sama = label('MIRIP', 1.5, HIJAU, 0.4), ci = ['Sederhana', 'Banyak', 'Bisa dibagi'].map((q, i) => label(q, 1.95, [BIRU, JINGGA, UNGU][i], 0.32));
  scene.add(orang, M, A, k1, k2, B1, B2, sama, ...ci);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ti = K.W(0, 'Karena') - 0.1, wr = K.W(1, 'Di game') - 0.1, pk = K.W(2, 'Jadi') - 0.1, h = ['Sederhana', 'banyak', 'bisa'].map((q) => K.W(3, q) - 0.1);
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    const g = +(Math.floor(t * 15) / 15).toFixed(2), n = t < ti + 0.3 ? 96 : t < s1 ? 32 : t < wr ? 48 : 96;
    M.userData.layar(t > s2 ? [32, +jepit((t - s2 - 0.3) / 1.6).toFixed(2), 0] : [n, 1, t > wr || t < ti ? g : 0]);
    const kc = halus(maju(t, s1 - 0.2, 0.5)), kd = halus(maju(t, s2 - 0.2, 0.5)); taruh(M, [campur(campur(1.4, 0.35, kc), 1.4, kd), campur(campur(2.75, 2.85, kc), 3.35, kd), -0.2], campur(campur(1, 0.76, kc), 0.72, kd) * hadir(t, K.mulai + 0.1, s3));
    taruh(k1, [3.75, 3.55 + goyang(t), 0.2], 0.92 * hadir(t, s1 + 0.2, s2)); taruh(k2, [3.75, 1.95 + goyang(t, 1), 0.2], 0.92 * hadir(t, wr, s2));
    taruh(A, [1.35, 0.85, 1.0], 0.88 * hadir(t, pk - 0.8, s3)); A.userData.atur(t, jepit((t - pk + 0.8) / 1.0), 1);
    taruh(B1, [-0.7, 2.95 + goyang(t, 0, 0.03), 0], hadir(t, s3)); taruh(B2, [3.3, 2.95 + goyang(t, 1, 0.03), 0], hadir(t, s3 + 0.3)); taruh(sama, [1.3, 3.0 + goyang(t, 2), 0.4], 0.95 * hadir(t, K.W(3, 'mirip') - 0.1));
    ci.forEach((o, i) => taruh(o, [-0.85 + i * 2.15, 1.25 + goyang(t, i, 0.03), 0.6], hadir(t, h[i])));
    kamBiasa(c, t, K);
    O.lencana('Layar = penuh titik', LX, LY, hadir(t, ti, s1 - 0.1)); O.lencana('Sekitar 2 juta titik', LX, LY, hadir(t, s1 + 0.2, wr - 0.1)); O.lencana('Dihitung ulang terus', LX, LY, hadir(t, wr, s2 - 0.1)); O.lencana('Dikerjakan bersamaan', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Polanya mirip', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 4. sejarah ----------
function sejarah(K) {
  const scene = panggung(LATAR.sejarah);
  const orang = tokoh(), F = [0, 1, 2].map(foto), tebak = ['KUCING', 'MOBIL', 'BUNGA'].map((q, i) => label(q, 1.6, [JINGGA, BIRU, HIJAU][i], 0.34)), R = robot({ nama: 'ALEX', gelap: MERAH, muda: '#f0a49c', sabuk: false }), G = [gpu('#5b6785', '2012'), gpu('#5b6785', '2012')], th = papan(2.6, 1.2, [['2012', 0.72, MERAH]]), jf = papan(2.7, 1.3, [['1,2 juta', 0.5, BIRU], ['gambar latihan', 0.3, TINTA]]), hari = Array.from({ length: 6 }, (_, i) => papan(0.72, 0.86, [['HARI', 0.17, MERAH], [String(i + 1), 0.44, TINTA]], {})), B = batang('Salah tebak, makin kecil makin baik', [['AlexNet', 0.153 / 0.3, '15,3%', '#2fbf7f'], ['Peringkat kedua', 0.262 / 0.3, '26,2%', '#e2574c']], 'Lomba ImageNet 2012, salah dalam 5 tebakan', 5.4), T = [temanA(), temanB(), temanC()], G3 = [0, 1, 2].map((i) => gpu(['#2fbf7f', '#e2574c', '#6b4fd0'][i]));
  scene.add(orang, ...F, ...tebak, R, ...G, th, jf, ...hari, B, ...T, ...G3);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), lo = K.W(0, 'lomba') - 0.1, al = K.W(1, 'Alatnya') - 0.1, hs = K.W(2, 'Hasilnya') - 0.1, bl = K.W(1, 'belajar') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    taruh(th, [1.3, 4.0 + goyang(t), 0], hadir(t, K.S(0), s1)); F.forEach((o, i) => { taruh(o, [t < s1 ? -0.6 + i * 1.95 : 0.95 + i * 1.42, (t < s1 ? 2.4 : 3.8) + goyang(t, i), 0.2], t < s1 ? 1.15 * hadir(t, lo - 0.6 + i * 0.2, s1) : 0.9 * hadir(t, bl + i * 0.2, al)); }); tebak.forEach((o, i) => taruh(o, [-0.6 + i * 1.95, 1.3 + goyang(t, i), 0.5], hadir(t, lo + 0.5 + i * 0.3, s1)));
    taruh(R, [t < s2 ? -0.9 : 3.9, 0.1, 0.2], 0.92 * hadir(t, s1, hs), t < s2 ? 0.25 : -0.3); R.userData.atur(t, { kiri: 'tulis', kanan: 'tulis', lihat: [t < s2 ? 0.7 : -0.6, 0.2] }); taruh(jf, [2.1, 2.2 + goyang(t), 0.3], hadir(t, bl + 0.6, al));
    G.forEach((o, i) => { taruh(o, [t < s2 ? 2.4 : 0.6, (t < s2 ? 3.55 : 2.85) - i * (t < s2 ? 1.85 : 1.45), 0.2], (t < s2 ? 0.8 : 0.62) * hadir(t, al + i * 0.3, hs), -0.1); o.userData.atur(t + i, { putar: t > s2 ? 14 : 6, lihat: [t > s2 ? 0.6 : -0.6, 0] }); });
    hari.forEach((o, i) => taruh(o, [-1.35 + i * 0.86, 4.1 + goyang(t, i, 0.03), 0.3], 0.98 * hadir(t, s2 + i * 0.3, hs)));
    taruh(B, [1.35, garis(2.75, t), 0], 1.05 * hadir(t, hs, s3)); B.userData.layar(+halus(maju(t, hs + 0.3, 1)).toFixed(2));
    T.forEach((o, i) => { taruh(o, [-1.2 + i * 2.5, 0.15, 0.2], 0.72 * hadir(t, s3 + i * 0.25), 0); o.userData.atur(t, { kiri: 'atas', kanan: 'atas', senyum: true, lihat: [0, 0.4] }); }); G3.forEach((o, i) => { taruh(o, [-1.2 + i * 2.5, 3.8 + goyang(t, i), 0.4], 0.46 * hadir(t, s3 + 0.3 + i * 0.25)); o.userData.atur(t, { lihat: [0, -0.4] }); });
    kamBiasa(c, t, K);
    O.lencana('Lomba mengenali gambar', LX, LY, hadir(t, lo, s1 - 0.1)); O.lencana('Namanya AlexNet', LX, LY, hadir(t, s1 + 0.2, al - 0.1)); O.lencana('Dua kartu untuk game', LX, LY, hadir(t, al, s2 - 0.1)); O.lencana('Latihan 5 sampai 6 hari', LX, LY, hadir(t, s2 + 0.2, hs - 0.1)); O.lencana('Menang jauh!', LX, LY, hadir(t, hs + 0.2, s3 - 0.1)); O.lencana('Lalu banyak yang ikut', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 5. beda ----------
function beda(K) {
  const scene = panggung(LATAR.beda);
  const orang = tokoh(), I1 = inti(false), I2 = inti(true), P = profesor(), an = rombongan(1, 1), a1 = label('1 inti CPU', 2.2, BIRU, 0.36), a2 = label('1 inti GPU', 2.2, HIJAU, 0.36), bs = papan(2.1, 1.2, [['banyak jenis', 0.29, TINTA], ['pekerjaan', 0.29, TINTA]]), bk = papan(2.1, 1.2, [['hitungan', 0.29, TINTA], ['sederhana', 0.29, TINTA]]);
  const jalur = (n, w) => grup(kotak(4.6, 0.62 * n + 0.2, 0.14, w, [0, 0, 0], 0.08), ...Array.from({ length: Math.max(0, n - 1) }, (_, i) => kotak(4.3, 0.04, 0.02, '#ffffff', [0, (i - (n - 2) / 2) * 0.62, 0.08], 0.01)));
  const j1 = jalur(1, '#7c89ab'), j2 = jalur(4, '#2f9e6b'), n1 = label('Memori biasa', 2.6, ABU, 0.34), n2 = label('Memori kartu grafis', 3.5, HIJAU, 0.34), b1 = [0, 1, 2].map((i) => angka(i)), b2 = Array.from({ length: 16 }, (_, i) => angka(i)), kd = grup(kotak(3.2, 0.2, 1.4, '#2f9e6b', [0, 0.1, 0], 0.05), kotak(0.2, 1.7, 1.4, '#2f9e6b', [-1.5, 0.9, 0], 0.05), kotak(0.2, 1.7, 1.4, '#2f9e6b', [1.5, 0.9, 0], 0.05), taruh(label('MEMORI', 2.0, HIJAU, 0.36), [0, 0.55, 0.75])), md = grup(kotak(3.9, 2.0, 1.1, '#ff8fb8', [0, 0, 0], 0.2), taruh(papan(2.2, 0.7, [['MODEL', 0.5, '#ffffff']], { warna: '#8f1f4b', tebal: 0.06 }), [0, -0.5, 0.56])), mw = wajah(0.5, 0.19, 0.58, 0.5);
  md.add(mw); scene.add(orang, I1, I2, P, an, a1, a2, bs, bk, j1, j2, n1, n2, ...b1, ...b2, kd, md);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), g2 = K.W(0, 'Satu kartu') - 0.1, sk = K.W(1, 'Satu inti') - 0.1, jr = K.W(2, 'dengan') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    I1.userData.layar(+jepit((t - K.S(0) - 0.3) / 1.5).toFixed(2)); taruh(I1, [-1.35, garis(2.75, t), 0], hadir(t, K.mulai + 0.3, s1)); I2.userData.layar(+jepit((t - g2 - 0.3) / 2.2).toFixed(2)); taruh(I2, [2.25, garis(2.75, t, 1), 0], hadir(t, g2, s1) * 1.04);
    taruh(P, [-0.6, 0.35, 0.2], 0.74 * hadir(t, s1, s2)); P.userData.atur(t, { kiri: 'jelas', kanan: 'jelas', senyum: true, lihat: [0.4, 0] }); taruh(an, [3.0, 0.7, 0.4], 1.35 * hadir(t, sk, s2)); an.userData.atur(t, 1, 1);
    taruh(a1, [-0.6, 4.15 + goyang(t), 0.3], hadir(t, s1 + 0.3, s2)); taruh(a2, [3.0, 4.1 + goyang(t, 1), 0.3], hadir(t, sk + 0.1, s2)); taruh(bs, [1.25, 1.9 + goyang(t), 0.3], 0.82 * hadir(t, s1 + 1.2, s2)); taruh(bk, [3.0, 2.95 + goyang(t, 1), 0.3], 0.85 * hadir(t, sk + 0.6, s2));
    const p = hadir(t, s2, s3), q = hadir(t, jr, s3); taruh(n1, [-0.2, 4.35, 0.3], 0.85 * p); taruh(j1, [1.3, 3.68, 0], p); taruh(n2, [0.05, 3.0, 0.4], 0.85 * q); taruh(j2, [1.3, 1.5, 0], q * 0.96);
    b1.forEach((o, i) => { const u = (t * 0.22 + i / 3) % 1; taruh(o, [-0.75 + u * 4.1, 3.68, 0.2], 0.78 * p * Math.min(1, Math.sin(u * Math.PI) * 6)); }); b2.forEach((o, i) => { const u = (t * 0.22 + Math.floor(i / 4) / 4 + (i % 4) * 0.07) % 1; taruh(o, [-0.75 + u * 4.1, 2.4 - (i % 4) * 0.6, 0.2], 0.78 * q * Math.min(1, Math.sin(u * Math.PI) * 6)); });
    taruh(kd, [1.4, 0.85, 0.3], 1.05 * hadir(t, s3 - 0.1)); const ja = halus(maju(t, s3 + 0.4, 0.5)); taruh(md, [1.4, campur(5.2, 3.72, ja) + Math.abs(Math.sin(t * 5)) * 0.05, 0.3], 0.92 * hadir(t, s3)); md.rotation.z = Math.sin(t * 2.2) * 0.03; mw.userData.atur(t, [0, -0.4], 1);
    kamBiasa(c, t, K);
    O.lencana('1 titik = 1 inti', LX, LY, hadir(t, K.S(0) + 0.2, s1 - 0.1)); O.lencana('Bukan inti yang setara', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Jalur memorinya lebar', LX, LY, hadir(t, jr, s3 - 0.1)); O.lencana('Tidak muat? Jadi lambat', LX, LY, hadir(t, s3 + 0.6));
  } };
}

// ---------- 6. pusat ----------
function petir() { const b = new THREE.Shape([[0.12, 0.85], [-0.42, -0.12], [-0.04, -0.12], [-0.16, -0.85], [0.42, 0.18], [0.04, 0.18], [0.36, 0.85]].map((p) => new THREE.Vector2(...p))); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(b, { depth: 0.16, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), bahan(KUNING)); m.castShadow = true; return grup(m); }
function pusat(K) {
  const scene = panggung(LATAR.pusat);
  const orang = tokoh(), Rk = Array.from({ length: 8 }, () => rak()), G = [0, 1].map(() => gpu()), J = papan(3.6, 1.5, [['16.000+', 0.8, MERAH], ['kartu untuk satu model', 0.27, TINTA]]), pt = [0, 1, 2].map(petir), kp = [0, 1].map(() => { const b = grup(...[0, 1, 2, 3].map((i) => { const a = kotak(0.4, 0.85, 0.07, '#7cc6f5', [0, 0.52, 0], 0.1); a.rotation.y = 0.45; const q = grup(a); q.rotation.z = (i * Math.PI) / 2; return q; }), bola(0.2, '#2a3963', [0, 0, 0.04], 16)); const g = grup(cincin(1.12, 0.09, '#ffffff', [0, 0, 0]), b); g.userData.b = b; return g; }), B = papan(4.6, 2.5, [['485', 1.15, '#0f5a60'], ['terawatt jam listrik', 0.36, TINTA], ['semua pusat data dunia, 2025', 0.26, ABU]]), D = papanUbah(5.2, 3.2, (x, a, b, k) => {
    tulis(x, 'Kenaikan listrik pusat data, 2025', a / 2, 56, 54, TINTA, 'center', 900, a - 60); [['Semua', 17, '#7fa8e8', BIRU], ['Khusus AI', 50, '#e2574c', MERAH]].forEach(([q, v, w, f], i) => { const h = v * 6.2 * k, cx = a * (i ? 0.7 : 0.3); kotakBulat(x, cx - 105, 520 - h, 210, h + 2, Math.min(18, h / 2), w); tulis(x, `+${Math.round(v * k)}%`, cx, 520 - h - 42, 72, f); tulis(x, q, cx, 562, 46, TINTA, 'center', 800); }); tulis(x, 'Sumber: IEA', a - 30, 618, 28, ABU, 'right', 700);
  }, 0);
  scene.add(orang, ...Rk, ...G, J, ...pt, ...kp, B, D);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), mt = K.W(0, 'Meta') - 0.1, dg = K.W(1, 'didinginkan') - 0.4;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    Rk.forEach((o, i) => taruh(o, [-1.35 + (i % 4) * 1.75, i < 4 ? 0.5 : 0.9, i < 4 ? 0 : -1.5], (i < 4 ? 0.82 : 0.92) * hadir(t, K.S(0) + 0.1 + i * 0.12, s2)));
    G.forEach((o, i) => { taruh(o, [0.05 + i * 2.7, 1.45 + goyang(t, i), 1.3], 0.5 * hadir(t, K.S(0) + 0.9 + i * 0.2, s1)); o.userData.atur(t + i, { putar: 12, lihat: [0, 0.3] }); });
    taruh(J, [1.3, 3.7 + goyang(t), 1.0], 0.9 * hadir(t, mt + 0.5, s1)); pt.forEach((o, i) => taruh(o, [-0.6 + i * 1.9, 3.8 + goyang(t, i, 0.1), 0.8], 0.95 * hadir(t, s1 + 0.1 + i * 0.15, s2))); kp.forEach((o, i) => { taruh(o, [0.2 + i * 2.4, 2.0, 1.1], 0.88 * hadir(t, dg + i * 0.15, s2)); o.userData.b.rotation.z = -t * 11; });
    taruh(B, [1.35, garis(2.75, t), 0], 1.08 * hadir(t, s2, s3)); taruh(D, [1.35, garis(2.72, t), 0], 1.04 * hadir(t, s3)); D.userData.layar(+halus(maju(t, s3 + 0.4, 1.3)).toFixed(2));
    kamBiasa(c, t, K);
    O.lencana('Dikerjakan ramai-ramai', LX, LY, hadir(t, K.S(0) + 0.2, mt - 0.1)); O.lencana('Llama 3.1 dari Meta', LX, LY, hadir(t, mt, s1 - 0.1)); O.lencana('Butuh listrik dan pendingin', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Bukan cuma untuk AI', LX, LY, hadir(t, K.W(2, 'Itu') - 0.1, s3 - 0.1)); O.lencana('Bagian AI naik cepat', LX, LY, hadir(t, s3 + 0.3));
  } };
}

// ---------- 7. perlu ----------
function perlu(K) {
  const scene = panggung(LATAR.perlu);
  const orang = tokoh(), Hp = papanUbah(1.9, 3.4, (x, a, b, n) => { x.fillStyle = '#eef2fb'; x.fillRect(0, 0, a, b); kotakBulat(x, 0, 0, a, 90, 0, BIRU); tulis(x, 'AI', a / 2, 48, 52, '#ffffff'); kotakBulat(x, 90, 130, 260, 110, 26, JINGGA); tulis(x, 'Ide bekal?', 220, 186, 44, '#ffffff'); if (n) { kotakBulat(x, 28, 280, 290, 190, 26, '#d9e8ff'); tulis(x, 'Nasi, telur,', 172, 340, 44, '#134a7c'); tulis(x, 'dan sayur.', 172, 406, 44, '#134a7c'); } }, 0, '#1b2350'), Rk = [0, 1].map(() => rak()), G = gpu(), titik = [0, 1, 2, 3].map((i) => bola(0.13, i % 2 ? JINGGA : BIRU, [0, 0, 0], 14)), a1 = label('PUSAT DATA', 2.4, TOSKA, 0.36), L = laptop(), Rb = ai(), a2 = label('MODEL KECIL', 2.6, BIRU, 0.36), lb = papan(2.4, 1.2, [['Bisa jalan', 0.38, HIJAU], ['lebih lambat', 0.3, TINTA]]), G2 = gpu('#d9661f'), ps = ['Model lebih besar', 'Melatih model'].map((q, i) => papan(2.9, 0.9, [[q, 0.36, '#ffffff']], { warna: i ? UNGU : BIRU })), Tp = keping('TPU', '#e2574c'), G3 = gpu(), ak = label('Kartu grafis', 2.4, HIJAU, 0.36), at = label('Chip khusus AI', 2.7, MERAH, 0.36);
  scene.add(orang, Hp, ...Rk, G, ...titik, a1, L, Rb, a2, lb, G2, ...ps, Tp, G3, ak, at);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), yg = K.W(0, 'Yang') - 0.1, mk = K.W(1, 'Model') - 0.1, ml = K.W(2, 'atau') - 0.1, tp = K.W(3, 'Google') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    Hp.userData.layar(t > yg + 1.6 ? 1 : 0); taruh(Hp, [-0.9, garis(2.6, t), 0.2], hadir(t, K.mulai + 0.2, s1), 0.12); Rk.forEach((o, i) => taruh(o, [2.8 + i * 1.6, 0.5, -0.2], 0.92 * hadir(t, yg + i * 0.15, s1))); taruh(G, [3.5, 2.2 + goyang(t), 0.9], 0.52 * hadir(t, yg + 0.3, s1)); G.userData.atur(t, { putar: 14, lihat: [-0.6, 0] }); taruh(a1, [3.55, 4.35, 0.3], 0.9 * hadir(t, yg + 0.3, s1));
    titik.forEach((o, i) => { const u = (t * 0.7 + i / 4) % 1, b = i % 2; taruh(o, [campur(0.3, 2.0, b ? u : 1 - u), 2.9 - b * 0.5, 0.6], hadir(t, yg + 0.4, s1)); });
    const s = hadir(t, s1, s2); L.userData.layar(7); taruh(L, [0.2, 0.85, 0.3], 1.12 * s); taruh(Rb, [3.45, 0.2, 0.1], 0.72 * hadir(t, mk, s2), -0.3); Rb.userData.atur(t * 0.7, { kiri: 'tulis', kanan: 'tulis', lihat: [-0.6, 0] }); taruh(a2, [3.4, 4.3 + goyang(t, 1), 0.2], 0.85 * hadir(t, mk + 0.1, s2)); taruh(lb, [0.2, 4.1 + goyang(t), 0.2], 0.95 * hadir(t, K.W(1, 'bisa jalan') - 0.1, s2));
    taruh(G2, [1.35, 3.35 + goyang(t), 0.2], 0.98 * hadir(t, s2, s3)); G2.userData.atur(t, { putar: 14 }); ps.forEach((o, i) => taruh(o, [-0.25 + i * 3.2, 1.35 + goyang(t, i), 0.4], hadir(t, i ? ml : K.W(2, 'untuk') - 0.1, s3)));
    taruh(G3, [-0.1, 2.7 + goyang(t), 0.2], 0.72 * hadir(t, s3)); G3.userData.atur(t, { lihat: [t > tp ? 0.6 : 0, 0] }); taruh(ak, [-0.1, 4.15, 0.3], 0.95 * hadir(t, s3 + 0.3)); taruh(Tp, [3.35, 2.6 + goyang(t, 1), 0.2], 0.98 * hadir(t, tp)); Tp.userData.atur(t, [-0.4, 0]); taruh(at, [3.35, 4.15, 0.3], 0.95 * hadir(t, tp + 0.4));
    kamBiasa(c, t, K);
    O.lencana('Lewat aplikasi? Tidak perlu', LX, LY, hadir(t, K.S(0) + 0.8, s1 - 0.1)); O.lencana('Di laptop sendiri', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Baru terasa perlu', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('GPU bukan satu-satunya', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 8. penutup ----------
function penutup(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), G = gpu(), R = ai(), A = rombongan(7, 2), P = profesor(), m1 = label('Mudah', 1.8, HIJAU, 0.42), m2 = label('Luar biasa banyak', 3.4, MERAH, 0.42), D = [['Game', JINGGA], ['Edit video', UNGU], ['AI', BIRU]].map(([q, w]) => label(q, 2.1, w, 0.42));
  scene.add(orang, G, R, A, P, m1, m2, ...D);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2, h = ['Game', 'edit', 'atau AI'].map((q) => K.W(2, q) - 0.1);
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5));
    taruh(orang, [campur(-4.3, -3.6, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    const at = t < s1 || t > s2; taruh(G, at ? [0.3, (t < s1 ? 2.0 : campur(2.0, 1.75, z)) + goyang(t), 0.5] : [2.9, 3.6 + goyang(t), 0.2], at ? 0.78 * (t < s1 ? hadir(t, K.mulai + 0.1, s1) : hadir(t, s2)) : 0.66 * hadir(t, s1, s2), -0.05); G.userData.atur(t, { putar: 10, lihat: [at ? 0.4 : 0, at ? 0 : -0.5] });
    taruh(R, [3.95, 0.1, 0.2], campur(0.85, 0.78, z) * (t < s1 ? hadir(t, K.mulai + 0.2, s1) : hadir(t, s2 + 0.1)), -0.25); R.userData.atur(t, { kiri: d ? 'atas' : 'jelas', kanan: d ? 'atas' : 'jelas', lihat: [-0.5, 0] });
    taruh(m1, [-1.35, 3.95 + goyang(t), 0.3], 0.85 * hadir(t, K.W(0, 'mudah') - 0.1, s1)); taruh(m2, [0.98, 3.95 + goyang(t, 1), 0.3], 0.78 * hadir(t, K.W(0, 'jumlahnya') - 0.1, s1));
    taruh(A, [2.9, 0.8, 0.9], 0.88 * hadir(t, s1, s2)); A.userData.atur(t, jepit((t - s1) / 0.8), 1); taruh(P, [-0.9, 0.35, 0.2], 0.78 * hadir(t, s1 + 0.4, s2), 0.2); P.userData.atur(t, { lihat: [0.7, 0], kejut: 0.6, kanan: 'jelas' });
    D.forEach((o, i) => taruh(o, [-1.4 + i * 1.95, 3.95 + goyang(t, i, 0.06), 0.4], 0.84 * hadir(t, h[i], s3 - 0.05)));
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Mudah, tapi banyak', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Ramai-ramai lebih cepat', LX, LY, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Punyamu buat apa?', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung(LATAR.hitung);
  const orang = tokoh(), G = gpu('#2fbf7f'), R = ai(); scene.add(orang, G, R);
  taruh(orang, [-4.0, -0.98, 0.4], 1.08, 0.25); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(G, [0.5, 0.95, 0.9], 0.95, -0.08); G.rotation.z = 0.06; G.userData.atur(1.0, { lihat: [0.4, 0.1] }); taruh(R, [4.1, -1.0, 0.2], 1.05, -0.35); R.userData.atur(1.4, { kiri: 'depan', kanan: 'atas', lihat: [-0.6, 0] });
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['AI BUTUH', 'KARTU GAME?'], 'PADAHAL TIDAK MAIN GAME'); } };
}

export const BAB = { pembuka, hitung, lomba, layar: layarBab, sejarah, beda, pusat, perlu, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], hitung: ['#a9d3f5', '#134a7c'], lomba: ['#a4ecbf', '#14603a'], layar: ['#ffdf8f', '#7a4a00'], sejarah: ['#ffc3a6', '#8a3300'], beda: ['#d3ec9a', '#4a6410'], pusat: ['#9fe3e6', '#0f5a60'], perlu: ['#ffb9d2', '#8f1f4b'], penutup: ['#c9c0fb', '#43259b'] };
