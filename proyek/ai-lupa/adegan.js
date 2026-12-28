// Sembilan bab "Kenapa AI bisa lupa isi obrolan?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, acak, bahan, bola, buku, campur, centang, cincin, grup, hadir, halus, jepit, kanvas, keluar, kotak, kotakBulat, kunci, layar,
  maju, panggung, papan, silang, tabung, taruh, tokoh, tulis, wajah,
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

// ---------- properti ----------
const temanku = () => tokoh({ jaket: '#ef9a2d', rambut: '#22232e', rambut2: '#3a3c4d', kumis: false, kacamata: false });
const meja = (w = 3.8) => grup(kotak(w, 0.16, 1.9, '#e9b87f', [0, 1.0, 0], 0.05), ...[-1, 1].map((s) => kotak(0.2, 1.0, 1.4, '#b4753f', [s * (w / 2 - 0.3), 0.5, 0], 0.05)));
/** Si kacang: kulit kacang bermata yang gampang terlupakan. */
function kacang() {
  const w = wajah(0.18, 0.09, 0.45, 1.24), M = '#d9a463';
  const g = grup(bola(0.56, M, [0, 0.46, 0]), tabung(0.42, 0.46, 0.5, M, [0, 0.9, 0]), bola(0.47, M, [0, 1.22, 0]), ...[[-0.25, 0.6], [0.2, 0.75], [-0.4, 0.3], [0.36, 0.35], [0.02, 0.4]].map(([x, y]) => bola(0.05, '#b57f42', [x, y, 0.42], 10)), w);
  g.userData.atur = (t, lihat, cemas) => w.userData.atur(t, lihat, cemas); g.userData.atur(0); return g;
}
/** Sepiring gado-gado dengan saus kacang. */
function gado() {
  const uap = [0, 1, 2].map(() => bola(0.13, bahan('#ffffff', { transparent: true, opacity: 0.6 }), [0, 0, 0], 12));
  const g = grup(tabung(1.25, 0.85, 0.24, '#ffffff', [0, 0.12, 0], 40), tabung(0.95, 0.95, 0.1, '#e9eefb', [0, 0.23, 0], 36), ...[[-0.5, 0.1, '#7cc35a'], [0.45, -0.25, '#9fd37a'], [0.1, 0.45, '#5aa845']].map(([x, z, c]) => bola(0.36, c, [x, 0.38, z], 14)), kotak(0.42, 0.34, 0.42, '#f4d9a0', [-0.1, 0.46, -0.3], 0.06), kotak(0.4, 0.32, 0.4, '#f4d9a0', [0.55, 0.42, 0.25], 0.06), bola(0.27, '#ffffff', [-0.5, 0.5, 0.42], 16), bola(0.14, '#ffb648', [-0.5, 0.58, 0.58], 12), bola(0.5, '#b8702e', [0.08, 0.52, 0.1], 18), bola(0.3, '#b8702e', [0.42, 0.42, 0.52], 14), ...uap);
  g.userData.atur = (t) => uap.forEach((o, i) => { const k = (t * 0.45 + i / 3) % 1; taruh(o, [Math.sin(k * 6 + i) * 0.2, 0.9 + k * 0.9, 0], 1 - k); }); g.userData.atur(0); return g;
}
/** Pesan obrolan 3D: jingga dari kamu, biru muda dari AI. */
const pesan = (teks, dariAI, w = 3.3, u = 0.32) => grup(papan(w, 0.66, [[teks, u, dariAI ? '#134a7c' : '#ffffff']], { warna: dariAI ? '#d9e8ff' : '#d9661f', tebal: 0.22, r: 0.16 }), kotak(0.2, 0.2, 0.18, dariAI ? '#d9e8ff' : '#d9661f', [dariAI ? -w / 2 + 0.25 : w / 2 - 0.25, -0.34, 0], 0.05));
const OBROLAN = [['Aku alergi kacang', 0], ['Oke, aku catat!', 1], ['Bantu bikin pesta, ya', 0], ['Siap! Tamunya berapa?', 1], ['Sepuluh orang', 0], ['Mau tema apa?', 1], ['Tema kebun', 0], ['Menunya apa, ya?', 0]];
const obrolan = (n, w) => OBROLAN.slice(0, n).map(([q, a]) => pesan(q, a, w));
/** Bingkai jendela konteks dengan kusen dan papan nama. */
function jendela(w = 4.2, h = 3.3) {
  const K = '#6b4fd0', g = grup(kotak(w + 0.4, 0.24, 0.5, K, [0, h / 2, 0], 0.08), kotak(w + 0.7, 0.28, 0.7, K, [0, -h / 2, 0.05], 0.08), kotak(0.24, h, 0.5, K, [-w / 2 - 0.05, 0, 0], 0.08), kotak(0.24, h, 0.5, K, [w / 2 + 0.05, 0, 0], 0.08));
  const l = layarPolos(w, h, '#ffffff', 0.55); l.position.z = -0.24; g.add(l); return g;
}
function layarPolos(w, h, warna, opacity) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: warna, transparent: true, opacity })); return m; }
/** Tumpukan kertas; atur(n) menampilkan n lembar pertama. */
function tumpuk(n = 24) { const k = Array.from({ length: n }, (_, i) => { const o = kotak(1.9, 0.11, 1.35, i % 4 === 3 ? '#cfe0ff' : '#ffffff', [(acak(i) - 0.5) * 0.14, 0.06 + i * 0.12, (acak(i + 30) - 0.5) * 0.1], 0.02); o.rotation.y = (acak(i + 60) - 0.5) * 0.14; return o; }), g = grup(...k); g.userData.atur = (q) => k.forEach((o, i) => (o.visible = i < q)); g.userData.tinggi = (q) => 0.12 * Math.min(n, Math.max(0, Math.floor(q))); return g; }
/** Lembar catatan bergaris. Keadaan: jumlah baris yang tampil; coret = nomor baris yang hilang. */
const lembar = (judul, isi, w = 3.6, warna = JINGGA, u = 58) => papanUbah(w, 0.85 + isi.length * 0.62, (x, a, b, [n, coret = -1]) => {
  kotakBulat(x, 0, 0, a, 136, 24, warna); tulis(x, judul, a / 2, 72, 66, '#ffffff', 'center', 900, a - 50);
  isi.forEach((q, i) => { const y = 196 + i * 124; kotakBulat(x, 36, y + 52, a - 72, 4, 2, '#dfe5f3'); if (i >= n) return; if (i === coret) { x.setLineDash([14, 12]); x.lineWidth = 5; x.strokeStyle = MERAH; x.beginPath(); x.roundRect(36, y - 44, a - 72, 86, 16); x.stroke(); x.setLineDash([]); tulis(x, '(hilang)', a / 2, y + 2, u, MERAH, 'center', 900); return; } x.beginPath(); x.arc(62, y, 12, 0, 7); x.fillStyle = warna; x.fill(); tulis(x, q, 96, y + 2, u, TINTA, 'left', 900, a - 130); });
}, [isi.length]);
/** Kalimat yang dipotong menjadi token. Keadaan: 0..1 seberapa renggang potongannya. */
const TOKEN = [['Aku', '#ffd9a8'], ['al', '#c9e6ff'], ['ergi', '#d5f5e4'], ['kac', '#e6dcff'], ['ang', '#ffd3e2']];
const potong = () => TOKEN.map(([q, c]) => papan([1.15, 0.72, 1.1, 1.0, 1.05][TOKEN.findIndex((o) => o[0] === q)], 0.95, [[q, 0.48, TINTA]], { warna: c, tebal: 0.3 }));
/** Grafik ilustrasi: awal dan akhir tinggi, tengah rendah. Keadaan: [tumbuh 0..1, sorot tengah]. */
const lengkung = () => papanUbah(5.0, 3.5, (x, w, h, [k, s]) => {
  tulis(x, 'Informasi yang terpakai (ilustrasi)', w / 2, 56, 50, ABU, 'center', 800, w - 60);
  [0.95, 0.74, 0.52, 0.42, 0.5, 0.7, 0.9].forEach((v, i) => { const t = 410 * v * keluar(jepit(k * 2 - i * 0.14)), m = i > 1 && i < 5; if (t > 6) kotakBulat(x, 62 + i * 128, 540 - t, 104, t, 18, m ? (s ? '#e2574c' : '#ffb0a6') : '#2fbf7f'); });
  kotakBulat(x, 44, 546, w - 88, 8, 4, TINTA); [['AWAL', 178, HIJAU], ['TENGAH', w / 2, MERAH], ['AKHIR', w - 178, HIJAU]].forEach(([q, a, c]) => tulis(x, q, a, 614, 62, c));
}, [0, 0]);
/** Buku catatan besar yang terbuka. */
function bukuBesar() { const g = grup(kotak(3.5, 2.5, 0.2, '#8a5a2b', [0, 0, -0.08], 0.1), ...[-1, 1].map((s) => { const h = grup(kotak(1.62, 2.3, 0.16, '#fffaf0', [0, 0, 0], 0.05)); for (let i = 0; i < 6; i++) h.add(kotak(acak(i + s * 9) * 0.4 + 0.8, 0.09, 0.03, i % 2 ? '#8fb4ee' : '#f2a878', [-0.05, 0.85 - i * 0.33, 0.1], 0.02)); h.position.set(s * 0.83, 0, 0.08); h.rotation.y = -s * 0.12; return h; })); return g; }
function balon(warna) { return grup(bola(0.42, warna, [0, 0, 0]), kotak(0.03, 1.5, 0.03, '#ffffff', [0, -1.15, 0], 0.01)); }
const zzz = () => ['Z', 'z', 'z'].map((q, i) => papan(0.7, 0.7, [[q, 0.55 - i * 0.08, '#ffffff']], { warna: ['#6b4fd0', '#8a72e0', '#a99be8'][i], tebal: 0.16 }));
const UNGU_LATAR = { atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' };

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), B = ai(), P = pesan('Aku alergi kacang', 0, 4.2, 0.42), J = pesan('Coba gado-gado saus kacang!', 1, 5.0, 0.36), G = gado(), M = meja(2.6), N = kacang();
  scene.add(orang, B, P, J, G, M, N);
  const s1 = K.S(1), s2 = K.S(2), gd = K.W(1, 'menyarankan') - 0.1, lh = K.W(1, 'Lho') - 0.1, judul = K.E(2) + 0.1;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul - 0.2, 0.5));
    taruh(orang, [-4.2, 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: t > lh && t < s2 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t > lh && t < s2 ? 1 : 0, senyum: t < s1 || t > s2 });
    taruh(B, [campur(3.3, 2.4, j), 0, 0], campur(1.0, 0.5, j), -0.25 * (1 - j)); B.userData.atur(t, { kiri: t > gd && t < s2 ? 'samping' : 'jelas', kanan: t > s2 ? 'atas' : 'turun', lihat: [-0.5, 0], ucap: t > gd && t < lh, cemas: t > s2 ? 1 : 0 });
    taruh(P, [-0.4, 3.9 + goyang(t), 0.3], hadir(t, 0.05, gd)); taruh(N, [campur(-0.5, 0.7, j), 0, 0.6], 1.25 * hadir(t, 0.3, s1) + campur(1.15, 0.85, j) * hadir(t, s2), Math.sin(t * 2) * 0.2); N.userData.atur(t, [0.5, 0], t > s2 ? 1 : 0);
    taruh(J, [0.55, 4.35 + goyang(t), 0.2], hadir(t, gd, s2)); taruh(M, [-0.2, 0, 0.5], hadir(t, s1, s2)); taruh(G, [-0.2, 1.08, 0.5], 1.0 * hadir(t, gd, s2)); G.userData.atur(t);
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
    if (t > judul) O.judulBesar(['Kenapa AI bisa', 'lupa obrolan?'], 'PADAHAL SUDAH KAMU BILANG', 1190, 330, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. kosong ----------
function kosong(K) {
  const scene = panggung({ atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' });
  const orang = tokoh(), B = ai(), P = [pesan('Pesan 1', 0, 1.9, 0.38), pesan('Pesan 2', 0, 1.9, 0.38)], X = silang(), Z = zzz(), kepala = papanUbah(2.7, 1.8, (x, w, h, k) => { tulis(x, 'INGATAN', w / 2, 66, 60, ABU); kotakBulat(x, 40, 120, w - 80, 190, 24, '#e4e9f5'); tulis(x, k ? 'kosong' : 'obrolan tadi', w / 2, 218, 70, k ? MERAH : BIRU); }, 0), trik = grup(tabung(0.75, 0.75, 1.15, TINTA, [0, 0.6, 0], 36), tabung(1.15, 1.15, 0.1, TINTA, [0, 0.05, 0], 36), tabung(0.77, 0.77, 0.2, '#e2574c', [0, 0.25, 0], 36)), app = label('APLIKASI', 2.5, HIJAU, 0.44), bin = [KUNING, '#ff8fb8', '#7fe9c0'].map((w) => bola(0.14, w, [0, 0, 0], 12));
  scene.add(orang, B, ...P, X, ...Z, kepala, trik, app, ...bin);
  const s1 = K.S(1), s2 = K.S(2), tdk = K.W(0, 'tidak') - 0.1, ks = K.W(1, 'Kosong') - 0.15, tr = K.W(2, 'aplikasinya') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > s2 && t < tr ? 'pikir' : 'tunjuk', senyum: t > tr });
    const tidur = t > s1 && t < ks - 0.5;
    taruh(B, [t < s1 ? 0.9 : 0.1, 0, 0], (t < s1 ? 0.9 : 1.05) * hadir(t, K.mulai + 0.1)); B.userData.atur(t, { kiri: 'turun', kanan: t > tr ? 'samping' : t > ks && t < s2 ? 'atas' : 'turun', lihat: [t > tr ? 0.7 : 0, tidur ? -0.5 : 0], cemas: t > ks && t < s2 ? 1 : 0, tidur });
    P.forEach((o, i) => taruh(o, [[-1.35, 3.4][i], 3.9 + goyang(t, i), 0.3], hadir(t, K.S(0) + 0.3 + i * 0.7, s1))); taruh(X, [0.95, 4.35, 0.5], 0.6 * hadir(t, tdk, s1));
    Z.forEach((o, i) => taruh(o, [1.75 + i * 0.62, 3.2 + i * 0.55 + goyang(t, i), 0.3], [1, 0.85, 0.7][i] * hadir(t, s1 + 0.2 + i * 0.25, ks - 0.5)));
    taruh(kepala, [3.2, garis(2.4, t), 0], 1.1 * hadir(t, ks - 0.5, s2)); kepala.userData.layar(+(t > ks));
    taruh(trik, [3.4, 0.3, 0.3], 1.1 * hadir(t, tr)); taruh(app, [3.4, 3.65 + goyang(t), 0.3], hadir(t, tr + 0.2)); bin.forEach((o, i) => { const k = (t * 0.6 + i / 3) % 1; taruh(o, [3.4 + Math.sin(i * 2.4) * k * 0.9, 1.7 + k * 1.3, 0.4], hadir(t, tr + 0.4) * (1 - k * 0.6)); });
    kamBiasa(c, t, K);
    O.gelembung('Halo, kita pernah ngobrol?', B, [0.2, 4.35, 0], hadir(t, ks, s2 - 0.1));
    O.lencana('Pesan baru, mulai dari nol', LX, LY, hadir(t, tdk, s1 - 0.1)); O.lencana('Kok bisa nyambung?', LX, LY, hadir(t, s2 + 0.1, tr - 0.1)); O.lencana('Triknya di aplikasi', LX, LY, hadir(t, tr));
  } };
}

// ---------- 2. ulang ----------
function ulang(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e6faee', tirai: '#79d79d', lantai: '#c8f0d7' });
  const orang = tokoh(), B = ai(), P = obrolan(3, 3.5), app = label('APLIKASI', 2.2, HIJAU, 0.38), sorot = kotak(3.8, 0.84, 0.1, KUNING, [0, 0, 0], 0.18), J = pesan('Ini jawabanku!', 1, 2.8, 0.36), A = temanku(), Q = bukuBesar(), S = tumpuk(24), n = papanUbah(2.5, 1.5, (x, w, h, q) => { tulis(x, `Pesan ke-${q}`, w / 2, 150, 84, BIRU, 'center', 900, w - 40); }, 1);
  scene.add(orang, B, ...P, app, sorot, J, A, Q, S, n);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), sb = K.W(0, 'menyertakan') - 0.1, b = [s1 + 0.1, K.W(1, 'kedua') - 0.1, K.W(1, 'ketiga') - 0.1], jw = K.W(1, 'Baru') + 0.3, ct = K.W(2, 'buku') - 0.3;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    P.forEach((o, i) => { const a = i === 2 ? K.S(0) + 0.1 : sb + (1 - i) * 0.3; taruh(o, [-0.3, garis(3.95 - i * 0.98, t, i), 0.2], hadir(t, a, s2)); });
    taruh(app, [-0.3, 0.85, 0.4], hadir(t, sb - 0.2, s1));
    const i = b.findLastIndex((v) => t > v); taruh(sorot, [-0.3, 3.93 - Math.max(0, i) * 0.98, 0.0], 1.03 * hadir(t, b[0], jw));
    taruh(B, [3.35, 0, 0], (t < s2 ? hadir(t, K.mulai + 0.1, s2) : 0.95 * hadir(t, s3)), -0.3); B.userData.atur(t, { kiri: 'jelas', kanan: t > jw && t < s2 ? 'atas' : 'turun', lihat: [-0.8, t > s1 && t < jw ? 0.8 - Math.max(0, i) * 0.4 : t > s3 ? 0.5 : 0], ucap: t > jw && t < s2, cemas: t > s3 + 2.2 ? 1 : 0 });
    taruh(J, [2.75, 4.35 + goyang(t), 0.5], hadir(t, jw, s2));
    taruh(A, [3.0, 0, -0.1], 0.92 * hadir(t, s2, s3), -0.2); A.userData.atur(t, { kiri: 'jelas', kanan: t < ct ? 'pikir' : 'jelas', lihat: [-0.7, -0.3], senyum: t > ct }); taruh(Q, [0.25, garis(2.5, t), 0.3], 1.05 * hadir(t, ct, s3), 0.12);
    const q = 2 + 22 * jepit((t - s3 - 0.2) / 3.4); taruh(S, [0.5, 0.1, 0.3], 0.95 * hadir(t, s3), 0.1); S.userData.atur(q); taruh(n, [0.5, 0.85 + 0.95 * S.userData.tinggi(q) + goyang(t), 0.3], 0.85 * hadir(t, s3 + 0.1)); n.userData.layar(Math.floor(q));
    kamBiasa(c, t, K);
    O.lencana('Obrolan lama ikut dikirim', LX, LY, hadir(t, sb, s1 - 0.1)); O.lencana('Baca dari atas, baru jawab', LX, LY, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('Ingatannya ada di catatan', LX, LY, hadir(t, ct, s3 - 0.1)); O.lencana('Makin panjang, makin tebal', LX, LY, hadir(t, s3 + 0.3));
  } };
}

// ---------- 3. jendela ----------
function jendelaBab(K) {
  const scene = panggung({ atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' });
  const orang = tokoh(), W = jendela(), P = obrolan(4, 3.5), nama = label('JENDELA KONTEKS', 4.1, UNGU, 0.42), T = potong(), S = tumpuk(24), A1 = papan(3.3, 1.9, [['200 ribu token', 0.42, UNGU], ['±500 halaman', 0.42, TINTA]]), A2 = label('Ada yang 1 juta token', 3.7, TOSKA, 0.35), D = ['PDF', 'DATA', 'BUKU', 'CATATAN'].map((q, i) => grup(kotak(1.7, 0.72, 0.5, ['#e2574c', '#2fbf7f', '#3f6fc4', '#ef9a2d'][i], [0, 0, 0], 0.08), taruh(papan(1.4, 0.44, [[q, 0.28, TINTA]], { tebal: 0.05, r: 0.03 }), [0, 0, 0.26]))), B = ai();
  scene.add(orang, W, ...P, nama, ...T, S, A1, A2, ...D, B);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), nm = K.W(0, 'Namanya') - 0.1, pt = K.W(1, 'potongan') - 0.2, hl = K.W(2, '500') - 0.2, jt = K.W(2, 'Ada juga') - 0.1, uj = K.W(3, 'ujungnya') - 0.2, dk = K.W(3, 'apalagi') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > dk + 1.4 ? 0.8 : 0 });
    const d = t < s1 ? hadir(t, K.mulai + 0.1, s1) : hadir(t, s3);
    taruh(W, [0.9, garis(2.35, t), 0], 1.02 * d); P.forEach((o, i) => taruh(o, [0.9, garis(3.5 - i * 0.78, t), 0.12], 0.9 * hadir(t, K.mulai + 0.3 + i * 0.12, s1))); taruh(nama, [0.9, 4.55 + goyang(t), 0.3], t < s1 ? hadir(t, nm, s1) : hadir(t, s3));
    const r = halus(maju(t, pt, 0.5)); let a = -2.51 - r * 0.36; T.forEach((o, i) => { const w = [1.15, 0.72, 1.1, 1.0, 1.05][i]; taruh(o, [1.0 + (a + w / 2) * 1.12, 2.8 + r * (i % 2 ? -0.2 : 0.2) + goyang(t, i * r), 0.3], 1.12 * hadir(t, s1 + 0.05, s2)); a += w + r * 0.18; });
    taruh(S, [-0.3, 0.1, 0.3], 1.15 * hadir(t, s2, s3), 0.15); S.userData.atur(1 + 23 * jepit((t - s2) / Math.max(1, hl - s2))); taruh(A1, [2.85, 2.15 + goyang(t), 0.3], hadir(t, hl - 0.5, s3)); taruh(A2, [2.85, 3.75 + goyang(t, 1), 0.3], hadir(t, jt, s3));
    D.forEach((o, i) => { const k = keluar(maju(t, dk + i * 0.35, 0.5)); taruh(o, [0.9 + [0.1, -0.12, 0.08, -0.05][i], campur(6.5, 1.18 + i * 0.8, k) + (i === 3 ? 0.12 : 0), 0.2], 1.12 * maju(t, dk + i * 0.35, 0.1)); o.rotation.z = i === 3 ? 0.1 : 0; });
    taruh(B, [4.35, 0, 0.5], 0.72 * hadir(t, s3 + 0.2), -0.35); B.userData.atur(t, { kiri: 'jelas', lihat: [-0.7, 0.4], cemas: t > dk + 1.2 ? 1 : 0 });
    kamBiasa(c, t, K);
    O.gelembung('Sudah mentok!', B, [-0.2, 4.7, 0], hadir(t, dk + 1.5));
    O.lencana('Context window', LX, LY, hadir(t, nm + 0.2, s1 - 0.1)); O.lencana('Token = potongan kata', LX, LY, hadir(t, pt, s2 - 0.1)); O.lencana('Kira-kira setebal buku', LX, LY, hadir(t, hl, s3 - 0.1)); O.lencana('Tetap ada ujungnya', LX, LY, hadir(t, uj));
  } };
}

// ---------- 4. penuh ----------
function penuh(K) {
  const scene = panggung({ atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f79f78', lantai: '#f8dac9' });
  const orang = tokoh(), W = jendela(), P = obrolan(7, 3.5), B = ai(), N = kacang(), R = lembar('RINGKASAN', ['Mau bikin pesta', '10 tamu, tema kebun', 'Alergi kacang'], 4.0, TOSKA, 60), bal = ['#e2574c', '#ffcf3f', '#3f6fc4'].map(balon), G = gado(), M = meja(2.4);
  scene.add(orang, W, ...P, B, N, R, ...bal, G, M);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), lp = K.W(0, 'Ada yang') - 0.1, al = K.W(1, 'alergimu') - 0.1, hm = K.W(2, 'tapi') - 0.1, ps = K.W(3, 'pesta') - 0.3, kc = K.W(3, 'lupa') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > al && t < s2 ? 0.8 : 0 });
    // Empat pesan muat di jendela; pesan baru mendorong yang paling lama keluar lewat atas.
    const g = kunci(t, [[lp, 0], [lp + 0.8, 0.4], [s1, 0.4], [s1 + 0.9, 1], [al, 1], [al + 0.8, 2]]);
    taruh(W, [0.4, garis(2.35, t), 0], 1.02 * hadir(t, K.mulai + 0.1, s2));
    P.forEach((o, i) => { const q = i - g, k = jepit(-q), m = jepit(4 - q); taruh(o, [0.4 + k * k * 3.2, 3.5 - q * 0.78 + goyang(t, 0, 0.03) + k * 0.25, 0.12 + k * 0.6], 0.9 * hadir(t, K.mulai + 0.3 + Math.min(i, 3) * 0.1, s2) * (1 - halus((k - 0.7) / 0.3)) * (q > 3 ? m : 1)); o.rotation.z = -k * 0.35; });
    taruh(N, [2.95 + 0.7 * halus(maju(t, s1, 0.8)), 0, 1.0], 0.95 * hadir(t, s1, s2) + 1.05 * hadir(t, kc)); N.userData.atur(t, [-0.6, 0.2], 1);
    if (t > s2) N.position.set(-1.3, 0, 0.7);
    taruh(R, [0.55, garis(2.5, t), 0], 1.05 * hadir(t, s2, s3)); R.userData.layar([Math.min(3, Math.floor((t - s2) * 1.6)), t > hm + 0.5 ? 2 : -1]);
    taruh(B, [t < s3 ? 4.1 : 1.3, 0, t < s3 ? -0.5 : 0], t < s3 ? 0.78 * hadir(t, s2, s3) : 1.05 * hadir(t, s3), t < s3 ? -0.35 : -0.1); B.userData.atur(t, { kiri: 'jelas', kanan: t > s3 ? 'samping' : 'turun', lihat: [-0.5, 0], ucap: t > s3 && t < kc });
    bal.forEach((o, i) => { taruh(o, [3.2 + i * 0.75, 4.1 + [0, 0.5, 0.1][i] + goyang(t, i, 0.1), -0.5], 1.1 * hadir(t, ps + i * 0.12)); }); taruh(M, [4.0, 0, 0.4], 0.9 * hadir(t, ps + 0.2)); taruh(G, [4.0, 0.98, 0.4], 0.75 * hadir(t, ps + 0.4)); G.userData.atur(t);
    kamBiasa(c, t, K);
    O.gelembung('Aku dilupakan…', N, [-0.2, 2.6, 0], hadir(t, al, s2 - 0.1) + hadir(t, kc + 0.2)); O.gelembung('Pesta kebun, ya? Siap!', B, [0, 4.35, 0], hadir(t, ps, kc));
    O.lencana('Yang lama keluar duluan', LX, LY, hadir(t, lp, s1 - 0.1)); O.lencana('Alergi? Tidak kelihatan lagi', LX, LY, hadir(t, al, s2 - 0.1)); O.lencana('Diringkas, detail bisa hilang', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Ingat garis besar, lupa detail', LX, LY, hadir(t, s3 + 0.3));
  } };
}

// ---------- 5. tengah ----------
function tengah(K) {
  const scene = panggung({ atas: '#9fe3e6', bawah: '#e2f8f8', tirai: '#6fcdd2', lantai: '#c3eeee' });
  const orang = tokoh(), B = ai(), N = kacang(), S = Array.from({ length: 7 }, (_, i) => buku(['#e2574c', '#ef9a2d', '#2fbf7f', '#8f7fe0', '#3f6fc4', '#ff8fb8', '#167d86'][i])), L = lengkung(), kertas = grup(papan(3.4, 2.6, [['PENELITIAN', 0.46, TOSKA], ['Lost in the Middle', 0.34, TINTA], ['terbit 2024', 0.34, ABU]])), T = tumpuk(24), U = papanUbah(3.4, 1.7, (x, w, h, k) => { tulis(x, 'Ketelitian', w / 2, 74, 66, TINTA); kotakBulat(x, 50, 160, w - 100, 100, 40, '#e4e9f5'); kotakBulat(x, 50, 160, (w - 100) * k, 100, 40, k > 0.8 ? '#2fbf7f' : '#ef9a2d'); }, 1);
  scene.add(orang, B, N, ...S, L, kertas, T, U);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), lw = K.W(0, 'terlewat') - 0.5, tg = K.W(2, 'Yang di tengah') - 0.1, mk = K.W(3, 'makin') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t < s1 ? 'pikir' : 'tunjuk' });
    S.forEach((o, i) => taruh(o, [-1.75 + i * 0.82, 0.95, 0], 1.18 * hadir(t, K.mulai + 0.1 + i * 0.06, s1), 0.1)); taruh(N, t < s1 ? [0.75, 1.45 + 0.35 * halus(maju(t, lw, 0.4)), -0.35] : [4.6, 0, 0.6], t < s1 ? 0.8 * hadir(t, K.mulai + 0.5, s1) : 0.85 * hadir(t, tg, s3)); N.userData.atur(t, [0.3, 0], 1);
    const jalan = campur(-1.6, 3.7, halus(maju(t, K.S(0) + 0.3, lw + 0.3 - K.S(0)))); taruh(B, t < s1 ? [jalan, 2.6, 0.4] : [t < s2 ? 3.8 : 4.1, 0, 0], t < s1 ? 0.52 * hadir(t, K.mulai + 0.2, s1) : t < s2 ? hadir(t, s1, s2) : 0.95 * hadir(t, s3), -0.2); B.userData.atur(t, { kiri: 'jelas', lihat: [t < s1 ? 0.8 : -0.7, t > s3 ? 0.4 : 0], cemas: t > mk + 0.8 ? 1 : 0 });
    taruh(kertas, [0.1, garis(2.7, t), 0.2], 1.05 * hadir(t, s1, s2), 0.08);
    taruh(L, [1.1, garis(2.65, t), 0], 1.05 * hadir(t, s2, s3)); L.userData.layar([+jepit((t - s2) / 1.8).toFixed(2), +(t > tg)]);
    const q = 4 + 20 * jepit((t - mk) / 2.2); taruh(T, [-1.1, 0.1, 0.3], 0.95 * hadir(t, s3), 0.1); T.userData.atur(q); taruh(U, [1.25, 3.9 + goyang(t), -0.2], 0.95 * hadir(t, s3 + 0.2)); U.userData.layar(+campur(0.95, 0.62, halus(maju(t, mk + 0.3, 2))).toFixed(2));
    kamBiasa(c, t, K);
    O.gelembung('Hei, aku di sini!', N, [0, 2.0, 0], t < s1 ? hadir(t, lw, s1 - 0.1) : 0);
    O.lencana('Belum penuh, tetap terlewat', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Diuji dengan bacaan panjang', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Awal dan akhir lebih aman', LX, LY, hadir(t, s2 + 0.2, tg - 0.1)); O.lencana('Yang di tengah sering terlewat', LX, LY, hadir(t, tg, s3 - 0.1)); O.lencana('Panjang = lebih rawan', LX, LY, hadir(t, mk));
  } };
}

// ---------- 6. memori ----------
function memori(K) {
  const scene = panggung({ atas: '#ffb9d2', bawah: '#fff0f5', tirai: '#f58fb4', lantai: '#fad5e2' });
  const orang = tokoh(), B = ai(), C = lembar('CATATAN TENTANGMU', ['Namanya Rina', 'Suka memasak', 'Alergi kacang'], 3.9, MERAH, 60), W = jendela(3.4, 2.9), baru = label('OBROLAN BARU', 3.2, UNGU, 0.38), kecil = lembar('CONTEKAN', ['Namanya Rina', 'Alergi kacang'], 2.5, MERAH, 46), H = papanUbah(4.4, 3.2, (x, w, h, k) => { kotakBulat(x, 0, 0, w, 130, 24, ABU); tulis(x, 'PENGATURAN: MEMORI', w / 2, 70, 60, '#ffffff', 'center', 900, w - 50); ['Namanya Rina', 'Suka memasak', 'Alergi kacang'].forEach((q, i) => { const y = 220 + i * 146, hilang = i === 1 ? k : 0; x.globalAlpha = 1 - hilang; kotakBulat(x, 34, y - 58, w - 68, 118, 22, '#eef2fb'); tulis(x, q, 70, y + 2, 58, TINTA, 'left', 900, 520); kotakBulat(x, w - 246, y - 38, 186, 78, 20, '#e2574c'); tulis(x, 'Hapus', w - 153, y + 3, 48, '#ffffff'); x.globalAlpha = 1; }); }, 0, ABU);
  scene.add(orang, B, C, W, baru, kecil, H);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ft = K.W(0, 'Itu fitur') - 0.1, sl = K.W(1, 'menyelipkannya') - 0.1, ck = K.W(2, 'contekan') - 0.5, pg = K.W(3, 'Coba') - 0.1, hp = K.W(3, 'hapus') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2 });
    taruh(B, [t < s1 ? 1.3 : t < s3 ? 2.3 : 4.4, 0, t < s3 ? 0 : 0.4], t < s1 ? 1.08 * hadir(t, K.mulai + 0.1, s1) : t < s3 ? 1.08 * hadir(t, s2, s3) : 0.72 * hadir(t, s3), t < s3 ? -0.1 : -0.35); B.userData.atur(t, { kiri: t < s1 ? 'jelas' : t > ck && t < s3 ? 'samping' : 'turun', kanan: t < s1 ? 'atas' : 'turun', lihat: [t > ck ? -0.7 : -0.3, t > ck && t < s3 ? 0.2 : 0], ucap: t > K.S(0) + 0.6 && t < ft });
    const k = halus(maju(t, sl, 0.8)); taruh(C, [-0.6, garis(2.6, t), 0], t < s3 ? 0.88 * hadir(t, s1, s2) : 1.05 * hadir(t, s3, pg)); if (t > s3) C.position.x = 0.6; C.userData.layar([t < s3 ? Math.min(3, Math.floor((t - s1) * 2)) : 3]);
    taruh(W, [3.5, garis(2.1, t), 0], 0.95 * hadir(t, s1 + 0.3, s2)); taruh(baru, [3.5, 4.1 + goyang(t), 0.3], 0.9 * hadir(t, s1 + 0.4, s2));
    if (t < s2) taruh(kecil, [campur(-0.4, 3.5, k), 2.1 + 1.4 * 4 * k * (1 - k) * 0.5, 0.4], 0.95 * hadir(t, sl, s2)); else taruh(kecil, [-0.9, 2.7 + goyang(t), 0.6], 0.95 * hadir(t, ck, s3), 0.15);
    taruh(H, [0.75, garis(2.6, t), 0.1], 1.08 * hadir(t, pg)); H.userData.layar(+halus(maju(t, hp, 0.4)).toFixed(2));
    kamBiasa(c, t, K);
    O.gelembung('Halo, Rina!', B, [0, 4.35, 0], hadir(t, K.S(0) + 0.6, s1 - 0.1)); O.gelembung(t < ck ? 'Kamu siapa, ya?' : 'Oh, Rina! Alergi kacang.', B, [0, 4.35, 0], hadir(t, s2 + 0.2, s3 - 0.1));
    O.lencana('Fitur memori', LX, LY, hadir(t, ft, s1 - 0.1)); O.lencana('Catatan disimpan aplikasi', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Bukan ingat, tapi dapat contekan', LX, LY, hadir(t, ck, s3 - 0.1)); O.lencana('Hanya catatan pilihan', LX, LY, hadir(t, s3 + 0.1, pg - 0.1)); O.lencana('Cek dan hapus di pengaturan', LX, LY, hadir(t, pg));
  } };
}

// ---------- 7. tips ----------
function tips(K) {
  const scene = panggung({ atas: '#d3ec9a', bawah: '#f4fbe2', tirai: '#b5d96a', lantai: '#e3f2c2' });
  const orang = tokoh(), B = ai(), P = pesan('Ingat ya, aku alergi kacang', 0, 4.8, 0.37), N = kacang(), kotakan = [['Menu pesta', JINGGA], ['Tugas kuliah', BIRU]].map(([q, w]) => grup(papan(2.5, 2.7, [['', 0.1]], { tebal: 0.3 }), taruh(label(q, 2.5, w, 0.34), [0, 1.2, 0.2]), ...[0, 1, 2].map((i) => kotak([1.5, 1.8, 1.2][i], 0.3, 0.12, i % 2 ? '#d9e8ff' : w, [i % 2 ? -0.15 : 0.15, 0.45 - i * 0.55, 0.2], 0.1)))), cen = [centang(), centang(), centang()], T = tumpuk(24), R = lembar('RINGKASAN', ['Pesta kebun, 10 tamu', 'Alergi kacang'], 3.3, TOSKA, 52), W = jendela(3.3, 2.7), baru = label('OBROLAN BARU', 3.0, UNGU, 0.36), G = gado(), M = meja(3.2), A = temanku(), kom = lembar('BAHAN', ['Sayur, tahu, telur', 'Kacang tanah!'], 3.4, HIJAU, 56), kaca = grup(cincin(0.6, 0.11, TINTA, [0, 0, 0]), taruh(kotak(0.2, 0.9, 0.2, '#e2574c', [0, 0, 0], 0.08), [0.66, -0.72, 0]));
  kaca.children[1].rotation.z = 0.76;
  scene.add(orang, B, P, N, ...kotakan, ...cen, T, R, W, baru, G, M, A, kom, kaca);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ig = K.W(0, 'ingat') - 0.2, jg = K.W(1, 'Menu') - 0.1, rk = K.W(2, 'minta') - 0.1, pr = K.W(2, 'periksa') - 0.1, bw = K.W(2, 'bawa') - 0.1, ce = K.W(3, 'tetap') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    taruh(B, [2.6, 0, -0.1], 1.0 * hadir(t, K.mulai + 0.1, s1), -0.25); B.userData.atur(t, { kiri: 'jelas', kanan: t > ig + 1.4 ? 'atas' : 'turun', lihat: [-0.6, 0.2] }); taruh(P, [0.3, 4.35 + goyang(t), 0.5], hadir(t, ig, s1)); taruh(N, [-0.4, 0, 0.9], 1.2 * hadir(t, ig + 0.4, s1), 0.2); N.userData.atur(t, [0.4, 0], 0);
    kotakan.forEach((o, i) => { const k = halus(maju(t, jg, 0.6)); taruh(o, [campur(0.55 + i * 0.5, -0.55 + i * 3.2, k), garis(2.4, t, i), campur(i * -0.3, 0, k)], 1.08 * hadir(t, s1 + 0.05 + i * 0.15, s2), 0); o.rotation.z = (1 - k) * (i ? -0.12 : 0.1); taruh(cen[i], [0.55 + i * 3.2, 1.05, 0.6], 0.5 * hadir(t, jg + 0.9 + i * 0.2, s2)); });
    taruh(T, [-1.55, 0.1, 0.2], 0.95 * hadir(t, s2, bw), 0.1); T.userData.atur(24); const k = halus(maju(t, bw, 0.8)); taruh(R, [campur(1.0, 2.6, k), campur(2.5, 2.05, k) + goyang(t), 0.5], campur(1, 0.84, k) * hadir(t, rk, s3)); R.userData.layar([Math.min(2, Math.floor((t - rk) * 2.5))]); taruh(cen[2], [campur(2.6, 3.85, k), campur(3.5, 2.95, k), 0.9], 0.5 * hadir(t, pr, s3));
    taruh(W, [2.6, garis(2.05, t), 0], 1.05 * hadir(t, bw - 0.1, s3)); taruh(baru, [2.6, 4.15 + goyang(t), 0.3], hadir(t, bw, s3));
    taruh(M, [-0.4, 0, 0.3], 0.95 * hadir(t, s3)); taruh(G, [-0.4, 1.03, 0.3], 1.0 * hadir(t, s3 + 0.1)); G.userData.atur(t); taruh(kom, [0.95, garis(3.35, t), -0.7], 0.95 * hadir(t, ce)); kom.userData.layar([2]); taruh(A, [4.15, 0, 0.4], 0.9 * hadir(t, s3 + 0.1), -0.35); A.userData.atur(t, { kiri: 'jelas', kanan: 'pikir', lihat: [-0.7, 0.2], kejut: t > ce + 1.3 ? 1 : 0 });
    taruh(kaca, [campur(0.2, 2.2, halus(maju(t, ce + 0.3, 0.8))), 3.0, 0.2], 0.62 * hadir(t, ce + 0.2));
    kamBiasa(c, t, K);
    O.lencana('1. Ulangi yang penting', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('2. Satu topik, satu obrolan', LX, LY, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('3. Ringkas, periksa, pindahkan', LX, LY, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('Kesehatan: cek sendiri', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 8. penutup ----------
function penutup(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), B = ai(), W = jendela(), P = obrolan(5, 3.5), N = kacang(), Q = [['Nama', BIRU], ['Tugas', JINGGA], ['Permintaanmu', HIJAU]].map(([s, w]) => label(s, 3.3, w, 0.48));
  scene.add(orang, B, W, ...P, N, ...Q);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tq = [0, 0.7, 1.4].map((v) => K.S(2) + 0.5 + v), akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5));
    taruh(orang, [campur(-4.1, -3.5, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    const g = kunci(t, [[s1, 0], [s1 + 0.8, 1]]); taruh(W, [0.3, garis(2.35, t), 0], 1.02 * hadir(t, K.mulai + 0.1, s2));
    P.forEach((o, i) => { const q = i - g, k = jepit(-q); taruh(o, [0.3 - k * k * 0.3, 3.5 - q * 0.78 + k * 0.45, 0.12 + k * 0.5], 0.9 * hadir(t, K.mulai + 0.3 + Math.min(i, 3) * 0.1, s2) * (q > 3 ? jepit(4 - q) : 1) * (1 - 0.999 * halus(maju(t, s1 + 1.6, 0.5)) * (i === 0))); });
    const m = halus(maju(t, s2, 0.5)); taruh(B, [campur(4.0, 3.9, m) - 1.0 * z, 0, 0], campur(campur(0.88, 0.95, m), 0.72, z) * hadir(t, K.mulai + 0.2), -0.25); B.userData.atur(t, { kiri: 'jelas', kanan: d ? 'atas' : 'turun', lihat: [d ? 0 : -0.6, 0.1], cemas: t > s2 && !d ? 1 : 0 });
    taruh(N, [campur(2.35, 0.9, z), 0, 0.8], 0.9 * hadir(t, s1 + 0.6, s2) + 1.1 * hadir(t, s3 - 0.1), 0.1); N.userData.atur(t, [0, 0], t < s2 ? 1 : 0);
    Q.forEach((o, i) => { taruh(o, [0.5, 3.95 - i * 1.2 + goyang(t, i, 0.06), 0.6], hadir(t, tq[i], s3 - 0.05)); o.rotation.z = goyang(t, i, 0.03); });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.gelembung('Maaf, ya…', B, [-0.2, 4.45, 0], hadir(t, s2 + 0.4, s3 - 0.1));
    O.lencana('Yang terlihat = yang diketahui', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Keluar jendela = hilang', LX, LY, hadir(t, s1 + 0.6, s2 - 0.1)); O.lencana('Kamu pernah dilupakan?', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#ffc3a6', bawah: '#fff1e8', tirai: '#f79f78', lantai: '#f8dac9' });
  const orang = tokoh(), B = ai(), N = kacang(), G = gado(), P = pesan('Aku alergi kacang!', 0, 3.6, 0.38); scene.add(orang, B, N, G, P);
  taruh(orang, [-4.0, -0.98, 0.4], 1.08, 0.25); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(B, [3.7, -0.75, 0.2], 0.95, -0.25); B.userData.atur(0.5, { kiri: 'jelas', kanan: 'turun', lihat: [-0.6, 0], cemas: 1 }); taruh(P, [0.3, 2.05, 0.4], 0.95, 0.05); taruh(G, [0.3, 0.2, 0.6], 1.15); G.userData.atur(0.7); G.rotation.x = 0.25; N.visible = false;
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['KENAPA AI', 'BISA LUPA?'], 'PADAHAL SUDAH DIBILANG'); } };
}

export const BAB = { pembuka, kosong, ulang, jendela: jendelaBab, penuh, tengah, memori, tips, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], kosong: ['#a9d3f5', '#134a7c'], ulang: ['#a4ecbf', '#14603a'], jendela: ['#ffdf8f', '#7a4a00'], penuh: ['#ffc3a6', '#8a3300'], tengah: ['#9fe3e6', '#0f5a60'], memori: ['#ffb9d2', '#8f1f4b'], tips: ['#d3ec9a', '#4a6410'], penutup: ['#c9c0fb', '#43259b'] };
