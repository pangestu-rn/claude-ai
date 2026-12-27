// Delapan bab "Kenapa kode QR tetap terbaca walau sebagian rusak?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bahan, bola, campur, centang, cincin, grup, hadir, halus, hp, jepit, kanvas, kotak, kotakBulat, kunci,
  layar, lompat, maju, panggung, papan, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';
import { PANJANG, RENDAH, TINGGI } from './kode.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', TERANG = '#2fbf7f', KOPI = '#6b3d1e', HITAM = '#141a2e';
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.2, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const lingkar = (x, a, b, r, w) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); };
const bulat = (k) => Math.round(k * 40) / 40; // supaya tekstur tidak digambar ulang tanpa perlu

// ---------- gambar kode QR ----------
const TEPI = 4; // pinggiran putih, dalam kotak
const SOBEK = [[45, 31.5], [42.4, 32.6], [41.6, 34.6], [39, 35.4], [38.2, 37.8], [35.6, 38.4], [34.4, 41], [32.6, 41.6], [31.5, 45]];
const sudutKode = (n) => [[0, 0], [n - 7, 0], [0, n - 7]];
/** Stiker wajah senyum; satuan kotak. */
function stiker(x, a, b, r) {
  lingkar(x, a, b, r * 1.08, '#ffffff'); lingkar(x, a, b, r, KUNING);
  for (const d of [-1, 1]) lingkar(x, a + d * r * 0.36, b - r * 0.2, r * 0.13, TINTA);
  x.beginPath(); x.arc(a, b + r * 0.05, r * 0.5, 0.35, Math.PI - 0.35); x.lineWidth = r * 0.14; x.lineCap = 'round'; x.strokeStyle = TINTA; x.stroke();
}
function noda(x, a, b, k) {
  x.save(); x.translate(a, b); x.scale(k, k);
  x.beginPath();
  for (let i = 0; i <= 60; i++) { const q = (i / 60) * Math.PI * 2, r = 4.3 + 0.55 * Math.sin(q * 3 + 1) + 0.35 * Math.sin(q * 7); x.lineTo(Math.cos(q) * r, Math.sin(q) * r); }
  x.fillStyle = KOPI; x.fill(); x.lineWidth = 0.35; x.strokeStyle = '#4c2911'; x.stroke();
  lingkar(x, 5.6, 2.6, 0.7, KOPI); lingkar(x, -4.6, 4, 0.55, KOPI); lingkar(x, 4.4, -4.6, 0.6, KOPI);
  x.beginPath(); x.ellipse(-1.4, -1.8, 1.3, 0.6, -0.6, 0, 7); x.fillStyle = 'rgba(255,255,255,.22)'; x.fill();
  x.restore();
}
/** Satuan: satu kotak kode. s: { isi 0..1, kopi, robek, stiker: [[x,y,r,k]], logo, sorot, tepi, pulih } */
function gambarKode(x, M, s = {}) {
  const n = M.length, N = n + TEPI * 2;
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, N, N);
  if (s.tepi) { x.fillStyle = '#8fe3b5'; x.globalAlpha = s.tepi; x.fillRect(0, 0, N, N); x.globalAlpha = 1; x.fillStyle = '#ffffff'; x.fillRect(TEPI, TEPI, n, n); }
  x.save(); x.translate(TEPI, TEPI);
  const isi = (s.isi ?? 1) * n * n;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (r * n + c >= isi || M[r][c] !== '1') continue;
    const pulih = s.pulih && Math.hypot(c + 0.5 - 24, r + 0.5 - 13) < 6 * s.pulih;
    x.fillStyle = pulih ? HIJAU : HITAM; x.fillRect(c, r, 1.03, 1.03);
  }
  if (s.sorot) for (const [a, b] of sudutKode(n)) { x.strokeStyle = '#ff5a3c'; x.globalAlpha = s.sorot; x.lineWidth = 0.9; x.beginPath(); x.roundRect(a - 1, b - 1, 9, 9, 1.4); x.stroke(); x.globalAlpha = 1; }
  if (s.logo) { x.save(); x.translate(n / 2, n / 2); x.scale(s.logo, s.logo); x.beginPath(); x.roundRect(-4.6, -4.6, 9.2, 9.2, 1.8); x.fillStyle = '#ffffff'; x.fill(); x.beginPath(); x.roundRect(-3.9, -3.9, 7.8, 7.8, 1.5); x.fillStyle = UNGU; x.fill(); x.beginPath(); x.moveTo(-1.4, -2.1); x.lineTo(2.2, 0); x.lineTo(-1.4, 2.1); x.closePath(); x.fillStyle = '#ffffff'; x.fill(); x.restore(); }
  if (s.kopi) noda(x, 24, 13, s.kopi * 1.2);
  for (const [a, b, r, k = 1] of s.stiker ?? []) if (k > 0) stiker(x, a, b, r * k);
  x.restore();
  if (s.robek) { x.save(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); SOBEK.forEach((p) => x.lineTo(...p)); x.lineTo(46, 46); x.closePath(); x.fill(); x.restore(); }
}
const KOTOR = { kopi: 1, robek: 1, stiker: [[13, 25, 3.6]] };

const lembar = (w, sobek) => { // badan kartu, dengan atau tanpa pojok sobek
  const u = w / 45, f = new THREE.Shape(); f.moveTo(-w / 2, w / 2); f.lineTo(w / 2, w / 2);
  if (sobek) SOBEK.forEach(([a, b]) => f.lineTo(a * u - w / 2, w / 2 - b * u)); else f.lineTo(w / 2, -w / 2);
  f.lineTo(-w / 2, -w / 2); f.closePath();
  const j = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth: 0.12, bevelEnabled: false }), bahan('#ffffff')); j.position.z = -0.07; j.castShadow = true; return j;
};
/** Kartu kode QR datar. userData.ulang(s). */
function kartu(M = TINGGI, w = 3.6) {
  const N = M.length + TEPI * 2, k = kanvas(1080, 1080, (x, cw, ch, s) => { x.save(); x.scale(cw / N, ch / N); gambarKode(x, M, s ?? {}); x.restore(); });
  const utuh = lembar(w), rusak = lembar(w, true), g = grup(utuh, rusak, layar(w, w, k.tex, [0, 0, 0.06]));
  g.userData.ulang = (s = {}) => { k.ulang(s); utuh.visible = !s.robek; rusak.visible = !!s.robek; };
  g.userData.ulang();
  return g;
}
/** Tokoh kode QR: kartu dengan topi wajah, tangan, dan kaki. */
function siKode(warna = UNGU) {
  const K = kartu(TINGGI, 3.2), m = wajah(0.42, 0.17, 0.2, 0), kp = grup(kotak(3.3, 0.95, 0.34, warna, [0, 0, 0], 0.16), m); m.position.y = 0.1; m.children[2].material = bahan('#ffffff');
  for (const x of [-0.42, 0.42]) { const q = tabung(0.27, 0.27, 0.03, '#ffffff', [x, 0.1, 0.17], 28); q.rotation.x = Math.PI / 2; q.castShadow = false; kp.add(q); }
  const lengan = [-1, 1].map((s) => { const q = grup(kotak(0.24, 1.0, 0.24, warna, [0, -0.45, 0], 0.1), bola(0.2, '#ffffff', [0, -1.02, 0], 16)); q.position.set(s * 1.68, 0.5, -0.05); return q; });
  K.position.y = -0.5; kp.position.y = 1.5; const b = grup(K, kp, ...lengan), kaki = [-0.75, 0.75].map((x) => grup(kotak(0.3, 0.6, 0.3, warna, [x, 0.35, -0.05], 0.1), kotak(0.5, 0.2, 0.62, TINTA, [x, 0.1, 0.1], 0.08))), g = grup(b, ...kaki);
  g.userData.atur = (t, { s = {}, cemas = 0, lihat = [0, 0], angkat = 0, jalan = 0 } = {}) => {
    K.userData.ulang(s); m.userData.atur(t, lihat, cemas); m.children[2].position.y -= 0.12;
    b.position.y = 2.62 + Math.sin(t * 2.4) * 0.025 + jalan * Math.abs(Math.sin(t * 8)) * 0.12;
    lengan.forEach((q, i) => { q.rotation.z = (i ? 1 : -1) * (0.3 + angkat * 2.2 + Math.sin(t * (angkat ? 8 : 2.2) + i) * 0.1); });
  };
  g.userData.atur(0);
  return g;
}

// ---------- benda lain ----------
/** HP pemindai: { j: 'scan'|'ok'|'gagal', s, putar, g } */
function pemindai() {
  const h = hp((x, w, h2, s) => {
    const latar = { scan: '#2b3358', ok: '#dcf7e8', gagal: '#ffe1db' }[s.j]; x.fillStyle = latar; x.fillRect(0, 0, w, h2);
    if (s.j === 'scan') {
      tulis(x, 'Scan kode QR', w / 2, 170, 62, '#ffffff');
      x.save(); x.translate(w / 2, 600); x.rotate(s.putar ?? 0); const u = 370 / 45; x.scale(u, u); x.translate(-22.5, -22.5); x.beginPath(); x.rect(0, 0, 45, 45); x.clip(); gambarKode(x, TINGGI, { ...s.s, robek: 0 }); x.restore();
      x.strokeStyle = KUNING; x.lineWidth = 18; x.lineCap = 'round'; for (const a of [-1, 1]) for (const b of [-1, 1]) { x.beginPath(); x.moveTo(w / 2 + a * 255, 600 + b * 160); x.lineTo(w / 2 + a * 255, 600 + b * 255); x.lineTo(w / 2 + a * 160, 600 + b * 255); x.stroke(); }
      x.fillStyle = '#ff5a3c'; x.fillRect(w / 2 - 240, 600 + (s.g ?? 0) * 225, 480, 12); tulis(x, 'mencari...', w / 2, 1010, 56, '#c5cde0');
    } else {
      const ok = s.j === 'ok'; lingkar(x, w / 2, 430, 165, ok ? TERANG : '#e2574c'); x.strokeStyle = '#ffffff'; x.lineWidth = 46; x.lineCap = x.lineJoin = 'round'; x.beginPath();
      if (ok) { x.moveTo(w / 2 - 75, 435); x.lineTo(w / 2 - 20, 492); x.lineTo(w / 2 + 82, 372); } else { x.moveTo(w / 2 - 62, 368); x.lineTo(w / 2 + 62, 492); x.moveTo(w / 2 + 62, 368); x.lineTo(w / 2 - 62, 492); } x.stroke();
      tulis(x, ok ? 'Terbaca!' : 'Tidak terbaca', w / 2, 720, 84, ok ? HIJAU : MERAH, 'center', 900, w - 50);
      if (ok) { kotakBulat(x, 40, 830, w - 80, 190, 40, '#ffffff'); tulis(x, 'youtube.com/', w / 2, 890, 54, ABU, 'center', 800); tulis(x, '@pangesturahmatn', w / 2, 960, 54, TINTA, 'center', 900, w - 110); }
    }
  }, { j: 'scan' });
  const g = grup(h);
  g.userData.atur = (t, s) => h.userData.layar(s.j === 'scan' ? { ...s, g: bulat(Math.sin(t * 4)) } : { j: s.j });
  return g;
}
function cangkir() { const c = grup(tabung(0.62, 0.48, 1.0, '#ffffff', [0, 0.5, 0], 32), tabung(0.55, 0.55, 0.04, KOPI, [0, 0.99, 0], 32)), p = cincin(0.28, 0.08, '#ffffff', [0.68, 0.52, 0]); c.add(p); return c; }
/** Balok angka biner: gelap untuk 1, putih untuk 0; polos sebelum "digambar". */
function balok(b, w = 1) { const g = grup(), polos = papan(w, w, [[b, w * 0.7, TINTA]], { warna: '#ffd98a', tebal: 0.5 }), jadi = papan(w, w, [[b, w * 0.34, b === '1' ? '#8d99c4' : '#a9b4cc']], { warna: b === '1' ? HITAM : '#ffffff', tebal: 0.5 }); g.add(polos, jadi); g.userData.atur = (k) => { polos.visible = !k; jadi.visible = !!k; }; g.userData.atur(1); return g; }
const angka = (a, warna = '#ffffff', tinta = TINTA) => papan(1.45, 1.75, [[a, 1.15, tinta]], { warna, tebal: 0.26 });
function ransel() { const p = label('CADANGAN', 1.75, '#ffffff', 0.27, MERAH); p.position.set(0, 0.62, 0.72); return grup(kotak(2.0, 2.3, 1.1, '#f2843a', [0, 1.15, 0], 0.32), kotak(1.55, 0.95, 0.4, '#d9651d', [0, 0.62, 0.48], 0.16), kotak(1.85, 0.7, 0.3, '#ff9d57', [0, 1.75, 0.48], 0.14), kotak(0.3, 0.3, 0.1, KUNING, [0, 1.45, 0.64], 0.05), cincin(0.28, 0.07, '#d9651d', [0, 2.35, 0], Math.PI), p); }
function kardus() { const q = kartu(RENDAH, 0.95); q.position.set(0, 0.62, 0.66); return grup(kotak(1.5, 1.2, 1.2, '#d9a566', [0, 0.6, 0], 0.05), kotak(0.26, 1.22, 1.22, '#f0d3a2', [-0.55, 0.6, 0], 0.02), q); }
function ban() { const g = grup(kotak(8.4, 0.24, 1.7, '#4a5684', [0, 1.0, 0], 0.1), kotak(8.5, 0.1, 1.3, '#2a3155', [0, 1.13, 0], 0.03)); for (const x of [-3.5, 0, 3.5]) g.add(kotak(0.24, 0.95, 1.2, '#7a8cf0', [x, 0.47, 0], 0.05)); for (let i = 0; i < 9; i++) { const r = tabung(0.15, 0.15, 0.1, '#c5cde0', [-3.8 + i * 0.95, 1.0, 0.86], 16); r.rotation.x = Math.PI / 2; g.add(r); } return g; }
function helm(o) { o.userData.kepala.add(new THREE.Mesh(new THREE.SphereGeometry(1.34, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), bahan(KUNING)).translateY(1.46), tabung(1.5, 1.5, 0.1, '#f2b632', [0, 1.46, 0.12], 36)); return o; }
const TINGKAT = [['L', 7, '#8fd0ff'], ['M', 15, '#7fe0b4'], ['Q', 25, '#ffcf3f'], ['H', 30, '#ff8b6b']];

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), Q = siKode(), H = pemindai(); scene.add(orang, Q, H);
  const kp = K.W(0, 'kopi') - 0.15, sb = K.W(0, 'sobek') - 0.15, st = K.W(0, 'stiker') - 0.15, s1 = K.S(1), ok = K.W(1, 'masih') - 0.15, s2 = K.S(2), judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    const e = halus(maju(t, judul, 0.6)), sc = t > s1 - 0.1 && t < s2;
    taruh(orang, [campur(-4.0, -3.8, e), 0, 0.4], 0.92); orang.userData.atur(t, { kanan: sc ? 'depan' : t > s2 && t < K.S(3) ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t > ok && t < s2 ? 1 : 0, senyum: t > K.S(3) });
    taruh(Q, [campur(sc ? 2.5 : 1.9, 1.2, e), 0, 0], campur(0.98, 0.72, e) * hadir(t, -1)); Q.userData.atur(t, { s: { kopi: bulat(hadir(t, kp)), robek: t > sb ? 1 : 0, stiker: [[13, 25, 3.6, bulat(hadir(t, st))]] }, cemas: t > kp && t < ok ? 1 : 0, angkat: t > ok && t < s2 ? 1 : 0, lihat: [-0.4, 0] });
    if (t > sb && t < sb + 0.35) Q.rotation.z = Math.sin((t - sb) * 40) * 0.05; else Q.rotation.z = 0;
    taruh(H, [-1.15, 2.35 + goyang(t), 1.2], 0.72 * hadir(t, s1 - 0.1, s2 + 0.1), 0.25); H.userData.atur(t, t > ok ? { j: 'ok' } : { j: 'scan', s: KOTOR });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.3]], [judul, [0, 3, 11.8]]]));
    O.lencana('Masih terbaca!', 1240, 72, hadir(t, ok + 0.1, s2 - 0.05)); O.lencana('Yang hilang ke mana?', 1240, 72, hadir(t, s2 + 0.3, K.S(3)));
    if (t > judul) O.judulBesar(['Kode QR rusak,', 'kok terbaca?'], 'RAHASIA DATA CADANGAN', 1240, 250, maju(t, judul + 0.05, 0.9), '#0f4f6e');
  } };
}

// ---------- 1. isi ----------
function isi(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), al = papan(4.3, 1.0, [['youtube.com/@pangesturahmatn', 0.4, BIRU]], {}), Q = kartu(TINGGI, 4.2), B = [balok('1', 2), balok('0', 2)], lb = [label('hitam = 1', 1.9, HITAM, 0.34), label('putih = 0', 1.9, '#ffffff', 0.34, TINTA)], A = papan(2.0, 2.0, [['A', 1.5, '#ffffff']], { warna: MERAH, tebal: 0.4 }), D = [...'01000001'].map((b) => balok(b, 0.86));
  scene.add(orang, al, Q, ...B, ...lb, A, ...D);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), gb = K.W(0, 'digambar') - 0.2, pt = K.W(1, 'kotak putih') - 0.15, dl = K.W(2, 'delapan') - 0.2, dg = K.W(2, 'Digambar') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    taruh(al, [1.8, 2.7 + goyang(t), 0.3], 1.25 * hadir(t, K.S(0), gb + 0.1));
    const a = hadir(t, gb + 0.1, s1 - 0.05) + hadir(t, s3); taruh(Q, [1.8, 2.5 + goyang(t, 0, 0.03), 0], a); Q.userData.ulang({ isi: bulat(t < s1 ? maju(t, gb + 0.2, 1.6) : maju(t, s3, 1.9)) });
    B.forEach((o, i) => { const q = hadir(t, i ? pt : s1 + 0.6, s2 - 0.05); taruh(o, [0.2 + i * 3.2, 2.9 + goyang(t, i), 0], q, -0.12); taruh(lb[i], [0.2 + i * 3.2, 1.2, 0.4], q); });
    taruh(A, [1.6, 3.9 + goyang(t), 0], hadir(t, s2, s3 - 0.05)); D.forEach((o, i) => { taruh(o, [-1.85 + i * 0.94, 1.65 + goyang(t, i, 0.03), 0.3], hadir(t, dl + i * 0.09, s3 - 0.05)); const m = dg + i * 0.1; o.userData.atur(t > m ? 1 : 0); o.rotation.x = t > m ? (1 - halus(maju(t, m, 0.35))) * 1.4 : 0; });
    kamBiasa(c, t, K);
    O.lencana('Tulisan biasa', 1240, 95, hadir(t, K.W(0, 'tulisan') - 0.1, gb)); O.lencana('Huruf jadi kotak', 1240, 95, hadir(t, dg + 0.9, s3 - 0.1)); O.lencana('Jadi satu alamat website', 1240, 95, hadir(t, K.W(3, 'jadilah') - 0.1));
  } };
}

// ---------- 2. sudut ----------
function sudut(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), Q = kartu(TINGGI, 4.2), H = pemindai(), P = helm(tokoh({ jaket: '#e8892b', rambut: '#20222b', rambut2: '#3a3d4a', kacamata: false, kumis: false })), Bn = ban(), D = Array.from({ length: 4 }, kardus), th = papan(2.5, 1.1, [['1994', 0.72, '#ffffff']], { warna: HIJAU });
  scene.add(orang, Q, H, P, Bn, ...D, th);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tb = K.W(2, 'terbalik') - 0.4;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true }); if (t > s3) orang.position.set(-4.5, 0, 0.6);
    const a = hadir(t, K.mulai + 0.3, s3 - 0.05), g = halus(maju(t, s1, 0.5)); taruh(Q, [campur(1.9, 3.1, g), 2.55 + goyang(t, 0, 0.03), 0], campur(1, 0.88, g) * a);
    const r = t < s2 ? 0 : campur(campur(0, -0.6, halus(maju(t, s2 + 0.3, 0.6))), -Math.PI, halus(maju(t, tb, 0.7))); Q.rotation.z = r; Q.userData.ulang({ sorot: bulat(0.55 + 0.45 * Math.sin(t * 5)) });
    taruh(H, [-0.75, 2.4 + goyang(t, 1), 0.8], 0.98 * hadir(t, s1, s3 - 0.05), 0.12); H.userData.atur(t, (t > s2 + 1.1 && t < tb) || t > tb + 1.0 ? { j: 'ok' } : { j: 'scan', s: { sorot: 1 }, putar: bulat(-r) });
    const f = hadir(t, s3); taruh(Bn, [1.6, 0, 0.2], f); D.forEach((o, i) => taruh(o, [-2.2 + ((t * 0.75 + i * 2) % 7.8), 1.18, 0.2], 0.95 * f)); taruh(P, [3.2, 0.2, -2.0], 0.95 * f, -0.15); P.userData.atur(t, { kiri: 'jelas', lihat: [-0.3, -0.6], senyum: true }); taruh(th, [-0.5, 4.1 + goyang(t), -1.2], 1.15 * hadir(t, K.W(3, '1994') - 0.2));
    kamBiasa(c, t, K);
    O.lencana('Tiga kotak penanda', 1240, 80, hadir(t, K.W(0, 'tiga') - 0.1, s1 - 0.1)); O.lencana('Kodenya di sini!', 1240, 80, hadir(t, K.W(1, 'kamera') - 0.1, s2 - 0.1)); O.lencana('Miring pun bisa', 1240, 80, hadir(t, s2 + 0.7, tb)); O.lencana('Terbalik juga bisa', 1240, 80, hadir(t, tb + 0.5, s3 - 0.1)); O.lencana('Awalnya untuk pabrik', 1240, 80, hadir(t, K.W(3, 'Awalnya') - 0.1), 'mendata suku cadang mobil');
  } };
}

// ---------- 3. cadangan ----------
function cadangan(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), Q = siKode(), R = ransel(), N = ['4', '7', '2'].map((a) => angka(a)), J = angka('13', UNGU, '#ffffff'), nm = [label('catatan', 1.7, ABU), label('jumlah', 1.6, UNGU)], C = cangkir(), Nd = kanvas(400, 400, (x) => { x.scale(400 / 13, 400 / 13); noda(x, 6.5, 6.5, 1); }), nd = layar(2.5, 2.5, Nd.tex, [0, 0, 0]), rm = ['13 − 4 − 2 = ?', '13 − 4 − 2 = 7'].map((q, i) => papan(5.2, 1.25, [[q, 0.8, i ? HIJAU : TINTA]], {})), K2 = kartu(TINGGI, 4.2);
  scene.add(orang, Q, R, ...N, J, ...nm, C, nd, ...rm, K2);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), an = ['empat', 'tujuh', 'dan dua'].map((q) => K.W(1, q) - 0.15), jm = K.W(1, 'jumlahnya') - 0.1, tp = K.W(2, 'ketumpahan') - 0.2, h7 = K.W(3, 'tujuh') - 0.1, pl = K.W(4, 'dihitung') - 0.2, cd = K.W(0, 'data') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s2 || t > h7, kejut: t > tp && t < s3 ? 1 : 0 });
    const a = hadir(t, K.mulai, s1 - 0.05); taruh(Q, [0.8, 0, 0], a); Q.userData.atur(t, { angkat: t > cd ? 1 : 0, lihat: [0.6, 0] }); taruh(R, t > cd ? lompat([3.9, 4.5, 0.4], [3.9, 0, 0.4], 0.5, maju(t, cd, 0.4)) : [3.9, 0, 0.4], 1.1 * hadir(t, cd, s1 - 0.05), -0.2);
    N.forEach((o, i) => taruh(o, [-1.3 + i * 1.75, 2.2 + goyang(t, i, 0.03), 0], hadir(t, an[i], s4 - 0.05))); taruh(J, [4.15, 2.2 + goyang(t, 3, 0.03), 0], hadir(t, jm, s4 - 0.05));
    taruh(nm[0], [0.45, 0.85, 0.3], hadir(t, an[0], s4 - 0.05)); taruh(nm[1], [4.15, 0.85, 0.3], hadir(t, jm, s4 - 0.05));
    taruh(C, [1.5, 4.2, 0.3], 1.15 * hadir(t, s2, s3 - 0.1)); C.rotation.z = 2.0 * halus(maju(t, tp - 0.15, 0.35));
    const kl = maju(t, tp + 0.15, 0.3); taruh(nd, [0.45, campur(3.9, 2.2, kl), 0.45], t < tp + 0.1 ? 0 : campur(0.3, 1, kl) * (1 - halus(maju(t, h7, 0.35))));
    rm.forEach((o, i) => taruh(o, [1.5, 4.2 + goyang(t), 0.2], i ? (t > h7 ? hadir(t, h7 - 0.2, s4 - 0.05) : 0) : t < h7 ? hadir(t, s3 + 0.6) : 0));
    const p = halus(maju(t, pl, 1.2)); taruh(K2, [1.8, 2.5 + goyang(t, 0, 0.03), 0], hadir(t, s4)); K2.userData.ulang(p > 0 ? { pulih: 1, kopi: bulat(1 - p) } : { kopi: 1 });
    kamBiasa(c, t, K);
    O.lencana('Bawa cadangan ke mana-mana', 1130, 80, hadir(t, cd + 0.3, s1 - 0.1)); O.lencana('Reed-Solomon', 1240, 80, hadir(t, K.W(4, 'Reed') - 0.1, pl - 0.05), 'rumus pemulih data'); O.lencana('Dihitung lagi, lalu pulih', 1240, 80, hadir(t, pl));
  } };
}

// ---------- 4. tingkat ----------
function tingkat(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), T = TINGKAT.map(([n, p, w]) => { const h = p * 0.105, b = grup(tabung(0.62, 0.62, h, w, [0, h / 2, 0], 36)), g = grup(tabung(0.8, 0.8, 0.16, '#ffffff', [0, 0.08, 0], 36), b), a = papan(1.35, 0.72, [[`${p}%`, 0.5, TINTA]], {}), l = label(n, 0.75, UNGU, 0.42); l.position.set(0, 0.5, 0.75); g.add(a, l); g.userData.atur = (k, s) => { b.scale.set(s, Math.max(k, 0.01), s); a.position.set(0, h * k + 0.62, 0.1); a.scale.setScalar(Math.max(k * s, 0.01)); }; return g; });
  const Q = [kartu(RENDAH, 3.1), kartu(TINGGI, 3.1)], lb = [label('cadangan 7%', 2.5, BIRU, 0.32), label('cadangan 30%', 2.6, '#c9502e', 0.32)], L = kartu(TINGGI, 4.2);
  const alas = kotak(8.0, 0.4, 1.9, '#ffffff', [0, 0, 0], 0.1); scene.add(orang, ...T, ...Q, ...lb, L, alas);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tg = K.W(1, 'Yang paling tinggi') - 0.1, lg = K.W(3, 'logo') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    T.forEach((o, i) => { taruh(o, [-1.2 + i * 1.9, 0.4, 0], hadir(t, K.mulai + 1.3 + i * 0.12, s2 - 0.05)); const pilih = (i === 0 && t > s1 && t < tg) || (i === 3 && t > tg); o.userData.atur(halus(maju(t, K.S(0) + i * 0.2, 0.7)), pilih ? 1.12 + 0.05 * Math.sin(t * 7) : 1); });
    taruh(alas, [1.65, 0.2, 0], hadir(t, K.mulai + 1.1, s2 - 0.05));
    Q.forEach((o, i) => { const q = hadir(t, s2 + i * 0.5, s3 - 0.05); taruh(o, [0.05 + i * 3.6, 2.85 + goyang(t, i, 0.03), 0], q); taruh(lb[i], [0.05 + i * 3.6, 0.85, 0.3], q); });
    taruh(L, [1.8, 2.5 + goyang(t, 0, 0.03), 0], hadir(t, s3)); L.userData.ulang({ logo: bulat(hadir(t, lg)) });
    kamBiasa(c, t, K);
    O.lencana('Empat tingkat cadangan', 1240, 80, hadir(t, K.W(0, 'empat') - 0.1, s2 - 0.1)); O.lencana('Isinya sama, kotaknya beda', 1240, 80, hadir(t, K.W(2, 'Isinya') - 0.1, s3 - 0.1)); O.lencana('Logo menutupi sebagian', 1240, 80, hadir(t, lg + 0.3));
  } };
}

// ---------- 5. gagal ----------
export const BANYAK = [[13, 25, 4.4], [24, 13, 4.4], [20, 21, 4.2], [28, 24, 4.6], [16, 14, 4], [22, 31, 4.4], [12, 34, 3.4], [33, 14, 4]];
function gagal(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), Q = siKode(), H = pemindai(); scene.add(orang, Q, H);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), gg = K.W(1, 'datanya') - 0.1, am = K.W(2, 'masih') - 0.2, tk = K.W(3, 'stiker') - 0.1, bg = K.W(3, 'bingung') - 0.3;
  return { scene, gambar(t, c, O) {
    const buruk = (t > gg && t < s2) || t > bg; pandu(orang, t, O, { senyum: t > am && t < s3, kejut: buruk ? 0.8 : 0 }); orang.position.x = -4.5;
    const geser = halus(maju(t, tk, 0.6)), st = t < s2 ? BANYAK.map(([a, b, r], i) => [a, b, r, bulat(hadir(t, i ? s1 + i * 0.28 : K.S(0) + 0.3))]) : [[campur(18.5, 3.5, geser), campur(18.5, 3.5, geser), 4.2, bulat(hadir(t, s2 + 0.4))]];
    taruh(Q, [2.9, 0, 0], 0.98); Q.userData.atur(t, { s: { stiker: st }, cemas: buruk || (t > s1 && t < s2) ? 1 : 0, lihat: [-0.6, 0], angkat: t > am && t < s3 ? 1 : 0 });
    const j = t > gg && t < s2 ? 'gagal' : t > am && t < s3 ? 'ok' : t > bg ? 'gagal' : 'scan'; taruh(H, [-1.15, 2.4 + goyang(t, 1), 0.8], 0.98 * hadir(t, s1 - 0.2), 0.12); H.userData.atur(t, { j, s: { stiker: st } });
    kamBiasa(c, t, K);
    O.lencana('Cadangan ada batasnya', 1240, 72, hadir(t, K.W(0, 'Cadangannya') - 0.1, s1 - 0.1)); O.lencana('Terlalu banyak tertutup', 1240, 72, hadir(t, gg, s2 - 0.1)); O.lencana('Di tengah: aman', 1240, 72, hadir(t, am, s3 - 0.05)); O.lencana('Di sudut: gagal', 1240, 72, hadir(t, bg));
  } };
}

// ---------- 6. tips ----------
function tips(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), Q = siKode(), P = kartu(TINGGI, 3.3), tg = grup(tabung(0.12, 0.12, 5, ABU, [0, 2.3, -0.3], 16), kotak(3.7, 3.7, 0.2, UNGU, [0, 3, -0.18], 0.1)), mt = grup(bola(0.75, KUNING, [0, 0, 0])), D = [kartu(RENDAH, 3.1), kartu(PANJANG, 3.1)], lb = [label('alamat pendek', 2.6, HIJAU, 0.32), label('alamat panjang', 2.7, MERAH, 0.32)], y = centang(), x = silang(), T = kartu(TINGGI, 4.2), H = pemindai(), Tp = Array.from({ length: 6 }, () => kartu(TINGGI, 2.6));
  for (let i = 0; i < 10; i++) { const q = kotak(0.14, 0.45, 0.14, '#ffb648', [0, 0, 0], 0.05), a = (i / 10) * Math.PI * 2; q.position.set(Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0); q.rotation.z = a - Math.PI / 2; mt.add(q); }
  P.position.set(0, 3, 0); tg.add(P); scene.add(orang, Q, tg, mt, ...D, ...lb, y, x, T, H, ...Tp); Tp.forEach((o) => { o.rotation.x = -Math.PI / 2; });
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), lg = K.W(1, 'logo') - 0.2, lr = K.W(1, 'ditempel') - 0.1, ok = K.W(4, 'scan') + 0.35, ct = K.W(4, 'dicetak') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    taruh(Q, [1.9, 0, 0], 1.05 * hadir(t, K.mulai, s1 - 0.05)); Q.userData.atur(t, { angkat: 1, lihat: [-0.4, 0] });
    taruh(tg, [1.5, -0.3, 0], 0.98 * hadir(t, s1, s2 - 0.05)); P.userData.ulang({ logo: bulat(hadir(t, lg)) }); taruh(mt, [4.5, 4.35, -0.8], 0.85 * hadir(t, lr, s2 - 0.05)); mt.rotation.z = t * 0.4;
    D.forEach((o, i) => { const q = hadir(t, s2 + i * 0.6, s3 - 0.05); taruh(o, [0.05 + i * 3.6, 2.85 + goyang(t, i, 0.03), 0], q); taruh(lb[i], [0.05 + i * 3.6, 0.85, 0.3], q); }); taruh(y, [1.5, 4.2, 0.5], 0.7 * hadir(t, K.W(2, 'kotaknya') - 0.1, s3 - 0.05)); taruh(x, [5.0, 4.2, 0.5], 0.7 * hadir(t, K.W(2, 'kotaknya') + 0.1, s3 - 0.05));
    taruh(T, [1.8, 2.5 + goyang(t, 0, 0.03), 0], hadir(t, s3, s4 - 0.05)); T.userData.ulang({ tepi: bulat(0.6 + 0.4 * Math.sin(t * 6)) });
    taruh(H, [0.1, 2.4 + goyang(t), 0.6], hadir(t, s4), 0.1); H.userData.atur(t, { j: t > ok ? 'ok' : 'scan' }); Tp.forEach((o, i) => { taruh(o, [3.4 + (i % 2) * 0.12, 0.12 + i * 0.2, -1.2], hadir(t, ct + i * 0.09)); o.rotation.z = (i % 3 - 1) * 0.09; });
    kamBiasa(c, t, K); if (t > s4) c.position.y += 1.2 * halus(maju(t, s4, 0.6)), c.lookAt(0, 2.45, 0);
    O.lencana('1. Pilih cadangan tinggi', 1240, 72, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('2. Pakai alamat pendek', 1240, 72, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('3. Sisakan pinggiran putih', 1240, 72, hadir(t, s3 + 0.1, s4 - 0.1)); O.lencana('4. Coba dulu, baru cetak', 1240, 72, hadir(t, s4 + 0.1));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), Q = siKode(), R = ransel(), Z = kartu(TINGGI, 4.3); scene.add(orang, Q, R, Z); Z.userData.ulang(KOTOR);
  const s1 = K.S(1), s3 = K.S(3), akhir = K.E(3) + 0.2, hl = K.W(0, 'yang hilang') - 0.1;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)); taruh(orang, [campur(-4.0, -3.6, e), 0, 0.3], 0.95);
    orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    const a = hadir(t, K.mulai, s1 - 0.05), p = halus(maju(t, hl, 1)); taruh(Q, [0.9, 0, 0], 1.02 * a); Q.userData.atur(t, { s: p > 0 ? { pulih: 1, kopi: bulat(1 - p) } : { kopi: 1 }, angkat: p, lihat: [0.5, 0] }); taruh(R, [4.0, 0, 0.4], 1.05 * a, -0.2);
    taruh(Z, [campur(1.8, 1.95, e), campur(2.55, 1.62, e), 0.4], campur(1, 0.7, e) * hadir(t, s1)); // menghadap kamera dan diam, supaya bisa di-scan
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [s3, [0, 3, 11.8]], [K.selesai, [0, 3, 11.6]]]), [0, 2.4, 0]);
    O.lencana('Yang hilang dihitung lagi', 1240, 80, hadir(t, hl, s1 - 0.1)); O.lencana('Coba scan sekarang!', 1240, 72, hadir(t, K.W(1, 'Coba') - 0.1, K.S(2) - 0.05)); O.lencana('Tulis di komentar', 1240, 72, hadir(t, K.S(2), s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#14603a');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#eefaff', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), Q = siKode(), C = cangkir();
  taruh(orang, [-4.1, -0.95, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(Q, [3.75, 0, 0.3], 0.8); Q.userData.atur(0.5, { s: KOTOR, cemas: 1, lihat: [-0.6, 0.2] }); taruh(C, [0.9, 1.9, 0.6], 1.25); C.rotation.set(0.25, Math.PI, 1.9);
  scene.add(orang, Q, C);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['QR RUSAK,', 'KOK BISA?'], 'KENAPA TETAP TERBACA'); } };
}

export const BAB = { pembuka, isi, sudut, cadangan, tingkat, gagal, tips, penutup };
export const WARNA_BAB = { pembuka: ['#a9e0f5', '#0f4f6e'], isi: ['#ffe08a', '#7a4a00'], sudut: ['#a4ecbf', '#14603a'], cadangan: ['#ffc3d6', '#8c1d45'], tingkat: ['#cdbcf8', '#43259b'], gagal: ['#ffb9a3', '#8c2a12'], tips: ['#a9e0f5', '#0f4f6e'], penutup: ['#a4ecbf', '#14603a'] };
