// Delapan bab "Kenapa layar HP tahu kalau disentuh jari?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bola, campur, centang, cincin, grup, hadir, halus, hp, jepit, kotak, kotakBulat, kunci,
  layar, lompat, maju, kanvas, panggung, papan, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', KULIT = '#f3cfae';
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.3, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const lingkar = (x, a, b, r, w) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); };
const persegi = (x, a, b, w, h, isi) => { x.fillStyle = isi; x.fillRect(a, b, w, h); };
const lurus = (q) => q;
/** Naik lalu turun sekali di sekitar a, untuk ketukan. */
const ketuk = (t, a, d = 0.5) => Math.sin(Math.PI * maju(t, a, d));

// ---------- yang menyentuh layar: ujungnya di titik nol, badannya ke arah +y ----------
/** jenis: 'jari' | 'wol' | 'khusus' | 'pulpen' | 'sosis' | 'sendok' */
function penyentuh(jenis = 'jari') {
  const g = grup(), m = wajah(0.17, 0.085, 0.4, 0);
  if (jenis === 'pulpen') {
    g.add(tabung(0.2, 0.04, 0.5, '#f4f6fc', [0, 0.25, 0]), tabung(0.24, 0.2, 0.3, TINTA, [0, 0.62, 0]), tabung(0.24, 0.24, 2.1, '#4f8df0', [0, 1.8, 0]), tabung(0.27, 0.27, 0.35, TINTA, [0, 2.95, 0]), kotak(0.1, 0.9, 0.08, TINTA, [0.2, 2.5, 0.2], 0.03));
    m.position.z = 0.22; m.scale.setScalar(0.75);
  } else if (jenis === 'sendok') {
    const s = bola(0.5, '#cfd6e4', [0, 0.6, 0], 28); s.scale.set(0.8, 1.2, 0.3); g.add(s, kotak(0.17, 1.9, 0.12, '#cfd6e4', [0, 2.0, 0], 0.05)); m.position.z = 0.16; m.userData.y = 0.65;
  } else if (jenis === 'sosis') {
    g.add(kotak(0.72, 2.6, 0.72, '#d9694a', [0, 1.3, 0], 0.35), ...[0.5, 1.9, 2.25].map((y) => { const k = kotak(0.42, 0.07, 0.05, '#a9432b', [0, y, 0.35], 0.02); k.rotation.z = 0.35; return k; })); m.position.z = 0.37;
  } else {
    const w = { jari: KULIT, wol: '#e2574c', khusus: '#7a8cf0' }[jenis];
    g.add(kotak(0.76, 2.3, 0.72, w, [0, 1.15, 0], 0.34));
    if (jenis === 'jari') g.add(kotak(0.44, 0.5, 0.08, '#ffe9e0', [0, 0.45, 0.33], 0.04), kotak(1.05, 0.75, 1.0, BIRU, [0, 2.45, 0], 0.18), kotak(0.95, 0.16, 0.9, '#ffffff', [0, 2.02, 0], 0.06));
    else g.add(kotak(1.0, 0.55, 0.96, w, [0, 2.35, 0], 0.18), kotak(1.02, 0.14, 0.98, '#ffffff', [0, 2.35, 0], 0.05), ...(jenis === 'wol' ? [0.6, 1.85].map((y) => kotak(0.79, 0.12, 0.75, '#ffb3a8', [0, y, 0], 0.05)) : [kotak(0.79, 0.62, 0.75, '#f2b632', [0, 0.31, 0], 0.3)]));
  }
  g.add(m); const tinggi = m.userData.y ?? { pulpen: 1.75, sosis: 1.35 }[jenis] ?? 1.25;
  g.userData.atur = (t, { miring = -0.45, cemas = 0, lihat = [0, -0.5] } = {}) => { g.rotation.z = miring; m.position.y = tinggi; m.rotation.z = -miring; m.userData.atur(t, lihat, cemas); };
  g.userData.atur(0); return g;
}

// ---------- muatan listrik ----------
function muatan(i = 0) {
  const b = new THREE.MeshStandardMaterial({ color: KUNING, roughness: 0.45, emissive: '#ff9d00', emissiveIntensity: 0.18 }), m = wajah(0.085, 0.045, 0.21, 0.04), g = grup(bola(0.23, b, [0, 0, 0], 20), m);
  m.children[2].position.z = 0.03; g.userData.atur = (t, lihat, cemas) => m.userData.atur(t + i * 0.37, lihat, cemas); g.userData.atur(0); return g;
}

// ---------- jaring di bawah kaca ----------
const KOL = 6, BAR = 4, JX = 0.92, JY = 0.88;
const xK = (c) => (c - (KOL - 1) / 2) * JX, yB = (r) => ((BAR - 1) / 2 - r) * JY;
/** Papan jaring 6 x 4. Titik ditulis [kolom, baris] mulai dari 0. */
function jaring({ alas = true, nomor = false } = {}) {
  const mk = (w) => new THREE.MeshStandardMaterial({ color: w, roughness: 0.4, transparent: true }), g = grup(), W = KOL * JX + 0.3, H = BAR * JY + 0.3;
  if (alas) g.add(kotak(W + 0.3, H + 0.3, 0.22, '#141d38', [0, 0, -0.16], 0.12), kotak(W, H, 0.06, '#2b3a68', [0, 0, -0.05], 0.05));
  const bar = Array.from({ length: BAR }, (_, r) => kotak(W, 0.1, 0.05, mk('#5fc8ff'), [0, yB(r), 0.03], 0.02)), kol = Array.from({ length: KOL }, (_, c) => kotak(0.1, H, 0.05, mk('#ff9dbb'), [xK(c), 0, 0.07], 0.02));
  const Q = Array.from({ length: KOL * BAR }, (_, i) => muatan(i)); [...bar, ...kol].forEach((o) => (o.castShadow = false)); g.add(...bar, ...kol, ...Q);
  if (nomor) { bar.forEach((_, r) => { const p = papan(0.46, 0.46, [[String(r + 1), 0.32, '#ffffff']], { warna: '#2f8fd0', tebal: 0.12 }); p.position.set(-W / 2 - 0.45, yB(r), 0); g.add(p); }); kol.forEach((_, c) => { const p = papan(0.46, 0.46, [[String(c + 1), 0.32, '#ffffff']], { warna: '#d6487a', tebal: 0.12 }); p.position.set(xK(c), H / 2 + 0.42, 0); g.add(p); }); }
  /** muat, turun, geser: fungsi (c, r); sorotB/sorotK: nomor garis yang menyala; b dan k: panjang garis 0..1 */
  g.userData.atur = (t, { b = 1, k = 1, bening = 1, muat = () => 1, turun = () => 0, geser, sorotB = -1, sorotK = -1, cemas = 0 } = {}) => {
    bar.forEach((o, r) => { const s = jepit(b * BAR - r); o.visible = s > 0.01; o.scale.set(Math.max(s, 0.001), sorotB === r ? 2.4 : 1, 1); o.material.opacity = bening; o.material.emissive.set(sorotB === r ? '#2fd0ff' : '#000000'); });
    kol.forEach((o, c) => { const s = jepit(k * KOL - c); o.visible = s > 0.01; o.scale.set(sorotK === c ? 2.4 : 1, Math.max(s, 0.001), 1); o.material.opacity = bening; o.material.emissive.set(sorotK === c ? '#ff3d7f' : '#000000'); });
    Q.forEach((q, i) => {
      const c = i % KOL, r = Math.floor(i / KOL), d = jepit(turun(c, r)), s = muat(c, r) * (1 - d * 0.5), p = geser?.(c, r) ?? [0, 0, 0];
      taruh(q, [xK(c) + p[0], yB(r) + p[1], 0.24 + p[2] + Math.sin(t * 3 + i * 1.3) * 0.02], s); q.children[0].material.color.set(KUNING).lerp(MERAHMUDA, d); q.userData.atur(t, [0, 0], d > 0.5 || cemas ? 1 : 0);
    });
  };
  g.userData.hadap = (m) => Q.forEach((q) => (q.rotation.x = m * 0.85)); // wajah muatan tetap menghadap kamera
  g.userData.atur(0); return g;
}
const MERAHMUDA = new THREE.Color('#ff5a4d');
/** Tempat papan jaring; miring = rebah ke belakang. Mengembalikan fungsi titik jaring ke dunia. */
function pasang(o, p, s, miring) {
  taruh(o, p, s); o.rotation.x = -miring; o.userData.hadap(miring); const C = Math.cos(miring), S = Math.sin(miring);
  return (c, r, z = 0.45) => [p[0] + xK(c) * s, p[1] + s * (yB(r) * C + z * S), p[2] + s * (-yB(r) * S + z * C)];
}
const jauh = (c, r, a, b) => Math.hypot((c - a) * 0.9, r - b);
/** Muatan yang tersedot masuk ke ujung benda. */
const sedot = (o, t, a, p, s, i, akhir = 1e9) => { const k = ((t - a) * 0.75 + i / 5) % 1; taruh(o, [campur(p[0] + Math.sin(i * 2.6) * 0.75, p[0] + 0.5, halus(k)), p[1] + 0.05 + k * 1.15, p[2] + 0.42], t > a && t < akhir ? s * Math.min(1, k * 5, (1 - k) * 5) : 0); o.userData.atur(t, [0, 0.6]); };

// ---------- si chip ----------
function chip() {
  const m = wajah(0.36, 0.14, 0.33, 0.22), n = label('CHIP', 1.1, TINTA, 0.36), kaki = [-1, 1].flatMap((s) => [-0.5, -0.17, 0.17, 0.5].map((y) => kotak(0.34, 0.15, 0.2, '#f2b632', [s * 1.0, y, 0], 0.04))); n.position.set(0, -0.48, 0.32);
  const kaca = grup(cincin(0.36, 0.08, TINTA, [0, 0.62, 0]), tabung(0.35, 0.35, 0.03, new THREE.MeshStandardMaterial({ color: '#dff4ff', transparent: true, opacity: 0.5 }), [0, 0.62, 0]), kotak(0.14, 0.7, 0.14, '#8a5a2b', [0, -0.1, 0], 0.05)); kaca.children[1].rotation.x = Math.PI / 2; kaca.position.set(-1.05, -0.35, 0.5);
  const g = grup(kotak(1.8, 1.7, 0.6, '#6fd6b4', [0, 0, 0], 0.16), m, n, ...kaki, kaca);
  g.userData.atur = (t, { lihat = [-0.6, 0], cemas = 0, cari = 0, tidur = 0 } = {}) => { m.userData.atur(t, lihat, cemas); if (tidur) m.children.slice(0, 2).forEach((e) => (e.scale.y = 0.12)); kaca.visible = !tidur; kaca.rotation.z = 0.35 + cari * Math.sin(t * 5) * 0.25; g.rotation.z = cemas ? Math.sin(t * 9) * 0.05 : 0; };
  g.userData.atur(0); return g;
}

// ---------- tetes air, garam, kain ----------
function tetes(w = '#5fb8ff') {
  const b = new THREE.MeshStandardMaterial({ color: w, roughness: 0.15, transparent: true, opacity: 0.86 }), m = wajah(0.15, 0.075, 0.42, 0.4), k = new THREE.Mesh(new THREE.ConeGeometry(0.405, 0.75, 28), b); k.position.y = 0.97; k.castShadow = true;
  const g = grup(bola(0.47, b, [0, 0.46, 0], 28), k, m); g.userData.atur = (t, cemas = 0) => m.userData.atur(t, [0, 0], cemas); g.userData.atur(0); return g;
}
function garam() {
  const m = wajah(0.2, 0.09, 0.54, 0.95), n = label('garam', 0.95, BIRU, 0.27); n.position.set(0, 0.45, 0.52);
  const g = grup(tabung(0.5, 0.58, 1.3, '#ffffff', [0, 0.66, 0]), tabung(0.36, 0.52, 0.34, '#aab4cc', [0, 1.47, 0]), m, n); g.userData.atur = (t) => m.userData.atur(t); g.userData.atur(0); return g;
}
function kain() {
  const m = wajah(0.2, 0.09, 0.2, 0.08), g = grup(kotak(1.35, 1.05, 0.3, '#ffffff', [0, 0, 0], 0.14), ...[-0.4, 0.4].map((y) => kotak(1.36, 0.1, 0.32, '#ff9dbb', [0, y, 0], 0.04)), m); g.userData.atur = (t) => m.userData.atur(t); g.userData.atur(0); return g;
}

// ---------- layar HP ----------
const IKON = ['#ffb648', '#7fd0ff', '#ff8fb1', '#7fdca4', '#b59bf5', '#ff8a6b', '#5fc8c0', '#ffd45e', '#8fa4f5', '#f59ab8', '#9fd37a', '#7a8cf0'];
const PX = (i) => [120 + (i % 3) * 180, 270 + Math.floor(i / 3) * 200];
function fotoKucing(x, a, b, z) {
  x.save(); x.translate(a, b); x.scale(z, z); persegi(x, -400, -500, 800, 1000, '#bfe8ff'); persegi(x, -400, 130, 800, 500, '#8fd47f'); lingkar(x, 190, -330, 60, '#ffe27a');
  const w = '#f2a14a'; kotakBulat(x, -125, 10, 250, 240, 100, w); lingkar(x, 0, -30, 125, w); [-1, 1].forEach((s) => { x.beginPath(); x.moveTo(s * 115, -70); x.lineTo(s * 95, -190); x.lineTo(s * 25, -145); x.fillStyle = w; x.fill(); lingkar(x, s * 48, -40, 22, '#ffffff'); lingkar(x, s * 48, -38, 14, TINTA); });
  lingkar(x, 0, 5, 12, '#d6487a'); x.lineWidth = 6; x.strokeStyle = TINTA; x.lineCap = 'round'; [-1, 1].forEach((s) => { x.beginPath(); x.arc(s * 16, 18, 16, 0.2, 2.9); x.stroke(); [0, 1].forEach((j) => { x.beginPath(); x.moveTo(s * 62, 8 + j * 20); x.lineTo(s * 135, 0 + j * 34); x.stroke(); }); }); x.restore();
}
/** Keadaan: { m: 'rumah'|'foto'|'setelan'|'nyala', buka: [ikon, 0..1], riak: [x, y, 0..1], zum, aktif, putar } */
const hpKita = () => hp((x, w, h, s) => {
  if (s.m === 'nyala') { persegi(x, 0, 0, w, h, '#101a33'); if (s.putar != null) { x.lineWidth = 26; x.lineCap = 'round'; x.strokeStyle = '#33426e'; x.beginPath(); x.arc(w / 2, h / 2, 90, 0, 7); x.stroke(); x.strokeStyle = '#5fe3a1'; x.beginPath(); x.arc(w / 2, h / 2, 90, s.putar, s.putar + 1.8); x.stroke(); tulis(x, 'Memulai ulang', w / 2, h / 2 + 190, 58, '#ffffff', 'center', 800); } return; }
  if (s.m === 'foto') { fotoKucing(x, w / 2, h / 2 - 20, s.zum); return; }
  if (s.m === 'setelan') {
    persegi(x, 0, 0, w, h, '#f4f6fc'); tulis(x, 'Tampilan', 46, 160, 80, TINTA, 'left'); [['Kecerahan', 0], ['Mode gelap', 0], ['Sensitivitas', 1], ['Ukuran huruf', 0]].forEach(([q, on], i) => { const y = 250 + i * 215; kotakBulat(x, 30, y, w - 60, 180, 32, on ? '#dfe8ff' : '#ffffff'); tulis(x, q, 62, y + (on ? 64 : 92), 58, TINTA, 'left', 800); if (on) { tulis(x, 'sentuhan', 62, y + 126, 50, ABU, 'left', 800); kotakBulat(x, w - 198, y + 54, 130, 72, 36, s.aktif > 0.5 ? '#2fbf7f' : '#b9c2d8'); lingkar(x, w - 162 + 58 * s.aktif, y + 90, 29, '#ffffff'); } });
  } else {
    const l = x.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#cfe4ff'); l.addColorStop(1, '#f3dcff'); persegi(x, 0, 0, w, h, l); tulis(x, '09.41', w / 2, 130, 84, TINTA);
    IKON.forEach((q, i) => { const [a, b] = PX(i); kotakBulat(x, a - 66, b - 20, 132, 132, 34, q); lingkar(x, a, b + 46, 30, 'rgba(255,255,255,.75)'); });
    if (s.buka?.[1] > 0) { const [i, k] = s.buka, [a, b] = PX(i), e = halus(k); kotakBulat(x, (a - 66) * (1 - e), (b - 20) * (1 - e), campur(132, w, e), campur(132, h, e), 34, IKON[i]); if (k > 0.6) { lingkar(x, w / 2, 480, 120, '#ffffff'); tulis(x, 'Terbuka!', w / 2, 720, 96, TINTA); } }
  }
  if (s.riak && s.riak[2] > 0 && s.riak[2] < 1) { x.lineWidth = 16; x.strokeStyle = `rgba(63,111,196,${1 - s.riak[2]})`; x.beginPath(); x.arc(s.riak[0], s.riak[1], 30 + s.riak[2] * 130, 0, 7); x.stroke(); }
}, { m: 'rumah' });
const bulat = (k) => +jepit(k).toFixed(2);
/** Titik piksel layar HP (600 x 1230) ke dunia. */
const diHp = (p, s, a, b, z = 0.2) => [p[0] + ((a - 300) / 300) * s, p[1] + ((615 - b) / 300) * s, p[2] + z * s];

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), H = hpKita(), J = penyentuh('jari'), P = penyentuh('pulpen'), X = silang(), ca = centang(), T = label('?', 0.95, KUNING, 0.6, TINTA), Q = Array.from({ length: 6 }, (_, i) => muatan(i)); scene.add(orang, H, J, P, X, ca, T, ...Q);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ktk = K.W(0, 'pakai') + 0.3, kp = K.W(1, 'ujung') + 0.4, diam = K.W(1, 'Diam'), judul = K.E(3) + 0.1, ph = [1.9, 2.75, 0], sh = 1.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [-3.8, 0, 0.6], 0.92); orang.userData.atur(t, { kanan: t > s2 && t < s3 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.6, 0], kejut: t > diam && t < s2 ? 0.9 : 0, senyum: t < s1 });
    const a = hadir(t, -1, s3 + 0.1), r = PX(4), tap = t < s1 ? ktk : kp, ri = maju(t, ktk, 0.6);
    taruh(H, ph, sh * a, 0); H.userData.layar({ m: 'rumah', buka: [4, bulat(t < s1 ? maju(t, ktk + 0.15, 0.4) : 1 - maju(t, s1 - 0.2, 0.3))], riak: [r[0], r[1] + 46, bulat(ri)] });
    const uj = diHp(ph, sh, r[0], r[1] + 46), dekat = (m, n) => { const d = 1 - halus(maju(t, m - 0.5, 0.5)) + 0.35 * halus(maju(t, n, 0.4)); return [uj[0] + d * 0.7, uj[1] + d * 0.5, uj[2] + d * 0.8]; };
    const jt = halus(maju(t, s2 - 0.1, 0.6)); // di kalimat ketiga keduanya berdiri berdampingan
    taruh(J, campur(dekat(ktk, ktk + 0.6), [0.1, 1.2, 1.6], jt), 0.92 * (hadir(t, 0.1, s1 + 0.05) + hadir(t, s2, s3 + 0.1))); J.userData.atur(t, { miring: campur(-0.85, 0.12, jt), lihat: [0, 0] });
    const kali = t > diam - 0.2 && t < s2 ? Math.abs(Math.sin((t - diam) * 7)) * 0.25 : 0, up = dekat(kp, 1e9); taruh(P, campur([up[0] + kali * 0.6, up[1] + kali * 0.5, up[2] + kali], [3.75, 1.2, 1.6], jt), 1.0 * hadir(t, s1 + 0.1, s3 + 0.1)); P.userData.atur(t, { miring: campur(-0.85, -0.12, jt), cemas: t > diam ? 1 : 0, lihat: [0, 0] });
    taruh(X, [0.35, 4.3, 1], 0.85 * hadir(t, diam, s2 - 0.05)); taruh(ca, [0.35, 4.3, 1], 0.85 * hadir(t, ktk + 0.45, s1 - 0.05)); taruh(T, [1.9, 4.2 + goyang(t, 1, 0.08), 1.4], 1.3 * hadir(t, K.W(2, 'Kok') - 0.1, s3));
    Q.forEach((o, i) => { taruh(o, [-1.1 + i * 1.12, 1.0 + Math.abs(Math.sin(t * 3 + i * 0.6)) * 0.3, 0.8], 2.0 * hadir(t, s3 + 0.5 + i * 0.16)); o.userData.atur(t); });
    kam(c, kunci(t, [[0, [0, 3.4, 13]], [s1, [0, 3.3, 12.4]], [judul, [0, 3.2, 12.2]]]));
    if (t > judul) O.judulBesar(['Kok layar tahu', 'kalau disentuh?'], 'BUKAN KARENA DITEKAN', 1230, 230, maju(t, judul + 0.05, 0.9), '#0f4f6e');
  } };
}

// ---------- 1. jaring ----------
function jaringBab(K) {
  const scene = panggung({ atas: '#c9bcfb', bawah: '#f0ebff', tirai: '#a893f3', lantai: '#dfd6fc' });
  const orang = tokoh(), G = jaring({ alas: false }), D = jaring(), W = KOL * JX + 0.5, HH = BAR * JY + 0.5, kaca = kotak(W, HH, 0.12, new THREE.MeshStandardMaterial({ color: '#8fd4ff', transparent: true, opacity: 0.5, roughness: 0.1 }), [0, 0, 0], 0.06);
  const k = kanvas(920, 620, (x, w, h) => { const l = x.createLinearGradient(0, 0, w, h); l.addColorStop(0, '#cfe4ff'); l.addColorStop(1, '#f3dcff'); persegi(x, 0, 0, w, h, l); IKON.forEach((q, i) => kotakBulat(x, 95 + (i % 4) * 200, 60 + Math.floor(i / 4) * 180, 130, 130, 34, q)); });
  const gbr = grup(kotak(W, HH, 0.24, '#141d38', [0, 0, 0], 0.12), layar(W - 0.25, HH - 0.25, k.tex, [0, 0, 0.125])), J = penyentuh('jari'), ca = centang(), bl = label('bening', 1.7, UNGU, 0.42); scene.add(orang, G, D, kaca, gbr, J, ca, bl);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), jr = K.W(0, 'jaring') - 0.1, tg = K.W(2, 'ada jalur tegak') - 0.1, ps = K.W(2, 'Di setiap') - 0.1, mt = K.W(2, 'tersimpan') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s3 });
    const a = hadir(t, K.mulai, s2 - 0.05), p = halus(maju(t, K.S(0) + 0.4, 1.0)), M = 0.98, naik = (n) => [1.8, 1.2 + n * 1.28 * p + (1 - p) * n * 0.12, 0]; // lapisan: gambar, jaring, kaca
    [[gbr, 0], [G, 1], [kaca, 2]].forEach(([o, n]) => { taruh(o, naik(n), 0.84 * a); o.rotation.x = -M; });
    const samar = t > s1 ? 0.14 + 0.86 * (1 - halus(maju(t, s1 + 0.2, 0.7))) : 1; G.userData.atur(t, { bening: samar, muat: () => 0 });
    taruh(bl, [3.5, 2.45, 1.4], hadir(t, K.W(1, 'bening') - 0.1, s2 - 0.05));
    const di = pasang(D, [1.7, 2.65, 0], 0.98 * hadir(t, s2), 0.5); const kecil = halus(maju(t, s3 + 0.1, 0.6));
    D.userData.atur(t, { b: t < s2 ? 0 : maju(t, s2 + 0.2, 0.8), k: maju(t, tg, 0.8), muat: (q, r) => hadir(t, mt + (q + r) * 0.09) * campur(1.15, 0.62, kecil) });
    const m = 1 - halus(maju(t, s3 + 0.5, 0.7)), u = di(3, 1); taruh(J, [u[0] + m * 1.5, u[1] + m * 1.5, u[2]], 0.92 * hadir(t, s3 + 0.2)); J.userData.atur(t, { miring: -0.6 }); taruh(ca, [-1.35, 3.95, 1.0], 0.7 * hadir(t, K.W(3, 'tidak') - 0.1));
    kamBiasa(c, t, K);
    O.lencana('Jaring penghantar listrik', 1130, 72, hadir(t, jr, s1 - 0.1)); O.lencana('Ada, tapi nyaris tak terlihat', 1130, 72, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Jalur mendatar dan tegak', 1130, 72, hadir(t, s2 + 0.3, ps - 0.05)); O.lencana('Tiap persilangan punya muatan', 1130, 72, hadir(t, ps + 0.2, s3 - 0.1)); O.lencana('Kecil sekali, tidak kesetrum', 1130, 72, hadir(t, s3 + 0.2));
    const q = 0.72; O.titik('Kaca', [-0.6, 4.1, 0], q * hadir(t, K.S(0) + 0.9, s1 - 0.1)); O.titik('Jaring', [-0.6, 2.75, 0], q * hadir(t, jr, s1 - 0.1)); O.titik('Layar gambar', [-0.6, 1.35, 0], q * hadir(t, K.S(0) + 1.3, s1 - 0.1));
  } };
}

// ---------- 2. jari ----------
function jariBab(K) {
  const scene = panggung({ atas: '#ffd9a8', bawah: '#fff3e2', tirai: '#f7b567', lantai: '#fbe3c4' });
  const orang = tokoh(), A = tetes(), B = garam(), plus = label('+', 0.7, KUNING, 0.5, TINTA), hs = label('penghantar listrik', 3.5, HIJAU, 0.4), D = jaring(), J = penyentuh('jari'), Q = Array.from({ length: 5 }, (_, i) => muatan(i)), H = hpKita(), J2 = penyentuh('jari'), X = silang(), ca = centang(); scene.add(orang, A, B, plus, hs, D, J, ...Q, H, J2, X, ca);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), gr = K.W(0, 'garam') - 0.1, hn = K.W(0, 'jadi') - 0.1, sd = K.W(1, 'sebagian') - 0.1, br = K.W(2, 'Nah') - 0.1, mn = K.W(3, 'Menempel') - 0.1, ph = [1.9, 2.5, 0], sh = 1.0;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2 });
    const a = (m) => hadir(t, m, s1 - 0.05); taruh(A, [0.6, 1.9 + goyang(t, 0, 0.07), 0.4], 1.45 * a(K.W(0, 'air') - 0.1)); A.userData.atur(t); taruh(B, [3.4, 1.9 + goyang(t, 1, 0.07), 0.4], 1.25 * a(gr)); B.userData.atur(t); taruh(plus, [2.05, 2.75, 0.5], a(gr)); taruh(hs, [2.0, 1.0, 0.8], a(hn));
    const d = hadir(t, s1 - 0.1, s3 - 0.05), di = pasang(D, [1.7, 2.3, 0], 1.0 * d, 0.62), u = di(3, 1), m = 1 - halus(maju(t, s1 + 0.1, 0.9)), tr = halus(maju(t, sd, 1.2));
    D.userData.atur(t, { muat: () => 1.15, turun: (q, r) => tr * Math.max(0, 1 - jauh(q, r, 3, 1) * 0.55) });
    taruh(J, [u[0] + m * 1.2, u[1] + m * 2.0, u[2]], 0.98 * d); J.userData.atur(t, { miring: -0.5 }); Q.forEach((o, i) => sedot(o, t, sd, u, 0.8, i, s3 - 0.4));
    const z = hadir(t, s3 - 0.05), uj = diHp(ph, sh, 300, 516), kuat = t < mn, tk = kuat ? Math.abs(Math.sin((t - s3) * 5)) : 1 - Math.min(1, ketuk(t, mn + 0.3, 0.7) * 1.4); taruh(H, [ph[0], ph[1] - (kuat ? (1 - tk) * 0.07 : 0), 0], sh * z);
    H.userData.layar({ m: 'rumah', buka: [4, bulat(maju(t, mn + 0.75, 0.4))], riak: [300, 516, bulat(maju(t, mn + 0.65, 0.6))] }); taruh(J2, [uj[0] + tk * 0.4, uj[1] + tk * 0.45, uj[2] + tk * 0.4], 0.95 * z); J2.userData.atur(t, { miring: -0.85, cemas: kuat ? 1 : 0 });
    taruh(X, [0.3, 4.2, 1], 0.8 * hadir(t, K.W(3, 'menekan'), mn)); taruh(ca, [0.3, 4.2, 1], 0.8 * hadir(t, mn + 0.8));
    kamBiasa(c, t, K);
    O.lencana('Tubuh kamu menghantarkan listrik', 1130, 72, hadir(t, hn, s1 - 0.1)); O.lencana('Muatan tersedot ke jari', 1130, 72, hadir(t, sd, s2 - 0.1)); O.lencana('Berkurang = ada jari', 1130, 72, hadir(t, br, s3 - 0.1)); O.lencana('Tidak perlu ditekan kuat', 1130, 72, hadir(t, s3 + 0.3, mn - 0.05)); O.lencana('Menempel saja cukup', 1130, 72, hadir(t, mn + 0.1));
  } };
}

// ---------- 3. titik ----------
function titikBab(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), D = jaring({ nomor: true }), C = chip(), J = penyentuh('jari'), F = [penyentuh('jari'), penyentuh('jari')], H = hpKita(), hz = label('120x per detik', 2.7, UNGU, 0.4); scene.add(orang, D, C, J, ...F, H, hz);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), kb = K.W(1, 'baris') - 0.1, kk = K.W(1, 'kolom') - 0.1, bt = K.W(1, 'Berarti') - 0.1, n1 = K.W(2, 'Umumnya') + 0.4, mk = K.W(3, 'Makanya') - 0.1, zm = K.W(3, 'memperbesar') - 0.1, ph = [1.9, 2.5, 0], sh = 1.0;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > bt });
    const a = hadir(t, K.mulai, mk - 0.05), di = pasang(D, [0.75, 2.45, 0], 0.8 * a, 0.3), dua = t > s3, ada = t > s1 && t < s3 ? halus(maju(t, s1 + 0.5, 0.5)) : 0, d2 = halus(maju(t, s3 + 0.5, 0.4));
    const pindai = t < s1 + 0.2 || (t > s2 && t < s3), laju = t > n1 ? 26 : 5, sb = pindai ? Math.floor((t * laju) / KOL) % BAR : t > kb && t < s2 ? 2 : -1, sk = pindai ? Math.floor(t * laju) % KOL : t > kk && t < s2 ? 3 : -1;
    // di kalimat ketiga jarinya bergeser dan titik turunnya ikut
    const gx = t > s2 ? 3 + 1.5 * Math.sin((t - s2) * 1.6) : 3, gy = t > s2 ? 2 - 0.9 * Math.sin((t - s2) * 1.1) : 2;
    D.userData.atur(t, { muat: () => 1.1, sorotB: sb, sorotK: sk, turun: (q, r) => Math.max(ada * Math.max(0, 1 - jauh(q, r, gx, gy)), d2 * Math.max(0, 1 - jauh(q, r, 1, 2), 1 - jauh(q, r, 4, 1))) });
    const u = di(gx, gy), m = 1 - halus(maju(t, s1 + 0.1, 0.7)); taruh(J, [u[0] + m, u[1] - m * 1.6, u[2] + 0.1], 0.72 * hadir(t, s1, s3 - 0.05)); J.userData.atur(t, { miring: -2.55, lihat: [0, 0.6] });
    [[1, 2, 2.6], [4, 1, -2.6]].forEach(([q, r, mi], i) => { const w = di(q, r), n = 1 - halus(maju(t, s3 + 0.1 + i * 0.2, 0.5)); taruh(F[i], [w[0], w[1] - n * 1.6, w[2] + 0.1], 0.68 * (dua ? 1 : 0) * hadir(t, s3 + 0.1, mk - 0.05)); F[i].userData.atur(t, { miring: mi, lihat: [0, 0.6] }); });
    taruh(C, [4.45, 2.6 + goyang(t, 0, 0.05), 0.5], 0.82 * a, -0.15); C.userData.atur(t, { cari: pindai ? 1 : 0 }); taruh(hz, [4.2, 4.15, 0.8], 0.85 * hadir(t, n1, s3 - 0.05));
    const z = hadir(t, mk), k = halus(maju(t, zm, 1.3)) , e = 60 + 150 * k; taruh(H, ph, sh * z); H.userData.layar({ m: 'foto', zum: +(0.75 + 0.85 * k).toFixed(2) });
    if (t > mk) { [[1, F[0], 2.5], [-1, F[1], -2.5]].forEach(([s, o, mi]) => { taruh(o, diHp(ph, sh, 300 - s * e, 700 + s * e * 0.6, 0.25), 0.78 * z); o.userData.atur(t, { miring: mi, lihat: [0, 0.6] }); }); }
    kamBiasa(c, t, K);
    O.lencana('Chip memeriksa tiap persilangan', 1130, 72, hadir(t, K.S(0) + 0.5, s1 - 0.1)); O.lencana('Baris 3, kolom 4', 1130, 72, hadir(t, kb, s2 - 0.1)); O.lencana('Diulang terus-menerus', 1130, 72, hadir(t, s2 + 0.2, n1 - 0.05)); O.lencana('Sekitar 120 kali per detik', 1130, 72, hadir(t, n1, s3 - 0.1), 'bisa lebih, tergantung HP'); O.lencana('Dua jari = dua titik', 1130, 72, hadir(t, s3 + 0.5));
  } };
}

// ---------- 4. sarung ----------
function sarung(K) {
  const scene = panggung({ atas: '#bccbfb', bawah: '#eaf0ff', tirai: '#93a9f3', lantai: '#d6e0fc' });
  const orang = tokoh(), D = jaring(), C = chip(), W = penyentuh('wol'), P = penyentuh('pulpen'), S = penyentuh('khusus'), Q = Array.from({ length: 5 }, (_, i) => muatan(i)), X = silang(), ca = centang(), Z = label('Zzz', 1.1, UNGU, 0.42), bh = label('bahan penghantar', 2.5, '#8a5a00', 0.3); scene.add(orang, D, C, W, P, S, ...Q, X, ca, Z, bh);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), md = K.W(1, 'layar') - 0.1, uj = K.W(3, 'ujungnya') - 0.1, mk = K.W(3, 'Makanya') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s3, kejut: t > s1 && t < s2 ? 0.7 : 0 });
    const di = pasang(D, [0.95, 2.2, 0], 0.85 * hadir(t, K.mulai), 0.6), u = di(3, 1), tr = halus(maju(t, uj + 0.3, 1));
    D.userData.atur(t, { muat: () => 1.15, turun: (q, r) => Math.max(tr * Math.max(0, 1 - jauh(q, r, 3, 1) * 0.55), t < s3 && t > K.S(0) ? 0.08 * (1 - Math.min(1, jauh(q, r, 3, 1))) : 0) });
    [[W, K.S(0) + 0.2, s2 - 0.05], [P, s2, s3 - 0.05], [S, s3 + 0.1, 1e9]].forEach(([o, m, n]) => { const q = 1 - halus(maju(t, m, 0.8)), kt = o !== S && t > m + 1 ? Math.abs(Math.sin((t - m) * 3.4)) * 0.22 : 0; taruh(o, [u[0] + q * 1.2, u[1] + q * 1.8 + kt, u[2]], 0.92 * hadir(t, m, n)); o.userData.atur(t, { miring: -0.5, cemas: o !== S && t > m + 1.2 ? 1 : 0 }); });
    Q.forEach((o, i) => sedot(o, t, uj + 0.3, u, 0.72, i));
    const bangun = t > uj + 0.6; taruh(C, [4.6, 2.3 + goyang(t, 0, 0.05), 0.6], 0.82 * hadir(t, s1 - 0.2), -0.15); C.userData.atur(t, { tidur: bangun ? 0 : 1, cari: 0 }); taruh(Z, [4.7, 3.65 + goyang(t, 1, 0.08), 0.8], 0.9 * hadir(t, md, uj + 0.3));
    taruh(X, [-0.9, 4.3, 0.9], 0.75 * (hadir(t, K.W(1, 'hampir'), s2 - 0.05) + hadir(t, K.W(2, 'Listriknya') - 0.1, s3 - 0.05))); taruh(ca, [-0.9, 4.3, 0.9], 0.75 * hadir(t, mk)); taruh(bh, [4.0, 3.75, 0.9], hadir(t, uj + 0.1, mk + 0.6));
    kamBiasa(c, t, K);
    O.lencana('Kain biasa: listrik tidak lewat', 1130, 72, hadir(t, K.S(0) + 0.5, s1 - 0.1)); O.lencana('Muatan hampir tidak berubah', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Pulpen plastik juga gagal', 1130, 72, hadir(t, s2 + 0.3, s3 - 0.1)); O.lencana('Sarung tangan khusus: bisa!', 1130, 72, hadir(t, s3 + 0.3));
  } };
}

// ---------- 5. air ----------
function airBab(K) {
  const scene = panggung({ atas: '#9fd0f5', bawah: '#e3f2fd', tirai: '#74b4e6', lantai: '#c3e0f6' });
  const orang = tokoh(), D = jaring(), C = chip(), TT = [[1, 1], [3, 2], [4, 0], [2, 3]], T = TT.map(() => tetes()), R = Array.from({ length: 26 }, () => { const o = kotak(0.05, 0.38, 0.05, '#5fa8e8', [0, 0, 0], 0.02); o.castShadow = false; return o; }), q1 = label('jari?', 1.5, KUNING, 0.42, TINTA), q2 = label('air?', 1.3, BIRU, 0.42), H = hpKita(), J = penyentuh('jari'), Tk = [tetes(), tetes()]; scene.add(orang, D, C, ...T, ...R, q1, q2, H, J, ...Tk);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), br = K.W(1, 'muatan') - 0.1, ij = K.W(2, 'Ini') - 0.1, ia = K.W(2, 'atau') - 0.1, sn = K.W(3, 'atau') - 0.1, ph = [1.9, 2.5, 0], sh = 1.0;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > s2 ? 0.7 : 0 });
    const d = hadir(t, K.mulai, s3 - 0.05), di = pasang(D, [1.0, 2.2, 0], 0.9 * d, 0.6), tr = halus(maju(t, br, 0.9));
    D.userData.atur(t, { muat: () => 1.1, turun: (q, r) => tr * Math.max(...TT.map(([a, b]) => Math.max(0, 1 - jauh(q, r, a, b) * 0.8))) });
    T.forEach((o, i) => { const m = K.S(0) + 0.9 + i * 0.35, w = di(...TT[i], 0.35), f = maju(t, m, 0.45); taruh(o, [w[0], w[1] + (1 - f * f) * 4, w[2]], t > m ? 0.78 * d : 0); const g = 1 - 0.25 * ketuk(t, m + 0.45, 0.35); o.scale.y *= g; o.userData.atur(t + i); });
    R.forEach((o, i) => { const k = (t * 1.5 + ((i * 0.618) % 1)) % 1; taruh(o, [-1.8 + ((i * 2.7) % 7.6), 5.9 - k * 5.8, ((i * 1.3) % 3) - 1.5], t < s2 ? hadir(t, K.S(0) + 0.2, s2) : 0); });
    taruh(C, [4.65, 2.3 + goyang(t, 0, 0.05), 0.6], 0.82 * hadir(t, K.mulai + 0.3, s3 - 0.05), -0.15); C.userData.atur(t, { cari: 1, cemas: t > s2 ? 1 : 0 }); taruh(q1, [2.75, 4.2 + goyang(t, 0), 1.0], hadir(t, ij, s3 - 0.05)); taruh(q2, [4.45, 4.0 + goyang(t, 1), 1.0], hadir(t, ia, s3 - 0.05));
    // jari menyentuh ikon 4, yang terbuka malah ikon lain
    const z = hadir(t, s3), r = PX(4), w = diHp(ph, sh, r[0], r[1] + 46), k1 = s3 + 0.9, m = t < sn ? 1 - Math.min(1, 1.3 * ketuk(t, k1 - 0.4, 1.0)) : 1.6, hantu = sn + 0.5, n = Math.floor(maju(t, hantu, 2.4) * 3), h0 = hantu + n * 0.8, ik = [2, 9, 7, 7][n];
    taruh(H, ph, sh * z, 0); const buka = t < sn ? [2, bulat(maju(t, k1 + 0.25, 0.35))] : t < hantu ? [2, bulat(1 - maju(t, sn, 0.3))] : [ik, bulat(n > 2 ? 1 : maju(t, h0 + 0.15, 0.3) * (1 - maju(t, h0 + 0.62, 0.16)))], pr = t < sn ? PX(2) : PX(ik);
    H.userData.layar({ m: 'rumah', buka, riak: [pr[0], pr[1] + 46, bulat(maju(t, t < sn ? k1 : h0, 0.5))] }); taruh(J, [w[0] + m * 0.55, w[1] + m * 0.35, w[2] + m * 0.5], 0.88 * z * (1 - halus(maju(t, sn, 0.4)))); J.userData.atur(t, { miring: -1.0, cemas: t > k1 + 0.3 ? 1 : 0 });
    Tk.forEach((o, i) => { taruh(o, diHp(ph, sh, [110, 470][i], [1080, 1010][i], 0.2), 0.72 * z); o.userData.atur(t + i); });
    kamBiasa(c, t, K);
    O.lencana('Layar kena hujan', 1130, 72, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Air juga menghantarkan listrik', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Jari atau air?', 1130, 72, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Sentuhan meleset', 1130, 72, hadir(t, s3 + 0.9, sn - 0.05)); O.lencana('Seperti tersentuh sendiri', 1130, 72, hadir(t, sn + 0.2));
  } };
}

// ---------- 6. tips ----------
function tips(K) {
  const scene = panggung({ atas: '#ffb9c9', bawah: '#ffeaf0', tirai: '#f58da6', lantai: '#f9d5de' });
  const orang = tokoh(), H = hpKita(), N = kain(), T = [tetes(), tetes(), tetes()], J = penyentuh('jari'), J1 = penyentuh('jari'), ca = centang(), sp = [0, 1, 2].map((i) => { const a = i * 2.1, p = kotak(0.12, 0.4, 0.1, KUNING, [0, 0, 0], 0.04); p.userData.a = a; return p; }); scene.add(orang, H, N, ...T, J, J1, ca, ...sp);
  const s1 = K.S(1), s2 = K.S(2), lp = K.W(0, 'lap') - 0.1, kr = K.W(0, 'Keringkan') - 0.1, st = K.W(1, 'sensitivitas') - 0.1, ny = K.W(1, 'nyalakan') - 0.1, ph = [1.4, 2.5, 0], sh = 1.0;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > lp });
    const mati = halus(maju(t, s2 + 0.7, 0.3)), hidup = K.E(2) - 0.1; taruh(H, ph, sh * hadir(t, K.mulai), 0);
    H.userData.layar(t < s1 ? { m: 'rumah' } : t < s2 + 0.7 ? { m: 'setelan', aktif: bulat(halus(maju(t, ny + 0.2, 0.3))) } : t < hidup ? { m: 'nyala', ...(mati > 0.9 && t > s2 + 1.1 ? { putar: +((t * 5) % 6.283).toFixed(2) } : {}) } : { m: 'rumah' });
    const g = maju(t, lp, kr - lp), sx = 300 + Math.sin(g * Math.PI * 5) * 190, sy = 220 + g * 850, w = diHp(ph, sh, sx, sy, 0.4), pindah = halus(maju(t, kr, 0.5)), kering = [3.75, 2.5 + Math.sin(t * 7) * 0.35, 1.2];
    taruh(N, campur(w, kering, pindah), 0.95 * hadir(t, lp - 0.3, s1 - 0.05)); N.rotation.z = Math.sin(t * 7) * 0.12; N.userData.atur(t);
    T.forEach((o, i) => { const y = [330, 620, 930][i]; taruh(o, diHp(ph, sh, [150, 430, 230][i], y + 60, 0.2), 0.7 * hadir(t, K.mulai + 0.2) * (1 - halus(maju(t, lp + ((y - 220) / 850) * (kr - lp), 0.25)))); o.userData.atur(t + i); });
    taruh(J1, [3.75, 1.35, 0.6], 0.95 * hadir(t, kr - 0.1, s1 - 0.05)); J1.userData.atur(t, { miring: 0, lihat: [0, 0] });
    const u = diHp(ph, sh, 465, 770), m = 1 - halus(maju(t, ny - 0.4, 0.5)) + 0.5 * halus(maju(t, ny + 0.6, 0.5)); taruh(J, [u[0] + m * 0.9, u[1] + m * 0.4, u[2] + m * 0.5], 0.9 * hadir(t, st, s2 - 0.05)); J.userData.atur(t, { miring: -1.0 });
    taruh(ca, [4.0, 4.1, 0.6], 0.8 * (hadir(t, kr + 1.2, s1 - 0.05) + hadir(t, ny + 0.5, s2 - 0.05) + hadir(t, hidup + 0.2))); sp.forEach((o, i) => { taruh(o, [ph[0] + [-1.6, 0, 1.6][i], 4.85 - Math.abs(i - 1) * 0.15, 0.3], hadir(t, hidup + 0.1)); o.rotation.z = [0.7, 0, -0.7][i]; });
    kamBiasa(c, t, K);
    O.lencana('1. Lap sampai kering', 1130, 72, hadir(t, lp, s1 - 0.1)); O.lencana('2. Naikkan sensitivitas', 1130, 72, hadir(t, s1 + 0.4, s2 - 0.1), 'biasanya di Setelan, bagian Tampilan'); O.lencana('3. Nyalakan ulang', 1130, 72, hadir(t, s2 + 0.3));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), D = jaring(), J = penyentuh('jari'), Q = Array.from({ length: 5 }, (_, i) => muatan(i)), S = penyentuh('sosis'), E = penyentuh('sendok'), M = Array.from({ length: 5 }, (_, i) => muatan(i)), hd = grup(kotak(0.95, 1.5, 0.9, KULIT, [0, 0.95, 0], 0.36), ...[-0.24, 0.24].map((x) => bola(0.14, '#a5694a', [x, 0.32, 0.38], 14))), hw = wajah(0.18, 0.09, 0.46, 1.2); hd.add(hw); scene.add(orang, D, J, ...Q, S, E, hd, ...M);
  const s1 = K.S(1), s2 = K.S(2), yg = K.W(0, 'Yang') - 0.1, w1 = K.W(1, 'Sosis') - 0.1, w2 = K.W(1, 'sendok') - 0.1, w3 = K.W(1, 'hidung') - 0.1, akhir = K.E(2) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s2 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)), a = hadir(t, K.mulai, s1 - 0.05), z = hadir(t, s2);
    taruh(orang, [campur(-4.0, -3.4, e), 0, 0.3], 0.95); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    const di = pasang(D, [1.7, 2.3, 0], a, 0.62), u = di(3, 1), tr = halus(maju(t, yg + 0.2, 1)); D.userData.atur(t, { muat: () => 1.15, turun: (q, r) => tr * Math.max(0, 1 - jauh(q, r, 3, 1) * 0.55) });
    taruh(J, d ? [2.0, 0.55 + Math.abs(Math.sin(t * 4)) * 0.18, 1.0] : u, 0.98 * a + 1.25 * z * (1 - e)); J.userData.atur(t, { miring: d ? 0 : -0.5, lihat: d ? [0, 0] : [0, -0.5] }); Q.forEach((o, i) => sedot(o, t, yg + 0.2, u, 0.8, i, s1 - 0.4));
    [[S, 0.2, w1], [E, 2.3, w2], [hd, 4.4, w3]].forEach(([o, x, m], i) => { taruh(o, [x, 1.25 + goyang(t, i, 0.1), 0.6], 1.15 * hadir(t, m, s2 - 0.05)); o.userData.atur?.(t, { miring: goyang(t, i, 0.12), lihat: [0, 0] }); }); hw.userData.atur(t);
    M.forEach((o, i) => { taruh(o, [-0.4 + i * 1.2, 0.5 + Math.abs(Math.sin(t * 3.5 + i * 0.7)) * 0.35, 2.0], 1.4 * z * (1 - e)); o.userData.atur(t); });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Yang dicari: muatan berkurang', 1130, 72, hadir(t, yg, s1 - 0.1)); O.lencana('Kamu pernah coba pakai apa?', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#0f4f6e');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#eefaff', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), D = jaring(), J = penyentuh('jari'), Q = Array.from({ length: 4 }, (_, i) => muatan(i));
  taruh(orang, [-4.05, -0.98, 0.4], 1.05, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.2] });
  const di = pasang(D, [1.75, 1.15, 0], 0.88, 0.85), u = di(3, 1); D.userData.atur(0.9, { muat: () => 1.2, turun: (q, r) => Math.max(0, 1 - jauh(q, r, 3, 1) * 0.55) });
  taruh(J, u, 0.95); J.userData.atur(0.9, { miring: -0.95, lihat: [0, 0] }); Q.forEach((o, i) => sedot(o, 0.9 + i * 0.07, 0, u, 0.9, i));
  scene.add(orang, D, J, ...Q);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['LAYAR HP KOK', 'TAHU DISENTUH?'], 'BUKAN KARENA DITEKAN'); } };
}

export const BAB = { pembuka, jaring: jaringBab, jari: jariBab, titik: titikBab, sarung, air: airBab, tips, penutup };
export const WARNA_BAB = { pembuka: ['#a9e0f5', '#0f4f6e'], jaring: ['#c9bcfb', '#43278f'], jari: ['#ffd9a8', '#8a3d00'], titik: ['#a4ecbf', '#14603a'], sarung: ['#bccbfb', '#2b3c9b'], air: ['#9fd0f5', '#0f467a'], tips: ['#ffb9c9', '#8c1d45'], penutup: ['#a9e0f5', '#0f4f6e'] };
