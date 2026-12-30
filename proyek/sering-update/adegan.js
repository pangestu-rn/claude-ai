// Sembilan bab "Kenapa aplikasi harus sering di-update?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bola, buatGembok, campur, centang, cincin, grup, hadir, halus, hp, jepit, kanvas, keluar, kotak, kotakBulat, kunci, layar,
  lompat, maju, panggung, papan, server, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b4fd0', KUNING = '#ffcf3f', ABU = '#5b6785', JINGGA = '#d9661f', GRIS = '#c3cbdd', MALAM = '#141d38';
const LX = 1130, LY = 72;
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.3, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
/** Papan kanvas: gambar(x, w, h, keadaan) dalam 200 piksel per satuan. */
function papanUbah(w, h, gambar, awal, warna = '#ffffff') {
  const g = grup(kotak(w + 0.14, h + 0.14, 0.18, warna, [0, 0, 0], 0.14));
  const k = kanvas(Math.round(w * 200), Math.round(h * 200), (x, a, b, s) => gambar(x, a, b, s ?? awal));
  g.add(layar(w, h, k.tex, [0, 0, 0.1])); g.userData.layar = (s) => k.ulang(s); return g;
}
const LATAR = {
  ungu: { atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' }, isi: { atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' }, sering: { atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' },
  bocor: { atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f8a27c', lantai: '#fbdccb' }, balapan: { atas: '#a4ecbf', bawah: '#e6faee', tirai: '#79d79d', lantai: '#c8f0d7' }, wannacry: { atas: '#ffb9d2', bawah: '#ffeaf2', tirai: '#f795b8', lantai: '#fbd5e2' },
  tunda: { atas: '#9fe3e6', bawah: '#e4f8f9', tirai: '#74cfd3', lantai: '#c5ecee' }, cara: { atas: '#d3ec9a', bawah: '#f4fadf', tirai: '#b8d973', lantai: '#e3f0c0' },
};

// ---------- properti episode ini ----------
/** Maling: tokoh berjaket gelap dengan topeng mata dan kupluk. */
function maling() {
  const g = tokoh({ jaket: '#3a3f52', rambut: '#23262f', rambut2: '#2f3340', kacamata: false, kumis: false, celana: '#23262f' });
  g.userData.kepala.add(kotak(1.97, 0.54, 1.52, '#23262f', [0, 0.92, 0], 0.06), kotak(2.1, 0.62, 1.72, '#4b5168', [0, 1.72, 0], 0.24), kotak(2.16, 0.22, 1.78, '#343a4e', [0, 1.42, 0], 0.09), bola(0.24, '#e2574c', [0, 2.36, 0], 16));
  return g;
}
/** Tukang: tokoh berhelm kuning. */
function tukang() {
  const g = tokoh({ jaket: '#e8842c', kacamata: false, rambut: '#4a332a', celana: '#3b4766' });
  g.userData.kepala.add(kotak(2.1, 0.9, 1.72, KUNING, [0, 1.98, 0], 0.36), kotak(2.24, 0.12, 2.1, '#f2b632', [0, 1.62, 0.16], 0.05), kotak(0.3, 0.95, 1.74, '#f2b632', [0, 2.0, 0], 0.12));
  return g;
}
/** Rumah = aplikasi. rusak: pintu terbuka-tutup; tambal, jendela, cat, bocor: 0..1. */
function rumah({ warna = '#fff6e6', atap = '#e2574c', nama } = {}) {
  const cat = new THREE.MeshStandardMaterial({ color: warna, roughness: 0.6 }), awal = new THREE.Color(warna), segar = new THREE.Color('#ffb8cf');
  const g = grup(kotak(2.7, 2.35, 1.7, cat, [0, 1.18, 0], 0.12)), top = tabung(0.02, 2.2, 1.15, atap, [0, 2.9, 0], 4); top.rotation.y = Math.PI / 4; top.scale.z = 0.78;
  const m = wajah(0.34, 0.14, 0.87, 1.98, TINTA), lubang = kotak(0.8, 1.35, 0.06, '#2a1f2b', [0, 0.72, 0.84], 0.05), engsel = grup(kotak(0.76, 1.3, 0.1, '#a8713a', [0.38, 0, 0], 0.05), bola(0.075, KUNING, [0.64, -0.02, 0.08], 12)); engsel.position.set(-0.38, 0.72, 0.9);
  const jend = (x) => grup(kotak(0.62, 0.62, 0.08, '#ffffff', [x, 0.95, 0.86], 0.05), kotak(0.48, 0.48, 0.05, '#8fd0ff', [x, 0.95, 0.89], 0.03), kotak(0.05, 0.5, 0.04, '#ffffff', [x, 0.95, 0.92], 0.01), kotak(0.5, 0.05, 0.04, '#ffffff', [x, 0.95, 0.92], 0.01));
  const j1 = jend(-0.9), j2 = grup(jend(0)), gem = buatGembok(), kran = grup(kotak(0.14, 0.14, 0.5, '#8a96b8', [0, 0, 0], 0.05), kotak(0.14, 0.32, 0.14, '#8a96b8', [0, -0.12, 0.24], 0.05), kotak(0.34, 0.08, 0.08, '#e2574c', [0, 0.14, 0.05], 0.03)), tetes = [0, 1, 2].map(() => bola(0.08, '#3fa4f0', [0, 0, 0], 12));
  g.add(top, m, lubang, engsel, j1, j2, gem, kran, ...tetes);
  if (nama) g.add(taruh(label(nama, 1.9, TINTA, 0.26), [0, 2.72, 1.6]));
  g.userData.atur = (t, { rusak = 0, tambal = 0, jendela = 0, cat: c = 0, keran = 0, bocor = 0, cemas = 0, lihat = [0, 0] } = {}) => {
    cat.color.copy(awal).lerp(segar, c); engsel.rotation.y = -rusak * (0.75 + Math.sin(t * 2.6) * 0.28); engsel.rotation.z = -rusak * 0.07;
    taruh(gem, [0, 0.72, 1.08], 0.72 * tambal); taruh(j2, [0.92, 0.95 * (1 - jendela), 0], jendela); m.userData.atur(t, lihat, cemas);
    taruh(kran, [1.42, 1.25, 0.6], keran, Math.PI / 2); tetes.forEach((o, i) => { const q = (t * 1.3 + i / 3) % 1; taruh(o, [1.66, 0.94 - q * q * 0.85, 0.6], bocor * (1 - q * 0.3)); });
  };
  g.userData.atur(0); return g;
}
/** Paket update berwajah. buka 0..1 membuka tutupnya. */
function kardus(nama = 'UPDATE', warna = '#dba463') {
  const g = grup(), b = grup(kotak(1.9, 1.45, 1.35, warna, [0, 0, 0], 0.08), kotak(0.3, 1.47, 1.37, '#f6dfb4', [0, 0, 0], 0.03)), m = wajah(0.36, 0.15, 0.7, 0.2, TINTA), l = label(nama, 1.6, BIRU, 0.3); l.position.set(0, -0.4, 0.72);
  const tutup = [-1, 1].map((s) => { const o = grup(kotak(0.96, 0.08, 1.35, '#c98f4d', [-s * 0.48, 0, 0], 0.03)); o.position.set(s * 0.95, 0.75, 0); b.add(o); return o; });
  const kaki = [-0.45, 0.45].map((x) => { const o = kotak(0.3, 0.42, 0.36, '#8a5a2b', [x, 0.2, 0], 0.1); g.add(o); return o; });
  b.add(m, l); g.add(b);
  g.userData.atur = (t, { buka = 0, lihat = [0, 0], cemas = 0, jalan = 0 } = {}) => { b.position.y = 1.08 + jalan * Math.abs(Math.sin(t * 11)) * 0.16 + Math.sin(t * 2.4) * 0.02; b.rotation.z = jalan * Math.sin(t * 11) * 0.06; tutup.forEach((o, i) => (o.rotation.z = (i ? -1 : 1) * buka * 2.1)); m.userData.atur(t, lihat, cemas); kaki.forEach((o, i) => (o.rotation.x = jalan * Math.sin(t * 11 + i * Math.PI) * 0.7)); };
  g.userData.atur(0); return g;
}
const ikonAplikasi = (x, a, b, u, w) => { kotakBulat(x, a, b, u, u, u * 0.24, w); kotakBulat(x, a + u * 0.28, b + u * 0.44, u * 0.44, u * 0.34, u * 0.05, '#ffffff'); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(a + u * 0.2, b + u * 0.48); x.lineTo(a + u * 0.5, b + u * 0.2); x.lineTo(a + u * 0.8, b + u * 0.48); x.fill(); };
/** HP dengan beberapa layar: minta, daftar, otomatis, usang. */
const ponsel = (awal, o) => hp((x, w, h, s) => {
  x.fillStyle = s.k === 'usang' ? '#dfe3ec' : '#eef3ff'; x.fillRect(0, 0, w, h);
  if (s.k === 'minta') {
    ikonAplikasi(x, 210, 150, 180, JINGGA); tulis(x, 'Update tersedia', w / 2, 410, 68, TINTA, 'center', 900, w - 50); tulis(x, 'Versi 8.2', w / 2, 490, 50, ABU, 'center', 800);
    kotakBulat(x, 60, 640, w - 120, 150, 40, HIJAU); tulis(x, 'Update', w / 2, 718, 72, '#ffffff'); const p = s.p ?? 0; kotakBulat(x, 60 - p * 12, 850 - p * 12, w - 120 + p * 24, 150 + p * 24, 40, p ? KUNING : '#ffffff'); tulis(x, 'Nanti saja', w / 2, 928, 72, TINTA);
  } else if (s.k === 'daftar') {
    kotakBulat(x, 0, 0, w, 210, 0, BIRU); tulis(x, 'Menunggu update', w / 2, 140, 62, '#ffffff', 'center', 900, w - 40);
    [JINGGA, UNGU, HIJAU, '#e86f9d', '#167d86'].forEach((c, i) => { if (i >= (s.n ?? 5)) return; const y = 250 + i * 185; kotakBulat(x, 30, y, w - 60, 160, 28, '#ffffff'); ikonAplikasi(x, 50, y + 20, 120, c); kotakBulat(x, 200, y + 58, 120, 40, 14, GRIS); kotakBulat(x, 350, y + 40, 200, 80, 24, HIJAU); tulis(x, 'Update', 450, y + 82, 46, '#ffffff'); });
  } else if (s.k === 'otomatis') {
    tulis(x, 'Pengaturan', w / 2, 150, 70, TINTA); kotakBulat(x, 30, 260, w - 60, 330, 32, '#ffffff'); tulis(x, 'Update otomatis', w / 2, 345, 58, TINTA, 'center', 900, w - 90); kotakBulat(x, 185, 420, 230, 120, 60, s.p ? HIJAU : GRIS); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(245 + 110 * (s.p ?? 0), 480, 46, 0, 7); x.fill();
    kotakBulat(x, 30, 640, w - 60, 200, 32, '#ffffff'); tulis(x, 'Baterai', 70, 742, 54, ABU, 'left', 800); tulis(x, 'mengisi', w - 70, 742, 56, HIJAU, 'right'); kotakBulat(x, 30, 880, w - 60, 200, 32, '#ffffff'); tulis(x, 'WiFi', 70, 982, 54, ABU, 'left', 800); tulis(x, 'tersambung', w - 70, 982, 56, HIJAU, 'right');
  } else { tulis(x, 'HP lama', w / 2, 200, 70, ABU); tulis(x, '!', w / 2, 450, 300, MERAH); tulis(x, 'Tidak ada lagi', w / 2, 720, 66, TINTA, 'center', 900, w - 50); tulis(x, 'update', w / 2, 805, 66, TINTA); tulis(x, 'keamanan', w / 2, 890, 66, TINTA); }
}, awal, o);
/** Denah rumah untuk dibandingkan. keadaan: 1 = baris pintu disorot. */
const denah = (judul, pintu, warna) => papanUbah(2.75, 2.9, (x, a, b, s) => {
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); kotakBulat(x, 0, 0, a, 110, 16, warna); tulis(x, judul, a / 2, 60, 64, '#ffffff');
  [['Atap', 'merah'], ['Jendela', 'dua'], ['Keran', 'satu'], ['Pintu', pintu]].forEach(([p, q], i) => { const y = 135 + i * 108, on = s && i === 3; kotakBulat(x, 20, y, a - 40, 94, 16, on ? '#ffe08a' : '#eef2fb'); tulis(x, p, 42, y + 50, 48, on ? TINTA : ABU, 'left', 800); tulis(x, q, a - 42, y + 50, 48, on ? MERAH : TINTA, 'right', 900, a - 260); });
}, 0);
/** Komputer berwajah; keadaan layar 0 biasa, 1 terkunci, 2 aman. */
function komputer() {
  const g = grup(kotak(2.5, 1.75, 0.18, '#2a3963', [0, 1.75, 0], 0.12), kotak(0.3, 0.55, 0.2, '#8a96b8', [0, 0.65, 0], 0.05), kotak(1.2, 0.14, 0.7, '#8a96b8', [0, 0.36, 0.1], 0.06)), m = wajah(0.42, 0.16, 0.13, 1.85, TINTA), b = buatGembok(); b.position.set(0, 1.75, 0.3);
  const k = kanvas(460, 310, (x, a, h, s) => { kotakBulat(x, 0, 0, a, h, 18, s === 1 ? '#d43a30' : s === 2 ? '#bff0d3' : '#cfe9ff'); if (s === 1) tulis(x, 'BAYAR DULU!', a / 2, 270, 52, '#ffffff', 'center', 900, a - 30); });
  g.add(layar(2.3, 1.55, k.tex, [0, 1.75, 0.1]), m, b);
  g.userData.atur = (t, s = 0) => { k.ulang(s); m.visible = s !== 1; b.visible = s === 1; m.userData.atur(t, [0, 0.1], 0); g.rotation.z = s === 1 ? Math.sin(t * 22) * 0.008 : 0; }; g.userData.atur(0); return g;
}
/** Program jahat: bola merah berduri. */
function virus() {
  const g = grup(bola(0.95, '#d43a30', [0, 0, 0], 32)), m = wajah(0.34, 0.17, 0.93, 0.12, TINTA);
  for (let i = 0; i < 16; i++) { const y = 1 - ((i + 0.5) / 16) * 2, r = Math.sqrt(1 - y * y), f = i * 2.4, d = new THREE.Vector3(Math.cos(f) * r, y, Math.sin(f) * r); if (d.z > 0.72) continue; const o = tabung(0.02, 0.2, 0.55, '#8f1f1a', d.clone().multiplyScalar(1.08).toArray(), 10); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); g.add(o); }
  const al = [-1, 1].map((s) => { const o = kotak(0.42, 0.1, 0.08, TINTA, [s * 0.36, 0.42, 0.88], 0.03); o.rotation.z = s * 0.45; return o; }); g.add(m, ...al);
  g.userData.atur = (t) => { m.userData.atur(t, [-0.3, 0], 0); g.rotation.z = Math.sin(t * 3) * 0.12; }; g.userData.atur(0); return g;
}
const kalender = (bulan, warna) => papanUbah(2.3, 2.1, (x, a, b) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); kotakBulat(x, 0, 0, a, 130, 16, warna); tulis(x, '2017', a / 2, 70, 74, '#ffffff'); tulis(x, bulan, a / 2, 275, 120, TINTA, 'center', 900, a - 40); }, 0);
function rumahSakit() { return grup(kotak(3.3, 2.7, 1.5, '#ffffff', [0, 1.35, 0], 0.12), kotak(3.5, 0.2, 1.7, '#8fd0ff', [0, 2.75, 0], 0.06), kotak(1.1, 1.1, 0.12, '#e2574c', [0, 3.35, 0.4], 0.12), kotak(0.7, 0.22, 0.08, '#ffffff', [0, 3.35, 0.5], 0.03), kotak(0.22, 0.7, 0.08, '#ffffff', [0, 3.35, 0.5], 0.03), kotak(0.85, 1.05, 0.08, '#8fd0ff', [0, 0.55, 0.76], 0.05), ...[-1.1, -0.4, 0.4, 1.1].map((x) => kotak(0.44, 0.5, 0.06, '#bfe3ff', [x, 1.95, 0.76], 0.05)), ...[-1.1, 1.1].map((x) => kotak(0.44, 0.5, 0.06, '#bfe3ff', [x, 1.0, 0.76], 0.05))); }
/** Kumbang kecil: bug yang ikut masuk. */
function kumbang() { const m = wajah(0.16, 0.09, 0.42, 0.05, '#ffffff'), g = grup(bola(0.48, '#6b4fd0', [0, 0, 0], 24), kotak(0.05, 0.6, 0.05, '#43259b', [0, 0.28, 0.2], 0.02), m); for (const s of [-1, 1]) for (const y of [-0.22, 0, 0.22]) { const o = kotak(0.42, 0.07, 0.07, TINTA, [s * 0.56, y, 0], 0.02); o.rotation.z = s * y * 1.6; g.add(o); } g.userData.atur = (t) => { m.userData.atur(t, [0, 0], 0); g.rotation.z = Math.sin(t * 7) * 0.12; }; return g; }
const catatan = (baris, warna) => papanUbah(4.0, 2.7, (x, a, b, s) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); kotakBulat(x, 0, 0, a, 125, 16, warna); tulis(x, 'Yang baru di versi ini', a / 2, 68, 60, '#ffffff', 'center', 900, a - 40); baris.forEach((q, i) => { const y = 155 + i * 125, on = s && i === 1; kotakBulat(x, 28, y, a - 56, 105, 18, on ? '#ffd9d3' : '#eef2fb'); tulis(x, q, 56, y + 55, 58, on ? MERAH : TINTA, 'left', 900, a - 120); }); }, 0);
const gambarFoto = (w) => grup(kotak(0.95, 0.8, 0.09, '#ffffff', [0, 0, 0], 0.05), kotak(0.79, 0.62, 0.03, w, [0, 0.02, 0.05], 0.03), bola(0.1, KUNING, [0.22, 0.15, 0.06], 12));
const kartu = (a, w) => papan(1.75, 1.75, [[a, 0.4, '#ffffff']], { warna: w, r: 0.2 });
const jendelaWeb = () => papanUbah(3.7, 2.6, (x, a, b) => { x.fillStyle = '#eef2fb'; x.fillRect(0, 0, a, b); kotakBulat(x, 0, 0, a, 80, 12, GRIS); ['#e2574c', '#ffcf3f', '#2fbf7f'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(44 + i * 48, 40, 15, 0, 7); x.fill(); }); kotakBulat(x, 70, 120, a - 140, 360, 26, '#ffffff'); tulis(x, 'HP kamu bahaya!', a / 2, 200, 66, MERAH, 'center', 900, a - 190); tulis(x, 'Update sekarang juga', a / 2, 285, 48, TINTA, 'center', 800, a - 190); kotakBulat(x, 200, 345, a - 400, 100, 26, MERAH); tulis(x, 'UNDUH', a / 2, 398, 60, '#ffffff'); }, 0);
const toko = () => papanUbah(2.5, 2.6, (x, a, b) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); kotakBulat(x, 0, 0, a, 110, 14, HIJAU); tulis(x, 'Toko resmi', a / 2, 60, 62, '#ffffff', 'center', 900, a - 30); [JINGGA, UNGU, BIRU].forEach((c, i) => { ikonAplikasi(x, 30, 135 + i * 128, 105, c); kotakBulat(x, 200, 150 + i * 128, 250, 76, 22, '#d5f5e4'); tulis(x, 'Update', 325, 190 + i * 128, 46, HIJAU); }); }, 0);

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung(LATAR.ungu), orang = tokoh(), H = ponsel({ k: 'minta' }), P = kardus(), ty = label('?', 0.8, MERAH, 0.52), lg = label('lagi?!', 1.7, MERAH, 0.42);
  scene.add(orang, H, P, ty, lg);
  const s1 = K.S(1), s2 = K.S(2), pr = K.W(0, 'Perasaan') - 0.1, nt = K.W(1, 'Nanti') - 0.1, dan = K.W(2, 'Dan') - 0.1, judul = K.E(2) + 0.1;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul - 0.2, 0.5)), g = halus(maju(t, s2 - 0.2, 0.5)), kes = t > pr && t < s1;
    taruh(orang, [-4.3, 0, 0.6], 0.92, 0.12); orang.userData.atur(t, { kiri: kes ? 'atas' : 'turun', kanan: kes ? 'atas' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: kes ? 1 : 0, senyum: t > judul });
    taruh(H, [campur(1.3, 4.4, g), 2.55 + goyang(t, 0, 0.04), 0], campur(1.0, 0.66, g) * hadir(t, 0.2) * (1 - j), -0.12); H.rotation.z = t < s1 ? Math.sin(t * 30) * 0.02 * jepit(1 - (t % 1.6)) : 0; H.userData.layar({ k: 'minta', p: t > nt && t < s2 + 0.4 ? 1 : 0 });
    taruh(lg, [3.6, 3.6 + goyang(t, 1), 0.4], hadir(t, pr, s1)); taruh(P, [campur(0.8, 1.55, j), 0.2, 0.4], campur(1.45, 0.95, j) * hadir(t, s2)); P.userData.atur(t, { buka: 0.3 * halus(maju(t, dan, 0.5)) + 0.08 * Math.sin(t * 9) * (t > dan ? 1 : 0), lihat: [-0.4, 0.2], cemas: 0 }); taruh(ty, [0.8, 4.35 + goyang(t, 2), 0.4], hadir(t, s2 + 0.7, judul));
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
    O.lencana('Minta update lagi', LX, LY, hadir(t, 0.6, s1 - 0.1)); O.lencana('Tombol favorit semua orang', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Apa isi paketnya?', LX, LY, hadir(t, s2 + 0.3, dan - 0.1)); O.lencana('Kalau ditunda terus?', LX, LY, hadir(t, dan, judul - 0.1));
    if (t > judul) O.judulBesar(['Kenapa harus', 'sering update?'], 'DAN KENAPA JANGAN "NANTI SAJA"', 1190, 270, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. isi ----------
function isi(K) {
  const scene = panggung(LATAR.isi), orang = tokoh(), R = rumah({ nama: 'APLIKASI' }), P = kardus(), T = tukang(), L = [label('1. Fitur baru', 2.8, UNGU, 0.38), label('2. Perbaikan', 2.8, BIRU, 0.38), label('3. Tambalan keamanan', 3.6, MERAH, 0.36)], X = silang(), ct = centang();
  scene.add(orang, R, P, T, ...L, X, ct);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), up = K.W(0, 'Update') - 0.1, jn = K.W(1, 'jendela') - 0.1, ca = K.W(1, 'cat') - 0.1, kr = K.W(2, 'keran') - 0.1, bt = K.W(2, 'dibetulkan') - 0.1, pt = K.W(3, 'pintu') - 0.1, ak = K.E(3) - 0.3;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > pt ? 0.7 : 0 });
    taruh(R, [0.35, 0.25, 0], 1.12 * hadir(t, K.mulai + 0.1)); R.userData.atur(t, { jendela: hadir(t, jn), cat: halus(maju(t, ca, 0.7)), keran: hadir(t, s2 + 0.1), bocor: t > kr && t < bt + 0.2 ? 1 : 0, rusak: halus(maju(t, pt, 0.4)) * (1 - halus(maju(t, ak + 0.2, 0.4))), tambal: hadir(t, ak + 0.4), cemas: (t > kr && t < bt) || (t > pt && t < ak) ? 1 : 0, lihat: [0.5, 0] });
    const m = halus(maju(t, up, 0.9)); taruh(P, [campur(6.6, 3.7, m), 0.1, 0.9], 0.68 * hadir(t, up)); P.userData.atur(t, { jalan: m > 0 && m < 1 ? 1 : 0, buka: halus(maju(t, s1 - 0.1, 0.5)), lihat: [-0.5, 0.1] }); taruh(T, [campur(7.2, 4.95, m), 0, -0.2], 0.72 * hadir(t, up), -0.35); T.userData.atur(t, { jalan: m > 0 && m < 1 ? 1 : 0, kiri: 'jelas', senyum: true, lihat: [-0.5, 0] });
    [[s1, s2], [s2, s3], [s3, 1e9]].forEach(([a, b], i) => { const p = lompat([3.25, 1.6, 0.9], [i === 2 ? 3.45 : 3.6, 3.95, 0.5], 0.7, keluar(maju(t, a, 0.6))); taruh(L[i], [p[0], p[1] + goyang(t, i, 0.03), p[2]], 0.9 * hadir(t, a, b)); });
    taruh(X, [0.35, 1.05, 1.5], 0.7 * hadir(t, pt + 0.5, ak)); taruh(ct, [1.35, 1.9, 1.4], 0.6 * (hadir(t, bt, s3) + hadir(t, ak + 0.6)));
    kamBiasa(c, t, K);
    O.lencana('Aplikasi = rumah', LX, LY, hadir(t, K.S(0) + 0.2, up - 0.1)); O.lencana('Update = paket dari tukang', LX, LY, hadir(t, up, s1 - 0.1)); O.lencana('Yang paling penting', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 2. sering ----------
function sering(K) {
  const scene = panggung(LATAR.sering), orang = tokoh(), B = kardus('SEKALIGUS'), X = silang(), R = rumah(), H = ponsel({ k: 'daftar' }), S = server('SERVER'), V = kumbang(), l3 = [label('sistem baru', 2.1, BIRU, 0.32), label('server berubah', 2.5, UNGU, 0.32), label('celah baru', 2.0, MERAH, 0.32)];
  const E = [1, 2, 3, 4].map((i) => kardus(`8.${i}`, i === 3 ? '#f0826f' : '#dba463')), V2 = kumbang(), kt = label('Ketemu! Di versi 8.3', 3.7, MERAH, 0.38), R1 = rumah(), Pt = grup(kotak(0.95, 1.6, 0.14, '#a8713a', [0, 0, 0], 0.06), bola(0.09, KUNING, [0.32, 0, 0.1], 12), taruh(buatGembok(), [0, 0, 0.14], 0.7)), a1 = label('seluruh rumah', 2.7, ABU, 0.34), a2 = label('yang berubah saja', 3.2, HIJAU, 0.34), ct = centang();
  scene.add(orang, B, X, R, H, S, V, ...l3, ...E, V2, kt, R1, Pt, a1, a2, ct);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ka = K.W(0, 'Karena') - 0.1, w = [K.S(1), K.W(1, 'Server') - 0.1, K.W(1, 'Celah') - 0.1], km = K.W(2, 'penyebabnya') - 0.1, bg = K.W(3, 'bagian') - 0.1, bk = K.W(3, 'bukan') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t < ka ? 'pikir' : 'tunjuk' });
    taruh(B, [1.5, 0.15, 0.2], 1.9 * hadir(t, K.mulai + 0.1, ka)); B.userData.atur(t, { cemas: t > K.S(0) + 2 ? 1 : 0, lihat: [-0.4, 0.2] }); taruh(X, [1.5, 2.3, 1.9], 1.5 * hadir(t, ka - 0.7, ka));
    const g = halus(maju(t, w[0] - 0.3, 0.5)); taruh(R, [1.4, 0.2, -0.3], campur(1.15, 0.92, g) * hadir(t, ka, s2)); R.userData.atur(t, { cemas: t > w[2] ? 1 : 0, rusak: t > w[2] ? 1 : 0, lihat: [Math.sin(t * 2) * 0.7, 0.2] });
    taruh(H, [-1.35, 2.35 + goyang(t), 0.3], 0.66 * hadir(t, w[0], s2), 0.15); H.userData.layar({ k: 'daftar', n: 5 }); taruh(S, [4.3, 0.35, 0], 0.74 * hadir(t, w[1], s2), -0.2); S.userData.atur(t, { sibuk: 0.7 }); taruh(V, [1.4, 3.95 + goyang(t, 1), 0.6], 0.95 * hadir(t, w[2], s2)); V.userData.atur(t);
    [[-1.35, 4.25], [4.2, 3.85], [2.95, 4.45]].forEach(([x, y], i) => taruh(l3[i], [x, y + goyang(t, i, 0.03), 0.6], [0.85, 0.85, 0.8][i] * hadir(t, w[i] + 0.15, s2)));
    E.forEach((o, i) => { const on = i === 2 && t > km; taruh(o, [-1.5 + i * 1.95, 1.25 + (on ? 0.35 * hadir(t, km) : 0), 0], (on ? 1.02 : 0.92) * hadir(t, s2 + i * 0.22, s3)); o.userData.atur(t + i, { cemas: i === 2 && t > K.W(2, 'Kalau') ? 1 : 0, lihat: [on ? 0 : t > km ? (i < 2 ? 0.7 : -0.7) : 0, 0] }); }); taruh(V2, [2.4, 3.72 + goyang(t, 2), 0.4], 0.8 * hadir(t, km, s3)); V2.userData.atur(t); taruh(kt, [1.4, 0.72, 1.3], 0.9 * hadir(t, km + 0.2, s3));
    taruh(R1, [-0.6, 0.95, 0], 0.98 * hadir(t, s3, 1e9)); R1.userData.atur(t, { cemas: t > bk ? 1 : 0, lihat: [0.6, 0] }); taruh(a1, [-0.6, 0.72, 1.2], 0.85 * hadir(t, s3 + 0.5)); taruh(Pt, [3.4, 2.65 + goyang(t, 1), 0.3], 1.15 * hadir(t, bg)); Pt.rotation.y = Math.sin(t * 1.5) * 0.3; taruh(a2, [3.35, 0.72, 1.2], 0.85 * hadir(t, bg + 0.2)); taruh(ct, [4.35, 3.7, 0.6], 0.62 * hadir(t, bk));
    kamBiasa(c, t, K);
    O.lencana('Sekali saja, langsung lengkap?', LX, LY, hadir(t, K.S(0) + 0.2, ka - 0.1)); O.lencana('Dunianya terus berubah', LX, LY, hadir(t, ka, s2 - 0.1)); O.lencana('Kecil = gampang diperiksa', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Unduhan lebih hemat', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 3. bocor ----------
function bocor(K) {
  const scene = panggung(LATAR.bocor), orang = tokoh(), M = maling(), P = kardus(), D = [denah('Versi lama', 'tanpa kunci', ABU), denah('Versi baru', 'dikunci', BIRU)], kc = grup(cincin(0.62, 0.11, TINTA, [0, 0, 0]), taruh(kotak(0.2, 0.9, 0.2, '#e2574c', [0, 0, 0], 0.08), [0.66, -0.72, 0])), bd = label('Ini bedanya!', 2.9, MERAH, 0.42), R1 = rumah({ warna: '#dff5e6', atap: '#2fa66f' }), R2 = rumah(), a1 = label('sudah update', 2.5, HIJAU, 0.34), a2 = label('belum update', 2.5, MERAH, 0.34), ct = centang(); kc.children[1].rotation.z = 0.76;
  scene.add(orang, M, P, ...D, kc, bd, R1, R2, a1, a2, ct);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), bg = K.W(0, 'Begitu') - 0.1, ml = K.W(0, 'maling') - 0.1, bm = K.W(1, 'Bagian') - 0.1, bl = K.W(3, 'Rumah yang belum') - 0.1, tk = K.W(3, 'titik') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: (t > ml && t < s1) || t > s2 ? 0.8 : 0 });
    taruh(P, [0.3, 0.3, 0.3], 1.35 * hadir(t, K.S(0) + 0.3, s1)); P.userData.atur(t, { buka: halus(maju(t, bg, 0.6)), lihat: [0.6, 0.2], cemas: t > ml ? 1 : 0 });
    // Maling mengintip paket, membaca denah, lalu mendatangi rumah yang belum di-update.
    const a = keluar(maju(t, ml, 0.7)), z = halus(maju(t, tk, 0.9)); let p = [campur(6.8, 3.3, a), 0, 0.2], s = 0.98 * hadir(t, ml, s3);
    if (t > s1 - 0.1) { p = [campur(3.3, 4.5, halus(maju(t, s1 - 0.1, 0.5))), 0, 0.8]; s = campur(0.98, 0.66, halus(maju(t, s1 - 0.1, 0.5))) * hadir(t, ml, s3 - 0.05); } if (t > s3) { p = [campur(6.8, 4.5, z), 0, 0.9]; s = 0.62 * hadir(t, tk); }
    taruh(M, p, s, -0.35); M.userData.atur(t, { kiri: t > s2 && t < s3 ? 'atas' : t > s3 ? [0.35, 1.35, 0.1, 0] : 'jelas', kanan: t > s2 && t < s3 ? 'atas' : 'jelas', jalan: (a > 0 && a < 1) || (z > 0 && z < 1) ? 1 : 0, lihat: [-0.8, t > s1 && t < s3 ? 0.4 : 0], senyum: true });
    D.forEach((o, i) => { taruh(o, [[-1.05, 2.1][i], 3.05 + goyang(t, i, 0.03), 0], hadir(t, s1 + i * 0.35, s3)); o.userData.layar(t > s2 - 0.05 ? 1 : 0); });
    const q = maju(t, bm, s2 - bm); taruh(kc, [campur(-1.05, 2.1, 0.5 - 0.5 * Math.cos(q * Math.PI * 3)), campur(3.7, 2.05, halus(q)), 0.7], 0.85 * hadir(t, s1 + 0.8, s2 + 0.1)); taruh(bd, [0.5, 0.95, 0.8], hadir(t, s2, s3));
    taruh(R1, [-0.85, 0.75, 0], 0.95 * hadir(t, s3)); R1.userData.atur(t, { tambal: hadir(t, s3 + 0.9), lihat: [0.5, 0] }); taruh(a1, [-0.85, 4.35, 0.4], 0.85 * hadir(t, s3 + 0.3)); taruh(ct, [0.55, 3.55, 0.8], 0.55 * hadir(t, s3 + 1.1));
    taruh(R2, [2.5, 0.75, 0], 0.95 * hadir(t, bl)); R2.userData.atur(t, { rusak: 1, cemas: 1, lihat: [0.6, 0] }); taruh(a2, [2.5, 4.35, 0.4], 0.85 * hadir(t, bl + 0.2));
    kamBiasa(c, t, K);
    O.lencana('Tambalan dirilis', LX, LY, hadir(t, bg, ml - 0.1)); O.lencana('Maling ikut mempelajari', LX, LY, hadir(t, ml, s1 - 0.1)); O.lencana('Lama vs baru', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Letak celahnya ketahuan', LX, LY, hadir(t, s2, s3 - 0.1)); O.lencana('Titik lemahnya ketahuan', LX, LY, hadir(t, tk));
  } };
}

// ---------- 4. balapan ----------
function balapan(K) {
  const scene = panggung(LATAR.balapan), orang = tokoh(), P = kardus('KAMU'), M = maling(), R = rumah(), l2 = label('maling', 1.5, MERAH, 0.32), B = [['1 hari', 12, '#e2574c'], ['1 minggu', 29, '#e8912a'], ['1 bulan', 56, '#6b4fd0']];
  const lint = [0.95, -0.45].map((z) => kotak(5.6, 0.05, 1.0, '#8fdcae', [0.4, 0.03, z], 0.02)), D = papanUbah(6.1, 3.35, (x, a, b, s) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); tulis(x, 'Diserang seberapa cepat setelah tambalan keluar?', a / 2, 62, 54, TINTA, 'center', 900, a - 60);
    B.forEach(([q, v, w], i) => { const y = 130 + i * 150, k = s[i]; tulis(x, q, 40, y + 58, 62, TINTA, 'left', 900, 260); kotakBulat(x, 320, y + 10, a - 540, 96, 22, '#eef2fb'); if (k > 0.01) { kotakBulat(x, 320, y + 10, Math.max(30, ((a - 540) * v * k) / 100), 96, 20, w); tulis(x, `${Math.round(v * k)}%`, a - 40, y + 60, 78, w, 'right'); } });
    tulis(x, 'Sumber: Mandiant (Google), celah tahun 2023', a / 2, b - 42, 38, ABU, 'center', 700);
  }, [0, 0, 0]), bk = label('Sebulan itu lama!', 3.7, MERAH, 0.42);
  scene.add(orang, P, M, R, l2, ...lint, D, bk);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ml = K.W(0, 'atau') - 0.1, lb = K.W(2, 'lebih') - 0.1, dj = K.W(3, 'Jadi') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > lb ? 0.6 : 0 });
    const ada = hadir(t, K.mulai + 0.1, s1), q = maju(t, K.S(0) + 0.2, s1 - K.S(0) - 0.4), a = campur(-1.0, 1.6, q) + Math.sin(t * 1.9) * 0.75, b = campur(-1.0, 1.6, q) - Math.sin(t * 1.9) * 0.75;
    lint.forEach((o) => (o.visible = ada > 0.01)); taruh(R, [4.5, 0.2, -0.4], 0.95 * ada, -0.35); R.userData.atur(t, { rusak: 1, cemas: 1, lihat: [-0.8, 0] });
    taruh(M, [b, 1.15, -0.9], 0.68 * ada, 0.6); M.userData.atur(t, { jalan: 1, lihat: [0.6, 0], senyum: true }); taruh(P, [a, 0.1, 1.0], 0.78 * ada, 0.35); P.userData.atur(t, { jalan: 1, lihat: [0.7, 0] });
    lint[1].position.set(0.4, 1.12, -0.9); taruh(l2, [b, 4.35, -0.5], 0.9 * hadir(t, ml, s1));
    taruh(D, [1.35, 2.85 + goyang(t, 0, 0.02), 0], 0.98 * hadir(t, s1)); const n = (a0) => +halus(maju(t, a0, 1.0)).toFixed(2); D.userData.layar([n(K.W(3, '12') - 0.1), n(K.W(3, '12') + 0.9), n(lb)]);
    taruh(bk, [1.35, 0.72, 0.9], 0.9 * hadir(t, dj));
    kamBiasa(c, t, K);
    O.lencana('Siapa duluan?', LX, LY, hadir(t, K.S(0) + 0.2, s1 - 0.1)); O.lencana('Hasil penelitian', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Lebih dari separuh', LX, LY, hadir(t, lb, s3 - 0.1)); O.lencana('Ada yang cuma sehari', LX, LY, hadir(t, s3 + 0.1));
  } };
}

// ---------- 5. wannacry ----------
function wannacry(K) {
  const scene = panggung(LATAR.wannacry), orang = tokoh(), k1 = kalender('Maret', BIRU), k2 = kalender('Mei', MERAH), C = komputer(), P = kardus('TAMBALAN'), V = virus(), nv = label('WannaCry', 2.4, MERAH, 0.42), N = Array.from({ length: 15 }, () => komputer()), RS = rumahSakit(), bt = label('Operasi dibatalkan', 3.8, MERAH, 0.42), tl = kotak(4.4, 0.14, 0.14, TINTA, [0, 0, 0], 0.05), db = label('2 bulan', 1.9, UNGU, 0.44), l1 = label('tambalan tersedia', 3.0, HIJAU, 0.34), l2 = label('serangan', 1.9, MERAH, 0.34);
  scene.add(orang, k1, k2, C, P, V, nv, ...N, RS, bt, tl, db, l1, l2);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), mr = K.W(0, 'Maret') - 0.1, tb = K.W(0, 'tambalan') - 0.1, mu = K.W(1, 'muncul') - 0.1, kn = K.W(1, 'mengunci') - 0.1, op = K.W(3, 'membatalkan') - 0.1, sd = K.W(4, 'tambalannya') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > kn && t < s4 ? 0.9 : 0 });
    const z = t > s4 - 0.1; taruh(k1, z ? [-0.95, 3.45 + goyang(t), 0] : [-0.9, 3.3 + goyang(t), 0], z ? hadir(t, s4) : hadir(t, mr, s1)); taruh(k2, z ? [3.7, 3.45 + goyang(t, 1), 0] : [-0.9, 3.3 + goyang(t), 0], z ? hadir(t, s4 + 0.2) : hadir(t, s1, s2));
    taruh(C, [2.6, 0.45, 0], 1.35 * hadir(t, K.mulai + 0.1, s2)); C.userData.atur(t, t > kn ? 1 : 0); taruh(P, [-0.9, 0.2, 0.6], 0.88 * hadir(t, tb, s1)); P.userData.atur(t, { lihat: [0.6, 0] });
    const m = keluar(maju(t, mu, 0.7)); taruh(V, [campur(-3, -0.9, m), 1.15 + goyang(t, 0, 0.1), 0.9], 0.72 * hadir(t, mu, s2)); V.userData.atur(t); taruh(nv, [2.6, 4.45 + goyang(t, 2, 0.03), 0.4], hadir(t, K.W(1, 'WannaCry') - 0.1, s2));
    const kena = Math.floor((t - s2 - 0.3) / 0.16); N.forEach((o, i) => { taruh(o, [-1.75 + (i % 5) * 1.55, 0.35 + Math.floor(i / 5) * 1.05, 0.5 - Math.floor(i / 5) * 0.3], 0.52 * hadir(t, s2 + (i % 5) * 0.04, s3)); o.userData.atur(t + i, (i * 7) % 15 < kena ? 1 : 0); });
    taruh(RS, [1.5, 0.3, 0], 1.05 * hadir(t, s3, s4)); taruh(bt, [1.5, 0.95, 1.4], 0.98 * hadir(t, op, s4));
    taruh(tl, [1.4, 1.75, 0], hadir(t, s4 + 0.2)); taruh(db, [1.4, 3.2 + goyang(t, 2), 0.3], hadir(t, K.W(4, 'dua') - 0.1)); taruh(l1, [-0.75, 1.75, 0.3], 0.92 * hadir(t, sd)); taruh(l2, [3.7, 1.75, 0.3], hadir(t, s4 + 0.4));
    kamBiasa(c, t, K);
    O.lencana('Tambalannya keluar', LX, LY, hadir(t, tb, s1 - 0.1)); O.lencana('Dua bulan kemudian', LX, LY, hadir(t, s1 + 0.1, kn - 0.1)); O.lencana('Dikunci, lalu minta tebusan', LX, LY, hadir(t, kn, s2 - 0.1)); O.lencana('200.000+ komputer', LX, 215, hadir(t, s2 + 0.2, s3 - 0.1), 'sekitar 150 negara, Mei 2017'); O.lencana('Rumah sakit ikut kena', LX, LY, hadir(t, s3 + 0.2, s4 - 0.1)); O.lencana('Padahal sudah ada', LX, LY, hadir(t, sd));
  } };
}

// ---------- 6. tunda ----------
function tunda(K) {
  const scene = panggung(LATAR.tunda), orang = tokoh(), P = kardus(), V = kumbang(), bg = label('bug baru', 1.9, UNGU, 0.38), c1 = catatan(['Tampilan lebih segar', 'Stiker baru'], BIRU), c2 = catatan(['Tampilan lebih segar', 'Perbaikan keamanan'], MERAH), bo = label('Boleh menunggu', 3.2, HIJAU, 0.4), ps = label('Pasang sekarang!', 3.6, MERAH, 0.42), R = rumah(), H = ponsel({ k: 'minta' }), kt = grup(kotak(2.3, 1.5, 1.2, '#4a90e2', [0, 0.75, 0], 0.14), taruh(label('CADANGAN', 2.0, TINTA, 0.32), [0, 0.42, 0.64])), mk = wajah(0.36, 0.15, 0.62, 1.05, TINTA), F = ['#8fd0ff', '#9fe3a4', '#ffb8cf', '#ffd76a'].map(gambarFoto), pn = papan(1.0, 0.7, [['Halo!', 0.3, '#ffffff']], { warna: JINGGA }); kt.add(mk);
  scene.add(orang, P, V, bg, c1, c2, bo, ps, R, H, kt, ...F, pn);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ka = K.W(0, 'Kadang') - 0.1, mn = K.W(1, 'menunggu') - 0.1, km = K.W(2, 'menyebut') - 0.1, jg = K.W(2, 'jangan') - 0.1, cd = K.W(3, 'cadangkan') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > ka && t < s1 ? 0.8 : 0, senyum: t > s3 });
    taruh(P, [1.3, 0.2, 0.2], 1.45 * hadir(t, K.mulai + 0.1, s1)); P.userData.atur(t, { buka: 0.75 * halus(maju(t, ka - 0.2, 0.4)), cemas: t > ka ? 1 : 0, lihat: [0, 0.6] }); const p = lompat([1.3, 2.4, 0.2], [4.35, 2.9, 0.9], 1.4, keluar(maju(t, ka, 0.8))); taruh(V, p, 1.15 * hadir(t, ka, s1)); V.userData.atur(t); taruh(bg, [4.3, 3.9, 1.0], hadir(t, ka + 0.5, s1));
    taruh(c1, [1.3, 3.05 + goyang(t, 0, 0.03), 0], hadir(t, s1, s2)); taruh(bo, [1.3, 1.05, 0.5], hadir(t, mn, s2));
    taruh(c2, [0.4, 3.05 + goyang(t, 0, 0.03), 0], hadir(t, s2, s3)); c2.userData.layar(t > km ? 1 : 0); taruh(ps, [0.4, 1.05, 0.5], hadir(t, jg, s3)); taruh(R, [4.2, 0.6, 0.2], 0.8 * hadir(t, s2 + 0.3, s3), -0.25); R.userData.atur(t, { rusak: 1 - halus(maju(t, jg + 0.3, 0.4)), tambal: hadir(t, jg + 0.4), cemas: t < jg + 0.3 ? 1 : 0, lihat: [-0.5, 0] });
    taruh(H, [-0.9, 2.65 + goyang(t), 0], 0.88 * hadir(t, s3), 0.15); taruh(kt, [3.4, 0.75, 0.2], 1.15 * hadir(t, s3 + 0.2)); mk.userData.atur(t, [-0.5, 0.4]); [...F, pn].forEach((o, i) => { const q = t < cd ? 0 : ((t - cd) * 0.42 + 1 - i / 5) % 1, on = t - cd > i / 5 / 0.42 - 0.01 || q > 0; const r = lompat([-0.7, 2.9, 0.4], [3.4, 2.5, 0.35], 1.4, q); taruh(o, r, t > cd && on ? 0.9 * Math.min(1, q * 7, (1 - q) * 7) : 0); });
    kamBiasa(c, t, K);
    O.lencana('Update juga bisa bermasalah', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Cuma tampilan baru?', LX, LY, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('Menyebut keamanan?', LX, LY, hadir(t, s2 + 0.3, s3 - 0.1)); O.lencana('Cadangkan data dulu', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 7. cara ----------
function cara(K) {
  const scene = panggung(LATAR.cara), no = ['1', '2', '3', '4'].map((q) => label(q, 0.85, '#4a6410', 0.56)), orang = tokoh(), H = ponsel({ k: 'otomatis' }), cs = grup(kotak(1.0, 1.2, 0.5, '#ffffff', [0, 0, 0], 0.14), kotak(0.1, 0.35, 0.12, '#8a96b8', [-0.2, 0.72, 0], 0.03), kotak(0.1, 0.35, 0.12, '#8a96b8', [0.2, 0.72, 0], 0.03), taruh(label('CAS', 0.8, HIJAU, 0.26), [0, 0, 0.28])), wf = grup(...[0.35, 0.7, 1.05].map((r) => { const o = cincin(r, 0.1, BIRU, [0, 0, 0], Math.PI / 2); o.rotation.z = Math.PI / 4; return o; }), bola(0.14, BIRU, [0, 0, 0], 16));
  const A = [kartu('Sistem', BIRU), kartu('Browser', JINGGA), kartu('Bank', HIJAU)], ju = label('dahulukan', 2.3, UNGU, 0.4), W = jendelaWeb(), X = silang(), T = toko(), ct = centang(), jb = label('Jebakan!', 2.2, MERAH, 0.42), U = ponsel({ k: 'usang' }, { warna: '#7a86a8' }), bk = grup(kotak(2.2, 1.4, 0.14, HIJAU, [0, 0, 0], 0.12), kotak(0.42, 0.34, 0.06, KUNING, [-0.65, 0.12, 0.08], 0.05), taruh(label('BANK', 1.0, '#1a5c3f', 0.28), [0.45, 0.35, 0.06]), kotak(1.6, 0.1, 0.03, '#bff0d3', [0, -0.35, 0.08], 0.02)), X2 = silang();
  scene.add(orang, ...no, H, cs, wf, ...A, ju, W, X, T, ct, jb, U, bk, X2);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), nt = K.W(0, 'nyalakan') - 0.1, cc = K.W(0, 'di-cas') - 0.1, wi = K.W(0, 'WiFi') - 0.2, w = ['Sistem', 'browser', 'aplikasi'].map((q) => K.W(1, q) - 0.1), pp = K.W(2, 'Pop-up') - 0.1, jj = K.W(2, 'jebakan') - 0.2, bn = K.W(3, 'jangan') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > jj && t < s3 ? 0.8 : 0, senyum: t < s2 });
    no.forEach((o, i) => taruh(o, [-2.2, 4.35 + goyang(t), 0.5], 0.9 * hadir(t, [K.S(0), s1, s2, s3][i] - 0.05, [s1, s2, s3, 1e9][i])));
    taruh(H, [0.9, 2.55 + goyang(t, 0, 0.03), 0], hadir(t, K.mulai + 0.1, s1)); H.userData.layar({ k: 'otomatis', p: +halus(maju(t, nt + 0.2, 0.35)).toFixed(2) }); taruh(cs, [3.6, 1.7 + goyang(t, 1), 0.2], 1.1 * hadir(t, cc, s1)); taruh(wf, [3.6, 3.3 + goyang(t, 2), 0.2], hadir(t, wi, s1));
    A.forEach((o, i) => taruh(o, [-0.75 + i * 2.2, 2.75 + goyang(t, i), 0], 1.08 * hadir(t, w[i], s2))); taruh(ju, [1.45, 1.05, 0.5], hadir(t, w[2] + 0.4, s2));
    const g = halus(maju(t, pp - 0.2, 0.5)); taruh(T, [campur(1.4, -0.55, g), 2.95 + goyang(t, 0, 0.03), 0], campur(1.12, 0.92, g) * hadir(t, s2, s3)); taruh(ct, [campur(3.1, 0.55, g), 1.75, 0.7], 0.62 * hadir(t, s2 + 1.6, s3));
    taruh(W, [3.05, 2.95 + goyang(t, 1, 0.03), 0.1], hadir(t, pp, s3)); W.rotation.z = t > jj ? Math.sin(t * 24) * 0.02 : 0; taruh(jb, [3.05, 1.0, 0.6], hadir(t, jj, s3)); taruh(X, [4.7, 4.1, 0.7], 0.7 * hadir(t, jj + 0.2, s3));
    taruh(U, [-0.1, 2.55 + goyang(t), 0], hadir(t, s3), 0.12); taruh(bk, [3.2, 2.7 + goyang(t, 1), 0.2], 1.15 * hadir(t, bn - 0.4)); taruh(X2, [3.2, 2.7, 0.8], 1.2 * hadir(t, bn + 0.5));
    kamBiasa(c, t, K);
    O.lencana('Nyalakan update otomatis', LX, LY, hadir(t, nt, s1 - 0.1)); O.lencana('Dahulukan yang penting', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Hanya dari tempat resmi', LX, LY, hadir(t, s2 + 0.2, pp - 0.1)); O.lencana('Hati-hati pop-up', LX, LY, hadir(t, pp, s3 - 0.1)); O.lencana('HP tanpa update keamanan', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 8. penutup ----------
function penutup(K) {
  const scene = panggung(LATAR.ungu), orang = tokoh(), R = rumah({ nama: 'APLIKASI' }), T = tukang(), P = kardus(), nn = label('Nanti saja', 2.9, '#ffffff', 0.5, TINTA), M = maling(), H = ponsel({ k: 'daftar' }), ty = label('Ada berapa?', 2.7, JINGGA, 0.42);
  scene.add(orang, R, T, P, nn, M, H, ty);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tk = K.W(0, 'tukang') - 0.1, pr = K.W(1, 'pintu') - 0.1, ad = K.W(2, 'Ada') - 0.1, akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5)), m = keluar(maju(t, tk, 0.8));
    taruh(orang, [campur(-4.3, -3.6, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    const baik = halus(maju(t, tk + 0.8, 0.4)), sm = t < s1 - 0.1; taruh(R, [d ? 1.0 : 0.6, 0.25, 0], campur(1.15, 0.8, z) * (hadir(t, K.mulai + 0.1, s2) + hadir(t, s3 - 0.1))); R.userData.atur(t, { rusak: sm ? 1 - baik : d ? 0 : hadir(t, pr - 0.3), tambal: sm ? hadir(t, tk + 1.0) : d ? 1 : 0, cemas: sm ? (baik > 0.5 ? 0 : 1) : d ? 0 : 1, lihat: [0.5, 0], jendela: 1 });
    taruh(T, [d ? 3.9 : campur(6.8, 3.4, m), 0, 0.5], campur(0.85, 0.72, z) * (hadir(t, tk, s1) + hadir(t, s3)), -0.35); T.userData.atur(t, { jalan: m > 0 && m < 1 ? 1 : 0, kiri: d ? 'turun' : [0.35, 1.35, 0.1, 0], kanan: d ? dadah(t + 0.3) : 'turun', lihat: [d ? 0 : -0.7, 0], senyum: true });
    taruh(P, [-1.5, 0.1, 1.0], 0.62 * hadir(t, K.S(0) + 0.3, s1)); P.userData.atur(t, { lihat: [0.6, 0.2] }); taruh(nn, [3.7, 4.35 + goyang(t), 0.3], 0.85 * hadir(t, s1, s2)); taruh(M, [campur(6.8, 3.9, keluar(maju(t, pr, 0.8))), 0, 0.4], 0.8 * hadir(t, pr, s2), -0.4); M.userData.atur(t, { kiri: 'jelas', kanan: 'jelas', lihat: [-0.8, 0], senyum: true });
    taruh(H, [0.8, 2.6 + goyang(t), 0], hadir(t, s2, s3)); H.userData.layar({ k: 'daftar', n: Math.max(0, Math.min(5, Math.floor((t - s2) / 0.35))) }); taruh(ty, [3.5, 3.2 + goyang(t, 1), 0.3], hadir(t, ad, s3));
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Bukan cuma tampilan', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Pintunya masih rusak', LX, LY, hadir(t, pr, s2 - 0.1)); O.lencana('Tulis di komentar, ya', LX, LY, hadir(t, ad + 0.6, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung(LATAR.isi), orang = tokoh(), R = rumah(), M = maling(); scene.add(orang, R, M);
  taruh(orang, [-4.0, -0.98, 0.4], 1.08, 0.25); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'atas', bicara: 0.6, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(R, [0.75, -0.75, 0], 1.0); R.userData.atur(0.6, { rusak: 1, cemas: 1, lihat: [0.6, 0] }); taruh(M, [4.0, -0.95, 0.4], 0.95, -0.35); M.userData.atur(1, { kiri: [0.35, 1.35, 0.1, 0], kanan: 'jelas', lihat: [-0.8, 0], senyum: true });
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['UPDATE DITUNDA?', 'MALING SENANG'], 'KENAPA JANGAN "NANTI SAJA"'); } };
}

export const BAB = { pembuka, isi, sering, bocor, balapan, wannacry, tunda, cara, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], isi: ['#ffdf8f', '#7a4a00'], sering: ['#a9d3f5', '#134a7c'], bocor: ['#ffc3a6', '#8a3300'], balapan: ['#a4ecbf', '#14603a'], wannacry: ['#ffb9d2', '#8f1f4b'], tunda: ['#9fe3e6', '#0f5a60'], cara: ['#d3ec9a', '#4a6410'], penutup: ['#c9c0fb', '#43259b'] };
