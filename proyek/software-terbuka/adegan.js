// Sembilan bab "Kenapa ada software yang gratis dan terbuka?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bahan, bola, buatGembok, campur, centang, cincin, grup, hadir, halus, jamTangan, jepit, kanvas, kotak, kotakBulat, kunci, layar,
  maju, panggung, papan, server, silang, tabung, taruh, tokoh, tulis, wajah,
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

// ---------- papan yang bisa berubah ----------
/** Papan kanvas: gambar(x, w, h, keadaan) dalam 200 piksel per satuan. */
function papanUbah(w, h, gambar, awal, warna = '#ffffff') {
  const g = grup(kotak(w + 0.14, h + 0.14, 0.18, warna, [0, 0, 0], 0.14));
  const k = kanvas(Math.round(w * 200), Math.round(h * 200), (x, a, b, s) => gambar(x, a, b, s ?? awal));
  g.add(layar(w, h, k.tex, [0, 0, 0.1])); g.userData.layar = (s) => k.ulang(s); return g;
}
const temanku = () => tokoh({ jaket: '#ef9a2d', rambut: '#22232e', rambut2: '#3a3c4d', kumis: false, kacamata: false });
/** Batang mendatar. isi = [[nama, nilai 0..1, tulisan, warna]]; keadaan: tumbuh 0..1. */
const batang = (judul, isi, kaki, w = 5.2) => papanUbah(w, 1.25 + isi.length * 0.95, (x, a, b, k) => {
  tulis(x, judul, a / 2, 62, 56, TINTA, 'center', 900, a - 60);
  isi.forEach(([q, v, s, c], i) => { const y = 124 + i * 190; tulis(x, q, 50, y + 26, 48, ABU, 'left', 800); kotakBulat(x, 50, y + 60, a - 100, 80, 24, '#eef2fb'); kotakBulat(x, 50, y + 60, Math.max(14, (a - 100) * v * k), 80, Math.min(24, 7 + v * 60), c); if (s && k > 0.4) tulis(x, s, a - 54, y + 26, 58, c, 'right'); });
  tulis(x, kaki, a / 2, b - 34, 34, ABU, 'center', 700, a - 60);
}, 0);
const temanA = () => tokoh({ jaket: '#2fbf7f', rambut: '#4a332a', rambut2: '#74503f', panjang: true, kumis: false, kacamata: false });
const temanB = () => tokoh({ jaket: '#e2574c', rambut: '#22232e', rambut2: '#3a3c4d', kacamata: true, kumis: false });
const temanC = () => tokoh({ jaket: '#6b4fd0', rambut: '#74503f', rambut2: '#4a332a', kacamata: false, kumis: false });
function kacaPembesar() { const k = grup(cincin(0.62, 0.1, '#39456b', [0, 0, 0]), kotak(0.2, 1.1, 0.2, '#8a5a2b', [0, -1.2, 0], 0.08)); const l = tabung(0.58, 0.58, 0.04, new THREE.MeshBasicMaterial({ color: '#bfe6ff', transparent: true, opacity: 0.35 }), [0, 0, 0], 36); l.rotation.x = Math.PI / 2; l.castShadow = false; l.renderOrder = 5; k.add(l); k.rotation.z = 0.6; return k; }
function gedung(warna, n = 3) { const g = grup(kotak(2.0, n * 0.9 + 0.9, 1.4, warna, [0, (n * 0.9 + 0.9) / 2, 0], 0.12), kotak(0.6, 0.8, 0.1, '#39456b', [0, 0.4, 0.7], 0.05)); for (let r = 0; r < n; r++) for (const x of [-0.6, 0, 0.6]) g.add(kotak(0.42, 0.5, 0.08, '#dff3ff', [x, 1.35 + r * 0.9, 0.7], 0.04)); return g; }
const maling = () => tokoh({ jaket: '#2b2d3a', rambut: '#1b1c26', rambut2: '#2b2d3a', celana: '#1b1c26', kumis: false, kacamata: false });
const roda = (r, warna) => { const g = grup(); const d = tabung(r, r, 0.34, warna, [0, 0, 0], 32); d.rotation.x = Math.PI / 2; const p = tabung(r * 0.35, r * 0.35, 0.4, '#ffffff', [0, 0, 0], 24); p.rotation.x = Math.PI / 2; g.add(d, p); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, k = kotak(r * 0.34, r * 0.34, 0.32, warna, [Math.cos(a) * r * 1.08, Math.sin(a) * r * 1.08, 0], 0.04); k.rotation.z = a; g.add(k); } return g; };
function laptop() {
  const L = papanUbah(2.9, 1.9, (x, w, h, n) => {
    kotakBulat(x, 0, 0, w, h, 20, '#1d2145');
    [[0, 260, '#ff8fb8'], [1, 330, '#7fd0ff'], [1, 220, '#ffd479'], [2, 270, '#7fe9c0'], [1, 180, '#c9a8ff'], [1, 300, '#7fd0ff'], [0, 90, '#ff8fb8']].forEach(([d, p, c], i) => { const k = jepit(n - i); if (k > 0) kotakBulat(x, 40 + d * 50, 32 + i * 47, Math.max(20, p * k), 24, 12, c); });
  }, 7, '#cfd6e4');
  const g = grup(kotak(3.1, 0.16, 1.7, '#cfd6e4', [0, 0.08, 0.5], 0.06), kotak(2.6, 0.04, 0.9, '#7c86a6', [0, 0.17, 0.4], 0.02), taruh(L, [0, 1.25, -0.38])); L.rotation.x = -0.14;
  g.userData.layar = L.userData.layar; return g;
}
function warung() {
  const g = grup(kotak(4.2, 1.15, 1.2, '#b4753f', [0, 0.58, 0], 0.08), kotak(4.4, 0.16, 1.4, '#e9b87f', [0, 1.2, 0], 0.05), kotak(0.16, 3.3, 0.16, '#8a5a2b', [-2.0, 1.65, -0.5], 0.04), kotak(0.16, 3.3, 0.16, '#8a5a2b', [2.0, 1.65, -0.5], 0.04), taruh(papan(2.6, 0.72, [['WARUNG', 0.46, '#ffffff']], { warna: MERAH }), [0, 0.6, 0.66]));
  for (let i = 0; i < 7; i++) { const a = kotak(0.68, 0.14, 1.9, i % 2 ? '#ffffff' : '#e2574c', [-2.04 + i * 0.68, 3.45, 0], 0.04); a.rotation.x = 0.28; g.add(a); }
  [['#ffcf3f', -1.6], ['#2fbf7f', -1.2]].forEach(([w, x]) => g.add(tabung(0.16, 0.16, 0.42, w, [x, 1.5, 0.2], 18))); return g;
}

// ---------- properti episode ini ----------
/** Software sebagai masakan: panci berwajah. Tutupnya bisa terangkat. */
function panci(warna = '#e2574c', tutup = '#f08a80') {
  const w = wajah(0.36, 0.14, 0.98, 0.72), t = grup(tabung(0.35, 1.06, 0.3, tutup, [0, 0.12, 0], 36), bola(0.17, KUNING, [0, 0.36, 0], 16)), uap = [0, 1, 2].map(() => bola(0.16, '#ffffff', [0, 0, 0], 12));
  uap.forEach((o) => { o.castShadow = false; });
  const g = grup(tabung(1.0, 0.88, 1.3, warna, [0, 0.67, 0], 36), tabung(1.07, 1.07, 0.14, tutup, [0, 1.32, 0], 36), ...[-1, 1].map((s) => kotak(0.42, 0.2, 0.36, TINTA, [s * 1.14, 1.0, 0], 0.08)), t, w, ...uap);
  g.userData.atur = (s, { lihat = [0, 0], cemas = 0, buka = 0 } = {}) => {
    w.userData.atur(s, lihat, cemas); t.position.set(0, 1.38 + buka * 0.45 + Math.abs(Math.sin(s * 7)) * 0.03, 0); t.rotation.z = -buka * 0.25;
    uap.forEach((o, i) => { const k = (s * 0.5 + i / 3) % 1; taruh(o, [-0.35 + i * 0.35 + Math.sin(s * 2 + i) * 0.08, 1.85 + buka * 0.4 + k * 0.9, 0], Math.sin(k * Math.PI) * 0.9); });
  };
  g.userData.atur(0); return g;
}
/** Kartu resep. Keadaan: [baris yang tampak, baris yang disorot, tulisan pengganti baris ketiga]. */
const ISI_RESEP = ['Tumis bumbu', 'Masukkan daging', 'Tambah santan', 'Masak pelan'];
const resep = (judul = 'RESEP', isi = ISI_RESEP, warna = JINGGA, w = 2.9, h = 3.1) => papanUbah(w, h, (x, a, b, [n, s, ganti]) => {
  kotakBulat(x, 0, 0, a, b, 24, '#fffaf0'); kotakBulat(x, 0, 0, a, 124, 24, warna); tulis(x, judul, a / 2, 66, 66, '#ffffff', 'center', 900, a - 40);
  const j = (b - 150) / isi.length;
  isi.forEach((q, i) => { if (i >= n) return; const y = 146 + j * (i + 0.5); if (i === s) kotakBulat(x, 18, y - j * 0.42, a - 36, j * 0.84, 18, '#ffe08a'); tulis(x, i === 2 && ganti ? ganti : q, 40, y + 2, 54, i === 2 && ganti ? HIJAU : TINTA, 'left', 800, a - 76); });
}, [isi.length, -1, '']);
const KODE = [['harga = 15000', '#ffd479'], ['jumlah = 2', '#7fd0ff'], ['total = harga * jumlah', '#7fe9c0'], ['print(total)', '#ff8fb8']];
/** Lembar kode; sorot = nomor baris yang bermasalah, baik = sudah dibetulkan. */
const kode = (w = 4.4, h = 3.0, isi = KODE) => papanUbah(w, h, (x, a, b, [s, baik]) => {
  kotakBulat(x, 0, 0, a, b, 24, '#1d2145'); ['#ff6b57', '#ffcf3f', '#5fe3a1'].forEach((c, i) => { x.beginPath(); x.arc(44 + i * 42, 44, 14, 0, 7); x.fillStyle = c; x.fill(); });
  const j = (b - 100) / isi.length;
  isi.forEach(([q, c], i) => { const y = 88 + j * (i + 0.5); if (i === s) kotakBulat(x, 20, y - j * 0.4, a - 40, j * 0.8, 16, baik ? '#1f7f55' : '#8f2a2a'); tulis(x, q, 44, y + 2, 56, c, 'left', 700, a - 88); });
}, [-1, 0], '#39456b');
/** Penguin, teman Linux. */
function pinguin() {
  const G = '#2a3150', badan = grup(bola(0.95, G, [0, 0, 0]), bola(0.8, '#ffffff', [0, -0.08, 0.3])); badan.children.forEach((o) => o.scale.set(0.95, 1.2, 0.9)); badan.position.y = 1.2;
  const w = wajah(0.25, 0.14, 0.84, 0.12), paruh = tabung(0.01, 0.17, 0.34, '#ffab2e', [0, -0.12, 0.92], 16); paruh.rotation.x = Math.PI / 2; w.children[2].visible = false;
  const kepala = grup(bola(0.78, G, [0, 0, 0]), ...[-0.24, 0.24].map((x) => { const o = bola(0.34, '#ffffff', [x, 0.1, 0.6]); o.scale.z = 0.62; return o; }), w, paruh);
  const sayap = [-1, 1].map((s) => { const b = grup(kotak(0.24, 1.15, 0.5, G, [0, -0.5, 0], 0.11)); b.position.set(s * 0.86, 1.75, 0); return b; });
  const g = grup(badan, kepala, ...sayap, ...[-0.4, 0.4].map((x) => kotak(0.55, 0.18, 0.8, '#ffab2e', [x, 0.1, 0.3], 0.08)));
  g.userData.atur = (t, { lihat = [0, 0], girang = 0 } = {}) => { kepala.position.set(0, 2.6 + Math.sin(t * 2.4) * 0.03, 0.05); kepala.rotation.y = lihat[0] * 0.35; w.userData.atur(t, lihat); sayap.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * (0.25 + girang * (1.6 + Math.sin(t * 11) * 0.35)); }); };
  g.userData.atur(0); return g;
}
/** Lemari besi untuk resep rahasia. */
function brankas() {
  const w = wajah(0.36, 0.13, 0.86, 2.15), g = grup(kotak(2.7, 2.9, 1.5, '#5b6785', [0, 1.5, 0], 0.14), kotak(2.3, 2.5, 0.14, '#7c89ab', [0, 1.5, 0.74], 0.12), taruh(buatGembok(), [0, 0.98, 0.98], 1.15), w);
  g.userData.atur = (t, lihat = [0, 0]) => w.userData.atur(t, lihat, 1); g.userData.atur(0); return g;
}
function koin(r = 0.42) { const a = tabung(r, r, 0.14, bahan('#ffc93c', { roughness: 0.35 }), [0, 0, 0], 32); a.rotation.x = Math.PI / 2; return grup(a, taruh(papan(r * 1.1, r * 0.9, [['Rp', r * 0.75, '#8a5a00']], { warna: '#ffdc73', tebal: 0.04, r: 0.02 }), [0, 0, 0.08])); }
/** Pintu rahasia. buka 0..1. */
function pintu() {
  const daun = grup(kotak(1.5, 2.7, 0.14, '#8a4b32', [0.75, 0, 0], 0.06), kotak(1.05, 0.95, 0.06, '#a8633f', [0.75, 0.62, 0.08], 0.04), kotak(1.05, 0.95, 0.06, '#a8633f', [0.75, -0.62, 0.08], 0.04), bola(0.11, KUNING, [1.3, 0, 0.14], 14)); daun.position.set(-0.75, 1.45, 0.16);
  const g = grup(kotak(1.95, 3.05, 0.2, '#5a2f20', [0, 1.5, 0], 0.08), kotak(1.5, 2.7, 0.06, '#1b1c26', [0, 1.45, 0.1], 0.02), daun); g.userData.atur = (k) => { daun.rotation.y = -k * 1.9; }; return g;
}
/** Truk kurir pengantar masakan. */
function gerobak() { const r = [-1, 1].map((s) => { const o = roda(0.34, TINTA); o.position.set(s * 0.75, 0.38, 0.62); return o; }); const g = grup(kotak(2.4, 1.35, 1.1, '#2fbf7f', [-0.2, 1.2, 0], 0.12), kotak(0.95, 0.95, 1.1, '#ffffff', [1.35, 1.0, 0], 0.14), kotak(0.5, 0.45, 0.06, '#8fd0ff', [1.4, 1.15, 0.55], 0.04), taruh(papan(1.7, 0.6, [['ANTAR', 0.4, '#ffffff']], { warna: HIJAU }), [-0.2, 1.25, 0.58]), ...r); g.userData.putar = (a) => r.forEach((o) => { o.rotation.z = -a; }); return g; }
/** Pesan 1991, diringkas dalam bahasa Indonesia. */
const pos = () => papanUbah(4.6, 3.1, (x, w, h, n) => {
  kotakBulat(x, 0, 0, w, h, 24, '#1b2350'); kotakBulat(x, 0, 0, w, 100, 24, BIRU); tulis(x, '25 Agustus 1991', w / 2, 54, 58, '#ffffff');
  [['Halo semuanya,', '#ffffff'], ['aku membuat sistem', '#ffffff'], ['operasi gratis.', '#7fe9c0'], ['Cuma hobi, tidak', '#ffd479'], ['akan besar.', '#ffd479']].slice(0, n).forEach(([q, c], i) => tulis(x, q, 46, 164 + i * 82, 62, c, 'left', 800));
  tulis(x, 'Isi pesan diringkas dan diterjemahkan', w / 2, h - 26, 32, '#9fb0dc', 'center', 700);
}, 0, '#39456b');
const lisensi = (nama, ket, warna) => papan(2.35, 2.9, [['LICENSE', 0.28, ABU], [nama, 0.74, warna], ...ket.map((q) => [q, 0.29, TINTA])], { warna: '#fffaf0' });
const UNGU_LATAR = { atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' };
const koki = () => tokoh({ jaket: '#ffffff', rambut: '#ffffff', rambut2: '#ffffff', kumis: true, kacamata: false, celana: '#5b6785' });

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), W = warung(), C = koki(), P = panci(), G = [temanA(), temanB(), temanC()], S = [0, 1, 2].map(() => resep('RESEP', ISI_RESEP, JINGGA, 2.9, 3.1)), kd = kode(), tn = label('?', 1.1, MERAH, 0.7), U = [0, 1, 2].map(() => koin(0.5));
  W.traverse((o) => { o.castShadow = false; }); scene.add(orang, W, C, P, ...G, ...S, kd, tn, ...U);
  const s1 = K.S(1), s2 = K.S(2), bg = K.W(0, 'membagikan') - 0.1, gr = K.W(0, 'Gratis') - 0.1, dn = K.W(1, 'Di dunia') - 0.1, ug = K.W(2, 'Dan') - 0.1, judul = K.E(2) + 0.1;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul - 0.2, 0.5));
    taruh(orang, [-4.3, 0, 0.6], 0.92, 0.12); orang.userData.atur(t, { kanan: t > s2 && t < judul ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t > bg && t < s1 ? 0.8 : 0, senyum: t > judul });
    taruh(W, [1.6, 0, -0.4], 1.12 * hadir(t, 0.05, s1)); taruh(C, [1.75, 0.3, -1.1], 0.95 * hadir(t, 0.15, s1)); C.userData.atur(t, { kiri: 'jelas', kanan: t > bg ? 'atas' : 'jelas', lihat: [0, 0], senyum: true });
    G.forEach((o, i) => { taruh(o, [[-1.7, 4.2, 5.1][i], 0, [0.7, 0.9, -0.3][i]], 0.72 * hadir(t, 0.5 + i * 0.2, s1), [0.5, -0.5, -0.6][i]); o.userData.atur(t, { kiri: t > gr ? 'atas' : 'turun', kanan: t > gr ? 'atas' : 'turun', lihat: [i ? -0.5 : 0.5, 0], senyum: true }); });
    S.forEach((o, i) => { const k = halus(maju(t, bg + 0.1 + i * 0.25, 0.6)); taruh(o, [campur(1.75, [-0.9, 2.95, 4.7][i], k), campur(2.4, [3.9, 3.3, 3.9][i], k) + goyang(t, i), 0.9], 0.36 * hadir(t, bg + i * 0.25, s1)); });
    taruh(kd, [0.9, 3.2 + goyang(t), 0.1], 0.95 * hadir(t, dn, s2)); taruh(P, [campur(2.95, 1.4, j), 0.15, 1.0], campur(1.05, 0.95, j) * hadir(t, s1), -0.15); P.userData.atur(t, { lihat: [-0.4, 0.1], buka: hadir(t, dn, s2) });
    taruh(tn, [-0.6, 2.9 + goyang(t), 0.4], 1.3 * hadir(t, s2, judul)); U.forEach((o, i) => { taruh(o, [0.8 + i * 1.1, 3.4 + goyang(t, i, 0.12), 0.5], 1.1 * hadir(t, ug + i * 0.15, judul)); o.rotation.y = Math.sin(t * 2.5 + i) * 0.6; });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
    O.lencana('Resepnya gratis!', LX, LY, hadir(t, gr, s1 - 0.1));
    if (t > judul) O.judulBesar(['Kenapa ada software', 'gratis & terbuka?'], 'INI NAMANYA OPEN SOURCE', 1180, 330, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. resep ----------
function resepBab(K) {
  const scene = panggung({ atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' });
  const orang = tokoh(), P = panci(), a1 = label('SOFTWARE', 2.6, MERAH, 0.42), R = resep(), a2 = label('KODE SUMBER', 3.0, JINGGA, 0.4), B = brankas(), P2 = panci('#3f6fc4', '#7fa8e8'), R3 = resep('RESEP', ISI_RESEP, HIJAU, 3.4, 3.4), hak = ['LIHAT', 'PAKAI', 'UBAH', 'BAGIKAN'].map((q, i) => label(q, 2.2, [BIRU, JINGGA, UNGU, HIJAU][i], 0.4)), P3 = panci('#2fbf7f', '#8fe0b8');
  scene.add(orang, P, a1, R, a2, B, P2, R3, ...hak, P3);
  const s1 = K.S(1), s2 = K.S(2), kd = K.W(0, 'Kode') - 0.1, kn = K.W(1, 'Resepnya') - 0.1, h = ['melihat', 'memakai', 'mengubah', 'membagikannya'].map((q) => K.W(2, q) - 0.1);
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2 });
    taruh(P, [-0.6, 0.55, 0.4], 1.25 * hadir(t, K.mulai + 0.1, s1)); P.userData.atur(t, { lihat: [t > kd ? 0.7 : 0, 0], buka: 0.3 }); taruh(a1, [-0.6, 4.35 + goyang(t), 0.3], hadir(t, K.S(0) + 0.4, s1));
    taruh(R, [2.9, garis(2.35, t), 0], 0.95 * hadir(t, kd, s1)); taruh(a2, [2.9, 4.35 + goyang(t, 1), 0.3], 0.95 * hadir(t, kd + 0.3, s1)); R.userData.layar([4, -1, '']);
    taruh(P2, [-0.7, 0.55, 0.5], 1.15 * hadir(t, s1, s2)); P2.userData.atur(t, { lihat: [t > kn ? 0.6 : 0, 0] }); taruh(B, [2.9, 0.1, 0], 1.18 * hadir(t, kn, s2), -0.15); B.userData.atur(t, [-0.5, 0]);
    R3.userData.layar([4, t > h[0] && t < h[2] ? Math.floor((t - h[0]) * 4) % 4 : t > h[2] ? 2 : -1, t > h[2] + 0.2 ? 'Tambah cabai!' : '']); taruh(R3, [0.95, garis(2.55, t), 0], hadir(t, s2)); taruh(P3, [-1.55, 0.6, 1.0], 0.66 * hadir(t, s2)); P3.userData.atur(t, { lihat: [0.5, 0.2], buka: 0.4 });
    hak.forEach((o, i) => taruh(o, [3.95, 4.25 - i * 0.98 + goyang(t, i), 0.4], hadir(t, h[i])));
    kamBiasa(c, t, K);
    O.lencana('Masakan = aplikasi', LX, LY, hadir(t, K.S(0) + 0.4, kd - 0.1)); O.lencana('Resep = kode sumber', LX, LY, hadir(t, kd, s1 - 0.1)); O.lencana('Resepnya dikunci', LX, LY, hadir(t, kn, s2 - 0.1)); O.lencana('Masakan + resepnya', LX, LY, hadir(t, s2 + 0.2));
  } };
}

// ---------- 2. dipakai ----------
function hpTerbuka() { const w = wajah(0.36, 0.14, 0.16, 0.5), r = kanvas(300, 560, (x, a, b) => { kotakBulat(x, 0, 0, a, b, 34, '#8fd0ff'); ['#ff8a3d', '#2fbf7f', '#6b4fd0', '#ffcf3f', '#e2574c', '#ffffff'].forEach((q, i) => kotakBulat(x, 34 + (i % 3) * 84, 330 + Math.floor(i / 3) * 90, 66, 66, 18, q)); }); const g = grup(kotak(2.1, 3.9, 0.28, '#1b2350', [0, 0, 0], 0.16), layar(1.86, 3.5, r.tex, [0, 0, 0.146]), w); g.userData.atur = (t, l) => w.userData.atur(t, l); g.userData.atur(0, [0, 0]); return g; }
function dipakai(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e6faee', tirai: '#79d79d', lantai: '#c8f0d7' });
  const orang = tokoh(), H = hpTerbuka(), T = pinguin(), a1 = label('ANDROID', 2.3, HIJAU, 0.42), a2 = label('LINUX', 1.9, TINTA, 0.42), panah = label('di atas', 1.5, JINGGA, 0.32), S = server('WEB'), B = batang('Sistem server situs web', [['Linux', 0.652, '65%', '#2fbf7f']], 'W3Techs, 29 Desember 2026', 4.6), kot = Array.from({ length: 25 }, (_, i) => kotak(0.56, 0.56, 0.4, i === 24 ? '#c5cde0' : '#2fbf7f', [0, 0, 0], 0.1)), J = papan(2.5, 1.7, [['96%', 0.8, HIJAU], ['software komersial', 0.24, TINTA]]);
  scene.add(orang, H, T, a1, a2, panah, S, B, ...kot, J);
  const s1 = K.S(1), s2 = K.S(2), an = K.W(0, 'Android') - 0.1, li = K.W(0, 'Linux') - 0.1, en = K.W(1, 'sekitar') - 0.1, sm = K.W(2, 'sekitar') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    taruh(H, [-0.6, garis(2.45, t), 0.2], hadir(t, K.mulai + 0.1, s1), 0.12); H.userData.atur(t, [t > li ? 0.7 : -0.2, 0]); taruh(a1, [-0.6, 1.25, 0.8], 0.9 * hadir(t, an, s1));
    taruh(T, t < s1 ? [2.8, 0.2, 0.2] : [4.1, 0.1, 0.4], t < s1 ? 1.15 * hadir(t, li, s1) : 0.85 * hadir(t, en), -0.2); T.userData.atur(t, { lihat: [-0.5, 0], girang: t < li + 1.6 || (t > en + 0.5 && t < en + 2) || t > sm + 1 ? 1 : 0 }); taruh(a2, [2.8, 4.45 + goyang(t, 1), 0.4], hadir(t, li + 0.2, s1)); taruh(panah, [1.05, 3.6 + goyang(t, 2), 0.6], hadir(t, li, s1));
    taruh(S, [-1.2, 0.1, 0], 0.98 * hadir(t, s1, en + 0.1)); S.userData.atur(t, { lihat: [0.4, 0] }); taruh(B, [campur(2.4, 0.5, halus(maju(t, en, 0.4))), garis(2.75, t), 0.1], 1.02 * hadir(t, s1 + 0.3, s2)); B.userData.layar(+halus(maju(t, en, 1.2)).toFixed(2));
    kot.forEach((o, i) => taruh(o, [-1.85 + (i % 5) * 0.68, 4.25 - Math.floor(i / 5) * 0.68, 0.1], hadir(t, s2 + 0.3 + i * 0.05))); taruh(J, [2.95, 3.95 + goyang(t), 0.1], 0.9 * hadir(t, sm));
    if (t > s2) taruh(T, [3.2, 0.1, 0.5], 0.82, -0.2);
    kamBiasa(c, t, K);
    O.lencana('Mungkin ada di sakumu', LX, LY, hadir(t, K.S(0) + 0.2, li - 0.1)); O.lencana('Linux, kodenya terbuka', LX, LY, hadir(t, li, s1 - 0.1)); O.lencana('Hampir 2 dari 3 situs', LX, LY, hadir(t, en, s2 - 0.1)); O.lencana('24 dari 25 software', LX, LY, hadir(t, sm, 1e9));
  } };
}

// ---------- 3. awal ----------
function awal(K) {
  const scene = panggung({ atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' });
  const orang = tokoh(), L = tokoh({ jaket: '#7a9a4a', rambut: '#b98a4f', rambut2: '#d3a869', kumis: false }), meja = grup(kotak(2.8, 0.16, 1.4, '#e9b87f', [0, 1.0, 0], 0.05), kotak(0.2, 1, 1.1, '#b4753f', [-1.2, 0.5, 0], 0.04), kotak(0.2, 1, 1.1, '#b4753f', [1.2, 0.5, 0], 0.04), kotak(1.5, 1.15, 0.9, '#e6dcc4', [0, 1.7, 0], 0.1), kotak(1.15, 0.8, 0.06, '#1b2350', [0, 1.74, 0.45], 0.06), ...[0, 1, 2].map((i) => kotak(0.8 - i * 0.2, 0.07, 0.03, '#7fe9c0', [-0.1 - i * 0.1, 1.98 - i * 0.2, 0.49], 0.02))), P = pos(), G = [temanA(), temanB(), temanC()], T = pinguin(), kd = kode(3.6, 2.4), kt = ['+ perbaikan', '+ fitur', '+ saran'].map((q, i) => label(q, 2.1, [HIJAU, BIRU, UNGU][i], 0.32)), J = papan(3.2, 1.7, [['2.479', 0.82, MERAH], ['orang, Linux 7.1 (2026)', 0.25, TINTA]]);
  const warna = ['#ef9a2d', '#2fbf7f', '#e2574c', '#6b4fd0', '#3f6fc4', '#ff8fb8'], tangga = [0, 1, 2, 3].map((b) => kotak(7.2, 0.36 * (4 - b), 0.5, b % 2 ? '#f0c96a' : '#f6d98c', [0, 0, 0], 0.03)), ramai = Array.from({ length: 48 }, (_, i) => grup(kotak(0.34, 0.4, 0.26, warna[(i * 5) % 6], [0, 0.2, 0], 0.08), kotak(0.34, 0.3, 0.3, '#f3dfc8', [0, 0.56, 0], 0.07), kotak(0.36, 0.12, 0.32, ['#22232e', '#74503f', '#4a332a'][i % 3], [0, 0.73, 0], 0.05)));
  scene.add(orang, L, meja, P, ...G, T, kd, ...kt, J, ...tangga, ...ramai);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), nm = K.W(0, 'Namanya') - 0.1, hb = K.W(1, 'Katanya') - 0.1, ps = K.W(0, 'menulis') - 0.1, km = ['mencoba', 'memperbaiki', 'mengirim'].map((q) => K.W(2, q) - 0.1), rb = K.W(3, 'lebih') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    taruh(L, [3.5, 0, -0.5], 0.95 * hadir(t, K.mulai + 0.1, s2), -0.2); L.userData.atur(t, { kiri: 'jelas', kanan: t > hb ? 'atas' : 'jelas', lihat: [-0.4, 0], bicara: t > hb && t < s2 ? O.bicara : 0, ucap: t > hb && t < s2 }); taruh(meja, [3.4, 0, 0.9], 0.8 * hadir(t, K.mulai + 0.15, s2), -0.15);
    P.userData.layar(t < ps + 0.5 ? 0 : t < s1 ? 1 : t < s1 + 1.2 ? 2 : t < hb + 0.3 ? 3 : 5); taruh(P, [-0.05, garis(2.75, t), 0.1], 0.92 * hadir(t, K.mulai + 0.3, s2));
    taruh(kd, [0.9, garis(3.72, t), -0.3], 0.85 * hadir(t, s2, s3)); kd.userData.layar([t > km[1] ? 2 : -1, 1]);
    G.forEach((o, i) => { taruh(o, [[-1.5, 0.9, 3.4][i], 0, 0.9], 0.6 * hadir(t, s2 + 0.2 + i * 0.25, s3)); o.userData.atur(t, { kiri: t > km[2] ? 'atas' : 'jelas', kanan: 'jelas', lihat: [[0.5, 0, -0.5][i], 0.4], senyum: true }); });
    kt.forEach((o, i) => { const k = halus(maju(t, km[2] + i * 0.25, 1.0)); taruh(o, [campur([-1.5, 0.9, 3.4][i], 0.9 + (i - 1) * 0.5, k), campur(0.95, 3.6, k), 1.7], hadir(t, km[i === 2 ? 2 : i] , s3) * (1 - 0.999 * halus(maju(t, km[2] + 0.75 + i * 0.25, 0.3)))); });
    tangga.forEach((o, b) => taruh(o, [1.25, 0.18 * (4 - b) + 0.3, 1.2 - (3 - b) * 0.5], hadir(t, s3)));
    ramai.forEach((o, i) => { const b = Math.floor(i / 12); taruh(o, [-1.9 + (i % 12) * 0.56 + (b % 2) * 0.2, 0.36 * (4 - b) + 0.3 + Math.abs(Math.sin(t * 4 + i * 1.3)) * 0.07, 1.2 - (3 - b) * 0.5], 1.0 * hadir(t, s3 + 0.1 + i * 0.03)); });
    taruh(J, [0.1, 3.95 + goyang(t), -0.6], 0.95 * hadir(t, rb)); taruh(T, [3.6, 2.35, -1.2], 0.72 * hadir(t, s3 + 0.2), -0.15); T.userData.atur(t, { lihat: [-0.4, -0.2], girang: 1 });
    kamBiasa(c, t, K);
    O.lencana('Linus Torvalds', LX, LY, hadir(t, nm, s1 - 0.1), 'mahasiswa di Finlandia, 1991'); O.lencana('"Cuma hobi"', LX, LY, hadir(t, hb, s2 - 0.1)); O.lencana('Yang lain ikut merawat', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Hobi yang jadi besar', LX, LY, hadir(t, rb));
  } };
}

// ---------- 4. alasan ----------
function alasan(K) {
  const scene = panggung({ atas: '#ffc3a6', bawah: '#fff0e8', tirai: '#f8a07a', lantai: '#fadccb' });
  const orang = tokoh(), G = [temanA(), temanB(), temanC()], kecil = ['#ef9a2d', '#e2574c', '#6b4fd0'].map((w) => roda(0.5, w)), besar = roda(1.25, '#2fbf7f'), kd = kode(5.0, 3.0), L = [0, 1, 2].map(kacaPembesar), ct = centang(), prof = papanUbah(4.2, 3.2, (x, w, h, n) => {
    kotakBulat(x, 0, 0, w, h, 24, '#ffffff'); kotakBulat(x, 0, 0, w, 116, 24, HIJAU); tulis(x, 'KARYAKU', w / 2, 62, 64, '#ffffff');
    ['Aplikasi catatan', 'Perbaikan bug', 'Panduan pemula'].forEach((q, i) => { const y = 200 + i * 118; kotakBulat(x, 34, y - 48, w - 68, 96, 20, '#eef2fb'); if (i < n) { tulis(x, q, 62, y + 2, 56, TINTA, 'left', 800); tulis(x, '★', w - 84, y, 60, '#ef9a2d'); } });
    tulis(x, 'terbuka untuk dilihat', w / 2, h - 70, 46, ABU, 'center', 700);
  }, 3), Gd = gedung('#8fb4ee', 3), kj = label('KERJA', 1.5, BIRU, 0.36);
  scene.add(orang, ...G, ...kecil, besar, kd, ...L, ct, prof, Gd, kj);
  const s1 = K.S(1), s2 = K.S(2), dr = K.W(0, 'Daripada') - 0.1, lb = K.W(0, 'lebih') - 0.1, kt = K.W(1, 'Kesalahan') - 0.1, km = K.W(2, 'Karyamu') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2 });
    const X = [-1.35, 1.0, 3.35];
    G.forEach((o, i) => { taruh(o, [X[i], 0, 0.3], 0.78 * hadir(t, K.mulai + 0.1 + i * 0.15, s1), [0.15, 0, -0.15][i]); o.userData.atur(t, { kiri: t > lb ? 'atas' : 'depan', kanan: t > lb ? 'atas' : 'depan', lihat: [t > lb ? [0.5, 0, -0.5][i] : 0, t > lb ? 0.6 : -0.4], senyum: t > lb, kejut: t > dr && t < lb ? 0.6 : 0 }); });
    kecil.forEach((o, i) => { taruh(o, [X[i], 1.75, 1.3], 0.8 * hadir(t, dr, lb)); o.rotation.z = Math.sin(t * 6 + i) * 0.25; }); taruh(besar, [1.0, 3.98, -0.3], 0.66 * hadir(t, lb, s1)); besar.rotation.z = -t * 1.3;
    kd.userData.layar([t > kt ? 2 : -1, t > kt + 1.5]); taruh(kd, [1.0, garis(2.75, t), 0], 1.08 * hadir(t, s1, s2)); L.forEach((o, i) => taruh(o, [t > kt ? 0.2 + i * 1.15 : 0.8 + (i - 1) * 1.6 + Math.sin(t * 1.4 + i * 2) * 0.5, t > kt ? 2.35 : 2.9 + Math.cos(t * 1.7 + i * 2) * 0.7, 0.6 + i * 0.1], 0.8 * hadir(t, s1 + 0.3 + i * 0.2, t < kt ? kt + 0.1 : kt))); taruh(ct, [3.6, 1.5, 0.6], 0.85 * hadir(t, kt + 1.5, s2));
    taruh(prof, [0.1, garis(2.65, t), 0], hadir(t, s2)); prof.userData.layar(Math.min(3, Math.floor(Math.max(0, t - s2 - 0.4) * 1.6))); taruh(Gd, [3.75, 0.1, -0.3], 0.98 * hadir(t, km), -0.2); taruh(kj, [3.75, 4.1 + goyang(t), 0.2], hadir(t, km + 0.2));
    kamBiasa(c, t, K);
    O.lencana('1. Dirawat bersama', LX, LY, hadir(t, K.S(0) + 0.2, s1 - 0.1)); O.lencana('2. Banyak yang memeriksa', LX, LY, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('3. Belajar dan dikenal', LX, LY, hadir(t, s2 + 0.1));
  } };
}

// ---------- 5. uang ----------
function uang(K) {
  const scene = panggung({ atas: '#d3ec9a', bawah: '#f4fbe2', tirai: '#b5d96a', lantai: '#e3f2c2' });
  const orang = tokoh(), P = panci('#2fbf7f', '#8fe0b8'), h0 = label('Rp0', 1.7, HIJAU, 0.6), biaya = ['Waktu', 'Server', 'Listrik'].map((q, i) => label(q, 2.3, [JINGGA, BIRU, MERAH][i], 0.42)), R = resep('RESEP', ISI_RESEP, HIJAU, 2.7, 3.0), g0 = label('GRATIS', 1.8, HIJAU, 0.4), T = gerobak(), b0 = label('DIBAYAR', 2.0, JINGGA, 0.4), U = [0, 1, 2, 3].map(() => koin(0.4)), Gd = [['INTEL', '#8fb4ee', 3], ['GOOGLE', '#ffd98a', 2]].map(([q, w, n]) => grup(gedung(w, n), taruh(label(q, 1.8, TINTA, 0.36), [0, 0.55, 0.85]))), T2 = pinguin(), kd = [0, 1].map(() => kode(1.6, 1.1, [['kode', '#7fe9c0'], ['kode', '#ffd479']])), rakO = [0, 1].map(() => kotak(5.1, 0.16, 1.0, '#c79a63', [0, 0, 0], 0.05)), O10 = Array.from({ length: 10 }, (_, i) => { const w = i < 6 ? '#e2574c' : '#2fbf7f'; return grup(kotak(0.62, 0.8, 0.46, w, [0, 0.4, 0], 0.12), kotak(0.66, 0.56, 0.54, '#f3dfc8', [0, 1.08, 0], 0.12), kotak(0.7, 0.2, 0.58, ['#22232e', '#74503f'][i % 2], [0, 1.4, 0], 0.08), taruh(wajah(0.14, 0.055, 0.28, 1.1), [0, 1.1, 0.28])); }), J = papan(2.0, 1.7, [['60%', 0.74, MERAH], ['tidak dibayar', 0.26, TINTA]]), kk = [6, 7, 8, 9].map(() => koin(0.26));
  scene.add(orang, P, h0, ...biaya, R, g0, T, b0, ...U, ...Gd, T2, ...kd, ...rakO, ...O10, J, ...kk);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), bk = K.W(0, 'bukan') - 0.1, js = K.W(1, 'tapi') - 0.1, ig = K.W(2, 'Intel') - 0.2, gg = K.W(2, 'Google') - 0.1, en = K.W(3, '60') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    taruh(P, [-0.4, 0.5, 0.3], 1.25 * hadir(t, K.mulai + 0.1, s1)); P.userData.atur(t, { lihat: [t > bk ? 0.7 : 0, 0.2], cemas: t > bk ? 1 : 0 }); taruh(h0, [-0.4, 4.25 + goyang(t), 0.4], hadir(t, K.S(0), s1)); biaya.forEach((o, i) => taruh(o, [2.9, 3.8 - i * 1.05 + goyang(t, i), 0.3], 1.1 * hadir(t, bk + i * 0.4, s1)));
    taruh(R, [-0.7, garis(2.4, t), 0], 0.95 * hadir(t, s1, s2)); R.userData.layar([4, -1, '']); taruh(g0, [-0.7, 4.3 + goyang(t), 0.4], hadir(t, s1 + 1, s2));
    const m = halus(maju(t, js, 1.4)); taruh(T, [campur(7, 2.8, m), 0.55, 0.3], 1.1 * hadir(t, js, s2)); T.userData.putar((1 - m) * -12); taruh(b0, [2.75, 3.1 + goyang(t, 1), 0.3], hadir(t, js + 1.1, s2)); U.forEach((o, i) => { taruh(o, [1.55 + i * 0.8, 4.1 + goyang(t, i, 0.1), 0.3], hadir(t, js + 1.3 + i * 0.15, s2)); o.rotation.y = Math.sin(t * 2.4 + i) * 0.6; });
    Gd.forEach((o, i) => taruh(o, [[-1.4, 3.9][i], 0.35, -0.2], 1.0 * hadir(t, [ig, gg][i] - 0.1, s3), i ? -0.15 : 0.15)); taruh(T2, [1.25, 0.35, 0.4], 0.95 * hadir(t, s2 + 0.1, s3)); T2.userData.atur(t, { lihat: [Math.sin(t * 1.5), 0], girang: t > gg + 0.5 ? 1 : 0 });
    kd.forEach((o, i) => { const k = ((t - [ig, gg][i]) * 0.6) % 1, q = jepit(k); taruh(o, [campur([-1.4, 3.9][i], 1.25, q), 3.0 + Math.sin(q * Math.PI) * 1.2, 0.8], 0.75 * Math.sin(q * Math.PI) ** 0.4 * hadir(t, [ig, gg][i] + 0.2, s3)); });
    rakO.forEach((o, i) => taruh(o, [0.41, (i ? 1.15 : 3.15) - 0.08, 0.2], hadir(t, s3)));
    O10.forEach((o, i) => { taruh(o, [-1.55 + (i % 5) * 0.98, i < 5 ? 3.15 : 1.15, 0.2], 1.05 * hadir(t, s3 + 0.1 + i * 0.07)); o.children[3].userData.atur(t + i, [0, 0], i < 6 && t > en ? 1 : 0); }); kk.forEach((o, i) => taruh(o, [-1.55 + (i + 1) * 0.98 + 0.3, 1.25, 0.75], hadir(t, en + 0.5 + i * 0.1)));
    taruh(J, [4.05, 2.7 + goyang(t), 0.3], 0.95 * hadir(t, en));
    kamBiasa(c, t, K);
    O.lencana('Gratis dipakai, ada biayanya', LX, LY, hadir(t, bk, s1 - 0.1)); O.lencana('Yang dijual: layanannya', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Perusahaan ikut menulis kode', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('6 dari 10 tidak dibayar', LX, LY, hadir(t, en));
  } };
}

// ---------- 6. aman ----------
function aman(K) {
  const scene = panggung({ atas: '#9fe3e6', bawah: '#e2f8f8', tirai: '#6fcdd2', lantai: '#c3eeee' });
  const orang = tokoh(), kd = kode(4.2, 3.0), M = maling(), D = pintu(), X = grup(kotak(2.3, 2.0, 1.2, '#8a96b8', [0, 1.0, 0], 0.16), taruh(papan(1.5, 1.0, [['XZ', 0.72, '#ffffff']], { warna: TOSKA }), [0, 1.0, 0.62])), wk = [0, 1].map((i) => label(`tahun ke-${i + 1}`, 2.2, [ABU, MERAH][i], 0.34)), E = temanB(), J = jamTangan(), S = server('SERVER'), L = kacaPembesar(), G = [temanA(), temanB(), temanC()], kd2 = kode(5.0, 3.0), L2 = [0, 1, 2].map(kacaPembesar);
  scene.add(orang, kd, M, D, X, ...wk, E, J, S, L, ...G, kd2, ...L2);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), bt = K.W(0, 'Betul') - 0.1, pt = K.W(1, 'pintu') - 0.1, xz = s1 + 0.1, pl = K.W(1, 'Pelakunya') - 0.1, th = K.W(1, 'dua tahun') - 0.4, lm = K.W(2, 'login') - 0.1, pr = K.W(2, 'Dia') - 0.1, tb = K.W(2, 'terbongkar') - 0.2, tp = K.W(3, 'Tapi') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > pt && t < s2 ? 0.7 : 0 });
    taruh(kd, [0.1, garis(2.7, t), 0], 1.02 * hadir(t, K.mulai + 0.1, s1)); kd.userData.layar([t < s1 ? Math.floor(t * 2) % 4 : -1, 1]);
    const mx = t < s1 ? [3.7, 0, 0.4] : t < s2 ? [campur(4.9, 3.75, halus(maju(t, pl, 0.6))), 0, 0.4] : [3.7, 0, 0.2]; taruh(M, mx, 0.92 * (t < s1 ? hadir(t, K.S(0) + 1.2, s1) : t < s2 ? hadir(t, pl, s2) : hadir(t, tb, s3)), -0.35); M.userData.atur(t, { kiri: t < s1 ? 'pikir' : t < s2 ? 'jelas' : 'atas', kanan: t > s2 ? 'atas' : 'pinggang', lihat: [-0.7, 0], senyum: t < s2, kejut: t > s2 ? 1 : 0 });
    taruh(D, [1.65, 0.2, -0.5], 1.15 * hadir(t, pt, s2 + 0.1)); D.userData.atur(halus(maju(t, pt + 0.4, 0.6))); taruh(X, [-1.2, 0.55, 0.3], 1.1 * hadir(t, xz, s2)); wk.forEach((o, i) => taruh(o, [-0.3 + i * 2.4, 4.35 + goyang(t, i), 0.3], 0.9 * hadir(t, pl + 0.5 + i * 0.8, s2)));
    taruh(E, [-1.2, 0, 0.3], 0.92 * hadir(t, s2, s3), 0.2); E.userData.atur(t, { kiri: t < pr ? 'pikir' : 'turun', kanan: t > pr ? 'jelas' : 'turun', lihat: [0.7, 0], kejut: t > lm && t < pr ? 0.8 : 0, senyum: t > tb }); taruh(S, [1.4, 0.2, 0], 0.92 * hadir(t, s2 + 0.1, s3)); S.userData.atur(t, { lihat: [-0.4, 0], cemas: 1, panas: t > tb ? 1 : 0.3, sibuk: 1 });
    taruh(J, [3.75, 2.9, 0.3], 0.95 * hadir(t, lm, tb)); J.userData.jarum.rotation.z = -t * 1.2; taruh(L, [0.95 + Math.sin(t * 2.5) * 0.4, 2.0 + Math.cos(t * 2) * 0.4, 1.4], 0.8 * hadir(t, pr, s3));
    taruh(kd2, [1.05, garis(3.1, t), -0.4], 0.98 * hadir(t, s3)); kd2.userData.layar([t > tp ? 2 : -1, 1]); G.forEach((o, i) => { taruh(o, [[-1.7, 1.05, 3.8][i], 0, 1.1], 0.55 * hadir(t, tp + i * 0.2), 0); o.userData.atur(t, { kiri: 'jelas', kanan: 'atas', lihat: [0, 0.6], senyum: true }); }); L2.forEach((o, i) => taruh(o, [[-0.7, 1.9, 3.1][i] + Math.sin(t * 1.6 + i * 2) * 0.35, 3.3 + Math.cos(t * 1.9 + i) * 0.35, 0.5], 0.62 * hadir(t, tp + 0.2 + i * 0.2)));
    kamBiasa(c, t, K);
    O.gelembung('Aku juga bisa baca, dong', M, [-0.3, 4.7, 0], t < s1 ? hadir(t, bt, s1 - 0.1) : 0); O.gelembung('Kok lambat, ya?', E, [0.2, 4.75, 0], hadir(t, lm, pr));
    O.lencana('Pintu rahasia di XZ', LX, LY, hadir(t, pt, pl - 0.1)); O.lencana('Pura-pura jadi teman', LX, LY, hadir(t, pl, s2 - 0.1)); O.lencana('Lambat sedikit, curiga', LX, LY, hadir(t, lm, tb - 0.1)); O.lencana('Ketahuan!', LX, LY, hadir(t, tb, s3 - 0.1)); O.lencana('Tidak otomatis aman', LX, LY, hadir(t, s3 + 0.2, tp - 0.1)); O.lencana('Tapi bisa diperiksa siapa pun', LX, LY, hadir(t, tp));
  } };
}

// ---------- 7. aturan ----------
function aturan(K) {
  const scene = panggung({ atas: '#ffb9d2', bawah: '#fff0f5', tirai: '#f58fb4', lantai: '#fad5e2' });
  const map = papanUbah(4.6, 3.4, (x, w, h, s) => { kotakBulat(x, 0, 0, w, h, 24, '#ffffff'); kotakBulat(x, 0, 0, w, 110, 24, TINTA); tulis(x, 'proyek-keren', w / 2, 58, 60, '#ffffff'); ['kode', 'README', 'LICENSE'].forEach((q, i) => { const y = 200 + i * 160; kotakBulat(x, 34, y - 64, w - 68, 130, 22, i === 2 && s ? '#ffe08a' : '#eef2fb'); kotakBulat(x, 66, y - 34, i ? 52 : 70, i ? 66 : 56, 10, i ? '#8fb4ee' : '#ffcf3f'); tulis(x, q, 170, y + 2, 68, i === 2 && s ? MERAH : TINTA, 'left', 800); }); }, 0);
  const orang = tokoh(), L = kacaPembesar(), A = lisensi('MIT', ['longgar'], HIJAU), B = lisensi('GPL', ['ikut terbuka'], JINGGA), kos = lisensi('?', ['tidak ada'], MERAH), X = silang(), G = temanA(), ptj = papanUbah(4.0, 3.2, (x, w, h, b) => { kotakBulat(x, 0, 0, w, h, 24, '#fffaf0'); kotakBulat(x, 0, 0, w, 110, 24, BIRU); tulis(x, 'PETUNJUK', w / 2, 58, 62, '#ffffff'); [['Click to start', 'Klik untuk mulai'], ['Save file', 'Simpan berkas'], ['Open agian', 'Buka lagi']].forEach(([p, q], i) => tulis(x, b > i ? q : p, 50, 200 + i * 140, 66, b > i ? HIJAU : TINTA, 'left', 800, w - 90)); }, 0), pen = grup(kotak(0.24, 1.5, 0.24, KUNING, [0, 0.95, 0], 0.05), tabung(0.15, 0.01, 0.32, '#e9b87f', [0, 0.05, 0], 14)), ct = centang();
  pen.rotation.z = -0.5; scene.add(orang, map, L, A, B, kos, X, G, ptj, pen, ct);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), cr = K.W(0, 'Cari') - 0.1, mi = s1 + 0.1, gp = K.W(1, 'GPL') - 0.3, bl = K.W(2, 'anggap') - 0.1, tr = K.W(3, 'Memperbaiki') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s3 });
    taruh(map, [0.8, garis(2.65, t), 0], 1.08 * hadir(t, K.mulai + 0.1, s1)); map.userData.layar(t > cr + 0.8 ? 1 : 0); const m = halus(maju(t, cr, 1.0)); taruh(L, [campur(2.8, 2.45, m) + goyang(t), campur(3.6, 1.55, m), 0.6], 0.8 * hadir(t, K.S(0) + 0.4, s1));
    taruh(A, [-0.4, garis(2.65, t), 0.1], 1.15 * hadir(t, mi, s2)); taruh(B, [2.9, garis(2.65, t, 1), 0.1], 1.15 * hadir(t, gp, s2));
    taruh(kos, [0.9, garis(2.65, t), 0], 1.2 * hadir(t, s2, s3)); taruh(X, [2.5, 1.5, 0.6], 0.95 * hadir(t, bl, s3));
    taruh(ptj, [0.4, garis(2.65, t), 0], 1.05 * hadir(t, s3)); const b = t < tr ? 0 : Math.min(3, Math.floor((t - tr) * 1.1) + 1); ptj.userData.layar(b); taruh(pen, [2.1 + Math.sin(t * 9) * 0.08, [2.9, 2.9, 2.15, 1.4][b] - 0.1, 0.5], hadir(t, tr)); taruh(G, [4.0, 0, 0.2], 0.9 * hadir(t, s3 + 0.2), -0.35); G.userData.atur(t, { kiri: 'jelas', kanan: b > 2 ? 'atas' : 'turun', lihat: [-0.7, 0], senyum: true }); taruh(ct, [2.3, 4.2, 0.5], 0.6 * hadir(t, tr + 2.4));
    kamBiasa(c, t, K);
    O.lencana('Terlihat belum tentu boleh', LX, LY, hadir(t, K.S(0) + 0.4, cr - 0.1)); O.lencana('Cari berkas LICENSE', LX, LY, hadir(t, cr, s1 - 0.1)); O.lencana('Beda lisensi, beda aturan', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Belum ada izin', LX, LY, hadir(t, bl, s3 - 0.1)); O.lencana('Tidak harus bisa ngoding', LX, LY, hadir(t, s3 + 0.5));
  } };
}

// ---------- 8. penutup ----------
function penutup(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), P = panci(), T = pinguin(), R = resep(), G = [temanA(), temanB(), temanC()], D = [['Linux', TINTA], ['Firefox', JINGGA], ['VLC', '#c2570c'], ['LibreOffice', HIJAU]].map(([q, w]) => label(q, 2.7, w, 0.46)), rd = roda(1.2, '#2fbf7f');
  scene.add(orang, P, T, R, ...G, ...D, rd);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5));
    taruh(orang, [campur(-4.3, -3.6, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    G.forEach((o, i) => { taruh(o, [[-1.4, 1.0, 3.4][i], 0, 0.2], 0.78 * hadir(t, K.mulai + 0.1 + i * 0.12, s2)); o.userData.atur(t, { kiri: t < s1 ? 'atas' : 'depan', kanan: t < s1 ? 'atas' : 'depan', lihat: [0, t < s1 ? 0.5 : -0.3], senyum: true }); });
    taruh(rd, [1.0, 3.98, -0.3], 0.66 * hadir(t, K.mulai + 0.3, s1)); rd.rotation.z = -t * 1.3; taruh(R, [1.0, 4.0 + goyang(t), -0.2], 0.52 * hadir(t, s1, s2));
    D.forEach((o, i) => taruh(o, [i % 2 ? 1.3 : -1.3, 4.05 - Math.floor(i / 2) * 1.05 + goyang(t, i, 0.06), 0.4], 0.92 * hadir(t, s2 + 0.5 + i * 0.35, s3 - 0.05)));
    taruh(P, [campur(0.4, 0.4, z), 0.35, 0.5], campur(0.85, 1.0, z) * hadir(t, s2)); P.userData.atur(t, { lihat: [0, 0.2], buka: d ? 1 : 0.2 }); taruh(T, [campur(3.6, 3.2, z), 0.2, 0.3], campur(0.95, 0.82, z) * hadir(t, s2 + 0.1), -0.2); T.userData.atur(t, { lihat: [-0.4, 0], girang: d ? 1 : 0 });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Dirawat bersama', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Ada orang di baliknya', LX, LY, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Kamu pernah pakai apa?', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#ecfbf2', tirai: '#79d79d', lantai: '#c8f0d7' });
  const orang = tokoh(), P = panci(), R = resep(), T = pinguin(); scene.add(orang, P, R, T);
  taruh(orang, [-4.0, -0.98, 0.4], 1.08, 0.25); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(P, [-0.3, -0.35, 0.6], 1.05, 0.05); P.userData.atur(1.65, { lihat: [0.3, 0.1], buka: 0.7 }); taruh(R, [2.35, 1.1, 0], 0.76, -0.1); R.rotation.z = -0.08; taruh(T, [4.35, -0.6, 0.3], 0.98, -0.3); T.userData.atur(1.45, { lihat: [-0.5, 0], girang: 1 });
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['KENAPA', 'DIGRATISKAN?'], 'RESEP SOFTWARE DIBAGI KE SEMUA'); } };
}

export const BAB = { pembuka, resep: resepBab, dipakai, awal, alasan, uang, aman, aturan, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], resep: ['#a9d3f5', '#134a7c'], dipakai: ['#a4ecbf', '#14603a'], awal: ['#ffdf8f', '#7a4a00'], alasan: ['#ffc3a6', '#8a3300'], aman: ['#9fe3e6', '#0f5a60'], aturan: ['#ffb9d2', '#8f1f4b'], uang: ['#d3ec9a', '#4a6410'], penutup: ['#c9c0fb', '#43259b'] };
