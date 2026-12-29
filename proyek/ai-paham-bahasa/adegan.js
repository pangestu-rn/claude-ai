// Sembilan bab "Kenapa AI bisa paham bahasa Indonesia?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, acak, bahan, bola, buku, campur, centang, cincin, grup, hadir, halus, jepit, kanvas, keluar, kotak, kotakBulat, kunci, layar,
  maju, panggung, papan, pipa, silang, tabung, taruh, tokoh, tulis, wajah,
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
const temanku = () => tokoh({ jaket: '#ef9a2d', rambut: '#22232e', rambut2: '#3a3c4d', kumis: false, kacamata: false });
const pesan = (teks, dariAI, w = 3.3, u = 0.32) => grup(papan(w, 0.66, [[teks, u, dariAI ? '#134a7c' : '#ffffff']], { warna: dariAI ? '#d9e8ff' : '#d9661f', tebal: 0.22, r: 0.16 }), kotak(0.2, 0.2, 0.18, dariAI ? '#d9e8ff' : '#d9661f', [dariAI ? -w / 2 + 0.25 : w / 2 - 0.25, -0.34, 0], 0.05));
const lembar = (judul, isi, w = 3.6, warna = JINGGA, u = 58) => papanUbah(w, 0.85 + isi.length * 0.62, (x, a, b, [n, coret = -1]) => {
  kotakBulat(x, 0, 0, a, 136, 24, warna); tulis(x, judul, a / 2, 72, 66, '#ffffff', 'center', 900, a - 50);
  isi.forEach((q, i) => { const y = 196 + i * 124; kotakBulat(x, 36, y + 52, a - 72, 4, 2, '#dfe5f3'); if (i >= n) return; if (i === coret) { x.setLineDash([14, 12]); x.lineWidth = 5; x.strokeStyle = MERAH; x.beginPath(); x.roundRect(36, y - 44, a - 72, 86, 16); x.stroke(); x.setLineDash([]); tulis(x, '(hilang)', a / 2, y + 2, u, MERAH, 'center', 900); return; } x.beginPath(); x.arc(62, y, 12, 0, 7); x.fillStyle = warna; x.fill(); tulis(x, q, 96, y + 2, u, TINTA, 'left', 900, a - 130); });
}, [isi.length]);

// ---------- properti episode ini ----------
/** Si ular: melingkar, bermata, lidahnya menjulur. */
function ular() {
  const H = '#5fbf6a', T = '#3f9a52', K = '#ffe08a';
  const l1 = cincin(0.86, 0.3, H, [0, 0.3, 0]), l2 = cincin(0.62, 0.27, T, [0, 0.76, 0]); l1.rotation.x = l2.rotation.x = Math.PI / 2;
  const w = wajah(0.24, 0.11, 0.5, 0.12), lidah = grup(kotak(0.06, 0.04, 0.3, '#e2574c', [0, 0, 0.1], 0.02));
  const kepala = grup(bola(0.52, H, [0, 0, 0]), ...[[-0.2, 0.44, 0.15], [0.18, 0.46, 0], [0, 0.44, -0.2]].map((p) => bola(0.09, K, p, 12)), w, lidah); kepala.children[0].scale.set(1.18, 0.88, 1.05);
  const g = grup(l1, l2, pipa([[0.5, 0.8, 0.3], [0.1, 1.05, 0.5], [-0.12, 1.45, 0.25], [0, 1.95, 0.15]], 0.25, H), kepala, ...Array.from({ length: 7 }, (_, i) => bola(0.11, K, [Math.sin(i * 0.9 - 2.7) * 0.9, 0.44, Math.cos(i * 0.9 - 2.7) * 0.9], 12)));
  g.userData.atur = (t, lihat = [0, 0], cemas = 0) => { kepala.position.set(Math.sin(t * 1.6) * 0.06, 2.15 + Math.sin(t * 2.2) * 0.04, 0.2); kepala.rotation.y = lihat[0] * 0.35; w.userData.atur(t, lihat, cemas); taruh(lidah, [0, -0.2, 0.55], t % 1.4 < 0.35 ? 1 : 0); };
  g.userData.atur(0); return g;
}
/** Balok kata; lebar mengikuti panjang kata. */
const lebarKata = (q, u) => q.length * u * 0.58 + 0.42;
const balok = (q, warna = '#ffffff', u = 0.46, tinta = TINTA) => papan(lebarKata(q, u), u * 1.85, [[q, u, tinta]], { warna, tebal: 0.3 });
/** Sederet balok kata. atur(cx, y, z, skala(i), t) menaruhnya di tengah cx. */
function kalimat(isi, u = 0.46) {
  const b = isi.map(([q, w, tn]) => balok(q, w, u, tn)), l = isi.map(([q]) => lebarKata(q, u)), tot = l.reduce((a, c) => a + c + 0.14, -0.14);
  let a = -tot / 2; const px = l.map((w) => { const p = a + w / 2; a += w + 0.14; return p; }), g = grup(...b);
  g.userData.px = px; g.userData.b = b;
  g.userData.atur = (cx, y, z, s, t) => { g.position.set(cx, y, z); b.forEach((o, i) => taruh(o, [px[i], goyang(t, i, 0.04), 0], s(i))); };
  return g;
}
const PUCAT = '#ffffff', UBISA = '#8a72e0';
/** Peta arti kata. Keadaan: [jumlah titik, susunan 0..1, sorot 0..1]. */
const TITIK = [['kucing', 0.2, 0.3, 0], ['anjing', 0.37, 0.2, 0], ['kelinci', 0.16, 0.56, 0], ['ember', 0.82, 0.68, 1], ['gayung', 0.68, 0.82, 1], ['sapu', 0.87, 0.88, 1], ['soto', 0.72, 0.2, 2], ['nasi', 0.86, 0.32, 2], ['sate', 0.64, 0.4, 2]];
const ACAK = [[0.8, 0.8], [0.2, 0.3], [0.62, 0.22], [0.36, 0.62], [0.86, 0.36], [0.14, 0.84], [0.5, 0.86], [0.38, 0.18], [0.62, 0.52]];
const petaKata = () => papanUbah(5.2, 3.5, (x, w, h, [n, k, s]) => {
  kotakBulat(x, 0, 0, w, h, 24, '#eaf6ff'); x.strokeStyle = '#cfe3f3'; x.lineWidth = 4;
  for (let i = 1; i < 9; i++) { x.beginPath(); x.moveTo((i * w) / 9, 0); x.lineTo((i * w) / 9, h); x.stroke(); }
  for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(0, (i * h) / 6); x.lineTo(w, (i * h) / 6); x.stroke(); }
  const P = TITIK.map(([, a, b], i) => campur(ACAK[i], [a, b], k).map((v, j) => v * [w, h][j]));
  if (s > 0) for (const [i, j, c] of [[0, 1, HIJAU], [0, 3, MERAH]]) { x.globalAlpha = s; x.strokeStyle = c; x.lineWidth = 9; x.setLineDash(j === 3 ? [22, 16] : []); x.beginPath(); x.moveTo(...P[i]); x.lineTo(...P[j]); x.stroke(); x.setLineDash([]); x.globalAlpha = 1; }
  TITIK.slice(0, n).forEach(([q, , , c], i) => { const [a, b] = P[i], dy = n === 1 ? 56 : -46; x.beginPath(); x.arc(a, b, 19, 0, 7); x.fillStyle = [JINGGA, BIRU, HIJAU][c]; x.fill(); x.lineWidth = 6; x.strokeStyle = '#ffffff'; x.stroke(); x.strokeStyle = '#eaf6ff'; x.lineWidth = 12; x.font = '900 50px Figtree'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.strokeText(q, a, b + dy); tulis(x, q, a, b + dy, 50, TINTA); });
}, [0, 0, 0]);
/** Garis perhatian dari satu kata ke kata lain; makin tebal makin penting. */
const perhatian = () => papanUbah(5.8, 2.9, (x, w, h, k) => {
  const q = ['Awas', 'bisa', 'ular', 'itu'], px = [150, 430, 715, 990], tebal = [5, 0, 34, 7];
  tulis(x, 'Seberapa penting untuk "bisa"? (ilustrasi)', w / 2, 52, 46, ABU, 'center', 800, w - 60);
  px.forEach((p, i) => { if (!tebal[i]) return; const m = (px[1] + p) / 2, r = Math.abs(p - px[1]) / 2, kiri = p < px[1]; x.lineWidth = tebal[i]; x.lineCap = 'round'; x.strokeStyle = i === 2 ? UBISA : '#c5cde0'; x.beginPath(); x.ellipse(m, 372, r, Math.min(240, r * 1.2), 0, kiri ? Math.PI * 2 : Math.PI, kiri ? Math.PI * 2 - Math.PI * k : Math.PI + Math.PI * k, kiri); if (k > 0.01) x.stroke(); });
  q.forEach((s, i) => { kotakBulat(x, px[i] - 122, 394, 244, 130, 28, i === 1 ? UNGU : i === 2 ? '#b9e8bd' : '#eef2fb'); tulis(x, s, px[i], 462, 78, i === 1 ? '#ffffff' : TINTA); });
}, 0);
/** Batang mendatar. isi = [[nama, nilai 0..1, tulisan, warna]]; keadaan: tumbuh 0..1. */
const batang = (judul, isi, kaki, w = 5.2) => papanUbah(w, 1.25 + isi.length * 0.95, (x, a, b, k) => {
  tulis(x, judul, a / 2, 62, 56, TINTA, 'center', 900, a - 60);
  isi.forEach(([q, v, s, c], i) => { const y = 124 + i * 190; tulis(x, q, 50, y + 26, 48, ABU, 'left', 800); kotakBulat(x, 50, y + 60, a - 100, 80, 24, '#eef2fb'); kotakBulat(x, 50, y + 60, Math.max(14, (a - 100) * v * k), 80, Math.min(24, 7 + v * 60), c); if (s) tulis(x, s, a - 54, y + 26, 58, c, 'right'); });
  tulis(x, kaki, a / 2, b - 34, 34, ABU, 'center', 700, a - 60);
}, 0);
function cabai() {
  const w = wajah(0.15, 0.08, 0.36, 0.25), g = grup(pipa([[0, 0.55, 0], [0, 0.2, 0], [0.05, -0.2, 0], [0.2, -0.6, 0]], 0.33, '#e2362c'), bola(0.36, '#e2362c', [0, 0.5, 0]), bola(0.33, '#e2362c', [0.21, -0.62, 0]), tabung(0.02, 0.29, 0.7, '#e2362c', [0.32, -0.98, 0]), tabung(0.3, 0.36, 0.16, '#4fa34c', [0, 0.82, 0]), tabung(0.06, 0.07, 0.4, '#4fa34c', [0.04, 1.05, 0], 10), w);
  g.children[3].rotation.z = Math.PI + 0.35; g.userData.atur = (t) => w.userData.atur(t, [0.4, 0], 0); g.userData.atur(0); return g;
}
const api = () => { const g = grup(bola(0.3, '#ff8a3d', [0, 0, 0], 16), tabung(0.01, 0.27, 0.6, '#ff8a3d', [0, 0.35, 0], 18), bola(0.17, '#ffd45e', [0, -0.03, 0.2], 14)); return g; };
const kaca = () => { const g = grup(cincin(0.6, 0.11, TINTA, [0, 0, 0]), taruh(kotak(0.2, 0.9, 0.2, '#e2574c', [0, 0, 0], 0.08), [0.66, -0.72, 0])); g.children[1].rotation.z = 0.76; return g; };
/** Bola konsep yang bisa menyala. */
function konsep(teks, warna) { const m = new THREE.MeshStandardMaterial({ color: '#dfe5f3', roughness: 0.5 }), g = grup(bola(0.62, m, [0, 0, 0], 32)), p = label(teks, 1.35, TINTA, 0.27), n = new THREE.Color(warna), d = new THREE.Color('#dfe5f3'); p.position.set(0, 0, 0.66); g.add(p); g.userData.nyala = (k) => { m.color.copy(d).lerp(n, k); m.emissive.copy(n).multiplyScalar(k * 0.35); }; return g; }
const mertuaku = () => tokoh({ jaket: '#8a5a2b', rambut: '#c9ccd6', rambut2: '#e2e4ec', kumis: true, kacamata: true });
const LATAR = { ungu: { atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' } };

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung(LATAR.ungu);
  const orang = tokoh(), B = ai(), U = ular(), Q = kalimat([['Bisa', UBISA, '#ffffff'], ['ular', PUCAT], ['bisa', JINGGA, '#ffffff'], ['mematikan', PUCAT]], 0.5), a1 = label('RACUN', 1.7, UBISA, 0.36), a2 = label('DAPAT', 1.7, JINGGA, 0.36), sek = grup(kotak(3.0, 1.7, 1.2, '#fff4d6', [0, 0.85, 0], 0.08), kotak(3.4, 0.26, 1.5, '#d8453a', [0, 1.8, 0], 0.08), kotak(0.6, 1.0, 0.1, '#8a5a2b', [0, 0.5, 0.6], 0.04), ...[-1, 1].map((s) => kotak(0.6, 0.55, 0.1, '#8fd0ff', [s * 0.95, 0.95, 0.6], 0.04)), taruh(label('SEKOLAH', 2.0, BIRU, 0.32), [0, 2.2, 0.5])), X = silang();
  scene.add(orang, B, U, Q, a1, a2, sek, X);
  const s1 = K.S(1), s2 = K.S(2), dua = K.W(0, 'Dua') - 0.1, pd = K.W(1, 'Padahal') - 0.1, tk = K.W(1, 'tidak') - 0.1, judul = K.E(2) + 0.1;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul - 0.2, 0.5));
    taruh(orang, [-4.3, 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: t > s2 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t < dua ? 0.8 : 0, senyum: t > judul });
    Q.userData.atur(1.0, 4.35, 0.2, (i) => 0.98 * hadir(t, 0.05 + i * 0.28, pd), t);
    [[a1, 0, 0], [a2, 2, 0.35]].forEach(([o, i, d]) => taruh(o, [1.0 + Q.userData.px[i], 3.35 + goyang(t, i), 0.3], 0.95 * hadir(t, dua + d, pd)));
    taruh(U, [campur(0.4, 0.5, j), 0.1, 0.3], campur(0.98, 0.75, j) * (hadir(t, 0.1, pd) + hadir(t, s2)), -0.1); U.userData.atur(t, [-0.4, 0.1]);
    taruh(sek, [0.4, 0.1, -0.2], 1.15 * hadir(t, pd, s2)); taruh(X, [0.4, 1.7, 1.0], 1.1 * hadir(t, tk, s2));
    taruh(B, [campur(3.6, 3.1, j), 0, 0], campur(0.98, 0.55, j) * hadir(t, s1 - 0.1), -0.25 * (1 - j)); B.userData.atur(t, { kiri: 'jelas', kanan: t < pd ? 'atas' : 'turun', lihat: [-0.5, 0.1], ucap: t < pd });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
    if (t > judul) O.judulBesar(['Kenapa AI paham', 'bahasa Indonesia?'], 'TANPA PERNAH SEKOLAH DI SINI', 1190, 330, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. baca ----------
function baca(K) {
  const scene = panggung({ atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' });
  const orang = tokoh(), B = ai(), guru = lembar('TATA BAHASA', ['Subjek', 'Predikat', 'Objek'], 3.6, HIJAU, 62), X = silang(), W = ['#7fa8e8', '#8f9bd6', '#9cc3d9', '#b3a6e6'];
  const rakBuku = Array.from({ length: 24 }, (_, i) => buku(i === 9 || i === 20 ? '#e2362c' : W[(i * 7) % 4])), tanda = [9, 20].map(() => label('Indonesia', 1.5, MERAH, 0.27));
  const Q = kalimat([['Aku', PUCAT], ['makan', PUCAT], ['nasi', PUCAT], ['?', KUNING]], 0.5), gor = balok('goreng', '#2fbf7f', 0.5, '#ffffff'), T = batang('Tebakan berikutnya', [['goreng', 0.72, '', '#2fbf7f'], ['uduk', 0.34, '', '#8fb4ee'], ['sepatu', 0.02, '', '#e2574c']], 'Ilustrasi, bukan hasil model tertentu', 3.6);
  const akar = balok('ajar', UNGU, 0.6, '#ffffff'), turun = [['belajar', '#ffd9a8'], ['mengajar', '#c9e6ff'], ['pelajaran', '#d5f5e4']].map(([q, w]) => balok(q, w, 0.46));
  scene.add(orang, B, guru, X, ...rakBuku, ...tanda, Q, gor, T, akar, ...turun);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), sb = K.W(1, 'Sebagian') - 0.1, ak = K.W(2, 'Aku') - 0.1, gr = K.W(2, 'goreng') - 0.15, aj = K.W(3, 'ajar') - 0.2, tr = ['belajar', 'mengajar', 'pelajaran'].map((q) => K.W(3, q) - 0.1);
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > gr });
    taruh(guru, [0.3, garis(2.55, t), 0], 1.05 * hadir(t, K.mulai + 0.1, s1)); taruh(X, [0.3, 2.5, 0.5], 1.7 * hadir(t, K.S(0) + 0.5, s1));
    rakBuku.forEach((o, i) => { const a = i % 8, b = Math.floor(i / 8), id = i === 9 || i === 20, m = id ? halus(maju(t, sb, 0.4)) : 0; taruh(o, [-1.95 + a * 0.62, 1.25 + (2 - b) * 1.12, m * 0.4], (1.05 + m * 0.25) * hadir(t, s1 + 0.05 + i * 0.05, s2), 0.1); });
    tanda.forEach((o, i) => { const n = [9, 20][i]; taruh(o, [-1.95 + (n % 8) * 0.62, 1.25 + (2 - Math.floor(n / 8)) * 1.12 - 0.72, 0.9], 0.85 * hadir(t, sb + 0.1 + i * 0.15, s2)); });
    taruh(B, [4.3, 0, 0], 0.8 * (t < s2 ? hadir(t, K.mulai + 0.1, s2) : hadir(t, s2)), -0.3); B.userData.atur(t, { kiri: 'jelas', kanan: t > gr && t < s3 ? 'atas' : 'turun', lihat: [-0.8, t < s2 ? 0.3 * Math.sin(t * 3) : 0.2] });
    Q.userData.atur(0.5, 4.2, 0.2, (i) => (i < 3 ? hadir(t, ak + i * 0.28, s3) : hadir(t, ak + 0.8, gr)), t); taruh(gor, [0.5 + Q.userData.px[3] + 0.68, 4.2, 0.3], hadir(t, gr, s3));
    taruh(T, [0.7, 2.05 + goyang(t, 0, 0.03), 0], 0.8 * hadir(t, s2 + 0.1, s3)); T.userData.layar(+halus(maju(t, ak + 0.6, 0.9)).toFixed(2));
    taruh(akar, [0.6, 2.6 + goyang(t), 0.2], 1.1 * hadir(t, s3 + 0.1)); turun.forEach((o, i) => taruh(o, [[-0.9, 2.2, 0.6][i], [4.15, 4.15, 1.25][i] + goyang(t, i), 0.3], 1.05 * hadir(t, tr[i])));
    kamBiasa(c, t, K);
    O.lencana('Bukan dari pelajaran di kelas', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Banyak sekali teks', LX, LY, hadir(t, s1 + 0.2, sb - 0.1)); O.lencana('Sebagian kecil Indonesia', LX, LY, hadir(t, sb, s2 - 0.1)); O.lencana('Latihan menebak kata', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Polanya ikut terserap', LX, LY, hadir(t, s3 + 0.3));
  } };
}

// ---------- 2. peta ----------
function peta(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e6faee', tirai: '#79d79d', lantai: '#c8f0d7' });
  const orang = tokoh(), B = ai(), kata = balok('kucing', '#ffd9a8', 0.7), angka = ['0,21', '-0,87', '0,44', '1,03', '...'].map((q) => balok(q, BIRU, 0.4, '#ffffff')), P = petaKata(), pan = kotak(0.16, 0.8, 0.16, KUNING, [0, 0, 0], 0.05), pin = grup(bola(0.3, '#e2362c', [0, 0.5, 0], 20), tabung(0.16, 0.01, 0.5, '#e2362c', [0, 0.18, 0], 16));
  scene.add(orang, B, kata, ...angka, P, pan, pin);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), kt = K.W(0, 'Kata') - 0.1, dr = K.W(0, 'deretan') - 0.2, kc = K.W(2, 'Kucing') - 0.1, sn = K.W(3, 'Susunannya') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    taruh(B, [4.35, 0, 0.4], 0.74 * hadir(t, K.mulai + 0.1), -0.35); B.userData.atur(t, { kiri: 'jelas', kanan: t > sn ? 'atas' : 'turun', lihat: [-0.7, 0.3], cemas: t < kt ? 1 : 0 });
    const m = halus(maju(t, kt, 0.5)); taruh(kata, [0.6, campur(2.6, 3.7, m) + goyang(t), 0.2], 1.1 * hadir(t, K.mulai + 0.15, s1)); taruh(pan, [0.6, 2.65, 0.2], hadir(t, dr - 0.2, s1));
    const lw = [-1.95, -0.65, 0.65, 1.88, 2.95]; angka.forEach((o, i) => taruh(o, [0.25 + lw[i] * 0.92, 1.65 + goyang(t, i), 0.3], 0.86 * hadir(t, dr + i * 0.12, s1)));
    taruh(P, [0.6, garis(2.6, t), 0], 1.06 * hadir(t, s1));
    const n = t < s2 ? 1 : 9, k = t < s2 ? 1 : t < s3 ? 1 : halus(maju(t, sn - 0.2, 1.6)); P.userData.layar([Math.min(n, t < s2 ? 1 : 1 + Math.floor((t - s2) * 4)), +k.toFixed(2), +(t < s3 ? halus(maju(t, kc, 0.5)) : 0).toFixed(2)]);
    taruh(pin, [-1.05, 2.86 + 0.5 * Math.abs(Math.sin(t * 3)) * (1 - jepit((t - s1) / 1.5)) + 0.22, 0.3], 0.9 * hadir(t, s1 + 0.3, s2));
    kamBiasa(c, t, K);
    O.lencana('Kata jadi angka', LX, LY, hadir(t, kt, s1 - 0.1)); O.lencana('Angka = alamat', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Arti mirip, letaknya dekat', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Terbentuk selama latihan', LX, LY, hadir(t, sn));
  } };
}

// ---------- 3. arti ----------
function arti(K) {
  const scene = panggung({ atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' });
  const orang = tokoh(), B = ai(), U = ular(), satu = balok('bisa', UBISA, 0.9, '#ffffff'), A1 = kalimat([['Awas', PUCAT], ['bisa', UBISA, '#ffffff'], ['ular', '#b9e8bd']], 0.44), A2 = kalimat([['Adik', PUCAT], ['bisa', JINGGA, '#ffffff'], ['berenang', '#bfe3ff']], 0.4), r1 = label('RACUN', 2.1, UBISA, 0.42), r2 = label('MAMPU', 2.1, JINGGA, 0.42), P = perhatian(), q1 = balok('bisa', '#dfe5f3', 0.56), tny = label('?', 0.9, MERAH, 0.5), ct = centang();
  scene.add(orang, B, U, satu, A1, A2, r1, r2, P, q1, tny, ct);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ul = K.W(1, 'Ada ular') - 0.1, rc = K.W(1, 'racun') - 0.1, br = K.W(1, 'Ada berenang') - 0.1, mp = K.W(1, 'mampu') - 0.1, tm = K.W(2, 'Tiap') - 0.1, sj = K.W(3, 'satu') - 0.3;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t < s1 ? 'pikir' : 'tunjuk', senyum: t > s3 });
    taruh(satu, [0.4, 3.0 + goyang(t), 0.3], 1.1 * hadir(t, K.mulai + 0.15, s1));
    taruh(U, [t < s1 ? 3.3 : 4.5, 0.1, 0.3], (t < s1 ? 1.2 * hadir(t, K.mulai + 0.2, s1) : 0.75 * hadir(t, s2, s3)), -0.25); U.userData.atur(t, [-0.5, 0.1]);
    A1.userData.atur(-0.1, 4.0, 0.2, (i) => hadir(t, s1 + 0.1 + i * 0.15, s2), t); A2.userData.atur(-0.05, 1.75, 0.2, (i) => hadir(t, br - 0.2 + i * 0.12, s2), t);
    A1.userData.b[2].scale.multiplyScalar(1 + 0.16 * hadir(t, ul, br)); A2.userData.b[2].scale.multiplyScalar(1 + 0.12 * hadir(t, br + 0.2, s2));
    taruh(r1, [0.25, 2.97 + goyang(t, 1), 0.3], hadir(t, rc, s2)); taruh(r2, [0.05, 0.88 + goyang(t, 2), 0.5], 0.95 * hadir(t, mp, s2));
    taruh(B, [4.2, 0, 0], 0.8 * hadir(t, s1, s2) + 0.8 * hadir(t, s3), -0.3); B.userData.atur(t, { kiri: 'jelas', kanan: t > sj ? 'turun' : 'atas', lihat: [-0.8, t < br ? 0.5 : -0.1], cemas: t > sj ? 1 : 0 });
    taruh(P, [0.75, garis(2.75, t), 0], hadir(t, s2, s3)); P.userData.layar(+halus(maju(t, tm, 1.0)).toFixed(2));
    if (t > s3 - 0.3) { A1.userData.atur(-0.2, 3.6, 0.2, (i) => hadir(t, s3 + 0.05 + i * 0.1), t); }
    taruh(ct, [2.35, 3.6, 0.4], 0.62 * hadir(t, s3 + 0.9)); taruh(q1, [-0.4, 1.7 + goyang(t), 0.3], hadir(t, sj)); taruh(tny, [1.0, 1.7 + goyang(t, 2), 0.3], hadir(t, sj + 0.3));
    kamBiasa(c, t, K);
    O.lencana('Racun atau mampu?', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Lihat kata di sekitarnya', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Attention = perhatian', LX, LY, hadir(t, s2 + 0.5, s3 - 0.1)); O.lencana('Makin lengkap, makin jelas', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 4. bersama ----------
function bersama(K) {
  const scene = panggung({ atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f79f78', lantai: '#f8dac9' });
  const orang = tokoh(), B = ai(), G = batang('Bahasa situs web di dunia', [['Inggris', 0.493, '49,3%', BIRU], ['Indonesia', 0.01, '1,0%', MERAH]], 'W3Techs, Desember 2025', 5.0);
  const dasar = grup(kotak(4.9, 0.8, 1.2, UNGU, [0, 0, 0], 0.12), taruh(papan(4.4, 0.6, [['PEMAHAMAN BERSAMA', 0.38, '#ffffff']], { warna: UNGU, tebal: 0.04, r: 0.02 }), [0, 0, 0.6])), tiang = [['Inggris', BIRU, 1.7], ['Indonesia', MERAH, 1.0], ['Mandarin', TOSKA, 1.35]].map(([q, w, h]) => grup(kotak(1.3, h, 0.9, w, [0, h / 2, 0], 0.1), taruh(label(q, 1.5, TINTA, 0.28), [0, h + 0.3, 0.2])));
  const L = kaca(), masuk = [['small', BIRU], ['petit', JINGGA], ['xiǎo', TOSKA]].map(([q, w]) => balok(q, w, 0.42, '#ffffff')), keluarK = [['large', BIRU], ['grand', JINGGA], ['dà', TOSKA]].map(([q, w]) => balok(q, w, 0.42, '#ffffff')), nm = ['Inggris', 'Prancis', 'Mandarin'].map((q) => label(q, 1.5, '#ffffff', 0.26, ABU)), inti = [konsep('KECIL', '#ffb648'), konsep('LAWAN', '#ff8fb8'), konsep('BESAR', '#7fe06a')];
  const kab = [0, 1, 2].flatMap((i) => [pipa([[-1.55, 4.05 - i * 1.05, 0], [-0.9, 3.5 - i * 0.5, 0], [-0.55, 3.0, 0]], 0.05, '#ffffff', 30), pipa([[2.65, 3.0, 0], [3.0, 3.5 - i * 0.5, 0], [3.6, 4.05 - i * 1.05, 0]], 0.05, '#ffffff', 30)]);
  const bk = grup(buku(BIRU), taruh(label('Inggris', 1.0, TINTA, 0.2), [0, -0.12, 0.14])), jb = pesan('Jawaban bahasa Indonesia', 1, 4.2, 0.33);
  scene.add(orang, B, G, dasar, ...tiang, L, ...masuk, ...keluarK, ...nm, ...inti, ...kab, bk, jb);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), kr = K.W(1, 'Karena') - 0.1, mr = K.W(2, 'Mereka') - 0.1, bh = ['Inggris', 'Prancis', 'Mandarin'].map((q, i) => (i ? K.W(2, q) - 0.1 : K.W(2, 'Mereka') + 0.6)), it = K.W(3, 'bagian') - 0.1, ak = K.W(3, 'Baru') - 0.1, lain = K.W(4, 'bisa') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t < s1 ? 0.5 : 0, senyum: t > s4 });
    taruh(G, [0.75, garis(2.65, t), 0], 1.05 * hadir(t, K.mulai + 0.1, s1)); G.userData.layar(+halus(maju(t, K.S(0) + 0.3, 1.2)).toFixed(2));
    taruh(dasar, [0.5, 0.95, 0.2], 1.0 * hadir(t, kr, s2)); tiang.forEach((o, i) => taruh(o, [-1.15 + i * 1.65, 1.35, 0.2], hadir(t, kr + 0.4 + i * 0.25, s2)));
    const dl = t > mr; taruh(B, [t < s2 ? (t < kr ? 1.2 : 4.35) : t < s3 ? campur(1.1, 3.7, halus(maju(t, mr - 0.2, 0.6))) : 1.7, 0, t < kr ? 0 : 0.2], t < s2 ? (t < kr ? 1.1 * hadir(t, s1, kr) : 0.75 * hadir(t, kr)) : t < s3 ? 0.95 * hadir(t, s2, s3) : 0.86 * hadir(t, s4), -0.2); B.userData.atur(t, { kiri: 'jelas', kanan: t > s4 && t > lain ? 'samping' : t < s2 ? 'atas' : 'turun', lihat: [-0.6, 0.1], cemas: t > s2 && t < mr ? 1 : 0, ucap: (t > s1 && t < kr) || t > lain });
    taruh(L, [campur(-0.6, 1.15, halus(maju(t, s2 + 0.3, 1.0))), 2.75 + Math.sin(t * 2) * 0.1, 1.5], 1.15 * hadir(t, s2 + 0.1, mr));
    masuk.forEach((o, i) => { const m = halus(maju(t, s3 - 0.2, 0.6)); taruh(o, [campur(0.4, -2.0, m), 4.05 - i * 1.05 + goyang(t, i), 0.3], campur(1.2, 0.85, m) * hadir(t, bh[i], s4)); taruh(nm[i], [-1.5 + 0.1, 4.05 - i * 1.05, 0.2], hadir(t, bh[i] + 0.05, s3 - 0.1)); });
    kab.forEach((o, i) => { o.visible = t > (i % 2 ? ak : it) && t < s4; }); inti.forEach((o, i) => { taruh(o, [-0.35 + i * 1.4, 3.0 + goyang(t, i), 0.2], hadir(t, s3 + 0.1 + i * 0.1, s4)); o.userData.nyala(halus(maju(t, it + 0.2 + i * 0.45, 0.4))); });
    keluarK.forEach((o, i) => taruh(o, [4.2, 4.05 - i * 1.05 + goyang(t, i + 3), 0.3], 0.85 * hadir(t, ak + 0.3 + i * 0.25, s4)));
    const m = halus(maju(t, lain - 1.2, 0.8)); taruh(bk, [campur(-1.2, 1.4, m), 2.5 + Math.sin(m * Math.PI) * 0.9, 0.9], 1.6 * hadir(t, s4) * (1 - 0.999 * halus(maju(t, lain - 0.5, 0.3))), 0.15); taruh(jb, [1.3, 4.35 + goyang(t), 0.5], hadir(t, lain));
    kamBiasa(c, t, K);
    O.gelembung('Halo, apa kabar?', B, [0, 4.35, 0], hadir(t, s1 + 0.2, kr - 0.1));
    O.lencana('Bahannya jauh lebih sedikit', LX, LY, hadir(t, K.S(0) + 1.4, s1 - 0.1)); O.lencana('Dipakai bersama', LX, LY, hadir(t, kr + 0.2, s2 - 0.1)); O.lencana('Lawan kata "kecil"?', LX, LY, hadir(t, mr, s3 - 0.1)); O.lencana('Intinya sama', LX, LY, hadir(t, it, ak - 0.1)); O.lencana('Bahasanya baru di akhir', LX, LY, hadir(t, ak, s4 - 0.1)); O.lencana('Satu ilmu, banyak bahasa', LX, LY, hadir(t, s4 + 0.2));
  } };
}

// ---------- 5. daerah ----------
function daerah(K) {
  const scene = panggung({ atas: '#9fe3e6', bawah: '#e2f8f8', tirai: '#6fcdd2', lantai: '#c3eeee' });
  const orang = tokoh(), B = ai(), J = papan(2.5, 1.5, [['±700', 0.7, MERAH], ['bahasa', 0.36, TINTA]]), S = [['Sugeng enjing', '#ffd9a8'], ['Wilujeng enjing', '#d5f5e4'], ['Horas!', '#ffd3e2'], ['Om Swastiastu', '#e6dcff'], ['Salamaik pagi', '#c9e6ff']].map(([q, w]) => balok(q, w, 0.33)), G = batang('Kemampuan AI', [['Bahasa Indonesia', 0.86, '', '#2fbf7f'], ['Bahasa daerah', 0.5, '', '#ef9a2d']], 'Ilustrasi; besar selisihnya beda-beda tiap tugas', 5.0), kartu = [['NGOKO', 'santai', 'Aku mangan', HIJAU], ['KRAMA', 'halus', 'Kula nedha', JINGGA]].map(([a, b, q, w]) => grup(papan(2.6, 2.6, [[a, 0.5, w], [b, 0.32, ABU], [q, 0.42, TINTA]]))), ct = centang(), tn = label('?', 0.9, MERAH, 0.52), M = mertuaku(), und = papan(2.3, 2.9, [['UNDANGAN', 0.36, MERAH], ['basa krama', 0.3, ABU], ['...?', 0.5, TINTA]]);
  scene.add(orang, B, J, ...S, G, ...kartu, ct, tn, M, und);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), bn = K.W(0, 'Banyak') - 0.1, hs = K.W(1, 'Hasil') - 0.1, ng = K.W(2, 'ngoko') - 0.1, kr = K.W(2, 'krama') - 0.2, mt = K.W(3, 'calon') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    taruh(J, [1.1, 2.7 + goyang(t), 0.1], 1.1 * hadir(t, K.mulai + 0.1, s1)); const P = [[-0.75, 4.35], [3.0, 4.3], [-1.5, 1.7], [3.7, 1.75], [0.95, 1.02]]; S.forEach((o, i) => taruh(o, [P[i][0], P[i][1] + goyang(t, i, 0.07), 0.4], hadir(t, K.S(0) + 0.3 + i * 0.22, s1) * (1 - 0.18 * halus(maju(t, bn, 0.5)))));
    taruh(G, [0.4, garis(2.65, t), 0], 0.98 * hadir(t, s1, s2)); G.userData.layar(+halus(maju(t, hs, 1.2)).toFixed(2));
    taruh(B, [t < s3 ? 4.35 : -0.4, 0, 0.3], t < s2 ? 0.74 * hadir(t, s1 + 0.1, s2) : 0.82 * hadir(t, s3), t < s3 ? -0.35 : 0.1); B.userData.atur(t, { kiri: t < s3 ? 'jelas' : 'turun', kanan: t > s3 ? 'jelas' : 'turun', lihat: [t < s3 ? -0.7 : 0.6, 0.1], cemas: t > s3 ? 1 : 0 });
    kartu.forEach((o, i) => taruh(o, [-0.6 + i * 3.2, garis(2.6, t, i), 0.1], 1.1 * hadir(t, [ng, kr][i], s3))); taruh(ct, [0.5, 1.4, 0.5], 0.6 * hadir(t, ng + 0.7, s3)); taruh(tn, [3.8, 1.4, 0.5], hadir(t, kr + 0.7, s3));
    taruh(und, [2.0, garis(2.3, t), 0.4], 0.88 * hadir(t, s3 + 0.3)); taruh(M, [4.3, 0, 0.2], 0.9 * hadir(t, mt), -0.35); M.userData.atur(t, { kiri: 'pinggang', kanan: 'pinggang', lihat: [-0.7, 0], kejut: 0.5 });
    kamBiasa(c, t, K);
    O.lencana('Sedikit tulisannya', LX, LY, hadir(t, bn, s1 - 0.1)); O.lencana('Diuji pada 20 bahasa', LX, LY, hadir(t, s1 + 0.2, hs - 0.1)); O.lencana('Bahasa daerah tertinggal', LX, LY, hadir(t, hs + 0.2, s2 - 0.1)); O.lencana('Yang santai lebih dikuasai', LX, LY, hadir(t, ng, s3 - 0.1)); O.lencana('Mertua bisa mengernyit', LX, LY, hadir(t, mt));
  } };
}

// ---------- 6. paham ----------
function paham(K) {
  const scene = panggung({ atas: '#ffb9d2', bawah: '#fff0f5', tirai: '#f58fb4', lantai: '#fad5e2' });
  const orang = tokoh(), B = ai(), A1 = tokoh({ jaket: '#2fbf7f', rambut: '#22232e', rambut2: '#3a3c4d', kumis: false, panjang: true }), A2 = temanku(), C = cabai(), F = [0, 1, 2].map(api), D = ['pedas', 'pedas', 'pedas'].map((q, i) => balok(q, ['#ffd3c9', '#ffb0a6', '#ffe3c9'][i], 0.4)), jam = papan(1.9, 1.1, [['+2 JAM', 0.46, '#ffffff']], { warna: MERAH });
  scene.add(orang, B, A1, A2, C, ...F, ...D, jam);
  const s1 = K.S(1), s2 = K.S(2), ah = K.W(0, 'Para') - 0.1, tp = K.W(1, 'tapi') - 0.1, bg = K.W(2, 'Bagus') - 0.1, tl = K.W(2, 'telat') - 0.1, itu = K.W(2, 'Itu pujian') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t < ah || t > itu ? 'pikir' : 'tunjuk' });
    taruh(B, [t < s1 ? 1.3 : t < s2 ? 1.6 : 0.4, 0, 0], (t < s1 ? 0.9 : 1.05) * hadir(t, K.mulai + 0.1), t > s2 ? 0.15 : 0); B.userData.atur(t, { kiri: t > s2 ? 'turun' : 'jelas', kanan: t > itu - 0.4 ? 'atas' : 'jelas', lihat: [t < s1 ? Math.sin(t * 2) : t > s2 ? 0.6 : -0.4, 0.1], ucap: t > tl + 0.8 && t < itu + 1 });
    taruh(A1, [-1.35, 0, 0.1], 0.82 * hadir(t, ah, s1), 0.3); A1.userData.atur(t, { kanan: 'jelas', kiri: 'turun', lihat: [0.6, 0], ucap: t < s1, bicara: 0.4 });
    taruh(A2, t < s1 ? [4.1, 0, 0.1] : [3.9, 0, 0.2], t < s1 ? 0.82 * hadir(t, ah + 0.4, s1) : 0.95 * hadir(t, s2), -0.3); A2.userData.atur(t, { kiri: t < s1 ? 'jelas' : 'pinggang', kanan: t < s1 ? 'turun' : 'pinggang', lihat: [-0.6, 0], bicara: t > bg && t < itu ? O.bicara : 0.1, ucap: t > bg && t < itu, kejut: t < s1 ? 0 : 0.6 });
    D.forEach((o, i) => taruh(o, [[3.6, 3.95, 3.5][i], 3.95 - i * 1.0 + goyang(t, i), 0.3], hadir(t, s1 + 0.4 + i * 0.3, s2))); taruh(C, [-0.75, 1.75 + goyang(t), 0.6], 1.15 * hadir(t, s1 + 0.1, s2), 0.2); C.userData.atur(t); F.forEach((o, i) => taruh(o, [-1.4 + i * 0.65, 3.4 + (i % 2) * 0.35 + Math.sin(t * 7 + i * 2) * 0.05, 0.4], (0.8 + 0.1 * Math.sin(t * 11 + i)) * hadir(t, s1 + 0.5 + i * 0.15, s2)));
    taruh(jam, [2.25, 1.35 + goyang(t), 0.6], hadir(t, tl, 1e9));
    kamBiasa(c, t, K);
    O.gelembung('Dia paham!', A1, [0.1, 4.75, 0], hadir(t, ah + 0.2, s1 - 0.1)); O.gelembung('Itu cuma pola!', A2, [0, 4.75, 0], t < s1 ? hadir(t, ah + 0.7, s1 - 0.1) : 0);
    O.gelembung('Bagus banget, ya!', A2, [-0.2, 4.75, 0], t > s2 ? hadir(t, bg) : 0); O.gelembung(t < s2 ? 'Rasanya kayak apa, ya?' : 'Makasih, lho!', B, [0, 4.35, 0], t < s2 ? hadir(t, tp, s2 - 0.1) : hadir(t, tl + 0.8));
    O.lencana('Masih diperdebatkan', LX, LY, hadir(t, ah + 0.2, s1 - 0.1)); O.lencana('Tahu katanya, bukan rasanya', LX, LY, hadir(t, tp, s2 - 0.1)); O.lencana('Pujian atau sindiran?', LX, LY, hadir(t, itu));
  } };
}

// ---------- 7. tips ----------
function tips(K) {
  const scene = panggung({ atas: '#d3ec9a', bawah: '#f4fbe2', tirai: '#b5d96a', lantai: '#e3f2c2' });
  const orang = tokoh(), B = ai(), L1 = lembar('KONTEKS', ['Untuk: guru anakku', 'Suasana: sopan', 'Isi: izin sakit'], 4.0, JINGGA, 60), P1 = pesan('Buatkan ucapan ulang tahun', 0, 4.5, 0.34), P2 = pesan('Santai, seperti ke teman', 0, 4.5, 0.36), L3 = lembar('ARTINYA', ['otw = sedang di jalan', 'gpp = tidak apa-apa', 'nuwun = terima kasih'], 4.3, TOSKA, 60), A = temanku(), surat = lembar('SURAT PENTING', ['Salam pembuka', 'Isi surat', 'Salam penutup'], 3.4, BIRU, 58), L = kaca(), ct = centang();
  scene.add(orang, B, L1, P1, P2, L3, A, surat, L, ct);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), us = K.W(0, 'Untuk') - 0.1, ss = K.W(0, 'suasananya') - 0.1, sn = K.W(1, 'santai') - 0.1, ja = K.W(2, 'jelaskan') - 0.3, pr = K.W(3, 'ikut') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    taruh(B, [3.95, 0, 0.1], 0.88 * hadir(t, K.mulai + 0.1, s3), -0.3); B.userData.atur(t, { kiri: 'jelas', kanan: t > sn + 1 && t < s2 ? 'atas' : 'turun', lihat: [-0.7, 0.2], ucap: t > sn + 1 && t < s2 });
    taruh(L1, [0.3, garis(2.6, t), 0], 1.05 * hadir(t, K.mulai + 0.2, s1)); L1.userData.layar([t < us ? 0 : t < ss ? 1 : t < ss + 0.8 ? 2 : 3]);
    taruh(P1, [0.1, 3.7 + goyang(t), 0.3], hadir(t, s1 + 0.1, s2)); taruh(P2, [0.1, 2.35 + goyang(t, 1), 0.3], 1.05 * hadir(t, sn, s2));
    taruh(L3, [0.2, garis(2.6, t), 0], 1.02 * hadir(t, s2, s3)); L3.userData.layar([Math.max(0, Math.min(3, 1 + Math.floor((t - s2 - 0.8) * 1.3)))]);
    taruh(surat, [0.4, garis(2.6, t), 0], 1.08 * hadir(t, s3)); surat.userData.layar([3]); taruh(A, [3.75, 0, 0.2], 0.95 * hadir(t, s3 + 0.2), -0.3); A.userData.atur(t, { kiri: 'jelas', kanan: 'pikir', lihat: [-0.7, 0], senyum: t > pr });
    taruh(L, [0.4 + Math.sin(t * 1.5) * 0.9, 2.5 + Math.cos(t * 1.9) * 0.5, 0.7], 0.75 * hadir(t, s3 + 0.5, pr + 0.4)); taruh(ct, [2.0, 1.4, 0.5], 0.75 * hadir(t, pr + 0.5));
    kamBiasa(c, t, K);
    O.gelembung('Siap, bestie!', B, [0, 4.35, 0], hadir(t, sn + 1, s2 - 0.1));
    O.lencana('1. Beri konteks', LX, LY, hadir(t, K.S(0) + 0.2, s1 - 0.1)); O.lencana('2. Sebutkan gayanya', LX, LY, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('3. Jelaskan istilahnya', LX, LY, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('Yang penting, cek ke orangnya', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 8. penutup ----------
function penutup(K) {
  const scene = panggung(LATAR.ungu);
  const orang = tokoh(), B = ai(), U = ular(), Q = kalimat([['Bisa', UBISA, '#ffffff'], ['ular', '#b9e8bd'], ['bisa', JINGGA, '#ffffff'], ['mematikan', '#ffd3c9']], 0.44), kamus = grup(kotak(2.0, 2.6, 0.6, '#3f6fc4', [0, 0, 0], 0.08), kotak(1.86, 2.44, 0.5, '#fffaf0', [0.1, 0, 0], 0.04), taruh(label('KAMUS', 1.7, TINTA, 0.42), [0, 0.8, 0.32])), X = silang(), D = [['anu', BIRU], ['baper', JINGGA], ['gemas', HIJAU]].map(([q, w]) => label(q, 2.4, w, 0.5));
  kamus.children[1].scale.x = 1; scene.add(orang, B, U, Q, kamus, X, ...D);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tq = [0, 0.6, 1.2].map((v) => s2 + 0.4 + v), akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5));
    taruh(orang, [campur(-4.3, -3.6, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    Q.userData.atur(0.55, 4.35, 0.2, (i) => hadir(t, K.mulai + 0.2 + i * 0.12, s1), t);
    taruh(U, [campur(0.5, 0.8, z), 0.1, 0.4], campur(1.15, 0.8, z) * (hadir(t, K.mulai + 0.2, s1) + hadir(t, s3 - 0.05)), -0.05); U.userData.atur(t, [0, 0.1]);
    taruh(kamus, [0.6, garis(2.5, t), 0.1], 1.15 * hadir(t, s1, s2), -0.15); taruh(X, [0.65, 1.95, 1.0], 1.15 * hadir(t, s1 + 0.6, s2));
    D.forEach((o, i) => { taruh(o, [0.5, 3.95 - i * 1.2 + goyang(t, i, 0.06), 0.6], hadir(t, tq[i], s3 - 0.05)); o.rotation.z = goyang(t, i, 0.03); });
    taruh(B, [campur(3.95, 3.1, z), 0, 0], campur(0.9, 0.7, z) * hadir(t, K.mulai + 0.1), -0.25); B.userData.atur(t, { kiri: 'jelas', kanan: d ? 'atas' : 'turun', lihat: [d ? 0 : -0.6, 0.1], cemas: t > s2 && !d ? 1 : 0 });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.gelembung('Maksudnya apa, ya?', B, [-0.2, 4.45, 0], hadir(t, s2 + 0.8, s3 - 0.1));
    O.lencana('Pola + kata di sekitarnya', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Bukan hafalan kamus', LX, LY, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Kata paling susah?', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#ecfbf2', tirai: '#79d79d', lantai: '#c8f0d7' });
  const orang = tokoh(), B = ai(), U = ular(), Q = kalimat([['bisa', UBISA, '#ffffff'], ['ular', PUCAT], ['bisa', JINGGA, '#ffffff']], 0.46); scene.add(orang, B, U, Q);
  taruh(orang, [-4.0, -0.98, 0.4], 1.08, 0.25); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(B, [3.8, -0.75, 0.2], 0.95, -0.25); B.userData.atur(0.5, { kiri: 'jelas', kanan: 'atas', lihat: [-0.6, 0] }); taruh(U, [0.5, -0.45, 0.5], 0.8, -0.1); U.userData.atur(1.5, [0.4, 0]); Q.userData.atur(0.5, 2.3, 0.2, () => 1, 0);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['KOK AI PAHAM', 'BAHASA KITA?'], 'PADAHAL TIDAK PERNAH SEKOLAH'); } };
}

export const BAB = { pembuka, baca, peta, arti, bersama, daerah, paham, tips, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], baca: ['#a9d3f5', '#134a7c'], peta: ['#a4ecbf', '#14603a'], arti: ['#ffdf8f', '#7a4a00'], bersama: ['#ffc3a6', '#8a3300'], daerah: ['#9fe3e6', '#0f5a60'], paham: ['#ffb9d2', '#8f1f4b'], tips: ['#d3ec9a', '#4a6410'], penutup: ['#c9c0fb', '#43259b'] };
