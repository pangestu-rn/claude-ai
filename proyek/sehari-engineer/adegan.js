// Sembilan bab "Sehari jadi software engineer". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, acak, bola, buatGembok, campur, centang, cincin, grup, hadir, halus, hp, jamTangan, jepit, kanvas, keluar, kotak, kotakBulat, kunci, layar,
  maju, panggung, papan, server, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b4fd0', KUNING = '#ffcf3f', ABU = '#5b6785', JINGGA = '#d9661f', TOSKA = '#167d86';
const TAU = Math.PI * 2, LX = 1130, LY = 72;
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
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
  g.userData.atur = (t, { kiri = 'turun', kanan = 'turun', lihat = [0, 0], cemas = 0, ucap = false, koki = 0 } = {}) => {
    badan.position.y = 0.16 + Math.sin(t * 2.3) * 0.07;
    kepala.rotation.set(-lihat[1] * 0.15, lihat[0] * 0.3, Math.sin(t * 1.5) * 0.03);
    const kedip = (t + 0.9) % 3.1 < 0.12 ? 0.12 : 1;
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
/** Laptop dengan baris kode warna-warni. Keadaan: jumlah baris yang tampil, 0..7. */
function laptop() {
  const L = papanUbah(2.9, 1.9, (x, w, h, n) => {
    kotakBulat(x, 0, 0, w, h, 20, '#1d2145');
    [[0, 260, '#ff8fb8'], [1, 330, '#7fd0ff'], [1, 220, '#ffd479'], [2, 270, '#7fe9c0'], [1, 180, '#c9a8ff'], [1, 300, '#7fd0ff'], [0, 90, '#ff8fb8']].forEach(([d, p, c], i) => { const k = jepit(n - i); if (k > 0) kotakBulat(x, 40 + d * 50, 32 + i * 47, Math.max(20, p * k), 24, 12, c); });
  }, 7, '#cfd6e4');
  const g = grup(kotak(3.1, 0.16, 1.7, '#cfd6e4', [0, 0.08, 0.5], 0.06), kotak(2.6, 0.04, 0.9, '#7c86a6', [0, 0.17, 0.4], 0.02), taruh(L, [0, 1.25, -0.38])); L.rotation.x = -0.14;
  g.userData.layar = L.userData.layar; return g;
}

// ---------- properti ----------
/** Tokoh "kamu" (jaket jingga) dan teman setimnya. */
const kamu = () => tokoh({ jaket: '#ef9a2d', rambut: '#22232e', rambut2: '#3a3c4d', kumis: false, kacamata: false });
const temanA = () => tokoh({ jaket: '#2fbf7f', rambut: '#4a332a', rambut2: '#74503f', panjang: true, kumis: false, kacamata: false });
const temanB = () => tokoh({ jaket: '#e2574c', rambut: '#22232e', rambut2: '#3a3c4d', kacamata: true, kumis: false });
const temanC = () => tokoh({ jaket: '#6b4fd0', rambut: '#74503f', rambut2: '#4a332a', kacamata: false, kumis: false });
const meja = (w = 3.8) => grup(kotak(w, 0.16, 1.9, '#e9b87f', [0, 1.0, 0], 0.05), ...[-1, 1].map((s) => kotak(0.2, 1.0, 1.4, '#b4753f', [s * (w / 2 - 0.3), 0.5, 0], 0.05)));
/** Jam dan hitungan baris yang menemani sepanjang hari. Keadaan: [jam, baris]. */
function jamKerja() {
  const g = papanUbah(1.75, 1.3, (x, w, h, [j, n]) => { kotakBulat(x, 0, 0, w, h, 22, TINTA); tulis(x, j, w / 2, 84, 104, KUNING); kotakBulat(x, 20, 156, w - 40, 84, 18, n ? '#1f7f55' : '#39456b'); tulis(x, `${n} baris kode`, w / 2, 200, 46, '#ffffff', 'center', 900, w - 60); }, ['09.00', 0], '#ffffff');
  return g;
}
const pasangJam = (o, t, K, jam, baris = 0) => { taruh(o, [4.55, 4.3 + goyang(t, 0, 0.03), 0.3], 0.88 * hadir(t, K.mulai + 1.5), -0.12); o.userData.layar([jam, baris]); };
/** Papan tugas tiga kolom. Keadaan: [kolom kartu gawat 0..1, sorot]. */
const papanTugas = () => papanUbah(5.2, 3.4, (x, w, h, [k, s]) => {
  ['ANTRE', 'DIKERJAKAN', 'SELESAI'].forEach((q, i) => { const a = 24 + i * 334; kotakBulat(x, a, 24, 316, h - 48, 22, ['#ffe9c7', '#d9e8ff', '#d5f5e4'][i]); tulis(x, q, a + 158, 72, 44, [JINGGA, BIRU, HIJAU][i], 'center', 900, 280); });
  const kartu = (q, a, y, c, tinta = TINTA) => { kotakBulat(x, a, y, 284, 124, 16, c); tulis(x, q, a + 142, y + 64, 40, tinta, 'center', 900, 256); };
  kartu('Halaman promo', 40, 270, '#ffffff'); kartu('Notifikasi', 40, 412, '#ffffff'); kartu('Mode gelap', 708, 120, '#ffffff'); kartu('Ganti foto', 708, 262, '#ffffff');
  kartu('Tagihan dobel!', 40 + k * 334, 120, s ? '#e2574c' : '#ffffff', s ? '#ffffff' : TINTA);
}, [0, 0]);
/** Struk tagihan. */
const struk = () => papanUbah(1.5, 1.8, (x, w, h) => { kotakBulat(x, 0, 0, w, 74, 14, MERAH); tulis(x, 'TAGIHAN', w / 2, 40, 48, '#ffffff'); tulis(x, 'Sepatu', w / 2, 128, 44, ABU, 'center', 800); tulis(x, '150.000', w / 2, 200, 66, TINTA); x.setLineDash([14, 10]); x.lineWidth = 5; x.strokeStyle = '#c5cde0'; x.beginPath(); x.moveTo(24, 258); x.lineTo(w - 24, 258); x.stroke(); x.setLineDash([]); tulis(x, 'No. 1027', w / 2, 306, 42, BIRU); });
/** HP toko. Keadaan: [tekan 0..1, mode] dengan mode 'siap' | 'muat' | 'lunas'. */
const hpToko = () => hp((x, w, h, [k, m, putar, nama = 'Aplikasi uji']) => {
  x.fillStyle = '#f3f6ff'; x.fillRect(0, 0, w, h); tulis(x, nama, w / 2, 130, 58, ABU);
  kotakBulat(x, 60, 200, w - 120, 430, 40, '#ffffff'); kotakBulat(x, 170, 330, 260, 90, 44, BIRU); kotakBulat(x, 170, 260, 120, 140, 36, BIRU); kotakBulat(x, 160, 412, 280, 30, 14, '#cfd6e4');
  tulis(x, 'Sepatu', w / 2, 500, 60, TINTA); tulis(x, 'Rp150.000', w / 2, 574, 62, HIJAU);
  if (m === 'muat') { x.lineWidth = 20; x.strokeStyle = '#d5dcee'; x.beginPath(); x.arc(w / 2, 770, 62, 0, 7); x.stroke(); x.strokeStyle = JINGGA; x.beginPath(); x.arc(w / 2, 770, 62, putar, putar + 1.6); x.stroke(); }
  if (m === 'lunas') { x.beginPath(); x.arc(w / 2, 770, 74, 0, 7); x.fillStyle = '#2fbf7f'; x.fill(); tulis(x, '✓', w / 2, 776, 100, '#ffffff'); }
  const p = 10 * k; kotakBulat(x, 60 + p, 930 + p, w - 120 - 2 * p, 170 - 2 * p, 50, m === 'lunas' ? '#9aa6c4' : k > 0.3 ? '#1f7f55' : '#2fbf7f'); tulis(x, m === 'lunas' ? 'LUNAS' : 'BAYAR', w / 2, 1018, 92, '#ffffff');
}, [0, 'siap', 0]);
function jari() { const g = grup(kotak(0.42, 1.3, 0.42, '#f3dfc8', [0, -0.65, 0], 0.18), kotak(0.3, 0.26, 0.08, '#ffe9dc', [0, -0.2, -0.2], 0.05), kotak(1.0, 0.8, 0.6, '#f3dfc8', [0.2, -1.5, 0], 0.2), kotak(1.1, 0.5, 0.7, '#ef9a2d', [0.2, -2.05, 0], 0.14)); g.rotation.z = 0.25; return g; }
/** Editor. Keadaan: [baris tampil, sorot mulai]. */
const KODE = [['nomor = pesanan.nomor', 0, '#ffd479'], ['if not kunci(nomor):', 0, '#ff8fb8'], ['return "diproses"', 1, '#7fe9c0'], ['hasil = tagih(pesanan)', 0, '#7fd0ff'], ['if hasil.gagal:', 0, '#ff8fb8'], ['buka_kunci(nomor)', 1, '#c9a8ff']];
const editor = () => papanUbah(5.0, 3.4, (x, w, h, [n, s]) => {
  kotakBulat(x, 0, 0, w, h, 24, '#1d2145'); kotakBulat(x, 0, 0, w, 66, 24, '#34397a'); tulis(x, 'bayar.py', 40, 36, 40, '#c5cde0', 'left', 800);
  KODE.forEach(([q, d, c], i) => { const y = 122 + i * 98, k = jepit(n - i); if (k <= 0) return; if (i >= s) kotakBulat(x, 14, y - 44, w - 28, 88, 14, '#1f5f4a'); tulis(x, String(i + 1), 50, y, 40, '#6b76a8', 'center', 800); tulis(x, q.slice(0, Math.ceil(q.length * k)), 96 + d * 70, y, 52, c, 'left', 800); });
}, [0, 9]);
const kodeLama = () => papanUbah(4.6, 3.3, (x, w, h, k) => {
  kotakBulat(x, 0, 0, w, h, 24, '#3a3428'); tulis(x, 'kode_lama.py', 36, 44, 42, '#d9c9a3', 'left', 800); tulis(x, '5 tahun lalu', w - 36, 44, 38, '#a8997a', 'right', 800);
  [[0, 420], [1, 520], [1, 300], [2, 460], [2, 380], [1, 560], [0, 240], [1, 440], [2, 340]].forEach(([d, p], i) => kotakBulat(x, 44 + d * 60, 98 + i * 60, p, 30, 14, i === Math.floor(k) ? KUNING : '#8d7f62'));
}, 0);
function kacaPembesar() { const k = grup(cincin(0.62, 0.1, '#39456b', [0, 0, 0]), kotak(0.2, 1.1, 0.2, '#8a5a2b', [0, -1.2, 0], 0.08)); const l = tabung(0.58, 0.58, 0.04, new THREE.MeshBasicMaterial({ color: '#bfe6ff', transparent: true, opacity: 0.35 }), [0, 0, 0], 36); l.rotation.x = Math.PI / 2; l.castShadow = false; k.add(l); k.rotation.z = 0.6; return k; }
function siput() { const w = wajah(0.13, 0.07, 0.3, 0), kp = grup(bola(0.33, '#ffd9a8', [0, 0, 0]), w); kp.position.set(-0.95, 0.72, 0); const g = grup(kotak(2.2, 0.36, 0.7, '#ffd9a8', [0, 0.18, 0], 0.16), bola(0.72, '#c98a5a', [0.25, 0.85, 0]), cincin(0.42, 0.08, '#8a5a2b', [0.25, 0.85, 0.6]), cincin(0.18, 0.07, '#8a5a2b', [0.25, 0.85, 0.72]), kp); g.userData.atur = (t) => w.userData.atur(t); g.userData.atur(0); return g; }
/** Surat pesanan bernomor. */
const surat = () => grup(kotak(1.7, 1.1, 0.16, '#fff0cf', [0, 0, 0], 0.08), taruh(papan(1.4, 0.55, [['No. 1027', 0.32, '#ffffff']], { warna: BIRU, tebal: 0.06, r: 0.03 }), [0, 0, 0.1]));
const kartuTes = (q) => papan(3.0, 0.85, [[q, 0.4, TINTA]], { tebal: 0.18 });
/** Menara kartu; runtuh(k) 0 berdiri, 1 berserakan. */
function menara() {
  const g = grup(), isi = [];
  for (let r = 0; r < 4; r++) { for (let i = 0; i < 4 - r; i++) for (const s of [-1, 1]) isi.push([(i - (3 - r) / 2) * 0.95 + s * 0.23, 0.46 + r * 0.94, s * -0.42, 0]); if (r < 3) for (let i = 0; i < 3 - r; i++) isi.push([(i - (2 - r) / 2) * 0.95, 0.92 + r * 0.94, Math.PI / 2, 0]); }
  const k = isi.map((_, i) => { const o = kotak(0.06, 0.92, 0.7, ['#e2574c', '#3f6fc4', '#2fbf7f', '#ffcf3f'][i % 4], [0, 0, 0], 0.02); g.add(o); return o; });
  g.userData.atur = (n, q) => k.forEach((o, i) => { const [x, y, r] = isi[i], a = q * q; o.visible = i < n; o.position.set(x + (acak(i) - 0.5) * 3.2 * q, campur(y, 0.08 + acak(i + 40) * 0.2, a), (acak(i + 9) - 0.3) * 1.3 * q); o.rotation.set(0, acak(i + 3) * 2 * q, campur(r, Math.PI / 2, Math.min(1, q * 1.4))); });
  g.userData.atur(99, 0); g.userData.n = isi.length; return g;
}
/** Batang tunggu 10 sampai 15 menit. Keadaan: menit 0..15. */
const tunggu = () => papanUbah(4.6, 2.5, (x, w, h, m) => {
  tulis(x, 'Mulai mengubah kode lagi', w / 2, 62, 54, ABU, 'center', 800); tulis(x, m >= 15 ? '10–15 menit' : `${Math.floor(m)} menit`, w / 2, 200, 130, m >= 10 ? MERAH : TINTA);
  kotakBulat(x, 60, 320, w - 120, 70, 35, '#e4e9f5'); if (m > 0.8) kotakBulat(x, 60, 320, (w - 120) * m / 15, 70, 35, '#2fbf7f'); if (m > 10) { x.save(); x.beginPath(); x.rect(60 + (w - 120) * 10 / 15, 320, w, 70); x.clip(); kotakBulat(x, 60, 320, (w - 120) * m / 15, 70, 35, '#e2574c'); x.restore(); }
  tulis(x, '10', 60 + (w - 120) * 10 / 15, 438, 46, ABU); tulis(x, '15', w - 74, 438, 46, ABU);
}, 0);
/** Kalender harian. Keadaan: tinggi blok fokus 0..1. */
const kalender = () => papanUbah(4.4, 3.5, (x, w, h, k) => {
  kotakBulat(x, 0, 0, w, 96, 24, BIRU); tulis(x, 'HARI INI', w / 2, 52, 62, '#ffffff');
  ['13.00', '14.00', '15.00', '16.00'].forEach((q, i) => { const y = 130 + i * 142; tulis(x, q, 96, y + 40, 46, ABU, 'center', 800); kotakBulat(x, 180, y - 4, w - 210, 4, 2, '#d5dcee'); });
  kotakBulat(x, 190, 134, w - 230, 122, 18, '#ffb648'); tulis(x, 'Rapat', 190 + (w - 230) / 2, 197, 54, TINTA);
  if (k > 0.05) { kotakBulat(x, 190, 276, w - 230, 264 * k, 18, '#2fbf7f'); if (k > 0.8) { tulis(x, 'FOKUS', 190 + (w - 230) / 2, 378, 84, '#ffffff'); tulis(x, 'jangan diganggu', 190 + (w - 230) / 2, 460, 44, '#ffffff', 'center', 800); } }
}, 0);
/** Seratus kotak = satu minggu kerja. Keadaan: [kode 0..11, rapat 0..12, sisanya 0..1]. */
const minggu = () => papanUbah(4.7, 4.1, (x, w, h, [a, b, c]) => {
  tulis(x, '100 kotak = 1 minggu kerja', w / 2, 46, 48, ABU, 'center', 800);
  for (let i = 0; i < 100; i++) { const q = i % 10, r = Math.floor(i / 10), warna = i < a ? '#2fbf7f' : i >= 11 && i < 11 + b ? '#ef9a2d' : i >= 23 && c ? '#8f9fe8' : '#dfe5f3'; kotakBulat(x, 36 + q * 56, 92 + r * 70, 48, 60, 10, warna); }
  [['11%', 'Kode', HIJAU, a >= 11], ['12%', 'Rapat, chat', JINGGA, b >= 12], ['77%', 'Lainnya', '#4a5bc4', c]].forEach(([p, q, wr, on], i) => { if (!on) return; const y = 170 + i * 220; tulis(x, p, 765, y, 118, wr); tulis(x, q, 765, y + 82, 48, TINTA, 'center', 900, 300); });
}, [0, 0, 0]);
function gedung(warna, n = 3) { const g = grup(kotak(2.0, n * 0.9 + 0.9, 1.4, warna, [0, (n * 0.9 + 0.9) / 2, 0], 0.12), kotak(0.6, 0.8, 0.1, '#39456b', [0, 0.4, 0.7], 0.05)); for (let r = 0; r < n; r++) for (const x of [-0.6, 0, 0.6]) g.add(kotak(0.42, 0.5, 0.08, '#dff3ff', [x, 1.35 + r * 0.9, 0.7], 0.04)); return g; }
const garis = (o, t, i = 0) => goyang(t, i, 0.03) + o;
const UNGU_LATAR = { atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' };

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), A = kamu(), M = meja(), L = laptop(), J = papan(3.6, 1.5, [['6', 0.78, KUNING], ['baris kode', 0.36, '#ffffff']], { warna: TINTA }), W = label('WAJAR', 2.8, HIJAU, 0.62), jam = jamTangan();
  scene.add(orang, A, M, L, J, W, jam);
  const s1 = K.S(1), s2 = K.S(2), en = K.W(0, 'enam') - 0.15, bk = K.W(1, 'Bukan') - 0.1, wj = K.W(1, 'wajar') - 0.1, judul = K.E(2) + 0.1;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul - 0.2, 0.5)), m = 1 - j;
    taruh(orang, [-4.2, 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: true });
    taruh(M, [0.6, 0, 0], m); taruh(L, [0.6, 1.08, 0], m); L.userData.layar(+Math.min(6, t * 2).toFixed(1));
    taruh(A, [campur(3.9, 1.2, j), 0, 0.3], campur(0.92, 0.5, j), campur(-0.35, 0, j)); A.userData.atur(t, { kiri: t < s1 ? 'jelas' : t > s2 ? 'atas' : 'pinggang', kanan: t > s2 ? 'atas' : 'pinggang', lihat: [t < s1 ? -0.6 : 0, 0], senyum: t > bk, kejut: t > s1 && t < bk ? 1 : 0 });
    taruh(J, [0.6, 4.35 + goyang(t), 0], hadir(t, en, s2)); taruh(W, [3.9, 4.4 + goyang(t, 1), 0.4], 0.82 * hadir(t, wj, s2));
    taruh(jam, [0.6, 4.1 + goyang(t), 0], 0.85 * hadir(t, s2, judul)); jam.userData.jarum.rotation.z = -(t - s2) * 2.2;
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
    O.gelembung('Malas, ya?', A, [-1.9, 4.6, 0], hadir(t, s1, bk));
    if (t > judul) O.judulBesar(['Sehari jadi', 'software engineer'], 'DARI PAGI SAMPAI SORE', 1240, 330, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. pagi ----------
function pagi(K) {
  const scene = panggung({ atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' });
  const orang = tokoh(), jam = jamKerja(), A = kamu(), M = meja(3.4), L = laptop(), kopi = grup(tabung(0.2, 0.17, 0.42, '#ffffff', [0, 0.21, 0]), cincin(0.12, 0.035, '#ffffff', [0.24, 0.22, 0])), P = papanTugas(), T = [kamu(), temanA(), temanB(), temanC()], G = ['Tagihan dobel', 'Promo', 'Notifikasi', 'Tes'].map((q, i) => label(q, [2.0, 1.4, 1.75, 1.2][i], [JINGGA, HIJAU, MERAH, UNGU][i], 0.28));
  scene.add(orang, jam, A, M, L, kopi, P, ...T, ...G);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), gw = K.W(1, 'gawat') - 0.2, w = ['Kemarin', 'Hari ini', 'Ada'].map((v) => K.W(2, v) - 0.05), sm = K.W(3, 'semua') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s1 }); pasangJam(jam, t, K, t > s2 ? '09.30' : '09.00');
    taruh(M, [0.2, 0, 0.2], hadir(t, K.mulai + 0.1, s1)); taruh(L, [0.1, 1.08, 0.2], 0.92 * hadir(t, K.mulai + 0.2, s1)); L.userData.layar(-1); taruh(kopi, [1.6, 1.08, 0.7], 1.1 * hadir(t, K.mulai + 0.3, s1));
    taruh(A, [2.9, 0, 0.1], 0.84 * hadir(t, K.mulai + 0.2, s1), -0.35); A.userData.atur(t, { kiri: 'jelas', kanan: 'turun', lihat: [-0.6, 0], senyum: true });
    taruh(P, [0.95, garis(2.65, t), 0], 0.98 * hadir(t, s1, s2)); P.userData.layar([+halus(maju(t, K.E(1) - 0.7, 0.6)).toFixed(2), +(t > gw)]);
    T.forEach((o, i) => { const bc = [0, 1, 2].findIndex((n) => t > w[n] && t < (w[n + 1] ?? s3)) + 0; const aktif = t > w[0] && t < s3 && bc === i; taruh(o, [-1.75 + i * 1.62, 0.1, -0.1], 0.7 * hadir(t, s2 + i * 0.12), 0.24 - i * 0.16); o.userData.atur(t + i, { kiri: aktif ? 'jelas' : 'turun', kanan: aktif ? 'jelas' : 'turun', ucap: aktif, bicara: aktif ? O.bicara : 0, senyum: !aktif }); taruh(G[i], [-1.75 + i * 1.62, [3.6, 3.15, 3.6, 3.15][i] + goyang(t, i, 0.03), 0.7], 0.88 * hadir(t, sm + i * 0.22)); });
    ['Kemarin?', 'Hari ini?', 'Hambatan?'].forEach((q, i) => O.gelembung(q, T[i], [0, 4.7, 0], hadir(t, w[i], s3 - 0.1)));
    kamBiasa(c, t, K);
    O.lencana('Belum menulis kode', LX, LY, hadir(t, K.S(0) + 0.6, s1 - 0.1)); O.lencana('Papan tugas', LX, LY, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('Standup: rapat singkat', LX, LY, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('Semua saling tahu', LX, LY, hadir(t, s3 + 0.1));
  } };
}

// ---------- 2. detektif ----------
function detektif(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d59b', lantai: '#cdf0da' });
  const orang = tokoh(), jam = jamKerja(), A = kamu(), C = kodeLama(), Z = kacaPembesar(), H = hpToko(), J = jari(), S = [struk(), struk()], N = siput(), n0 = papan(3.8, 2.0, [['0', 1.0, MERAH], ['baris kode baru', 0.38, TINTA]]);
  scene.add(orang, jam, A, C, Z, H, J, ...S, N, n0);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), a1 = K.W(1, 'sekali') - 0.1, a2 = K.W(1, 'dua kali') + 0.1, dua = K.W(1, 'tagihannya') - 0.1, lagi = K.W(2, 'masih') + 0.2;
  const tekan = [a1, a2, a2 + 0.4, lagi, lagi + 0.45, lagi + 0.9];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s3 }); pasangJam(jam, t, K, t > s3 ? '11.00' : '10.00');
    taruh(C, [0.75, garis(2.6, t), -0.2], hadir(t, K.mulai + 0.1, s1)); C.userData.layar(Math.floor(((t - K.mulai) * 1.8) % 9));
    taruh(A, [3.9, 0, 0.5], 0.84 * (t < s1 ? hadir(t, K.mulai + 0.3, s1) : hadir(t, s3)), -0.35); A.userData.atur(t, { kiri: t > s3 ? 'atas' : 'depan', kanan: t > s3 ? 'atas' : 'pinggang', lihat: [-0.7, 0.1], senyum: t > s3 });
    const zy = 3.75 - (((t - K.mulai) * 1.8) % 9) * 0.3; taruh(Z, [2.2 + Math.sin(t * 1.4) * 0.5, zy, 0.9], 0.85 * hadir(t, K.mulai + 0.6, s1));
    const k = Math.max(0, ...tekan.map((a) => 1 - Math.abs(t - a) / 0.16)), muat = t > s2;
    taruh(H, [0.0, garis(2.55, t), 0], 1.03 * hadir(t, s1, s3)); H.userData.layar([+k.toFixed(1), muat ? 'muat' : 'siap', muat ? +((t * 5) % 6.28).toFixed(1) : 0]);
    taruh(J, [0.35, 1.42 - (1 - k) * 0.3, 0.45 + (1 - k) * 0.35], 0.72 * hadir(t, s1 + 0.3, s3));
    S.forEach((o, i) => { const x = t < a2 - 0.3 ? 0 : 1; const q = i ? hadir(t, dua, s2) : t < a2 - 0.3 ? hadir(t, a1 + 0.3, a2 - 0.3) : hadir(t, a2 + 0.4, s2); taruh(o, [2.35 + i * 1.75, 2.35 + goyang(t, i), 0.2], q * 1.02); o.rotation.z = x * (i ? -0.07 : 0.05); });
    taruh(N, [campur(4.6, 3.2, maju(t, s2, s3 - s2)), 0.6, 0.4], 1.05 * hadir(t, s2, s3)); N.userData.atur(t);
    taruh(n0, [0.9, garis(2.9, t), 0], 1.05 * hadir(t, K.W(3, 'kode') - 0.4));
    kamBiasa(c, t, K);
    O.gelembung('Tunggu, ya…', N, [-0.7, 1.7, 0], hadir(t, s2 + 0.4, s3 - 0.1)); O.gelembung('Ketemu!', A, [-0.4, 4.7, 0], hadir(t, s3, K.W(3, 'kode') - 0.3));
    O.lencana('Baca kode lama', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Tekan sekali: aman', LX, LY, hadir(t, a1, a2 - 0.2)); O.lencana('Tekan dua kali: tagihan dobel', LX, LY, hadir(t, dua, s2 - 0.1)); O.lencana('Tombol masih bisa ditekan', LX, LY, hadir(t, lagi, s3 - 0.1)); O.lencana('Paham dulu, baru mengetik', LX, LY, hadir(t, s3 + 0.6));
  } };
}

// ---------- 3. kode ----------
function kode(K) {
  const scene = panggung({ atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' });
  const orang = tokoh(), jam = jamKerja(), E = editor(), G = buatGembok(), V = server('SERVER'), P = [surat(), surat()], tu = [centang(), silang()], B = robot({ nama: 'AI' }), D = papanUbah(3.4, 3.3, (x, w, h, k) => { x.lineWidth = 80; x.strokeStyle = '#e4e9f5'; x.beginPath(); x.arc(w / 2, 280, 180, 0, 7); x.stroke(); x.strokeStyle = UNGU; x.beginPath(); x.arc(w / 2, 280, 180, -Math.PI / 2, -Math.PI / 2 + TAU * 0.73 * k + 0.001); x.stroke(); tulis(x, `${Math.round(73 * k)}%`, w / 2, 286, 112, UNGU); tulis(x, 'pakai setiap hari', w / 2, 560, 56, TINTA, 'center', 900, w - 50); }, 0), A = kamu(), U = ['Tekan sekali', 'Tekan dua kali', 'Internet lambat'].map(kartuTes), ya = U.map(() => centang());
  scene.add(orang, jam, E, G, V, ...P, ...tu, B, D, A, ...U, ...ya);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), kn = K.W(0, 'dikunci') - 0.1, lg = K.W(1, 'datang') - 0.2, tl = K.W(1, 'tidak') - 0.1, sv = K.W(2, 'Di survei') - 0.1, p73 = K.W(2, '73') - 0.1, uj = K.W(3, 'membaca') - 0.1;
  return { scene, gambar(t, c, O) {
    const n = t < s1 ? jepit((t - K.S(0)) / 1.2, 0, 4) : 4;
    pandu(orang, t, O); pasangJam(jam, t, K, t > s2 ? '12.00' : '11.00', Math.floor(n));
    taruh(E, [0.85, garis(2.6, t), 0], hadir(t, K.mulai + 0.1, s1)); E.userData.layar([+n.toFixed(2), 9]); taruh(G, [3.5, 1.5 + goyang(t), 0.6], 1.15 * hadir(t, kn, s1), Math.sin(t * 2) * 0.25);
    taruh(V, [2.6, 0.2, -0.3], 0.95 * hadir(t, s1, s2), -0.1); V.userData.atur(t, { sibuk: 0.6, lihat: [-0.6, 0] });
    P.forEach((o, i) => { const a = i ? lg : s1 + 0.2, k = halus(maju(t, a, 0.7)), y = [3.35, 1.55][i]; taruh(o, [campur(-2.6, 0.1, k), y + goyang(t, i), 0.7], hadir(t, a, s2)); taruh(tu[i], [0.95, y + 0.6, 1.0], [0.48, 0.42][i] * hadir(t, i ? tl : a + 0.7, s2)); });
    taruh(B, [-0.6, 0, 0.1], 0.98 * hadir(t, s2, s3), 0.1); B.userData.atur(t, { kiri: 'tulis', kanan: t > sv ? 'samping' : 'tulis', lihat: [t > sv ? 0.6 : 0, 0] }); taruh(D, [2.55, garis(2.3, t), 0], hadir(t, sv, s3)); D.userData.layar(+halus(maju(t, p73, 0.9)).toFixed(2));
    taruh(A, [3.9, 0, 0.5], 0.84 * hadir(t, s3), -0.3); A.userData.atur(t, { kiri: 'jelas', kanan: 'pinggang', lihat: [-0.7, 0.1], senyum: t > uj + 1.2 });
    U.forEach((o, i) => { taruh(o, [0.8, garis(3.8 - i * 1.15, t, i), 0], 1.08 * hadir(t, s3 + 0.1 + i * 0.2)); taruh(ya[i], [-0.95, garis(4.05 - i * 1.15, t, i), 0.4], 0.42 * hadir(t, uj + i * 0.4)); });
    kamBiasa(c, t, K);
    O.lencana('Nomor unik, lalu dikunci', LX, LY, hadir(t, K.S(0) + 0.5, s1 - 0.1)); O.lencana('Nomor sama: tidak ditagih lagi', LX, LY, hadir(t, lg, s2 - 0.1)); O.lencana('Stack Overflow, 2026', LX, LY, hadir(t, sv, s3 - 0.1)); O.lencana('Tetap kamu yang menguji', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 4. gangguan ----------
function gangguan(K) {
  const scene = panggung({ atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f79f78', lantai: '#f8dac9' });
  const orang = tokoh(), jam = jamKerja(), A = kamu(), M = meja(3.0), L = laptop(), T = [temanA(), temanB()], R = tunggu(), N = menara(), Q = kalender();
  scene.add(orang, jam, A, M, L, ...T, R, N, Q);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), w = ['ada rapat', 'chat', 'tanya'].map((v) => K.W(0, v) - 0.1), bt = K.W(1, 'butuh') - 0.1, sg = K.W(2, 'Kesenggol') + 0.1, su = K.W(2, 'susun lagi') - 0.1, fk = K.W(3, 'jam') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > s2 && t < s3 ? 'pikir' : 'tunjuk' }); pasangJam(jam, t, K, t > s3 ? '14.00' : '13.00', 4);
    const d = hadir(t, K.mulai + 0.1, s1);
    taruh(M, [0.9, 0, 0.5], 0.95 * d); taruh(L, [0.9, 1.03, 0.5], 0.72 * d); L.userData.layar(4); taruh(A, [0.9, 0.35, -1.1], 0.88 * d); A.userData.atur(t, { kiri: 'jelas', kanan: 'jelas', kejut: t > w[1] ? 1 : 0, lihat: [t > w[2] ? 0.8 : t > w[0] ? -0.8 : 0, 0] });
    T.forEach((o, i) => { const a = [w[0], w[2]][i]; taruh(o, [campur([-3, 6.5][i], [-1.5, 3.4][i], halus(maju(t, a - 0.4, 0.5))), 0, 0.3], 0.78 * hadir(t, a - 0.4, s1), [0.4, -0.4][i]); o.userData.atur(t, { kiri: 'jelas', kanan: 'jelas', senyum: true, lihat: [[0.6, -0.6][i], 0] }); });
    taruh(R, [0.95, garis(3.0, t), 0], 1.05 * hadir(t, s1, s2)); R.userData.layar(+(15 * jepit((t - bt) / 2.6)).toFixed(1));
    const q = t < su ? keluar(maju(t, sg, 0.7)) : 0, n = t < sg ? Math.min(99, (t - s2) * 9) : t < su ? 99 : (t - su) * 22; taruh(N, [1.2, 0.55, 0], 1.0 * hadir(t, s2, s3), 0.25); N.userData.atur(n, q);
    taruh(Q, [0.9, garis(2.65, t), 0], hadir(t, s3)); Q.userData.layar(+halus(maju(t, fk, 0.7)).toFixed(2));
    if (t > s3) { taruh(A, [4.3, 0, 0.6], 0.8 * hadir(t, fk), -0.3); A.userData.atur(t, { kiri: 'jelas', kanan: 'atas', senyum: true, lihat: [-0.5, 0] }); }
    kamBiasa(c, t, K);
    O.gelembung('Rapat, yuk!', T[0], [0, 4.7, 0], hadir(t, w[0], s1 - 0.1)); O.titik('Ting! Pesan baru', [0.9, 4.5, 0], hadir(t, w[1], s1 - 0.1), '#ffe9a8'); O.gelembung('Tanya, dong!', T[1], [0, 4.4, 0], hadir(t, w[2], s1 - 0.1));
    O.lencana('Penelitian pada 86 programmer', LX, LY, hadir(t, s1 + 0.8, s2 - 0.1)); O.lencana('Pikirannya ikut runtuh', LX, LY, hadir(t, sg + 0.2, s3 - 0.1)); O.lencana('Jam fokus', LX, LY, hadir(t, fk));
  } };
}

// ---------- 5. periksa ----------
function periksa(K) {
  const scene = panggung({ atas: '#9fe3e6', bawah: '#e2f8f8', tirai: '#6fcdd2', lantai: '#c3eeee' });
  const orang = tokoh(), jam = jamKerja(), E = editor(), T = temanB(), A = kamu(), G = buatGembok(), ok = grup(papan(3.0, 0.85, [['DISETUJUI', 0.5, '#ffffff']], { warna: HIJAU, tebal: 0.2 })), no = label('Kamu bodoh', 3.0, ABU, 0.42), X = silang(), yo = label('Saling menjaga', 3.6, HIJAU, 0.46);
  scene.add(orang, jam, E, T, A, G, ok, no, X, yo);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), gg = K.W(1, 'gagal') - 0.1, tk = K.W(2, 'Nomornya') - 0.1, tb = K.W(2, 'tambah') - 0.1, st = K.W(2, 'disetujui') - 0.15, jb = K.W(3, 'Justru') - 0.1;
  return { scene, gambar(t, c, O) {
    const n = 4 + jepit((t - tb) / 0.5, 0, 2);
    pandu(orang, t, O, { kejut: t > s2 && t < tb ? 0.7 : 0, senyum: t > st }); pasangJam(jam, t, K, '15.00', Math.floor(n));
    taruh(E, [0.35, garis(2.6, t), -0.3], 0.94 * hadir(t, K.mulai + 0.1, s3)); E.userData.layar([+n.toFixed(2), 4]);
    taruh(T, [campur(3.95, 0.3, halus(maju(t, s3 - 0.1, 0.6))), 0, 0.5], 0.84 * hadir(t, K.mulai + 0.4), campur(-0.35, 0.25, halus(maju(t, s3, 0.5)))); T.userData.atur(t, { kiri: t > st ? 'atas' : 'jelas', kanan: t > gg && t < s2 ? 'pikir' : t > s3 ? 'jelas' : 'pinggang', ucap: t > s1 && t < s2, bicara: t > s1 && t < s2 ? O.bicara : 0, lihat: [-0.7 + 1.3 * (t > s3), 0], senyum: t > st });
    taruh(G, [2.5, 1.1 + goyang(t), 0.7], 1.0 * hadir(t, tk, st), Math.sin(t * 8) * 0.12); taruh(ok, [1.9, 3.95, 0.5], 0.85 * hadir(t, st, s3)); ok.rotation.z = 0.07;
    taruh(A, [3.3, 0, 0.5], 0.84 * hadir(t, s3 + 0.1), -0.25); A.userData.atur(t, { kiri: t > jb ? 'atas' : 'jelas', kanan: 'pinggang', lihat: [-0.6, 0], senyum: t > jb });
    taruh(no, [1.7, 4.4 + goyang(t), 0.2], hadir(t, s3 + 0.4, jb)); taruh(X, [1.7, 4.4 + goyang(t), 0.5], 0.62 * hadir(t, K.W(3, 'bukan'), jb)); taruh(yo, [1.7, 4.4 + goyang(t), 0.2], hadir(t, jb + 0.2));
    kamBiasa(c, t, K);
    O.gelembung('Bisa coba lagi?', T, [-1.6, 4.4, 0], hadir(t, s1, s2 - 0.1));
    O.lencana('Code review', LX, LY, hadir(t, K.W(0, 'code') - 0.1, s1 - 0.1)); O.lencana('Pertanyaan yang bagus', LX, LY, hadir(t, gg, s2 - 0.1)); O.lencana('Kalau gagal, buka kuncinya', LX, LY, hadir(t, tb, s3 - 0.1)); O.lencana('Yang diperiksa kodenya', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 6. hitung ----------
function hitung(K) {
  const scene = panggung({ atas: '#ffb9d2', bawah: '#fff0f5', tirai: '#f58fb4', lantai: '#fad5e2' });
  const orang = tokoh(), jam = jamKerja(), H = hpToko(), R = struk(), tu = centang(), A = kamu(), W = minggu(), D = [gedung('#8fb4f0', 3), gedung('#ffd08a', 2), gedung('#9fe0bd', 2)], q = [label('11%', 1.4, HIJAU, 0.46), label('?', 1.0, JINGGA, 0.46), label('?', 1.0, UNGU, 0.46)];
  scene.add(orang, jam, H, R, tu, A, W, ...D, ...q);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), rl = K.W(0, 'Satu pesanan') - 0.1, km = K.W(0, 'Sekarang') - 0.1, p1 = K.W(1, '11') - 0.4, p2 = K.W(2, '12') - 0.6, dl = K.W(4, 'Di kantor') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < km, kanan: t > km && t < s1 ? 'pikir' : 'tunjuk' }); pasangJam(jam, t, K, '16.30', 6);
    taruh(H, [-0.6, garis(2.55, t), 0], hadir(t, K.mulai + 0.1, s1)); H.userData.layar([0, t > rl - 0.4 ? 'lunas' : 'siap', 0, 'Toko Sepatu']); taruh(R, [1.65, 2.3 + goyang(t), 0.2], 1.0 * hadir(t, rl, s1)); taruh(tu, [2.3, 3.2, 0.5], 0.5 * hadir(t, rl + 0.5, s1));
    taruh(A, [3.9, 0, 0.5], 0.84 * (t < s1 ? hadir(t, K.mulai + 0.3, s1) : hadir(t, s1, s4)), -0.3); A.userData.atur(t, { kiri: 'jelas', kanan: t < km && t > rl ? 'atas' : 'turun', lihat: [-0.6, 0.1], senyum: t < km, kejut: t > p1 && t < s2 ? 1 : 0 });
    taruh(W, [0.35, garis(2.65, t), 0], 0.95 * hadir(t, s1, s4)); W.userData.layar([Math.floor(11 * jepit((t - p1) / 0.8)), Math.floor(12 * jepit((t - p2) / 0.8)), +(t > s3 + 0.4)]);
    D.forEach((o, i) => { const a = i ? dl + i * 0.2 : s4; taruh(o, [-1.1 + i * 2.35, 0.45, 0], 0.85 * hadir(t, a), 0.05); taruh(q[i], [-1.1 + i * 2.35, [4.15, 3.35, 3.3][i] + goyang(t, i), 0.4], hadir(t, a + 0.3)); });
    kamBiasa(c, t, K);
    O.lencana('Selesai dan dirilis', LX, LY, hadir(t, rl, km)); O.lencana('Ke mana waktunya?', LX, LY, hadir(t, km + 0.1, s1 - 0.1)); O.lencana('484 developer Microsoft, 2024', LX, LY, hadir(t, s1 + 0.2, s4 - 0.1)); O.lencana('Tiap kantor bisa beda', LX, LY, hadir(t, s4 + 0.2));
  } };
}

// ---------- 7. cocok ----------
function cocok(K) {
  const scene = panggung({ atas: '#d3ec9a', bawah: '#f4fbe2', tirai: '#b5d96a', lantai: '#e3f2c2' });
  const orang = tokoh(), A = kamu(), U = [['Penasaran', HIJAU], ['Berani bertanya', BIRU], ['Sabar mencoba', JINGGA]].map(([s, w]) => papan(4.2, 1.05, [[s, 0.5, '#ffffff']], { warna: w, tebal: 0.3 })), ya = U.map(() => centang()), q = papan(1.7, 2.0, [['?', 1.5, '#ffffff']], { warna: UNGU, tebal: 0.4, r: 0.22 }), tas = grup(kotak(1.7, 1.8, 0.8, UNGU, [0, 0, 0], 0.26), cincin(0.35, 0.09, '#43259b', [0, 0.95, 0], Math.PI), taruh(label('MODAL', 1.4, '#ffffff', 0.34, TINTA), [0, -0.1, 0.42])), B = ['Python', 'JavaScript', 'Go'].map((s, i) => papan([1.7, 2.1, 1.1][i], 0.8, [[s, 0.38, '#ffffff']], { warna: [BIRU, JINGGA, TOSKA][i], tebal: 0.5 }));
  scene.add(orang, A, ...U, ...ya, q, tas, ...B);
  const s1 = K.S(1), s2 = K.S(2), w = ['penasaran', 'berani', 'sabar'].map((v) => K.W(1, v) - 0.2), bh = K.W(2, 'Bahasa') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2 });
    taruh(A, [t < s1 ? 2.6 : 4.2, 0, 0.4], 0.88 * (t < s1 ? hadir(t, K.mulai + 0.2, s1) : hadir(t, s1)), -0.3); A.userData.atur(t, { kiri: t > s2 ? 'atas' : 'pikir', kanan: t > s2 ? 'atas' : 'pinggang', lihat: [-0.5, 0.1], senyum: t > s2 });
    taruh(q, [0.2, 2.9 + goyang(t), 0], hadir(t, K.mulai + 0.3, s1), Math.sin(t * 2) * 0.3);
    U.forEach((o, i) => { taruh(o, [0.7, garis(4.1 - i * 1.4, t, i), 0], hadir(t, w[i], s2)); taruh(ya[i], [-1.35, garis(4.45 - i * 1.4, t, i), 0.5], 0.48 * hadir(t, w[i] + 0.6, s2)); });
    taruh(tas, [0.9, 1.75 + goyang(t), 0.4], 1.1 * hadir(t, s2), Math.sin(t * 1.5) * 0.15); B.forEach((o, i) => { taruh(o, [-0.95 + [0, 2.05, 3.8][i], 3.75 + [0, 0.45, 0][i] + goyang(t, i, 0.07), 0], hadir(t, bh + i * 0.35)); });
    kamBiasa(c, t, K);
    O.lencana('Tiga pertanyaan', LX, LY, hadir(t, K.S(0) + 0.6, s1 - 0.1)); O.lencana('Jawab dalam hati, ya', LX, LY, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('Bahasanya bisa dipelajari', LX, LY, hadir(t, bh));
  } };
}

// ---------- 8. penutup ----------
function penutup(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), A = kamu(), E = editor(), W = [['Membaca', BIRU], ['Mencoba', JINGGA], ['Bertanya', UNGU], ['Diperiksa', HIJAU]].map(([s, w]) => label(s, 2.0, w, 0.36)), U = [papan(4.4, 1.2, [['Kode yang banyak', 0.44, MERAH]]), papan(4.4, 1.2, [['Masalah selesai', 0.48, HIJAU]])], tu = [silang(), centang()], Q = [['Jadi detektif', HIJAU], ['Menulis kode', BIRU], ['Rapat', JINGGA]].map(([s, w]) => label(s, 3.5, w, 0.5)), L = laptop();
  scene.add(orang, A, E, ...W, ...U, ...tu, ...Q, L);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), w = ['membaca', 'mencoba', 'bertanya', 'diperiksa'].map((v) => K.W(0, v) - 0.1), u = [K.W(1, 'bukan') - 0.1, K.W(1, 'masalah') - 0.1], tq = ['detektif', 'menulis', 'rapat'].map((v) => K.W(2, v) - 0.1), akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5));
    taruh(orang, [campur(-4.1, -3.5, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    taruh(E, [0.2, garis(2.75, t), -0.2], 0.92 * hadir(t, K.mulai + 0.1, s1)); E.userData.layar([6, 9]); W.forEach((o, i) => taruh(o, [3.9, 4.35 - i * 0.95 + goyang(t, i, 0.03), 0.3], hadir(t, w[i], s1)));
    U.forEach((o, i) => { taruh(o, [0.9, garis(3.75 - i * 1.7, t, i), 0], hadir(t, u[i], s2)); taruh(tu[i], [-1.45, garis(4.15 - i * 1.7, t, i), 0.5], [0.52, 0.6][i] * hadir(t, u[i] + 0.4, s2)); });
    Q.forEach((o, i) => { taruh(o, [0.6, 3.95 - i * 1.2 + goyang(t, i, 0.06), 0.6], hadir(t, tq[i], s3 - 0.05)); o.rotation.z = goyang(t, i, 0.03); });
    const m = halus(maju(t, s3 - 0.1, 0.6)); taruh(A, [campur(4.4, 1.9, m), 0, 0.2], campur(0.86, 0.98, m) * hadir(t, s1) * (1 - z), -0.25 * (1 - m)); A.userData.atur(t, { kiri: 'jelas', kanan: d ? dadah(t) : 'jelas', lihat: d ? [0, 0] : [-0.6, 0], senyum: true });
    taruh(L, [2.3, 0.6, 0.9], 0.98 * z); L.userData.layar(+Math.min(6, Math.max(0, t - akhir) * 3).toFixed(1));
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Enam baris, banyak kerja', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Yang dicari: masalah selesai', LX, LY, hadir(t, u[1], s2 - 0.1)); O.lencana('Paling suka yang mana?', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#a9d3f5', bawah: '#eaf5fe', tirai: '#84b9e8', lantai: '#cfe4f6' });
  const orang = tokoh(), M = meja(3.6), L = laptop(), J = papan(2.9, 1.9, [['6', 1.05, KUNING], ['BARIS', 0.4, '#ffffff']], { warna: TINTA, tebal: 0.3 }), k = jamTangan(); scene.add(orang, M, L, J, k);
  taruh(orang, [-4.0, -0.98, 0.4], 1.08, 0.25); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(M, [0.4, -1.0, 0.4], 1.05); taruh(L, [0.4, 0.13, 0.4], 1.12); L.userData.layar(6); taruh(J, [3.75, 1.15, 0.6], 0.88, -0.2); taruh(k, [4.5, 3.05, 0], 0.55, -0.2); k.userData.jarum.rotation.z = -2.2;
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['SEHARI JADI', 'PROGRAMMER'], 'CUMA 6 BARIS KODE?'); } };
}

export const BAB = { pembuka, pagi, detektif, kode, gangguan, periksa, hitung, cocok, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], pagi: ['#ffdf8f', '#7a4a00'], detektif: ['#a4ecbf', '#14603a'], kode: ['#a9d3f5', '#134a7c'], gangguan: ['#ffc3a6', '#8a3300'], periksa: ['#9fe3e6', '#0f5a60'], hitung: ['#ffb9d2', '#8f1f4b'], cocok: ['#d3ec9a', '#4a6410'], penutup: ['#c9c0fb', '#43259b'] };
