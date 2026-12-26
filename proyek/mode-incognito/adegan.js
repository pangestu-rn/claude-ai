// Delapan bab "Apakah mode incognito benar-benar rahasia?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  TINTA, bahan, bola, buatGembok, campur, centang, cincin, grup, hadir, halus, jepit, kanvas, kotak, kotakBulat, kunci,
  layar, lompat, maju, panggung, papan, server, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', TERANG = '#2fbf7f', GELAP = '#1b2340', MALAM = '#2b3358';
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.06) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const kamTinggi = (c) => kam(c, [0, 5.4, 12.2], [0, 1.75, 0]); // supaya jejak di lantai terlihat
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.2, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const lingkar = (x, a, b, r, w) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); };
const segi = (x, p, w) => { x.beginPath(); p.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); x.closePath(); x.fillStyle = w; x.fill(); };

// ---------- gambar 2D ----------
function kado2d(x, a, b, s, w = '#e2574c') { kotakBulat(x, a, b + s * 0.3, s, s * 0.7, s * 0.06, w); x.fillStyle = KUNING; x.fillRect(a + s * 0.42, b + s * 0.3, s * 0.16, s * 0.7); kotakBulat(x, a - s * 0.05, b + s * 0.24, s * 1.1, s * 0.2, s * 0.05, w); x.fillRect(a + s * 0.42, b + s * 0.24, s * 0.16, s * 0.2); x.strokeStyle = KUNING; x.lineWidth = s * 0.08; for (const d of [-1, 1]) { x.beginPath(); x.ellipse(a + s * (0.5 + d * 0.16), b + s * 0.13, s * 0.15, s * 0.09, d * -0.4, 0, 7); x.stroke(); } }
/** Jendela browser, satuan 900 x 600. s: { g gelap, u alamat, j isi, ... } */
function peramban(x, w, h, s) {
  const G = !!s.g, latar = G ? '#262c49' : '#f7faff', tinta = G ? '#f2f5ff' : TINTA;
  x.fillStyle = latar; x.fillRect(0, 0, w, h); x.fillStyle = G ? '#141830' : BIRU; x.fillRect(0, 0, w, 112);
  ['#ff7a6b', '#ffcf3f', '#5fdc9b'].forEach((c, i) => lingkar(x, 48 + i * 46, 56, 15, c));
  kotakBulat(x, 190, 22, w - 220, 68, 34, G ? '#3a4268' : '#ffffff'); tulis(x, s.u ?? 'Mode incognito', 226, 58, 42, tinta, 'left', 800, w - 290);
  const judul = (q, y = 185) => tulis(x, q, w / 2, y, 62, tinta, 'center', 900, w - 60);
  if (s.j === 'riwayat') { judul('Riwayat'); [['19.02', 'kado ulang tahun'], ['19.10', 'resep soto'], ['19.25', 'jadwal bola']].forEach(([a, b], i) => { const y = 240 + i * 115; kotakBulat(x, 50, y, w - 100, 98, 24, i === 0 ? '#ffe28a' : '#e4ebf8'); tulis(x, a, 84, y + 52, 42, ABU, 'left', 800); tulis(x, b, 250, y + 52, 54, TINTA, 'left'); }); }
  else if (s.j === 'kosong') { judul('Riwayat'); x.setLineDash([22, 16]); x.lineWidth = 7; x.strokeStyle = '#a9b4cc'; x.strokeRect(110, 260, w - 220, 270); x.setLineDash([]); tulis(x, 'kosong', w / 2, 398, 80, ABU); }
  else if (s.j === 'login') { judul('Masuk ke akun'); [['Nama', 'pangestu'], ['Password', '••••••••']].forEach(([a, b], i) => { const y = 245 + i * 118; kotakBulat(x, 110, y, w - 220, 98, 24, '#ffffff'); tulis(x, a, 142, y + 52, 38, ABU, 'left', 800); tulis(x, b.slice(0, s.n ?? 99), 350, y + 52, 52, TINTA, 'left'); }); kotakBulat(x, 260, 488, w - 520, 92, 46, TERANG); tulis(x, 'Login', w / 2, 536, 56, '#ffffff'); }
  else if (s.j === 'kado') { judul('Kado ulang tahun', 180); ['#e2574c', '#3aa7d8', '#8a63e6'].forEach((c, i) => { kotakBulat(x, 40 + i * 278, 240, 262, 320, 26, '#ffffff'); kado2d(x, 95 + i * 278, 280, 150, c); kotakBulat(x, 75 + i * 278, 475, 190, 30, 15, '#c9d3e8'); }); }
  else if (s.j === 'gambar') { judul('Unduhan', 180); kotakBulat(x, 240, 235, 420, 345, 26, '#ffffff'); kado2d(x, 350, 260, 200); tulis(x, 'kado-kejutan.jpg', w / 2, 530, 46, TINTA); }
  else if (s.j === 'akun') { lingkar(x, w / 2, 270, 95, s.w); lingkar(x, w / 2, 240, 40, '#ffffff'); x.beginPath(); x.arc(w / 2, 352, 66, Math.PI, 0); x.fillStyle = '#ffffff'; x.fill(); tulis(x, s.n, w / 2, 470, 88, tinta); }
}
const layarJendela = (awal) => kanvas(900, 600, (x, w, h, s) => { x.save(); x.beginPath(); x.roundRect(0, 0, w, h, 30); x.clip(); peramban(x, w, h, s ?? awal); x.restore(); });

// ---------- tokoh dan benda ----------
function topi(w = '#20243f') { return grup(tabung(1.0, 1.0, 0.1, w, [0, 0.05, 0], 40), tabung(0.56, 0.66, 0.62, w, [0, 0.38, 0], 36), tabung(0.68, 0.68, 0.15, '#8a63e6', [0, 0.17, 0], 36)); }
/** Kostum agen untuk tokoh: topi dan kacamata hitam, dipasang di kepala. */
function menyamar(orang) {
  const h = topi(), k = grup(...[-0.44, 0.44].map((x) => kotak(0.62, 0.52, 0.06, '#14182c', [x, 0.92, 0.86], 0.08)), ...[-0.5, 0.38].map((x) => { const q = kotak(0.1, 0.26, 0.02, '#5a648f', [x, 0.98, 0.9], 0.02); q.rotation.z = -0.5; return q; }), kotak(0.32, 0.08, 0.06, '#14182c', [0, 1.02, 0.86], 0.02));
  orang.userData.kepala.add(h, k);
  return (q) => { h.position.set(0, 2.14 + (1 - jepit(q)) * 1.4, 0); h.scale.set(1.25 * Math.max(q, 1e-4), 1.1 * Math.max(q, 1e-4), 1.25 * Math.max(q, 1e-4)); h.visible = k.visible = q > 0.01; };
}
/** Jendela browser berkaki. atur(t, { g gelap, muka, s isi layar, topi 0..1 }). */
function jendela() {
  const k = layarJendela({ j: 'muka', u: 'tokobuku.contoh' }), b = grup(kotak(3.8, 2.6, 0.3, '#ffffff', [0, 0, 0], 0.14), layar(3.6, 2.4, k.tex, [0, 0, 0.157]));
  const m = [wajah(0.5, 0.2, 0.17, -0.1), wajah(0.5, 0.17, 0.2, -0.1)], lensa = [-0.5, 0.5].map((x) => { const q = tabung(0.35, 0.35, 0.04, '#ffffff', [x, -0.1, 0.19], 32); q.rotation.x = Math.PI / 2; q.castShadow = false; return q; }), kc = grup(...lensa, ...[-0.5, 0.5].map((x) => cincin(0.36, 0.05, '#9aa6d6', [x, -0.1, 0.24])), kotak(0.3, 0.06, 0.06, '#9aa6d6', [0, -0.08, 0.24], 0.02)), h = topi('#3a2a80');
  m[1].children[2].material = bahan('#f2f5ff'); b.add(...m, kc, h); const kaki = [-0.7, 0.7].map((x) => { const q = kotak(0.3, 0.5, 0.32, MALAM, [x, 0.25, 0], 0.1); return q; }), g = grup(b, ...kaki);
  g.userData.atur = (t, { g: G = 0, muka = 1, s = {}, topi: q = G ? 1 : 0, cemas = 0, lihat = [0, 0], jalan = 0 } = {}) => {
    k.ulang({ j: 'muka', u: G ? 'Mode incognito' : 'tokobuku.contoh', ...s, g: G }); b.position.y = 1.75 + Math.sin(t * 2.4) * 0.025 + jalan * Math.abs(Math.sin(t * 9)) * 0.12; b.rotation.z = Math.sin(t * 1.7) * 0.012;
    m.forEach((o, i) => { o.visible = !!muka && i === (G ? 1 : 0); o.userData.atur(t, lihat, cemas); }); m[1].children[2].position.y -= 0.36; kc.visible = !!muka && !!G; taruh(h, [0, 1.2 + (1 - jepit(q)) * 1.3, 0], q * 1.15); h.rotation.z = -0.08;
  };
  g.userData.atur(0);
  return g;
}
/** Buku catatan berdiri, baris muncul satu per satu. ulang({ n }). */
function buku(judul, baris, warna = BIRU) {
  const k = kanvas(560, 720, (x, w, h, s) => { x.fillStyle = '#fffdf3'; x.fillRect(0, 0, w, h); x.fillStyle = warna; x.fillRect(0, 0, w, 126); tulis(x, judul, w / 2, 68, 66, '#ffffff', 'center', 900, w - 50); x.strokeStyle = '#c4d2ec'; x.lineWidth = 4; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(36, 236 + i * 112); x.lineTo(w - 36, 236 + i * 112); x.stroke(); }
    baris.slice(0, s?.n ?? 0).forEach((q, i) => tulis(x, q, 48, 196 + i * 112, 56, TINTA, 'left', 800, w - 90)); });
  const g = grup(kotak(2.9, 3.6, 0.3, warna, [0, 0, 0], 0.1), layar(2.62, 3.37, k.tex, [0, -0.03, 0.157])); for (let i = 0; i < 6; i++) { const c = cincin(0.13, 0.035, '#cfd6e4', [-1.05 + i * 0.42, 1.8, 0.02]); c.rotation.y = Math.PI / 2; g.add(c); }
  g.userData.layar = (n) => k.ulang({ n });
  return g;
}
function pensil() { const u = tabung(0.13, 0.01, 0.35, '#f3dfc8', [0, 0.17, 0], 12); return grup(u, tabung(0.13, 0.13, 1.3, KUNING, [0, 1.0, 0], 12), tabung(0.135, 0.135, 0.22, '#e58a93', [0, 1.75, 0], 12)); }
function cookie() { const g = grup(), d = tabung(0.85, 0.85, 0.28, '#d99a55', [0, 0, 0], 40); d.rotation.x = Math.PI / 2; g.add(d); [[-0.4, 0.42], [0.35, 0.5], [0.55, -0.1], [-0.6, -0.12], [0.1, -0.62], [-0.3, -0.5]].forEach(([a, b]) => g.add(bola(0.11, '#5a3218', [a, b, 0.14], 12))); const m = wajah(0.22, 0.1, 0.15, 0.05); g.add(m); g.userData.atur = (t) => m.userData.atur(t); return g; }
function tong() { const g = grup(tabung(0.95, 0.72, 1.6, '#8a96b8', [0, 0.82, 0], 32), tabung(1.02, 1.02, 0.14, ABU, [0, 1.62, 0], 32)); for (let i = 0; i < 5; i++) { const a = -0.8 + i * 0.4; g.add(kotak(0.08, 1.15, 0.05, ABU, [Math.sin(a) * 0.86, 0.82, Math.cos(a) * 0.86], 0.02)); } return g; }
function laptop(awal) { const k = layarJendela(awal), g = grup(kotak(4.3, 2.95, 0.16, '#2a3963', [0, 1.7, 0], 0.12), layar(4.05, 2.7, k.tex, [0, 1.7, 0.087]), kotak(4.5, 0.16, 1.7, '#dfe5f2', [0, 0.1, 0.8], 0.07), kotak(3.7, 0.03, 0.85, '#aab4cb', [0, 0.19, 0.65], 0.01)); g.userData.layar = (s) => k.ulang(s); return g; }
function tapak(w = '#6b4a35') { const a = tabung(0.17, 0.17, 0.03, w, [0, 0.03, -0.1], 20), b = tabung(0.12, 0.12, 0.03, w, [0, 0.03, 0.2], 20); a.scale.z = 1.35; for (const o of [a, b]) o.castShadow = false; const g = grup(a, b); g.rotation.y = -Math.PI / 2; return grup(g); }
const barisTapak = (n, w) => Array.from({ length: n }, () => tapak(w));
function sapu() { const b = tabung(0.22, 0.55, 0.75, '#e8b64c', [0, 0.4, 0], 20); b.scale.z = 0.5; return grup(b, tabung(0.26, 0.24, 0.16, '#e2574c', [0, 0.82, 0], 20), tabung(0.07, 0.07, 2.3, '#a8713a', [0, 1.95, 0], 12)); }
function rumah() { const at = tabung(0.02, 2.35, 1.5, '#e2574c', [0, 3.35, 0], 4); at.rotation.y = Math.PI / 4; return grup(kotak(2.9, 2.7, 2.5, '#fff3dc', [0, 1.35, 0], 0.08), at, kotak(0.8, 1.6, 0.1, '#a8713a', [-0.55, 0.8, 1.27], 0.05), bola(0.07, KUNING, [-0.28, 0.8, 1.35], 12), kotak(0.85, 0.85, 0.08, '#8fd3f5', [0.7, 1.5, 1.27], 0.05), kotak(0.07, 0.85, 0.05, '#ffffff', [0.7, 1.5, 1.32], 0.01), kotak(0.85, 0.07, 0.05, '#ffffff', [0.7, 1.5, 1.32], 0.01)); }
/** Menara penyedia internet dengan satu mata besar yang mengikuti. */
function mata(r = 0.5) { const p = grup(bola(r * 0.5, '#20222b', [0, 0, r * 0.66], 18), bola(r * 0.16, '#ffffff', [-r * 0.16, r * 0.2, r * 1.1], 10)), g = grup(bola(r, '#ffffff', [0, 0, 0]), p); g.userData.atur = (t, l = [0, 0]) => { p.rotation.set(-l[1] * 0.6, l[0] * 0.6, 0); g.scale.y = g.scale.x * ((t + 0.8) % 3.2 < 0.12 ? 0.15 : 1); }; return g; }
function menara() {
  const g = grup(kotak(1.9, 0.3, 1.3, '#7a8cf0', [0, 0.15, 0], 0.1)), m = mata(0.62); for (const s of [-1, 1]) { const q = kotak(0.17, 3.3, 0.17, '#e2574c', [s * 0.42, 1.75, 0], 0.05); q.rotation.z = s * 0.17; g.add(q); } for (let i = 0; i < 4; i++) g.add(kotak(1.25 - i * 0.24, 0.12, 0.14, '#ffffff', [0, 0.75 + i * 0.68, 0], 0.03));
  m.position.set(0, 3.75, 0.1); g.add(m); const gel = [1, 2].flatMap((i) => [-1, 1].map((s) => { const c = cincin(0.62 + i * 0.32, 0.06, '#7a8cf0', [0, 3.75, 0], 1.3); c.rotation.z = s > 0 ? -0.65 : Math.PI - 0.65; g.add(c); return [c, i]; }));
  g.userData.atur = (t, l) => { m.userData.atur(t, l); gel.forEach(([c, i]) => { c.visible = (t * 2) % 3 > i - 0.6; }); };
  g.userData.atur(0); return g;
}
function kantor() { const g = grup(kotak(3.0, 3.7, 1.6, '#f2a13a', [0, 1.85, 0], 0.12), kotak(3.2, 0.24, 1.8, '#c2610c', [0, 3.75, 0], 0.06), kotak(0.9, 1.0, 0.1, '#7a3410', [0, 0.5, 0.82], 0.05)), m = wajah(0.55, 0.22, 0.84, 1.75); g.add(m); for (const x of [-0.9, 0, 0.9]) g.add(kotak(0.62, 0.62, 0.08, '#fff3c4', [x, 2.95, 0.81], 0.05)); const p = label('Kantor / sekolah', 2.6, GELAP, 0.28); p.position.set(0, 4.15, 0.5); g.add(p); g.userData.atur = (t, l) => m.userData.atur(t, l); g.userData.atur(0); return g; }
function mapUnduhan() { const n = papan(2.1, 0.6, [['Unduhan', 0.38, '#ffffff']], { warna: BIRU, tebal: 0.08 }), k = kanvas(300, 380, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); kado2d(x, 65, 40, 170); tulis(x, 'kado.jpg', 150, 260, 48, TINTA); }), f = grup(kotak(1.7, 2.1, 0.08, '#ffffff', [0, 0, 0], 0.04), layar(1.6, 2.0, k.tex, [0, 0, 0.045])); n.position.set(0, 0.85, 0.42); const g = grup(kotak(3.3, 2.5, 0.14, '#e0a72c', [0, 1.35, -0.3], 0.1), kotak(1.2, 0.4, 0.14, '#e0a72c', [-0.95, 2.7, -0.3], 0.1), f, kotak(3.3, 1.7, 0.14, '#ffc94a', [0, 0.9, 0.3], 0.1), n); g.userData.atur = (k2) => { f.position.set(0.35, campur(1.3, 2.35, k2), 0); f.rotation.z = -0.08; }; g.userData.atur(0); return g; }
function pembatas() { const k = kanvas(420, 640, (x, w, h) => { segi(x, [[0, 0], [w, 0], [w, h], [w / 2, h - 130], [0, h]], '#e2574c'); x.translate(w / 2, 245); segi(x, Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 62 : 145, a = -Math.PI / 2 + (i * Math.PI) / 5; return [Math.cos(a) * r, Math.sin(a) * r]; }), '#ffe07a'); x.setTransform(1, 0, 0, 1, 0, 0); }); const p = layar(1.9, 2.9, k.tex, [0, 0, 0.1]), b = grup(kotak(1.9, 2.3, 0.18, '#e2574c', [0, 0.3, 0], 0.03), p); return b; }
function kado() { const g = grup(kotak(1.9, 1.5, 1.6, '#e2574c', [0, 0.75, 0], 0.08), kotak(2.08, 0.42, 1.78, '#c9443a', [0, 1.62, 0], 0.07), kotak(0.36, 1.86, 1.82, KUNING, [0, 0.94, 0], 0.03)); for (const s of [-1, 1]) { const c = cincin(0.34, 0.1, KUNING, [s * 0.36, 2.08, 0]); c.scale.y = 0.65; c.rotation.z = s * 0.45; g.add(c); } return g; }
function kartu() { const k = kanvas(860, 540, (x, w, h) => { x.fillStyle = '#bfe3ff'; x.fillRect(0, 0, w, h); x.fillStyle = BIRU; x.fillRect(0, 0, w, 116); tulis(x, 'KTP', w / 2, 64, 84, '#ffffff'); kotakBulat(x, 50, 160, 260, 330, 20, '#ffe9b8'); kotakBulat(x, 105, 235, 150, 140, 24, '#f3dfc8'); kotakBulat(x, 95, 205, 170, 60, 20, '#4a332a'); lingkar(x, 150, 305, 13, TINTA); lingkar(x, 210, 305, 13, TINTA); kotakBulat(x, 90, 380, 180, 110, 26, BIRU); tulis(x, 'Pangestu', 350, 205, 72, TINTA, 'left'); [300, 200, 330].forEach((l, i) => kotakBulat(x, 350, 275 + i * 68, l, 32, 16, '#7fa9d6')); }); return grup(kotak(4.1, 2.62, 0.14, '#ffffff', [0, 0, 0], 0.12), layar(3.9, 2.45, k.tex, [0, 0, 0.078])); }
function virus() { const g = grup(bola(0.72, '#7bbf4a', [0, 0, 0])); for (let i = 0; i < 12; i++) { const y = 1 - (i / 11) * 2, r = Math.sqrt(1 - y * y), a = i * 2.4; g.add(bola(0.17, '#4f8f2b', [Math.cos(a) * r * 0.85, y * 0.85, Math.sin(a) * r * 0.85], 12)); } const m = wajah(0.25, 0.12, 0.7, 0.08); g.add(m); g.userData.atur = (t) => { m.userData.atur(t); g.rotation.z = Math.sin(t * 3) * 0.2; }; return g; }
/** Lembar halaman: alamat terlihat, isi terkunci. */
function halaman() { const k = kanvas(860, 700, (x, w, h, s) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); kotakBulat(x, 34, 34, w - 68, 130, 40, '#ffe28a'); tulis(x, 'tokobuku.contoh', w / 2, 103, 76, TINTA, 'center', 900, w - 130); if (s) { x.fillStyle = '#4a5684'; x.fillRect(34, 200, w - 68, h - 234); for (let i = 0; i < 24; i++) tulis(x, '#%&@*?$'[(i * 5) % 7], 100 + (i % 8) * 95, 275 + ((i / 8) | 0) * 150, 62, '#7d8bbd'); } else { tulis(x, 'Novel pilihan', 50, 255, 66, TINTA, 'left'); for (let i = 0; i < 4; i++) kotakBulat(x, 50, 330 + i * 80, i % 2 ? 520 : 740, 38, 19, '#c9d3e8'); } }); const g = grup(kotak(4.3, 3.5, 0.16, '#ffffff', [0, 0, 0], 0.1), layar(4.15, 3.38, k.tex, [0, 0, 0.085])); g.userData.kunci = (s) => k.ulang(s); return g; }

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), samar = menyamar(orang), J = jendela(), M = [mata(0.5), mata(0.62), mata(0.45), mata(0.55)];
  scene.add(orang, J, ...M);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), gl = K.W(0, 'gelap') - 0.25, ag = K.W(1, 'agen') - 0.2, judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    const e = halus(maju(t, judul, 0.6)); taruh(orang, [campur(-4.0, -3.8, e), 0, 0.4], 0.92); samar(hadir(t, ag));
    orang.userData.atur(t, { kanan: t > ag && t < s2 ? 'pinggang' : t > s2 && t < s3 ? 'pikir' : 'tunjuk', kiri: t > ag && t < s2 ? 'pinggang' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t < s2 || t > s3 });
    taruh(J, [1.7, 0, campur(0.2, 0.7, e)], campur(1.12, 0.7, e) * hadir(t, -1)); J.userData.atur(t, { g: t > gl ? 1 : 0, topi: hadir(t, gl + 0.15), cemas: t > s2 + 0.3 && t < s3 ? 1 : 0, lihat: [t > s2 ? Math.sin(t * 3) * 0.8 : -0.4, 0] });
    M.forEach((o, i) => { taruh(o, [[-1.35, 4.75, 4.55, -1.1][i], [3.1, 3.5, 1.4, 1.3][i] + goyang(t, i), -0.2], hadir(t, s2 + 0.1 + i * 0.13, judul)); o.userData.atur(t, [i % 3 ? -0.9 : 0.9, 0]); });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.3]], [judul, [0, 3, 11.8]]]));
    O.lencana('Agen rahasia?', 1240, 100, hadir(t, ag + 0.2, s2 - 0.05)); O.lencana('Apa benar begitu?', 1240, 100, hadir(t, s2 + 0.1, s3));
    if (t > judul) O.judulBesar(['Incognito,', 'benar rahasia?'], 'SIAPA YANG MASIH BISA TAHU', 1240, 250, maju(t, judul + 0.05, 0.9), '#43259b');
  } };
}

// ---------- 1. catatan ----------
function catatan(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), teman = tokoh({ jaket: '#e07a9b', rambut: '#33251d', rambut2: '#51392c', kacamata: false, kumis: false, panjang: true }), J = jendela(), B = buku('Catatan', ['kado ulang tahun', 'resep soto', 'jadwal bola', 'isian: nama', 'isian: alamat']), P = pensil(), C = cookie(), S = server('WEBSITE'), L = laptop({ j: 'riwayat', u: 'Riwayat' }), lb = [label('Riwayat', 1.6, BIRU), label('Isian formulir', 2.3, UNGU, 0.28)];
  scene.add(orang, teman, J, B, P, C, S, L, ...lb);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), is = K.W(1, 'Isian') - 0.1, kn = K.W(2, 'mengenali') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s3, kejut: t > s3 ? 0.7 : 0 }); if (t > s3) orang.position.x = -4.6;
    const a = hadir(t, K.mulai, s2 - 0.05); taruh(J, [-0.1, 0, 0], 0.92 * a, 0.1); J.userData.atur(t, { lihat: [0.9, 0.1] });
    const n = Math.max(0, Math.min(5, t < s1 ? Math.floor((t - K.S(0)) / 1.0) : t < is ? 3 : 4 + (t > is + 0.9 ? 1 : 0))); taruh(B, [3.4, 2.05, 0.1], a, -0.12); B.userData.layar(n);
    taruh(P, [3.2 + Math.sin(t * 13) * 0.35, 2.85 - Math.min(n, 4) * 0.5, 0.75], a); P.rotation.set(0.2, 0, -0.5 + Math.sin(t * 13) * 0.08);
    lb.forEach((o, i) => taruh(o, [3.4, 4.4, 0.4], i ? hadir(t, is, s2 - 0.05) : hadir(t, K.W(1, 'riwayat') - 0.2, is - 0.03)));
    const b = hadir(t, s2, s3 - 0.05); taruh(S, [3.2, 0, 0], 1.0 * b, -0.1); S.userData.atur(t, { lihat: [-0.7, -0.2] }); const k = halus(maju(t, kn - 0.7, 0.8)); taruh(C, campur([0, 2.4 + goyang(t), 0.4], [1.35, 1.7 + goyang(t), 0.9], k), campur(1.45, 0.85, k) * b); C.userData.atur(t);
    const d = hadir(t, s3); taruh(L, [0.55, 0, 0.5], 1.05 * d, 0.12); taruh(teman, [4.2, 0, 0.1], 0.88 * d, -0.35); teman.userData.atur(t, { kiri: 'jelas', lihat: [-0.8, -0.1], senyum: true, kejut: 0.4 });
    kamBiasa(c, t, K);
    O.lencana('Rajin mencatat', 1130, 100, hadir(t, K.W(0, 'rajin') - 0.1, s1 - 0.1)); O.lencana('Cookie = tanda pengenal', 1240, 100, hadir(t, K.W(2, 'catatan') - 0.1, kn - 0.05)); O.gelembung('Oh, kamu lagi!', S, [0, 4.35, 0.5], hadir(t, kn + 0.1, s3 - 0.1)); O.lencana('Ketahuan dari riwayat', 1200, 100, hadir(t, K.W(3, 'tahu') - 0.1));
  } };
}

// ---------- 2. dihapus ----------
function hapus(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), teman = tokoh({ jaket: '#e07a9b', rambut: '#33251d', rambut2: '#51392c', kacamata: false, kumis: false, panjang: true }), J = jendela(), B = buku('Sementara', ['kado ulang tahun', 'cookie', 'login'], UNGU), T = tong(), kt = [['Riwayat', BIRU], ['Cookie', '#a8652a'], ['Login', UNGU]].map(([q, w]) => papan(2.1, 1.7, [[q, 0.48, '#ffffff']], { warna: w })), xs = kt.map(() => silang()), Y = barisTapak(9), Sp = sapu();
  scene.add(orang, teman, J, B, T, ...kt, ...xs, ...Y, Sp);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tt = K.W(1, 'ditutup') - 0.2, bg = K.W(1, 'dibuang') - 0.5, hl = [K.W(2, 'hilang') - 0.1, K.W(2, 'hilang, dan') - 0.1, K.W(2, 'keluar') - 0.1], sy = K.W(3, 'menyapu') - 0.2, os = K.W(3, 'Orang') - 0.1;
  return { scene, gambar(t, c, O) {
    if (t < s3) pandu(orang, t, O, { senyum: true });
    const a = hadir(t, K.mulai, tt + 0.3), b = t < s2 ? hadir(t, K.S(0) + 0.6) : 0; taruh(J, [0.0, 0, 0], 0.92 * a, 0.1); J.userData.atur(t, { g: 1, lihat: [0.7, 0] });
    const k = maju(t, bg, 0.7); taruh(B, k > 0 ? lompat([3.4, 2.05, 0.1], [0.4, 1.0, 0.1], 2.0, k) : [3.4, 2.05, 0.1], b * (k >= 1 ? 0 : campur(1, 0.4, k)), -0.12); B.rotation.z = k * 3; B.userData.layar(Math.max(0, Math.min(3, Math.floor((t - K.S(0) - 1) / 0.7)))); taruh(T, [0.4, 0, 0.2], 1.15 * hadir(t, tt + 0.35, s2 - 0.05) * (1 + 0.08 * Math.sin(jepit((t - bg - 0.65) / 0.3) * Math.PI)));
    kt.forEach((o, i) => { taruh(o, [-0.75 + i * 2.45, 2.4 + goyang(t, i), 0], hadir(t, s2 + i * 0.12, s3 - 0.05)); taruh(xs[i], [0.1 + i * 2.45, 3.15 + goyang(t, i), 0.35], 0.75 * hadir(t, hl[i], s3 - 0.05)); });
    if (t >= s3) { // menyapu dari kiri ke kanan
      const q = maju(t, sy, os - sy - 0.1), xo = campur(-4.2, 0.9, q), jln = q > 0 && q < 1; taruh(orang, [xo, 0, -1.3], 0.92, 0.35); orang.userData.atur(t, { kanan: 'depan', kiri: 'jelas', jalan: jln ? 0.7 : 0, bicara: O.bicara, ucap: O.ucap, lihat: [0.6, jln ? -0.5 : 0], senyum: true });
      const sx = xo + 1.35 + (jln ? Math.sin(t * 8) * 0.22 : 0); taruh(Sp, [sx, 0, -0.5], 1); Sp.rotation.z = 0.12 + (jln ? Math.sin(t * 8) * 0.15 : 0);
      Y.forEach((o, i) => { const px = -2.3 + i * 0.5; taruh(o, [px, 0, -0.65 + (i % 2) * 0.45], 1.3 * hadir(t, s3 + i * 0.04) * (1 - halus(maju(sx, px - 0.1, 0.35)))); });
      taruh(teman, [4.0, 0, -1.1], 0.78 * hadir(t, os - 0.1), -0.35); teman.userData.atur(t, { kiri: 'pikir', lihat: [-0.6, -0.3] });
    } else { Y.forEach((o) => taruh(o, [0, 0, 0], 0)); taruh(Sp, [0, 0, 0], 0); taruh(teman, [0, 0, 0], 0); }
    if (t < s3) kamBiasa(c, t, K); else kamTinggi(c);
    O.lencana('Catatan sementara', 1240, 95, hadir(t, K.W(0, 'buku') - 0.1, s1 - 0.1)); O.lencana('Tutup semua jendela', 1240, 100, hadir(t, tt, s2 - 0.1), 'baru catatannya dibuang'); O.lencana('Jejak di rumah bersih', 1160, 100, hadir(t, sy + 0.5, os - 0.05)); if (t > s3) O.gelembung('Dari mana, ya?', teman, [0, 4.55, 0], hadir(t, os + 0.3));
  } };
}

// ---------- 3. tertinggal ----------
function sisa(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), teman = tokoh({ jaket: '#e07a9b', rambut: '#33251d', rambut2: '#51392c', kacamata: false, kumis: false, panjang: true }), J = jendela(), F = mapUnduhan(), B = pembatas(), L = laptop({ j: 'gambar', u: 'Unduhan' }), G = kado(), y = [centang(), centang()];
  scene.add(orang, teman, J, F, B, L, G, ...y);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), pg = K.W(0, 'hilang') - 0.3, gb = K.W(3, 'gambar') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s1 && t < s3, kejut: t > gb ? 1 : 0 }); if (t > s3) orang.position.x = -4.6;
    const pj = halus(maju(t, pg, 0.5)); taruh(J, [1.7, 0, 0.8], 1.15 * (t < s1 ? 1 - pj : 0)); J.userData.atur(t, { g: 1, lihat: [-0.4, 0] });
    const a = hadir(t, pg + 0.2, s3 - 0.05), g = halus(maju(t, s2, 0.5)); taruh(F, [campur(1.7, 0.0, g), 0, 0], campur(1.25, 1.0, g) * a); F.userData.atur(halus(maju(t, s1 + 0.2, 0.6))); taruh(B, [3.5, 1.9 + goyang(t), 0.1], 1.1 * hadir(t, s2, s3 - 0.05), -0.12);
    y.forEach((o, i) => taruh(o, i ? [4.45, 3.55, 0.6] : [campur(3.4, 1.3, g), 3.3, 0.6], 0.8 * (i ? hadir(t, K.W(2, 'tetap') - 0.1, s3 - 0.05) : hadir(t, K.W(1, 'tetap') - 0.1, s3 - 0.05))));
    const d = hadir(t, s3), e = halus(maju(t, gb - 0.1, 0.5)); taruh(G, [1.4, 0, 0.3], 1.35 * d * (1 - e)); taruh(L, [0.55, 0, 0.5], 1.05 * (t > gb ? hadir(t, gb + 0.15) : 0), 0.12); taruh(teman, [4.2, 0, 0.1], 0.88 * d, -0.35); teman.userData.atur(t, { kiri: t > gb ? 'jelas' : 'turun', lihat: [t > gb ? -0.8 : 0.8, 0], senyum: t < gb, kejut: t > gb ? 1 : 0 });
    kamBiasa(c, t, K);
    O.lencana('File unduhan: tetap ada', 1240, 95, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Bookmark: tetap ada', 1240, 95, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Kejutannya bocor!', 1130, 100, hadir(t, K.W(3, 'masih') - 0.1));
  } };
}

// ---------- 4. di luar ----------
function luar(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), samar = menyamar(orang), R = rumah(), Y = barisTapak(11, '#a0553a'), M = menara(), kn = kantor(), H = halaman(), gb = buatGembok(), S = server('WEBSITE'), al = papan(3.0, 1.25, [['menuju', 0.3, ABU], ['tokobuku.contoh', 0.38, MERAH]], {}), ip = papan(3.0, 1.35, [['Alamat IP-mu', 0.34, ABU], ['203.0.113.10', 0.44, MERAH]], {});
  scene.add(orang, R, ...Y, M, kn, H, gb, S, al, ip);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), th = K.W(1, 'website') - 0.3, kc = K.W(3, 'isi') - 0.1, cm = K.W(3, 'Yang kelihatan') - 0.1, ia = K.W(4, 'Alamat') - 0.1;
  return { scene, gambar(t, c, O) {
    const j0 = t < s1; pandu(orang, t, O, { kejut: !j0 && t < s3 ? 0.6 : 0, senyum: t > s3 && t < s4 }); samar(1);
    if (j0) { const q = maju(t, K.S(0), 2.6); taruh(orang, [campur(2.6, -3.6, q), 0, -1.0], 0.88, q < 1 ? -0.7 : 0.2); orang.userData.atur(t, { jalan: q > 0 && q < 1 ? 1 : 0, bicara: O.bicara, ucap: O.ucap, lihat: [q < 1 ? -0.4 : 0.7, 0], kanan: q < 1 ? 'turun' : 'tunjuk' }); }
    taruh(R, [3.7, 0, -2.4], 1.05 * hadir(t, K.mulai, s1 - 0.05), -0.2); Y.forEach((o, i) => { const px = 2.4 - i * 0.47; taruh(o, [px, 0, -0.75 + (i % 2) * 0.45], 1.3 * (orang.position.x < px - 0.2 || t > s1 ? hadir(t, -1, s1 - 0.05) : 0)); });
    const l = [-0.9, -0.5]; taruh(M, [3.6, 0, 0], 0.98 * hadir(t, s1, s2 - 0.05)); M.userData.atur(t, l); taruh(al, [0.7, 2.2 + goyang(t), 0.5], 1.05 * hadir(t, th, s2 - 0.05));
    taruh(kn, [2.0, 0, 0], 0.98 * hadir(t, s2, s3 - 0.05)); kn.userData.atur(t, [Math.sin(t * 1.5) * 0.8, -0.2]);
    const h = hadir(t, s3, s4 - 0.05); taruh(H, [1.7, 2.35 + goyang(t, 0, 0.03), 0], 1.05 * h); H.userData.kunci(t > kc + 0.15 ? 1 : 0); taruh(gb, [1.7, 1.65 + goyang(t, 0, 0.03), 0.5], 1.7 * hadir(t, kc, s4 - 0.05));
    taruh(S, [3.5, 0, 0], 1.02 * hadir(t, s4), -0.12); S.userData.atur(t, { lihat: [-0.8, -0.2] }); taruh(ip, [0.55, 2.3 + goyang(t), 0.6], 1.05 * hadir(t, ia));
    if (t < s1) kamTinggi(c); else kamBiasa(c, t, K);
    O.lencana('Jejak di luar tetap ada', 1000, 100, hadir(t, K.W(0, 'Jejakmu'), s1 - 0.1)); O.lencana('1. Penyedia internet', 1240, 95, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('2. Pengelola WiFi', 1240, 95, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('HTTPS: isinya terkunci', 1240, 95, hadir(t, kc, cm - 0.05)); O.lencana('Alamatnya masih kelihatan', 1170, 95, hadir(t, cm, s4 - 0.1)); O.lencana('3. Website itu sendiri', 1240, 95, hadir(t, s4 + 0.2));
  } };
}

// ---------- 5. login ----------
function masuk(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), samar = menyamar(orang), J = jendela(), S = server('WEBSITE'), Kt = kartu(), L = laptop({ j: 'kosong', u: 'Riwayat' }), B = buku('Akunmu', ['kado ulang tahun', 'jam tangan', 'toko terdekat'], MERAH), lb = [label('di laptop', 1.7, HIJAU), label('di akun', 1.5, MERAH)];
  scene.add(orang, J, S, Kt, L, B, ...lb);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), lg = K.W(0, 'login') - 0.3, kp = K.W(2, 'KTP') - 0.5, wl = K.W(3, 'walaupun') - 0.1, an = K.W(4, 'lebih') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s2 && t < kp, kejut: (t > s1 && t < s2) || t > kp ? 0.6 : 0 }); samar(t > s2 && t < s3 ? 1 : 1 - halus(maju(t, s3, 0.2)));
    taruh(J, [1.7, 0, 0], 1.15 * (t < s1 ? hadir(t, K.mulai, s1 - 0.05) : hadir(t, s4, an - 0.05))); J.userData.atur(t, { g: 1, muka: t < lg ? 1 : 0, s: t > s1 ? { j: 'kado' } : t < lg ? {} : { j: 'login', n: Math.max(0, Math.floor((t - lg) * 9)) } });
    taruh(S, [1.9, 0, 0], 1.08 * hadir(t, s1, s2 - 0.05)); S.userData.atur(t, { lihat: [-0.8, 0] }); taruh(Kt, [1.7, 2.35 + goyang(t), 0.4], 1.12 * hadir(t, kp, s3 - 0.05), -0.1 + Math.sin(t * 1.5) * 0.06);
    if (t > s2 && t < kp) orang.position.x = campur(-4.2, 0.4, hadir(t, s2, kp)); else if (t < s2 || t > kp) orang.position.x = -4.2;
    taruh(B, [3.6, 2.2, 0.1], 0.98 * hadir(t, s3, s4 - 0.05), -0.12); B.userData.layar(Math.max(0, Math.min(3, Math.floor((t - s3) / 0.7)))); taruh(L, [0.0, 0.35, 0], 0.85 * hadir(t, wl, s4 - 0.05), 0.12); lb.forEach((o, i) => taruh(o, [i ? 3.6 : 0.0, i ? 4.45 : 3.55, 0.4], i ? hadir(t, s3 + 0.2, s4 - 0.05) : hadir(t, wl + 0.15, s4 - 0.05)));
    kamBiasa(c, t, K);
    if (t > s1) O.gelembung('Halo, Pangestu!', S, [0, 4.35, 0.5], hadir(t, K.W(1, 'tahu') - 0.2, s2 - 0.1)); O.lencana('Menyamar, tapi pamer KTP', 1150, 95, hadir(t, kp + 0.3, s3 - 0.1)); O.lencana('Login di mode incognito?', 1150, 88, hadir(t, lg, s1 - 0.1));
    O.lencana('Banyak yang salah paham', 1150, 95, hadir(t, s4 + 0.2, an - 0.1)); O.lencana('Yang benar: tetap bisa tercatat', 1240, 640, hadir(t, K.W(4, 'padahal') - 0.1)); O.angka('> 50%', 'peserta salah paham', 'University of Chicago, 460 peserta, 2018', 1240, 250, 0.95 * hadir(t, an));
  } };
}

// ---------- 6. kapan berguna ----------
function guna(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), teman = tokoh({ jaket: '#e8892b', rambut: '#20222b', rambut2: '#3a3d4a', kacamata: false, kumis: false }), J = jendela(), y = centang(), L = laptop({ g: 1, j: 'login', u: 'Mode incognito' }), G = kado(), J2 = jendela(), D = [jendela(), jendela()], V = [virus(), virus()], N = [label('bukan antivirus', 2.7, MERAH, 0.3), label('bukan VPN', 2.1, MERAH, 0.3)];
  scene.add(orang, teman, J, y, L, G, J2, ...D, ...V, ...N);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), tt = K.W(1, 'Tutup'), av = K.W(4, 'antivirus') - 0.3, vp = K.W(4, 'VPN') - 0.4;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s4, kejut: t > av ? 0.6 : 0 });
    const a = t < s1 ? hadir(t, K.mulai, s1 - 0.05) : hadir(t, s4); taruh(J, [t < s1 ? 1.5 : 1.6, t < s1 ? 0 : 0.35 * halus(maju(t, av - 0.1, 0.3)), 0], (t < s1 ? 1.2 : 1.05) * a); J.userData.atur(t, { g: 1, cemas: t > av ? 1 : 0, lihat: [t > av ? Math.sin(t * 4) * 0.8 : -0.4, 0] });
    const b = hadir(t, s1, s2 - 0.05); taruh(L, [0.6, 0, 0.4], 1.02 * b, 0.12); L.userData.layar(t < tt + 0.5 ? { g: 1, j: 'login', u: 'Mode incognito' } : { j: 'kosong', u: 'Riwayat' }); taruh(teman, [4.2, 0, 0.1], 0.88 * b, -0.35); teman.userData.atur(t, { kiri: 'jelas', lihat: [-0.7, 0], senyum: true });
    taruh(y, t < s1 ? [4.0, 3.6 + goyang(t), 0.5] : [2.45, 3.4, 0.8], 0.9 * (t < s1 ? hadir(t, K.W(0, 'Banyak') - 0.1, s1 - 0.05) : hadir(t, tt + 0.9, s2 - 0.05)));
    const d = hadir(t, s2, s3 - 0.05); taruh(J2, [0.4, 0, 0], 1.05 * d, 0.08); J2.userData.atur(t, { g: 1, muka: 0, s: { j: 'kado' } }); taruh(G, [3.75, 0, 0.6], 0.95 * d, -0.3);
    D.forEach((o, i) => { taruh(o, [-0.25 + i * 3.85, 0, 0], 0.93 * hadir(t, s3 + i * 0.35, s4 - 0.05)); o.userData.atur(t + i, { g: i, muka: 0, s: { j: 'akun', n: i ? 'Akun kerja' : 'Akun pribadi', w: i ? '#8a63e6' : TERANG, u: i ? 'Mode incognito' : 'Jendela biasa' } }); });
    V.forEach((o, i) => { taruh(o, campur([i ? 7.5 : -0.2, i ? 3.6 : 4.8, 0.7], [i ? 4.4 : -1.05, i ? 3.2 + goyang(t, 1, 0.15) : 1.5 + goyang(t, 0, 0.15), 0.7], halus(maju(t, av + i * 0.2, 0.6))), 0.85 * hadir(t, av + i * 0.2)); o.userData.atur(t + i); }); N.forEach((o, i) => taruh(o, [0.45 + i * 2.7, 1.1, 1.2], hadir(t, i ? vp : av)));
    kamBiasa(c, t, K);
    O.lencana('Pakai untuk hal yang pas', 1200, 92, hadir(t, K.W(0, 'asal') - 0.1, s1 - 0.1)); O.lencana('1. Pinjam laptop', 1130, 95, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('2. Cari kado', 1240, 95, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('3. Dua akun sekaligus', 1240, 95, hadir(t, s3 + 0.1, s4 - 0.1));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), samar = menyamar(orang), J = jendela(), kr = [papan(2.8, 2.1, [['Orang serumah', 0.38], ['tidak tahu', 0.42, HIJAU]], {}), papan(2.8, 2.1, [['Internet', 0.42], ['masih bisa tahu', 0.36, MERAH]], {})], R = rumah(), M = menara(), Y = barisTapak(5), Sp = sapu(), C = cookie(), q3 = [papan(2.6, 1.5, [['Cari kado', 0.42, '#ffffff']], { warna: HIJAU }), papan(2.6, 1.5, [['Dua akun', 0.42, '#ffffff']], { warna: UNGU }), papan(2.6, 1.5, [['Rahasia...', 0.42, '#ffffff']], { warna: GELAP })];
  scene.add(orang, J, ...kr, R, M, ...Y, Sp, C, ...q3);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2, bk = K.W(0, 'bukan') - 0.1, b2 = K.W(1, 'bukan') - 0.1;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)); taruh(orang, [campur(-4.0, -3.5, halus(maju(t, akhir, 0.7))), 0, 0.3], 0.95); samar(d ? hadir(t, s3) : 0);
    orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    kr.forEach((o, i) => taruh(o, [0.2 + i * 3.2, 2.5 + goyang(t, i), 0], 1.1 * hadir(t, i ? bk : K.W(0, 'rahasia') - 0.1, s1 - 0.05)));
    const a = hadir(t, s1, s2 - 0.05); taruh(R, [0.0, 0, -1.8], 0.98 * a, 0.12); taruh(Sp, [1.0 + Math.sin(t * 7) * 0.2, 0, -0.2], 0.85 * a); Sp.rotation.z = Math.sin(t * 7) * 0.14; taruh(M, [4.0, 0, -1.8], 0.95 * hadir(t, b2, s2 - 0.05)); M.userData.atur(t, [-0.7, -0.7]); Y.forEach((o, i) => taruh(o, [1.9 + i * 0.55, 0, -0.5 + (i % 2) * 0.45], 1.3 * hadir(t, b2 + i * 0.08, s2 - 0.05)));
    q3.forEach((o, i) => taruh(o, [[0.1, 3.4, 1.75][i], [3.35, 3.35, 1.5][i] + goyang(t, i), 0], hadir(t, s2 + 0.3 + i * 0.5, s3 - 0.05)));
    const f = campur(1, 0.78, e), b = hadir(t, s3 - 0.05); taruh(J, [campur(1.2, 1.0, e), 0, 0.3], campur(1.1, 0.66, e) * b); J.userData.atur(t, { g: 1, jalan: 1 }); taruh(C, [campur(4.2, 3.4, e), (1.1 + Math.abs(Math.sin(t * 4)) * 0.3) * f, 0.6], 1.1 * f * b); C.userData.atur(t);
    if (t > s1 - 0.02 && t < s2) kamTinggi(c); else kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [s3, [0, 3, 11.8]], [K.selesai, [0, 3, 11.2]]]), [0, 2.4, 0]);
    O.lencana('Jejak di perangkat: disapu', 1130, 100, hadir(t, s1 + 0.2, b2 - 0.05)); O.lencana('Jejak di luar: masih ada', 960, 100, hadir(t, b2, s2 - 0.1)); O.lencana('Tulis di komentar', 1240, 100, hadir(t, K.W(2, 'Jawab') - 0.1, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 260, maju(t, akhir, 0.8), '#0f4f6e');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#f3edff', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), J = jendela(), M = [mata(0.62), mata(0.72), mata(0.55)]; menyamar(orang)(1);
  taruh(orang, [-4.1, -0.95, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(J, [1.5, -0.35, 0.3], 0.82); J.userData.atur(0.5, { g: 1, cemas: 1, lihat: [0.6, 0.2] }); M.forEach((o, i) => { taruh(o, [[4.25, 4.75, -1.0][i], [2.3, 0.75, 1.9][i], 0.5], 1); o.userData.atur(0.5, [i < 2 ? -0.9 : 0.9, i === 1 ? 0.4 : 0]); });
  scene.add(orang, J, ...M);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['INCOGNITO', 'RAHASIA?'], 'SIAPA YANG MASIH BISA TAHU'); } };
}

export const BAB = { pembuka, catatan, hapus, sisa, luar, masuk, guna, penutup };
export const WARNA_BAB = { pembuka: ['#cdbcf8', '#43259b'], catatan: ['#a9e0f5', '#0f4f6e'], hapus: ['#a4ecbf', '#14603a'], sisa: ['#ffe08a', '#7a4a00'], luar: ['#ffb9a3', '#8c2a12'], masuk: ['#ffc3d6', '#8c1d45'], guna: ['#a4ecbf', '#14603a'], penutup: ['#a9e0f5', '#0f4f6e'] };
