// Delapan bab "Kenapa CAPTCHA menyuruh kita memilih gambar lampu merah?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  FONT, THREE, TINTA, acak, bola, buatGembok, campur, centang, cincin, grup, hadir, halus, jepit, kotak, kotakBulat, kunci,
  layar, lompat, maju, kanvas, panggung, papan, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', TERANG = '#2fbf7f', LANGIT = '#7fd0ff';
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.3, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const lingkar = (x, a, b, r, w) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); };
const persegi = (x, a, b, w, h, isi) => { x.fillStyle = isi; x.fillRect(a, b, w, h); };
const temanBaru = () => tokoh({ jaket: '#1f9f78', rambut: '#20222b', rambut2: '#3a3d4a', kacamata: false, kumis: false });

// ---------- si lampu merah ----------
/** Lampu lalu lintas; lampu merahnya sekaligus wajahnya. palsu: versi penipu bertopeng. */
function siLampu({ palsu = false } = {}) {
  const warna = palsu ? '#8a7fa8' : KUNING, padam = ['#c98079', '#cdbb7c', '#8fb79d'], nyala = ['#ff5a4d', '#ffe14d', '#3fdc86'].map((w) => new THREE.Color(w));
  const mat = padam.map((w) => new THREE.MeshStandardMaterial({ color: w, roughness: 0.45 }));
  const lampu = mat.map((m, i) => { const l = bola(0.46, m, [0, 3.3 - i * 1.04, 0.4], 32); l.scale.z = 0.35; return l; });
  const topi = mat.map((_, i) => { const c = cincin(0.52, 0.06, TINTA, [0, 3.3 - i * 1.04, 0.44], Math.PI); return c; });
  const m = wajah(0.18, 0.085, 0.58, 3.34), kepala = grup(kotak(1.4, 3.35, 0.8, warna, [0, 2.26, 0], 0.24), ...lampu, ...topi, m);
  if (palsu) kepala.add(kotak(1.5, 0.34, 0.2, '#20222b', [0, 3.36, 0.42], 0.08), ...[-0.18, 0.18].map((x) => { const e = bola(0.12, '#ffffff', [x, 3.36, 0.54], 16); e.scale.z = 0.3; return e; }));
  if (palsu) m.position.z = 0.62;
  const g = grup(kepala, tabung(0.17, 0.17, 0.7, ABU, [0, 0.35, 0], 16), tabung(0.62, 0.7, 0.16, ABU, [0, 0.08, 0], 32));
  g.userData.atur = (t, { on = 0, lihat = [0, 0], cemas = 0, joget = 0 } = {}) => { mat.forEach((q, i) => q.color.set(padam[i]).lerp(nyala[i], i === on ? 1 : 0)); m.userData.atur(t, lihat, cemas); kepala.rotation.z = Math.sin(t * 6) * 0.05 * joget + Math.sin(t * 1.6) * 0.012; };
  g.userData.atur(0);
  return g;
}

// ---------- bot ----------
function bot(warna = '#8a96b8') {
  const m = wajah(0.3, 0.13, 0.58, 0.02, '#7ff0ff'), lampu = new THREE.MeshBasicMaterial({ color: '#ff7a3c' }), ujung = bola(0.13, lampu, [0, 0.98, 0], 14);
  const kepala = grup(kotak(1.5, 1.15, 1.05, warna, [0, 0, 0], 0.24), kotak(1.22, 0.8, 0.1, '#17213f', [0, 0, 0.51], 0.16), kotak(0.07, 0.36, 0.07, ABU, [0, 0.74, 0], 0.02), ujung, m, ...[-1, 1].map((d) => kotak(0.16, 0.42, 0.42, ABU, [d * 0.8, 0, 0], 0.07)));
  kepala.position.y = 1.72;
  const tangan = [-1, 1].map((d) => { const q = grup(kotak(0.22, 0.62, 0.24, ABU, [0, -0.25, 0], 0.09), bola(0.16, warna, [0, -0.6, 0], 14)); q.position.set(d * 0.66, 1.0, 0.05); return q; });
  const g = grup(kepala, kotak(1.05, 0.78, 0.75, warna, [0, 0.72, 0], 0.18), kotak(0.42, 0.26, 0.06, KUNING, [0, 0.78, 0.39], 0.05), kotak(1.15, 0.3, 0.9, TINTA, [0, 0.17, 0], 0.13), ...tangan);
  g.userData.atur = (t, { lihat = [0, 0], cemas = 0, sibuk = 0, angkat = 0 } = {}) => { m.userData.atur(t, lihat, cemas); kepala.position.y = 1.72 + Math.abs(Math.sin(t * 7)) * 0.07 * sibuk; kepala.rotation.z = Math.sin(t * 2.2) * 0.04; lampu.color.set(Math.sin(t * 8) > 0 ? '#ff7a3c' : '#ffcf3f'); tangan.forEach((q, i) => { q.rotation.x = -sibuk * (1.1 + Math.sin(t * 14 + i * Math.PI) * 0.45); q.rotation.z = (i ? 1 : -1) * (0.18 + angkat * 2.4); }); };
  g.userData.atur(0);
  return g;
}

// ---------- foto jalanan (bidang 256 x 256) ----------
const roda = (x, a, b, r) => { lingkar(x, a, b, r, TINTA); lingkar(x, a, b, r * 0.45, '#dfe5f0'); };
function lampuJalan(x, a, b, s) {
  x.save(); x.translate(a, b); x.scale(s, s); persegi(x, -8, 60, 16, 260, '#4a5578'); kotakBulat(x, -34, -76, 68, 150, 18, '#2a3350');
  ['#ff4b3e', '#ffd84d', '#3fdc86'].forEach((w, i) => lingkar(x, 0, -48 + i * 46, 18, i ? w + '88' : w)); x.restore();
}
function latarFoto(x, i = 0) {
  persegi(x, 0, 0, 256, 256, ['#bfe6fb', '#fde3c0', '#d5e4ff', '#cdeedd'][i % 4]);
  [[0, 90, 70], [66, 50, 62], [178, 74, 80]].forEach(([a, b, w], j) => { persegi(x, a, b, w, 130, ['#e7b7a0', '#a9b8dc', '#ecd08f', '#b7cfa9'][(i + j) % 4]); for (let k = 0; k < 6; k++) persegi(x, a + 12 + (k % 2) * (w / 2 - 4), b + 14 + Math.floor(k / 2) * 34, 15, 19, '#ffffffbb'); });
  persegi(x, 0, 178, 256, 78, '#77829f');
}
const ISI = {
  lampu: (x) => lampuJalan(x, 128, 92, 1),
  zebra: (x) => { persegi(x, 0, 150, 256, 106, '#77829f'); for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(34 + i * 42, 164); x.lineTo(56 + i * 42, 164); x.lineTo(48 + i * 52, 250); x.lineTo(14 + i * 52, 250); x.fillStyle = '#ffffff'; x.fill(); } },
  bus: (x) => { kotakBulat(x, 24, 76, 208, 134, 20, '#ef6a4c'); for (let i = 0; i < 4; i++) kotakBulat(x, 38 + i * 47, 94, 38, 46, 8, '#d9f1ff'); persegi(x, 24, 156, 208, 10, '#ffffff'); roda(x, 74, 212, 23); roda(x, 184, 212, 23); },
  sepeda: (x) => { for (const a of [68, 188]) { x.beginPath(); x.arc(a, 188, 42, 0, 7); x.lineWidth = 10; x.strokeStyle = TINTA; x.stroke(); } x.beginPath(); [[68, 188], [104, 124], [166, 124], [122, 188], [68, 188]].forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.moveTo(104, 124); x.lineTo(122, 188); x.moveTo(188, 188); x.lineTo(160, 98); x.lineTo(184, 92); x.moveTo(84, 106); x.lineTo(118, 106); x.strokeStyle = '#e2574c'; x.lineWidth = 12; x.lineJoin = x.lineCap = 'round'; x.stroke(); },
  mobil: (x) => { kotakBulat(x, 66, 104, 124, 66, 26, '#3f6fc4'); kotakBulat(x, 82, 116, 42, 34, 8, '#d9f1ff'); kotakBulat(x, 132, 116, 42, 34, 8, '#d9f1ff'); kotakBulat(x, 28, 146, 200, 56, 20, '#4f8df0'); roda(x, 76, 204, 23); roda(x, 180, 204, 23); },
  pohon: (x) => { persegi(x, 118, 140, 22, 80, '#8a5a2b'); [[128, 92, 56], [88, 120, 38], [168, 120, 38]].forEach(([a, b, r]) => lingkar(x, a, b, r, '#58b86a')); },
  hidran: (x) => { kotakBulat(x, 96, 104, 64, 116, 14, '#e2574c'); lingkar(x, 128, 104, 34, '#e2574c'); kotakBulat(x, 74, 138, 108, 28, 10, '#c43c32'); lingkar(x, 128, 152, 17, KUNING); kotakBulat(x, 82, 208, 92, 20, 8, '#c43c32'); },
};
const foto = (x, jenis, i = 0) => { latarFoto(x, i); ISI[jenis](x); };
/** Satu foto besar yang dibelah sembilan; tiang lampunya masuk ke petak lain. */
const fotoBelah = (x, i) => { x.save(); x.translate(-(i % 3) * 256, -Math.floor(i / 3) * 256); x.save(); x.scale(3, 3); latarFoto(x); x.restore(); lampuJalan(x, 384, 262, 2.05); x.restore(); };

/** Papan ujian 3 x 3. gambar(x, nomor) mengisi tiap petak. */
function kisi(gambar, perintah = 'lampu merah') {
  const kepala = papan(4.1, 1.05, [['Pilih semua gambar', 0.24, '#dbe8ff'], [perintah, 0.42, '#ffffff']], { warna: BIRU, tebal: 0.1 }); kepala.position.set(0, 2.02, 0.12);
  const petak = Array.from({ length: 9 }, (_, i) => { const k = kanvas(256, 256, (x) => gambar(x, i)), c = centang(BIRU); c.scale.setScalar(0.42); c.position.set(-0.46, 0.46, 0.2); const g = grup(kotak(1.3, 1.3, 0.1, '#ffffff', [0, 0, 0], 0.04), layar(1.24, 1.24, k.tex, [0, 0, 0.06]), c); g.position.set(-1.37 + (i % 3) * 1.37, 0.72 - Math.floor(i / 3) * 1.37, 0.16); g.userData.c = c; return g; });
  const g = grup(kotak(4.4, 5.35, 0.2, '#ffffff', [0, 0, 0], 0.16), kepala, ...petak);
  /** pilih(nomor) 0..1 */
  g.userData.atur = (pilih = () => 0) => petak.forEach((p, i) => { const k = pilih(i); p.scale.setScalar(1 - 0.14 * Math.min(1, k)); p.userData.c.visible = k > 0.01; p.userData.c.scale.setScalar(Math.max(0.001, 0.42 * k)); });
  g.userData.petak = petak; g.userData.atur();
  return g;
}
const CAMPURAN = ['lampu', 'mobil', 'pohon', 'bus', 'lampu', 'sepeda', 'hidran', 'zebra', 'lampu'];
const kisiCampur = () => kisi((x, i) => foto(x, CAMPURAN[i], i));
/** Satu foto cetak berbingkai putih. */
function cetak(jenis, i = 0, nama) { const k = kanvas(256, 256, (x) => foto(x, jenis, i)), g = grup(kotak(1.9, nama ? 2.3 : 1.9, 0.12, '#ffffff', [0, nama ? -0.2 : 0, 0], 0.08), layar(1.66, 1.66, k.tex, [0, 0, 0.07])); if (nama) { const l = kanvas(400, 110, (x) => tulis(x, nama, 200, 58, 66, TINTA, 'center', 900, 380)); g.add(layar(1.7, 0.47, l.tex, [0, -1.08, 0.07])); } return g; }

// ---------- kata penyok ----------
/** Kertas berisi kata; penyok 0 = rapi, 1 = bengkok dan dicoret. */
function kertas(teks, { w = 4, h = 1.7, penyok = 1, buram = 0, warna = '#ffffff' } = {}) {
  const k = kanvas(Math.round(w * 220), Math.round(h * 220), (x, W, H) => {
    if (buram) x.filter = `blur(${buram}px)`;
    const u = H * 0.52; x.font = `900 ${u}px ${FONT}`; const L = [...teks].map((c) => x.measureText(c).width), tot = L.reduce((a, b) => a + b, 0), s = Math.min(1, (W * 0.84) / tot); let a = W / 2 - (tot * s) / 2;
    [...teks].forEach((c, i) => { x.save(); x.translate(a + (L[i] * s) / 2, H / 2 + penyok * Math.sin(i * 1.7) * H * 0.1); x.rotate(penyok * (acak(i + teks.length) - 0.5) * 0.75); x.transform(1, 0, penyok * (acak(i + 9) - 0.5) * 0.7, 1 + penyok * (acak(i + 3) - 0.4) * 0.4, 0, 0); tulis(x, c, 0, 0, u * s, TINTA); x.restore(); a += L[i] * s; });
    x.filter = 'none';
    if (penyok) for (let j = 0; j < 3; j++) { x.beginPath(); for (let i = 0; i <= 40; i++) x.lineTo(W * (0.05 + i * 0.0225), H * (0.36 + j * 0.15 + Math.sin(i * 0.33 + j * 2.1) * 0.15)); x.strokeStyle = TINTA; x.lineWidth = H * 0.022; x.stroke(); }
    if (buram) for (let i = 0; i < 9; i++) { x.globalAlpha = 0.35; lingkar(x, W * (0.12 + acak(i) * 0.76), H * (0.25 + acak(i + 20) * 0.5), H * (0.05 + acak(i + 40) * 0.08), '#8a7550'); x.globalAlpha = 1; }
  });
  return grup(kotak(w, h, 0.14, warna, [0, 0, 0], 0.12), layar(w, h, k.tex, [0, 0, 0.08]));
}
function koran() {
  const k = kanvas(720, 900, (x, w) => {
    persegi(x, 0, 0, w, 900, '#f3e7c8'); tulis(x, 'KORAN LAMA', w / 2, 90, 92, '#4a3b22', 'center', 900, w - 80); persegi(x, 40, 150, w - 80, 8, '#4a3b22');
    persegi(x, 50, 190, 290, 220, '#cbb98f'); lingkar(x, 195, 280, 46, '#a8946a'); kotakBulat(x, 120, 330, 150, 80, 30, '#a8946a');
    for (let i = 0; i < 26; i++) { const kiri = i >= 9 && i < 17 ? 1 : 0, a = i < 9 ? 380 : i < 17 ? 50 : 380, b = i < 9 ? 200 + i * 40 : i < 17 ? 450 + (i - 9) * 50 : 570 + (i - 17) * 36; kotakBulat(x, a, b, (kiri ? 290 : 290) * (0.7 + acak(i) * 0.3), 15, 7, '#9a8960'); }
  });
  return grup(kotak(3.2, 4.0, 0.12, '#f3e7c8', [0, 0, 0], 0.04), layar(3.16, 3.95, k.tex, [0, 0, 0.066]));
}

// ---------- layar komputer ----------
/** Keadaan: { j: 'kotak'|'teks'|'palsu'|'tutup', on, n } */
function monitor() {
  const k = kanvas(1000, 640, (x, w, h, s = { j: 'kotak' }) => {
    persegi(x, 0, 0, w, h, '#eef3fc'); persegi(x, 0, 0, w, 74, '#cfd9ee'); ['#ff6b57', '#ffc94a', '#4fd894'].forEach((q, i) => lingkar(x, 44 + i * 44, 37, 14, q)); kotakBulat(x, 190, 15, 620, 44, 22, '#ffffff'); lingkar(x, 950, 37, 25, '#e2574c'); tulis(x, '×', 950, 37, 46, '#ffffff');
    if (s.j === 'kotak') {
      kotakBulat(x, 90, 200, 820, 250, 30, '#c1cde4'); kotakBulat(x, 94, 204, 812, 242, 28, '#ffffff'); kotakBulat(x, 150, 268, 114, 114, 20, s.on ? TERANG : '#8a96b8'); if (!s.on) kotakBulat(x, 160, 278, 94, 94, 14, '#ffffff');
      if (s.on) { x.beginPath(); x.moveTo(178, 326); x.lineTo(200, 350); x.lineTo(238, 298); x.lineWidth = 18; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#ffffff'; x.stroke(); }
      tulis(x, 'Saya bukan robot', 306, 328, 72, TINTA, 'left', 800, 570);
    } else if (s.j === 'teks') { tulis(x, 'Teks digital', w / 2, 136, 62, TINTA); for (let i = 0; i < 16; i++) { const p = jepit((s.n ?? 0) - i); if (p) kotakBulat(x, 70 + (i % 2) * 440, 196 + Math.floor(i / 2) * 50, 400 * p * (0.75 + acak(i) * 0.25), 24, 12, i % 5 === 2 ? TERANG : '#6d7fa8'); } }
    else if (s.j === 'palsu') { kotakBulat(x, 90, 112, 820, 480, 30, '#ffffff'); tulis(x, 'Buktikan kamu manusia', w / 2, 180, 62, MERAH, 'center', 900, 740); ['1. Tekan Windows + R', '2. Tempel', '3. Tekan Enter'].forEach((q, i) => { if ((s.n ?? 0) > i) { kotakBulat(x, 150, 240 + i * 112, 700, 92, 20, '#ffe5e0'); tulis(x, q, 190, 288 + i * 112, 54, TINTA, 'left', 800); } }); }
    else { persegi(x, 0, 74, w, h - 74, '#d9f6e6'); tulis(x, 'Halaman ditutup', w / 2, 300, 84, HIJAU); tulis(x, 'Aman!', w / 2, 410, 64, HIJAU, 'center', 800); }
  });
  const g = grup(kotak(5.0, 3.3, 0.24, '#141d38', [0, 2.75, 0], 0.16), layar(4.75, 3.04, k.tex, [0, 2.75, 0.13]), kotak(0.5, 1.0, 0.2, ABU, [0, 0.65, -0.12], 0.05), kotak(1.9, 0.14, 0.9, ABU, [0, 0.09, 0], 0.06));
  g.userData.layar = (s) => k.ulang(s); return g;
}
function kursor() {
  const k = kanvas(128, 160, (x) => { x.beginPath(); [[14, 10], [14, 128], [44, 100], [64, 148], [88, 138], [68, 92], [110, 92]].forEach(([a, b]) => x.lineTo(a, b)); x.closePath(); x.lineJoin = 'round'; x.lineWidth = 14; x.strokeStyle = '#ffffff'; x.stroke(); x.fillStyle = TINTA; x.fill(); });
  const j = layar(0.72, 0.9, k.tex, [0.28, -0.38, 0]); return grup(j);
}
const tombol = (teks, w = 1.2) => { const p = papan(w, 1.0, [[teks, 0.46, TINTA]], { warna: '#ffffff', tebal: 0.3, r: 0.14 }); p.position.y = 0.06; return grup(kotak(w + 0.14, 1.12, 0.3, '#8a96b8', [0, -0.04, -0.12], 0.16), p); };
function kue() {
  const d = tabung(0.62, 0.62, 0.22, '#d9964f', [0, 0, 0], 36), m = wajah(0.17, 0.08, 0.13, 0.05); d.rotation.x = Math.PI / 2;
  const g = grup(d, m, ...[[-0.38, 0.22], [0.05, 0.42], [0.42, 0.12], [-0.3, -0.32], [0.28, -0.36]].map(([a, b]) => { const c = bola(0.085, '#6b3d1c', [a, b, 0.11], 12); c.scale.z = 0.5; return c; })); g.userData.atur = (t) => m.userData.atur(t); return g;
}
const kaca = () => { const g = grup(cincin(0.72, 0.12, TINTA, [0, 0, 0]), kotak(0.22, 1.1, 0.22, '#e2574c', [0.86, -0.92, 0], 0.09)); g.children[1].rotation.z = 0.75; const l = new THREE.Mesh(new THREE.CircleGeometry(0.7, 40), new THREE.MeshBasicMaterial({ color: '#dff4ff', transparent: true, opacity: 0.35 })); g.add(l); return g; };

// ---------- mobil ----------
/** kamera: mobil pemotret jalan; tanpa itu mobil kosong tanpa sopir. */
function mobil(warna = '#4f8df0', kamera = false) {
  const m = wajah(0.2, 0.09, 0, 0), r = [-0.95, 0.95].flatMap((x) => [-0.62, 0.62].map((z) => { const q = tabung(0.36, 0.36, 0.22, TINTA, [x, 0.36, z], 24); q.rotation.x = Math.PI / 2; return q; }));
  const g = grup(kotak(3.1, 0.78, 1.3, warna, [0, 0.78, 0], 0.22), kotak(1.8, 0.75, 1.16, warna, [0.1, 1.4, 0], 0.24), kotak(0.72, 0.46, 1.2, '#d9f1ff', [-0.3, 1.42, 0], 0.06), kotak(0.72, 0.46, 1.2, '#d9f1ff', [0.5, 1.42, 0], 0.06), ...r, m); m.position.set(-1.1, 0.88, 0.66);
  if (kamera) g.add(kotak(0.1, 0.9, 0.1, ABU, [0.1, 2.2, 0], 0.03), bola(0.4, TINTA, [0.1, 2.85, 0], 24), ...[-0.18, 0.2].map((x) => { const l = bola(0.13, LANGIT, [0.1 + x, 2.88, 0.36], 14); l.scale.z = 0.5; return l; }));
  g.userData.atur = (t) => m.userData.atur(t, [-0.5, 0]); return g;
}
function peta() {
  const k = kanvas(800, 560, (x, w, h) => { persegi(x, 0, 0, w, h, '#d8f0d2'); x.lineCap = 'round'; for (const [q, l] of [['#ffffff', 46], ['#ffd97a', 26]]) { x.strokeStyle = q; x.lineWidth = l; for (const p of [[[0, 160], [300, 200], [800, 90]], [[200, 0], [260, 300], [210, 560]], [[0, 430], [420, 390], [800, 470]], [[560, 0], [600, 260], [540, 560]]]) { x.beginPath(); p.forEach(([a, b]) => x.lineTo(a, b)); x.stroke(); } } kotakBulat(x, 330, 240, 170, 100, 20, '#a9d79c'); kotakBulat(x, 660, 190, 110, 190, 20, '#9fd4f5'); });
  const pin = grup(bola(0.42, '#e2574c', [0, 0.72, 0], 24), bola(0.17, '#ffffff', [0, 0.74, 0.32], 14)); const u = new THREE.Mesh(new THREE.ConeGeometry(0.33, 0.75, 24), new THREE.MeshStandardMaterial({ color: '#e2574c' })); u.rotation.x = Math.PI; u.position.y = 0.32; pin.add(u); pin.position.set(0.2, 0.15, 0.35);
  return grup(kotak(4.2, 2.95, 0.16, '#ffffff', [0, 0, 0], 0.1), layar(4.0, 2.8, k.tex, [0, 0, 0.09]), pin);
}

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#ffcf9e', bawah: '#fff0dd', tirai: '#f7ab62', lantai: '#fbdfbf' });
  const orang = tokoh(), G = kisi(fotoBelah), T = label('?', 0.95, KUNING, 0.6, TINTA), M = monitor(), C = kursor(), L = [0, 1, 2].map(() => siLampu()); scene.add(orang, G, T, M, C, ...L);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tg = K.W(1, 'tiang') - 0.1, judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [-3.6, 0, 0.6], 0.92); orang.userData.atur(t, { kanan: t < s1 ? 'tunjuk' : t < s2 ? 'pikir' : t < s3 ? 'jelas' : 'tunjuk', kiri: t > s2 && t < s3 ? 'jelas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [0.6, 0], kejut: t > s1 && t < s3 ? 0.8 : 0 });
    taruh(G, [2.0, 2.65, 0], 0.86 * hadir(t, -1, s2 - 0.05), -0.08);
    G.userData.atur((i) => (i === 1 ? hadir(t, 0.9) : i === 4 ? hadir(t, 1.8) : i === 7 && t > tg ? 0.0 : 0)); G.userData.petak[7].rotation.z = t > tg ? Math.sin(t * 13) * 0.06 : 0; taruh(T, [2.0, 1.75 + goyang(t, 1, 0.08), 0.9], 0.95 * hadir(t, tg, s2 - 0.05));
    const b = hadir(t, s2, s3 - 0.05), kl = maju(t, s2 + 0.4, 1.2); taruh(M, [2.2, 0, 0], 1.0 * b, -0.08); M.userData.layar({ j: 'kotak', on: t > s2 + 1.7 }); taruh(C, campur([4.2, 1.5, 0.7], [0.95, 2.85, 0.7], halus(kl)), 0.9 * b);
    L.forEach((o, i) => { taruh(o, [0.4 + i * 2.05, 0, i === 1 ? 0.5 : 0], (i === 1 ? 0.64 : 0.56) * hadir(t, s3 + i * 0.2)); o.userData.atur(t + i, { on: Math.floor(t * 1.4 + i) % 3 === 1 ? 1 : 0, joget: 1, lihat: [-0.5, 0] }); });
    kam(c, kunci(t, [[0, [0, 3.6, 13]], [s1, [0, 3.4, 12.6]], [judul, [0, 3.2, 12.2]]]));
    if (t > judul) O.judulBesar(['Kenapa harus pilih', 'lampu merah?'], 'RAHASIA DI BALIK CAPTCHA', 1230, 230, maju(t, judul + 0.05, 0.9), '#8a3d00');
  } };
}

// ---------- 1. penjaga ----------
function penjaga(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), teman = temanBaru(), P = siLampu(), B = Array.from({ length: 6 }, (_, i) => bot(['#8a96b8', '#b59be8', '#8fc7a6'][i % 3])), lm = label('MANUSIA', 1.9, HIJAU, 0.36), lb = label('PROGRAM', 1.9, MERAH, 0.36), ca = centang(), X = silang(), palang = grup(kotak(3.0, 0.24, 0.2, '#ffffff', [1.5, 0, 0], 0.08), ...[0.4, 1.3, 2.2].map((x) => kotak(0.45, 0.25, 0.22, '#e2574c', [x + 0.1, 0, 0], 0.03)));
  const akun = Array.from({ length: 18 }, (_, i) => { const w = ['#ff8fb1', '#ffb648', '#7fd0ff', '#a58bf5', '#7fdca4'][i % 5]; return grup(kotak(0.86, 0.98, 0.1, '#ffffff', [0, 0, 0], 0.08), bola(0.17, w, [0, 0.16, 0.08], 14), kotak(0.52, 0.24, 0.1, w, [0, -0.18, 0.05], 0.08)); }), sp = Array.from({ length: 4 }, (_, i) => label('SPAM!', 1.6, [MERAH, UNGU][i % 2], 0.42));
  scene.add(orang, teman, P, ...B, lm, lb, ca, X, palang, ...akun, ...sp);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), md = K.W(0, 'manusia') - 0.1, pr = K.W(0, 'program') - 0.1, sm = K.W(2, 'membanjiri') - 0.1, su = K.W(3, 'susah') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > s2 && t < s3 ? 0.8 : 0 });
    const a = hadir(t, K.mulai, s1 - 0.05), z = hadir(t, s3), jl = halus(maju(t, s3 + 0.9, 1.6));
    taruh(P, t < s1 ? [2.1, 0, 0] : [2.0, 0, -0.4], 0.98 * (a + z)); P.userData.atur(t, { on: t > s3 && t < su ? 2 : 0, lihat: [t < md ? 0 : t < pr ? -0.8 : 0.8, 0], joget: 0.4 });
    taruh(teman, t < s1 ? [-0.6, 0, 0.3] : [campur(3.9, -0.9, jl), 0, 1.5], 0.82 * (a + z)); teman.userData.atur(t, { senyum: true, jalan: t > s3 + 0.9 && t < s3 + 2.5 ? 1 : 0, lihat: [t < s1 ? 0.5 : -0.5, 0] }); taruh(lm, [-0.6, 4.05, 0.5], hadir(t, md, s1 - 0.05)); taruh(lb, [4.6, 3.2, 0.5], hadir(t, pr, s1 - 0.05));
    B.forEach((o, i) => {
      const k1 = hadir(t, s1 + i * 0.16, s2 - 0.05), k2 = i < 1 ? hadir(t, s2, s3 - 0.05) : 0;
      if (t < s1) taruh(o, [4.6, 0, 0.3], i ? 0 : 1.12 * a); else if (t < s2) taruh(o, [0.1 + (i % 3) * 2.2 + (i > 2 ? 0.5 : 0), 0, i > 2 ? 1.2 : -1.6], 0.94 * k1); else if (t < s3) taruh(o, [1.0, 0, 1.2], 1.15 * k2);
      else { const q = maju(t, su - 0.5, 0.6), mun = halus(maju(t, su + 0.1, 0.7)); taruh(o, [campur(campur(5.2, 3.9, q), 4.55, mun), 0, 0.8], i ? 0 : 0.95 * hadir(t, s3 + 0.3)); }
      o.userData.atur(t + i * 0.3, { sibuk: t > s1 && t < s3 ? 1 : 0, cemas: t > su ? 1 : 0, lihat: [t > s3 || t < s1 ? -0.6 : 0, 0] });
    });
    akun.forEach((o, i) => { const kol = i % 6, br = Math.floor(i / 6), mn = s2 + 0.5 + i * 0.12; taruh(o, [2.55 + (kol % 3) * 0.98 + (kol > 2 ? 0.3 : 0), 0.55 + br * 1.05 + 3 * (1 - halus(maju(t, mn, 0.35))), kol > 2 ? -0.4 : 0.4], hadir(t, mn, s3 - 0.05)); });
    sp.forEach((o, i) => { taruh(o, [0.6 + (i % 2) * 2.9 + (i > 1 ? 0.7 : 0), 3.1 + Math.floor(i / 2) * 0.95 + goyang(t, i), 1.3], hadir(t, sm + i * 0.25, s3 - 0.05)); o.rotation.z = (i % 2 ? -1 : 1) * 0.09; });
    taruh(palang, [2.1, 1.05, 0.62], z); palang.rotation.z = kunci(t, [[s3 + 0.6, 0], [s3 + 1.0, 1.25], [su - 1.0, 1.25], [su - 0.5, 0]]);
    taruh(ca, [-0.9, 4.0, 1.5], 0.7 * hadir(t, s3 + 2.4)); taruh(X, [4.5, 3.3, 1.0], 0.7 * hadir(t, su + 0.1));
    kamBiasa(c, t, K);
    O.lencana('Manusia atau program?', 1130, 72, hadir(t, md, s1 - 0.1)); O.lencana('Bot tidak pernah lelah', 1130, 72, hadir(t, s1 + 0.4, s2 - 0.1)); O.lencana('Ribuan akun palsu', 1130, 72, hadir(t, s2 + 0.6, s3 - 0.1)); O.lencana('Cuma bot yang kesulitan', 1130, 72, hadir(t, s3 + 0.4));
  } };
}

// ---------- 2. huruf ----------
function huruf(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f59ab8', lantai: '#fbd9e4' });
  const orang = tokoh(), A = kertas('kucing7', { w: 5.2, h: 2.1 }), B = bot(), J = label('kucing7', 2.4, HIJAU, 0.46), ca = centang(), X = silang(), Q = Array.from({ length: 3 }, () => label('?', 0.7, KUNING, 0.46, TINTA)), bk = Array.from({ length: 4 }, (_, i) => kotak(1.5, 0.34, 1.1, ['#e2574c', BIRU, HIJAU, '#ef8a1d'][i], [0, 0, 0], 0.06)); scene.add(orang, A, B, J, ca, X, ...Q, ...bk);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), kb = K.W(1, 'Komputer') - 0.1, th = K.W(2, 'Tahun') - 0.1, an = K.W(2, '99,8%') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s2, kejut: t > an && t < s3 ? 1 : 0 });
    const m = halus(maju(t, s1 - 0.2, 0.6)), n = halus(maju(t, s2, 0.6)), e = halus(maju(t, s3 - 0.1, 0.5));
    taruh(A, campur(campur(campur([2.0, 2.8, 0], [1.6, 3.75, -0.3], m), [0.35, 1.35, 0.6], n), [2.0, 3.0, 0.4], e), campur(campur(campur(1.1, 0.85, m), 0.62, n), 1.0, e) * hadir(t, K.mulai), -0.05); A.rotation.z = Math.sin(t * 1.5) * 0.02;
    taruh(J, [0.0, 1.6 + goyang(t), 0.8], hadir(t, s1 + 0.7, s2 - 0.05)); taruh(ca, [1.5, 2.15, 1.0], 0.55 * hadir(t, s1 + 1.0, s2 - 0.05));
    const tb = hadir(t, s2, s3 - 0.1); bk.forEach((o, i) => { taruh(o, [2.95 + (i % 2) * 0.12, 0.18 + i * 0.34 + 2 * (1 - halus(maju(t, s2 + 0.2 + i * 0.3, 0.3))), 0.4], t > s2 + 0.2 + i * 0.3 ? tb : 0); });
    taruh(B, [t < s2 ? 4.2 : 4.6, 0, t < s2 ? 0.4 : 0.7], (t < s2 ? 1.05 : 0.92) * hadir(t, kb - 0.8)); B.userData.atur(t, { cemas: t < s2 ? 1 : 0, lihat: [-0.7, t < s2 ? 0.6 : 0], sibuk: t > s2 && t < th ? 1 : 0, angkat: t > an ? 1 : 0 });
    Q.forEach((o, i) => { taruh(o, [3.5 + i * 0.75, 3.0 + (i % 2) * 0.35 + goyang(t, i, 0.09), 0.9], 0.85 * hadir(t, kb + 0.3 + i * 0.2, s2 - 0.05)); }); taruh(X, [2.0, 3.0, 0.9], 1.4 * hadir(t, s3 + 1.0));
    kamBiasa(c, t, K);
    O.angka('99,8%', 'ketepatan AI', 'Google, 2014', 1230, 300, 0.7 * hadir(t, an, s3 - 0.05));
    O.lencana('Ujian zaman dulu', 1130, 72, hadir(t, K.mulai + 2, s1 - 0.1)); O.lencana('Komputer bingung', 1130, 72, hadir(t, kb, s2 - 0.1)); O.lencana('AI terus belajar', 1130, 72, hadir(t, s2 + 0.2, an - 0.1)); O.lencana('Ujian huruf tidak cukup lagi', 1130, 72, hadir(t, s3 + 0.3));
  } };
}

// ---------- 3. koran ----------
function koranBab(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), A = kertas('pagi', { w: 2.7, h: 1.4 }), B = kertas('merdeka', { w: 2.9, h: 1.4, penyok: 0.25, buram: 3, warna: '#f3e7c8' }), N = koran(), M = monitor(), l1 = label('ujian', 1.5, HIJAU, 0.38), l2 = label('dari tulisan lama', 2.9, '#8a5a2b', 0.34), k1 = label('pagi', 1.6, HIJAU, 0.44), k2 = label('merdeka', 2.1, BIRU, 0.44), ca = centang(), R = label('reCAPTCHA', 3.6, BIRU, 0.56), W = Array.from({ length: 3 }, (_, i) => label(['kota', 'merdeka', 'kabar'][i], 1.5, [HIJAU, BIRU, UNGU, '#c2410c', '#0f4f6e', MERAH][i], 0.34)), Q = label('?', 0.9, KUNING, 0.6, TINTA);
  scene.add(orang, A, B, N, M, l1, l2, k1, k2, ca, R, ...W, Q);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ln = K.W(0, 'Layanannya') - 0.1, kj = K.W(1, 'Kata pertama') - 0.1, uj = K.W(1, 'Itulah') - 0.1, bt = K.W(2, 'Jawaban') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > bt, kanan: t < ln ? 'pikir' : 'tunjuk' });
    const a = hadir(t, K.mulai, s3 - 0.05), pd = halus(maju(t, s2, 0.6)); 
    taruh(A, [campur(0.4, 0.1, pd), campur(2.9, 3.75, pd) + goyang(t), 0.3], campur(1, 0.7, pd) * a); taruh(B, [campur(3.7, 1.0, pd), campur(2.9, 2.05, pd) + goyang(t, 1), campur(0.3, 0.9, pd)], campur(1, 1.0, pd) * hadir(t, s1 + 0.4, s3 - 0.05)); taruh(R, [t < s1 ? 2.4 : 2.0, 1.3, 0.5], hadir(t, ln + 0.4, s1 - 0.05)); taruh(Q, [3.6, 2.9 + goyang(t, 2), 0.4], 1.3 * hadir(t, K.mulai + 1.6, s1 - 0.05));
    taruh(k1, [0.4, 1.55, 0.5], hadir(t, kj + 0.4, s2 - 0.05)); taruh(ca, [1.45, 1.85, 0.8], 0.45 * hadir(t, kj + 1.0, s2 - 0.05)); taruh(l1, [0.4, 4.15, 0.5], hadir(t, uj, s2 - 0.05));
    taruh(N, [t < s3 ? 4.1 : 0.1, 2.3, -0.4], (t < s3 ? 0.98 : 0.9) * hadir(t, s2 + 0.2), t < s3 ? -0.2 : 0.12); taruh(l2, [1.0, 1.0, 1.3], 0.9 * hadir(t, s2 + 0.6, bt)); const kp = halus(maju(t, bt + 0.3, 0.6)); taruh(k2, [1.0, campur(0.4, 0.92, kp), 1.3], hadir(t, bt, s3 - 0.05));
    const z = hadir(t, s3); taruh(M, [4.05, 0, 0], 0.72 * z, -0.12); M.userData.layar({ j: 'teks', n: Math.round(maju(t, s3 + 1, 5) * 64) / 4 });
    W.forEach((o, i) => { const p = ((t - s3) * 0.32 + 1 - i / 3) % 1, w = lompat([0.3, 2.5, 0.6], [4.0, 2.3, 0.6], 1.3, p); taruh(o, w, t > s3 + 0.5 ? 0.85 * Math.min(1, p * 7, (1 - p) * 7) : 0); });
    kamBiasa(c, t, K);
    O.lencana('Dipakai untuk hal lain?', 1130, 72, hadir(t, K.mulai + 2, s1 - 0.1)); O.lencana('Kata 1: sudah ada kuncinya', 1130, 72, hadir(t, kj, s2 - 0.1)); O.lencana('Kata 2: komputer gagal baca', 1130, 72, hadir(t, s2 + 0.3, s3 - 0.1)); O.lencana('Koran lama jadi teks digital', 1130, 72, hadir(t, s3 + 0.4));
  } };
}

// ---------- 4. lampu ----------
function lampuBab(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), V = mobil('#4f8df0', true), jl = grup(kotak(8.4, 0.08, 2.4, '#59658a', [0, 0.02, 0], 0.03), ...Array.from({ length: 7 }, (_, i) => kotak(0.6, 0.03, 0.1, '#ffffff', [-3.5 + i * 1.17, 0.07, 0], 0.01))), P = ['lampu', 'zebra', 'bus', 'sepeda'].map((j, i) => cetak(j, i, ['Lampu merah', 'Zebra cross', 'Bus', 'Sepeda'][i])), F = ['lampu', 'bus', 'pohon', 'mobil'].map((j, i) => cetak(j, i)), G = kisiCampur(), B = bot(), D = mobil('#a58bf5'), X = silang(), E = peta(), ca = centang(), L = siLampu();
  scene.add(orang, V, jl, ...P, ...F, G, B, D, X, E, ca, L);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ft = K.W(0, 'Banyak') - 0.1, ph = ['lampu merah', 'zebra', 'bus', 'sepeda'].map((f) => K.W(1, f) - 0.15), kt = K.W(2, 'Ini') - 0.1, bh = K.W(3, 'Google') - 0.1, mp = K.W(3, 'untuk memperbaiki') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s1 });
    const a = hadir(t, K.mulai, s1 - 0.05), d = hadir(t, s3, mp - 0.05); taruh(jl, [2.6, 0, 0.6], 0.92 * (a + d)); const xv = kunci(t, [[K.mulai, 6.5], [s1, 0.4]], (q) => q);
    taruh(V, [xv, 0.05, 0.6], 0.95 * a); V.userData.atur(t); taruh(L, [5.0, 0, -1.3], 0.8 * a); L.userData.atur(t, { lihat: [-0.6, 0], joget: 1 });
    F.forEach((o, i) => { const mn = ft + i * 0.65, p = halus(maju(t, mn, 0.6)); taruh(o, campur([xv, 2.8, 0.6], [-0.7 + i * 1.6, 4.0 + (i % 2 ? 0.12 : -0.12), 0.2], p), 0.68 * hadir(t, mn, s1 - 0.05)); o.rotation.z = (i % 2 ? 1 : -1) * 0.05; });
    P.forEach((o, i) => { taruh(o, [0.7 + (i % 2) * 3.0, 3.85 - Math.floor(i / 2) * 2.5 + goyang(t, i, 0.03), 0.3], 0.98 * hadir(t, ph[i], s2 - 0.05)); o.rotation.z = (i % 2 ? 1 : -1) * 0.03; });
    const g = hadir(t, s2, s3 - 0.05); taruh(G, [0.8, 2.5, 0], 0.8 * g, 0.06); G.userData.atur((i) => (CAMPURAN[i] === 'lampu' ? hadir(t, s2 + 0.6 + (i / 4) * 0.55) : 0)); taruh(B, [4.05, 0, 0.8], 1.1 * g); B.userData.atur(t, { lihat: [-0.7, 0.3], angkat: t > kt ? 0.6 : 0 });
    taruh(D, [kunci(t, [[s3, 5.2], [mp, 1.6]]), 0.05, 0.6], 1.2 * d); D.userData.atur(t); taruh(X, [2.3, 3.55, 1.0], 0.9 * hadir(t, bh + 0.3, mp - 0.05)); taruh(E, [2.4, 2.35, 0.2], 1.15 * hadir(t, mp), -0.08); taruh(ca, [4.6, 3.95, 0.9], 0.75 * hadir(t, mp + 0.7));
    kamBiasa(c, t, K);
    O.titik('Oh, ini lampu merah!', [4.0, 3.05, 0.8], 0.95 * hadir(t, kt, s3 - 0.1)); O.titik('Mobil tanpa sopir?', [D.position.x, 2.3, 0.6], t < bh ? hadir(t, s3 + 0.3, bh) : 0);
    O.lencana('Soal baru: foto jalanan', 1130, 72, hadir(t, K.mulai + 1.9, s1 - 0.1)); O.lencana('Isinya benda di jalan', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Kamu ikut mengajari komputer', 1130, 72, hadir(t, s2 + 0.4, s3 - 0.1)); O.lencana('Kata Google: untuk peta', 1130, 72, hadir(t, bh + 0.2));
  } };
}

// ---------- 5. gerak ----------
function gerak(K) {
  const scene = panggung({ atas: '#bccbfb', bawah: '#eaf0ff', tirai: '#93a9f3', lantai: '#d6e0fc' });
  const orang = tokoh(), G = kisiCampur(), B = bot('#b59be8'), M = monitor(), C = kursor(), J = Array.from({ length: 26 }, () => { const q = bola(0.065, '#ff7a3c', [0, 0, 0], 10); q.castShadow = false; return q; }), E = Array.from({ length: 3 }, () => kue()), Z = kaca(), L = siLampu(), ca = centang(); scene.add(orang, G, B, M, C, ...J, ...E, Z, L, ca);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), th = K.W(0, 'Tahun') - 0.1, ls = K.W(0, 'lolos') - 0.1, ct = K.W(1, 'mencentang') - 0.2, gm = K.W(1, 'gerak') - 0.1, ck = K.W(2, 'cookie') - 0.4, rg = K.W(3, 'Kalau meragukan') - 0.1;
  const jalur = (p) => [campur(4.6, 0.62, p) + Math.sin(p * 9) * 0.28, campur(1.3, 2.62, p) + Math.sin(p * 13 + 1) * 0.3 * (1 - p), 0.55];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s3 && t < rg, kejut: t > ls && t < s1 ? 1 : 0 });
    const a = hadir(t, K.mulai, s1 - 0.05); taruh(G, [0.8, 2.5, 0], 0.8 * a, 0.06); G.userData.atur((i) => (CAMPURAN[i] === 'lampu' ? hadir(t, th + (i / 4) * 0.5) : 0)); taruh(B, [4.05, 0, 0.8], 1.15 * a); B.userData.atur(t, { lihat: [-0.7, 0.3], sibuk: t < ls ? 1 : 0, angkat: t > ls ? 1 : 0 });
    const m = hadir(t, s1), hs = t > s3 && t < rg; taruh(M, [2.2, 0, 0], 1.08 * m); M.userData.layar({ j: 'kotak', on: hs });
    const p = halus(maju(t, ct, 2.4)); taruh(C, jalur(p), 0.95 * hadir(t, s1 + 0.4, rg)); J.forEach((o, i) => { const q = i / 26; taruh(o, jalur(q), q < p ? 1.0 * hadir(t, gm - 0.6, s3) : 0); });
    E.forEach((o, i) => { taruh(o, [0.4 + i * 1.85, 1.35 + goyang(t, i), 1.2], 1.15 * hadir(t, s2 + 0.2 + i * 0.2, s3 - 0.05)); o.rotation.z = Math.sin(t * 2 + i) * 0.15; o.userData.atur(t + i); }); taruh(Z, [campur(0.2, 4.1, (Math.sin((t - ck) * 1.6) + 1) / 2), 1.5, 1.9], 1.05 * hadir(t, s2 + 0.8, s3 - 0.05));
    taruh(ca, [4.5, 4.35, 0.6], 0.8 * hadir(t, s3 + 0.6, rg)); const lk = maju(t, rg + 0.5, 0.6); taruh(L, [2.2, 0.9 * (1 - lk) * 0, 1.7], 0.92 * hadir(t, rg + 0.5)); L.userData.atur(t, { joget: 1 });
    kamBiasa(c, t, K);
    O.lencana('2024: AI lolos ujian gambar', 1130, 72, hadir(t, th, s1 - 0.1)); O.lencana('Gerak mouse bisa dilihat', 1130, 72, hadir(t, gm, s2 - 0.1)); O.lencana('Cookie bisa diperiksa', 1130, 72, hadir(t, ck, s3 - 0.1)); O.lencana('Wajar? Langsung lolos', 1130, 72, hadir(t, s3 + 0.3, rg - 0.05)); O.lencana('Meragukan? Kerjakan ujian', 1130, 72, hadir(t, rg + 0.2)); O.titik('Halo lagi!', [2.7, 4.3, 1.7], hadir(t, rg + 1.1));
  } };
}

// ---------- 6. palsu ----------
function palsu(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), S = siLampu({ palsu: true }), M = monitor(), T = [tombol('Win', 1.35), tombol('R'), tombol('Tempel', 2.0), tombol('Enter', 1.8)], X = silang(), g = buatGembok(), pw = Array.from({ length: 3 }, () => label('password', 2.0, UNGU, 0.38)), B = bot('#6d6488'), C = kursor(), ca = centang(); scene.add(orang, S, M, ...T, X, g, ...pw, B, C, ca);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tk = [K.W(1, 'Windows') - 0.1, K.W(1, 'R,') - 0.1, K.W(1, 'menempelkan') - 0.1, K.W(1, 'Enter') - 0.1], cr = K.W(2, 'Itu bisa') + 0.4, tp = K.W(3, 'tutup') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t < s3 ? 0.9 : 0, senyum: t > tp, kanan: t > s2 && t < cr ? 'depan' : 'tunjuk' });
    taruh(M, [2.2, t > s1 && t < cr ? 0 : 0, t > s1 && t < cr ? -1.2 : -0.3], 1.0 * (hadir(t, K.mulai, cr) + hadir(t, s3))); M.userData.layar(t > tp + 0.5 ? { j: 'tutup' } : { j: 'palsu', n: t < s1 ? 0 : t < tk[2] ? 1 : t < tk[3] ? 2 : 3 });
    taruh(S, [2.2, 0, 1.2], 0.9 * hadir(t, K.mulai + 1.7, s1 - 0.05)); S.userData.atur(t, { joget: 1, lihat: [-0.4, 0] });
    T.forEach((o, i) => { const tekan = Math.exp(-Math.max(0, t - tk[i] - 0.45) * 7) * (t > tk[i] + 0.45 ? 1 : 0); taruh(o, [[-0.35, 0.95, 2.5, 4.35][i], 0.95 - tekan * 0.15, 1.7], 0.8 * hadir(t, tk[i], cr - 0.05)); }); taruh(X, [2.2, 2.2, 2.4], 2.1 * hadir(t, s2, cr - 0.05));
    const b = hadir(t, cr, s3 - 0.05); taruh(B, [4.05, 0, 0.8], 1.2 * b); B.userData.atur(t, { sibuk: 1, lihat: [-0.6, 0] }); taruh(g, [0.4, 1.6, 0.4], 1.9 * b); g.children[1].position.set(0.24, 0.34, 0); pw.forEach((o, i) => { const p = ((t - cr) * 0.45 + i / 3) % 1; taruh(o, lompat([0.5, 2.0, 0.9], [4.5, 2.2, 1.0], 1.5, p), 0.95 * b * Math.min(1, p * 6, (1 - p) * 6)); });
    taruh(C, campur([3.4, 1.4, 0.4], [4.32, 4.05, 0.4], halus(maju(t, tp - 0.9, 0.9))), 0.95 * hadir(t, s3 + 0.5, tp + 1.2)); taruh(ca, [4.7, 1.5, 0.8], 0.85 * hadir(t, tp + 0.9));
    kamBiasa(c, t, K);
    O.lencana('CAPTCHA palsu!', 1130, 72, hadir(t, K.mulai + 1.7, s1 - 0.1)); O.lencana('Disuruh menekan tombol ini?', 1130, 72, hadir(t, s1 + 0.4, s2 - 0.1)); O.lencana('Jangan diikuti!', 1130, 72, hadir(t, s2, cr - 0.05)); O.lencana('Password kamu dicuri', 1130, 72, hadir(t, cr + 0.1, s3 - 0.1)); O.lencana('Langsung tutup halamannya', 1130, 72, hadir(t, tp - 0.4));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffcf9e', bawah: '#fff0dd', tirai: '#f7ab62', lantai: '#fbdfbf' });
  const orang = tokoh(), L = siLampu(), B = bot(), P = ['zebra', 'sepeda', 'bus'].map((j, i) => cetak(j, i, ['Zebra cross', 'Sepeda', 'Bus'][i])), G = label('ujian', 1.6, HIJAU, 0.42), H = label('pelajaran', 2.3, BIRU, 0.42); scene.add(orang, L, B, ...P, G, H);
  const s1 = K.S(1), s2 = K.S(2), uj = K.W(0, 'ujian') - 0.1, pl = K.W(0, 'pelajaran') - 0.1, akhir = K.E(2) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s2 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)), a = hadir(t, K.mulai, s1 - 0.05) + hadir(t, s2);
    taruh(orang, [campur(-4.0, -3.4, e), 0, 0.3], 0.95); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    taruh(L, [1.0, 0, 0.3], campur(0.95, 0.72, halus(maju(t, s2 - 0.3, 0.1))) * a); L.userData.atur(t, { joget: 1, on: d ? Math.floor(t * 2) % 3 : 0, lihat: d ? [0, 0] : [-0.5, 0] }); taruh(B, [4.0, 0, 0.5], 1.15 * a); B.userData.atur(t, { lihat: d ? [0, 0] : [-0.7, 0.2], angkat: d ? 0.8 + Math.sin(t * 9) * 0.2 : 0 });
    taruh(G, [1.0, 4.2, 0.7], hadir(t, uj, s1 - 0.05)); taruh(H, [4.0, 3.4, 0.7], hadir(t, pl, s1 - 0.05));
    P.forEach((o, i) => { taruh(o, [0.0 + i * 2.35, 2.7 + (i % 2) * 0.4 + goyang(t, i), 0.3], 1.1 * hadir(t, s1 + 0.3 + i * 0.4, s2 - 0.05)); o.rotation.z = (i - 1) * -0.06; });
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
    O.lencana('Ujian sekaligus pelajaran', 1130, 72, hadir(t, pl, s1 - 0.1)); O.lencana('Tulis di komentar', 1240, 72, hadir(t, K.W(1, 'Tulis') - 0.1, s2 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#8a3d00');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#ffcf9e', bawah: '#fff4e6', tirai: '#f7ab62', lantai: '#fbdfbf' });
  const orang = tokoh(), L = siLampu(), B = bot(), P = [cetak('bus')];
  taruh(orang, [-4.05, -0.98, 0.4], 1.05, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.2] });
  taruh(L, [0.35, -0.75, 1.0], 0.85, 0.1); L.userData.atur(0.9, { lihat: [0.4, 0] }); taruh(B, [4.1, -0.75, 1.0], 1.12, -0.2); B.userData.atur(0.9, { cemas: 1, lihat: [-0.7, 0] }); P.forEach((o, i) => { taruh(o, [2.4, 1.0, 0.3], 1.0); o.rotation.z = -0.08; });
  scene.add(orang, L, B, ...P);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['KENAPA HARUS', 'LAMPU MERAH?'], 'RAHASIA CAPTCHA'); } };
}

export const BAB = { pembuka, penjaga, huruf, koran: koranBab, lampu: lampuBab, gerak, palsu, penutup };
export const WARNA_BAB = { pembuka: ['#ffcf9e', '#8a3d00'], penjaga: ['#a9e0f5', '#0f4f6e'], huruf: ['#ffc3d6', '#8c1d45'], koran: ['#ffe08a', '#7a4a00'], lampu: ['#a4ecbf', '#14603a'], gerak: ['#bccbfb', '#2b3c9b'], palsu: ['#ffb9a3', '#8c2a12'], penutup: ['#ffcf9e', '#8a3d00'] };
