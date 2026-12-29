// Sembilan bab "Apa itu database?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bahan, bola, buatGembok, buku, campur, centang, cincin, grup, hadir, halus, jepit, kanvas, kotak, kotakBulat, kunci, layar,
  lompat, maju, panggung, papan, silang, tabung, taruh, tokoh, tulis, wajah,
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
const CELANA = ['#3b4766', '#6b5a4a', '#39456b'], BAJU = ['#ff8f6b', '#ffd45e', '#7fb3ff', '#8fdca6', '#c9a8ff'], RAMBUT = ['#22232e', '#4a332a', '#74503f'];
/** Rombongan pembeli kecil. atur(t, tampak, girang). */
function rombongan(kolom, baris, jx = 0.62, jz = 0.62) {
  const A = [];
  for (let r = 0; r < baris; r++) for (let k = 0; k < kolom; k++) {
    const i = r * kolom + k, tangan = grup(kotak(0.12, 0.34, 0.12, '#ffffff', [0, 0.14, 0], 0.04), bola(0.08, '#f3dfc8', [0, 0.35, 0], 8)); tangan.position.set(0.24, 0.46, 0);
    const mata = [-0.09, 0.09].map((x) => kotak(0.06, 0.09, 0.02, '#20222b', [x, 0.86, 0.225], 0.01));
    const o = grup(kotak(0.36, 0.2, 0.28, CELANA[i % 3], [0, 0.14, 0], 0.06), kotak(0.38, 0.34, 0.28, BAJU[(i * 3) % 5], [0, 0.4, 0], 0.08), kotak(0.46, 0.44, 0.42, '#f3dfc8', [0, 0.82, 0], 0.1), kotak(0.5, 0.18, 0.46, RAMBUT[(i * 5) % 3], [0, 1.05, 0], 0.07), ...mata, tangan);
    o.position.set((k - (kolom - 1) / 2) * jx + (r % 2) * jx * 0.35, r * 0.5, -r * jz); o.userData = { i, tangan, y: r * 0.5 }; A.push(o);
  }
  const g = grup(...A);
  g.userData.atur = (t, n = 1, girang = 0) => A.forEach((o) => { const { i, tangan, y } = o.userData; const s = jepit(n * A.length - i); o.scale.setScalar(Math.max(s, 1e-4)); o.visible = s > 0.01; o.position.y = y + girang * Math.abs(Math.sin(t * 6 + i * 1.3)) * 0.13; tangan.rotation.x = girang > 0.3 ? 0 : 1.2 + Math.sin(t * 9 + i) * 0.2; });
  g.userData.atur(0); return g;
}
function petir() { const b = new THREE.Shape([[0.12, 0.85], [-0.42, -0.12], [-0.04, -0.12], [-0.16, -0.85], [0.42, 0.18], [0.04, 0.18], [0.36, 0.85]].map((p) => new THREE.Vector2(...p))); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(b, { depth: 0.16, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), bahan(KUNING)); m.castShadow = true; return grup(m); }
/** Aplikasi di HP: layar di atas, wajah di bawah, punya tangan dan kaki. */
function aplikasi(awal = 'hujan', warna = '#1b2350') {
  const W = '#ffffff', g = grup(), badan = grup(kotak(2.0, 3.0, 0.42, warna, [0, 0, 0], 0.2)), w = wajah(0.36, 0.14, 0.24, -0.72, TINTA);
  const k = kanvas(600, 920, (x, a, b, s) => { x.save(); x.beginPath(); x.roundRect(0, 0, a, b, 60); x.clip(); LAYAR[s ?? awal](x, a); x.fillStyle = W; x.fillRect(0, 640, a, 300); x.restore(); });
  badan.add(layar(1.8, 2.76, k.tex, [0, 0, 0.215]), w); badan.position.y = 1.95; g.add(badan);
  const kaki = [-0.42, 0.42].map((x) => { const o = kotak(0.3, 0.55, 0.34, warna, [x, 0.26, 0.03], 0.1); g.add(o); return o; });
  const tangan = [-1, 1].map((s) => { const o = grup(kotak(0.24, 0.75, 0.26, warna, [0, -0.3, 0], 0.11), bola(0.19, '#ffd9b0', [0, -0.74, 0], 14)); o.position.set(s * 1.08, -0.35, 0); badan.add(o); return o; });
  g.userData.atur = (t, { isi = awal, lihat = [0, 0], cemas = 0, kiri = 0.2, kanan = 0.2, jalan = 0 } = {}) => {
    k.ulang(isi); w.userData.atur(t, lihat, cemas); badan.position.y = 1.95 + Math.sin(t * 2.6) * 0.03 + jalan * Math.abs(Math.sin(t * 9)) * 0.08; badan.rotation.z = Math.sin(t * 1.7) * 0.015 + jalan * Math.sin(t * 9) * 0.03;
    tangan[0].rotation.z = -kiri + Math.sin(t * 3) * 0.05; tangan[1].rotation.z = kanan + Math.sin(t * 3 + 1) * 0.05; kaki.forEach((o, i) => (o.rotation.x = jalan * Math.sin(t * 9 + i * Math.PI) * 0.5));
  };
  g.userData.atur(0); return g;
}
const UNGU_LATAR = { atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' };
const ai = () => robot({ nama: 'AI', gelap: BIRU, muda: '#8fb4ee', sabuk: false });
const LATAR = { tabel: { atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' }, excel: { atas: '#a4ecbf', bawah: '#e6faee', tirai: '#79d79d', lantai: '#c8f0d7' }, hubung: { atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' }, sql: { atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f8a27c', lantai: '#fbdccb' }, indeks: { atas: '#d3ec9a', bawah: '#f4fadf', tirai: '#b8d973', lantai: '#e3f0c0' }, transaksi: { atas: '#9fe3e6', bawah: '#e4f8f9', tirai: '#74cfd3', lantai: '#c5ecee' }, hape: { atas: '#ffb9d2', bawah: '#ffeaf2', tirai: '#f795b8', lantai: '#fbd5e2' } };

// ---------- properti episode ini ----------
const rina = () => tokoh({ jaket: '#d9558f', rambut: '#4a332a', rambut2: '#74503f', panjang: true, kumis: false, kacamata: false });
const budi = () => tokoh({ jaket: '#2fbf7f', rambut: '#22232e', rambut2: '#3a3c4d', kumis: false, kacamata: false });
const daftar = (x, w, judul, warna, isi) => { x.fillStyle = '#f2f5fc'; x.fillRect(0, 0, w, 1230); kotakBulat(x, 0, 0, w, 150, 0, warna); tulis(x, judul, w / 2, 84, 76, '#ffffff'); isi.forEach(([a, b, c], i) => { kotakBulat(x, 34, 180 + i * 148, w - 68, 126, 26, '#ffffff'); tulis(x, a, 66, 244 + i * 148, 54, TINTA, 'left', 800, 330); if (b) tulis(x, b, w - 62, 244 + i * 148, 50, c ?? ABU, 'right', 900); }); };
/** Isi layar aplikasi. Bagian bawah layar dikosongkan untuk wajahnya. */
const LAYAR = {
  chat(x, w) { x.fillStyle = '#e3f6e8'; x.fillRect(0, 0, w, 1230); kotakBulat(x, 0, 0, w, 130, 0, HIJAU); tulis(x, 'Chat', w / 2, 72, 72, '#ffffff'); kotakBulat(x, 34, 170, 400, 120, 34, '#ffffff'); tulis(x, 'Jadi ke pasar?', 234, 232, 54, TINTA, 'center', 800); kotakBulat(x, 230, 320, 336, 120, 34, '#b9ecc6'); tulis(x, 'Jadi, jam 7', 398, 382, 54, TINTA, 'center', 800); kotakBulat(x, 34, 470, 260, 120, 34, '#ffffff'); tulis(x, 'Oke!', 164, 532, 54, TINTA, 'center', 800); },
  kontak: (x, w) => daftar(x, w, 'Kontak', BIRU, [['Budi'], ['Ibu'], ['Rina']]),
  saldo(x, w) { x.fillStyle = '#dff3f4'; x.fillRect(0, 0, w, 1230); tulis(x, 'Saldo kamu', w / 2, 200, 70, ABU, 'center', 800); tulis(x, 'Rp500.000', w / 2, 330, 108, TOSKA, 'center', 900, w - 60); },
  riwayat: (x, w) => daftar(x, w, 'Pesanan', JINGGA, [['Sepatu', 'tiba', HIJAU], ['Tas', 'tiba', HIJAU], ['Payung', 'dikirim', BIRU]]),
  toko: (x, w) => daftar(x, w, 'Toko', JINGGA, [['Sepatu', '250rb'], ['Payung', '45rb'], ['Topi', '35rb']]),
  mati(x, w) { x.fillStyle = '#39425f'; x.fillRect(0, 0, w, 1230); tulis(x, 'Ditutup', w / 2, 330, 84, '#aab4cc'); },
};
/** Si database: tabung berwajah dengan tangan, penjaga semua tabel. */
function gudang(warna = '#7a8cf0', nama = 'DATABASE') {
  const g = grup(), badan = grup();
  for (let i = 0; i < 3; i++) badan.add(tabung(1.15, 1.15, 0.86, warna, [0, 0.5 + i * 0.98, 0], 48), tabung(1.18, 1.18, 0.1, '#ffffff', [0, 0.98 + i * 0.98, 0], 48));
  const w = wajah(0.42, 0.18, 1.12, 2.5); badan.add(w);
  if (nama) badan.add(taruh(papan(1.7, 0.5, [[nama, Math.min(0.3, 2.3 / nama.length), '#ffffff']], { warna: '#3d4fb0', tebal: 0.14 }), [0, 1.48, 1.12]));
  const tangan = [-1, 1].map((s) => { const o = grup(kotak(0.26, 0.85, 0.28, warna, [0, -0.36, 0], 0.12), bola(0.21, '#ffffff', [0, -0.86, 0], 14)); o.position.set(s * 1.2, 1.95, 0.1); badan.add(o); return o; }); g.add(badan);
  g.userData.atur = (t, { lihat = [0, 0], cemas = 0, kiri = 0.25, kanan = 0.25 } = {}) => { w.userData.atur(t, lihat, cemas); badan.position.y = Math.sin(t * 2.2) * 0.03; badan.scale.set(1, 1 + Math.sin(t * 2.2) * 0.008, 1); tangan[0].rotation.z = -kiri + Math.sin(t * 3) * 0.06; tangan[1].rotation.z = kanan + Math.sin(t * 3 + 1) * 0.06; };
  g.userData.atur(0); return g;
}
/** Tabel. Keadaan: { n: baris tampil, b: baris disorot, k: kolom disorot, u: {'baris,kolom': teks baru} }. */
function tabel(judul, kolom, bagian, isi, w = 5.4, warna = BIRU, u = 50) {
  const jml = bagian.reduce((p, q) => p + q, 0);
  return papanUbah(w, (196 + isi.length * 96) / 200, (x, a, b, { n = 99, b: bs = [], k = -1, u: ubah = {}, c = '#ffe08a' }) => {
    kotakBulat(x, 0, 0, a, 104, 24, warna); tulis(x, judul, a / 2, 56, 60, '#ffffff', 'center', 900, a - 40);
    x.fillStyle = '#e4eaf8'; x.fillRect(12, 112, a - 24, 74);
    isi.forEach((_, i) => { if (bs.includes(i) && i < n) kotakBulat(x, 14, 192 + i * 96, a - 28, 90, 14, c); });
    let p = 12;
    kolom.forEach((q, j) => { const l = ((a - 24) * bagian[j]) / jml; if (j === k) kotakBulat(x, p + 3, 114, l - 6, b - 124, 14, '#bfe8cd'); tulis(x, q, p + l / 2, 150, u * 0.84, ABU, 'center', 800, l - 18); isi.forEach((r, i) => { if (i < n) tulis(x, ubah[`${i},${j}`] ?? r[j], p + l / 2, 239 + i * 96, u, ubah[`${i},${j}`] ? HIJAU : TINTA, 'center', 800, l - 20); }); if (j) { x.fillStyle = '#d3dbee'; x.fillRect(p - 1, 114, 3, b - 126); } p += l; });
    isi.forEach((_, i) => { if (i) { x.fillStyle = '#d3dbee'; x.fillRect(14, 189 + i * 96, a - 28, 2); } });
  }, {});
}
const kardus = (nama = 'SEPATU') => grup(kotak(1.5, 0.85, 1.0, '#e08a3c', [0, 0.42, 0], 0.06), kotak(1.6, 0.24, 1.1, '#c4682a', [0, 0.9, 0], 0.05), taruh(papan(1.2, 0.42, [[nama, 0.27, TINTA]], { tebal: 0.06 }), [0, 0.4, 0.52]));
const kertas = (a, b, w = 2.1, c = '#fff6d8') => papan(w, 1.15, [[a, 0.24, JINGGA], [b, 0.3, TINTA]], { warna: c, tebal: 0.08, r: 0.05 });
const kotakSaldo = (nama, warna) => papanUbah(2.5, 1.7, (x, a, b, [n, c]) => { kotakBulat(x, 0, 0, a, 104, 24, warna); tulis(x, nama, a / 2, 56, 58, '#ffffff'); tulis(x, n, a / 2, 216, 88, c ?? TINTA, 'center', 900, a - 40); }, ['Rp0']);
const PEMBELI = [['5', 'Budi', 'Jl. Mawar 2'], ['6', 'Sari', 'Jl. Kenanga 9'], ['7', 'Rina', 'Jl. Melati 5']];
const BARANG = [['Sepatu', '250.000', '12'], ['Payung', '45.000', '30'], ['Topi', '35.000', '8'], ['Tas', '180.000', '5']];

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), A = aplikasi('chat'), G = gudang(), tn = label('?', 1.1, MERAH, 0.7), T = [['Chat', HIJAU], ['Kontak', BIRU], ['Saldo', TOSKA], ['Riwayat', JINGGA]].map(([q, w]) => label(q, 1.75, w, 0.36));
  scene.add(orang, A, G, tn, ...T);
  const s1 = K.S(1), s2 = K.S(2), h = ['Chat', 'kontak', 'saldo', 'riwayat'].map((q) => K.W(0, q)), tp = K.W(0, 'Aplikasinya') + 0.4, ad = K.W(0, 'datanya') - 0.1, judul = K.E(2) + 0.1;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul - 0.2, 0.5));
    taruh(orang, [-4.3, 0, 0.6], 0.92, 0.12); orang.userData.atur(t, { kanan: t > s1 && t < s2 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t > ad && t < s1 ? 0.6 : 0, senyum: t > judul });
    const n = h.findLastIndex((q) => t >= q); A.userData.atur(t, { isi: t > tp ? 'mati' : ['chat', 'kontak', 'saldo', 'riwayat'][Math.max(0, n)], lihat: [t > s2 ? -0.6 : 0, 0] });
    const g = halus(maju(t, s2 - 0.2, 0.5)); taruh(A, [campur(1.35, campur(3.9, 4.0, j), g), 0, 0.2], campur(1.22, campur(0.95, 0.62, j), g) * hadir(t, 0.05), -0.08 * g);
    T.forEach((o, i) => { const kn = i % 2; taruh(o, [kn ? 3.85 : -1.1, (i < 2 ? 3.5 : 2.2) + goyang(t, i), 0.3], hadir(t, i ? h[i] : 0.3, s2)); });
    taruh(tn, [1.35, 4.95 + goyang(t), 0.3], 0.85 * hadir(t, s1, s2));
    taruh(G, [campur(0.7, 1.1, j), 0.1, 0.4], campur(1.12, 0.74, j) * hadir(t, s2 + 0.05)); G.userData.atur(t, { lihat: [0.2, 0], kanan: 0.4 + 1.8 * hadir(t, s2 + 0.4) });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
    O.lencana('Ditutup, tapi tidak lupa', LX, LY, hadir(t, ad, s1 - 0.1));
    if (t > judul) O.judulBesar(['Apa itu', 'database?'], 'INGATAN SEMUA APLIKASI', 1180, 330, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. tabel ----------
function tabelBab(K) {
  const scene = panggung(LATAR.tabel);
  const orang = tokoh(), G = gudang(), a1 = ['Tertata', 'Mudah dicari', 'Mudah diubah'].map((q, i) => label(q, 2.3, [BIRU, HIJAU, JINGGA][i], 0.34)), T = tabel('BARANG', ['nama', 'harga', 'stok'], [2, 2, 1.1], BARANG, 5.6, JINGGA, 56),
    T3 = [tabel('PEMBELI', ['no', 'nama'], [1, 2], PEMBELI, 2.5, BIRU, 52), tabel('BARANG', ['nama', 'stok'], [2, 1.2], BARANG.slice(0, 3).map(([a, , b]) => [a, b]), 2.5, JINGGA, 52), tabel('PESANAN', ['no', 'barang'], [1, 2], [['101', 'Topi'], ['102', 'Tas'], ['103', 'Payung']], 2.5, UNGU, 52)], A = aplikasi('toko'), minta = kertas('Minta', 'stok topi?'), jawab = kertas('Jawab', 'sisa 8', 2.1, '#d5f2e3');
  scene.add(orang, G, ...a1, T, ...T3, A, minta, jawab);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), br = K.W(1, 'Satu baris') - 0.1, kl = K.W(1, 'satu kolom') - 0.1, h = ['tabel pembeli', 'tabel barang', 'tabel pesanan'].map((q) => K.W(2, q) - 0.1), ap = K.W(3, 'Aplikasi') - 0.1, am = K.W(3, 'si penjaga') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    const akhir = t > s2; taruh(G, akhir ? [3.5, 0.1, 0.2] : [0.1, 0.1, 0.2], (akhir ? 1.12 : 1.18) * (akhir ? hadir(t, s3) : hadir(t, K.mulai + 0.1, s1)), akhir ? -0.15 : 0.1); G.userData.atur(t, { lihat: [akhir ? -0.6 : 0.4, 0], kiri: akhir && t > am ? 1.5 : 0.25, kanan: akhir ? 0.25 : 1.2 });
    a1.forEach((o, i) => taruh(o, [3.2, 3.9 - i * 1.15 + goyang(t, i), 0.3], 1.08 * hadir(t, K.W(0, ['tertata', 'mudah', 'diubah'][i]) - 0.1, s1)));
    T.userData.layar({ b: t > br && t < kl ? [1] : [], k: t > kl ? 1 : -1 }); taruh(T, [1.35, garis(2.75, t), 0], hadir(t, s1, s2));
    T3.forEach((o, i) => { o.userData.layar({}); taruh(o, [-1.35 + i * 2.85, 2.75 + goyang(t, i), 0.1], 0.98 * hadir(t, h[i], s3)); });
    A.userData.atur(t, { isi: 'toko', lihat: [0.6, 0], kanan: 1.2 }); taruh(A, [-1.1, 0, 0.3], 1.05 * hadir(t, s3 + 0.5), 0.12);
    const m = (t - ap) / 1.1, q = (t - am) / 1.1; taruh(minta, lompat([-0.2, 2.8, 0.9], [2.6, 3.0, 1.3], 0.8, m), 0.85 * hadir(t, ap, am)); taruh(jawab, lompat([2.6, 2.6, 1.3], [0.9, 3.4, 0.9], 0.7, q), 0.95 * hadir(t, am));
    kamBiasa(c, t, K);
    O.lencana('Data yang tertata', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('1 baris = 1 barang', LX, LY, hadir(t, br, kl - 0.1)); O.lencana('1 kolom = 1 keterangan', LX, LY, hadir(t, kl, s2 - 0.1)); O.lencana('Contoh: toko online', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Ada penjaganya', LX, LY, hadir(t, s3 + 0.3));
  } };
}

// ---------- 2. excel ----------
function excel(K) {
  const scene = panggung(LATAR.excel);
  const orang = tokoh(), L = papanUbah(4.6, 2.9, (x, a, b) => { kotakBulat(x, 0, 0, a, 96, 20, HIJAU); tulis(x, 'Catatan jualan', a / 2, 52, 56, '#ffffff'); [['', 'A', 'B', 'C'], ['1', 'Barang', 'Harga', 'Stok'], ['2', 'Sepatu', '250.000', '12'], ['3', 'Payung', '45.000', '30'], ['4', 'Topi', '35.000', '8']].forEach((r, i) => { let p = 0; r.forEach((q, j) => { const w = j ? (a - 80) / 3 : 80; x.fillStyle = !i || !j ? '#e6f2ea' : '#ffffff'; x.fillRect(p, 96 + i * 97, w, 97); x.strokeStyle = '#c3d6ca'; x.lineWidth = 2; x.strokeRect(p, 96 + i * 97, w, 97); tulis(x, q, p + w / 2, 146 + i * 97, 48, !i || !j ? ABU : TINTA, 'center', 800, w - 14); p += w; }); }); }, 0), ct = centang(),
    R = rombongan(9, 3, 0.62), S = papanUbah(3.4, 1.7, (x, a, b, n) => { tulis(x, 'Stok sepatu', a / 2, 66, 60, ABU, 'center', 800); tulis(x, n, a / 2, 220, 180, MERAH); }, '1'), G = gudang(), r = rina(), b = budi(), k = kardus(), n1 = label('1', 0.8, HIJAU, 0.5), n2 = label('2', 0.8, ABU, 0.5), habis = label('Stok habis', 2.1, MERAH, 0.36),
    F = [['mahal', MERAH], ['45000', HIJAU]].map(([q, w]) => papan(2.5, 1.5, [['Harga', 0.3, ABU], [q, 0.52, w]])), x1 = silang(), c2 = centang(), at = label('Aturan: harus angka', 3.6, UNGU, 0.36);
  scene.add(orang, L, ct, R, S, G, r, b, k, n1, n2, habis, ...F, x1, c2, at);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ub = K.W(1, 'Semuanya') - 0.1, db = K.W(2, 'Database') - 0.1, tk = K.W(3, 'tulisan') - 0.1, dt = K.W(3, 'ditolak') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    taruh(L, [1.35, garis(2.75, t), 0], 1.05 * hadir(t, K.mulai + 0.2, s1)); taruh(ct, [3.75, 4.2, 0.4], 0.85 * hadir(t, K.W(0, 'boleh') - 0.1, s1));
    taruh(R, [1.4, 0.55, 0.6], 0.98 * hadir(t, s1, s2)); R.userData.atur(t, jepit((t - s1) / 1.3), 1);
    S.userData.layar(String(Math.max(1, 12 - Math.floor(Math.max(0, t - ub) * 5)))); taruh(S, [1.4, 3.95 + goyang(t), 0], 0.92 * hadir(t, s1 + 0.5, s2));
    const mid = t < s3; taruh(G, mid ? [1.35, 0.1, -0.3] : [1.35, 0.1, 0], (mid ? 1.02 * hadir(t, db, s3) : 1.05 * hadir(t, s3))); G.userData.atur(t, { lihat: [t > dt ? -0.5 : 0, 0], kiri: mid ? 1.3 : 1.4, kanan: mid ? 1.3 : 1.4 });
    const ga = (t - db - 1.1) / 0.7; taruh(r, [-1.35, 0.25, 0.5], 0.74 * hadir(t, s2, s3), 0.35); r.userData.atur(t, { kanan: 'depan', lihat: [0.6, 0], senyum: true }); taruh(b, [4.05, 0.25, 0.5], 0.74 * hadir(t, s2 + 0.25, s3), -0.35); b.userData.atur(t, { kiri: ga > 1 ? 'turun' : 'depan', lihat: [-0.6, 0], kejut: ga > 1 ? 1 : 0 });
    taruh(k, ga > 0 ? lompat([1.35, 1.25, 1.5], [-0.35, 1.2, 1.3], 0.7, ga) : [1.35, 1.25, 1.5], 0.8 * hadir(t, s2 + 0.3, s3));
    taruh(n1, [-1.35, 4.15 + goyang(t), 0.5], hadir(t, db + 0.4, s3)); taruh(n2, [4.05, 4.15 + goyang(t, 1), 0.5], hadir(t, db + 0.6, db + 2.2)); taruh(habis, [4.05, 4.1 + goyang(t, 1), 0.5], 0.9 * hadir(t, db + 2.2, s3));
    taruh(at, [1.35, 4.35 + goyang(t), 0.3], 0.9 * hadir(t, s3 + 0.4)); F.forEach((o, i) => taruh(o, [i ? 4.0 : -1.3, 2.4 + goyang(t, i), 0.4], 0.95 * hadir(t, i ? K.W(3, 'angka') - 0.1 : tk))); taruh(x1, [-1.3, 1.35, 0.9], 0.75 * hadir(t, dt)); taruh(c2, [4.0, 1.35, 0.9], 0.75 * hadir(t, K.W(3, 'angka') + 0.3));
    kamBiasa(c, t, K);
    O.lencana('Catatan kecil? Boleh', LX, LY, hadir(t, K.W(0, 'Untuk') - 0.1, s1 - 0.1)); O.lencana('Semua mengubah stok', LX, LY, hadir(t, ub, s2 - 0.1)); O.lencana('Database mengatur giliran', LX, LY, hadir(t, db, s3 - 0.1)); O.lencana('Ada aturan isinya', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 3. hubung ----------
function hubung(K) {
  const scene = panggung(LATAR.hubung);
  const orang = tokoh(), ALM = 'Jl. Melati 5', U = tabel('PESANAN', ['barang', 'pembeli', 'alamat'], [1.3, 1.3, 2], [['Topi', 'Rina', ALM], ['Tas', 'Rina', ALM], ['Payung', 'Rina', ALM]], 5.8, UNGU, 56), x1 = silang(),
    P = tabel('PEMBELI', ['no', 'nama', 'alamat'], [0.7, 1.2, 2.3], PEMBELI, 3.9, BIRU, 54), Q = tabel('PESANAN', ['barang', 'pembeli'], [1.4, 1.2], [['Topi', '7'], ['Tas', '7'], ['Payung', '7']], 2.7, UNGU, 54), tali = [0, 1, 2].map((i) => pipaTali([[1.35, 2.15, 0.3], [1.9, 2.0 + (2 - i) * 0.25, 0.55], [2.35, 3.09 - i * 0.48, 0.3]])), pin = [0, 1, 2].map(() => bola(0.1, '#e2574c', [0, 0, 0], 14)),
    D = papan(4.4, 2.9, [['A Relational Model of Data', 0.27, TINTA], ['for Large Shared Data Banks', 0.27, TINTA], ['E. F. Codd', 0.4, BIRU], ['IBM', 0.3, ABU]], { warna: '#fffaf0', tebal: 0.08 }), thn = label('1970', 1.9, MERAH, 0.6), G = gudang();
  scene.add(orang, U, x1, P, Q, ...tali, ...pin, D, thn, G);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), pes = K.W(1, 'Di tabel') - 0.1, ga = K.W(2, 'diganti') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > K.W(0, 'Apa') && t < s1 ? 0.7 : 0 });
    U.userData.layar({ n: jepit(Math.floor((t - K.S(0)) / 0.5), 0, 3), k: t > K.W(0, 'alamatnya') - 0.1 ? 2 : -1 }); taruh(U, [1.35, garis(2.7, t), 0], 0.98 * hadir(t, K.mulai + 0.2, s1)); taruh(x1, [3.1, 2.4, 0.5], hadir(t, K.E(0) - 0.3, s1));
    P.userData.layar({ b: t > K.W(1, 'nomor 7') - 0.4 ? [2] : [], u: t > ga ? { '2,2': 'Jl. Anggrek 3' } : {} }); taruh(P, [-0.5, 2.85, 0], 0.95 * hadir(t, s1 + 0.1, s3));
    Q.userData.layar({ k: t > pes + 0.8 ? 1 : -1 }); taruh(Q, [3.6, 2.85, 0], 0.95 * hadir(t, pes, s3));
    tali.forEach((o, i) => { const k = hadir(t, pes + 0.9 + i * 0.2, s3); o.visible = k > 0.5; const u = (t * 0.8 + i / 3) % 1, v = o.userData.kurva.getPoint(1 - u); taruh(pin[i], [v.x, v.y, v.z], k); });
    taruh(D, [-0.1, garis(2.75, t), 0], hadir(t, s3)); D.rotation.z = 0.03; taruh(thn, [1.75, 4.02 + goyang(t), 0.4], 0.82 * hadir(t, K.W(3, 'tahun') - 0.1)); taruh(G, [3.95, 0.1, 0.2], 0.92 * hadir(t, K.W(3, 'Sampai') - 0.1), -0.2); G.userData.atur(t, { lihat: [-0.6, 0], kiri: 1.6, kanan: 1.6 });
    kamBiasa(c, t, K);
    O.lencana('Alamat ditulis 3 kali?', LX, LY, hadir(t, K.W(0, 'Apa') - 0.1, s1 - 0.1)); O.lencana('Cukup nomornya', LX, LY, hadir(t, pes, s2 - 0.1)); O.lencana('Ganti di satu tempat', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Database relasional', LX, LY, hadir(t, s3 + 0.3));
  } };
}
function pipaTali(titik) { const kv = new THREE.CatmullRomCurve3(titik.map((p) => new THREE.Vector3(...p))); const m = new THREE.Mesh(new THREE.TubeGeometry(kv, 40, 0.035, 8), bahan('#e2574c')); m.userData.kurva = kv; return m; }

// ---------- 4. sql ----------
const SQL = [[['SELECT', 1], ['nama', 0]], [['FROM', 1], ['barang', 0]], [['WHERE', 1], ['harga < 50000;', 0]]], ARTI = ['Ambil nama', 'dari tabel barang', 'yang harganya di bawah 50 ribu'];
const kode = (w = 4.6) => papanUbah(w, 2.3, (x, a, b, [n, s]) => { kotakBulat(x, 0, 0, a, b, 24, '#1b2350'); SQL.forEach((r, i) => { if (i >= n) return; const y = 88 + i * 142; if (i === s) kotakBulat(x, 20, y - 62, a - 40, 124, 20, '#4a5aa8'); let p = 50; r.forEach(([q, k]) => { tulis(x, q, p, y, 72, k ? '#ffb86b' : '#ffffff', 'left', 800); p += x.measureText(q + ' ').width; }); }); }, [3, -1], '#1b2350');
function sql(K) {
  const scene = panggung(LATAR.sql);
  const orang = tokoh(), G = gudang(), S = papan(3.0, 1.9, [['SQL', 1.05, '#ffffff'], ['bahasa untuk bertanya', 0.23, '#ffe0d0']], { warna: '#8a3300', tebal: 0.3 }), Q = kode(), ar = ARTI.map((q, i) => label(q, [2.1, 2.9, 4.9][i], JINGGA, 0.34)), H = tabel('HASIL', ['nama'], [1], [['Payung'], ['Topi']], 2.0, HIJAU, 58),
    m1 = papan(2.6, 1.5, [['Kamu:', 0.32, ABU], ['mau apa', 0.48, JINGGA]]), m2 = papan(2.6, 1.5, [['Database:', 0.32, ABU], ['caranya', 0.48, UNGU]]), R = ai(), Q2 = kode(4.6), ck = label('Periksa dulu!', 2.8, MERAH, 0.42), kaca = grup(cincin(0.7, 0.1, '#2a3963', [0, 0, 0]), taruh(kotak(0.2, 1.0, 0.2, '#8a5a2b', [0, 0, 0], 0.06), [0.86, -0.86, 0])); kaca.children[1].rotation.z = 0.785;
  scene.add(orang, G, S, Q, ...ar, H, m1, m2, R, Q2, ck, kaca);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), h = ['Ambil', 'dari', 'yang'].map((q) => K.W(1, q) - 0.1), ca = K.W(2, 'Cara') - 0.1, pr = K.W(3, 'Tapi') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    const a = t < s1; taruh(G, a ? [3.5, 0.1, 0] : [1.35, 0.1, 0], a ? 1.02 * hadir(t, K.mulai + 0.1, s1) : 1.08 * hadir(t, s2, s3), a ? -0.15 : 0); G.userData.atur(t, { lihat: [a ? -0.6 : t > ca ? Math.sin(t * 5) * 0.8 : -0.5, 0], kiri: t > ca ? 1.2 : 0.4, kanan: t > ca ? 1.2 : 0.4 });
    taruh(S, [0.1, 2.8 + goyang(t), 0.3], 1.1 * hadir(t, K.W(0, 'Yang') - 0.1, s1));
    const n = h.findLastIndex((q) => t >= q); Q.userData.layar([n + 1, t < K.E(1) ? n : -1]); taruh(Q, [0.45, garis(2.95, t), 0], 0.98 * hadir(t, s1, s2)); ar.forEach((o, i) => taruh(o, [0.45, 1.25 + goyang(t, i), 0.4], 0.95 * hadir(t, h[i], i < 2 ? h[i + 1] : s2)));
    H.userData.layar({}); taruh(H, [4.0, 2.9 + goyang(t, 1), 0.3], 0.95 * hadir(t, K.E(1) - 0.9, s2));
    taruh(m1, [-1.35, 3.0 + goyang(t), 0.3], hadir(t, s2, s3)); taruh(m2, [4.05, 3.0 + goyang(t, 1), 0.3], hadir(t, ca, s3));
    taruh(R, [3.9, 0, 0.2], 0.95 * hadir(t, s3), -0.3); R.userData.atur(t, { kiri: t < pr ? 'tulis' : 'jelas', kanan: t < pr ? 'tulis' : 'jelas', lihat: [-0.6, 0] }); Q2.userData.layar([jepit(Math.floor((t - s3) / 0.6), 0, 3), -1]); taruh(Q2, [0.2, garis(3.0, t), 0], 0.86 * hadir(t, s3 + 0.2)); taruh(ck, [0.2, 1.25 + goyang(t), 0.4], hadir(t, pr + 0.4)); taruh(kaca, [0.2 + Math.sin(t * 1.6) * 1.2, 3.0 + Math.cos(t * 2.1) * 0.5, 0.7], 0.8 * hadir(t, pr + 0.1));
    kamBiasa(c, t, K);
    O.lencana('Bahasa untuk meminta data', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Hampir seperti kalimat', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Bilang maunya, bukan caranya', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('AI bisa membantu', LX, LY, hadir(t, s3 + 0.2, pr - 0.1)); O.lencana('Tetap kamu periksa', LX, LY, hadir(t, pr + 0.1));
  } };
}

// ---------- 5. indeks ----------
function indeks(K) {
  const scene = panggung(LATAR.indeks);
  const rb = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
  const orang = tokoh(), T = papanUbah(5.4, 3.3, (x, a, b, [n, sapu]) => { kotakBulat(x, 0, 0, a, 110, 24, BIRU); tulis(x, '1.000.000 baris', a / 2, 60, 66, '#ffffff'); for (let i = 0; i < 17; i++) for (let j = 0; j < 12; j++) { const q = i * 12 + j; kotakBulat(x, 24 + j * 86.5, 128 + i * 25, 78, 17, 6, q === sapu ? '#e2574c' : q < sapu ? '#ffd98a' : '#cdd9f0'); } if (sapu >= 0) { kotakBulat(x, a / 2 - 330, b - 104, 660, 92, 20, TINTA); tulis(x, `dibaca: ${rb(n)}`, a / 2, b - 56, 60, '#ffe08a'); } }, [0, -1]),
    B = grup(kotak(2.4, 3.0, 0.5, '#6b8f1f', [0, 0, 0], 0.08), kotak(2.25, 2.86, 0.52, '#fffaf0', [0.1, 0, 0], 0.03)), Bi = papanUbah(2.2, 2.8, (x, a, b) => { tulis(x, 'INDEKS', a / 2, 58, 64, '#4a6410'); [['Rahmat', '12'], ['Rani', '87'], ['Rina', '203'], ['Rudi', '41'], ['Sari', '9']].forEach(([p, q], i) => { if (i === 2) kotakBulat(x, 14, 122 + i * 88, a - 28, 80, 14, '#ffe08a'); tulis(x, p, 34, 163 + i * 88, 52, TINTA, 'left', 800); tulis(x, q, a - 34, 163 + i * 88, 52, ABU, 'right', 800); }); }, 0, '#fffaf0'),
    Pb = papanUbah(6.0, 2.6, (x, a, b, l) => { let n = 1e6, p = 30, w = a - 60; const sasar = 0.6173; kotakBulat(x, p, 250, w, 110, 14, '#dfe6d0'); let lo = 0, hi = 1; for (let i = 0; i < l; i++) { const m = (lo + hi) / 2; if (sasar < m) hi = m; else lo = m; n = Math.ceil(n / 2); } const kw = Math.max(16, (hi - lo) * w); kotakBulat(x, p + ((lo + hi) / 2) * w - kw / 2, 236, kw, 138, 12, l > 19 ? '#2fbf7f' : '#8fbf2f'); tulis(x, 'A', p + 20, 306, 60, ABU, 'left'); tulis(x, 'Z', a - p - 20, 306, 60, ABU, 'right'); tulis(x, `Langkah ${l}`, 40, 86, 76, '#4a6410', 'left'); tulis(x, l > 19 ? 'Ketemu!' : `sisa ${rb(n)}`, a - 40, 86, 76, l > 19 ? HIJAU : TINTA, 'right'); tulis(x, 'nama, urut dari A sampai Z', a / 2, 450, 46, ABU, 'center', 800); }, 0),
    nm = label('Rina', 1.7, MERAH, 0.44), D = tabel('DATA', ['no', 'nama'], [1, 2], [['6', 'Sari'], ['7', 'Rina'], ['8', 'Roni']], 2.9, BIRU, 58), I = tabel('INDEKS', ['nama', 'no'], [2, 1], [['Rina', '7'], ['Roni', '8'], ['Sari', '6']], 2.9, '#6b8f1f', 58), I0 = tabel('INDEKS', ['nama', 'no'], [2, 1], [['Rina', '7'], ['Sari', '6'], ['', '']], 2.9, '#6b8f1f', 58), pl = label('ikut diperbarui', 3.0, JINGGA, 0.38);
  scene.add(orang, T, B, Bi, Pb, nm, D, I, I0, pl);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), mk = K.W(1, 'Makanya') - 0.1, kt = K.W(2, 'ketemu'), br = K.W(3, 'data baru') - 0.1, iu = K.W(3, 'indeksnya') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    const f = jepit((t - s1) / (mk - s1 - 0.1)) ** 1.6; T.userData.layar(t < s1 ? [0, -1] : [Math.round(f * 1e6 / 1111) * 1111 > 995000 ? 1e6 : Math.round(f * 1e6 / 1111) * 1111, Math.floor(f * 203.9)]); taruh(T, [1.35, garis(2.8, t), 0], hadir(t, K.mulai + 0.1, mk)); taruh(nm, [3.9, 4.4 + goyang(t), 0.4], 0.95 * hadir(t, K.W(0, 'satu nama') - 0.1, s1));
    taruh(B, [1.35, 2.75 + goyang(t), 0], 1.12 * hadir(t, mk, s2), -0.15); taruh(Bi, [1.35 + 0.02, 2.75 + goyang(t), 0.33], 1.12 * hadir(t, mk, s2), -0.15);
    Pb.userData.layar(Math.floor(jepit((t - s2 - 0.4) / (kt - s2 - 0.4)) ** 1.7 * 20 + 1e-6)); taruh(Pb, [1.35, garis(2.8, t), 0], 0.98 * hadir(t, s2, s3));
    D.userData.layar({ n: t > br ? 3 : 2, b: t > br ? [2] : [] }); taruh(D, [-0.4, 2.9 + goyang(t), 0.1], 1.02 * hadir(t, s3)); I0.userData.layar({}); taruh(I0, [3.35, 2.9 + goyang(t, 1), 0.1], t < iu ? 1.02 * hadir(t, s3 + 0.2) : 0); I.userData.layar({ b: [1] }); taruh(I, [3.35, 2.9 + goyang(t, 1), 0.1], t < iu ? 0 : 1.02 + 0.08 * Math.sin(Math.PI * maju(t, iu, 0.4))); taruh(pl, [3.35, 1.25, 0.4], 0.95 * hadir(t, iu + 0.1));
    kamBiasa(c, t, K);
    O.lencana('Sejuta baris', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Dibaca satu per satu', LX, LY, hadir(t, s1, mk - 0.1)); O.lencana('Indeks: petunjuk letak', LX, LY, hadir(t, mk, s2 - 0.1)); O.lencana('Tiap langkah, separuh hilang', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Indeks tidak gratis', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 6. transaksi ----------
function transaksi(K) {
  const scene = panggung(LATAR.transaksi);
  const orang = tokoh(), S1 = kotakSaldo('Kamu', BIRU), S2 = kotakSaldo('Teman', HIJAU), Z = petir(), uang = papan(1.5, 0.75, [['100 ribu', 0.32, '#ffffff']], { warna: '#2f9e6b', tebal: 0.12 }), bk = grup(kotak(7.0, 0.16, 0.3, UNGU, [0, 1.3, 0], 0.06), kotak(7.0, 0.16, 0.3, UNGU, [0, -1.3, 0], 0.06), kotak(0.16, 2.76, 0.3, UNGU, [-3.42, 0, 0], 0.06), kotak(0.16, 2.76, 0.3, UNGU, [3.42, 0, 0], 0.06)), nt = label('TRANSAKSI', 3.0, UNGU, 0.46),
    o1 = papan(3.0, 2.0, [['Berhasil', 0.46, HIJAU], ['semua', 0.46, HIJAU]]), o2 = papan(3.0, 2.0, [['Batal', 0.46, MERAH], ['semua', 0.46, MERAH]]), c1 = centang(), x1 = silang(), jgn = label('Setengah jadi', 3.0, ABU, 0.38), coret = kotak(3.3, 0.12, 0.1, '#e2574c', [0, 0, 0], 0.04);
  scene.add(orang, S1, S2, Z, uang, bk, nt, o1, o2, c1, x1, jgn, coret);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), kr = K.W(0, 'Saldomu') - 0.1, mt = K.W(0, 'tiba-tiba') - 0.1, bg = K.W(1, 'Dua') - 0.1, bt = K.W(2, 'atau') - 0.1, tdk = K.W(2, 'Tidak') - 0.1, kb = K.W(3, 'kembali') - 0.2;
  return { scene, gambar(t, c, O) {
    const mati = t > mt && t < s1;
    pandu(orang, t, O, { kejut: mati ? 1 : 0, senyum: t > kb });
    const y = t > bg && t < s2 ? 2.35 : 2.75, tampak = t < s2 ? hadir(t, K.mulai + 0.2, s2) : hadir(t, s3), yy = campur(2.75, 2.45, halus(maju(t, bg - 0.3, 0.4)));
    const turun = t > kr + 0.5 && t < kb; S1.userData.layar([turun ? 'Rp400.000' : 'Rp500.000', turun ? MERAH : t > kb ? HIJAU : TINTA]); S2.userData.layar(['Rp200.000']);
    taruh(S1, [-0.75, yy, 0.2], (1.08 + (t > kb ? 0.12 * Math.sin(Math.PI * maju(t, kb, 0.5)) : 0)) * tampak); taruh(S2, [3.45, yy, 0.2], 1.08 * tampak);
    const u = jepit((t - kr - 0.5) / Math.max(0.5, mt - kr - 0.3)) * 0.55, kembali = halus(maju(t, s3 + 0.3, Math.max(0.4, kb - s3 - 0.3))); const pu = t < s3 ? u : 0.5 * (1 - kembali); taruh(uang, [campur(-0.75, 3.45, pu), yy + 1.35 + Math.sin(pu * Math.PI) * 0.18, 0.6], t < s2 ? 0.95 * hadir(t, kr + 0.4, s2) : 0.95 * hadir(t, s3 + 0.1, kb + 0.1)); uang.rotation.z = mati ? Math.sin(t * 25) * 0.08 : 0;
    taruh(Z, [1.35, 2.2 + goyang(t, 0, 0.1), 0.8], 1.05 * (t < s2 ? hadir(t, mt + 0.2, bg) : hadir(t, s3, kb)));
    taruh(bk, [1.35, yy + 0.25, 0.1], hadir(t, bg, s2)); bk.scale.y *= 1.12; taruh(nt, [1.35, yy - 1.2, 0.5], 0.95 * hadir(t, K.W(1, 'namanya') - 0.1, s2));
    taruh(o1, [-0.55, 3.0 + goyang(t), 0.2], hadir(t, s2, s3)); taruh(c1, [0.75, 3.95, 0.5], 0.8 * hadir(t, s2 + 0.3, s3)); taruh(o2, [3.25, 3.0 + goyang(t, 1), 0.2], hadir(t, bt, s3)); taruh(x1, [4.55, 3.95, 0.5], 0.62 * hadir(t, bt + 0.3, s3)); taruh(jgn, [1.35, 1.4, 0.4], hadir(t, tdk, s3)); taruh(coret, [1.35, 1.4, 0.55], hadir(t, tdk + 0.5, s3)); coret.rotation.z = 0.12;
    kamBiasa(c, t, K);
    O.lencana('Kirim 100 ribu', LX, LY, hadir(t, K.S(0) + 0.2, mt - 0.1)); O.lencana('Server mati!', LX, LY, hadir(t, mt, s1 - 0.1)); O.lencana('Dua langkah jadi satu', LX, LY, hadir(t, bg, s2 - 0.1)); O.lencana('Tidak ada setengah jadi', LX, LY, hadir(t, tdk, s3 - 0.1)); O.lencana('Kembali seperti semula', LX, LY, hadir(t, kb));
  } };
}

// ---------- 7. hape ----------
function hape(K) {
  const scene = panggung(LATAR.hape);
  const orang = tokoh(), A = aplikasi('kontak'), G = gudang('#ef6f9d', 'SQLite'), M = Array.from({ length: 21 }, (_, i) => gudang(['#7a8cf0', '#ef6f9d', '#4fc08d', '#f2a03d'][i % 4], '')), rt = label('ratusan file', 2.8, MERAH, 0.44), G2 = gudang(), GB = buatGembok(), sl = [0, 1].map(() => gudang('#aab4e8', '')), ls = label('Salinan', 1.9, TOSKA, 0.38), la = label('Akses dibatasi', 2.6, JINGGA, 0.36),
    p1 = papan(3.0, 1.5, [['Password', 0.28, ABU], ['kucing123', 0.44, MERAH]]), p2 = papan(4.0, 1.5, [['Yang disimpan', 0.28, ABU], ['f4b1$x9…Qe7Z', 0.44, HIJAU]]), x1 = silang(), c1 = centang(), pn = grup(kotak(0.26, 0.7, 0.2, UNGU, [0, 0.3, 0], 0.05), panahBawah());
  scene.add(orang, A, G, ...M, rt, G2, GB, ...sl, ls, la, p1, p2, x1, c1, pn);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), hp = K.W(0, 'Di HP') - 0.1, ra = K.W(1, 'ratusan') - 0.1, ak = K.W(2, 'Aksesnya') - 0.1, sa = K.W(2, 'salinannya') - 0.1, di = K.W(3, 'tapi') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    const besar = t < hp; A.userData.atur(t, { isi: ['kontak', 'chat', 'riwayat'][Math.floor(t / 1.6) % 3], lihat: [0.4, 0] }); taruh(A, [-0.4, 0, 0.3], 1.15 * hadir(t, hp, s2), 0.1);
    taruh(G2, t < s2 ? [1.35, 0.1, 0] : [0.7, 0.1, 0.1], t < s2 ? 1.25 * hadir(t, K.mulai + 0.1, hp) : 1.15 * hadir(t, s2, s3)); G2.userData.atur(t, { lihat: [t > sa ? 0.6 : 0, 0], kiri: 0.4, kanan: t > sa ? 1.4 : 0.4 });
    taruh(G, [3.0, 0.1, 0.2], 1.05 * hadir(t, K.W(0, 'namanya') - 0.2, s1)); G.userData.atur(t, { lihat: [-0.5, 0], kiri: 1.3 });
    M.forEach((o, i) => { taruh(o, [1.75 + (i % 7) * 0.52, 0.55 + Math.floor(i / 7) * 1.12, 0.1 - Math.floor(i / 7) * 0.2], 0.27 * hadir(t, s1 + 0.2 + i * 0.09, s2)); o.userData.atur(t + i); }); taruh(rt, [3.3, 4.2 + goyang(t), 0.4], hadir(t, ra, s2));
    taruh(GB, [0.7, 1.1, 1.6], 0.95 * hadir(t, ak, s3)); taruh(la, [0.7, 4.3 + goyang(t), 0.3], hadir(t, ak + 0.1, s3)); sl.forEach((o, i) => { taruh(o, [3.2 + i * 1.5, 0.4, -0.1], 0.62 * hadir(t, sa + i * 0.25, s3)); o.userData.atur(t + i, { lihat: [-0.4, 0] }); }); taruh(ls, [3.95, 3.1 + goyang(t, 1), 0.3], 1.05 * hadir(t, sa + 0.1, s3));
    taruh(p1, [1.1, 3.8 + goyang(t), 0.2], hadir(t, s3)); taruh(x1, [3.15, 3.8, 0.4], 0.75 * hadir(t, K.W(3, 'tidak') - 0.1)); taruh(pn, [1.1, 2.55, 0.3], hadir(t, di)); taruh(p2, [1.1, 1.65 + goyang(t, 1), 0.2], hadir(t, di + 0.1)); taruh(c1, [3.75, 1.65, 0.4], 0.8 * hadir(t, di + 0.6));
    kamBiasa(c, t, K);
    O.lencana('Database besar', LX, LY, hadir(t, K.S(0) + 0.3, hp - 0.1)); O.lencana('SQLite, si mungil di HP', LX, LY, hadir(t, K.W(0, 'namanya'), s1 - 0.1)); O.lencana('Kecil, tapi banyak', LX, LY, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Dijaga dan dicadangkan', LX, LY, hadir(t, s2 + 0.3, s3 - 0.1)); O.lencana('Password diacak satu arah', LX, LY, hadir(t, di));
  } };
}
function panahBawah() { const o = tabung(0.36, 0.001, 0.42, UNGU, [0, -0.2, 0], 4); return o; }

// ---------- 8. penutup ----------
function penutup(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), G = gudang(), A = aplikasi('chat'), m = [['Tertata', BIRU], ['Cepat dicari', HIJAU], ['Ada aturannya', JINGGA]].map(([q, w]) => label(q, 2.35, w, 0.34)), D = [['Barang?', JINGGA], ['Pembeli?', BIRU], ['Pesanan?', UNGU]].map(([q, w]) => label(q, 1.95, w, 0.36));
  scene.add(orang, G, A, ...m, ...D);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2, h = ['Tertata', 'cepat', 'dan ada'].map((q) => K.W(0, q) - 0.1), ds = K.W(1, 'Datanya') - 0.1;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5));
    taruh(orang, [campur(-4.3, -3.6, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    taruh(G, [0.4, 0.1, 0.3], campur(1.0, 0.95, z) * hadir(t, K.mulai + 0.1)); G.userData.atur(t, { lihat: [0.2, 0], kiri: d ? 2.3 : 0.5, kanan: d ? 2.3 + Math.sin(t * 9) * 0.2 : t > ds && t < s2 ? 2.2 : 0.5 });
    taruh(A, [3.9, 0.1, 0.2], campur(0.98, 0.88, z) * hadir(t, K.mulai + 0.25), -0.15); A.userData.atur(t, { isi: t > s1 + 0.6 && t < ds + 0.7 ? 'mati' : t > s2 ? 'toko' : 'chat', lihat: [-0.5, 0], kiri: d ? 2.4 : 0.3, kanan: d ? 2.4 : 0.3 });
    m.forEach((o, i) => taruh(o, [-1.35 + i * 2.55, 4.25 + goyang(t, i), 0.3], hadir(t, h[i], s1))); D.forEach((o, i) => taruh(o, [-1.2 + i * 2.3, 4.25 + goyang(t, i, 0.06), 0.3], hadir(t, K.W(2, 'tabel') - 0.1 + i * 0.3, s3 - 0.05)));
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Ingatan aplikasi', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Datanya tetap ada', LX, LY, hadir(t, ds, s2 - 0.1)); O.lencana('Tabel pertamamu apa?', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung(LATAR.tabel);
  const orang = tokoh(), G = gudang(), A = aplikasi('chat'); scene.add(orang, G, A);
  taruh(orang, [-4.0, -0.98, 0.4], 1.08, 0.25); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(G, [0.7, -0.6, 0.9], 0.98, 0); G.userData.atur(1.0, { lihat: [0.2, 0.1], kiri: 0.9, kanan: 0.9 }); taruh(A, [4.1, -0.7, 0.2], 1.12, -0.25); A.userData.atur(1.4, { isi: 'chat', lihat: [-0.6, 0], kiri: 1.2, kanan: 2.2 });
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['APA ITU', 'DATABASE?'], 'INGATAN SEMUA APLIKASI'); } };
}

export const BAB = { pembuka, tabel: tabelBab, excel, hubung, sql, indeks, transaksi, hape, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], tabel: ['#a9d3f5', '#134a7c'], excel: ['#a4ecbf', '#14603a'], hubung: ['#ffdf8f', '#7a4a00'], sql: ['#ffc3a6', '#8a3300'], indeks: ['#d3ec9a', '#4a6410'], transaksi: ['#9fe3e6', '#0f5a60'], hape: ['#ffb9d2', '#8f1f4b'], penutup: ['#c9c0fb', '#43259b'] };
