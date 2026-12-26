// Delapan bab "Apa yang terjadi saat kamu bayar pakai QRIS?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  TINTA, acak, bola, campur, centang, cincin, grup, hadir, halus, hp, jepit, kanvas, kotak, kotakBulat, kunci,
  layar, lompat, maju, panggung, papan, server, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', TERANG = '#2fbf7f', KUNING = '#ffcf3f', ORANYE = '#c2610c', ABU = '#5b6785';
const WARUNG = 'Bakso Pak Budi';
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.06) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
/** Gerak kamera pelan yang sama untuk bab biasa. */
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.2, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };

// ---------- gambar 2D ----------
/** Pola mirip kode QR. Isinya acak, sengaja tidak bisa dipindai. */
function qr(x, a, b, ukuran, warna = TINTA, benih = 1) {
  const n = 21, u = ukuran / n, sudut = [[0, 0], [n - 7, 0], [0, n - 7]];
  x.fillStyle = warna;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if (sudut.some(([p, q]) => i >= p - 1 && i < p + 8 && j >= q - 1 && j < q + 8)) continue;
    if (acak(i * 31 + j * 7 + benih * 101) > 0.5) x.fillRect(a + i * u, b + j * u, u + 0.6, u + 0.6);
  }
  for (const [p, q] of sudut) {
    kotakBulat(x, a + p * u, b + q * u, 7 * u, 7 * u, u, warna);
    kotakBulat(x, a + (p + 1) * u, b + (q + 1) * u, 5 * u, 5 * u, u * 0.6, '#ffffff');
    kotakBulat(x, a + (p + 2) * u, b + (q + 2) * u, 3 * u, 3 * u, u * 0.5, warna);
  }
}
function tandaCentang(x, a, b, r, warna = TERANG) {
  x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = warna; x.fill();
  x.strokeStyle = '#ffffff'; x.lineWidth = r * 0.24; x.lineCap = x.lineJoin = 'round';
  x.beginPath(); x.moveTo(a - r * 0.42, b + r * 0.02); x.lineTo(a - r * 0.1, b + r * 0.34); x.lineTo(a + r * 0.46, b - r * 0.32); x.stroke();
}

// ---------- layar HP ----------
function layarHp(x, w, h, s) {
  const W1 = s.warna ?? BIRU;
  const dasar = (q) => { x.fillStyle = q; x.fillRect(0, 0, w, h); };
  const kepala = (q) => { x.fillStyle = W1; x.fillRect(0, 0, w, 200); tulis(x, q, w / 2, 130, 62, '#ffffff', 'center', 900, w - 60); };
  if (s.jenis === 'scan') {
    dasar('#26304d'); tulis(x, 'Scan QRIS', w / 2, 150, 72, '#ffffff'); kotakBulat(x, 90, 330, 420, 420, 30, '#ffffff'); qr(x, 125, 365, 350);
    x.strokeStyle = KUNING; x.lineWidth = 16; x.lineCap = 'round';
    for (const [p, q, i, j] of [[50, 290, 1, 1], [550, 290, -1, 1], [50, 790, 1, -1], [550, 790, -1, -1]]) { x.beginPath(); x.moveTo(p + 90 * i, q); x.lineTo(p, q); x.lineTo(p, q + 90 * j); x.stroke(); }
    x.fillStyle = '#5fe3a1'; x.fillRect(70, 320 + s.y * 440, 460, 12);
  } else if (s.jenis === 'sukses' || s.jenis === 'masuk') {
    dasar('#eafaf1'); tandaCentang(x, w / 2, 400, 150);
    (s.jenis === 'sukses' ? ['Pembayaran', 'berhasil'] : ['Pembayaran', 'diterima']).forEach((q, i) => tulis(x, q, w / 2, 660 + i * 88, 80, TINTA));
    tulis(x, 'Rp15.000', w / 2, 890, 104, HIJAU);
  } else if (s.jenis === 'aplikasi') {
    dasar('#ffffff'); kepala(s.nama); kotakBulat(x, 36, 250, w - 72, 270, 40, W1); tulis(x, 'Saldo', 80, 325, 52, '#ffffff', 'left', 800); tulis(x, 'Rp100.000', 80, 430, 84, '#ffffff', 'left');
    for (let i = 0; i < 4; i++) kotakBulat(x, 56 + i * 128, 580, 104, 104, 30, '#dfe7f5');
    for (let i = 0; i < 3; i++) kotakBulat(x, 36, 760 + i * 140, w - 72, 110, 26, '#eef3fb');
  } else if (s.jenis === 'pin') {
    dasar('#eef3fb'); tulis(x, 'Masukkan PIN', w / 2, 170, 74, TINTA);
    for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(100 + i * 80, 300, 28, 0, 7); x.fillStyle = i < s.n ? BIRU : '#c4cfe4'; x.fill(); }
    for (let i = 0; i < 12; i++) { const q = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''][i]; if (!q) continue; x.beginPath(); x.arc(130 + (i % 3) * 170, 480 + Math.floor(i / 3) * 150, 62, 0, 7); x.fillStyle = '#ffffff'; x.fill(); tulis(x, q, 130 + (i % 3) * 170, 486 + Math.floor(i / 3) * 150, 68, TINTA); }
    kotakBulat(x, 50, 1050, w - 100, 130, 65, s.b ? HIJAU : s.n > 5 ? TERANG : '#aab4cb'); tulis(x, 'Bayar', w / 2, 1118, 72, '#ffffff');
  } else if (s.jenis === 'cek') {
    dasar('#ffffff'); kepala('Cek dulu');
    kotakBulat(x, 30, 250, w - 60, 330, 36, s.sorot === 1 ? (s.aneh ? '#ffd3cd' : '#ffd45e') : '#eef3fb'); tulis(x, 'Bayar ke', 70, 325, 54, ABU, 'left', 800);
    (s.aneh ? ['TOKO', 'XYZ 99'] : ['Bakso', 'Pak Budi']).forEach((q, i) => tulis(x, q, 70, 418 + i * 90, 88, s.aneh ? MERAH : TINTA, 'left'));
    kotakBulat(x, 30, 620, w - 60, 270, 36, s.sorot === 2 ? '#ffd45e' : '#eef3fb'); tulis(x, 'Jumlah', 70, 695, 54, ABU, 'left', 800); tulis(x, 'Rp15.000', 70, 805, 100, TINTA, 'left');
    kotakBulat(x, 50, 980, w - 100, 150, 75, s.aneh ? '#aab4cb' : HIJAU); tulis(x, s.aneh ? 'Jangan dulu' : 'Bayar', w / 2, 1058, 68, '#ffffff');
  } else if (s.jenis === 'ketik') {
    dasar('#ffffff'); kepala('Ketik jumlah'); kotakBulat(x, 30, 330, w - 60, 270, 36, '#eef3fb'); tulis(x, 'Rp' + '15.000'.slice(0, s.n), 66, 470, 112, TINTA, 'left');
    for (let i = 0; i < 9; i++) { kotakBulat(x, 50 + (i % 3) * 175, 680 + Math.floor(i / 3) * 150, 150, 125, 30, '#dfe7f5'); tulis(x, String(i + 1), 125 + (i % 3) * 175, 746 + Math.floor(i / 3) * 150, 64, TINTA); }
  } else if (s.jenis === 'ss') {
    dasar('#d9dde6'); kotakBulat(x, 60, 200, w - 120, 780, 40, '#ffffff'); tandaCentang(x, w / 2, 380, 100, '#8a96b8'); tulis(x, 'Berhasil', w / 2, 570, 88, ABU); tulis(x, 'Rp15.000', w / 2, 690, 92, ABU); tulis(x, 'galeri foto', w / 2, 860, 54, '#8a96b8', 'center', 800);
  }
}
const buatHp = (awal, warna) => hp(layarHp, awal, warna ? { warna } : {});

// ---------- tokoh dan benda ----------
function abang() {
  const o = tokoh({ jaket: '#2f8f63', rambut: '#2b2020', rambut2: '#3a2c2a', kacamata: false, celana: '#5a4636' });
  o.userData.kepala.add(kotak(2.1, 0.78, 1.72, '#e2574c', [0, 2.05, 0], 0.2), kotak(1.9, 0.13, 0.8, '#b93a31', [0, 1.72, 1.0], 0.05));
  o.userData.kepala.parent.add(kotak(1.12, 1.0, 0.06, '#fff4df', [0, 1.3, 0.46], 0.03), kotak(0.5, 0.3, 0.05, '#e2574c', [0, 1.2, 0.5], 0.03));
  return o;
}
function bakso() {
  const g = grup(tabung(0.95, 0.5, 0.6, '#ffffff', [0, 0.36, 0], 36), tabung(0.97, 0.94, 0.1, '#e2574c', [0, 0.64, 0], 36), tabung(0.86, 0.86, 0.04, '#d9964f', [0, 0.69, 0], 36), tabung(0.4, 0.5, 0.12, '#ffffff', [0, 0.06, 0], 28));
  for (const [a, b, r] of [[-0.36, 0.1, 0.3], [0.3, 0.2, 0.32], [0.05, -0.38, 0.28]]) g.add(bola(r, '#a8704a', [a, 0.8, b]));
  g.add(kotak(0.24, 0.05, 0.12, '#59b36a', [0, 0.78, 0.5], 0.02), kotak(0.2, 0.05, 0.12, '#59b36a', [-0.55, 0.76, -0.3], 0.02));
  return g;
}
function meja(w = 3) { return grup(kotak(w, 0.18, 1.7, '#c98d55', [0, 1.2, 0], 0.07), ...[-1, 1].map((s) => kotak(0.2, 1.15, 1.3, '#9c6636', [s * (w / 2 - 0.25), 0.57, 0], 0.05))); }
/** Papan kode QRIS di atas kaki. nama memakai huruf tebal di bawah kode. */
function kodeQris({ nama = WARUNG, atas = 'QRIS', warna = MERAH, benih = 1 } = {}) {
  const k = kanvas(440, 560, (x, w, h) => { kotakBulat(x, 0, 0, w, h, 26, '#ffffff'); kotakBulat(x, 0, 0, w, 104, 26, warna); x.fillStyle = warna; x.fillRect(0, 60, w, 44); tulis(x, atas, w / 2, 56, 66, '#ffffff', 'center', 900, w - 40); qr(x, 60, 128, 320, TINTA, benih); tulis(x, nama, w / 2, 503, 58, TINTA, 'center', 900, w - 36); });
  return grup(kotak(2.32, 2.92, 0.16, '#ffffff', [0, 0, 0], 0.1), layar(2.2, 2.8, k.tex, [0, 0, 0.087]));
}
const kaki = (o) => { o.position.y = 1.62; return grup(o, kotak(1.5, 0.18, 0.9, '#8a5a2b', [0, 0.09, 0], 0.06)); };
/** Si pesan: amplop kecil yang berlari membawa kabar pembayaran. */
function pesan() {
  const g = grup(), b = grup(kotak(1.5, 1.05, 0.34, '#ffffff', [0, 0, 0], 0.12)); g.add(b);
  for (const s of [-1, 1]) { const l = kotak(0.88, 0.07, 0.05, '#e2574c', [s * 0.36, 0.26, 0.18], 0.02); l.rotation.z = s * 0.58; b.add(l); }
  const m = wajah(0.24, 0.1, 0.19, -0.12); b.add(m);
  const cap = centang(); cap.scale.setScalar(0.34); cap.position.set(0.55, -0.32, 0.2); b.add(cap);
  const K = [-0.3, 0.3].map((x) => { const k = grup(kotak(0.16, 0.36, 0.18, '#2a3963', [0, -0.12, 0], 0.06), kotak(0.24, 0.14, 0.34, '#e2574c', [0, -0.3, 0.06], 0.05)); k.position.set(x, 0.37, 0); g.add(k); return k; });
  g.userData.atur = (t, { jalan = 0, lihat = [0, 0], cap: q = 0 } = {}) => {
    b.position.y = 1.0 + jalan * Math.abs(Math.sin(t * 11)) * 0.16 + Math.sin(t * 2.6) * 0.02; b.rotation.z = jalan * (Math.sin(t * 11) * 0.06 - 0.12);
    K.forEach((k, i) => { k.rotation.x = 0; k.rotation.z = jalan * Math.sin(t * 11 + i * Math.PI) * 0.7; }); m.userData.atur(t, lihat); cap.visible = q > 0.5;
  };
  g.userData.atur(0);
  return g;
}
/** Kantor pos: lembaga switching. */
function kantorPos() {
  const atap = tabung(0.02, 1.95, 1.1, '#e2574c', [0, 3.05, 0], 4); atap.rotation.y = Math.PI / 4; atap.scale.z = 0.8;
  const g = grup(kotak(2.4, 2.5, 1.7, '#ffe3a3', [0, 1.25, 0], 0.12), atap, kotak(0.8, 1.05, 0.08, '#8a5a2b', [0, 0.55, 0.86], 0.05), kotak(2.6, 0.16, 1.9, '#ffffff', [0, 2.5, 0], 0.05));
  const m = wajah(0.42, 0.15, 0.87, 1.85); g.add(m);
  const p = label('SWITCHING', 2.3, '#8c2a12', 0.36); p.position.set(0, 2.72, 1.5); g.add(p);
  g.userData.atur = (t, lihat = [0, 0]) => m.userData.atur(t, lihat);
  return g;
}
function koin(n) { const g = grup(); for (let i = 0; i < n; i++) g.add(tabung(0.42, 0.42, 0.16, i % 2 ? '#f2b632' : KUNING, [goyang(i * 3, i, 0.03), 0.09 + i * 0.18, 0], 28)); return g; }
/** Tumpukan uang berwajah yang masih santai. */
function uang() { const g = grup(koin(6)), m = wajah(0.15, 0.075, 0.46, 0.62); g.add(m); g.userData.atur = (t, l) => m.userData.atur(t, l); return g; }
function kalender(atas, bawah, warna) { const p = papan(2.0, 0.55, [[atas, 0.34, '#ffffff']], { warna, tebal: 0.2 }), q = papan(1.8, 1.2, [[bawah, 0.42]], { tebal: 0.02, r: 0.01 }); p.position.set(0, 0.78, 0.03); q.position.set(0, -0.22, 0.09); return grup(kotak(2.0, 2.1, 0.16, '#ffffff', [0, 0, 0], 0.1), p, q, ...[-0.5, 0.5].map((x) => cincin(0.13, 0.04, '#2a3963', [x, 1.08, 0.1]))); }
const gelombang = (n = 3) => { const G = Array.from({ length: n }, () => [cincin(1, 0.05, '#ffffff', [0, 0, 0], Math.PI * 0.5), cincin(1, 0.05, '#ffffff', [0, 0, 0], Math.PI * 0.5)]); const g = grup(...G.flat()); g.userData.atur = (t, p, jarak, ada) => G.forEach((q, i) => q.forEach((o, s) => { const k = (t * 1.3 + i / n) % 1; taruh(o, [p[0] + (s ? 1 : -1) * (jarak + k * 0.5 - 0.6), p[1], p[2]], ada * Math.sin(k * Math.PI) * 0.7); o.rotation.z = s ? -Math.PI / 4 : Math.PI * 0.75; })); return g; };

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), bg = abang(), mj = meja(3.6), mk = bakso(), kode = kodeQris(), h = buatHp({ jenis: 'scan', y: 0 }), h2 = buatHp({ jenis: 'masuk' }), gl = gelombang(), A = buatHp({ jenis: 'aplikasi', nama: 'Aplikasimu', warna: BIRU }), B = buatHp({ jenis: 'aplikasi', nama: 'Aplikasi abang', warna: ORANYE }), tanya = papan(1.1, 1.1, [['?', 0.8, MERAH]]), ps = pesan();
  scene.add(orang, bg, mj, mk, kode, h, h2, gl, A, B, tanya, ps);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), judul = K.E(3) + 0.1, sc = K.W(0, 'scan') - 0.25;
  return { scene, gambar(t, c, O) {
    taruh(orang, [campur(-4.2, -3.8, halus(maju(t, judul, 0.7))), 0, 0.4], 0.95);
    orang.userData.atur(t, { kanan: t > s2 && t < s3 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t < s2 || t > s3, kejut: t > s2 && t < s3 ? 0.6 : 0 });
    const a = hadir(t, -1, s1 - 0.05);
    taruh(mj, [0.7, 0, 0], a); taruh(mk, [-0.25, 1.28, 0.1], 0.95 * a); taruh(kode, [1.65, 2.35, -0.1], 0.72 * a, -0.08);
    taruh(h, [campur(0.4, 1.55, halus(maju(t, sc + 0.2, 0.5))), 2.35 + goyang(t), 1.3], 0.72 * hadir(t, sc, s1 - 0.05), -0.06); h.userData.layar({ jenis: 'scan', y: +(0.5 + Math.sin(t * 4) * 0.45).toFixed(2) });
    taruh(bg, [4.4, 0, 0], 0.88 * hadir(t, -1, s2 - 0.05), -0.3); bg.userData.atur(t, { kiri: t > s1 ? 'atas' : 'turun', senyum: true, lihat: [-0.6, 0], kejut: t > s1 ? 0.4 : 0 });
    const m = hadir(t, s1, s2 - 0.05); taruh(h2, [1.2, 2.45 + goyang(t), 0.3], 1.0 * m, -0.05); h2.rotation.z = t < s1 + 1.6 ? Math.sin(t * 45) * 0.03 : 0; gl.userData.atur(t, [1.2, 2.6, 0.3], 1.6, m);
    taruh(A, [-0.1, 2.4 + goyang(t), 0], 0.98 * hadir(t, s2, s3 - 0.05), 0.1); taruh(B, [3.9, 2.4 + goyang(t, 1), 0], 0.98 * hadir(t, K.W(2, 'aplikasi si') - 0.1, s3 - 0.05), -0.1); taruh(tanya, [1.9, 2.6 + goyang(t, 2, 0.12), 0.2], hadir(t, K.W(2, 'berbeda') - 0.1, s3 - 0.05));
    const jl = maju(t, s3 + 0.3, 2.6); taruh(ps, [campur(-1.8, 2.6, jl), 0, 1.4], hadir(t, s3 + 0.2)); ps.userData.atur(t, { jalan: jl < 1 ? 1 : 0, lihat: [jl < 1 ? 0.7 : 0, 0] });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.1]], [judul, [0, 3, 11.8]]]));
    if (t > judul) O.judulBesar(['Apa yang terjadi', 'saat kamu bayar', 'pakai QRIS?'], 'IKUTI PERJALANANNYA', 1240, 330, maju(t, judul + 0.05, 0.9), '#8c2a12');
  } };
}

// ---------- 1. isi kotak-kotak ----------
function isi(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), kode = kaki(kodeQris()), kartu = [['Nama', WARUNG, '#ffe3ec'], ['Kota', 'Bandung', '#d9f6e5'], ['Nomor penjual', 'ID10 2345 678', '#ffeec2']].map(([a, b, w]) => papan(3.0, 1.12, [[a, 0.27, ABU], [b, 0.4]], { warna: w }));
  const tiang = grup(kotak(0.2, 3.6, 0.2, '#8a5a2b', [0, 1.8, 0], 0.05)), arah = papan(3.1, 0.95, [[WARUNG, 0.44, '#ffffff']], { warna: HIJAU, tebal: 0.2 }), jl = papan(2.6, 0.75, [['Jl. Contoh 10', 0.34]], { tebal: 0.18 }); arah.position.set(0.1, 3.0, 0.16); jl.position.set(-0.1, 2.05, 0.16); tiang.add(arah, jl);
  const u = uang(), x1 = silang(), stiker = kaki(kodeQris()), h = buatHp({ jenis: 'ketik', n: 0 });
  const kasir = grup(kotak(3.0, 3.1, 0.3, '#2a3963', [0, 2.45, 0], 0.14), kotak(0.5, 0.9, 0.3, '#2a3963', [0, 0.5, 0], 0.06), kotak(1.7, 0.16, 1.0, '#2a3963', [0, 0.08, 0], 0.05)), kk = kanvas(560, 580, (x, w, h2) => { kotakBulat(x, 0, 0, w, h2, 20, '#ffffff'); qr(x, 130, 30, 300, TINTA, 4); kotakBulat(x, 40, 372, w - 80, 170, 26, '#ffd45e'); tulis(x, 'Rp15.000', w / 2, 462, 106, TINTA); }); kasir.add(layar(2.7, 2.8, kk.tex, [0, 2.45, 0.157]));
  const lb = [label('Stiker', 1.5, MERAH, 0.34), label('Layar kasir', 2.3, BIRU, 0.34)];
  const sinar = kotak(2.5, 0.07, 0.07, '#5fe3a1', [0, 0, 0], 0.02);
  scene.add(orang, kode, ...kartu, tiang, u, x1, stiker, h, kasir, sinar, ...lb);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), W = ['nama', 'kotanya', 'nomor'].map((q) => K.W(1, q) - 0.15), al = K.W(2, 'Kode') - 0.1, ly = K.W(3, 'Kalau muncul') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2 });
    const g = halus(maju(t, s1 - 0.1, 0.6)); taruh(kode, [campur(1.4, -0.5, g), 0, 0], campur(1.35, 1.15, g) * hadir(t, K.mulai, s2 - 0.05), Math.sin(t) * 0.08);
    taruh(sinar, [1.4, 2.2 + Math.sin(t * 2.6) * 1.2, 0.35], hadir(t, K.W(0, 'dibaca') - 0.9, s1 - 0.15) * 1.25);
    kartu.forEach((o, i) => { taruh(o, [3.2, 3.85 - i * 1.4 + goyang(t, i), 0.2], hadir(t, W[i], s2 - 0.05)); o.rotation.z = goyang(t, i, 0.02); });
    taruh(u, [1.5, 0.6 + goyang(t), 0], 1.9 * hadir(t, s2, al)); u.userData.atur(t, [0, 0]); taruh(x1, [1.5, 1.8, 1.4], 1.7 * hadir(t, s2 + 0.45, al));
    taruh(tiang, [1.5, 0, 0], 1.12 * hadir(t, al, s3 - 0.05)); tiang.rotation.z = goyang(t, 0, 0.015);
    const b = hadir(t, s3); taruh(stiker, [-1.2, 0, -0.2], 0.92 * b); taruh(h, [0.85, 1.75 + goyang(t), 0.5], 0.72 * hadir(t, K.W(3, 'kamu') - 0.2), -0.05); h.userData.layar({ jenis: 'ketik', n: Math.floor(jepit((t - K.W(3, 'mengetik')) / 1) * 6) });
    taruh(kasir, [4.0, 0, 0], 0.92 * hadir(t, ly), -0.1); taruh(lb[0], [-1.2, 3.45, 0.3], b); taruh(lb[1], [4.0, 4.2, 0.3], hadir(t, ly + 0.1));
    kamBiasa(c, t, K);
    O.lencana('Bukan uang', 1240, 150, hadir(t, s2 + 0.4, al - 0.05)); O.lencana('Tapi alamat penjual', 1240, 150, hadir(t, al + 0.2, s3 - 0.1));
  } };
}

// ---------- 2. satu untuk semua ----------
function satu(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), bg = abang(), warna = [BIRU, ORANYE, HIJAU, '#c0325a', UNGU], K5 = warna.map((w, i) => kodeQris({ atas: `Aplikasi ${'ABCDE'[i]}`, nama: 'warung', warna: w, benih: i + 2 })), kode = kaki(kodeQris()), H = warna.slice(0, 4).map((w, i) => buatHp({ jenis: 'aplikasi', nama: `Aplikasi ${'ABCD'[i]}`, warna: w })), garis = Array.from({ length: 16 }, () => bola(0.1, KUNING, [0, 0, 0], 10)), kecil = Array.from({ length: 7 }, (_, i) => buatHp({ jenis: 'aplikasi', nama: 'QRIS', warna: warna[i % 5] }));
  scene.add(orang, bg, ...K5, kode, ...H, ...garis, ...kecil);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), T = [[-1.3, 3.35], [0.7, 3.35], [2.7, 3.35], [-0.3, 1.05], [1.7, 1.05]], P = [[-0.95, 3.35], [-0.95, 1.2], [4.1, 3.35], [4.1, 1.2]], gab = K.W(1, 'menetapkan') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t < s1 ? 'pikir' : 'tunjuk', kejut: t < s1 ? 0.4 : 0, senyum: t > s1 });
    taruh(bg, [4.7, 0, 0.3], 0.82 * hadir(t, K.mulai, s1 - 0.05), -0.35); bg.userData.atur(t, { kiri: 'pikir', lihat: [-0.7, 0.4], kejut: 0.7 });
    K5.forEach((o, i) => { const k = halus(maju(t, gab + i * 0.12, 0.7)); taruh(o, lompat([T[i][0], T[i][1] + goyang(t, i), 0.1 * i], [1.6, 2.2, 0], 0.4, k), 0.72 * hadir(t, K.S(0) + 0.5 + i * 0.4) * (1 - k * 0.98)); o.rotation.z = goyang(t, i, 0.04) + k * 2; });
    taruh(kode, [1.6, 0, 0], 1.3 * hadir(t, gab + 0.75, s3 - 0.05));
    H.forEach((o, i) => { taruh(o, [P[i][0], P[i][1] + goyang(t, i), 0.3], 0.45 * hadir(t, s2 + 0.1 + i * 0.25, s3 - 0.05), i < 2 ? 0.25 : -0.25); });
    garis.forEach((o, i) => { const p = P[i % 4], k = (t * 0.8 + Math.floor(i / 4) / 4) % 1; taruh(o, [campur(p[0], 1.6, k), campur(p[1], 2.2, k), 0.55], hadir(t, s2 + 1.2, s3 - 0.05) * Math.sin(k * Math.PI)); });
    kecil.forEach((o, i) => { taruh(o, [-1.9 + i * 1.12, 1.0 + Math.abs(Math.sin(t * 4 - i * 0.6)) * 0.28, 0.4], 0.4 * hadir(t, s3 + 0.1 + i * 0.1)); });
    kamBiasa(c, t, K);
    O.lencana('Banyak kode, bikin bingung', 1130, 130, hadir(t, K.W(0, 'Beda'), s1 - 0.1)); O.lencana('Satu kode, semua bisa', 1220, 140, hadir(t, s2 + 0.3, s3 - 0.1));
    O.angka('65 juta+', 'pengguna QRIS', 'Sumber: Bank Indonesia, data Juni 2026', 1230, 290, hadir(t, s3 + 0.15));
  } };
}

// ---------- 3. pesan melesat ----------
function pesanBab(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), bg = abang(), h = buatHp({ jenis: 'pin', n: 0 }), h2 = buatHp({ jenis: 'masuk' }), gl = gelombang(), sv = server('APLIKASIMU', '#1d3a7a'), A = server('', '#1d3a7a'), B = server('', '#7a3410'), pos = kantorPos(), ps = pesan(), cek = [papan(2.7, 1.0, [['PIN benar?', 0.42]]), papan(2.7, 1.0, [['Saldo cukup?', 0.42]])], ya = [centang(), centang()], saldo = [papan(3.2, 1.5, [['Saldo kamu', 0.32, ABU], ['Rp100.000', 0.56]]), papan(3.2, 1.5, [['Saldo kamu', 0.32, ABU], ['Rp85.000', 0.56, HIJAU]])], C = server('', '#4a2fa0');
  const lA = label('Aplikasimu', 1.9, BIRU, 0.32), lB = label('Penyedia penjual', 2.5, ORANYE, 0.3), lC = label('Penyedia yang sama', 3.2, UNGU, 0.34), hA = buatHp({ jenis: 'sukses' }), hB = buatHp({ jenis: 'masuk' });
  scene.add(orang, bg, h, h2, gl, sv, A, B, pos, ps, ...cek, ...ya, ...saldo, C, lA, lB, lC, hA, hB);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), by = K.W(0, 'menekan'), w1 = K.W(1, 'Apakah PIN'), w2 = K.W(1, 'Apakah saldonya'), pot = K.W(2, 'dipotong'), kirim = K.W(2, 'mengirim') - 0.3, hpb = K.W(4, 'HP') - 0.3;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s4 });
    taruh(h, [1.4, 2.45 + goyang(t), 0], 1.05 * hadir(t, K.mulai, s1 - 0.05), -0.05); h.userData.layar({ jenis: 'pin', n: Math.floor(jepit((t - K.W(0, 'memasukkan')) / 1.1) * 6), b: t > by + 0.3 });
    const a = hadir(t, s1 - 0.05, s3 - 0.05); taruh(sv, [-0.6, 0, 0], 0.98 * a); sv.userData.atur(t, { sibuk: t < s2 ? 1 : 0.4, lihat: [0.5, 0] });
    cek.forEach((o, i) => { const q = hadir(t, [w1, w2][i] - 0.1, s2 - 0.05); taruh(o, [2.75, 3.4 - i * 1.5 + goyang(t, i), 0.2], q); taruh(ya[i], [4.45, 3.4 - i * 1.5 + goyang(t, i), 0.4], 0.75 * hadir(t, [w1, w2][i] + 0.75, s2 - 0.05)); });
    taruh(saldo[0], [2.9, 3.4 + goyang(t), 0], t < pot ? hadir(t, s2) : 0); taruh(saldo[1], [2.9, 3.4 + goyang(t), 0], t >= pot ? hadir(t, pot - 0.25, s3 - 0.05) : 0);
    // si pesan berjalan dari kiri ke kanan
    const p = hadir(t, s3 - 0.05, hpb), pj = [-1.6, 1.4, 4.2]; taruh(A, [pj[0], 0, -0.8], 0.78 * p); taruh(pos, [pj[1], 0, -0.8], 0.92 * p); taruh(B, [pj[2], 0, -0.8], 0.78 * p); A.userData.atur(t, { lihat: [0.6, -0.2] }); B.userData.atur(t, { lihat: [-0.6, -0.2], sibuk: t > s4 + 1.2 ? 1 : 0.2 }); pos.userData.atur(t, [0, -0.3]);
    taruh(lA, [pj[0], 3.25, 0], p); taruh(lB, [pj[2] - 0.1, 3.25, 0], p);
    const m1 = K.W(3, 'lembaga') - 0.2, jl1 = halus(maju(t, m1, 1.6)), jl2 = halus(maju(t, s4 + 0.1, 1.5));
    if (t < s3 - 0.05) { const q = maju(t, kirim, 0.9); taruh(ps, lompat([-0.6, 0.6, 0.9], [2.9, 0, 0.9], 1.2, halus(q)), 1.15 * hadir(t, kirim, s3 - 0.05)); ps.userData.atur(t, { jalan: q < 1 ? 0.5 : 0 }); }
    else if (t < hpb) { taruh(ps, [campur(campur(pj[0] + 0.1, pj[1], jl1), pj[2], jl2), 0, 1.2], 1.0 * p); ps.userData.atur(t, { jalan: (jl1 > 0 && jl1 < 1) || (jl2 > 0 && jl2 < 1) ? 1 : 0, lihat: [0.4, 0], cap: jl1 >= 1 ? 1 : 0 }); }
    else if (t < s5) ps.visible = false;
    const n = hadir(t, hpb, s5 - 0.05); taruh(h2, [0.9, 2.4 + goyang(t), 0.2], n); h2.rotation.z = t < hpb + 1.3 ? Math.sin(t * 45) * 0.03 : 0; gl.userData.atur(t, [0.9, 2.6, 0.2], 1.6, n); taruh(bg, [4.0, 0, 0.2], 0.9 * n, -0.3); bg.userData.atur(t, { kiri: 'atas', senyum: true, kejut: 0.4, lihat: [-0.6, 0] });
    const z = hadir(t, s5); taruh(C, [1.65, 0, -0.6], 0.95 * z); C.userData.atur(t, { sibuk: 1 }); taruh(lC, [1.65, 3.75, 0.1], z); taruh(hA, [-1.2, 2.0 + goyang(t), 0], 0.72 * z, 0.15); taruh(hB, [4.5, 2.0 + goyang(t, 1), 0], 0.72 * z, -0.15);
    if (t >= s5) { const k = halus(maju(t, s5 + 0.8, 2.0)); taruh(ps, [campur(-0.9, 4.1, k), 0, 1.3], 0.95 * hadir(t, s5 + 0.2)); ps.userData.atur(t, { jalan: k > 0 && k < 1 ? 1 : 0, lihat: [0.4, 0], cap: 1 }); }
    kamBiasa(c, t, K);
    O.lencana('Aplikasimu memeriksa', 1200, 130, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('Semuanya hanya hitungan detik', 1240, 150, hadir(t, s3 + 0.4, s4 - 0.1)); O.lencana('Jalan pintas', 1240, 150, hadir(t, s5 + 0.3));
    O.titik('Rp15.000 untuk Pak Budi!', [2.9, 2.1, 0.9], hadir(t, kirim + 0.9, s3 - 0.1));
  } };
}

// ---------- 4. uangnya ke mana? ----------
function uangBab(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), ps = pesan(), u = uang(), A = server('', '#1d3a7a'), B = server('', '#7a3410'), lA = label('Penyedia A', 2.0, BIRU, 0.33), lB = label('Penyedia B', 2.0, ORANYE, 0.33), buku = papan(3.3, 3.0, [['Catatan', 0.4, '#7a4a00'], ['', 2.0]], { warna: '#fffaf0' }), brs = [['A bayar B', '15.000'], ['B bayar A', '9.000'], ['A bayar B', '20.000']].map(([a, b], i) => papan(2.9, 0.58, [[`${a}  Rp${b}`, 0.29]], { warna: ['#dff1ff', '#ffeec2', '#dff1ff'][i], tebal: 0.08 })), hasil = papan(2.9, 1.3, [['Total hitungan', 0.3, '#ffffff'], ['A bayar B Rp26.000', 0.3, KUNING]], { warna: HIJAU }), kn = koin(5), bg = abang(), kal = [kalender('Ada yang', 'Hari ini', HIJAU), kalender('Ada yang', 'Besok', ORANYE)], u2 = [uang(), uang()], st = [papan(2.5, 1.5, [['Notifikasi', 0.42], ['sudah masuk', 0.34, HIJAU]]), papan(2.5, 1.5, [['Uangnya', 0.42], ['menyusul', 0.34, ORANYE]])];
  scene.add(orang, ps, u, A, B, lA, lB, buku, ...brs, hasil, kn, bg, ...kal, ...u2, ...st);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), H = ['hari', 'besoknya'].map((q) => K.W(3, q) - 0.2), bayar = K.W(2, 'dilunasi') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s3, kanan: t < s1 ? 'jelas' : 'tunjuk' });
    const a = hadir(t, K.mulai, s1 - 0.05), l = halus(maju(t, K.S(0) + 0.2, 1.2)), m = maju(t, K.W(0, 'Uangnya'), 2.5); taruh(ps, [campur(-1.6, 4.0, l), 0, 0.6], 1.45 * a); ps.userData.atur(t, { jalan: l < 1 && l > 0 ? 1 : 0, cap: 1, lihat: [l < 1 ? 0.6 : -0.6, 0] });
    taruh(u, [campur(-1.4, 0.9, halus(m)), Math.abs(Math.sin(t * 5)) * 0.25 * (m > 0 && m < 1 ? 1 : 0), 0.8], 1.6 * a); u.userData.atur(t, [0.6, 0]);
    const b = hadir(t, s1, s3 - 0.05); taruh(A, [-1.75, 0, -0.5], 0.78 * b); taruh(B, [4.3, 0, -0.5], 0.78 * b); A.userData.atur(t, { lihat: [0.6, 0], sibuk: 0.8 }); B.userData.atur(t, { lihat: [-0.6, 0], sibuk: 0.8 }); taruh(lA, [-1.75, 3.25, 0.3], b); taruh(lB, [4.3, 3.25, 0.3], b);
    taruh(buku, [1.4, 2.9, 0], b); brs.forEach((o, i) => { const k = halus(maju(t, s2 + 0.1 + i * 0.1, 0.5)); taruh(o, [1.4, campur(3.35 - i * 0.72, 2.6, k), 0.18], hadir(t, s1 + 0.9 + i * 0.65) * (1 - k * 0.99)); });
    taruh(hasil, [1.4, 2.6, 0.2], hadir(t, s2 + 0.55, s3 - 0.05)); const q = halus(maju(t, bayar, 1.4)); taruh(kn, lompat([-1.0, 0, 1.1], [3.7, 0, 1.1], 1.0, q), 1.1 * hadir(t, s2 + 0.3, s3 - 0.05));
    taruh(bg, [4.6, 0, 0], 0.86 * hadir(t, s3), -0.3); bg.userData.atur(t, { kiri: 'jelas', senyum: true, lihat: [-0.6, 0] });
    st.forEach((o, i) => taruh(o, [-0.9 + i * 2.8, 2.6 + goyang(t, i), 0], 1.05 * hadir(t, i ? K.W(3, 'belakangan') - 0.6 : s3 + 0.2, H[0] - 0.1)));
    kal.forEach((o, i) => { taruh(o, [-0.9 + i * 2.75, 2.95 + goyang(t, i), 0], 1.05 * hadir(t, H[i])); o.rotation.y = 0.08 - i * 0.16; taruh(u2[i], [-0.9 + i * 2.75, 0.15 + Math.abs(Math.sin(t * 3 + i)) * 0.12, 0.7], 1.05 * hadir(t, H[i] + 0.2)); u2[i].userData.atur(t, [0.5, 0.2]); });
    kamBiasa(c, t, K);
    O.lencana('Contoh catatan', 1200, 130, hadir(t, s1 + 0.4, s2 - 0.1)); O.lencana('Settlement = pelunasan', 1200, 130, hadir(t, K.W(2, 'settlement') - 0.3, s3 - 0.1)); O.lencana('Tergantung penyedianya', 1150, 130, hadir(t, H[1] + 0.3));
  } };
}

// ---------- 5. siapa kena biaya? ----------
function biaya(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), bg = abang(), struk = papan(3.6, 3.7, [['Struk contoh', 0.34, ABU], ['Bakso  Rp15.000', 0.4], ['Biaya pembeli', 0.38, ABU], ['Rp0', 0.95, HIJAU]]), sv = server('PENYEDIA', '#7a3410'), kn = koin(6), kc = koin(1), pct = papan(1.7, 0.7, [['potongan', 0.34, '#ffffff']], { warna: ORANYE });
  const kartu = [['Usaha mikro', 'sampai Rp500.000', '#d9f6e5', HIJAU], ['Usaha lebih besar', 'sampai Rp100.000', '#dff1ff', BIRU]].map(([a, b, w, q]) => papan(3.15, 3.3, [[a, 0.36], ['0%', 1.15, q], [b, 0.35], ['per transaksi', 0.27, ABU]], { warna: w }));
  scene.add(orang, bg, struk, sv, kn, kc, pct, ...kartu);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), pt = K.W(1, 'potongan') - 0.3;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s1 || t > s2 });
    taruh(struk, [1.4, 2.55 + goyang(t), 0], 1.05 * hadir(t, K.mulai, s1 - 0.05)); struk.rotation.y = Math.sin(t * 1.3) * 0.08;
    const a = hadir(t, s1 - 0.05, s2 - 0.05); taruh(bg, [-0.7, 0, 0], 0.9 * a, 0.2); bg.userData.atur(t, { kanan: 'jelas', lihat: [0.5, -0.2] }); taruh(kn, [1.45, 0, 0.7], 1.2 * a); taruh(sv, [4.0, 0, 0], 0.95 * a); sv.userData.atur(t, { lihat: [-0.6, 0], sibuk: 0.6 });
    taruh(kc, lompat([1.45, 1.35, 0.7], [3.9, 1.9, 1.0], 0.9, halus(maju(t, pt, 1.0))), 1.2 * a * (1 - halus(maju(t, pt + 0.95, 0.25)))); taruh(pct, [1.6, 3.4, 0.5], hadir(t, pt, s2 - 0.05));
    const geser = halus(maju(t, s3 - 0.1, 0.6)); taruh(kartu[0], [campur(1.4, -0.45, geser), 2.55 + goyang(t), 0], campur(1.12, 1.0, geser) * hadir(t, s2)); taruh(kartu[1], [3.2, 2.55 + goyang(t, 1), 0], hadir(t, s3 + 0.3));
    kamBiasa(c, t, K);
    O.lencana('Sejak 1 Oktober 2026', 1200, 130, hadir(t, s3 + 0.5));
  } };
}

// ---------- 6. biar tetap aman ----------
function aman(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), bg = abang(), kode = kaki(kodeQris()), palsu = kodeQris({ nama: 'TOKO XYZ 99', warna: '#4c587a', benih: 9 }), awas = papan(1.0, 1.0, [['!', 0.78, '#ffffff']], { warna: '#e2574c' }), h = buatHp({ jenis: 'cek' }), hs = buatHp({ jenis: 'ss' }, '#8a96b8'), hn = buatHp({ jenis: 'masuk' }), x1 = silang(), y1 = centang(), y2 = [centang(), centang()], stop = papan(2.3, 1.0, [['STOP DULU', 0.4, '#ffffff']], { warna: '#e2574c', tebal: 0.3 });
  scene.add(orang, bg, kode, palsu, awas, h, hs, hn, x1, y1, ...y2, stop);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tp = K.W(0, 'ditimpa') - 0.3, nm = K.W(1, 'cocokkan') - 0.1, jm = K.W(1, 'cek') - 0.1, tg = K.W(3, 'Tunggu') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t < s1 || (t > s2 && t < s3) ? 0.7 : 0, kanan: t > s2 && t < s3 ? 'depan' : 'tunjuk', senyum: t > s3 });
    const a = hadir(t, K.mulai, s1 - 0.05); taruh(kode, [1.4, 0, 0], 1.3 * a); const k = halus(maju(t, tp, 0.6)); taruh(palsu, [campur(6.8, 1.52, k), campur(4.2, 2.06, k), campur(1.4, 0.2, k)], t > tp ? 1.27 * a : 0); palsu.rotation.z = campur(-0.9, -0.07, k); taruh(awas, [3.6, 3.7 + goyang(t, 1, 0.1), 0.4], 1.1 * hadir(t, tp + 0.7, s1 - 0.05));
    const b = hadir(t, s1, s3 - 0.05), aneh = t > s2; taruh(h, [1.2, 2.2 + goyang(t), 0], 0.97 * b, -0.04); if (aneh && t < s2 + 0.8) h.rotation.z = Math.sin(t * 40) * 0.02; h.userData.layar({ jenis: 'cek', aneh, sorot: aneh ? 1 : t > jm ? 2 : t > nm ? 1 : 0 });
    y2.forEach((o, i) => taruh(o, [2.65, [2.9, 1.8][i], 0.4], 0.8 * hadir(t, [nm, jm][i] + 0.6, s2 - 0.05))); taruh(stop, [1.2, 0.95 + goyang(t, 1), 0.7], 1.05 * hadir(t, K.W(2, 'berhenti') - 0.1, s3 - 0.05));
    taruh(bg, [4.6, 0, 0.1], 0.82 * hadir(t, K.W(2, 'tanya') - 0.1), -0.3); bg.userData.atur(t, { kiri: 'jelas', lihat: [-0.6, 0], senyum: t > tg });
    const d = hadir(t, s3); taruh(hs, [-0.9, 2.3 + goyang(t), 0], 0.9 * d, 0.08); taruh(x1, [-0.9, 2.3, 0.7], 1.5 * hadir(t, K.W(3, 'jangan') + 0.2)); taruh(hn, [1.85, 2.3 + goyang(t, 1), 0], 0.9 * hadir(t, tg), -0.05); taruh(y1, [2.8, 3.6, 0.5], 0.95 * hadir(t, tg + 0.8));
    kamBiasa(c, t, K);
    O.lencana('Cek nama dan jumlah', 1180, 130, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Tunggu notifikasi sendiri', 1130, 130, hadir(t, tg));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), bg = abang(), kode = kaki(kodeQris()), ps = pesan(), u = uang(), h = buatHp({ jenis: 'cek' }), al = label('Alamat', 1.9, HIJAU, 0.4), nomor = [label('1. Pesan', 1.9, BIRU, 0.36), label('2. Uang', 1.9, ORANYE, 0.36)], y = [centang(), centang()];
  scene.add(orang, bg, kode, ps, u, h, al, ...nomor, ...y);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2, W = [K.W(2, 'nama') - 0.1, K.W(2, 'jumlahnya') - 0.1];
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, kc = halus(maju(t, akhir - 0.2, 0.5)); taruh(orang, [campur(-4.0, -3.4, halus(maju(t, akhir, 0.7))), 0, 0.3], 0.95);
    orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    taruh(kode, [1.4, 0, 0], 1.3 * hadir(t, K.mulai, s1 - 0.05), Math.sin(t) * 0.08); taruh(al, [3.4, 3.5 + goyang(t, 1), 0.5], hadir(t, K.W(0, 'alamat') - 0.15, s1 - 0.05)); al.rotation.z = -0.08;
    const l = halus(maju(t, s1, 1.1)), m = halus(maju(t, K.W(1, 'uangnya') - 0.1, 1.5)), q = hadir(t, s1 - 0.05, s2 - 0.05), e = campur(1.15, 0.8, kc) * hadir(t, s3 - 0.05);
    taruh(ps, d ? [0.6, 0, 0.9] : [campur(-1.8, 3.6, l), 0, 0.5], d ? e : 1.4 * q); ps.userData.atur(t, { jalan: d ? (t < akhir ? 0.4 : 0) : l < 1 ? 1 : 0, cap: 1 });
    taruh(u, d ? [2.2, 0, 1.0] : [campur(-1.8, 1.0, m), m > 0 && m < 1 ? Math.abs(Math.sin(t * 6)) * 0.3 : 0, 0.7], d ? e : 1.5 * (m > 0 ? q : 0)); u.userData.atur(t, d ? [0, 0] : [0.6, 0]);
    nomor.forEach((o, i) => taruh(o, [[3.6, 1.0][i], 3.0, 0.5], hadir(t, i ? K.W(1, 'uangnya') + 1.2 : s1 + 0.9, s2 - 0.05)));
    taruh(h, [1.4, 2.4 + goyang(t), 0], 1.05 * hadir(t, s2, s3 - 0.05), -0.05); h.userData.layar({ jenis: 'cek', sorot: t > W[1] ? 2 : t > W[0] ? 1 : 0 }); y.forEach((o, i) => taruh(o, [2.95, [3.15, 1.95][i], 0.4], 0.8 * hadir(t, W[i] + 0.25, s3 - 0.05)));
    taruh(bg, [4.2, 0, 0.2], campur(0.86, 0.52, kc) * hadir(t, s3 + 0.1), -0.15); bg.userData.atur(t, { kiri: dadah(t + 0.3), senyum: true });
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [s3, [0, 3, 11.8]], [K.selesai, [0, 3, 11.2]]]), [0, 2.4, 0]);
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 330, maju(t, akhir, 0.8), '#8c1d45');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#8fd0ff', bawah: '#dff2ff', tirai: '#5fb4ee', lantai: '#c4e4f8' });
  const orang = tokoh(), kode = kaki(kodeQris()), ps = pesan(), u = uang();
  taruh(orang, [-3.8, -0.6, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'atas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(kode, [3.95, 0, -0.3], 0.95, -0.18); taruh(ps, [0.1, 0, 1.0], 1.15, 0.1); ps.userData.atur(0.42, { jalan: 1, lihat: [0.6, 0], cap: 1 }); taruh(u, [2.0, 0, 0.8], 1.2); u.userData.atur(0.5, [0.4, 0.2]);
  scene.add(orang, kode, ps, u);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['UANGMU', 'LEWAT MANA?'], 'SAAT BAYAR PAKAI QRIS'); } };
}

export const BAB = { pembuka, isi, satu, pesan: pesanBab, uang: uangBab, biaya, aman, penutup };
export const WARNA_BAB = { pembuka: ['#ffb9a3', '#8c2a12'], isi: ['#a9e0f5', '#0f4f6e'], satu: ['#cdbcf8', '#43259b'], pesan: ['#a4ecbf', '#14603a'], uang: ['#ffe08a', '#7a4a00'], biaya: ['#cdbcf8', '#43259b'], aman: ['#ffb9a3', '#8c2a12'], penutup: ['#ffc3d6', '#8c1d45'] };
