// Tujuh bab "Cloud itu sebenarnya di mana?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  TINTA, acak, bahan, bola, buatGembok, campur, centang, cincin, grup, hadir, halus, hp, jepit, kanvas, keluar, kotak, kotakBulat, kunci,
  layar, lompat, maju, panggung, papan, pipa, rak, server, silang, tabung, taruh, tokoh, tulis,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', TERANG = '#2fbf7f';
const kam = (c, p, l) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.06) => Math.sin(t * 1.8 + i * 1.7) * k;

// ---------- foto dan layar HP ----------
function pemandangan(x, a, b, w, h) {
  x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
  x.fillStyle = '#8fd8f5'; x.fillRect(a, b, w, h);
  x.fillStyle = '#ffd45e'; x.beginPath(); x.arc(a + w * 0.77, b + h * 0.25, w * 0.11, 0, 7); x.fill();
  x.fillStyle = '#3aa7d8'; x.fillRect(a, b + h * 0.55, w, h * 0.25);
  x.fillStyle = '#59c98f'; x.beginPath(); x.moveTo(a, b + h * 0.58); x.lineTo(a + w * 0.28, b + h * 0.22); x.lineTo(a + w * 0.56, b + h * 0.58); x.fill();
  x.fillStyle = '#f7dfa0'; x.beginPath(); x.ellipse(a + w * 0.45, b + h * 1.02, w * 0.8, h * 0.28, 0, 0, 7); x.fill();
  x.restore();
}
function layarHp(x, w, h, s) {
  const dasar = (q) => { x.fillStyle = q; x.fillRect(0, 0, w, h); };
  if (s.jenis === 'cadang') {
    dasar('#eef3fb'); tulis(x, 'Foto', 46, 170, 72, TINTA, 'left');
    pemandangan(x, 40, 250, w - 80, 480);
    tulis(x, s.p >= 1 ? 'Tersimpan di cloud' : 'Mencadangkan...', w / 2, 840, 52, s.p >= 1 ? HIJAU : TINTA);
    kotakBulat(x, 60, 910, w - 120, 36, 18, '#cfd8ea'); kotakBulat(x, 60, 910, Math.max(36, (w - 120) * s.p), 36, 18, TERANG);
  } else if (s.jenis === 'hapus') {
    dasar('#eef3fb'); tulis(x, 'Foto', 46, 170, 72, TINTA, 'left');
    if (s.h) { x.setLineDash([22, 16]); x.lineWidth = 6; x.strokeStyle = '#a9b4cc'; x.strokeRect(40, 250, w - 80, 480); x.setLineDash([]); tulis(x, 'Terhapus', w / 2, 490, 60, '#6b7690'); } else pemandangan(x, 40, 250, w - 80, 480);
    kotakBulat(x, 90, 880, w - 180, 130, 65, s.h ? '#8a96b8' : '#d8453a'); tulis(x, 'Hapus', w / 2, 947, 58, '#ffffff');
  } else if (s.jenis === 'kode') {
    dasar('#eef3fb'); tulis(x, 'Verifikasi', w / 2, 220, 68, TINTA); tulis(x, 'dua langkah', w / 2, 300, 68, TINTA);
    ['Password', 'Kode'].forEach((q, i) => { const y = 420 + i * 260, j = s.n > i; kotakBulat(x, 40, y, w - 80, 210, 34, j ? '#d5f3e2' : '#ffffff'); tulis(x, `${i + 1}. ${q}`, 80, y + 72, 52, TINTA, 'left'); tulis(x, j ? 'Cocok' : 'Menunggu', 80, y + 146, 44, j ? HIJAU : '#6b7690', 'left', 800); });
    kotakBulat(x, 80, 1000, w - 160, 120, 60, s.n > 1 ? '#1f9d63' : '#8a96b8'); tulis(x, 'Masuk', w / 2, 1062, 54, '#ffffff');
  }
}
/** Foto liburan: tokoh kecil bermata yang diikuti sepanjang video. */
function foto() {
  const k = kanvas(320, 270, (x, w, h) => pemandangan(x, 0, 0, w, h));
  const badan = grup(kotak(1.3, 1.5, 0.16, '#ffffff', [0, 0, 0], 0.06), layar(1.1, 0.93, k.tex, [0, 0.16, 0.087]));
  const mata = [-0.2, 0.2].map((x) => { const m = grup(bola(0.085, '#20222b', [0, 0, 0], 14), bola(0.03, '#ffffff', [-0.025, 0.03, 0.07], 8)); m.scale.z = 0.4; m.position.set(x, -0.47, 0.09); badan.add(m); return m; });
  const mulut = cincin(0.06, 0.018, '#20222b', [0, -0.53, 0.09], Math.PI); mulut.rotation.z = Math.PI; badan.add(mulut);
  const kaki = [-0.25, 0.25].map((x) => { const q = grup(kotak(0.14, 0.3, 0.16, '#d9772b', [0, -0.13, 0], 0.05)); q.position.set(x, 0.27, 0); return q; });
  badan.position.y = 1.0;
  const g = grup(badan, ...kaki);
  g.userData.atur = (t, { jalan = 0, cemas = 0 } = {}) => {
    badan.position.y = 1.0 + jalan * Math.abs(Math.sin(t * 11)) * 0.1; badan.rotation.z = jalan * Math.sin(t * 11) * 0.06;
    kaki.forEach((q, i) => { q.rotation.x = jalan * Math.sin(t * 11 + i * Math.PI) * 0.8; });
    mata.forEach((m) => { m.scale.y = (t + 0.9) % 3.1 < 0.12 ? 0.12 : 1; }); mulut.rotation.z = cemas ? 0 : Math.PI; mulut.position.y = cemas ? -0.59 : -0.53;
  };
  return g;
}

// ---------- properti ----------
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
function awan(mukaAda = true) {
  const w = bahan('#ffffff', { roughness: 0.9 });
  const g = grup(bola(0.95, w, [0, 0.25, 0]), bola(0.7, w, [-0.95, -0.05, 0]), bola(0.75, w, [0.95, 0, 0]), bola(0.5, w, [-1.55, -0.25, 0]), bola(0.52, w, [1.6, -0.22, 0]), kotak(3.1, 0.7, 0.9, w, [0, -0.4, 0], 0.34));
  if (mukaAda) { for (const x of [-0.3, 0.3]) { const m = grup(bola(0.12, '#20222b', [0, 0, 0], 16), bola(0.042, '#ffffff', [-0.035, 0.045, 0.1], 8)); m.scale.z = 0.4; m.position.set(x, 0.18, 0.93); g.add(m); } const b = cincin(0.1, 0.028, '#20222b', [0, 0.05, 0.98], Math.PI); b.rotation.z = Math.PI; g.add(b); }
  return g;
}
function kipas(warna = '#7cc6f5') {
  const baling = grup(...[0, 1, 2, 3].map((i) => { const a = kotak(0.3, 0.75, 0.07, warna, [0, 0.46, 0], 0.1); a.rotation.y = 0.45; const q = grup(a); q.rotation.z = (i * Math.PI) / 2; return q; }), bola(0.17, '#2a3963', [0, 0, 0.04], 16));
  baling.position.z = 0.24;
  const g = grup(kotak(2.2, 2.2, 0.36, '#ffffff', [0, 0, 0], 0.2), cincin(0.96, 0.09, '#2a3963', [0, 0, 0.2]), baling);
  g.userData.putar = (t) => { baling.rotation.z = -t * 9; };
  return g;
}
/** Gedung data center. atur(t): jendela lampu berkedip dan kipas atap berputar. */
function gedung(nama = 'DATA CENTER', warna = '#f4f7fd', aksen = BIRU) {
  const g = grup(kotak(5.0, 2.9, 2.2, warna, [0, 1.45, 0], 0.12), kotak(5.2, 0.24, 2.4, aksen, [0, 2.95, 0], 0.08), kotak(1.0, 1.35, 0.1, '#2a3963', [0, 0.68, 1.1], 0.06), kotak(0.05, 1.2, 0.05, '#7fc8ff', [0, 0.68, 1.16], 0.02));
  const lampu = [];
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const x = s * (1.05 + i * 0.82); g.add(kotak(0.68, 0.4, 0.06, '#24335c', [x, 0.5 + j * 0.52, 1.1], 0.05)); const l = kotak(0.44, 0.08, 0.04, '#5fe3a1', [x, 0.5 + j * 0.52, 1.15], 0.02); lampu.push(l); g.add(l); }
  if (nama) { const p = papan(3.3, 0.66, [[nama, 0.4, '#ffffff']], { warna: aksen, tebal: 0.14 }); p.position.set(0, 2.38, 1.16); g.add(p); }
  const ks = [-1.5, 0, 1.5].map((x) => { const k = grup(kotak(1.1, 0.5, 0.9, '#dfe5f2', [0, 0, 0], 0.08), cincin(0.28, 0.05, '#2a3963', [0, 0, 0.47])); k.position.set(x, 3.32, 0); const b = grup(kotak(0.46, 0.09, 0.04, '#2a3963', [0, 0, 0], 0.02), kotak(0.09, 0.46, 0.04, '#2a3963', [0, 0, 0], 0.02)); b.position.z = 0.48; k.add(b); g.add(k); return b; });
  const W = ['#5fe3a1', '#8fd0ff', '#ffd76a', '#42557f'];
  g.userData.atur = (t) => { lampu.forEach((l, i) => { l.material = bahan(W[Math.floor(acak(i + Math.floor(t * 3 + i * 0.37)) * 4)]); }); ks.forEach((b, i) => { b.rotation.z = t * 7 + i; }); };
  g.userData.atur(0);
  return g;
}
/** Disk penyimpan: kotak logam dengan piringan yang berputar. */
function disk(nama) {
  const jarum = kotak(0.1, 0.72, 0.06, '#2a3963', [0, 0.3, 0], 0.03), lengan = grup(jarum); lengan.position.set(0.52, -0.62, 0.3); lengan.rotation.z = 0.5;
  const p = tabung(0.72, 0.72, 0.08, '#dfe8f7', [0, 0.18, 0.2], 40); p.rotation.x = Math.PI / 2;
  const titik = grup(bola(0.06, '#8a96b8', [0.52, 0, 0], 10), bola(0.06, '#8a96b8', [-0.52, 0, 0], 10)); titik.position.set(0, 0.18, 0.25);
  const lampu = bola(0.1, TERANG, [-0.62, -0.92, 0.2], 14);
  const badan = kotak(1.8, 2.3, 0.36, '#5b78b8', [0, 0, 0], 0.14);
  const g = grup(badan, p, titik, bola(0.13, '#2a3963', [0, 0.18, 0.26], 14), lengan, lampu);
  if (nama) { const q = label(nama, 1.7, TINTA, 0.26); q.position.set(0, -1.5, 0.1); g.add(q); }
  g.userData.atur = (t, mati = 0) => { titik.rotation.z = mati ? 0 : t * 8; lengan.rotation.z = 0.5 + (mati ? 0 : Math.sin(t * 5) * 0.12); lampu.material = bahan(mati ? '#e2574c' : TERANG); badan.material = bahan(mati ? '#9aa3b5' : '#5b78b8'); };
  return g;
}
function menara() {
  const g = grup();
  for (const s of [-1, 1]) { const k = kotak(0.14, 3.7, 0.14, '#e2574c', [s * 0.36, 1.8, 0], 0.04); k.rotation.z = s * 0.17; g.add(k); }
  for (let i = 0; i < 4; i++) g.add(kotak(1.1 - i * 0.26, 0.1, 0.1, '#ffffff', [0, 0.6 + i * 0.8, 0], 0.03));
  g.add(kotak(0.28, 0.85, 0.24, '#ffffff', [-0.28, 3.6, 0.05], 0.06), kotak(0.28, 0.85, 0.24, '#ffffff', [0.28, 3.6, 0.05], 0.06), bola(0.12, '#ffcf3f', [0, 4.15, 0], 14));
  return g;
}
function gelombang(warna) {
  const B = Math.PI * 0.42, c = [0, 1, 2].map(() => { const a = cincin(1, 0.055, warna, [0, 0, 0], B); a.rotation.z = Math.PI / 2 - B / 2; a.castShadow = false; return a; }), g = grup(...c);
  g.userData.atur = (t, jauh = 1.1) => c.forEach((a, i) => { const k = (t * 0.7 + i / 3) % 1; a.scale.setScalar(0.2 + k * jauh); a.visible = k < 0.93; });
  return g;
}
function ikan(w) {
  const b = bola(0.3, w, [0, 0, 0], 18); b.scale.set(1.35, 0.85, 0.6);
  const e = kotak(0.3, 0.3, 0.1, w, [-0.48, 0, 0], 0.05); e.rotation.z = Math.PI / 4;
  return grup(b, e, bola(0.05, '#20222b', [0.24, 0.06, 0.15], 10));
}
function baterai() {
  const isi = [0, 1, 2].map((i) => kotak(1.0, 0.42, 0.06, TERANG, [0, 0.42 + i * 0.52, 0.48], 0.06));
  return grup(kotak(1.4, 1.95, 0.9, '#2a3963', [0, 0.98, 0], 0.16), kotak(0.55, 0.24, 0.45, '#ffcf3f', [0, 2.05, 0], 0.07), ...isi);
}
function genset() {
  const g = grup(kotak(2.5, 1.35, 1.1, '#ffb648', [0, 0.95, 0], 0.14), kotak(2.7, 0.24, 1.2, '#2a3963', [0, 0.18, 0], 0.06), kotak(0.18, 0.75, 0.18, '#5b6785', [0.9, 1.9, 0], 0.05));
  for (let i = 0; i < 4; i++) g.add(kotak(0.85, 0.09, 0.05, '#8a5a1b', [-0.6, 0.65 + i * 0.2, 0.56], 0.02));
  g.add(kotak(0.7, 0.55, 0.06, '#2a3963', [0.6, 1.0, 0.56], 0.05));
  const asap = [0, 1, 2].map(() => { const a = bola(0.2, bahan('#ffffff', { roughness: 1 }), [0, 0, 0], 14); a.castShadow = false; g.add(a); return a; });
  g.userData.atur = (t, hidup) => { asap.forEach((a, i) => { const k = (t * 0.8 + i / 3) % 1; taruh(a, [0.9 + k * 0.35, 2.35 + k * 1.0, 0], hidup ? Math.sin(k * Math.PI) * 0.9 : 0); }); g.rotation.z = hidup ? Math.sin(t * 45) * 0.006 : 0; };
  return g;
}
const orangLain = (jaket, rambut, rambut2, panjang) => tokoh({ jaket, rambut, rambut2, panjang, kacamata: false, kumis: false, celana: '#2b3046' });
function satpam() {
  const s = orangLain('#33437a', '#2b3046', '#394060');
  s.userData.kepala.add(kotak(2.1, 0.5, 1.72, '#1d2a4d', [0, 1.78, 0], 0.16), kotak(1.9, 0.12, 0.7, '#101a33', [0, 1.56, 1.0], 0.05), kotak(0.34, 0.3, 0.08, '#ffcf3f', [0, 1.84, 0.87], 0.05), kotak(1.7, 0.6, 1.4, '#1d2a4d', [0, 2.16, -0.04], 0.2));
  return s;
}

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), aw = awan(), f = foto(), x3 = silang(), gd = gedung(), pin = grup(bola(0.42, '#e2574c', [0, 0.55, 0]), tabung(0.3, 0.02, 0.75, '#e2574c', [0, 0.05, 0]), bola(0.17, '#ffffff', [0, 0.6, 0.32], 14)), sp = satpam();
  const temanFoto = [foto(), foto()];
  scene.add(orang, aw, f, x3, gd, pin, sp, ...temanFoto);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [campur(-3.3, -3.6, halus(maju(t, judul, 0.7))), 0, 0.3], 1);
    orang.userData.atur(t, { kanan: t < s1 ? 'tunjuk' : t < s2 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.6, t < s2 ? 0.7 : 0], senyum: t > s2, kejut: hadir(t, s2, s2 + 1) * 0.6 });
    const pergi = s2 + 0.75;
    taruh(aw, [1.9, 3.15 + goyang(t, 0, 0.12), 0], 1.12 * hadir(t, 0.1, pergi));
    const naik = maju(t, 1.0, 1.1), dekat = hadir(t, 0.35, pergi);
    taruh(f, lompat([-0.3, 0, 0.6], [1.0, 3.7 + goyang(t, 0, 0.12), 0.5], 0.6, halus(naik)), 0.72 * dekat + 1.05 * hadir(t, s3 - 0.05, judul + 0.1));
    if (t > s3 - 0.1) f.position.set(campur(-0.6, 1.9, halus(maju(t, s3, 2.2))), 0, 2.2);
    f.userData.atur(t, { jalan: t > s3 || t < 1.9 ? 1 : 0 });
    temanFoto.forEach((o, i) => { taruh(o, [2.2 + i * 1.05, 3.75 + goyang(t, i + 1, 0.12), 0.3], 0.55 * hadir(t, 1.9 + i * 0.25, pergi)); o.userData.atur(t + i); });
    taruh(x3, [1.9, 3.15, 1.6], 1.5 * hadir(t, s2, pergi));
    taruh(gd, [2.35, 0, -0.7], 0.98 * hadir(t, K.W(2, 'gedung') - 0.35, judul + 0.05), -0.08); gd.userData.atur(t);
    taruh(pin, [2.35, 4.0 + Math.abs(Math.sin(t * 3)) * 0.2, 0], 0.9 * hadir(t, K.W(2, 'alamat') - 0.1, judul + 0.05));
    taruh(sp, [4.15, 0, 1.0], 0.62 * hadir(t, K.W(2, 'satpam') - 0.2, judul + 0.05), -0.2); sp.userData.atur(t, { kiri: 'pinggang', kanan: 'pinggang', senyum: true, lihat: [-0.4, 0] });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0.1, 3, 12]], [s2, [0.1, 3, 11.8]], [s3, [0.2, 3, 11.8]], [judul, [0, 3.1, 11.8]], [judul + 3.5, [0, 3.1, 11.4]]]), [0, 2.45, 0]);
    if (t > judul) O.judulBesar(['Cloud itu', 'sebenarnya', 'di mana?'], 'IKUTI PERJALANAN SATU FOTO', 1210, 380, maju(t, judul + 0.05, 0.9), '#0f4f6e');
  } };
}

// ---------- 1. berangkat ----------
function jalan(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), h = hp(layarHp, { jenis: 'cadang', p: 0 }), asli = foto(), kirim = foto(), mn = menara(), gl = gelombang(TERANG), rt = grup(kotak(1.7, 0.6, 0.9, '#ffffff', [0, 0.4, 0], 0.16), ...[-0.6, 0.6].map((x) => kotak(0.1, 1.1, 0.1, '#2a3963', [x, 1.1, -0.2], 0.04)), ...[0, 1, 2].map((i) => kotak(0.16, 0.08, 0.04, TERANG, [-0.24 + i * 0.24, 0.4, 0.46], 0.02))), lw = label('WiFi', 1.1, BIRU, 0.28), lm = label('Menara seluler', 2.5, MERAH, 0.28);
  // penampang: daratan kiri dan kanan, laut di tengah, kabel di bawah semuanya
  const potong = grup(), air = kotak(6.3, 2.75, 1.5, bahan('#4db4e6', { transparent: true, opacity: 0.5, roughness: 0.2 }), [0, 1.78, 0], 0.05);
  air.castShadow = false;
  const JALUR = [[-5.6, 3.35, 0.95], [-4.6, 3.0, 0.95], [-3.9, 1.7, 0.95], [-2.8, 0.85, 0.95], [0, 0.72, 0.95], [2.8, 0.85, 0.95], [3.9, 1.7, 0.95], [4.6, 3.0, 0.95], [5.6, 3.35, 0.95]];
  const kabel = pipa(JALUR, 0.13, bahan('#2a3963'), 120);
  const lintas = kabel.geometry.parameters.path;
  const IK = ['#ffb648', '#f59ab5', '#ffe08a'], ikanIkan = IK.map(ikan), kapal = grup(kotak(1.5, 0.45, 0.7, '#e2574c', [0, 0, 0], 0.14), kotak(0.7, 0.4, 0.5, '#ffffff', [-0.15, 0.4, 0], 0.08), tabung(0.1, 0.1, 0.4, '#2a3963', [-0.15, 0.75, 0], 14));
  const dalam = Array.from({ length: 4 }, foto), pulau = [-1, 1].map((s) => grup(kotak(2.9, 3.3, 1.7, '#c99a6b', [s * 4.6, 1.65, 0], 0.16), kotak(2.95, 0.34, 1.75, '#7ed09b', [s * 4.6, 3.3, 0], 0.12)));
  const rumah = grup(kotak(0.95, 0.8, 0.8, '#fff3cf', [0, 0.4, 0], 0.06), (() => { const a = tabung(0.02, 0.78, 0.55, '#e2574c', [0, 1.05, 0], 4); a.rotation.y = Math.PI / 4; return a; })()), kecil = gedung('DATA CENTER');
  potong.add(...pulau, kotak(6.4, 0.5, 1.7, '#e8c98f', [0, 0.25, 0], 0.1), air, kabel, ...ikanIkan, kapal, ...dalam, taruh(rumah, [-4.7, 3.45, 0], 1), taruh(kecil, [4.65, 3.45, 0], 0.44));
  scene.add(orang, h, asli, kirim, mn, gl, rt, lw, lm, potong);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), salin = K.W(0, 'mengirim'), serat = K.W(1, 'masuk');
  const kb = pipa([[-0.2, 0.25, 0.8], [1.2, 0.12, 1.2], [3.4, 0.12, 1.3], [6.8, 0.12, 1.3]], 0.14, bahan('#ffb648')); scene.add(kb);
  return { scene, gambar(t, c, O) {
    const awal = t < s2 - 0.15;
    taruh(orang, [t < s1 - 0.1 ? -3.4 : -4.4, 0, 0.2], awal ? (t < s1 - 0.1 ? 1 : 0.88) : 0, 0.15);
    orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: true });
    taruh(h, [0.1, 2.45 + goyang(t), 0], 1.05 * hadir(t, s0 - 0.2, s1 - 0.05), 0.08); h.userData.layar({ jenis: 'cadang', p: +halus(maju(t, salin - 0.3, 2.2)).toFixed(2) });
    const k = halus(maju(t, salin, 1.0)); taruh(asli, lompat([0.6, 1.6, 0.6], [3.2, 0, 0.7], 0.9, k), 1.35 * k * hadir(t, salin, s1 - 0.05), -0.15); asli.userData.atur(t);
    // router dan menara, lalu kabel serat optik
    taruh(rt, [-1.5, 0, 0], 1.1 * hadir(t, K.W(1, 'WiFi') - 0.15, s2 - 0.15)); taruh(lw, [-1.5, 2.3, 0.2], hadir(t, K.W(1, 'WiFi'), s2 - 0.15));
    taruh(mn, [2.1, 0, -0.5], hadir(t, K.W(1, 'menara') - 0.15, s2 - 0.15)); taruh(gl, [2.1, 4.2, -0.4], hadir(t, K.W(1, 'menara') + 0.1, s2 - 0.15)); gl.userData.atur(t); taruh(lm, [2.1, 1.75, 0.3], hadir(t, K.W(1, 'menara'), s2 - 0.15));
    kb.visible = t > serat - 0.1 && awal; kb.position.y = -0.4 * (1 - halus(maju(t, serat - 0.1, 0.4)));
    const m = maju(t, serat, 2.4); taruh(kirim, m < 0.3 ? lompat([-1.5, 1.0, 0.9], [0.1, 0.18, 1.3], 0.9, m / 0.3) : [campur(0.1, 6.5, (m - 0.3) / 0.7), 0.18, 1.3], awal ? 0.8 * hadir(t, K.W(1, 'foto') - 0.2) : 0); kirim.userData.atur(t, { jalan: m > 0.3 ? 1 : 0 });
    // laut
    potong.visible = !awal; potong.scale.setScalar(campur(0.94, 1, keluar(maju(t, s2 - 0.15, 0.6))));
    dalam.forEach((o, i) => { const q = ((t - s2) * 0.16 + 0.12 + i * 0.25) % 1, p = lintas.getPointAt(jepit(q)); taruh(o, [p.x, p.y + 0.02, p.z + 0.12], 0.52 * jepit(Math.min(q, 1 - q) * 14)); o.userData.atur(t + i * 0.3, { jalan: 1 }); });
    ikanIkan.forEach((o, i) => { const s = i % 2 ? -1 : 1, q = ((t * 0.09 + i * 0.31) % 1) * 4.6 - 2.3; taruh(o, [s * q, 1.55 + i * 0.5 + goyang(t, i, 0.08), 0.85], 0.85); o.scale.x *= s; });
    taruh(kapal, [0.4 + Math.sin(t * 0.5) * 0.5, 3.35, 0], 1); kapal.rotation.z = Math.sin(t * 1.7) * 0.05;
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 11.8]], [s2 - 0.16, [0.1, 3, 11.7]], [s2 - 0.14, [0, 3.2, 14.2]], [K.selesai, [0, 3.0, 13.2]]]), kunci(t, [[s2 - 0.16, [0, 2.45, 0]], [s2 - 0.14, [0, 2.3, 0]]]));
    O.lencana('Yang dikirim salinannya', 1500, 190, hadir(t, K.W(0, 'salinannya'), s1 - 0.1)); O.lencana('Kabel serat optik', 960, 190, hadir(t, K.W(1, 'kabel'), s2 - 0.2));
    O.lencana('Kabel bawah laut', 960, 190, hadir(t, K.W(2, 'kabel'), s3 - 0.1)); O.lencana('Bukan ke langit', 960, 190, hadir(t, K.W(3, 'bukan'), K.W(3, 'tapi') - 0.05)); O.lencana('Bawah tanah dan bawah laut', 960, 190, hadir(t, K.W(3, 'tapi')));
  } };
}

// ---------- 2. data center ----------
function gedungBab(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), gd = gedung(), f = foto(), sv = server('SERVER', '#33437a'), raks = Array.from({ length: 10 }, rak), lp = raks.map((r) => { const l = [0, 1, 2, 3, 4, 5].map((j) => bola(0.05, '#5fe3a1', [0.45, 0.55 + j * 0.52, 0.6], 8)); r.add(...l); return l; });
  const bulan = grup(bola(0.6, '#ffe9a8', [0, 0, 0])), surya = grup(bola(0.6, '#ffc53d', [0, 0, 0]), ...Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2, q = kotak(0.13, 0.35, 0.13, '#ffc53d', [Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0], 0.05); q.rotation.z = a - Math.PI / 2; return q; }));
  bulan.add(bola(0.12, '#f0cf78', [-0.2, 0.15, 0.53], 12), bola(0.08, '#f0cf78', [0.2, -0.15, 0.55], 12));
  const h = hp(layarHp, { jenis: 'cadang', p: 1 }), kabel = pipa([[-0.9, 1.6, 0], [0.1, 0.9, 0.5], [1.2, 0.7, 0.5], [2.2, 1.3, 0]], 0.09, bahan('#2a3963')), kecil = foto(), milik = label('Punya orang lain', 2.7, BIRU, 0.28), pakai = label('Kamu yang pakai', 2.6, HIJAU, 0.28);
  const NG = [['Amerika Serikat', '#e2574c'], ['Singapura', '#d9772b'], ['Indonesia', HIJAU]], ng = NG.map(([, w]) => gedung('CLOUD', '#ffffff', w)), nl = NG.map(([q, w]) => label(q, 2.7, w, 0.32));
  const PR = [['Google', BIRU], ['Amazon', '#c2610c'], ['Microsoft', HIJAU]], pr = PR.map(([, w]) => gedung('CLOUD', '#ffffff', w)), pl = PR.map(([q, w]) => papan(2.7, 0.8, [[q, 0.46, '#ffffff']], { warna: w }));
  const tanya = NG.map(() => papan(0.95, 0.95, [['?', 0.62, '#43259b']], {})), jalanF = foto();
  scene.add(orang, gd, f, sv, ...raks, bulan, surya, h, kabel, kecil, milik, pakai, ...ng, ...nl, ...pr, ...pl, ...tanya, jalanF);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), s6 = K.S(6), siang = K.W(1, 'siang'), malam = K.W(1, 'malam');
  return { scene, gambar(t, c, O) {
    const dalam = t > s2 - 0.1 && t < s3 - 0.1;
    const adaO = t < s2 - 0.15 || dalam ? 1 : 0;
    taruh(orang, [dalam ? -3.75 : -4.2, 0, dalam ? 1.0 : 0.6], 0.85 * adaO, 0.2);
    orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0.2], senyum: true });
    taruh(gd, [1.4, 0, -0.8], 1.08 * hadir(t, s0 - 0.3, s2 - 0.1), -0.06); gd.userData.atur(t);
    const q = halus(maju(t, s0 + 0.1, 2.0)); taruh(f, [campur(-2.3, 1.35, q), 0, campur(2.2, 1.0, q)], campur(1.0, 0.75, q) * hadir(t, s0 - 0.3, s0 + 2.6)); f.userData.atur(t, { jalan: q < 1 ? 1 : 0 });
    taruh(surya, [-1.5, 4.95, -2], 0.8 * hadir(t, siang - 0.2, malam - 0.02)); surya.rotation.z = t * 0.5; taruh(bulan, [-1.5, 4.95, -2], 0.95 * hadir(t, malam - 0.05, s2 - 0.1));
    // lorong rak
    raks.forEach((r, i) => { const s = i % 2 ? 1 : -1, j = Math.floor(i / 2); taruh(r, [s * (2.85 - j * 0.12) + 1.25, 0, 0.3 - j * 1.55], dalam ? hadir(t, s2 - 0.1 + j * 0.08) : 0, -s * 0.75); lp[i].forEach((l, n) => { l.material = bahan(acak(i * 7 + n + Math.floor(t * 5 + n * 0.3)) < 0.6 ? '#5fe3a1' : '#42557f'); }); });
    taruh(sv, [1.25, 0, 0.2], (dalam ? 0.98 : 0) * hadir(t, K.W(2, 'server') - 0.2) + (t > s3 - 0.1 && t < s4 - 0.1 ? 0.98 * hadir(t, s3 - 0.1, s4 - 0.1) : 0)); if (!dalam) sv.position.x = 3.0; sv.userData.atur(t, { sibuk: 0.6, lihat: [dalam ? 0 : -0.7, 0] });
    // komputer orang lain lewat internet
    const p = hadir(t, s3 - 0.05, s4 - 0.1); taruh(h, [-1.9, 2.05 + goyang(t, 0, 0.03), 0], 0.82 * p, 0.1); h.userData.layar({ jenis: 'cadang', p: 1 }); kabel.visible = p > 0.5;
    const kk = (t * 0.55) % 1; taruh(kecil, campur([-0.7, 0.95, 0.8], [1.9, 0.95, 0.8], kk), p > 0.5 ? 0.55 * jepit(Math.min(kk, 1 - kk) * 8) : 0); kecil.userData.atur(t, { jalan: 1 });
    taruh(milik, [3.0, 4.35, 0.3], hadir(t, K.W(3, 'milik') - 0.1, s4 - 0.1)); taruh(pakai, [-1.9, 4.35, 0.3], hadir(t, s3 + 0.3, s4 - 0.1));
    // lokasi di beberapa negara
    const X = [-3.45, 0, 3.45], ada = hadir(t, s4 - 0.1, s5 - 0.1) + hadir(t, s6 - 0.05);
    ng.forEach((o, i) => { const ini = i === 2 && t < s5 ? hadir(t, K.W(4, 'Indonesia') - 0.1) : 0; taruh(o, [X[i], 0.7, -0.3], ada * (0.58 + 0.07 * ini)); o.userData.atur(t + i); taruh(nl[i], [X[i], 0.4, 0.9], ada); taruh(tanya[i], [X[i], 3.75 + Math.sin(t * 3 + i) * 0.1, 0], hadir(t, K.W(6, 'belum') + i * 0.12, K.W(6, 'Penyedia') + 0.4)); });
    pr.forEach((o, i) => { const w = K.W(5, PR[i][0]) - 0.15; taruh(o, [X[i], 0.7, -0.3], 0.6 * hadir(t, w, s6 - 0.1)); o.userData.atur(t + i); taruh(pl[i], [X[i], 0.45, 0.9], hadir(t, w, s6 - 0.1)); });
    const pg = K.W(6, 'Penyedia'), n = kunci(t, [[pg - 0.3, 0], [pg + 0.7, 1]]); taruh(jalanF, [campur(-1.6, -0.02, n), 2.75 + Math.sin(n * Math.PI) * 0.4, 0.5], 0.64 * hadir(t, pg - 0.3)); jalanF.userData.atur(t);
    kam(c, kunci(t, [[K.mulai, [0, 3.2, 13.4]], [s1, [0, 3.1, 12.4]], [s2 - 0.11, [0.1, 3, 11.8]], [s2 - 0.09, [0.5, 3.2, 12.6]], [s3 - 0.11, [0.5, 3, 11]], [s3 - 0.09, [0.3, 3, 12]], [s4 - 0.11, [0.3, 3, 11.5]], [s4 - 0.09, [0, 3, 12.6]], [K.selesai, [0, 3, 11.9]]]), kunci(t, [[s2 - 0.11, [0, 2.45, 0]], [s2 - 0.09, [0.4, 2.4, 0]], [s4 - 0.11, [0.4, 2.4, 0]], [s4 - 0.09, [0, 2.3, 0]]]));
    O.lencana('Ribuan komputer', 1130, 190, hadir(t, K.W(1, 'ribuan'), siang - 0.05)); O.lencana('Menyala 24 jam', 1130, 190, hadir(t, siang, s2 - 0.2));
    O.lencana('Ada di Indonesia juga', 960, 190, hadir(t, s5 + 0.1, s6 - 0.1)); O.lencana('Lokasi foto diatur penyedia layanan', 960, 190, hadir(t, pg + 0.2));
  } };
}

// ---------- 3. dijaga ketat ----------
function dijaga(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), gd = gedung(), sv = server('SERVER', '#33437a'), kp = [kipas(), kipas()], angin = Array.from({ length: 6 }, () => kotak(0.7, 0.07, 0.07, '#ffffff', [0, 0, 0], 0.03));
  const bt = baterai(), gn = genset(), sv2 = server('', '#33437a'), kb = pipa([[-0.8, 0.12, 0.9], [0.8, 0.12, 1.3], [2.6, 0.12, 1.3], [3.7, 0.12, 0.8]], 0.1, bahan('#2a3963')), petir = Array.from({ length: 3 }, () => bola(0.13, '#ffcf3f', [0, 0, 0], 12)), lb = label('Baterai', 1.5, HIJAU, 0.28), lg = label('Generator', 1.8, '#b45309', 0.28);
  const pintu = grup(kotak(3.2, 4.2, 0.4, '#8a96b8', [0, 2.1, -0.15], 0.1), kotak(2.5, 3.7, 0.3, '#33437a', [0, 1.85, 0.1], 0.08), kotak(0.09, 3.5, 0.06, '#7fc8ff', [0, 1.85, 0.27], 0.02)), gem = buatGembok(), sp = satpam(), kartu = papan(1.25, 0.8, [['AKSES', 0.27, '#ffffff'], ['Petugas', 0.17, '#dff1ff']], { warna: BIRU, tebal: 0.06 });
  const sidikTex = kanvas(300, 300, (x, w, h) => { kotakBulat(x, 0, 0, w, h, 50, '#101a33'); x.strokeStyle = '#5fe3a1'; x.lineWidth = 13; x.lineCap = 'round'; for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(150, 165, 18 + i * 22, 26 + i * 25, 0, Math.PI * (0.93 - i * 0.02), Math.PI * (2.2 - i * 0.05)); x.stroke(); } }), sidik = grup(kotak(1.4, 1.4, 0.2, '#ffffff', [0, 0, 0], 0.15), layar(1.12, 1.12, sidikTex.tex, [0, 0, 0.107]));
  const garis = kotak(1.1, 0.06, 0.05, '#ffcf3f', [0, 0, 0.14], 0.02); sidik.add(garis); const ya = centang();
  // 1,5 persen: tiga dari dua ratus lampu
  const G = 20, lampu = Array.from({ length: 200 }, (_, i) => bola(0.125, i < 3 ? '#e2574c' : '#ffffff', [0, 0, 0], 12)), steker = papan(5.6, 3.35, [['', 0.1]], { warna: '#5b6fa8', tebal: 0.2 });
  scene.add(orang, gd, sv, ...kp, ...angin, bt, gn, sv2, kb, ...petir, lb, lg, pintu, gem, sp, kartu, sidik, ya, steker, ...lampu);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), padam = K.W(2, 'padam'), hidup = K.W(2, 'mengambil'), dingin = K.W(1, 'suhunya');
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.0, 0, 0.5], 0.92, 0.2); orang.userData.atur(t, { kanan: t < s1 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0.1], senyum: true });
    taruh(gd, [1.5, 0, -0.6], 1.15 * hadir(t, s0 - 0.3, s1 - 0.05) + 1.15 * hadir(t, s4 - 0.05, s5 - 0.05), -0.06); gd.userData.atur(t);
    const a = hadir(t, s1, s2 - 0.05), pn = hadir(t, K.W(1, 'panas') - 0.4) * (1 - halus(maju(t, dingin, 1)));
    taruh(sv, [0.6, 0, 0], 0.94 * a); sv.userData.atur(t, { sibuk: 0.9, panas: jepit(pn), cemas: pn > 0.4 ? 1 : 0, lihat: [0.4, 0] });
    kp.forEach((k, i) => { taruh(k, [3.95, 1.35 + i * 2.35, 0], a, -0.5); k.userData.putar(t > dingin - 0.6 ? t : 0); });
    angin.forEach((o, i) => { const q = (t * 1.1 + i / 6) % 1; taruh(o, [campur(2.9, 1.5, q), 0.9 + i * 0.6, 1.0], t > dingin - 0.4 ? a * Math.sin(q * Math.PI) : 0); });
    // listrik padam lalu cadangan menyala
    const l = hadir(t, s2, s3 - 0.05), mati = t > padam && t < hidup, cad = t >= hidup;
    taruh(bt, [-1.3, 0, 0], 1.0 * hadir(t, K.W(2, 'baterai') - 0.15, s3 - 0.05)); taruh(lb, [-1.3, 2.75, 0.2], hadir(t, K.W(2, 'baterai'), s3 - 0.05));
    taruh(gn, [1.0, 0, 0], 0.85 * hadir(t, K.W(2, 'generator') - 0.15, s3 - 0.05)); gn.userData.atur(t, cad); taruh(lg, [0.7, 2.75, 0.2], hadir(t, K.W(2, 'generator'), s3 - 0.05));
    taruh(sv2, [3.9, 0, 0], 1.0 * l); sv2.userData.atur(t, { sibuk: 0.6, mati: mati ? 1 : 0, cemas: mati ? 1 : 0, lihat: [-0.6, 0] }); kb.visible = l > 0.5;
    petir.forEach((o, i) => { const q = (t * 0.9 + i / 3) % 1; taruh(o, [campur(-0.4, 3.4, q), 0.24, 1.25], cad && l > 0.5 ? 1 : 0); });
    // pintu berlapis
    const d = hadir(t, s3 - 0.05, s4 - 0.1), buka = halus(maju(t, K.W(3, 'sidik') + 0.25, 0.3)); taruh(pintu, [0.75, 0, -0.5], 0.92 * d); taruh(gem, [0.75, 2.0, 0.2], 1.25 * d * (1 - buka)); taruh(ya, [0.75, 2.1, 0.3], 1.15 * d * buka);
    taruh(sp, [4.3, 0, 0.4], 0.85 * d, -0.2); sp.userData.atur(t, { kiri: 'pinggang', kanan: 'pinggang', lihat: [-0.6, 0], senyum: true });
    taruh(kartu, [-1.9, 3.75 + goyang(t), 0.6], 1.15 * hadir(t, K.W(3, 'kartu') - 0.1, s4 - 0.1), 0.15); taruh(sidik, [2.75, 3.9 + goyang(t, 1), 0.5], 0.85 * hadir(t, K.W(3, 'biometrik') - 0.1, s4 - 0.1), -0.1); garis.position.y = Math.sin(t * 5) * 0.45;
    // 200 titik, 3 menyala merah
    const e = hadir(t, s5 - 0.05); taruh(steker, [1.35, 2.35, -0.2], e * 1.12); lampu.forEach((o, i) => { const merah = i < 3 && t > K.W(5, '1,5') - 0.1; o.material = bahan(merah ? '#ff5a4d' : '#dfe8ff'); taruh(o, [1.35 + ((i % G) - 9.5) * 0.295, 2.35 + (4.5 - Math.floor(i / G)) * 0.34, 0.0], e * (merah ? 1.25 + Math.sin(t * 6) * 0.12 : 0.85)); });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12]], [s2, [0, 3, 11.6]], [s3, [0, 3, 11.9]], [s4, [0, 3, 11.6]], [s5, [0, 3, 12.2]], [K.selesai, [0, 3, 11.6]]]), [0, 2.45, 0]);
    O.lencana('1. Pendingin', 1000, 190, hadir(t, s1 + 0.15, s2 - 0.1)); O.lencana(cad ? 'Server tetap menyala' : mati ? 'Listrik padam!' : '2. Listrik cadangan', 1000, 190, hadir(t, s2 + 0.15, s3 - 0.1)); O.lencana('3. Keamanan', 1000, 190, hadir(t, s3 + 0.15, s4 - 0.1));
    O.lencana('Sekitar 1,5% listrik dunia', 1180, 180, hadir(t, K.W(5, '1,5')), 'Sumber: IEA, tahun 2024');
  } };
}

// ---------- 4. kalau rusak ----------
function salinan(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), D = [0, 1, 2].map((i) => disk(`Disk ${i + 1}`)), F = [0, 1, 2].map(foto), gd = [gedung(''), gedung('', '#ffffff', '#d9772b')], gl = [label('Gedung A', 2.0, BIRU, 0.32), label('Gedung B', 2.0, '#b45309', 0.32)], x3 = silang(), h = hp(layarHp, { jenis: 'cadang', p: 1 }), lap = grup(kotak(3.3, 2.1, 0.16, '#2a3963', [0, 1.35, 0], 0.1), kotak(3.5, 0.14, 1.5, '#dfe5f2', [0, 0.1, 0.7], 0.06)), tanya = papan(1.2, 1.2, [['?', 0.8, MERAH]], {});
  const lk = kanvas(620, 380, (x, w, h2) => { pemandangan(x, 0, 0, w, h2); }); lap.add(layar(3.05, 1.87, lk.tex, [0, 1.35, 0.087]));
  scene.add(orang, ...D, ...F, ...gd, ...gl, x3, h, lap, tanya);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), beda = K.W(2, 'gedung'), gm = K.W(3, 'salinan');
  return { scene, gambar(t, c, O) {
    const kecil = halus(maju(t, beda - 0.25, 0.5)), akhir = s4 - 0.1;
    const adaO = campur(0.92, 0, kecil) + (t > akhir ? 0.92 * hadir(t, akhir) : 0);
    taruh(orang, [-4.0, 0, 0.5], adaO, 0.2); orang.userData.atur(t, { kanan: t < s1 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0.1], senyum: t > s1, kejut: t < s1 ? 0.7 : 0 });
    // satu disk dulu, lalu tiga; kemudian terbagi di dua gedung
    D.forEach((o, i) => {
      const m = i === 0 ? hadir(t, s0 - 0.2, akhir) : hadir(t, K.W(2, 'beberapa') + i * 0.25, akhir);
      const A = [i === 0 && t < s1 ? 1.2 : campur(1.2, -0.9 + i * 2.35, i === 0 ? halus(maju(t, s2, 0.6)) : 1), 1.92, 0.4], B = [[-3.55, -1.35, 2.45][i], 1.6, 1.6];
      const mati = (i === 0 && t > s3) || (t < s1 - 0.05 && t > K.W(0, 'rusak') - 0.1);
      taruh(o, campur(A, B, kecil), m * campur(0.86, 0.68, kecil)); o.userData.atur(t + i, mati ? 1 : 0); o.rotation.z = mati ? Math.sin(t * 30) * 0.012 : 0;
      const p = campur([A[0], 2.92, 0.6], [B[0], 2.4, 1.8], kecil), turun = i === 0 && t > s3 ? 1 - halus(maju(t, s3 + 0.2, 0.4)) : 1;
      const lompatan = i > 0 && t > gm ? Math.abs(Math.sin((t - gm) * 5)) * 0.12 : 0;
      taruh(F[i], [p[0], p[1] + lompatan, p[2]], (i === 0 ? hadir(t, s0, akhir) : hadir(t, K.W(2, 'beberapa') + 0.15 + i * 0.25, akhir)) * campur(0.75, 0.56, kecil) * turun); F[i].userData.atur(t + i * 0.8, { cemas: mati ? 1 : 0 });
    });
    gd.forEach((o, i) => { taruh(o, [[-2.45, 2.45][i], 0, -1.6], 0.98 * hadir(t, beda - 0.2 + i * 0.15, akhir)); taruh(gl[i], [[-2.45, 2.45][i], 3.95, -1], hadir(t, beda + i * 0.15, akhir)); o.userData.atur(t + i); });
    taruh(x3, campur([1.2, 1.92, 1], [-3.55, 1.6, 2.2], t > s2 ? 1 : 0), 0.85 * (hadir(t, K.W(0, 'rusak'), s1 - 0.05) + hadir(t, s3 + 0.1, akhir)));
    // HP hilang, foto tetap terbuka
    const n = K.W(4, 'fotonya'); taruh(h, [-0.7, 2.2 + goyang(t), 0], 0.88 * hadir(t, s4, K.W(4, 'hilang') + 0.45), 0.1); h.userData.layar({ jenis: 'cadang', p: 1 }); taruh(tanya, [-0.7, 2.4 + goyang(t), 0], hadir(t, K.W(4, 'hilang') + 0.35)); taruh(lap, [2.6, 0.3, 0], 1.2 * hadir(t, n - 0.3), -0.12);
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 11.9]], [beda - 0.3, [0, 3, 11.7]], [beda + 0.4, [0, 3, 12.6]], [akhir - 0.01, [0, 3, 12]], [akhir + 0.01, [0, 3, 12.4]], [K.selesai, [0, 3, 11.6]]]), [0, 2.4, 0]);
    O.lencana('Ada beberapa salinan', 1130, 180, hadir(t, K.W(2, 'beberapa') + 0.2, beda - 0.15)); O.lencana('Bahkan beda gedung', 960, 190, hadir(t, beda, s3 - 0.1)); O.lencana('Satu disk mati', 960, 190, hadir(t, s3 + 0.05, gm - 0.05)); O.lencana('Salinan lain menggantikan', 960, 190, hadir(t, gm, akhir - 0.05));
    O.lencana('Fotonya masih ada', 1130, 190, hadir(t, n));
  } };
}

// ---------- 5. tetap hati-hati ----------
function hati(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), aw = awan(false), tanda = papan(1.4, 1.4, [['!', 1.0, '#ffffff']], { warna: '#e2574c' }), h = hp(layarHp, { jenis: 'hapus', h: 0 }), f = foto(), maling = orangLain('#3a3f52', '#20222b', '#2b3046'), album = Array.from({ length: 6 }, foto), no = ['#ffd05c', '#7cc6f5'].map((w, i) => papan(1.7, 1.9, [[String(i + 1), 1.2]], { warna: w, tebal: 0.4 }));
  maling.userData.kepala.add(kotak(1.96, 0.5, 0.12, '#20222b', [0, 0.92, 0.72], 0.05), kotak(2.08, 0.6, 1.7, '#2b3046', [0, 1.75, 0], 0.2));
  // lubang mata pada topeng
  for (const x of [-0.44, 0.44]) maling.userData.kepala.add(kotak(0.4, 0.3, 0.05, '#ffffff', [x, 0.92, 0.78], 0.04), kotak(0.17, 0.22, 0.05, '#20222b', [x - 0.08, 0.92, 0.81], 0.03));
  const gem = buatGembok(), dk = disk(), rumah = grup(kotak(3.7, 2.7, 1.2, '#fff3cf', [0, 1.35, 0], 0.08), (() => { const a = tabung(0.02, 2.95, 1.35, '#e2574c', [0, 3.35, 0], 4); a.rotation.y = Math.PI / 4; a.scale.z = 0.45; return a; })()), pf = foto(), ld = label('Di rumah', 1.8, TINTA, 0.3), ya = centang(), aw2 = awan(), f2 = foto(), lc = label('Di cloud', 1.8, BIRU, 0.3);
  scene.add(orang, aw, tanda, h, f, maling, ...album, ...no, gem, dk, rumah, pf, ld, ya, aw2, f2, lc);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), hapus = K.W(1, 'hapus'), ikut = K.W(1, 'ikut');
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.0, 0, 0.5], 0.92, 0.2); orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0.2], senyum: t > s3, kejut: t < s3 ? 0.5 : 0 });
    const a = hadir(t, s0 - 0.2, s2 - 0.05), geser = halus(maju(t, s1 - 0.1, 0.5));
    taruh(aw, [campur(1.6, 3.3, geser), 3.1 + goyang(t, 0, 0.1), 0], campur(1.35, 1.05, geser) * a); taruh(tanda, [1.6, 3.0, 1.6], hadir(t, K.W(0, 'bukan') - 0.1, s1 - 0.1));
    taruh(h, [-0.7, 2.4 + goyang(t, 1), 0], hadir(t, s1, s2 - 0.05), 0.08); h.userData.layar({ jenis: 'hapus', h: t > hapus + 0.2 ? 1 : 0 });
    const pd = 1 - halus(maju(t, ikut, 0.7)); taruh(f, [3.3, 2.25 + goyang(t, 0, 0.1) , 1.15], 1.05 * hadir(t, s1 + 0.1) * pd * (t < s2 ? 1 : 0)); f.rotation.z = (1 - pd) * 2; f.userData.atur(t, { cemas: t > hapus ? 1 : 0 });
    // pencuri melihat semua foto
    const m = hadir(t, s2, s3 - 0.05); taruh(maling, [3.9, 0, 0.3], 0.95 * m, -0.3); maling.userData.atur(t, { kiri: 'tunjuk', lihat: [-0.7, 0], senyum: true }); album.forEach((o, i) => { taruh(o, [-1.6 + (i % 3) * 1.45, 0.55 + (1 - Math.floor(i / 3)) * 2.0, 0], 0.95 * hadir(t, K.W(2, 'pencurinya') - 0.2 + i * 0.1, s3 - 0.05)); o.userData.atur(t + i * 0.4, { cemas: 1 }); });
    no.forEach((o, i) => { taruh(o, [0.2 + i * 2.7, 2.4 + Math.sin(t * 3 + i) * 0.1, 0], hadir(t, s3 + i * 0.25, s4 - 0.1)); o.rotation.y = Math.sin(t * 1.6 + i) * 0.25; });
    if (t > s4 - 0.1 && t < s5) { taruh(h, [0.0, 2.4 + goyang(t, 1), 0], 1.05 * hadir(t, s4 - 0.05, s5 - 0.05), 0.08); h.userData.layar({ jenis: 'kode', n: t > K.W(4, 'langkah') + 0.35 ? 2 : t > K.W(4, 'dua') ? 1 : 0 }); }
    taruh(gem, [3.2, 2.3 + goyang(t), 0], 2.3 * hadir(t, K.W(4, 'verifikasi'), s5 - 0.05), -0.15);
    // salinan kedua di rumah
    const r = hadir(t, s5 - 0.05), hd = K.W(5, 'hard'); taruh(aw2, [-0.7, 3.6 + goyang(t, 0, 0.08), 0], 0.8 * r); taruh(f2, [-0.7, 1.35 + goyang(t, 0, 0.08), 0.6], 0.95 * r); f2.userData.atur(t); taruh(lc, [-0.7, 0.9, 0.7], r);
    taruh(rumah, [3.3, 0, -0.7], hadir(t, K.W(5, 'tempat') - 0.2)); taruh(dk, [2.65, 1.55, 0.4], 0.9 * hadir(t, hd - 0.15)); dk.userData.atur(t);
    const kk = halus(maju(t, hd, 0.8)); taruh(pf, lompat([-0.4, 1.4, 1.5], [4.1, 0.75, 1.5], 0.7, kk), 0.95 * hadir(t, hd - 0.1)); pf.userData.atur(t); taruh(ld, [3.4, 0.25, 0.9], hadir(t, hd)); taruh(ya, [4.75, 3.0, 0.8], 0.8 * hadir(t, K.W(5, 'rumah')));
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12]], [s2, [0, 3, 11.7]], [s3, [0, 3, 12]], [s4, [0, 3, 11.8]], [s5, [0, 3, 11.8]], [s5 + 0.5, [0, 3, 12.5]], [K.selesai, [0, 3, 12]]]), [0, 2.45, 0]);
    O.lencana('Di cloud ikut terhapus', 1480, 190, hadir(t, ikut - 0.1, s2 - 0.1)); O.lencana('Akun dicuri, semua terlihat', 1000, 170, hadir(t, K.W(2, 'pencurinya'), s3 - 0.1));
    O.lencana('1. Verifikasi dua langkah', 1510, 190, hadir(t, s4 + 0.1, s5 - 0.1)); O.lencana('2. Simpan juga di tempat lain', 1130, 170, hadir(t, s5 + 0.15));
  } };
}

// ---------- 6. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), aw = awan(), x3 = silang(), gd = gedung(), f = foto(), teman = orangLain('#d9772b', '#6b4a3a', '#8a6350', true);
  scene.add(orang, aw, x3, gd, f, teman);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const dadah = t > s3 - 0.1;
    taruh(orang, [campur(-3.8, -3.3, halus(maju(t, akhir, 0.7))), 0, 0.3], 1);
    orang.userData.atur(t, { kanan: dadah ? [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0] : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: dadah ? [0.1, 0] : [0.7, 0], senyum: true });
    taruh(aw, [1.8, 3.1 + goyang(t, 0, 0.1), 0], 1.25 * hadir(t, s0 - 0.2, s1 - 0.05)); taruh(x3, [1.8, 3.0, 1.7], 1.5 * hadir(t, K.W(0, 'bukan'), s1 - 0.05));
    taruh(gd, [1.9, 0, -0.7], 1.15 * hadir(t, s1 - 0.1, s2 - 0.05), -0.06); gd.userData.atur(t);
    taruh(teman, [3.7, 0, 0], 0.95 * hadir(t, s2 - 0.05, s3 - 0.05), -0.3); teman.userData.atur(t, { kiri: 'jelas', lihat: [-0.7, 0], senyum: true, kejut: t > K.W(2, 'sekarang') ? 0 : 0.4 });
    const g = halus(maju(t, akhir - 0.3, 0.4)); taruh(f, [t < s2 - 0.05 ? 1.85 : dadah ? 1.7 : 0.6, dadah ? Math.abs(Math.sin(t * 4)) * 0.25 : 0, 1.0], (dadah ? campur(1.6, 1.0, g) : 1.0) * (hadir(t, s1 + 0.5, s2 - 0.1) + hadir(t, s2) * (t > s2 - 0.05 ? 1 : 0))); f.userData.atur(t, { jalan: 0 });
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [s2, [0, 3, 11.8]], [s3, [0, 3, 11.8]], [K.selesai, [0, 3, 11]]]), [0, 2.4, 0]);
    O.lencana('Komputer sungguhan, lewat internet', 1180, 180, hadir(t, K.W(1, 'komputer'), s2 - 0.1));
    O.gelembung('Fotoku di mana?', teman, [0, 4.75, 0], hadir(t, K.W(2, 'tanya') - 0.1, K.W(2, 'sekarang') - 0.05), '#ffd45e'); O.gelembung('Di data center!', orang, [0, 4.75, 0], hadir(t, K.W(2, 'sekarang'), s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 330, maju(t, akhir, 0.8), '#8c1d45');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#8fd8f5', bawah: '#e3f6fd', tirai: '#62bfe6', lantai: '#bfe6f5' });
  const orang = tokoh(), gd = gedung(), f = foto();
  taruh(orang, [-3.7, -0.6, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'atas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(gd, [2.6, -0.35, -0.4], 0.82, -0.12); taruh(f, [0.0, 0.1, 1.0], 0.95, 0.15);
  scene.add(orang, gd, f);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['CLOUD ITU', 'DI MANA?'], 'BUKAN DI AWAN'); } };
}

export const BAB = { pembuka, jalan, gedung: gedungBab, dijaga, salinan, hati, penutup };
export const WARNA_BAB = { pembuka: ['#a9e0f5', '#0f4f6e'], jalan: ['#a4ecbf', '#14603a'], gedung: ['#cdbcf8', '#43259b'], dijaga: ['#ffe08a', '#7a4a00'], salinan: ['#a9e0f5', '#0f4f6e'], hati: ['#ffb9a3', '#8c2a12'], penutup: ['#ffc3d6', '#8c1d45'] };
