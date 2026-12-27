// Delapan bab "Kenapa Bluetooth suka putus-putus?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, acak, bola, campur, centang, cincin, grup, hadir, halus, hp, jepit, kotak, kotakBulat, kunci,
  layar, lompat, maju, kanvas, panggung, papan, router, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', TERANG = '#2fbf7f', JINGGA = '#ff7a3c';
const WARNA_LAGU = ['#ff8fb1', '#ffb648', '#7fd0ff', '#a58bf5', '#7fdca4'];
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.2, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const lingkar = (x, a, b, r, w) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); };
const bulat = (k) => Math.round(k * 40) / 40; // supaya tekstur tidak digambar ulang tanpa perlu

// ---------- lagu ----------
function not(warna = TINTA, s = 1) {
  const kepala = [-0.24, 0.2].map((x) => { const k = bola(0.17, warna, [x, x > 0 ? -0.26 : -0.32, 0], 16); k.scale.set(1.2, 0.85, 0.6); return k; });
  const palang = kotak(0.54, 0.16, 0.1, warna, [0.12, 0.33, 0], 0.03); palang.rotation.z = 0.12;
  const g = grup(...kepala, kotak(0.09, 0.62, 0.09, warna, [-0.1, 0.0, 0], 0.03), kotak(0.09, 0.62, 0.09, warna, [0.34, 0.05, 0], 0.03), palang);
  g.scale.setScalar(s); return grup(g);
}
/** Satu potongan lagu: kubus bermata dengan not di atasnya. */
function potong(warna) {
  const m = wajah(0.17, 0.075, 0.37, 0.04), n = not(TINTA, 0.72); n.position.set(0, 0.66, 0);
  const g = grup(kotak(0.72, 0.72, 0.72, warna, [0, 0, 0], 0.14), m, n);
  g.userData.atur = (t, cemas = 0, lihat = [0.5, 0]) => { m.userData.atur(t, lihat, cemas); n.rotation.z = Math.sin(t * 5) * 0.15; };
  g.userData.atur(0);
  return g;
}
/** Deretan potongan yang melayang sepanjang jalur. hilang(nomor) = true: potongan itu gugur di tengah jalan. */
function arus(n = 4, ukuran = 0.7) {
  const g = grup(...Array.from({ length: n }, (_, i) => potong(WARNA_LAGU[i % 5])));
  g.userData.atur = (t, a, b, tinggi, k, { laju = 0.4, hilang = () => false } = {}) => g.children.forEach((o, i) => {
    const u = t * laju + i / n, no = Math.floor(u) * n - i, p = u % 1, gugur = hilang(no), q = gugur ? Math.min(p, 0.5) : p, w = lompat(a, b, tinggi, q), j = gugur ? jepit((p - 0.5) / 0.3) : 0;
    taruh(o, [w[0], w[1] - j * j * 2.4, w[2]], k * ukuran * Math.min(1, p * 9, (1 - p) * 9) * (1 - j)); o.rotation.z = j * 2.5 + Math.sin(t * 4 + i) * 0.08; o.userData.atur(t + i, gugur && p > 0.42 ? 1 : 0);
  });
  return g;
}
/** Gelombang radio yang berjalan lewat titik-titik jalur. */
function sinyal(warna = JINGGA, n = 5) {
  const g = grup(...Array.from({ length: n }, () => { const c = cincin(0.24, 0.05, warna, [0, 0, 0]); c.castShadow = false; return c; }));
  g.userData.atur = (t, jalur, k = 1, laju = 0.5) => g.children.forEach((c, i) => {
    const p = (t * laju + i / n) % 1, s = p * (jalur.length - 1), j = Math.min(jalur.length - 2, Math.floor(s));
    taruh(c, campur(jalur[j], jalur[j + 1], s - j), k * (0.55 + p * 0.6) * Math.min(1, p * 8, (1 - p) * 8));
  });
  return g;
}

// ---------- earphone ----------
function kuping(warna = '#ffffff') {
  const m = wajah(0.27, 0.13, 0.72, 0.08), ujung = tabung(0.34, 0.42, 0.3, '#c9d2e4', [0.72, 0.18, -0.1]); ujung.rotation.z = -Math.PI / 2 + 0.25; m.children[2].position.z = 0.08;
  const g = grup(bola(0.78, warna, [0, 0, 0], 32), kotak(0.42, 1.5, 0.42, warna, [-0.12, -1.05, 0], 0.19), kotak(0.3, 0.1, 0.3, KUNING, [-0.12, -1.8, 0], 0.04), ujung, m);
  g.userData.atur = (t, { cemas = 0, lihat = [-0.4, 0], joget = 0 } = {}) => { m.userData.atur(t, lihat, cemas); g.rotation.z = Math.sin(t * 7) * 0.09 * joget + Math.sin(t * 1.5) * 0.02; };
  g.userData.atur(0);
  return g;
}
/** Memasang earphone kecil di kedua telinga tokoh. */
function pakai(o) { for (const d of [-1, 1]) o.userData.kepala.add(bola(0.15, '#ffffff', [d * 1.08, 0.82, 0.16], 16), kotak(0.11, 0.42, 0.12, '#ffffff', [d * 1.11, 0.6, 0.2], 0.05)); return o; }
/** Toples cadangan berisi kubus lagu; isi(n) boleh pecahan. */
function toples(maks = 8) {
  const kaca = new THREE.MeshStandardMaterial({ color: '#cfeaff', transparent: true, opacity: 0.32, roughness: 0.2, depthWrite: false }), badan = tabung(0.92, 0.92, 2.5, kaca, [0, 1.3, 0], 40); badan.castShadow = false; badan.renderOrder = 2;
  const isi = Array.from({ length: maks }, (_, i) => { const q = kotak(0.54, 0.5, 0.54, WARNA_LAGU[i % 5], [(i % 2 ? 1 : -1) * 0.33, 0.36 + Math.floor(i / 2) * 0.56, (i % 2 ? -1 : 1) * 0.12], 0.1); return q; });
  const bibir = cincin(0.92, 0.07, '#ffffff', [0, 2.55, 0]); bibir.rotation.x = Math.PI / 2;
  const lb = label('cadangan', 1.75, BIRU, 0.36), stoples = grup(...isi, badan, bibir, tabung(0.95, 0.95, 0.1, '#ffffff', [0, 0.05, 0], 40)); stoples.position.y = 1.25; lb.position.set(0, 0.86, 0.9);
  const g = grup(stoples, kotak(2.0, 1.25, 1.7, '#ffffff', [0, 0.625, 0], 0.12), lb);
  g.userData.isi = (n) => isi.forEach((q, i) => { const k = jepit(n - i); q.visible = k > 0.01; q.scale.setScalar(Math.max(k, 0.01)); });
  return g;
}

// ---------- HP ----------
/** Keadaan layar: { j: 'musik'|'mode', p, henti, teks, pilih } */
function ponsel() {
  const h = hp((x, w, h2, s) => {
    const g = x.createLinearGradient(0, 0, 0, h2);
    if (s.j === 'mode') {
      x.fillStyle = '#f2f5fb'; x.fillRect(0, 0, w, h2); tulis(x, 'Earphone', w / 2, 170, 78, TINTA); tulis(x, 'Mode koneksi', w / 2, 260, 48, ABU, 'center', 700);
      [['Suara terbaik', 0], ['Koneksi stabil', 1]].forEach(([n, i]) => {
        const y = 340 + i * 270, on = s.pilih === i; kotakBulat(x, 36, y, w - 72, 220, 44, on ? '#d9f6e6' : '#ffffff');
        lingkar(x, 112, y + 110, 40, on ? TERANG : '#c1c8d8'); lingkar(x, 112, y + 110, on ? 16 : 30, '#ffffff'); tulis(x, n, 176, y + 112, 58, TINTA, 'left', 800, w - 250);
      });
      return;
    }
    g.addColorStop(0, s.henti ? '#9aa4bb' : '#a58bf5'); g.addColorStop(1, s.henti ? '#6d7892' : '#6b3fe0'); x.fillStyle = g; x.fillRect(0, 0, w, h2);
    kotakBulat(x, 80, 150, w - 160, w - 160, 60, s.henti ? '#dfe3ec' : KUNING);
    x.strokeStyle = x.fillStyle = TINTA; x.lineWidth = 26; x.lineCap = 'round'; x.beginPath(); x.moveTo(250, 460); x.lineTo(250, 270); x.lineTo(390, 240); x.lineTo(390, 430); x.stroke(); lingkar(x, 215, 462, 46, TINTA); lingkar(x, 355, 432, 46, TINTA);
    tulis(x, s.teks ?? 'Lagu favorit', w / 2, 690, 68, '#ffffff', 'center', 900, w - 90);
    kotakBulat(x, 70, 780, w - 140, 26, 13, 'rgba(255,255,255,.35)'); kotakBulat(x, 70, 780, Math.max(26, (w - 140) * (s.p ?? 0)), 26, 13, '#ffffff');
    lingkar(x, w / 2, 970, 100, '#ffffff'); x.fillStyle = TINTA;
    if (s.henti) { x.beginPath(); x.moveTo(w / 2 - 32, 915); x.lineTo(w / 2 + 56, 970); x.lineTo(w / 2 - 32, 1025); x.fill(); } else for (const d of [-1, 1]) kotakBulat(x, w / 2 + d * 30 - 14, 920, 28, 100, 10, TINTA);
  }, { j: 'musik' });
  h.userData.musik = (t, isi = {}) => h.userData.layar({ j: 'musik', p: bulat(((t * 0.025) % 0.8) + 0.1), ...isi });
  return h;
}

// ---------- kendaraan di jalan 2,4 GHz ----------
const roda = (xs, z = 0.5) => xs.flatMap((x) => [-z, z].map((d) => { const r = tabung(0.24, 0.24, 0.18, TINTA, [x, 0.24, d], 20); r.rotation.x = Math.PI / 2; return r; }));
function truk(teks = 'WiFi', warna = '#4f8df0') {
  const m = wajah(0.2, 0.09, 0.56, 0.98), p = papan(1.7, 0.8, [[teks, 0.5, '#ffffff']], { warna, tebal: 0.06 }); m.position.x = -1.35; p.position.set(0.35, 1.2, 0.62);
  const g = grup(kotak(2.1, 1.6, 1.15, warna, [0.35, 1.2, 0], 0.12), kotak(0.95, 1.15, 1.1, '#ffffff', [-1.35, 0.95, 0], 0.16), kotak(3.1, 0.2, 1.0, ABU, [-0.15, 0.36, 0], 0.06), p, m, ...roda([-1.25, 0.9]));
  for (const x of [-0.3, 1.0]) g.add(kotak(0.08, 0.7, 0.08, TINTA, [x, 2.3, -0.2], 0.03));
  g.userData.atur = (t) => m.userData.atur(t, [-0.6, 0]);
  return g;
}
function oven() {
  const cahaya = new THREE.MeshBasicMaterial({ color: '#ffd97a' }), m = wajah(0.24, 0.1, 0.62, 1.16), piring = tabung(0.45, 0.45, 0.06, '#ffffff', [-0.28, 0.6, 0.56], 24); m.position.x = -0.28;
  const g = grup(kotak(2.1, 1.35, 1.15, '#e2574c', [0, 0.95, 0], 0.14), kotak(1.35, 0.95, 0.08, cahaya, [-0.28, 0.95, 0.57], 0.1), piring, m, ...[0, 1, 2].map((i) => bola(0.09, '#ffffff', [0.75, 1.3 - i * 0.32, 0.58], 12)), ...roda([-0.7, 0.7]));
  g.userData.atur = (t) => { m.userData.atur(t, [-0.6, 0]); g.rotation.z = Math.sin(t * 40) * 0.012; };
  return g;
}
function tikus() {
  const b = bola(0.62, '#ffffff', [0, 0.55, 0], 28), m = wajah(0.18, 0.08, 0.56, 0.62); b.scale.set(1.35, 0.75, 0.95); m.position.x = -0.15;
  const g = grup(b, kotak(0.05, 0.22, 0.3, ABU, [-0.62, 0.75, 0], 0.02), m, ...roda([-0.4, 0.45], 0.4)); g.userData.atur = (t) => m.userData.atur(t, [-0.6, 0]); return g;
}
function jalanRaya(w = 9.2, d = 4.6, garis = 3) {
  const g = grup(kotak(w, 0.08, d, '#59658a', [0, 0.02, 0], 0.03), kotak(w, 0.14, 0.14, '#ffffff', [0, 0.05, d / 2], 0.03), kotak(w, 0.14, 0.14, '#ffffff', [0, 0.05, -d / 2], 0.03));
  for (let i = 1; i < garis; i++) for (let j = 0; j < 8; j++) g.add(kotak(0.6, 0.03, 0.09, '#ffffff', [-w / 2 + 0.6 + (j * (w - 1.2)) / 7, 0.07, -d / 2 + (i * d) / garis], 0.01));
  return g;
}

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = pakai(tokoh()), H = ponsel(), N = Array.from({ length: 7 }, (_, i) => not(['#e2574c', BIRU, UNGU, '#ef8a1d', '#1f9f78'][i % 5], 0.95)), U = kuping(), T = label('?', 0.9, KUNING, 0.6, TINTA); scene.add(orang, H, ...N, U, T);
  const pt = K.W(0, 'suaranya') - 0.1, s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    const e = halus(maju(t, judul, 0.6)), pd = t > pt && t < s3, macet = pd && (t * 2.2) % 1 < 0.55;
    taruh(orang, [-3.4, 0, 0.6], 0.92); orang.userData.atur(t, { kanan: t < pt ? 'jelas' : t < s2 ? 'tunjuk' : t < s3 ? 'pikir' : 'tunjuk', kiri: t < pt ? 'jelas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [0.6, 0], kejut: pd ? 0.9 : 0, senyum: !pd }); if (t < pt) orang.rotation.z = Math.sin(t * 6) * 0.04; else orang.rotation.z = 0;
    const a = hadir(t, -1, s2 - 0.05) + hadir(t, s3, 1e9); taruh(H, [campur(1.6, 2.4, e), campur(2.4, 1.2, e) + goyang(t), 0.5], campur(1, 0.66, e) * a, -0.12); H.userData.musik(t, { henti: macet, teks: macet ? 'Kresek...' : 'Lagu favorit' });
    N.forEach((o, i) => { const p = ((t < pt ? t : macet ? pt + Math.floor((t - pt) * 2.2) / 2.2 : t) * 0.3 + i / 7) % 1, b = campur([1.3, 3.4, 1.0], [-2.3, 3.4, 1.0], p); taruh(o, [b[0], b[1] + Math.sin(p * 9 + i) * 0.45, b[2]], (1 - e) * (macet ? 0.55 : 1) * (t < s2 ? 1 : 0) * Math.min(1, p * 7, (1 - p) * 7)); o.rotation.z = Math.sin(t * 5 + i) * 0.2; });
    const b = hadir(t, s2, s3 - 0.05); taruh(U, [1.8, 3.0 + goyang(t), 0.5], 1.15 * b, -0.1); U.userData.atur(t, { cemas: 1 }); taruh(T, [3.6, 3.9 + goyang(t, 2), 0.4], b * 1.1);
    kam(c, kunci(t, [[0, [0, 3.6, 13]], [s1, [0, 3.4, 12.4]], [judul, [0, 3.2, 12]]]));
    O.lencana('Kok putus-putus?', 1130, 72, hadir(t, pt + 0.3, s1 - 0.05)); O.lencana('Padahal jaraknya dekat', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.05)); O.lencana('Belum tentu rusak', 1130, 72, hadir(t, s3 + 0.05, judul - 0.1));
    if (t > judul) O.judulBesar(['Kenapa Bluetooth', 'putus-putus?'], 'YANG TERJADI DI UDARA', 1220, 230, maju(t, judul + 0.05, 0.9), '#43259b');
  } };
}

// ---------- 1. potongan ----------
function potongan(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), H = ponsel(), U = kuping(), A = arus(5), J = toples(8), X = silang(), ca = centang(), P = grup(kotak(6, 0.9, 0.9, '#9fb4d8', [0, 0, 0], 0.42), ...[-2.9, 2.9].map((x) => kotak(0.3, 1.2, 1.2, ABU, [x, 0, 0], 0.1))), air = Array.from({ length: 7 }, (_, i) => bola(0.24, '#4fb4f5', [0, 0, 0], 16)), L = potong('#ff8fb1'), B = potong('#ff8fb1');
  scene.add(orang, H, U, A, J, X, ca, P, ...air, L, B);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), pp = K.W(1, 'potongan') - 0.2, kr = K.W(1, 'mengirimnya') - 0.2, ul = K.W(3, 'HP') - 0.1, ok = K.W(3, 'Kamu') - 0.1;
  const a0 = [0.0, 2.6, 0.7], b0 = [3.6, 3.2, 0.7];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s3 || t > ok });
    const k0 = hadir(t, K.mulai, s1 - 0.05); taruh(P, [1.7, 2.7, 0], k0); air.forEach((o, i) => { const p = (t * 0.5 + i / 7) % 1; taruh(o, [4.75 + acak(i) * 0.3, 2.6 - p * p * 2.5, 0.2], k0 * (1 - p * 0.4)); }); taruh(X, [1.7, 2.7, 1.0], 1.25 * hadir(t, K.W(0, 'tidak') - 0.1, s1 - 0.05));
    const k1 = hadir(t, s1); taruh(H, [-0.7, 2.35 + goyang(t), 0], 0.86 * k1, 0.15); H.userData.musik(t); taruh(U, [4.3, 3.35 + goyang(t, 1), 0], 0.9 * k1, -0.2); U.userData.atur(t, { joget: t > s2 ? 1 : 0, lihat: [-0.6, t > s2 && t < s3 ? -0.6 : 0] });
    A.userData.atur(t, a0, b0, 0.8, hadir(t, kr, s3 - 0.05), { laju: 0.42 });
    if (t < kr) A.children.forEach((o, i) => { taruh(o, campur(a0, [0.75 + i * 0.72, 2.2 + (i % 2) * 0.9, 0.7], halus(maju(t, pp + i * 0.1, 0.5))), 0.7 * hadir(t, pp + i * 0.1)); o.rotation.z = 0; o.userData.atur(t + i); });
    const j = hadir(t, s2); taruh(J, [2.05, 0, 0.3], 0.68 * j); J.userData.isi(kunci(t, [[s2, 0], [s2 + 2.6, 6.4], [s3, 6], [ul, 5], [ok, 6]]) + 0.4 * Math.sin(t * 3));
    const p1 = maju(t, s3 + 0.3, 1.3), g1 = jepit((p1 - 0.5) / 0.5), w1 = lompat(a0, b0, 0.9, Math.min(p1, 0.5)); taruh(L, [w1[0], w1[1] - g1 * 1.2, 0.9], t > s3 && t < ul + 0.3 ? 0.9 * (1 - g1 * 0.9) : 0); L.rotation.z = g1 * 3; L.userData.atur(t, 1);
    const p2 = maju(t, ul + 0.1, 1.3), w2 = lompat(a0, b0, 0.9, p2); taruh(B, [w2[0], w2[1], 0.9], t > ul && t < ok + 2 ? 0.9 * Math.min(1, p2 * 6) * (1 - halus(maju(t, ul + 1.35, 0.25))) : 0); B.userData.atur(t); taruh(ca, [3.2, 4.45, 0.6], 0.75 * hadir(t, ul + 1.4));
    kamBiasa(c, t, K);
    O.lencana('Dipotong kecil-kecil', 1130, 72, hadir(t, pp, s2 - 0.1)); O.lencana('Ada cadangan sedikit', 1130, 72, hadir(t, s2 + 0.3, s3 - 0.1)); O.lencana('Hilang satu, kirim ulang', 1130, 72, hadir(t, ul - 0.1));
  } };
}

// ---------- 2. jalan ----------
function jalan(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), R = jalanRaya(), P = [potong('#ff8fb1'), potong('#7fd0ff')], T = [truk(), truk('WiFi', '#8a5cf0')], M = tikus(), V = oven(), U = kuping(), S = label('JALAN 2,4 GHz', 3.6, HIJAU, 0.44), tg = [-1, 1].map(() => tabung(0.07, 0.07, 3.6, ABU, [0, 1.8, 0], 12)), ps = Array.from({ length: 9 }, (_, i) => kotak(0.3, 0.3, 0.3, i % 2 ? '#ff8fb1' : '#ffffff', [0, 0, 0], 0.04)), g = Array.from({ length: 4 }, () => { const q = cincin(1, 0.05, MERAH, [0, 0, 0]); q.castShadow = false; return q; }), D = label('BRUK!', 1.9, MERAH, 0.5);
  scene.add(orang, R, ...P, ...T, M, V, U, S, ...tg, ...ps, ...g, D);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), rm = K.W(0, 'ramai') - 0.4, ms = K.W(1, 'mouse') - 0.1, bl = K.W(1, 'perangkat') - 0.1, br = K.W(3, 'bertabrakan') + 0.5;
  /** Bergerak dari kanan ke kiri terus-menerus. */
  const lewat = (o, t, z, laju, geser, k) => { const p = (t * laju + geser) % 1; taruh(o, [campur(6.0, -1.6, p), 0.06, z], k * Math.min(1, p * 8, (1 - p) * 8)); o.userData.atur(t); };
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < rm, kejut: t > br && t < br + 2 ? 1 : 0 }); orang.position.x = -4.45;
    const kv = hadir(t, s2, s3 - 0.05), kj = hadir(t, K.mulai), sep = 1 - halus(maju(t, s3 - 0.2, 0.5)); taruh(R, [2.3, 0, 0.1], kj); taruh(S, [2.2, 3.85, -2.2], kj); tg.forEach((o, i) => { o.position.x = 2.2 + (i ? 1.5 : -1.5); o.position.z = -2.35; });
    P.forEach((o, i) => { if (t < s3) { const p = (t * 0.13 + i * 0.5) % 1; taruh(o, [campur(-1.8, 6.0, p), 0.55 + Math.abs(Math.sin(t * 9 + i)) * 0.16, 1.75], 0.85 * Math.min(1, p * 8, (1 - p) * 8) * (1 - kv)); o.userData.atur(t, t > rm ? 1 : 0); } else o.visible = false; });
    lewat(T[0], t, 0.15, 0.17, 0.1, 0.82 * hadir(t, rm) * sep); lewat(T[1], t, -1.45, 0.2, 0.55, 0.82 * hadir(t, rm + 0.3) * sep); lewat(M, t, 0.95, 0.17, 0.92, 1.0 * hadir(t, ms) * (t < s2 ? 1 : 1 - halus(maju(t, s2, 0.4))));
    const kb = hadir(t, bl, s2); taruh(U, [4.9, 2.2 + goyang(t), -0.6], 0.62 * kb, -0.2); U.userData.atur(t, { joget: 1 });
    taruh(V, [2.3, 0.06, 0.95], 1.3 * kv); V.userData.atur(t); g.forEach((o, i) => { const p = (t * 0.5 + i / 4) % 1; taruh(o, [2.3, 1.4, 1.2], kv * p * 2.1); });
    if (t > s3 - 0.1) { // tabrakan pelan yang ditonton dari dekat
      const p = jepit((t - s3) / (br - s3)), sd = t > br; taruh(T[0], [campur(6.2, 3.5, halus(p)) + (sd ? 0.25 * Math.exp(-(t - br) * 4) * Math.sin(t * 40) : 0), 0.06, 0.1], 1.1); T[0].userData.atur(t);
      taruh(P[0], [campur(-1.4, 1.05, halus(p)), 0.65 + (sd ? 0 : Math.abs(Math.sin(t * 9)) * 0.18), 0.1], sd ? 0 : 1.15); P[0].userData.atur(t, 1);
      const q = Math.max(0, t - br); ps.forEach((o, i) => { const f = i * 0.7 + 0.3; taruh(o, [1.15 + Math.cos(f) * Math.min(q, 0.9) * 1.7, Math.max(0.17, 0.7 + (2.5 + acak(i)) * q - 4.5 * q * q), 0.5 + Math.sin(f) * Math.min(q, 0.9) * 0.8], sd ? 1 : 0); o.rotation.set(Math.min(q, 0.9) * 5, i, 0); });
    } else ps.forEach((o) => (o.visible = false));
    taruh(D, [1.2, 2.75, 1.3], 1.05 * hadir(t, br)); D.rotation.z = 0.1;
    kamBiasa(c, t, K);
    O.titik('Bluetooth tetangga', [4.9, 3.0, -0.4], 0.8 * kb); O.titik('Permisi...', [P[0].position.x, 1.35, 1.75], t > rm && t < s1 ? hadir(t, rm + 0.3, s1) : 0);
    O.lencana('Semua lewat jalan yang sama', 1130, 72, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('Microwave ikut mengganggu', 1130, 72, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Potongannya rusak', 1130, 72, hadir(t, br + 0.4));
  } };
}

// ---------- 3. lompat ----------
function lompatBab(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const N = 79, W = 7.5, X0 = -1.95, posX = (i) => X0 + ((i + 0.5) * W) / N, hijau = new THREE.Color('#38c987'), merah = new THREE.Color('#ef5b4c'), netral = new THREE.Color('#8fb4f5');
  const bilah = Array.from({ length: N }, (_, i) => kotak(W / N - 0.018, 0.5, 1.5, new THREE.MeshStandardMaterial({ color: '#8fb4f5', roughness: 0.6 }), [posX(i), 0.27, 0.9], 0.02));
  const orang = tokoh(), P = potong('#ff8fb1'), T = [truk(), truk('WiFi', '#8a5cf0'), truk('WiFi', '#ef8a1d')], g = grup(kotak(W + 0.3, 0.12, 1.8, '#ffffff', [X0 + W / 2, 0.04, 0.9], 0.05)); scene.add(orang, ...bilah, P, ...T, g);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), n79 = K.W(1, '79') - 0.1, cp = K.W(1, '1.600') - 0.2, hd = K.W(2, 'dihindari') - 0.1, pn = K.W(3, 'perangkatnya') - 0.2;
  const bebasAwal = (i) => i < 27 || i > 49, bebasPenuh = (i) => (i >= 24 && i <= 27) || (i >= 51 && i <= 53) || i === 77;
  const daftar = [Array.from({ length: N }, (_, i) => i), Array.from({ length: N }, (_, i) => i).filter(bebasAwal), Array.from({ length: N }, (_, i) => i).filter(bebasPenuh)];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < pn, kejut: t > pn ? 0.7 : 0 }); orang.position.x = -4.45;
    const tua = maju(t, n79, 1.1) * N, k = hadir(t, K.mulai), tk = halus(maju(t, s2 + 0.1, 0.5)), pnh = maju(t, pn, 1.4);
    bilah.forEach((o, i) => { const sb = t > pn && acak(i) < pnh ? !bebasPenuh(i) : t > s2 && !bebasAwal(i), w = sb ? (t > pn ? 1 : tk) : 0; o.material.color.copy(t < s2 ? netral : hijau).lerp(merah, w); if (t < n79 && i % 13) o.material.color.copy(netral); o.position.y = 0.27 * k + 0.28 * Math.max(0, 1 - Math.abs(i - tua) / 5) * (t > n79 && t < n79 + 1.3 ? 1 : 0); o.scale.y = k * (sb ? 0.7 : 1); });
    // Di video lompatannya diperlambat; aslinya sampai 1.600 kali per detik.
    const laju = t < cp ? 1.7 : t < s2 ? 5 : t < s3 ? 2.4 : 2, D = daftar[t < s2 ? 0 : t < pn + 0.7 ? 1 : 2], acu = t < cp ? 0 : t < s2 ? cp : t < s3 ? s2 : s3, u = (t - acu) * laju, n = Math.floor(u), ke = (m) => D[Math.floor(acak(m * 3.7 + acu) * D.length)], a = posX(ke(n)), b = posX(ke(n + 1)), w = lompat([a, 0.95, 0.95], [b, 0.95, 0.95], t > cp && t < s2 ? 0.6 : 1.0, u % 1);
    taruh(P, w, 1.0 * k); P.rotation.z = (a - b) * 0.12 * Math.sin((u % 1) * Math.PI); P.userData.atur(t, t > pn + 0.7 ? 1 : 0, [Math.sign(b - a) * 0.6, 0]);
    taruh(T[0], [posX(38), 0.0, -0.9], 0.95 * hadir(t, s2)); taruh(T[1], [posX(10), 0.0, -0.9], 0.88 * hadir(t, pn)); taruh(T[2], [posX(65), 0.0, -0.9], 0.88 * hadir(t, pn + 0.3)); T.forEach((o, i) => o.userData.atur(t + i));
    kamBiasa(c, t, K);
    O.angka('79', 'saluran kecil', 'Bluetooth klasik', 1210, 330, 0.72 * hadir(t, n79, cp - 0.05)); O.angka('1.600×', 'pindah per detik, paling cepat', 'di video ini diperlambat', 1210, 330, 0.72 * hadir(t, cp, s2 - 0.05));
    O.titik('Ramai, hindari!', [posX(38), 2.75, -0.6], hadir(t, hd - 0.5, s3 - 0.1)); O.titik('Mendarat di mana?', [w[0], 2.7, 1], t > pn + 1 ? 0.9 * hadir(t, pn + 1) : 0);
    O.lencana('Jurusnya: melompat', 1130, 72, hadir(t, K.mulai + 2, s1 - 0.05)); O.lencana('Pilih saluran yang lega', 1130, 72, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Stasiun, mal: penuh', 1130, 72, hadir(t, s3 + 0.3));
  } };
}

// ---------- 4. tubuh ----------
/** Orang tembus pandang yang terisi air. */
function orangAir() {
  const kaca = new THREE.MeshStandardMaterial({ color: '#e8f6ff', transparent: true, opacity: 0.3, roughness: 0.25, depthWrite: false }), air = new THREE.MeshStandardMaterial({ color: '#3fa9f5', roughness: 0.25 });
  const badan = [[1.7, 1.5, 1.2, 0, 3.05], [1.3, 1.25, 0.8, 0, 1.6], [0.36, 1.1, 0.4, -0.88, 1.6], [0.36, 1.1, 0.4, 0.88, 1.6], [0.5, 0.95, 0.5, -0.33, 0.5], [0.5, 0.95, 0.5, 0.33, 0.5]];
  const isi = badan.map(([w, h, d, x, y]) => { const q = kotak(w * 0.86, h, d * 0.8, air, [x, y, 0], 0.08); q.userData = { y0: y - h / 2 + 0.06, h: h - 0.12, h0: h }; return q; });
  const m = wajah(0.36, 0.15, 0.63, 3.1), g = grup(...isi, ...badan.map(([w, h, d, x, y]) => { const q = kotak(w, h, d, kaca, [x, y, 0], 0.14); q.castShadow = false; q.renderOrder = 2; return q; }), m);
  g.userData.atur = (t, tinggi) => { m.userData.atur(t, [0, 0]); isi.forEach((q) => { const { y0, h, h0 } = q.userData, n = jepit(tinggi + 0.03 * Math.sin(t * 3 + q.position.x) - y0, 0, h); q.visible = n > 0.02; q.scale.y = Math.max(n, 0.02) / h0; q.position.y = y0 + n / 2; }); };
  return g;
}
function tubuh(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f59ab8', lantai: '#fbd9e4' });
  const orang = tokoh(), G = orangAir(), U = kuping(), H = ponsel(), g = sinyal(JINGGA, 5), g2 = sinyal(TERANG, 8), g3 = sinyal('#8a96b8', 6), X = silang(), X2 = silang(), W = grup(kotak(7.6, 0.3, 1.8, '#c98a5e', [0, 0, 0], 0.05)), lb = label('tembok dan atap', 2.9, '#8a5a2b', 0.32), rp = Array.from({ length: 16 }, (_, i) => { const q = tabung(0.0, 0.1, 0.5, '#58b86a', [-1.6 + acak(i) * 7, 0.2, -0.9 + acak(i + 40) * 2.8], 6); return q; });
  for (let i = 0; i < 9; i++) W.add(kotak(0.05, 0.32, 1.82, '#fff0e0', [-3.4 + i * 0.85, 0, 0], 0.01)); lb.position.set(0, 0, 1.0); W.add(lb); scene.add(orang, G, U, H, g, g2, g3, X, X2, W, ...rp);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), bd = K.W(0, 'Badan') - 0.15, mg = K.W(1, 'menghalangi') - 0.2, mt = K.W(2, 'memantul') - 0.3, sm = K.W(2, 'sampai') - 0.1, pt = K.W(3, 'putus') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2 && t < s3, kejut: t > bd && t < s1 ? 0.8 : 0 }); orang.position.x = -4.6;
    taruh(G, [1.7, 0, 0], hadir(t, bd)); G.userData.atur(t, kunci(t, [[s1, 0], [s1 + 2.2, 2.75]]));
    const k = hadir(t, K.mulai + 0.3); taruh(H, [4.6, 1.75 + goyang(t), 0.5], 0.62 * k, -0.25); const dp = t > sm && t < s3; H.userData.musik(t); taruh(U, [-1.25, 2.3 + goyang(t, 1), 0.5], 0.72 * k, 0.2); U.userData.atur(t, { cemas: t > bd && !dp ? 1 : 0, lihat: [0.6, 0], joget: dp ? 1 : 0 });
    const lurus = t < bd ? [[4.0, 1.9, 0.9], [-0.6, 2.2, 0.9]] : [[4.0, 1.9, 0.9], [2.85, 2.0, 0.9]]; g.userData.atur(t, lurus, hadir(t, K.mulai + 0.6, s2), t < bd ? 0.4 : 0.8); taruh(X, [2.75, 2.0, 1.3], 0.62 * hadir(t, mg, s2));
    const tb = hadir(t, s2, s3 + 0.1); taruh(W, [1.7, 4.42 + 2 * (1 - Math.min(1, tb)), 0.1], tb > 0.01 ? 1 : 0); g2.userData.atur(t, [[4.1, 2.4, 0.9], [1.7, 4.15, 0.9], [-0.7, 2.6, 0.9]], hadir(t, mt, s3), 0.45);
    g3.userData.atur(t, [[4.1, 2.4, 0.9], [2.0, 4.4, 0.6], [0.2, 6.0, 0.3]], hadir(t, s3 + 0.3), 0.45); rp.forEach((o, i) => (o.scale.setScalar(Math.max(0.001, hadir(t, s3 + 0.1 + i * 0.03) * 1.2)))); taruh(X2, [-1.25, 3.7, 0.8], 0.6 * hadir(t, pt));
    kamBiasa(c, t, K);
    O.lencana('Badan kamu sendiri!', 1130, 72, hadir(t, bd, s1 - 0.1)); O.lencana('Air menghalangi sinyal', 1130, 72, hadir(t, mg - 0.4, s2 - 0.1)); O.lencana('Di ruangan: memantul', 1130, 72, hadir(t, mt, s3 - 0.1)); O.lencana('Lapangan: tak ada pantulan', 1130, 72, hadir(t, s3 + 0.4));
  } };
}

// ---------- 5. habis ----------
function habis(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = pakai(tokoh()), H = ponsel(), U = kuping(), J = toples(8), A = arus(5, 0.62), D = label('...sunyi...', 2.3, ABU, 0.42), N = Array.from({ length: 4 }, (_, i) => not([BIRU, UNGU, MERAH, HIJAU][i], 0.7)), lama = label('telat!', 1.4, MERAH, 0.36); scene.add(orang, H, U, J, A, D, ...N, lama);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), hb = K.W(2, 'habis') + 0.1, br = K.W(2, 'berhenti') - 0.1, tl = K.W(1, 'telat') - 0.1;
  return { scene, gambar(t, c, O) {
    const mati = t > br && t < s3 + 0.7, cm = t > s1 && t < s3 + 0.7; pandu(orang, t, O, { senyum: !cm, kejut: mati ? 1 : 0 });
    taruh(H, [-1.0, 2.35 + goyang(t), 0], 0.84, 0.15); H.userData.musik(mati ? br : t, { teks: cm ? 'Kirim ulang...' : 'Lagu favorit', henti: mati });
    taruh(U, [4.6, 3.35 + goyang(t, 1), 0], 0.86, -0.2); U.userData.atur(t, { cemas: cm ? 1 : 0, joget: mati ? 0 : 1, lihat: [-0.6, -0.5] });
    taruh(J, [2.6, 0, 0.4], 0.8); J.userData.isi(kunci(t, [[K.mulai, 7.4], [s1, 6.4], [s2, 2.4], [hb, 0], [s3 + 0.4, 0], [s3 + 1.9, 5], [K.selesai, 7]], (x) => x));
    A.userData.atur(t, [-0.3, 2.8, 0.7], [2.6, 3.2, 0.4], 0.9, hadir(t, K.mulai), { laju: 0.42, hilang: (no) => (t > s3 ? false : t > hb - 0.6 ? true : t > s1 ? acak(no) < 0.75 : acak(no) < 0.35) });
    taruh(lama, [1.0, 4.45, 0.7], hadir(t, tl, s2 - 0.05)); taruh(D, [4.4, 1.15, 0.6], 0.8 * hadir(t, br, s3 + 0.4));
    N.forEach((o, i) => { const p = (t * 0.45 + i / 4) % 1; taruh(o, [4.9 + Math.sin(p * 6 + i) * 0.3, 3.9 + p * 1.2, 0.3], mati ? 0 : Math.min(1, p * 6, (1 - p) * 6)); });
    kamBiasa(c, t, K);
    O.lencana('Ramai + terhalang', 1130, 72, hadir(t, K.mulai + 2, s1 - 0.1)); O.lencana('Kiriman ulangnya telat', 1130, 72, hadir(t, tl - 0.4, s2 - 0.1)); O.lencana('Cadangan habis = putus', 1130, 72, hadir(t, hb, s3 - 0.1)); O.lencana('Datang lagi, lanjut lagi', 1130, 72, hadir(t, s3 + 0.3));
  } };
}

// ---------- 6. tips ----------
function tips(K) {
  const scene = panggung({ atas: '#bccbfb', bawah: '#eaf0ff', tirai: '#93a9f3', lantai: '#d6e0fc' });
  const orang = tokoh(), teman = pakai(tokoh({ jaket: '#1f9f78', rambut: '#20222b', rambut2: '#3a3d4a', kacamata: false, kumis: false })), H = ponsel(), HB = ponsel(), U = kuping(), g = sinyal(TERANG, 4), ca = centang(), R = router(), V = oven(), J1 = jalanRaya(7.4, 1.5, 1), J2 = jalanRaya(7.4, 1.5, 1), T = [truk(), truk('WiFi', '#8a5cf0')], P = potong('#ff8fb1'), L1 = label('2,4 GHz', 1.8, HIJAU, 0.36), L2 = label('5 GHz', 1.5, BIRU, 0.36);
  scene.add(orang, teman, H, HB, U, g, ca, R, V, J1, J2, ...T, P, L1, L2);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), sm = K.W(0, 'sisi') - 0.3, pd = K.W(2, 'pindahkan') + 0.5, pl = K.W(3, 'pilih') + 0.3;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    const a = hadir(t, K.mulai, s1 - 0.05), k = halus(maju(t, sm, 0.8)); const jl = halus(maju(t, s1 + 0.5, 2.2));
    taruh(teman, [t < s1 ? 1.5 : campur(2.6, 0.1, jl), 0, 0.2], 1.0 * (a + hadir(t, s1, s2 - 0.05))); teman.userData.atur(t, { senyum: true, jalan: t > s1 + 0.5 && t < s1 + 2.7 ? 1 : 0, lihat: t < s1 ? [0.5, 0] : [-0.6, 0] });
    taruh(H, [campur(-0.7, 3.5, k), 1.25 + Math.sin(k * Math.PI) * 0.9, campur(0.8, 0.8, k)], 0.42 * a, 0); H.userData.musik(t); taruh(U, [3.9, 3.5 + goyang(t), 0.4], 0.66 * a, -0.2); U.userData.atur(t, { cemas: k < 0.6 ? 1 : 0, joget: k > 0.9 ? 1 : 0, lihat: [-0.4, -0.5] }); g.userData.atur(t, [[3.55, 2.1, 0.9], [3.75, 2.75, 0.9]], k > 0.95 ? hadir(t, sm + 0.8, s1 - 0.05) : 0, 0.7);
    const r = hadir(t, s1, s2 - 0.05); taruh(R, [4.6, 0, 1.0], 1.0 * r); taruh(V, [4.4, 0, -1.0], 1.05 * r); V.userData.atur(t);
    const j = hadir(t, s2, s3 - 0.05), m = halus(maju(t, pd, 1.0)); taruh(J1, [2.2, 0, 1.3], j); taruh(J2, [2.2, 1.75, -1.6], j); taruh(L1, [-1.0, 1.05, 2.0], 0.9 * j); taruh(L2, [-0.6, 2.15, -0.75], 0.9 * j);
    T.forEach((o, i) => { taruh(o, lompat([1.7 + i * 2.9, 0.08, 1.3], [1.9 + i * 2.7, 1.83, -1.6], 0.9, halus(maju(t, pd + i * 0.35, 0.9))), 0.72 * j); o.userData.atur(t); }); const lp = t < pd + 1.4 ? 0.05 : 0.05 + ((t - pd - 1.4) * 0.3) % 0.95; taruh(P, [campur(0.1, 5.6, lp), 0.5 + Math.abs(Math.sin(t * 8)) * 0.2, 1.4], 0.82 * j * Math.min(1, (1 - lp) * 8)); P.userData.atur(t, m > 0.8 ? 0 : 1);
    taruh(HB, [1.7, 2.4 + goyang(t), 0.4], 1.02 * hadir(t, s3), -0.08); HB.userData.layar({ j: 'mode', pilih: t > pl ? 1 : 0 });
    taruh(ca, t < s1 ? [5.0, 4.3, 0.8] : t < s2 ? [2.0, 3.0, 0.8] : t < s3 ? [4.3, 1.45, 1.7] : [3.6, 2.2, 0.9], 0.7 * (hadir(t, sm + 1, s1) + hadir(t, s1 + 2.7, s2) + hadir(t, pd + 1.6, s3) + hadir(t, pl + 0.2)));
    kamBiasa(c, t, K);
    O.lencana('1. Satu sisi dengan earphone', 1130, 72, hadir(t, sm - 0.3, s1 - 0.1)); O.lencana('2. Jauhi router, microwave', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('3. Pindahkan WiFi ke 5 GHz', 1130, 72, hadir(t, s2 + 0.3, s3 - 0.1)); O.lencana('4. Mode koneksi stabil', 1130, 72, hadir(t, s3 + 0.3));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = pakai(tokoh()), H = ponsel(), U = kuping(), A = arus(4), N = Array.from({ length: 5 }, (_, i) => not(['#e2574c', BIRU, UNGU, '#ef8a1d', '#1f9f78'][i], 0.9)), tm = ['Stasiun', 'Mal', 'Kantor'].map((s, i) => label(s, 2.3, ['#e2574c', BIRU, HIJAU][i], 0.46)); scene.add(orang, H, U, A, ...N, ...tm);
  const s1 = K.S(1), s2 = K.S(2), bs = K.W(0, 'Bisa jadi') - 0.1, akhir = K.E(2) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s2 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)), a = hadir(t, K.mulai, s1 - 0.05), z = hadir(t, s2);
    taruh(orang, [campur(-4.0, -3.4, e), 0, 0.3], 0.95); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    taruh(U, [t < s1 ? 4.2 : 3.4, (t < s1 ? 3.0 : 2.2) + goyang(t), 0.3], 0.95 * (a + z), -0.2); U.userData.atur(t, { joget: 1, lihat: d ? [0, 0] : [-0.6, 0] }); taruh(H, [t < s1 ? -0.5 : 1.3, (t < s1 ? 2.3 : 1.6) + goyang(t, 1), 0.2], (t < s1 ? 0.8 : 0.66) * (a + z), 0.1); H.userData.musik(t, d ? { teks: 'Dadah!' } : {});
    A.userData.atur(t, [0.2, 2.6, 0.8], [3.5, 2.8, 0.8], 0.9, hadir(t, bs, s1 - 0.05), { laju: 0.4 });
    tm.forEach((o, i) => taruh(o, [0.6 + i * 1.3, 3.9 - i * 1.2 + goyang(t, i), 0.4], 1.15 * hadir(t, s1 + 0.45 + i * 0.7, s2 - 0.05)));
    N.forEach((o, i) => { const p = (t * 0.28 + i / 5) % 1; taruh(o, [0.4 + i * 1.0, 0.8 + p * 3.0, -0.8], z * Math.min(1, p * 6, (1 - p) * 6)); o.rotation.z = Math.sin(t * 4 + i) * 0.2; });
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
    O.lencana('Cuma telat sampai', 1130, 72, hadir(t, bs, s1 - 0.1)); O.lencana('Tulis di komentar', 1240, 72, hadir(t, K.W(1, 'Tulis') - 0.1, s2 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#f4effe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = pakai(tokoh()), U = kuping(), T = truk(), P = potong('#ff8fb1'), R = jalanRaya(11, 3, 1);
  taruh(orang, [-4.05, -0.98, 0.4], 1.05, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.2] });
  taruh(R, [3.2, 0, 0.6]); taruh(P, [-0.1, 0.8, 1.2], 1.35); P.rotation.z = 0.15; P.userData.atur(0.9, 1); taruh(T, [2.15, 0.06, 1.0], 0.86); T.userData.atur(0.9); taruh(U, [4.45, 2.2, 0.4], 0.85, -0.25); U.userData.atur(0.9, { cemas: 1 }); U.rotation.z = -0.15;
  scene.add(orang, R, P, T, U);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['BLUETOOTH KOK', 'PUTUS-PUTUS?'], 'PADAHAL DEKAT'); } };
}

export const BAB = { pembuka, potongan, jalan, lompat: lompatBab, tubuh, habis, tips, penutup };
export const WARNA_BAB = { pembuka: ['#cdbcf8', '#43259b'], potongan: ['#a9e0f5', '#0f4f6e'], jalan: ['#ffe08a', '#7a4a00'], lompat: ['#a4ecbf', '#14603a'], tubuh: ['#ffc3d6', '#8c1d45'], habis: ['#ffb9a3', '#8c2a12'], tips: ['#bccbfb', '#2b3c9b'], penutup: ['#cdbcf8', '#43259b'] };
