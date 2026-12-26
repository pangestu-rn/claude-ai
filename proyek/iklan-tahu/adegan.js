// Delapan bab "Kenapa iklan bisa tahu yang kamu cari?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  TINTA, bola, campur, centang, cincin, grup, hadir, halus, hp, jamTangan, jepit, kanvas, kotak, kotakBulat, kunci,
  layar, lompat, maju, panggung, papan, server, silang, tabung, taruh, tokoh, tulis,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', TERANG = '#2fbf7f', KUNING = '#ffcf3f', ORANYE = '#ff8a3c', ABU = '#5b6785';
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.06) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
/** Gerak kamera pelan yang sama untuk bab biasa. */
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));

// ---------- gambar 2D ----------
function lingkar(x, a, b, r, w) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); }
function segi(x, p, w) { x.beginPath(); p.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); x.closePath(); x.fillStyle = w; x.fill(); }
/** Barang iklan dalam kotak 200x140 berskala u. */
const BARANG = {
  sepatu(x, w = ORANYE) {
    x.beginPath(); x.moveTo(20, 30); x.lineTo(74, 22); x.quadraticCurveTo(96, 66, 150, 70); x.quadraticCurveTo(186, 76, 184, 108); x.lineTo(18, 108); x.closePath(); x.fillStyle = w; x.fill();
    kotakBulat(x, 10, 102, 182, 24, 12, '#ffffff'); x.strokeStyle = '#ffffff'; x.lineWidth = 7; x.lineCap = 'round';
    for (const i of [0, 1, 2]) { x.beginPath(); x.moveTo(78 + i * 17, 44 + i * 11); x.lineTo(66 + i * 17, 62 + i * 9); x.stroke(); }
  },
  kopi(x) { segi(x, [[56, 40], [144, 40], [132, 126], [68, 126]], '#a5683a'); kotakBulat(x, 48, 24, 104, 20, 8, '#fff'); kotakBulat(x, 60, 66, 80, 32, 6, '#fff2dc'); },
  panci(x) { kotakBulat(x, 46, 52, 108, 72, 14, '#7f8db0'); kotakBulat(x, 24, 64, 152, 14, 7, '#4c587a'); kotakBulat(x, 40, 38, 120, 16, 8, '#4c587a'); lingkar(x, 100, 30, 9, '#4c587a'); },
  payung(x) { x.beginPath(); x.arc(100, 72, 62, Math.PI, 0); x.fillStyle = '#d9589a'; x.fill(); x.strokeStyle = '#4c587a'; x.lineWidth = 7; x.beginPath(); x.moveTo(100, 72); x.lineTo(100, 122); x.arc(112, 122, 12, Math.PI, 0, true); x.stroke(); },
  sofa(x) { kotakBulat(x, 34, 34, 132, 60, 18, '#4fae8b'); kotakBulat(x, 18, 64, 164, 50, 18, '#3c9475'); x.fillStyle = '#4c587a'; x.fillRect(38, 112, 10, 14); x.fillRect(152, 112, 10, 14); },
};
function barang(x, n, a, b, lebar, w) { x.save(); x.translate(a, b); x.scale(lebar / 200, lebar / 200); BARANG[n](x, w); x.restore(); }
/** Kotak iklan dengan tanda IKLAN. */
function iklan2d(x, n, a, b, w, h, latar = '#fff0cf') {
  kotakBulat(x, a, b, w, h, 26, latar);
  const l = Math.min(w * 0.72, (h - 60) / 0.7);
  barang(x, n, a + (w - l) / 2, b + (h - l * 0.7) / 2 + 18, l);
  kotakBulat(x, a + 16, b + 16, 124, 46, 12, TINTA); tulis(x, 'IKLAN', a + 78, b + 41, 32, '#ffffff');
}
function saklar(x, a, b, nyala) { kotakBulat(x, a, b, 120, 66, 33, nyala > 0.5 ? TERANG : '#aab4cb'); lingkar(x, a + 33 + 54 * nyala, b + 33, 26, '#ffffff'); }

// ---------- layar HP ----------
function layarHp(x, w, h, s) {
  const dasar = (q) => { x.fillStyle = q; x.fillRect(0, 0, w, h); };
  const kepala = (q, warna = BIRU) => { x.fillStyle = warna; x.fillRect(0, 0, w, 190); tulis(x, q, w / 2, 126, 58, '#ffffff', 'center', 900, w - 60); };
  const garis = (y, n = 2) => { for (let i = 0; i < n; i++) kotakBulat(x, 50, y + i * 46, i === n - 1 ? w * 0.55 : w - 100, 24, 12, '#c9d3e8'); };
  if (s.jenis === 'cari') {
    dasar('#eef3fb'); tulis(x, 'Cari', w / 2, 150, 84, TINTA);
    kotakBulat(x, 36, 240, w - 72, 120, 60, '#ffffff'); x.strokeStyle = BIRU; x.lineWidth = 10; x.beginPath(); x.arc(100, 294, 24, 0, 7); x.moveTo(118, 313); x.lineTo(136, 332); x.stroke();
    tulis(x, 'sepatu lari'.slice(0, s.n), 164, 302, 60, TINTA, 'left', 800);
    if (s.n >= 11) [ORANYE, '#3aa7d8', '#d9589a'].forEach((q, i) => { kotakBulat(x, 36, 410 + i * 256, w - 72, 232, 30, '#ffffff'); barang(x, 'sepatu', 62, 440 + i * 256, 230, q); kotakBulat(x, 330, 480 + i * 256, 190, 28, 14, '#c9d3e8'); kotakBulat(x, 330, 530 + i * 256, 130, 28, 14, '#c9d3e8'); });
  } else if (s.jenis === 'sosial') {
    dasar('#ffffff'); kepala('Media sosial', '#d9589a'); lingkar(x, 90, 270, 42, '#c9d3e8'); kotakBulat(x, 156, 252, 240, 32, 16, '#c9d3e8');
    iklan2d(x, 'sepatu', 36, 350, w - 72, 480); segi(x, [[96, 960], [50, 905], [73, 875], [96, 895], [119, 875], [142, 905]], '#e2574c'); garis(1010);
  } else if (s.jenis === 'berita') {
    dasar('#ffffff'); kepala('Berita', '#2f8f63'); garis(250, 4); iklan2d(x, 'sepatu', 36, 470, w - 72, 380); garis(900, 5);
  } else if (s.jenis === 'game') {
    dasar('#bfe6ff'); kepala('Game', UNGU); [[60, 900, 200], [330, 760, 200]].forEach(([a, b, l]) => kotakBulat(x, a, b, l, 50, 16, '#59c98f')); kotakBulat(x, 110, 800, 90, 90, 20, '#e2574c'); lingkar(x, 430, 690, 34, '#ffcf3f'); x.fillStyle = '#7ed09b'; x.fillRect(0, 1080, w, 160);
    iklan2d(x, 'sepatu', 36, 240, w - 72, 370);
  } else if (s.jenis === 'toko') {
    dasar('#ffffff'); kepala('Toko online', '#c2610c'); kotakBulat(x, 36, 230, w - 72, 460, 34, '#fff0e0'); barang(x, 'sepatu', 110, 330, 380); tulis(x, 'Sepatu lari', 44, 770, 64, TINTA, 'left'); garis(830); kotakBulat(x, 44, 980, w - 88, 130, 65, '#c2610c'); tulis(x, 'Beli', w / 2, 1048, 66, '#ffffff');
  } else if (s.jenis === 'halaman') {
    dasar('#ffffff'); kepala('Berita', '#2f8f63'); garis(250, 4); garis(930, 4);
    if (s.isi) iklan2d(x, 'sepatu', 36, 460, w - 72, 420); else { kotakBulat(x, 36, 460, w - 72, 420, 26, '#ffe3e8'); x.setLineDash([24, 18]); x.strokeStyle = '#d9589a'; x.lineWidth = 8; x.strokeRect(56, 480, w - 112, 380); x.setLineDash([]); tulis(x, 'Tempat', w / 2, 620, 72, '#8c1d45'); tulis(x, 'iklan', w / 2, 710, 72, '#8c1d45'); }
  } else if (s.jenis === 'riwayat') {
    dasar('#eef3fb'); tulis(x, 'Riwayat', w / 2, 150, 76, TINTA); tulis(x, 'pencarian', w / 2, 236, 76, TINTA);
    [['Hari ini', 'resep sup'], ['Kemarin', 'jadwal bola'], ['Minggu lalu', 'sepatu lari']].forEach(([a, b], i) => { kotakBulat(x, 36, 320 + i * 260, w - 72, 226, 34, i === 2 && s.sorot ? '#ffd45e' : '#ffffff'); tulis(x, a, 76, 385 + i * 260, 44, '#4c587a', 'left', 800); tulis(x, b, 76, 465 + i * 260, 66, TINTA, 'left'); });
  } else if (s.jenis === 'biasa') {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#b9ccff'); g.addColorStop(1, '#ffd9ec'); dasar(g); tulis(x, '09.41', w / 2, 230, 140, TINTA);
    ['#3aa7d8', '#2fae74', '#e2574c', '#8a63e6', '#e8892b', '#d9589a'].forEach((q, i) => kotakBulat(x, 60 + (i % 3) * 170, 640 + Math.floor(i / 3) * 190, 140, 140, 34, q));
  } else if (s.jenis === 'setelan') {
    dasar('#eef3fb'); s.judul.forEach((q, i) => tulis(x, q, w / 2, 150 + i * 80, 70, TINTA, 'center', 900, w - 60));
    s.baris.forEach((b, i) => { // [teks..., nyala]
      const teks = b.slice(0, -1), n = b.at(-1), y = 330 + i * 370, mati = n < 0.5;
      kotakBulat(x, 30, y, w - 60, 340, 36, '#ffffff'); teks.forEach((q, j) => tulis(x, q, 62, y + 64 + j * 76, 68, TINTA, 'left', 800, w - 124));
      saklar(x, w - 192, y + 244, n); tulis(x, mati ? 'Mati' : 'Aktif', 62, y + 279, 62, mati ? HIJAU : MERAH, 'left');
    });
  } else if (s.jenis === 'hapus') {
    dasar('#eef3fb'); tulis(x, 'Privasi', w / 2, 160, 76, TINTA); tulis(x, 'Iklan', w / 2, 245, 60, ABU);
    kotakBulat(x, 30, 330, w - 60, 270, 36, '#ffffff'); tulis(x, 'ID iklan', 70, 405, 56, TINTA, 'left'); tulis(x, s.b ? 'Terhapus' : 'a81f-27c0-...', 70, 500, 62, s.b ? HIJAU : ABU, 'left', 800);
    kotakBulat(x, 50, 700, w - 100, 150, 75, s.b ? '#aab4cb' : '#c9352b'); tulis(x, 'Hapus ID iklan', w / 2, 778, 58, '#ffffff');
  }
}

// ---------- tokoh benda ----------
function muka(jarak, r, y, z, warna = '#20222b') {
  const w = grup(); w.position.set(0, y, z);
  const m = [-1, 1].map((s) => { const e = grup(bola(r, warna, [0, 0, 0], 16), bola(r * 0.34, '#ffffff', [-r * 0.28, r * 0.35, r * 0.8], 10)); e.scale.z = 0.35; e.position.x = s * jarak; w.add(e); return e; });
  const b = cincin(r * 0.85, r * 0.22, warna, [0, -r * 0.8, 0], Math.PI); b.castShadow = false; w.add(b);
  w.userData.atur = (t, lihat = [0, 0], cemas = 0) => {
    const kedip = (t + 1.3) % 3.1 < 0.12 ? 0.1 : 1;
    m.forEach((e, i) => { e.scale.y = kedip; e.position.set((i ? 1 : -1) * jarak + lihat[0] * r * 0.7, lihat[1] * r * 0.7, 0); });
    b.rotation.z = cemas ? 0 : Math.PI; b.position.set(lihat[0] * r * 0.7, cemas ? -r * 2.0 : -r * 0.8, 0);
  };
  return w;
}
/** Si sepatu: iklan yang mengikuti ke mana-mana. */
function sepatu(warna = ORANYE) {
  const g = grup(), b = grup(); g.add(b);
  const moncong = kotak(1.0, 0.62, 0.92, warna, [0.62, 0.52, 0], 0.26);
  b.add(kotak(2.35, 0.3, 1.0, '#ffffff', [0.05, 0.16, 0], 0.13), kotak(1.3, 1.15, 0.92, warna, [-0.42, 0.82, 0], 0.22), moncong, kotak(0.95, 0.22, 0.68, '#7a3410', [-0.45, 1.36, 0], 0.08), kotak(0.3, 0.7, 0.72, '#ffe3cc', [0.12, 1.15, 0], 0.1));
  for (let i = 0; i < 3; i++) { const l = kotak(0.12, 0.1, 0.8, '#ffffff', [0.24 + i * 0.2, 1.14 - i * 0.15, 0], 0.04); l.rotation.z = -0.6; b.add(l); }
  const m = muka(0.26, 0.12, 0.82, 0.49); m.position.x = -0.4; b.add(m);
  const tanda = label('IKLAN', 1.15, TINTA, 0.3); const tiang = grup(kotak(0.08, 0.7, 0.08, '#ffffff', [0, 0.3, 0], 0.03), tanda); tanda.position.set(0, 0.8, 0); tiang.position.set(-0.5, 1.4, 0); b.add(tiang);
  g.userData.atur = (t, { jalan = 0, lihat = [0, 0], cemas = 0, tanda: q = 1 } = {}) => {
    b.position.y = jalan * Math.abs(Math.sin(t * 8)) * 0.4; b.rotation.z = jalan * Math.sin(t * 8) * 0.12 + goyang(t, 0, 0.02);
    b.scale.set(1, 1 + Math.sin(t * 2.6) * 0.012, 1); tiang.visible = !!q; tiang.rotation.z = Math.sin(t * 3) * 0.06; m.userData.atur(t, lihat, cemas);
  };
  g.userData.atur(0);
  return g;
}
/** Si pelacak: kode kecil bermata satu dengan topi detektif dan kaca pembesar. */
function pelacak() {
  const g = grup(), b = grup(), U = '#7a55d9'; g.add(b);
  b.add(kotak(1.5, 1.45, 1.1, U, [0, 0, 0], 0.4));
  const mata = grup(bola(0.47, '#ffffff', [0, 0, 0]), bola(0.24, '#20222b', [0, 0, 0.32], 18), bola(0.08, '#ffffff', [-0.08, 0.1, 0.53], 10)); mata.position.set(0, 0.1, 0.42); b.add(mata);
  const senyum = cincin(0.17, 0.04, '#2a1a5c', [0, -0.42, 0.56], Math.PI); senyum.rotation.z = Math.PI; b.add(senyum);
  b.add(tabung(1.0, 1.0, 0.1, '#8a5a2b', [0, 0.74, 0], 36), tabung(0.55, 0.66, 0.5, '#a8713a', [0, 1.02, 0], 36), tabung(0.67, 0.67, 0.13, '#4a2c14', [0, 0.85, 0], 36));
  const kaki = [-0.36, 0.36].map((x) => { const k = grup(kotak(0.24, 0.4, 0.26, '#4a2fa0', [0, -0.15, 0], 0.08), kotak(0.32, 0.16, 0.44, '#ffffff', [0, -0.34, 0.06], 0.07)); k.position.set(x, 0.42, 0); g.add(k); return k; });
  const lengan = [-1, 1].map((s) => { const l = grup(kotak(0.2, 0.62, 0.22, '#4a2fa0', [0, -0.26, 0], 0.08), bola(0.16, '#ffffff', [0, -0.6, 0], 14)); l.position.set(s * 0.82, 0.05, 0.1); b.add(l); return l; });
  const kaca = grup(cincin(0.36, 0.075, '#2a3963', [0, 0.72, 0]), kotak(0.12, 0.45, 0.12, '#8a5a2b', [0, 0.16, 0], 0.04)); const lk = tabung(0.33, 0.33, 0.03, '#cfeeff', [0, 0.72, 0], 28); lk.rotation.x = Math.PI / 2; kaca.add(lk); kaca.position.set(0, -0.65, 0.15); kaca.rotation.z = Math.PI; lengan[1].add(kaca);
  g.userData.atur = (t, { jalan = 0, lihat = [0, 0], cemas = 0, tangan = [0.3, 2.2] } = {}) => {
    b.position.y = 1.35 + jalan * Math.abs(Math.sin(t * 9)) * 0.12 + Math.sin(t * 2.3) * 0.025; b.rotation.z = jalan * Math.sin(t * 9) * 0.06;
    mata.scale.y = (t + 0.9) % 3.4 < 0.12 ? 0.12 : 1; mata.rotation.set(-lihat[1] * 0.45, lihat[0] * 0.5, 0);
    senyum.rotation.z = cemas ? 0 : Math.PI; senyum.position.y = cemas ? -0.56 : -0.42;
    kaki.forEach((k, i) => { k.rotation.x = jalan * Math.sin(t * 9 + i * Math.PI) * 0.7; });
    lengan.forEach((l, i) => { l.rotation.z = (i ? 1 : -1) * (tangan[i] + goyang(t * 1.5, i, 0.08)); });
  };
  g.userData.atur(0);
  return g;
}
/** HP dengan dua telinga; buka 0..1. */
function hpTelinga() {
  const g = hp(layarHp, { jenis: 'biasa' });
  const T = [-1, 1].map((s) => { const luar = bola(0.62, '#f3c9ae', [0, 0, 0]), dalam = bola(0.4, '#e79a86', [s * 0.06, 0, 0.2]); luar.scale.set(0.8, 1.15, 0.4); dalam.scale.set(0.75, 1.1, 0.4); const q = grup(luar, dalam); g.add(q); return q; });
  g.userData.telinga = (t, k) => T.forEach((q, i) => { taruh(q, [(i ? 1 : -1) * campur(0.8, 1.42, k), 1.1, 0], k * (1 + Math.sin(t * 7) * 0.05)); q.rotation.z = (i ? -1 : 1) * 0.15; });
  return g;
}
function mikrofon() { const k = bola(0.55, '#8a96b8', [0, 2.35, 0]); return grup(k, tabung(0.57, 0.57, 0.14, KUNING, [0, 2.1, 0]), tabung(0.36, 0.26, 1.3, '#2a3963', [0, 1.4, 0]), tabung(0.09, 0.09, 0.6, '#2a3963', [0, 0.5, 0]), tabung(0.65, 0.72, 0.18, '#2a3963', [0, 0.1, 0])); }
function pin(w = '#e2574c') { const k = tabung(0.5, 0.02, 0.95, w, [0, 0.5, 0], 28); return grup(k, bola(0.56, w, [0, 1.15, 0]), bola(0.24, '#ffffff', [0, 1.18, 0.4], 18)); }
function tapak(w = '#6b3fe0') { const a = bola(0.3, w, [0, 0.02, 0], 18), b = bola(0.2, w, [0, 0.02, 0.44], 16); a.scale.set(0.95, 0.25, 1.3); b.scale.set(1.1, 0.3, 1); return grup(a, b); }
/** Deret jejak kaki dari kiri ke kanan. atur(t, mulai, jarakWaktu, hilang) */
function jejakKaki(n, x0, dx, z, w) { const T = Array.from({ length: n }, () => tapak(w)); T.forEach((q) => { q.rotation.y = Math.PI / 2; }); const g = grup(...T); g.userData.atur = (t, a, d = 0.2, b = 1e9) => T.forEach((q, i) => taruh(q, [x0 + i * dx, 0.02, z + (i % 2 ? 0.4 : -0.4)], hadir(t, a + i * d, b))); return g; }
function papanIklan(n, w = '#fff0cf') { const k = kanvas(300, 260, (x) => iklan2d(x, n, 0, 0, 300, 260, w)); return grup(kotak(1.62, 1.42, 0.16, '#ffffff', [0, 0, 0], 0.1), layar(1.5, 1.3, k.tex, [0, 0, 0.086])); }
function kue() { const d = tabung(0.75, 0.75, 0.26, '#d79a56', [0, 0, 0], 36); d.rotation.x = Math.PI / 2; const g = grup(d); [[-0.3, 0.25], [0.25, 0.35], [0.05, -0.1], [-0.35, -0.3], [0.35, -0.25], [0.02, 0.55]].forEach(([a, b]) => g.add(bola(0.1, '#5b341a', [a, b, 0.13], 12))); return g; }
function kartuId() { return grup(kotak(1.9, 1.2, 0.14, '#ffffff', [0, 0, 0], 0.1), kotak(1.9, 0.34, 0.16, UNGU, [0, 0.43, 0], 0.06), (() => { const p = papan(1.6, 0.5, [['a81f-27c0', 0.3, TINTA]], { tebal: 0.02, r: 0.01 }); p.position.set(0, -0.15, 0.08); return p; })()); }
function orangKartu() { const k = tabung(0.55, 0.55, 0.3, BIRU, [0, -0.38, 0.1], 28); k.scale.z = 0.35; return grup(kotak(1.4, 1.6, 0.14, '#ffffff', [0, 0, 0], 0.12), bola(0.32, BIRU, [0, 0.28, 0.1]), k); }
function koin(n) { const g = grup(); for (let i = 0; i < n; i++) g.add(tabung(0.34, 0.34, 0.13, i % 2 ? '#f2b632' : KUNING, [goyang(i * 3, i, 0.03), 0.07 + i * 0.145, 0], 24)); return g; }
function cangkir() { const g = grup(tabung(0.62, 0.46, 1.35, '#a5683a', [0, 0.7, 0], 32), tabung(0.68, 0.68, 0.18, '#ffffff', [0, 1.44, 0], 32), tabung(0.6, 0.53, 0.55, '#fff2dc', [0, 0.78, 0], 32)); const m = muka(0.2, 0.1, 0.85, 0.6); g.add(m); g.userData.atur = (t, c) => m.userData.atur(t, [0, 0], c); return g; }
function panci3() { const g = grup(tabung(0.82, 0.78, 0.95, '#7f8db0', [0, 0.5, 0], 36), tabung(0.88, 0.88, 0.12, '#4c587a', [0, 1.0, 0], 36), bola(0.14, '#4c587a', [0, 1.15, 0], 14), kotak(2.2, 0.16, 0.24, '#4c587a', [0, 0.72, 0], 0.07)); const m = muka(0.24, 0.11, 0.55, 0.8); g.add(m); g.userData.atur = (t, c) => m.userData.atur(t, [0, 0], c); return g; }
function hati(w = '#e8486b') { const a = bola(0.3, w, [-0.2, 0.16, 0], 18), b = bola(0.3, w, [0.2, 0.16, 0], 18), c = kotak(0.5, 0.5, 0.3, w, [0, -0.03, 0], 0.1); c.rotation.z = Math.PI / 4; a.scale.z = b.scale.z = 0.6; return grup(a, b, c); }
function tempatSampah() { const g = grup(tabung(0.85, 0.65, 1.5, '#8a96b8', [0, 0.75, 0], 32), tabung(0.92, 0.92, 0.14, ABU, [0, 1.5, 0], 32)); for (let i = -1; i < 2; i++) g.add(kotak(0.1, 0.95, 0.08, '#6b7690', [i * 0.38, 0.75, 0.76 - Math.abs(i) * 0.1], 0.03)); return g; }
const podium = (w, h) => grup(kotak(2.2, h, 1.4, w, [0, h / 2, 0], 0.1), kotak(2.3, 0.14, 1.5, '#ffffff', [0, h, 0], 0.06));
const teman = () => tokoh({ jaket: '#d9589a', rambut: '#3a2723', rambut2: '#5a3d33', kacamata: false, kumis: false, panjang: true });

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), h = hp(layarHp, { jenis: 'cari', n: 0 }), S3 = ['sosial', 'berita', 'game'].map((jenis) => hp(layarHp, { jenis })), sp = sepatu(), ht = hpTelinga(), tanya = [0, 1].map(() => papan(1.05, 1.05, [['?', 0.75, MERAH]], {})), jk = jejakKaki(9, -2.0, 0.85, 0.5, UNGU);
  scene.add(orang, h, ...S3, sp, ht, ...tanya, jk);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), judul = K.E(3) + 0.1, W = ['media', 'berita', 'game'].map((q) => K.W(1, q) - 0.15);
  return { scene, gambar(t, c, O) {
    const J = t > judul;
    taruh(orang, [campur(-4.1, -3.7, halus(maju(t, judul, 0.7))), 0, 0.3], 0.95);
    orang.userData.atur(t, { kanan: t > s2 && t < s3 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t < s1 || t > s3, kejut: t > s1 && t < s3 ? 0.7 : 0 });
    taruh(h, [1.3, 2.4 + goyang(t), 0], 1.08 * hadir(t, 0.05, s1 + 0.1), -0.08); h.userData.layar({ jenis: 'cari', n: Math.floor(jepit((t - 0.7) / 1.1) * 11) });
    S3.forEach((o, i) => taruh(o, [-0.9 + i * 2.45, 2.55 + goyang(t, i), 0], 0.86 * hadir(t, W[i], s2 - 0.05), 0.06 - i * 0.08));
    // sepatu melompat dari layar ke layar
    const tuju = [-0.9, 1.55, 4.0], n = W.findLastIndex((q) => t >= q);
    const px = n < 0 ? -0.9 : campur(n ? tuju[n - 1] : -2.6, tuju[n], halus(maju(t, W[n], 0.7)));
    const kecil = J ? 0.72 : 0.72 * hadir(t, W[0], s2 - 0.05);
    if (t < s2) { taruh(sp, [px, 0, 1.9], kecil); } else { const m = maju(t, s3 + 0.9, 1.9); taruh(sp, [campur(7.8, 2.3, halus(m)), 0, 1.9], t > s3 ? 0.8 : 0); }
    sp.userData.atur(t, { jalan: (t < s2 && n >= 0 && t < W[n] + 0.8) || (t > s3 + 0.9 && t < s3 + 2.8) ? 1 : 0, lihat: [-0.4, 0] });
    taruh(ht, [1.3, 2.4 + goyang(t), 0], 1.05 * hadir(t, s2, s3 + 0.5)); ht.userData.telinga(t, hadir(t, K.W(2, 'menguping') - 0.5)); ht.rotation.z = Math.sin(t * 2.5) * 0.04;
    tanya.forEach((o, i) => { taruh(o, [[-1.4, 4.4][i], 3.6 + goyang(t, i, 0.12), 0.2], hadir(t, s2 + 0.3 + i * 0.25, s3)); o.rotation.z = (i ? -1 : 1) * 0.12; });
    jk.userData.atur(t, s3 + 0.1, 0.1);
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.1]], [s2, [0, 3, 12]], [judul, [0, 3, 11.8]]]));
    if (J) O.judulBesar(['Kenapa iklan', 'bisa tahu yang', 'kamu cari?'], 'DAN CARA MEMBATASINYA', 1230, 330, maju(t, judul + 0.05, 0.9), '#0f4f6e');
  } };
}

// ---------- 1. HP menguping? ----------
function nguping(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), tm = teman(), ht = hpTelinga(), Q = ['#3aa7d8', '#2fae74', '#e2574c', '#8a63e6', '#e8892b', '#d9589a', '#3f6fc4', '#59c98f'].map((w) => grup(kotak(0.8, 0.8, 0.36, w, [0, 0.4, 0], 0.16), kotak(0.36, 0.36, 0.05, '#ffffff', [0, 0.4, 0.18], 0.1))), mk = mikrofon(), x3 = silang(), pl = pelacak(), jk = jejakKaki(6, -1.9, 0.85, -0.6, UNGU), gel = Array.from({ length: 3 }, (_, i) => cincin(0.5 + i * 0.35, 0.05, '#ffffff', [0, 0, 0], Math.PI * 0.6));
  scene.add(orang, tm, ht, ...Q, mk, x3, pl, jk, ...gel);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4);
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.2, 0, 0.6], 0.88, 0.2); orang.userData.atur(t, { kanan: t > s3 && t < s4 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t > s4 });
    const a = hadir(t, K.mulai, s1 - 0.05); taruh(tm, [4.0, 0, 0.3], 0.88 * a, -0.35); tm.userData.atur(t, { kiri: 'jelas', bicara: Math.abs(Math.sin(t * 9)) * 0.7, ucap: true, lihat: [-0.6, 0] });
    taruh(ht, [0.7, 2.15 + goyang(t), 0], 0.95 * a); ht.userData.telinga(t, hadir(t, K.W(0, 'mendengarkan') - 0.5)); ht.rotation.z = -0.06;
    gel.forEach((g, i) => { const k = (t * 1.2 + i / 3) % 1; taruh(g, [campur(2.75, 2.1, k), 2.7, 0.3], a * Math.sin(k * Math.PI) * 0.7); g.rotation.z = Math.PI * 0.7; });
    O.titik('Pengin sepatu lari, nih', [3.7, 4.2, 0.5], hadir(t, s0(K) + 0.5, s1 - 0.1));
    // uji aplikasi
    Q.forEach((o, i) => { taruh(o, [-1.35 + i * 0.83, 0.55 + Math.abs(Math.sin(t * 3 - i * 0.5)) * 0.18, 0.6], hadir(t, s1 + 0.1 + i * 0.08, s2 - 0.05)); });
    taruh(pl, [campur(6.4, 3.9, halus(maju(t, s4 + 0.1, 0.6))), 0, 0.4], t > s4 ? 1.15 : 0, -0.25); pl.userData.atur(t, { jalan: t < s4 + 0.8 ? 1 : 0, lihat: [-0.7, -0.5], tangan: [0.3, 1.0] });
    O.angka('17 ribu+', 'aplikasi Android diuji', 'Sumber: Northeastern University, 2018', 1290, 290, hadir(t, s1 + 0.3, s2 - 0.1));
    const m = hadir(t, s2 - 0.05, s4 - 0.05); taruh(mk, [1.4, 0.1, 0], 1.35 * m); mk.rotation.y = Math.sin(t) * 0.2; taruh(x3, [1.4, 2.4, 1.0], 1.55 * hadir(t, K.W(2, 'tidak') - 0.1, s3 - 0.05));
    jk.userData.atur(t, K.W(4, 'membaca') - 1.0, 0.13);
    kamBiasa(c, t, K);
    O.lencana('0 aplikasi ketahuan', 1190, 170, hadir(t, K.W(2, 'tidak'), s3 - 0.1)); O.lencana('Belum tentu semuanya aman', 1190, 170, hadir(t, s3 + 0.2, s4 - 0.1)); O.lencana('Lebih gampang: baca jejakmu', 1190, 330, hadir(t, K.W(4, 'lebih')));
  } };
}
const s0 = (K) => K.S(0);

// ---------- 2. jejak digital ----------
function jejak(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), jk = jejakKaki(10, -2.4, 0.85, -0.6, UNGU), sv = server('SISTEM IKLAN', '#3b2a78'), h = hp(layarHp, { jenis: 'cari', n: 11 }), hi = hati(), sp = sepatu();
  const isi = [['Dicari', 'sepatu lari', '#dff1ff', K.W(1, 'kata')], ['Ditonton', 'tips lari pagi', '#ffe3ec', K.W(1, 'video')], ['Diklik', 'sepatu oranye', '#ffeec2', K.W(1, 'barang')], ['Umur', 'sekitar 20-an', '#d9f6e5', K.W(2, 'Umur')], ['Lokasi', 'sekitar Bandung', '#ffe0d2', K.W(2, 'lokasimu')]];
  const kartu = isi.map(([a, b, w]) => papan(2.25, 1.15, [[a, 0.27, ABU], [b, 0.34]], { warna: w }));
  const profil = papan(3.7, 3.0, [['Tebakan sistem', 0.36, UNGU], ['Suka lari', 0.5], ['Usia 20-an', 0.4], ['Butuh sepatu?', 0.5, MERAH]], {});
  scene.add(orang, jk, sv, h, hi, sp, profil, ...kartu);
  const s1 = K.S(1), s3 = K.S(3), s4 = K.S(4), tempat = [[-1.05, 3.75], [1.6, 3.75], [4.25, 3.75], [0.3, 2.2], [2.95, 2.2]];
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.2, 0, 0.6], 0.88, 0.2); orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t > s4 });
    jk.userData.atur(t, K.S(0) + 0.3, 0.2, s3);
    taruh(h, [1.4, 2.45 + goyang(t), 0], 0.95 * hadir(t, K.mulai, s1 - 0.05)); 
    taruh(sv, [1.5, 0, 0], 1.05 * hadir(t, s3 - 0.2, s4 - 0.05)); sv.userData.atur(t, { sibuk: 1, lihat: [Math.sin(t * 3) * 0.5, 0.3] });
    kartu.forEach((o, i) => { const k = halus(maju(t, s3 + 0.5 + i * 0.25, 0.6)), [x, y] = tempat[i]; taruh(o, lompat([x, y + goyang(t, i), 0.4], [1.5, 2.6, 0.9], 0.5, k), hadir(t, isi[i][3] - 0.1) * (1 - k * 0.98)); o.rotation.z = goyang(t, i, 0.025); });
    taruh(profil, [0.1, 2.5 + goyang(t), 0], 1.0 * hadir(t, s4)); taruh(hi, [1.85, 4.0 + goyang(t, 1), 0.4], (1 + Math.sin(t * 6) * 0.08) * hadir(t, K.W(4, 'suka')));
    taruh(sp, [3.85, 0.4, 0.6], 0.92 * hadir(t, K.W(4, 'mungkin'))); sp.userData.atur(t, { jalan: t < K.W(4, 'sepatu') + 0.6 ? 1 : 0, lihat: [-0.5, 0] });
    kamBiasa(c, t, K);
    O.lencana('Jejak dikumpulkan', 1210, 170, hadir(t, s3 + 0.2, K.W(3, 'menebak') - 0.1)); O.lencana('Lalu minatmu ditebak', 1210, 170, hadir(t, K.W(3, 'menebak'), s4 - 0.1));
  } };
}

// ---------- 3. si pelacak ----------
function pelacakBab(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), A = hp(layarHp, { jenis: 'toko' }), B = hp(layarHp, { jenis: 'sosial' }), sp = sepatu(), situs = [['Berita', '#2f8f63'], ['Toko', '#c2610c'], ['Game', UNGU]].map(([q, w]) => { const l = label(q, 1.95, w, 0.36); l.position.set(0, 0.55, 0.12); return grup(kotak(2.1, 1.9, 0.3, '#ffffff', [0, 0, 0], 0.12), l, ...[0, 1, 2].map((i) => kotak(i === 2 ? 0.9 : 1.6, 0.13, 0.05, '#c9d3e8', [i === 2 ? -0.35 : 0, -0.05 - i * 0.27, 0.17], 0.02))); }), P = [0, 1, 2].map(pelacak), pl = pelacak(), kantor = server('', '#3b2a78'), lk = label('Perusahaan iklan', 2.8, '#3b2a78', 0.32), srt = grup(kotak(1.0, 0.68, 0.12, '#ffffff', [0, 0, 0], 0.06), hatiKecil()), cocok = [orangKartu(), kue(), kartuId()], nama = [label('Akun', 1.3, BIRU, 0.32), label('Cookie', 1.6, '#8a5a2b', 0.32), label('ID iklan', 1.8, UNGU, 0.32)];
  scene.add(orang, A, B, sp, ...situs, ...P, pl, kantor, srt, ...cocok, ...nama, lk);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), w3 = ['akunmu', 'cookie', 'nomor'].map((q) => K.W(3, q) - 0.15), lapor = K.W(2, 'melapor'), pas = K.W(1, 'pelacak') - 0.3;
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.3, 0, 0.6], 0.85, 0.2); orang.userData.atur(t, { kanan: t < s1 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t < s1 ? 0.5 : 0 });
    const akhir = t > s4 - 0.05, a = hadir(t, K.mulai, s1 - 0.05), b = hadir(t, s4 - 0.05);
    taruh(A, [akhir ? -0.6 : t < s1 ? -0.6 : -0.7, 2.4 + goyang(t), 0], 0.95 * (akhir ? b : t < s1 ? a : hadir(t, s2 - 0.05, s3 - 0.05)), 0.08); taruh(B, [3.6, 2.4 + goyang(t, 1), 0], 0.95 * (akhir ? b : a), -0.08);
    const lom = akhir ? maju(t, s4 + 0.9, 1.2) : maju(t, K.W(0, 'mengikuti') - 0.2, 1.3); taruh(sp, lompat([-0.6, 0, 1.9], [3.6, 0, 1.9], 1.3, halus(lom)), 0.78 * (akhir ? b : a)); sp.userData.atur(t, { jalan: lom > 0 && lom < 1 ? 0.5 : 0, lihat: [0.4, 0] });
    situs.forEach((o, i) => taruh(o, [-1.2 + i * 2.5, 1.3 + goyang(t, i, 0.03), 0.3], hadir(t, s1 + 0.1 + i * 0.25, s2 - 0.05)));
    P.forEach((o, i) => { const q = hadir(t, pas + i * 0.22, s2 - 0.05); taruh(o, [-1.2 + i * 2.5, 1.3 + 0.75 * jepit(q), -0.25], 0.82 * q); o.userData.atur(t, { lihat: [Math.sin(t * 2 + i) * 0.7, -0.2], tangan: [0.3, 1.9] }); });
    const l = hadir(t, s2 + 0.3, s3 - 0.05); taruh(pl, akhir ? [1.5, 0, 0.5] : [1.6, 0, 0.7], akhir ? 1.0 * b : 1.05 * l); pl.userData.atur(t, { lihat: akhir ? [0.5, 0] : [t < lapor - 0.4 ? -0.7 : 0.7, 0.1], tangan: akhir ? [2.3 + Math.sin(t * 9) * 0.25, 0.35] : [0.3, 2.0] });
    taruh(kantor, [4.35, 0, 0], 0.95 * hadir(t, s2 + 0.5, s3 - 0.05)); taruh(lk, [4.25, 3.85, 0.4], hadir(t, s2 + 0.6, s3 - 0.05)); kantor.userData.atur(t, { sibuk: t > lapor ? 1 : 0.3, lihat: [-0.5, 0] });
    const kr = (t - lapor + 0.3) / 0.8; taruh(srt, lompat([2.2, 1.8, 1.2], [4.2, 2.6, 1.0], 1.0, halus(kr)), kr > 0 && kr < 1.1 ? 0.8 : 0);
    if (!akhir) O.titik('Ada yang lihat sepatu ini!', [0.75, 3.3, 0.7], hadir(t, K.W(2, 'kode'), s3 - 0.1));
    cocok.forEach((o, i) => { const q = hadir(t, w3[i], s4 - 0.1), x = -1.0 + i * 2.55; taruh(o, [x, 2.75 + goyang(t, i), 0.2], [1.2, 1.15, 1.15][i] * q); o.rotation.y = Math.sin(t * 1.5 + i) * 0.25; taruh(nama[i], [x, 1.35, 0.4], q); });
    if (akhir) O.titik('Halo, kita ketemu lagi!', [1.5, 3.2, 0.5], hadir(t, K.W(4, 'tetap') - 0.2));
    kamBiasa(c, t, K);
    O.lencana('Kode pelacak', 1190, 150, hadir(t, pas, s2 - 0.1)); O.lencana('Dicocokkan lewat', 1190, 230, hadir(t, s3 + 0.1, s4 - 0.1));
  } };
}
function hatiKecil() { const h = hati(); h.scale.setScalar(0.42); h.position.set(0, 0, 0.1); return h; }

// ---------- 4. lelang kilat ----------
function lelang(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), h = hp(layarHp, { jenis: 'halaman' }), kp = cangkir(), sp = sepatu(), pn = panci3(), pod = ['#a5683a', '#c2610c', '#5b6785'].map((w) => podium(w, 1.2)), kn = [koin(8), koin(5), koin(3)], H = Array.from({ length: 3 }, () => hati()), ya = centang(), jam = jamTangan(), palu = grup(kotak(1.0, 0.55, 0.55, '#8a5a2b', [0, 0.9, 0], 0.12), kotak(0.16, 1.1, 0.16, '#c99a6b', [0, 0.3, 0], 0.05));
  const kt = [['#a5683a', 'Bayar paling mahal'], ['#1f7f55', 'Paling cocok']].map(([w, q]) => label(q, 3.1, w, 0.3));
  scene.add(orang, h, kp, sp, pn, ...pod, ...kn, ...H, ya, jam, palu, ...kt);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), X = [-1.0, 1.7, 4.4], cocok = K.W(2, 'Iklan yang') + 0.2, menang = K.W(2, 'diutamakan') - 0.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.3, 0, 0.6], 0.85, 0.2); orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t > s3 });
    const a = hadir(t, K.mulai, s1 - 0.05), z = hadir(t, s3 - 0.05); taruh(h, [t < s2 ? 0.6 : 0.4, 2.4 + goyang(t), 0], 0.95 * (t < s2 ? a : z), 0.05); h.userData.layar({ jenis: 'halaman', isi: t > s3 + 0.35 });
    taruh(palu, [3.2, 2.3, 0.4], 1.5 * hadir(t, K.W(0, 'lelang') - 0.2, s1 - 0.05)); palu.rotation.z = -0.5 - Math.max(0, Math.sin(t * 9)) * 0.7;
    const b = hadir(t, s1 - 0.05, s3 - 0.1), ribut = t < s2 ? 1 : 0; pod.forEach((o, i) => taruh(o, [X[i], 0, 0], hadir(t, s1 - 0.05 + i * 0.12, s3 - 0.1)));
    [kp, null, pn].forEach((o, i) => { if (!o) return; taruh(o, [X[i] + 0.25, 1.27 + ribut * Math.abs(Math.sin(t * 7 + i)) * 0.35, 0], [0.92, 0, 0.72][i] * b); o.userData.atur(t, t > menang ? 1 : 0); });
    const naik = t > menang && t < s3 ? Math.abs(Math.sin(t * 7)) * 0.4 : 0;
    if (t < s3 - 0.1) taruh(sp, [X[1] + 0.25, 1.27 + ribut * Math.abs(Math.sin(t * 7 + 1)) * 0.35 + naik, 0], 0.7 * b); else taruh(sp, lompat([6.8, 0, 1.2], [3.6, 0, 1.2], 0.8, halus(maju(t, s3 + 0.1, 0.7))), 1.0);
    sp.userData.atur(t, { tanda: t > s3 ? 1 : 0 });
    kn.forEach((o, i) => { taruh(o, [X[i] - 0.78, 1.27, 0.35], 0.85 * hadir(t, s1 + 0.7 + i * 0.25, s3 - 0.1)); });
    H.forEach((o, i) => taruh(o, [X[1] + (i - 1) * 0.75, 3.15 + (i === 1 ? 0.18 : 0) + goyang(t, i), 0.3], 0.85 * hadir(t, cocok - 0.1 + i * 0.15, menang)));
    taruh(kt[0], [X[0], 3.25, 0.3], 0.78 * hadir(t, K.W(2, 'bayarnya') - 0.1, cocok + 0.1)); taruh(kt[1], [X[1] + 0.9, 3.95, 0.3], 0.8 * hadir(t, cocok, menang)); taruh(ya, [X[1] + 0.2, 3.55, 0.3], 1.15 * hadir(t, menang, s3 - 0.1));
    taruh(jam, [3.6, 3.45, 0], 0.8 * hadir(t, s3 + 0.2)); jam.userData.jarum.rotation.z = -t * 14;
    kamBiasa(c, t, K);
    O.lencana('Lelang dimulai!', 1210, 170, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Sekejap saja', 1260, 130, hadir(t, K.W(3, 'sekejap') - 0.1));
  } };
}

// ---------- 5. kok bisa pas? ----------
function pas(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), tm = teman(), ik = papanIklan('sepatu'), h = hp(layarHp, { jenis: 'riwayat' }), P = [pin(), pin()], H = [hati(), hati()], N = ['kopi', 'panci', 'payung', 'sofa', 'sepatu', 'panci', 'sofa', 'kopi', 'payung', 'panci', 'kopi', 'sofa'], B = N.map((n) => papanIklan(n, n === 'sepatu' ? '#fff0cf' : '#dfe5f0'));
  const sama = [label('Minat mirip', 2.5, '#c0325a', 0.34), label('Lokasi berdekatan', 3.3, MERAH, 0.32)];
  scene.add(orang, tm, ik, h, ...P, ...H, ...B, ...sama);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3);
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.2, 0, 0.6], 0.88, 0.2); orang.userData.atur(t, { kanan: t > s1 && t < s2 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t > s2, kejut: t < s1 ? 0.6 : 0 });
    const ada = hadir(t, K.mulai, s1 - 0.05) + (t > s1 ? hadir(t, s2 - 0.05, s3 - 0.05) : 0); taruh(tm, [4.0, 0, 0.4], 0.88 * ada, -0.3); tm.userData.atur(t, { kiri: t < s1 ? 'jelas' : 'turun', bicara: t < s1 ? Math.abs(Math.sin(t * 8)) * 0.6 : 0, ucap: t < s1, senyum: true, lihat: [-0.6, 0] });
    O.titik('Lari pagi, yuk!', [4.0, 4.15, 0.5], hadir(t, s0 + 0.2, s1 - 0.1)); taruh(ik, [0.4, 2.6 + goyang(t), 0.2], 1.6 * hadir(t, K.W(0, 'iklannya') - 0.1, s1 - 0.05));
    taruh(h, [1.4, 2.4 + goyang(t), 0], 1.05 * hadir(t, s1, s2 - 0.05), -0.06); h.userData.layar({ jenis: 'riwayat', sorot: t > K.W(1, 'mencarinya') });
    P.forEach((o, i) => taruh(o, [0.1 + i * 1.5, 1.2 + Math.abs(Math.sin(t * 4 + i)) * 0.12, 0.3], 0.78 * hadir(t, K.W(2, 'lokasimu') - 0.1 + i * 0.2, s3 - 0.05))); H.forEach((o, i) => taruh(o, [0.1 + i * 1.5, 3.95 + goyang(t, i), 0.3], 1.2 * hadir(t, K.W(2, 'minat') - 0.1 + i * 0.2, s3 - 0.05)));
    taruh(sama[0], [0.85, 3.2, 0.4], 0.9 * hadir(t, K.W(2, 'minat'), s3 - 0.05)); taruh(sama[1], [0.85, 0.85, 0.5], 0.8 * hadir(t, K.W(2, 'lokasimu'), s3 - 0.05));
    const redup = halus(maju(t, K.W(3, 'Kita') - 0.1, 0.8));
    B.forEach((o, i) => { const s = N[i] === 'sepatu'; taruh(o, [-1.45 + (i % 4) * 1.9 + (s ? 0.0 : 0), 3.95 - Math.floor(i / 4) * 1.55 + goyang(t, i, 0.03), s ? 0.2 + redup * 0.9 : 0], (s ? campur(0.95, 1.2, redup) : campur(0.95, 0.72, redup)) * hadir(t, s3 + i * 0.13)); o.rotation.z = goyang(t, i, 0.02); });
    kamBiasa(c, t, K);
    O.lencana('Pernah dicari, tapi lupa', 1240, 130, hadir(t, s1 + 0.2, s2 - 0.1));
  } };
}

// ---------- 6. cara membatasi ----------
function solusi(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), h = hp(layarHp, { jenis: 'biasa' }), no = ['#ffd05c', '#7cc6f5', '#f59ab5', '#8fe0b0'].map((w, i) => papan(1.35, 1.6, [[String(i + 1), 1.0]], { warna: w, tebal: 0.4 })), ts = tempatSampah(), id = kartuId(), pl = pelacak(), sp = sepatu(), mk = mikrofon(), pi = pin(), X2 = [silang(), silang(), silang()], pn = panci3(), kp = cangkir(), prof = papan(2.6, 2.0, [['Minatmu', 0.4, UNGU], ['Suka lari', 0.42]], {}), l3 = label('Laporan dari toko', 2.9, '#c2610c', 0.32);
  scene.add(orang, h, ...no, ts, id, pl, sp, mk, pi, ...X2, pn, kp, prof, l3);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), mati = K.W(1, 'matikan'), hps = K.W(2, 'hapus') + 0.3, ip = K.W(2, 'Di iPhone') - 0.05, larang = K.W(2, 'larang'), m3 = K.W(3, 'matikan'), mic = K.W(4, 'mikrofon'), lok = K.W(4, 'lokasi');
  const tok = (t, a) => +(1 - halus(maju(t, a, 0.35))).toFixed(2);
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.1, 0, 0.6], 0.9, 0.2); orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: true });
    no.forEach((o, i) => { taruh(o, [-1.1 + i * 1.75, 2.4 + Math.sin(t * 3 + i) * 0.1, 0], hadir(t, K.S(0) + 0.1 + i * 0.2, s1 - 0.1)); o.rotation.y = Math.sin(t * 1.6 + i) * 0.25; });
    taruh(h, [0.1, 2.15 + goyang(t), 0], 0.93 * hadir(t, s1 - 0.05), 0.08);
    h.userData.layar(t < s2 ? { jenis: 'setelan', judul: ['Pusat Iklan'], baris: [['Personalisasi', 'iklan', tok(t, mati + 0.3)]] } : t < ip ? { jenis: 'hapus', b: t > hps + 0.3 } : t < s3 ? { jenis: 'setelan', judul: ['Pelacakan'], baris: [['Izinkan aplikasi', 'meminta melacak', tok(t, larang + 0.3)]] } : t < s4 ? { jenis: 'setelan', judul: ['Preferensi iklan'], baris: [['Aktivitas dari', 'bisnis lain', tok(t, m3 + 0.3)]] } : t < s5 ? { jenis: 'setelan', judul: ['Izin aplikasi'], baris: [['Mikrofon', tok(t, mic)], ['Lokasi', tok(t, lok)]] } : { jenis: 'biasa' });
    taruh(prof, [3.6, 2.5 + goyang(t, 1), 0], hadir(t, s1 + 0.2, s2 - 0.05)); taruh(X2[0], [3.6, 2.4, 0.5], 1.5 * hadir(t, mati + 0.5, s2 - 0.05));
    taruh(ts, [3.7, 0, 0.3], 1.15 * hadir(t, s2, ip - 0.05)); const j = halus(maju(t, hps, 0.8)); taruh(id, lompat([2.5, 3.2, 0.9], [3.7, 1.4, 0.3], 1.0, j), hadir(t, s2 + 0.1) * (j < 1 ? 1 - j * 0.4 : 0)); id.rotation.z = -j * 1.5;
    // pelacak: disetop di iPhone, lalu pulang di langkah tiga
    const p2 = t > ip - 0.05 && t < s3, pulang = halus(maju(t, m3 + 0.6, 1.2)); taruh(pl, [t > s3 ? campur(3.5, 8, pulang) : 3.5, 0, 0.3], t < s4 ? 1.2 * (p2 ? hadir(t, ip - 0.05, s3) : t > s3 ? hadir(t, s3) : 0) : 0, pulang > 0 ? 0.6 : 0); pl.userData.atur(t, { cemas: t > larang ? 1 : 0, jalan: pulang > 0 ? 1 : 0, lihat: [-0.5, 0], tangan: [0.3, 0.6] });
    taruh(X2[2], [3.6, 1.8, 1.4], 1.5 * hadir(t, larang + 0.3, s3 - 0.05)); taruh(l3, [3.5, 3.95 + goyang(t), 0.3], hadir(t, s3 + 0.3, m3 + 0.6));
    taruh(mk, [2.75, 0.1, 0.3], 1.1 * hadir(t, s4, s5 - 0.05)); taruh(pi, [4.6, 0.5, 0.3], 1.35 * hadir(t, s4 + 0.15, s5 - 0.05)); taruh(X2[1], [2.75, 2.0, 1.1], 1.0 * hadir(t, mic + 0.1, s5 - 0.05)); if (t > s4) taruh(X2[0], [4.6, 2.0, 1.1], 1.0 * hadir(t, lok + 0.1, s5 - 0.05));
    taruh(sp, [2.55, 0, 0.9], 0.75 * hadir(t, s5)); sp.userData.atur(t, { lihat: [0, 0] }); taruh(pn, [4.45, 0, 0.6], 0.8 * hadir(t, s5 + 0.2)); pn.userData.atur(t, 0); taruh(kp, [3.5, 0, -0.9], 1.2 * hadir(t, s5 + 0.35)); kp.userData.atur(t, 0);
    kamBiasa(c, t, K);
    const L = (q, a, b) => O.lencana(q, 1240, 150, hadir(t, a, b)); L('1. Matikan personalisasi iklan', s1 + 0.1, s2 - 0.1); L(t < ip ? '2. Android: hapus ID iklan' : '2. iPhone: larang melacak', s2 + 0.1, s3 - 0.1); L('3. Instagram dan Facebook', s3 + 0.1, s4 - 0.1); L('4. Cabut izin yang tidak perlu', s4 + 0.1, s5 - 0.1); L('Iklan tetap ada, tapi lebih umum', s5 + 0.2);
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), ht = hpTelinga(), jk = jejakKaki(7, -2.4, 0.85, -0.6, UNGU), pl = pelacak(), sp = sepatu(), daftar = papan(3.9, 3.2, [['Kurangi jejakmu', 0.44, '#8c1d45'], ['Matikan personalisasi', 0.32], ['Hapus ID iklan', 0.32], ['Matikan data bisnis lain', 0.32], ['Cabut izin tak perlu', 0.32]], {});
  scene.add(orang, ht, jk, pl, sp, daftar);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, kecil = halus(maju(t, akhir - 0.2, 0.5)); taruh(orang, [campur(-4.0, -3.4, halus(maju(t, akhir, 0.7))), 0, 0.3], 0.95);
    orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    taruh(ht, [1.4, 2.4 + goyang(t), 0], 1.05 * hadir(t, K.mulai, s1 - 0.05)); ht.userData.telinga(t, 1 - halus(maju(t, K.W(0, 'tidak') - 0.1, 0.5)));
    jk.userData.atur(t, s1 - 0.1, 0.12, s2 + 0.3);
    taruh(pl, d ? [campur(0.9, 1.0, kecil), 0, 0.9] : [campur(5.6, 3.9, halus(maju(t, s1, 0.8))), 0, 0.3], d ? campur(1.15, 0.72, kecil) * hadir(t, s3 - 0.05) : 1.2 * hadir(t, s1 - 0.05, s2 - 0.05), d ? 0 : -0.3); pl.userData.atur(t, { jalan: !d && t < s1 + 0.9 ? 1 : 0, lihat: d ? [0, 0] : [-0.6, -0.5], tangan: d ? [2.2 + Math.sin(t * 9) * 0.25, 0.4] : [0.3, 1.0] });
    taruh(sp, d ? [campur(3.7, 3.3, kecil), 0, 0.9] : [0.6, 0, 0], d ? campur(1.1, 0.72, kecil) * hadir(t, s3 + 0.1) : 1.15 * hadir(t, s1 + 0.2, s2 - 0.05)); sp.userData.atur(t, { jalan: d && t < akhir ? 0.6 : 0 });
    taruh(daftar, [1.6, 2.45 + goyang(t, 2), 0], 1.1 * hadir(t, s2 + 0.05, s3 - 0.05), -0.05);
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [s3, [0, 3, 11.8]], [K.selesai, [0, 3, 11.2]]]), [0, 2.4, 0]);
    O.lencana('Kemungkinan besar tidak', 1190, 130, hadir(t, K.W(0, 'tidak'), s1 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 330, maju(t, akhir, 0.8), '#8c1d45');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#8fd0ff', bawah: '#dff2ff', tirai: '#5fb4ee', lantai: '#c4e4f8' });
  const orang = tokoh(), h = hpTelinga(), sp = sepatu();
  taruh(orang, [-3.8, -0.6, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'atas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(h, [3.75, 1.0, -0.2], 0.92, -0.15); h.rotation.z = -0.1; h.userData.layar({ jenis: 'sosial' }); h.userData.telinga(0, 1);
  taruh(sp, [0.75, 0.05, 1.0], 0.95, 0.1); sp.userData.atur(0.5, { lihat: [-0.4, 0.2] });
  scene.add(orang, h, sp);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['HP KAMU', 'NGUPING?'], 'KENAPA IKLAN BISA TAHU'); } };
}

export const BAB = { pembuka, nguping, jejak, pelacak: pelacakBab, lelang, pas, solusi, penutup };
export const WARNA_BAB = { pembuka: ['#a9e0f5', '#0f4f6e'], nguping: ['#ffb9a3', '#8c2a12'], jejak: ['#cdbcf8', '#43259b'], pelacak: ['#a4ecbf', '#14603a'], lelang: ['#ffe08a', '#7a4a00'], pas: ['#a9e0f5', '#0f4f6e'], solusi: ['#a4ecbf', '#14603a'], penutup: ['#ffc3d6', '#8c1d45'] };
