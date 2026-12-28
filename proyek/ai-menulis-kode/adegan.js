// Delapan bab "Bagaimana AI bisa menulis kode?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bahan, bola, campur, centang, cincin, grup, hadir, halus, hp, jepit, kanvas, keluar, kotak, kotakBulat, kunci, layar,
  lompat, maju, panggung, papan, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b4fd0', KUNING = '#ffcf3f', ABU = '#5b6785', JINGGA = '#d9661f';
const TAU = Math.PI * 2;
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.3, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const ketik = (t, a, b, n) => Math.floor(jepit((t - a) / (b - a)) * n);

// ---------- robot AI ----------
function robot() {
  const g = grup(), badan = grup(), kepala = grup();
  const PUTIH = '#f4f1ff', LAYAR = '#1b2350', nyala = new THREE.MeshBasicMaterial({ color: '#7fe9ff' });
  g.add(badan);
  badan.add(kotak(1.5, 1.15, 0.95, PUTIH, [0, 1.35, 0], 0.32), kotak(0.95, 0.4, 0.1, UNGU, [0, 1.42, 0.46], 0.08), tabung(0.42, 0.26, 0.3, '#a99be8', [0, 0.68, 0]), tabung(0.22, 0.22, 0.3, '#a99be8', [0, 2.0, 0]));
  badan.add(taruh(papan(0.8, 0.34, [['AI', 0.28, '#ffffff']], { warna: UNGU, tebal: 0.04, r: 0.02 }), [0, 1.42, 0.52]));
  kepala.position.set(0, 2.1, 0);
  kepala.add(kotak(2.1, 1.55, 1.35, PUTIH, [0, 0.82, 0], 0.36), kotak(1.7, 1.12, 0.1, LAYAR, [0, 0.82, 0.66], 0.24), tabung(0.05, 0.05, 0.4, '#a99be8', [0, 1.75, 0], 10));
  const lampu = bola(0.15, '#ffb648', [0, 2.02, 0], 16); kepala.add(lampu);
  for (const s of [-1, 1]) kepala.add(kotak(0.2, 0.6, 0.6, UNGU, [s * 1.1, 0.82, 0], 0.09));
  const mata = [-0.4, 0.4].map((x) => { const m = kotak(0.24, 0.36, 0.04, nyala, [x, 0.95, 0.73], 0.1); m.castShadow = false; kepala.add(m); return m; });
  const senyum = cincin(0.17, 0.04, nyala, [0, 0.56, 0.73], Math.PI); senyum.rotation.z = Math.PI;
  const mulut = kotak(0.4, 0.2, 0.04, nyala, [0, 0.48, 0.73], 0.08);
  for (const m of [senyum, mulut]) m.castShadow = false;
  // kacamata hitam: turun saat ia terlalu yakin
  const HITAM = bahan('#15161d', { roughness: 0.25 }), gaya = grup(kotak(0.76, 0.42, 0.08, HITAM, [-0.43, 0, 0], 0.09), kotak(0.76, 0.42, 0.08, HITAM, [0.43, 0, 0], 0.09), kotak(1.9, 0.1, 0.08, HITAM, [0, 0.15, 0], 0.03));
  for (const x of [-0.6, 0.26]) { const k = kotak(0.07, 0.24, 0.02, '#ffffff', [x, 0.04, 0.045], 0.01); k.rotation.z = -0.5; gaya.add(k); }
  const keringat = grup(bola(0.13, '#8fd0ff', [0, 0, 0], 14), taruh(tabung(0.005, 0.11, 0.22, '#8fd0ff', [0, 0, 0], 14), [0, 0.13, 0]));
  kepala.add(senyum, mulut, gaya, keringat);
  badan.add(kepala);
  const lengan = [-1, 1].map((s) => { const b = grup(kotak(0.32, 0.8, 0.34, '#a99be8', [0, -0.32, 0], 0.14), bola(0.23, PUTIH, [0, -0.82, 0], 16)); b.position.set(s * 0.93, 1.72, 0); badan.add(b); return b; });
  g.userData.kepala = kepala;
  const POSE = { turun: [0, 0.15], jelas: [0.9, 0.3], depan: [1.4, 0.1], samping: [0.2, 1.45], atas: [0.1, 2.5], tulis: [1.1, -0.25] };
  /** yakin: 0..1 kacamata hitam; cemas: 0..1 keringat dan mulut terbalik; ucap: sedang bicara */
  g.userData.atur = (t, { kiri = 'turun', kanan = 'turun', lihat = [0, 0], yakin = 0, cemas = 0, ucap = false } = {}) => {
    badan.position.y = 0.16 + Math.sin(t * 2.3) * 0.07;
    kepala.rotation.set(-lihat[1] * 0.15, lihat[0] * 0.3, Math.sin(t * 1.5) * 0.03);
    const kedip = (t + 0.9) % 3.1 < 0.12 ? 0.12 : 1;
    mata.forEach((m, i) => { m.scale.set(1 + cemas * 0.2, kedip * (1 + cemas * 0.2), 1); m.position.x = (i ? 0.4 : -0.4) + lihat[0] * 0.09; });
    mulut.visible = ucap; mulut.scale.y = 0.5 + 0.9 * Math.abs(Math.sin(t * 13));
    senyum.visible = !ucap; senyum.rotation.z = cemas > 0.5 ? 0 : Math.PI; senyum.position.y = cemas > 0.5 ? 0.42 : 0.56;
    taruh(gaya, [0, campur(2.4, 0.97, keluar(yakin)), 0.82], yakin > 0.02 ? 1 : 0);
    taruh(keringat, [0.93, 1.35 - ((t * 0.7) % 1) * 0.35, 0.72], cemas);
    [kiri, kanan].forEach((n, i) => { const p = typeof n === 'string' ? POSE[n] : n; lengan[i].rotation.set(-p[0] + Math.sin(t * 2.4 + i) * 0.06, 0, (i ? 1 : -1) * p[1]); });
    lampu.position.y = 2.02 + Math.sin(t * 6) * 0.02;
  };
  g.userData.atur(0);
  return g;
}

// ---------- kode ----------
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", Consolas, monospace';
const WARNA_KODE = [[/^(function|const|return|if)\b/, '#ff8fb8'], [/^(hargaDiskon|tombol|warna|menu)\b/, '#7fd0ff'], [/^\d+/, '#ffd479'], [/^[a-zA-Z]+/, '#f2f5ff'], [/^[{}()]/, '#c9a8ff'], [/^\s+/, '#ffffff'], [/^./, '#7fe9c0']];
/** Menulis satu baris kode berwarna; hanya n huruf pertama yang tampil. */
function barisKode(x, teks, a, b, u, n = 1e9) {
  x.font = `700 ${u}px ${MONO}`; x.textAlign = 'left'; x.textBaseline = 'middle';
  const w = x.measureText('M').width;
  for (let i = 0; i < teks.length && i < n; ) {
    const [pola, warna] = WARNA_KODE.find(([p]) => p.test(teks.slice(i))), kata = teks.slice(i).match(pola)[0];
    x.fillStyle = warna; x.fillText(kata.slice(0, Math.max(0, n - i)), a + i * w, b); i += kata.length;
  }
  return a + Math.min(n, teks.length) * w;
}
const SALAH = ['function hargaDiskon(harga, persen) {', '  return harga - persen', '}'];
const BENAR = ['function hargaDiskon(harga, persen) {', '  const diskon = harga * persen / 100', '  return harga - diskon', '}'];
const panjang = (b) => b.reduce((n, s) => n + s.length, 0);
/** Layar editor. Keadaan: b baris, n huruf tampil, s baris yang disorot, w warna sorotan. */
function editor(w = 5.9, h = 3.1, awal = { b: BENAR }) {
  const S = 200, g = grup(kotak(w + 0.22, h + 0.22, 0.2, '#ffffff', [0, 0, 0], 0.16));
  const k = kanvas(w * S, h * S, (x, cw, ch, s) => {
    const { b, n = 1e9, s: sorot = -1, w: warna = '#4a3a86', nama = 'diskon.js' } = s ?? awal, u = 45, y0 = 78 + (ch - 78 - b.length * 86) / 2 + 43;
    kotakBulat(x, 0, 0, cw, ch, 24, '#1d2145'); kotakBulat(x, 0, 0, cw, 78, 24, '#2f3566'); x.fillStyle = '#2f3566'; x.fillRect(0, 40, cw, 38);
    ['#ff6b5e', '#ffcf3f', '#4fd894'].forEach((c, i) => { x.beginPath(); x.arc(42 + i * 40, 39, 12, 0, 7); x.fillStyle = c; x.fill(); }); tulis(x, nama, cw / 2, 41, 36, '#dfe3ff', 'center', 800);
    let sisa = n;
    b.forEach((q, i) => {
      const y = y0 + i * 86; if (i === sorot) kotakBulat(x, 14, y - 41, cw - 28, 82, 16, warna);
      tulis(x, String(i + 1), 48, y, 32, '#8189c0', 'center', 700);
      if (sisa > 0) { const a = barisKode(x, q, 88, y, u, sisa); if (sisa <= q.length) { x.fillStyle = '#ffcf3f'; x.fillRect(a + 4, y - 28, 6, 56); } }
      sisa -= q.length;
    });
  });
  g.add(layar(w, h, k.tex, [0, 0, 0.11])); g.userData.layar = (s) => k.ulang(s);
  return g;
}
/** Balok potongan kode (token). */
function balok(teks, warna = UNGU, u = 0.44) {
  const w = Math.max(0.8, teks.length * u * 0.62 + 0.4);
  const g = papan(w, u * 1.9, [[teks, u, '#ffffff']], { warna, tebal: 0.45, r: 0.16 }); g.userData.w = w; return g;
}
/** Menjajarkan balok mulai dari x; mengembalikan titik tengah tiap balok. */
const jajar = (b, x, jarak = 0.1) => b.map((o) => { const p = x + o.userData.w / 2; x += o.userData.w + jarak; return p; });

// ---------- properti ----------
function berkas(nama, warna = BIRU, w = 1.75) {
  const g = grup(kotak(w, 2.0, 0.14, '#ffffff', [0, 0, 0], 0.08), taruh(label(nama, w - 0.16, warna, 0.27), [0, 0.68, 0.08]));
  [0.8, 0.55, 0.7, 0.4].forEach((p, i) => g.add(kotak((w - 0.4) * p, 0.1, 0.04, ['#ff8fb8', '#7fb2ff', '#b9c2d8', '#6fd6b4'][i], [-(w - 0.4) * (1 - p) / 2 + (i % 2) * 0.12, 0.2 - i * 0.26, 0.08], 0.03)));
  return g;
}
/** Kartu tes: nama kasus dan hasilnya. Keadaan: 'tunggu', 'gagal', 'lulus', atau 'tanya'. */
function kartuTes(teks, w = 3.4, h = 0.8) {
  const g = grup(kotak(w, h, 0.18, '#ffffff', [0, 0, 0], 0.14));
  const k = kanvas(w * 200, h * 200, (x, cw, ch, s = 'tunggu') => {
    const r = ch * 0.3, [c, q] = { tunggu: ['#c5cde0', '…'], gagal: ['#e2574c', '×'], lulus: ['#2fbf7f', '✓'], tanya: ['#ef9a2d', '?'] }[s];
    x.beginPath(); x.arc(ch / 2, ch / 2, r, 0, 7); x.fillStyle = c; x.fill(); tulis(x, q, ch / 2, ch / 2 + 2, r * 1.5, '#ffffff'); tulis(x, teks, ch, ch / 2 + 2, 62, TINTA, 'left', 900, cw - ch - 20);
  });
  g.add(layar(w, h, k.tex, [0, 0, 0.1])); g.userData.layar = (s) => k.ulang(s); return g;
}
function toga() {
  const p = kotak(1.7, 0.1, 1.7, '#2a3060', [0, 0.3, 0], 0.03); p.rotation.y = Math.PI / 4;
  return grup(tabung(0.62, 0.66, 0.4, '#2a3060', [0, 0.08, 0]), p, kotak(0.05, 0.62, 0.05, KUNING, [0.92, 0.02, 0.3], 0.02), bola(0.1, KUNING, [0.92, -0.3, 0.3], 10));
}
function kopi() {
  const w = wajah(0.2, 0.09, 0.56, 0.05), pegang = cincin(0.3, 0.09, '#ffffff', [0.62, 0, 0]);
  const g = grup(tabung(0.6, 0.5, 1.1, '#ffffff', [0, 0, 0], 36), tabung(0.52, 0.52, 0.04, '#6b3f22', [0, 0.55, 0], 36), pegang, w), asap = [0, 1, 2].map(() => bola(0.12, bahan('#ffffff', { transparent: true, opacity: 0.6 }), [0, 0, 0], 12)); g.add(...asap);
  g.userData.atur = (t) => { w.userData.atur(t); asap.forEach((o, i) => { const k = (t * 0.5 + i / 3) % 1; taruh(o, [Math.sin(k * 6 + i) * 0.15, 0.7 + k * 0.9, 0], 1 - k); }); }; g.userData.atur(0); return g;
}
function meja(w = 5.6) {
  return grup(kotak(w, 0.24, 2.4, '#d99a62', [0, 1.2, 0], 0.08), ...[-1, 1].flatMap((s) => [-0.9, 0.9].map((z) => kotak(0.24, 1.15, 0.24, '#b4753f', [s * (w / 2 - 0.3), 0.58, z], 0.05))));
}
function kutu() {
  const w = wajah(0.17, 0.08, 0.36, 0.5), g = grup(bola(0.55, '#e2574c', [0, 0, 0], 26), bola(0.36, TINTA, [0, 0.5, 0.05], 20), kotak(0.05, 0.95, 0.06, TINTA, [0, -0.05, 0.53], 0.02), ...[[-0.25, 0.1], [0.25, 0.05], [-0.22, -0.25], [0.24, -0.27]].map(([a, b]) => bola(0.09, TINTA, [a, b, 0.44], 10)), w);
  const kaki = [-1, 1].flatMap((s) => [0.25, 0, -0.25].map((y) => { const k = kotak(0.5, 0.08, 0.08, TINTA, [s * 0.65, y, 0], 0.03); k.rotation.z = s * y; g.add(k); return k; }));
  w.children.slice(0, 2).forEach((m) => { m.children[0].material = bahan('#ffffff'); m.children[1].material = bahan(TINTA); }); w.children[2].material = bahan('#ffffff');
  g.userData.atur = (t) => { w.userData.atur(t); kaki.forEach((k, i) => (k.position.y = [0.25, 0, -0.25][i % 3] + Math.sin(t * 12 + i * 2) * 0.05)); }; g.userData.atur(0); return g;
}
function koin() {
  const d = tabung(0.38, 0.38, 0.13, '#f2b632', [0, 0, 0], 32); d.rotation.x = Math.PI / 2;
  return grup(d, taruh(papan(0.48, 0.34, [['Rp', 0.29, '#7a5510']], { warna: '#ffd76a', tebal: 0.03, r: 0.01 }), [0, 0, 0.07]));
}
function kemudi() {
  const g = grup(cincin(0.95, 0.15, '#2a3963', [0, 0, 0]), bola(0.28, KUNING, [0, 0, 0.05], 20));
  for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + Math.PI / 2, q = kotak(0.2, 0.85, 0.16, '#2a3963', [Math.cos(a) * 0.48, Math.sin(a) * 0.48, 0], 0.05); q.rotation.z = a - Math.PI / 2; g.add(q); }
  return g;
}
const kaca = () => { const g = grup(cincin(0.72, 0.12, TINTA, [0, 0, 0]), kotak(0.22, 1.1, 0.22, '#e2574c', [0.86, -0.92, 0], 0.09)); g.children[1].rotation.z = 0.75; return g; };
const tanya = (u = 1.6) => papan(1.7, 2.0, [['?', u, '#ffffff']], { warna: UNGU, tebal: 0.4, r: 0.25 });

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' });
  const orang = tokoh(), r = robot(), e = editor(), T = toga(), C = kopi(), X = [silang(), silang()], Q = tanya(); scene.add(orang, r, e, T, C, ...X, Q);
  const s1 = K.S(1), s2 = K.S(2), kd = K.W(0, 'Beberapa') - 0.1, judul = K.E(2) + 0.1, tg = K.W(1, 'kuliah') - 0.3, kp = K.W(1, 'begadang') - 0.3;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul, 0.6));
    taruh(orang, [campur(-4.2, -3.9, j), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: t < s1 ? 'jelas' : t > s2 && t < judul ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t > K.W(0, 'kodenya') && t < s1 ? 0.9 : 0, senyum: t > judul });
    taruh(r, [4.35, 0, 0.2], 0.9 * (1 - j), -0.25); r.userData.atur(t, { kiri: t > kd && t < s1 ? 'tulis' : t > tg && t < s2 ? 'samping' : 'turun', kanan: t > kd && t < s1 ? 'tulis' : 'turun', lihat: [-0.6, 0], yakin: t < s1 ? 0 : maju(t, s1, 0.4) * (1 - maju(t, s2, 0.3)) });
    taruh(e, [0.1, 2.75 + goyang(t, 0, 0.03), 0], 0.84 * hadir(t, 0.2, s1 - 0.05)); e.userData.layar({ b: BENAR, n: ketik(t, kd, K.E(0) - 0.2, panjang(BENAR) + 1) });
    taruh(T, [-1.0, 3.0 + goyang(t), 0.4], 1.15 * hadir(t, tg, s2 - 0.05), 0.2); T.rotation.x = 0.35; taruh(C, [1.7, 2.85 + goyang(t, 1), 0.4], 1.15 * hadir(t, kp, s2 - 0.05)); C.userData.atur(t);
    X.forEach((o, i) => taruh(o, [[-1.0, 1.7][i], 2.95, 1.3], 1.15 * hadir(t, [tg, kp][i] + 0.55, s2 - 0.05)));
    taruh(Q, [0.3, 2.9 + goyang(t, 0, 0.09), 0.4], 1.2 * hadir(t, s2, judul), Math.sin(t * 2) * 0.35);
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [judul, [0, 3, 12]], [K.selesai, [0, 3, 11.7]]]));
    O.gelembung('Buatkan fungsi harga diskon', orang, [0.9, 4.75, 0], hadir(t, K.W(0, 'buatkan') - 0.1, s1 - 0.1));
    if (t > judul) O.judulBesar(['Bagaimana AI', 'menulis kode?'], 'DARI POLA SAMPAI TES', 1270, 400, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. belajar ----------
const FILE = [['toko.js', BIRU], ['game.py', HIJAU], ['web.html', JINGGA], ['kasir.php', UNGU], ['peta.java', MERAH], ['musik.go', '#1f8fa3']];
function belajar(K) {
  const scene = panggung({ atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' });
  const orang = tokoh(), e = editor(), r = robot(), F = Array.from({ length: 12 }, (_, i) => berkas(...FILE[i % 6]));
  const kr = ['(', 'harga', ')'].map((s, i) => balok(s, i === 1 ? BIRU : UNGU, 0.62)), sy = ['if', '( syarat )'].map((s, i) => balok(s, i ? JINGGA : MERAH, 0.62));
  const satu = berkas('toko.js', BIRU), dua = berkas('toko.js', BIRU), no = silang(), ya = centang(), pola = ['return', 'harga', '-', 'diskon'].map((s, i) => balok(s, [MERAH, BIRU, HIJAU, UNGU][i], 0.4)), l = [label('menyalin', 2.0, MERAH), label('menyusun', 2.1, HIJAU)];
  scene.add(orang, e, r, ...F, ...kr, ...sy, satu, dua, no, ya, ...pola, ...l);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ku = K.W(2, 'Kurung') - 0.1, tt = K.W(2, 'ditutup') - 0.2, kf = K.W(2, 'Setelah') - 0.1, ks = K.W(2, 'syarat') - 0.2, sn = K.W(3, 'Dia menyusun') - 0.1, XK = jajar(kr, 0.0), XS = jajar(sy, -0.35);
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > s1 && t < s2 ? 'jelas' : 'tunjuk' });
    taruh(e, [1.75, 2.8 + goyang(t, 0, 0.03), 0], 0.98 * hadir(t, K.mulai + 0.2, s1 - 0.05)); e.userData.layar({ b: BENAR, s: t > K.W(0, 'aturannya') ? Math.floor((t - K.W(0, 'aturannya')) * 2.5) % 4 : -1 });
    taruh(r, [2.6, 0, 0], 1.08 * hadir(t, s1, ku), -0.15); r.userData.atur(t, { kiri: 'atas', kanan: 'atas', lihat: [-0.5, 0.4] });
    F.forEach((o, i) => { const k = maju(t, s1 + 0.1 + i * 0.32, 1.1), kanan = i % 2; taruh(o, lompat([kanan ? 6.6 : -2.6, 1.3 + (i % 3) * 0.7, 1.4], [2.6, 3.9, -1.3], 1.3, halus(k)), k > 0 && k < 1 && t < s2 ? 0.85 * (1 - 0.85 * halus((k - 0.6) / 0.4)) : 0); o.rotation.z = (kanan ? -1 : 1) * k * 0.8; });
    kr.forEach((o, i) => { const a = i === 2 ? tt : ku + i * 0.25, k = pegasX(t, a); taruh(o, [XK[i] + (1 - k) * 1.6, 3.85, 0.3], hadir(t, a, s3 - 0.05)); });
    sy.forEach((o, i) => { const a = i ? ks : kf + 0.15, k = pegasX(t, a); taruh(o, [XS[i] + (1 - k) * 1.6, 2.05, 0.3], hadir(t, a, s3 - 0.05)); });
    const b = hadir(t, s3); taruh(satu, [-0.95, 3.35, 0], 0.9 * b); taruh(dua, [0.15 - 0.7 * (1 - b), 2.95, 0.3], 0.9 * hadir(t, s3 + 0.3)); taruh(no, [-0.35, 3.15, 0.9], 1.15 * hadir(t, K.W(3, 'tidak') - 0.1)); taruh(l[0], [-0.4, 1.45, 0.5], b);
    pola.forEach((o, i) => { taruh(o, [3.6 + (i % 2 ? 0.12 : -0.12), 4.35 - i * 0.8 + (1 - pegasX(t, sn + i * 0.22)) * 1.2, 0.3], hadir(t, sn + i * 0.22)); }); taruh(l[1], [3.6, 1.05, 0.6], hadir(t, sn)); taruh(ya, [2.0, 2.95, 0.7], 0.75 * hadir(t, sn + 1.1));
    kamBiasa(c, t, K);
    O.lencana('Kode = teks + aturan ketat', 1130, 72, hadir(t, K.W(0, 'teks'), s1 - 0.1)); O.lencana('Belajar dari teks dan kode', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Menangkap pola', 1130, 72, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Kode baru dari pola lama', 1130, 72, hadir(t, sn + 0.5));
  } };
}
const pegasX = (t, a) => keluar(maju(t, a, 0.45));

// ---------- 2. token ----------
const PIL = [['diskon', 91, '#2fbf7f'], ['persen', 8, '#8a96b8'], ['kucing', 1, '#8a96b8']];
function token(K) {
  const scene = panggung({ atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' });
  const orang = tokoh(), r = robot(), pr = berkas('program', UNGU, 2.2), no = silang(), T = ['return', 'harga', '-', 'diskon'].map((s, i) => balok(s, [MERAH, BIRU, HIJAU, UNGU][i], 0.38)), kosong = papan(1.8, 0.72, [['?', 0.52, '#7a4a00']], { warna: '#ffe9b0', tebal: 0.4, r: 0.16 }), lt = label('token', 1.5, TINTA, 0.38);
  const P = grup(kotak(5.0, 2.5, 0.18, '#ffffff', [0, 0, 0], 0.16)), k = kanvas(1000, 500, (x, w, h, s = { k: 0 }) => {
    tulis(x, 'Potongan berikutnya?', 40, 56, 44, ABU, 'left', 800); tulis(x, 'angka ilustrasi', w - 40, 56, 30, '#7a86a3', 'right', 800);
    PIL.forEach(([q, n, c], i) => { const y = 160 + i * 122; tulis(x, q, 40, y, 56, TINTA, 'left'); kotakBulat(x, 270, y - 38, 520, 76, 20, '#eef1f8'); kotakBulat(x, 270, y - 38, Math.max(20, 5.2 * n * s.k), 76, 20, c); tulis(x, `${Math.round(n * s.k)}%`, w - 40, y, 52, i ? ABU : HIJAU, 'right'); });
  }); P.add(layar(5.0, 2.5, k.tex, [0, 0, 0.1]));
  const H = hp((x, w, h) => { x.fillStyle = '#eaf0ff'; x.fillRect(0, 0, w, h); kotakBulat(x, 40, 330, 440, 130, 40, '#ffffff'); tulis(x, 'Aku lagi di', 80, 396, 66, TINTA, 'left'); kotakBulat(x, 0, 640, w, 590, 0, '#cfd8ee'); ['rumah', 'jalan', 'kantor'].forEach((q, i) => { kotakBulat(x, 14 + i * 194, 660, 184, 104, 24, i ? '#ffffff' : KUNING); tulis(x, q, 106 + i * 194, 714, 50, TINTA); }); for (let a = 0; a < 3; a++) for (let b = 0; b < 8 - a; b++) kotakBulat(x, 24 + a * 36 + b * 70, 800 + a * 116, 58, 96, 14, '#ffffff'); kotakBulat(x, 150, 1142, 300, 64, 14, '#ffffff'); });
  scene.add(orang, r, pr, no, ...T, kosong, lt, P, H);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), X = jajar(T, -2.0, 0.1), at = [K.W(1, 'satu'), K.W(1, 'token'), K.W(1, 'Lalu') + 0.1, K.W(2, 'diskon') - 0.15], lalu = K.W(2, 'lalu') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > at[3] && t < s3 });
    const rx = campur(3.6, 4.75, halus(maju(t, s1 - 0.2, 0.5)));
    taruh(r, [rx, 0, campur(0, -1.2, halus(maju(t, s1 - 0.2, 0.5)))], campur(1.05, 0.85, halus(maju(t, s1 - 0.2, 0.5))), -0.25); r.userData.atur(t, { kiri: t > s1 && t < s2 ? 'depan' : 'jelas', lihat: [-0.7, 0.1], yakin: t > s3 + 1.5 ? maju(t, K.W(3, 'jauh'), 0.4) : 0 });
    taruh(pr, [0.3, 2.85 + goyang(t), 0], 1.35 * hadir(t, K.mulai + 0.2, s1 - 0.05)); taruh(no, [0.3, 2.85, 0.8], 1.6 * hadir(t, K.W(0, 'tidak') - 0.1, s1 - 0.05));
    const y = campur(2.9, 4.2, halus(maju(t, s2 - 0.3, 0.5)));
    T.forEach((o, i) => { const q = pegasX(t, at[i]); taruh(o, [campur(4.2, X[i], q), y + 1.4 * Math.sin(q * Math.PI) * 0.7, 0.4], hadir(t, at[i], s3 - 0.05)); });
    taruh(kosong, [X[3], y, 0.3], hadir(t, lalu, at[3] + 0.1)); taruh(lt, [X[0], y - 0.85, 0.5], hadir(t, K.W(1, 'namanya') - 0.1, s2 - 0.3));
    taruh(P, [1.05, 2.2 + goyang(t, 1, 0.03), 0.2], 0.92 * hadir(t, lalu + 0.2, s3 - 0.05)); k.ulang({ k: +keluar(maju(t, K.W(2, 'Di sini'), 1)).toFixed(2) });
    taruh(H, [1.0, 2.75 + goyang(t), 0.4], 0.98 * hadir(t, s3), -0.12 + goyang(t, 0, 0.06));
    kamBiasa(c, t, K);
    O.lencana('Tidak sekaligus jadi', 1130, 72, hadir(t, K.W(0, 'tidak') + 0.2, s1 - 0.1)); O.lencana('Token = potongan kecil teks', 1130, 72, hadir(t, K.W(1, 'token'), s2 - 0.3)); O.lencana('Mirip saran kata', 1130, 72, hadir(t, s3 + 0.2));
    O.lencana('Pilih yang paling cocok', 1130, 72, hadir(t, lalu, s3 - 0.1));
  } };
}

// ---------- 3. konteks ----------
function konteks(K) {
  const scene = panggung({ atas: '#9fe3e6', bawah: '#e2f8f8', tirai: '#6fcdd2', lantai: '#c3eeee' });
  const orang = tokoh(), r = robot(), M = meja(5.4), B = [berkas('permintaan', UNGU, 1.85), berkas('diskon.js', BIRU), berkas('toko.js', HIJAU)], jauh = berkas('aturan.md', MERAH), l = label('KONTEKS', 2.4, TINTA, 0.42), Q = [tanya(1.5), tanya(1.5)], X = label('tidak terlihat', 2.6, MERAH, 0.34); scene.add(orang, r, M, ...B, jauh, l, ...Q, X);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), at = [K.W(1, 'permintaan'), K.W(1, 'file yang'), K.W(1, 'file lain')].map((v) => v - 0.1), fl = K.W(3, 'File') - 0.1, tl = K.W(3, 'tidak ikut') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > s1 && t < s2 ? 'jelas' : 'tunjuk' });
    taruh(r, [0.9, 0.35, -1.6], 1.05 * hadir(t, K.mulai + 0.1)); r.userData.atur(t, { kiri: t < s1 ? 'jelas' : 'turun', kanan: t < s1 ? 'jelas' : 'turun', lihat: t > fl ? [-0.2, -0.2] : [Math.sin(t * 1.3) * 0.5, t < s1 ? 0.2 : -0.4], cemas: t < s1 || t > tl ? hadir(t, K.S(0) + 0.3) : 0 });
    Q.forEach((o, i) => taruh(o, [i ? 3.3 : -1.5, 3.4 + goyang(t, i * 2, 0.12), 0], 0.75 * hadir(t, K.S(0) + 0.3 + i * 0.3, s1 - 0.1), Math.sin(t * 2 + i) * 0.3));
    taruh(M, [0.9, 0, 0.6], hadir(t, s1 - 0.1));
    B.forEach((o, i) => { const q = halus(maju(t, at[i], 0.7)); taruh(o, lompat([-3.2, 2.2, 1.6], [-0.85 + i * 1.75, 1.95, 1.35], 1.5, q), 0.78 * hadir(t, at[i])); o.rotation.x = -0.35; });
    taruh(l, [0.9, 1.08, 1.95], 0.78 * hadir(t, K.W(2, 'konteks') - 0.1));
    const p = pegasX(t, fl); taruh(jauh, [4.5, campur(3.0, 1.3, p), 1.2], 0.78 * hadir(t, fl), -0.25); jauh.rotation.z = -0.16 * p; taruh(X, [4.1, 3.1 + goyang(t), 0.9], 0.85 * hadir(t, tl));
    kamBiasa(c, t, K);
    O.lencana('Perlu tahu isi proyek', 1130, 72, hadir(t, K.S(0) + 0.8, s1 - 0.1)); O.lencana('Bahan yang dikirim ke AI', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Konteks = meja kerja AI', 1130, 72, hadir(t, K.W(2, 'Ibaratnya'), s3 - 0.1)); O.lencana('Mejanya terbatas', 1130, 72, hadir(t, s3 + 0.3));
  } };
}

// ---------- 4. agen ----------
function agen(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d59b', lantai: '#cdf0da' });
  const orang = tokoh(), r = robot(), e = editor(5.9, 2.35), tes = kartuTes('Rp50.000, diskon 10% = Rp45.000', 5.7, 0.8), hs = [papan(3.6, 1.0, [['Hasil: Rp49.990', 0.4, MERAH]], { tebal: 0.16 }), papan(3.6, 1.0, [['Hasil: Rp45.000', 0.4, HIJAU]], { tebal: 0.16 })];
  const L = [['Rencanakan', 2.7, UNGU], ['Kerjakan', 2.3, BIRU], ['Periksa', 2.0, JINGGA], ['Ulangi', 1.9, HIJAU]].map((q) => label(...q, 0.4)), P = [[1.7, 4.4], [4.35, 2.75], [1.7, 1.1], [-0.95, 2.75]], cc = cincin(1, 0.035, '#ffffff', [0, 0, 0]), bl = bola(0.2, KUNING, [0, 0, 0], 18);
  scene.add(orang, r, e, tes, ...hs, ...L, cc, bl);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), jl = K.W(0, 'menjalankan') - 0.1, ga = K.W(2, 'hasilnya') - 0.1, bk = K.W(3, 'memperbaiki') - 0.1, lu = K.W(3, 'Nah') - 0.1, wl = [K.W(4, 'Rencanakan'), K.W(4, 'kerjakan'), K.W(4, 'periksa'), K.W(4, 'ulangi')].map((v) => v - 0.1);
  return { scene, gambar(t, c, O) {
    const putar = t > s4 - 0.05, lulus = t > lu, merah = t > ga && !lulus;
    pandu(orang, t, O, { senyum: lulus, kejut: merah && t < s3 ? 0.8 : 0 }); 
    if (putar) taruh(r, [1.7, 1.65, 0], 0.5 * hadir(t, s4)); else taruh(r, [4.75, 0.1, 0], 0.62 * hadir(t, K.mulai + 0.1, s4 - 0.1), -0.3);
    r.userData.atur(t, { kiri: putar ? 'jelas' : t < jl || (t > bk && t < lu) ? 'tulis' : 'jelas', kanan: t < jl || (t > bk && t < lu) ? 'tulis' : 'turun', lihat: putar ? [0, 0] : [-0.7, 0.3], cemas: merah && t < bk ? 1 : 0 });
    const ed = hadir(t, K.mulai + 0.2, s4 - 0.1); taruh(e, [1.35, 3.6 + goyang(t, 0, 0.02), 0], 0.96 * ed);
    e.userData.layar(t < bk ? { b: SALAH, n: ketik(t, K.S(0), jl, panjang(SALAH) + 1), s: merah ? 1 : -1, w: '#8c2f3f' } : { b: BENAR.slice(0, 3), n: SALAH[0].length + ketik(t, bk, lu - 0.5, BENAR[1].length + BENAR[2].length + 1), s: lulus ? 2 : -1, w: '#1f6b4c' });
    taruh(tes, [1.0, 1.9, 0.5], 0.9 * hadir(t, s1, s4 - 0.1)); tes.userData.layar(lulus ? 'lulus' : merah ? 'gagal' : 'tunggu');
    taruh(hs[0], [0.6, 0.98, 0.8], 0.95 * hadir(t, ga, lu)); taruh(hs[1], [0.6, 0.98, 0.8], 0.95 * hadir(t, lu, s4 - 0.1));
    L.forEach((o, i) => { const a = hadir(t, wl[i]); taruh(o, [...P[i], 0.5], a); }); taruh(cc, [1.7, 2.75, 0.1], hadir(t, s4)); cc.scale.set(2.65, 1.65, 1);
    const f = TAU * 0.25 - t * 2.2; taruh(bl, [1.7 + Math.cos(f) * 2.65, 2.75 + Math.sin(f) * 1.65, 0.15], hadir(t, s4 + 0.2));
    kamBiasa(c, t, K);
    O.lencana('Agen: menulis + menjalankan', 1130, 72, hadir(t, jl, s1 - 0.1)); O.lencana('Tes: hasilnya harus Rp45.000', 1130, 72, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Gagal: persen dianggap rupiah', 1130, 72, hadir(t, ga + 0.6, s3 - 0.1)); O.lencana('Rumus diperbaiki, tes lulus', 1130, 72, hadir(t, lu, s4 - 0.1));
  } };
}

// ---------- 5. batas ----------
function batas(K) {
  const scene = panggung({ atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f79f78', lantai: '#f8dac9' });
  const orang = tokoh(), r = robot(), stop = papan(3.0, 1.5, [['Eits,', 0.42, MERAH], ['tunggu dulu!', 0.42, TINTA]]), nota = papan(4.4, 3.0, [['TOKO KAMU', 0.36, ABU], ['Belanja  Rp50.000', 0.4], ['Diskon  150%', 0.4, UNGU], ['Bayar  -Rp25.000', 0.48, MERAH]]), D = Array.from({ length: 6 }, koin), T = [kartuTes('Diskon 10%', 4.2, 0.95), kartuTes('Diskon 25%', 4.2, 0.95), kartuTes('Diskon 150%: tidak diminta', 5.6, 0.95)], e = editor(5.9, 3.1), B = [kutu(), kutu(), kutu()];
  scene.add(orang, r, stop, nota, ...D, ...T, e, ...B);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), mn = K.W(1, 'Harganya') - 0.1, by = K.W(1, 'membayar') - 0.2, kn = K.W(2, 'karena') - 0.1, pr = K.W(3, '45 persen') - 0.2, tu = K.W(0, 'Tunggu') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t < tu ? 'pikir' : t > mn && t < s2 ? 'atas' : 'tunjuk', kejut: t > mn && t < s2 ? 1 : 0 });
    taruh(r, [2.4, 0, 0], 1.05 * hadir(t, K.mulai + 0.1, s1 - 0.05), -0.2); r.userData.atur(t, { kiri: 'jelas', kanan: 'jelas', lihat: [-0.6, 0], yakin: maju(t, K.S(0) + 0.5, 0.4) * (1 - maju(t, tu, 0.3)) });
    taruh(stop, [-0.95, 3.9 + goyang(t), 0.8], 0.95 * hadir(t, tu, s1 - 0.05));
    taruh(nota, [2.2, 2.75 + goyang(t, 0, 0.03), 0], 1.12 * hadir(t, s1, s2 - 0.05), -0.08);
    D.forEach((o, i) => { const q = ((t - by) * 0.7 + i / 6) % 1; taruh(o, lompat([-0.3, 2.2, 0.8], [-3.6, 1.6, 1.4], 1.5, q), t > by && t < s2 ? Math.min(1, q * 6, (1 - q) * 6) : 0, t * 3 + i); });
    T.forEach((o, i) => { taruh(o, [i > 1 ? 1.85 : 1.15, 4.2 - i * 1.25, 0.3], hadir(t, i > 1 ? kn : s2 + i * 0.3, s3 - 0.05)); o.userData.layar(i > 1 ? 'tanya' : 'lulus'); });
    taruh(e, [1.7, 2.75 + goyang(t, 0, 0.03), 0], hadir(t, s3, pr)); e.userData.layar({ b: BENAR });
    B.forEach((o, i) => { taruh(o, t < pr ? [[0.2, 3.5, 2.2][i] + Math.sin(t * 0.9 + i * 2) * 0.5, [3.4, 3.1, 1.75][i], 0.7] : [[-0.9, 4.55, 4.5][i], [1.2, 1.3, 4.25][i], 0.6], 0.72 * hadir(t, K.W(3, 'kode') - 0.2 + i * 0.25)); o.rotation.z = Math.sin(t * 2 + i * 2) * 0.3; o.userData.atur(t); });
    kamBiasa(c, t, K);
    O.lencana('Diskon 150%?', 1130, 72, hadir(t, s1 + 0.2, mn)); O.lencana('Kodenya jalan, hasilnya konyol', 1130, 72, hadir(t, mn + 0.3, s2 - 0.1)); O.lencana('Tes cuma cek yang diminta', 1130, 72, hadir(t, kn, s3 - 0.1));
    O.angka('45%', 'kasus uji punya celah keamanan', 'Veracode, 2025: 80 tugas koding, lebih dari 100 model AI', 1250, 330, hadir(t, pr));
  } };
}

// ---------- 6. tips ----------
function tips(K) {
  const scene = panggung({ atas: '#ffb9cf', bawah: '#ffeaf1', tirai: '#f58fb0', lantai: '#fbd6e2' });
  const orang = tokoh(), A = ['Masukan: harga, persen', 'Hasil: harga akhir', 'Batasan: diskon 0 sampai 100'].map((s) => kartuTes(s, 5.8, 1.0)), tg = Array.from({ length: 4 }, (_, i) => papan(1.35, 0.8 + i * 0.62, [[String(i + 1), 0.55, '#ffffff']], { warna: [BIRU, HIJAU, JINGGA, UNGU][i], tebal: 1.1, r: 0.12 })), y = tg.map(() => centang()), T = ['Diskon 10%', 'Diskon 0%', 'Diskon 150%', 'Harga kosong'].map((s) => kartuTes(s, 4.2, 0.85)), e = editor(5.9, 3.1), g = kaca(), r = robot(), an = label('kasus aneh', 2.1, MERAH, 0.34), at = label('Baris 2: menghitung diskon', 5.0, UNGU, 0.36);
  scene.add(orang, ...A, ...tg, ...y, ...T, e, g, r, an, at);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), wa = ['masukan', 'hasil', 'batasannya'].map((q) => K.W(0, q) - 0.1), wn = K.W(2, 'termasuk') - 0.1, pj = K.W(3, 'dijelaskan') - 0.4;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    A.forEach((o, i) => { taruh(o, [1.85, 4.15 - i * 1.3 + goyang(t, i, 0.02), 0.2], hadir(t, wa[i], s1 - 0.05)); o.userData.layar('lulus'); });
    tg.forEach((o, i) => { const a = s1 + 0.1 + i * 0.4, h = 0.8 + i * 0.62; taruh(o, [-0.6 + i * 1.5, 0.75 + h / 2, 0.1], hadir(t, a, s2 - 0.05)); taruh(y[i], [-0.6 + i * 1.5, 1.3 + h, 0.4], 0.55 * hadir(t, a + 0.7, s2 - 0.05)); });
    T.forEach((o, i) => { taruh(o, [1.2, 4.4 - i * 1.05, 0.2], hadir(t, i > 1 ? wn + (i - 2) * 0.35 : s2 + i * 0.3, s3 - 0.05)); o.userData.layar('lulus'); }); taruh(an, [4.45, 1.78 + goyang(t), 0.6], hadir(t, wn + 0.6, s3 - 0.05));
    const ln = Math.floor(jepit((t - s3 - 0.4) / 2.6) * 3.99), ed = hadir(t, s3); taruh(e, [1.35, 3.1, 0], 0.94 * ed); e.userData.layar({ b: BENAR, s: t > pj ? 1 : ln });
    taruh(g, [campur(0.4 + Math.sin(t * 2.2) * 1.2, 2.9, halus(maju(t, pj, 0.5))), campur(3.85, 2.2, jepit((t - s3 - 0.4) / 2.6)), 0.9], 0.8 * ed); taruh(r, [4.7, 0.1, 0], 0.62 * hadir(t, pj - 0.2), -0.35); taruh(at, [1.35, 1.1, 0.6], hadir(t, pj + 0.2)); r.userData.atur(t, { kiri: 'jelas', lihat: [-0.7, 0], ucap: t > pj + 0.3 && t < pj + 2 });
    kamBiasa(c, t, K);
    O.lencana('1. Minta dengan jelas', 1130, 72, hadir(t, K.S(0), s1 - 0.1)); O.lencana('2. Sedikit demi sedikit', 1130, 72, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('3. Minta dibuatkan tes', 1130, 72, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('4. Baca dan pahami kodenya', 1130, 72, hadir(t, s3 + 0.1));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' });
  const orang = tokoh(), r = robot(), T = ['return', 'harga', '-', 'diskon'].map((s, i) => balok(s, [MERAH, BIRU, HIJAU, UNGU][i], 0.3)), ya = centang(), e = editor(5.9, 3.1), kd = kemudi(), R = [['toko online?', JINGGA], ['game sendiri?', UNGU], ['bot WhatsApp?', HIJAU]].map(([s, w]) => label(s, 3.9, w, 0.48)); scene.add(orang, r, ...T, ya, e, kd, ...R);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), sp = K.W(0, 'sepotong') - 0.1, pk = K.W(0, 'memeriksa') - 0.1, ar = K.W(1, 'Kamu') - 0.1, ap = K.W(2, 'aplikasi'), akhir = K.E(3) + 0.2, X = jajar(T, -2.0, 0.06);
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5));
    taruh(orang, [campur(-4.1, -3.5, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kiri: t > ar && t < s2 ? 'depan' : 'turun', kanan: d ? dadah(t) : t > ar && t < s2 ? 'depan' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    taruh(r, [campur(4.6, 1.7, halus(maju(t, s3 - 0.1, 0.6))), 0, 0.2], campur(0.92, 1.1, halus(maju(t, s3 - 0.1, 0.6))) * (1 - z), -0.25); r.userData.atur(t, { kiri: t < s1 ? 'depan' : t < s2 ? 'tulis' : 'jelas', kanan: d ? 'atas' : t > s1 && t < s2 ? 'tulis' : 'turun', lihat: d ? [0, 0] : [-0.6, 0] });
    T.forEach((o, i) => { const q = pegasX(t, sp + i * 0.28); taruh(o, [campur(3.0, X[i], q), 3.1 + Math.sin(q * Math.PI) * 0.9, 0.5], 0.95 * hadir(t, sp + i * 0.28, s1 - 0.05)); }); taruh(ya, [0.4, 1.75, 0.7], 0.9 * hadir(t, pk + 0.3, s1 - 0.05));
    taruh(e, [0.5, 3.0 + goyang(t, 0, 0.03), -0.2], 0.78 * hadir(t, s1, s2 - 0.05)); e.userData.layar({ b: BENAR, n: ketik(t, s1, s2 - 0.6, panjang(BENAR) + 1) }); taruh(kd, [-3.75, 1.4, 1.9], 0.72 * hadir(t, ar, s2 - 0.05)); kd.rotation.z = Math.sin(t * 2.5) * 0.5;
    R.forEach((o, i) => { taruh(o, [[-0.1, 1.0, 0.1][i], 3.95 - i * 1.2 + goyang(t, i, 0.06), 0.6], 0.95 * hadir(t, ap + 0.3 + i * 0.55, s3 - 0.05)); o.rotation.z = goyang(t, i, 0.03); });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Pola, potongan, periksa', 1130, 72, hadir(t, K.S(0) + 0.5, s1 - 0.1)); O.lencana('AI mengetik, kamu menyetir', 1130, 72, hadir(t, ar, s2 - 0.1)); O.lencana('Mau buat aplikasi apa?', 1130, 72, hadir(t, s2 + 0.2, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#c9c0fb', bawah: '#f3f0ff', tirai: '#a698f0', lantai: '#dcd5fa' });
  const orang = tokoh(), r = robot(), e = editor(5.9, 3.1); scene.add(orang, r, e);
  taruh(orang, [-4.15, -0.98, 0.4], 1.05, 0.2); orang.userData.atur(0.9, { kanan: 'jelas', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.2] });
  taruh(r, [4.2, -0.85, 0.5], 1.0, -0.3); r.userData.atur(0.9, { kiri: 'jelas', lihat: [-0.6, 0], yakin: 1 }); taruh(e, [0.2, 1.2, 0], 0.88); e.userData.layar({ b: BENAR, s: 2 });
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['AI MENULIS KODE', 'KOK BISA?'], 'RAHASIA DI BALIK LAYAR'); } };
}

export const BAB = { pembuka, belajar, token, konteks, agen, batas, tips, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], belajar: ['#a9d3f5', '#134a7c'], token: ['#ffdf8f', '#7a4a00'], konteks: ['#9fe3e6', '#0f5a60'], agen: ['#a4ecbf', '#14603a'], batas: ['#ffc3a6', '#8a3300'], tips: ['#ffb9cf', '#8c1d45'], penutup: ['#c9c0fb', '#43259b'] };
