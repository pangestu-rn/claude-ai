// Delapan bab "Kenapa GPS bisa tahu posisi kamu?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, acak, bahan, bola, campur, centang, cincin, grup, hadir, halus, hp, jamTangan, jepit, kanvas, kotak, kotakBulat, kunci,
  layar, maju, panggung, papan, router, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', TERANG = '#2fbf7f', TITIK = '#2f7bf6';
const WARNA_SAT = ['#e2574c', '#8a5cf0', '#ef8a1d', '#1f9f78'];
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.2, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const lingkar = (x, a, b, r, w) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); };
const bulat = (k) => Math.round(k * 40) / 40; // supaya tekstur tidak digambar ulang tanpa perlu

// ---------- gambar peta ----------
/** Peta tiruan; satuan bebas. muat 0..1 = bagian peta yang sudah termuat. */
function gambarPeta(x, w, h, muat = 1) {
  x.save();
  x.fillStyle = '#e4e8f0'; x.fillRect(0, 0, w, h);
  x.strokeStyle = '#cfd6e4'; x.lineWidth = 0.4;
  for (let i = 0; i < Math.max(w, h); i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); }
  x.beginPath(); x.rect(0, 0, w, h * muat); x.clip();
  x.fillStyle = '#fbf1da'; x.fillRect(0, 0, w, h);
  for (let r = 0; r * 22 < h; r++) for (let c = 0; c * 26 < w; c++) {
    const taman = (r * 3 + c) % 5 === 1, s = acak(r * 9 + c);
    x.fillStyle = taman ? '#bfe5a8' : ['#f6dfb8', '#f3d6c4', '#e8dcc6'][Math.floor(s * 3)];
    x.beginPath(); x.roundRect(c * 26 + 3, r * 22 + 3, 20, 16, 2); x.fill();
    if (taman) for (let i = 0; i < 4; i++) lingkar(x, c * 26 + 7 + i * 4, r * 22 + 8 + (i % 2) * 5, 1.8, '#8fcf78');
  }
  x.strokeStyle = '#a9d8f5'; x.lineWidth = 8; x.beginPath(); x.moveTo(-5, h * 0.78); x.bezierCurveTo(w * 0.3, h * 0.62, w * 0.55, h * 1.02, w + 5, h * 0.8); x.stroke();
  x.strokeStyle = '#ffd56b'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, 44); x.lineTo(w, 44); x.moveTo(52, 0); x.lineTo(52, h); x.stroke();
  x.restore();
}
function titikBiru(x, a, b, r = 3.4, luas = 0) {
  if (luas) { x.globalAlpha = 0.25; lingkar(x, a, b, luas, TITIK); x.globalAlpha = 1; }
  lingkar(x, a, b, r * 1.35, '#ffffff'); lingkar(x, a, b, r, TITIK);
}

// ---------- HP ----------
/** Keadaan layar: { j: 'peta'|'dengar'|'unduh'|'izin', x, y, luas, muat, p, mati, titik } */
function ponsel() {
  const h = hp((x, w, h2, s) => {
    if (s.j === 'dengar') {
      const g = x.createLinearGradient(0, 0, 0, h2); g.addColorStop(0, '#8fd0ff'); g.addColorStop(1, '#4f8df0'); x.fillStyle = g; x.fillRect(0, 0, w, h2);
      for (const d of [-1, 1]) { lingkar(x, w / 2 + d * 130, 480, 78, '#ffffff'); lingkar(x, w / 2 + d * 130 + (s.x ?? 0) * 26, 480 + (s.y ?? 0) * 26, 42, TINTA); lingkar(x, w / 2 + d * 130 + (s.x ?? 0) * 26 - 14, 464 + (s.y ?? 0) * 26, 14, '#ffffff'); }
      x.strokeStyle = TINTA; x.lineWidth = 20; x.lineCap = 'round'; x.beginPath(); x.arc(w / 2, 620, 70, 0.3, Math.PI - 0.3); x.stroke();
      kotakBulat(x, 60, 860, w - 120, 150, 50, '#ffffff'); tulis(x, s.teks ?? 'Mendengar...', w / 2, 938, 66, TINTA, 'center', 900, w - 170);
      return;
    }
    if (s.j === 'izin') {
      x.fillStyle = '#f2f5fb'; x.fillRect(0, 0, w, h2); tulis(x, 'Izin lokasi', w / 2, 170, 76, TINTA);
      ['Peta', 'Senter', 'Game', 'Ojek'].forEach((n, i) => {
        const y = 270 + i * 210, on = i === 0 || i === 3 || i > (s.mati ?? 0);
        kotakBulat(x, 36, y, w - 72, 170, 40, '#ffffff'); kotakBulat(x, 62, y + 35, 100, 100, 28, [TERANG, KUNING, UNGU, '#ef8a1d'][i]); tulis(x, n[0], 112, y + 88, 62, '#ffffff');
        tulis(x, n, 190, y + 88, 54, TINTA, 'left', 800); kotakBulat(x, w - 190, y + 50, 124, 70, 35, on ? TERANG : '#c1c8d8'); lingkar(x, on ? w - 101 : w - 155, y + 85, 27, '#ffffff');
      });
      return;
    }
    x.save(); x.scale(10, 10); gambarPeta(x, 60, 123, s.muat ?? 1); if (s.titik !== 0) titikBiru(x, s.x ?? 30, s.y ?? 62, 4 * (s.titik ?? 1), s.luas ?? 0); x.restore();
    kotakBulat(x, 40, 90, w - 80, 100, 50, '#ffffff'); tulis(x, s.teks ?? 'Kamu di sini', w / 2, 142, 52, TINTA, 'center', 800);
    if (s.j === 'unduh') { kotakBulat(x, 40, 930, w - 80, 200, 44, '#ffffff'); tulis(x, s.p >= 1 ? 'Peta tersimpan' : 'Mengunduh peta', w / 2, 990, 54, s.p >= 1 ? HIJAU : TINTA, 'center', 900); kotakBulat(x, 90, 1050, w - 180, 40, 20, '#dbe2ef'); kotakBulat(x, 90, 1050, Math.max(40, (w - 180) * s.p), 40, 20, TERANG); }
  }, { j: 'peta' });
  const telinga = [-1, 1].map((d) => { const q = grup(bola(0.62, '#8fd0ff', [0, 0, 0]), bola(0.4, '#ffc3d6', [0, 0, 0.32])); q.scale.z = 0.55; q.position.set(d * 1.45, 0.75, 0); return q; });
  const g = grup(h, ...telinga);
  g.userData.atur = (t, s, kuping = 0) => { h.userData.layar(s); telinga.forEach((q, i) => { q.visible = kuping > 0.01; q.scale.set(kuping, kuping * (1 + 0.08 * Math.sin(t * 9 + i)), 0.55 * Math.max(kuping, 0.01)); }); };
  return g;
}

// ---------- satelit dan sinyal ----------
function satelit(warna = '#8a5cf0') {
  const m = wajah(0.3, 0.13, 0.62, 0.12), panel = kanvas(256, 160, (x) => { x.fillStyle = '#2f5fc0'; x.fillRect(0, 0, 256, 160); x.strokeStyle = '#a9ccff'; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.strokeRect(i * 64, 0, 64, 80); x.strokeRect(i * 64, 80, 64, 80); } });
  const sayap = [-1, 1].map((d) => { const l = layar(1.6, 1.0, panel.tex, [0, 0, 0.05]), q = grup(kotak(1.7, 1.1, 0.08, '#e6ecf8', [0, 0, 0], 0.03), l, kotak(0.5, 0.12, 0.12, ABU, [-d * 1.0, 0, 0], 0.04)); q.position.set(d * 1.75, 0, 0); return q; });
  const piring = new THREE.Mesh(new THREE.SphereGeometry(0.5, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2.3), new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 0.6 })); piring.position.set(0, -1.05, 0); piring.castShadow = true;
  const g = grup(kotak(1.25, 1.3, 1.1, warna, [0, 0, 0], 0.18), kotak(1.05, 0.8, 0.1, '#fff6e2', [0, 0.1, 0.54], 0.14), ...sayap, piring, tabung(0.04, 0.04, 0.5, ABU, [0, 0.85, 0], 10), bola(0.11, KUNING, [0, 1.14, 0], 14), m);
  g.userData.atur = (t, { cemas = 0, lihat = [0, -0.6] } = {}) => { m.userData.atur(t, lihat, cemas); g.rotation.z = Math.sin(t * 1.4) * 0.05; sayap.forEach((q, i) => (q.rotation.x = Math.sin(t * 1.1 + i) * 0.12)); };
  g.userData.atur(0);
  return g;
}
/** Gelombang sinyal yang berjalan lewat titik-titik jalur. */
function sinyal(warna = '#ff7a3c', n = 5) {
  const g = grup(...Array.from({ length: n }, () => { const c = cincin(0.24, 0.05, warna, [0, 0, 0]); c.castShadow = false; return c; }));
  g.userData.atur = (t, jalur, k = 1, laju = 0.55) => g.children.forEach((c, i) => {
    const p = (t * laju + i / n) % 1, s = p * (jalur.length - 1), j = Math.min(jalur.length - 2, Math.floor(s));
    taruh(c, campur(jalur[j], jalur[j + 1], s - j), k * (0.5 + p * 0.7) * Math.min(1, p * 8, (1 - p) * 8));
  });
  return g;
}
function bumi(r = 1.5) {
  const k = kanvas(1024, 512, (x, w, h) => {
    x.fillStyle = '#6fbdf2'; x.fillRect(0, 0, w, h);
    for (const [a, b, s, i] of [[190, 170, 80, 1], [270, 330, 62, 2], [520, 200, 70, 3], [560, 320, 58, 4], [760, 170, 105, 5], [860, 360, 52, 6], [690, 300, 28, 7], [780, 305, 30, 8], [40, 330, 34, 9]]) {
      x.beginPath(); for (let q = 0; q <= 40; q++) { const f = (q / 40) * Math.PI * 2, d = s * (1 + 0.22 * Math.sin(f * 3 + i) + 0.12 * Math.sin(f * 5 + i * 2)); x.lineTo(a + Math.cos(f) * d * 1.2, b + Math.sin(f) * d); } x.fillStyle = '#8fd37f'; x.fill();
    }
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, 36); x.fillRect(0, h - 36, w, 36);
  });
  const j = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshStandardMaterial({ map: k.tex, roughness: 0.7 })); j.castShadow = true;
  return j;
}

// ---------- benda lain ----------
function gedung(w, h, warna, jendela = '#fff3c4') { const g = grup(kotak(w, h, 1.5, warna, [0, h / 2, 0], 0.08), kotak(w + 0.14, 0.16, 1.64, '#ffffff', [0, h, 0], 0.05)); const n = Math.max(1, Math.round(w / 0.55)); for (let r = 0; r < Math.floor(h / 0.75) - 0; r++) for (let c = 0; c < n; c++) g.add(kotak(0.27, 0.4, 0.05, jendela, [(c - (n - 1) / 2) * 0.52, 0.5 + r * 0.75, 0.76], 0.03)); return g; }
function pin(warna = '#e2574c') { const k = tabung(0.42, 0.02, 0.85, warna, [0, 0.42, 0], 28); return grup(k, bola(0.47, warna, [0, 1.0, 0]), bola(0.2, '#ffffff', [0, 1.02, 0.33], 16)); }
function teropong() { const g = grup(kotak(0.3, 0.2, 0.3, TINTA, [0, 0, 0], 0.06)); for (const d of [-1, 1]) { const a = tabung(0.27, 0.2, 0.75, TINTA, [d * 0.3, 0, 0.15], 24), b = tabung(0.21, 0.21, 0.04, '#8fd0ff', [d * 0.3, 0, 0.54], 24); a.rotation.x = b.rotation.x = Math.PI / 2; g.add(a, b); } return g; }
function awan(warna = '#8a96b8') { return grup(bola(0.75, warna, [0, 0, 0]), bola(0.55, warna, [-0.75, -0.15, 0]), bola(0.6, warna, [0.75, -0.12, 0]), kotak(2.1, 0.55, 0.9, warna, [0, -0.4, 0], 0.25)); }
function kilat() { const f = new THREE.Shape(); [[0.15, 0], [-0.55, -1.2], [-0.08, -1.2], [-0.4, -2.3], [0.6, -0.9], [0.1, -0.9], [0.6, 0]].forEach((p, i) => (i ? f.lineTo(...p) : f.moveTo(...p))); const j = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth: 0.2, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: '#ffd21f' })); return j; }
function menara() { const g = grup(tabung(0.08, 0.3, 3.2, ABU, [0, 1.6, 0], 12), bola(0.16, '#e2574c', [0, 3.3, 0], 14)); for (const y of [2.3, 2.8]) for (const d of [-1, 1]) g.add(kotak(0.18, 0.55, 0.18, '#ffffff', [d * 0.32, y, 0.05], 0.05), kotak(0.4, 0.07, 0.07, ABU, [d * 0.15, y, 0], 0.02)); return g; }
function jam(warna, teks) { const j = jamTangan(), a = label(teks, 2.3, warna, 0.36); a.position.set(0, -1.5, 0.1); return Object.assign(grup(j, a), { userData: { jarum: j.userData.jarum } }); }
/** Lantai peta yang bisa diinjak. */
function lantaiPeta(w = 13, d = 8) { const k = kanvas(1300, 800, (x, a, b) => { x.scale(10, 10); gambarPeta(x, a / 10, b / 10); }), j = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ map: k.tex })); j.rotation.x = -Math.PI / 2; j.position.y = 0.015; j.receiveShadow = true; return j; }
const cakram = (r = 0.75) => { const l = tabung(1.9, 1.9, 0.012, new THREE.MeshBasicMaterial({ color: TITIK, transparent: true, opacity: 0.28 }), [0, 0.03, 0], 48); l.castShadow = false; const g = grup(l, tabung(r * 1.25, r * 1.25, 0.05, '#ffffff', [0, 0.05, 0], 40), tabung(r, r, 0.07, new THREE.MeshBasicMaterial({ color: TITIK }), [0, 0.06, 0], 40)); g.userData.denyut = (t) => l.scale.set(0.85 + 0.2 * Math.sin(t * 3), 1, 0.85 + 0.2 * Math.sin(t * 3)); return g; };

// ---------- papan tiga lingkaran ----------
const PU = 0.05, PW = 140, PH = 94; // satuan peta ke satuan panggung
const TUJU = [78, 60], PUSAT = [[40, 40], [110, 38], [92, 84]], JARI = PUSAT.map(([a, b]) => Math.hypot(a - TUJU[0], b - TUJU[1]));
const KEMBAR = (() => { const [a, b] = PUSAT, d = [b[0] - a[0], b[1] - a[1]], n = Math.hypot(...d), s = 2 * ((TUJU[0] - a[0]) * -d[1] + (TUJU[1] - a[1]) * d[0]) / n / n; return [TUJU[0] + s * d[1], TUJU[1] - s * d[0]]; })(); // cermin titik asli terhadap garis kedua satelit
function papanPeta() {
  const k = kanvas(PW * 9, PH * 9, (x, w, h, s) => {
    x.save(); x.scale(9, 9); gambarPeta(x, PW, PH); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(0, 0, PW, PH);
    (s?.r ?? []).forEach((q, i) => { if (q <= 0) return; const [a, b] = PUSAT[i]; x.beginPath(); x.arc(a, b, JARI[i] * q, 0, 7); x.fillStyle = WARNA_SAT[i]; x.globalAlpha = 0.13; x.fill(); x.globalAlpha = 1; x.lineWidth = 1.5; x.strokeStyle = WARNA_SAT[i]; x.stroke(); });
    if (s?.putar !== undefined) { const [a, b] = PUSAT[0]; for (let i = 0; i < 7; i++) { const f = s.putar + i * 0.9; lingkar(x, a + Math.cos(f) * JARI[0], b + Math.sin(f) * JARI[0], 2.6, '#ffffff'); tulis(x, '?', a + Math.cos(f) * JARI[0], b + Math.sin(f) * JARI[0], 4.6, MERAH); } }
    if (s?.titik) titikBiru(x, ...TUJU, 3 * s.titik, s.luas ?? 0);
    x.restore();
  });
  const g = grup(kotak(PW * PU + 0.3, PH * PU + 0.3, 0.2, '#ffffff', [0, 0, -0.12], 0.12), layar(PW * PU, PH * PU, k.tex, [0, 0, 0.01]));
  g.userData.ulang = k.ulang;
  g.userData.tempat = ([a, b], z = 0.2) => [(a - PW / 2) * PU, (PH / 2 - b) * PU, z];
  return g;
}

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), L = lantaiPeta(), D = cakram(), H = ponsel(), S = satelit(), T = teropong(), P = pin(); scene.add(orang, L, D, H, S, P); S.add(T); T.position.set(0, 0.12, 0.85);
  const tk = K.W(0, 'titik') - 0.15, s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    const e = halus(maju(t, judul, 0.6)), a = hadir(t, tk);
    taruh(orang, [-3.4, 0.08, 0.6], 0.92); orang.userData.atur(t, { kanan: t < s1 ? 'tunjuk' : t < s2 ? 'pikir' : t < s3 ? 'jelas' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: t > s2 && t < s3 ? [0.8, 0.9] : [0.6, 0], kejut: t > s2 && t < s3 ? 1 : 0, senyum: t < s2 || t > s3 });
    taruh(D, [-3.4, 0, 0.6], a); D.userData.denyut(t); taruh(P, [-3.4, 4.35 + Math.abs(Math.sin(t * 3)) * 0.18, 0.6], 0.75 * hadir(t, K.W(0, 'Itu') - 0.1, s2 - 0.1));
    taruh(H, [campur(1.1, 2.4, e), campur(2.4, 1.5, e) + goyang(t), 0.6], campur(1, 0.68, e) * hadir(t, -1), -0.15); H.userData.atur(t, { j: 'peta', titik: bulat(a), luas: a > 0.5 ? 9 + 2 * bulat(Math.sin(t * 3)) : 0, teks: t < tk ? 'Mencari...' : 'Kamu di sini' });
    const sp = halus(maju(t, s2 - 0.1, 0.6)) * (1 - halus(maju(t, s3 + 0.5, 0.5))); taruh(S, [4.2, campur(7.5, 3.75, sp), 0.8], 0.75, -0.5); S.userData.atur(t); S.rotation.x = 0.35; T.position.x = Math.sin(t * 2.5) * 0.05;
    kam(c, kunci(t, [[0, [0, 3.6, 13]], [s1, [0, 3.4, 12.4]], [judul, [0, 3.2, 12]]]));
    O.lencana('Kok bisa tahu?', 1130, 72, hadir(t, s1 + 0.4, s2 - 0.05)); O.lencana('Bukan mengintip!', 1130, 72, hadir(t, s3 + 0.1, judul - 0.1));
    if (t > judul) O.judulBesar(['Kenapa GPS tahu', 'posisi kamu?'], 'RAHASIA TITIK BIRU', 1220, 230, maju(t, judul + 0.05, 0.9), '#0f4f6e');
  } };
}

// ---------- 1. satelit ----------
function satelitBab(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), B = bumi(1.35), kecil = Array.from({ length: 24 }, (_, i) => satelit(WARNA_SAT[i % 4])), S = satelit(), H = ponsel(), g = sinyal(), X = silang(), g2 = sinyal('#4f8df0', 4), tg = label('sekitar 20.000 km', 3.3, BIRU, 0.36);
  scene.add(orang, B, ...kecil, S, H, g, X, g2, tg);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), kr = K.W(2, 'tidak') - 0.1, ps = K.W(1, 'ini posisiku') - 0.15, jm = K.W(1, 'ini jam') - 0.15;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    const a = hadir(t, K.mulai + 0.3, s1 - 0.05); taruh(B, [1.8, 2.55, -0.4], a, t * 0.3); taruh(tg, [1.8, 0.95, 1.4], hadir(t, K.W(0, 'Tingginya') - 0.1, s1 - 0.05));
    kecil.forEach((o, i) => { const j = Math.floor(i / 4), f = t * 0.35 + (i % 4) * (Math.PI / 2) + j * 0.5, m = (j / 6) * Math.PI, u = Math.cos(f) * 2.75, v = Math.sin(f) * 2.75; taruh(o, [1.8 + u * Math.cos(m) - v * Math.sin(m) * 0.35, 2.55 + (u * Math.sin(m) + v * Math.cos(m) * 0.35) * 0.82, -0.4 + v * 0.93], 0.2 * hadir(t, K.S(0) + 0.3 + i * 0.05, s1 - 0.05)); o.userData.atur(t + i); });
    const b = hadir(t, s1), e = halus(maju(t, s2 - 0.1, 0.6)); taruh(S, [campur(1.8, 3.4, e), campur(2.4, 4.0, e) + goyang(t), 0], campur(1.3, 0.82, e) * b); S.userData.atur(t, { lihat: t > s3 ? [Math.sin(t * 2) * 0.9, -0.2] : [-0.3, -0.6], cemas: t > s3 ? 1 : 0 });
    taruh(H, [0.3, 1.75 + goyang(t, 1), 0.6], 0.72 * hadir(t, s2), 0.15); H.userData.atur(t, { j: 'dengar', x: 0.8, y: -0.8 }, hadir(t, s2 + 0.2));
    g.userData.atur(t, [[2.9, 3.4, 0.4], [1.5, 2.3, 0.9]], hadir(t, s2 + 0.2, kr + 0.1));
    g2.userData.atur(t, [[1.7, 1.1, 0.9], [2.75, 2.0, 0.7]], hadir(t, kr, s3)); taruh(X, [3.2, 2.0, 1.0], 0.75 * hadir(t, kr + 0.4, s3));
    kamBiasa(c, t, K);
    O.titik('Ini posisiku!', [0.6, 4.15, 0.6], hadir(t, ps, s2 - 0.2)); O.titik('Ini jam berapa!', [3.6, 4.15, 0.6], hadir(t, jm, s2 - 0.2));
    O.lencana('Paling sedikit 24 satelit', 1240, 72, hadir(t, K.W(0, '24') - 0.1, s1 - 0.1)); O.lencana('HP cuma mendengar', 1140, 80, hadir(t, s2 + 0.3, s3 - 0.1)); O.lencana('Satelit tidak tahu kamu ada', 1140, 80, hadir(t, s3 + 0.1));
  } };
}

// ---------- 2. jarak ----------
function jarak(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const orang = tokoh(), S = satelit(), H = ponsel(), g = sinyal(), J = jamTangan(), A = awan(), Z = kilat(), sr = Array.from({ length: 4 }, (_, i) => cincin(0.5, 0.06, '#5b6785', [0, 0, 0], Math.PI * 0.6)), lb = [label('berangkat', 2.2, UNGU, 0.36), label('sampai', 1.7, BIRU, 0.36), label('selisih × kecepatan = jarak', 5.0, HIJAU, 0.36)], kp = papan(4.6, 1.5, [['0,07 detik', 0.86, HIJAU]], {}), D = label('DUAR!', 1.8, MERAH, 0.5);
  scene.add(orang, S, H, g, J, A, Z, ...sr, ...lb, kp, D);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), kl = K.W(1, 'Kilatnya') - 0.05, sw = K.W(1, 'suaranya') - 0.1, bk = K.W(2, 'berangkat') - 0.1, sp = K.W(2, 'sampai') - 0.1, dh = K.W(2, 'Selisihnya') - 0.1;
  const p0 = [0.0, 4.0, 0], p1 = [3.85, 1.6, 0.4];
  return { scene, gambar(t, c, O) {
    const pt = t > s1 && t < s2; pandu(orang, t, O, { senyum: !pt, kejut: t > sw + 0.5 && t < sw + 1.6 ? 1 : 0, kanan: pt && t > sw + 0.4 ? 'pikir' : 'tunjuk' });
    taruh(J, [1.8, 2.5 + goyang(t), 0], 1.45 * hadir(t, K.W(0, 'Kuncinya') - 0.15, s1 - 0.05)); J.userData.jarum.rotation.z = -t * 2.4;
    const a = hadir(t, s1, s2 - 0.05); taruh(A, [3.4, 4.0 + goyang(t), -0.3], 1.25 * a); taruh(Z, [3.3, 3.3, 0], t > kl && (t < kl + 0.12 || (t > kl + 0.22 && t < s2 - 0.3)) ? 1.05 : 0);
    sr.forEach((o, i) => { const k = maju(t, sw + i * 0.28, 1.9); taruh(o, [campur(2.4, -2.2, k), campur(2.3, 2.6, k), 0.4], k > 0 && k < 1 ? 1 + k * 1.3 : 0); o.rotation.z = Math.PI * 0.7; }); taruh(D, [-1.0, 3.9, 0.5], hadir(t, sw + 1.4, s2 - 0.05)); D.rotation.z = 0.12;
    const b = hadir(t, s2), q3 = t > s3; taruh(S, [p0[0], p0[1] + goyang(t), p0[2]], 0.8 * b); if (t < s1) taruh(S, [1.8, 2.7 + goyang(t), 0], 1.2 * hadir(t, K.mulai + 0.3, K.W(0, 'Kuncinya') - 0.15)); S.userData.atur(t, { lihat: [0.7, -0.7] }); taruh(H, [p1[0], p1[1] + goyang(t, 1), p1[2]], 0.66 * b, -0.2); H.userData.atur(t, { j: 'dengar', x: -0.8, y: -0.7, teks: t > dh ? 'Dapat jaraknya!' : 'Mencatat...' }, b);
    const ar = [[0.8, 3.45, 0.5], [2.9, 2.35, 0.6]]; g.userData.atur(t, ar, hadir(t, s2 + 0.4), q3 ? 1.4 : 0.55);
    taruh(lb[0], [0.0, 2.35, 0.7], hadir(t, bk, s3)); taruh(lb[1], [3.85, 3.55, 0.7], hadir(t, sp, s3)); taruh(lb[2], [0.3, 1.05, 1.0], hadir(t, dh, s3));
    taruh(kp, [0.35, 1.35, 1.0], 0.95 * hadir(t, K.W(3, 'kurang') - 0.1));
    kamBiasa(c, t, K);
    O.titik('Ini posisiku, ini jamku!', [1.8, 4.5, 0.4], hadir(t, K.S(0) + 0.2, K.W(0, 'Kuncinya') - 0.2));
    O.lencana('Kuncinya: waktu', 1240, 80, hadir(t, K.W(0, 'Kuncinya') - 0.1, s1 - 0.1)); O.lencana('Jeda lama = petirnya jauh', 1130, 72, hadir(t, K.W(1, 'Makin lama') - 0.1, s2 - 0.1)); O.lencana('Secepat cahaya', 1240, 72, hadir(t, s3 + 0.2), 'sekitar 300.000 km per detik');
  } };
}

// ---------- 3. lingkaran ----------
function lingkaran(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), P = papanPeta(), S = WARNA_SAT.slice(0, 3).map(satelit), N = [pin(), pin()], ca = centang(), bl = WARNA_SAT.slice(0, 3).map((w) => new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.MeshStandardMaterial({ color: w, transparent: true, opacity: 0.38, roughness: 0.4, depthWrite: false }))), inti = bola(0.17, new THREE.MeshBasicMaterial({ color: TITIK, depthTest: false, transparent: true }), [0, 0, 0]), inti2 = bola(0.24, new THREE.MeshBasicMaterial({ color: '#ffffff', depthTest: false, transparent: true }), [0, 0, 0]);
  bl.forEach((b, i) => { b.renderOrder = i + 1; }); inti2.renderOrder = 8; inti.renderOrder = 9; inti.castShadow = inti2.castShadow = false;
  scene.add(orang, P, ...bl, inti2, inti); P.add(...S, ...N, ca);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), lk = K.W(0, 'segini') - 0.3, tn = K.W(0, 'kamu ada') - 0.1, dua = K.W(1, 'tinggal') - 0.1, tm = K.W(2, 'Ketemu') - 0.1, mn = [K.mulai + 0.6, s1, s2], lr = [lk, s1 + 0.5, s2 + 0.5];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true, kejut: t > tm && t < s3 ? 0.6 : 0 }); orang.position.x = -4.6;
    taruh(P, [1.75, 2.6, -0.2], hadir(t, K.mulai, s3 - 0.02)); const T = P.userData.tempat, r = lr.map((m) => bulat(halus(maju(t, m, 0.8))));
    P.userData.ulang({ r, ...(t > tn && t < s1 ? { putar: bulat(t * 0.5) } : {}), titik: t > tm ? 1.3 : 0, luas: t > tm ? 6 + 2 * bulat(Math.sin(t * 4)) : 0 });
    S.forEach((o, i) => { const q = T(PUSAT[i], 0.45); taruh(o, [q[0], q[1] + goyang(t, i, 0.03), q[2]], 0.42 * hadir(t, mn[i])); o.userData.atur(t + i, { lihat: [0, 0] }); });
    [TUJU, KEMBAR].forEach((p, i) => taruh(N[i], T(p, 0.3), 0.62 * hadir(t, dua + i * 0.25, tm + 0.1))); const q = T(TUJU, 0.5); taruh(ca, [q[0] + 0.75, q[1] + 0.45, q[2]], 0.55 * hadir(t, tm + 0.4));
    bl.forEach((o, i) => { const [dx, dy, dz] = [[-1.05, 0.55, 0], [1.05, 0.6, 0.1], [0.05, -1.05, 0.2]][i]; taruh(o, [1.8 + dx, 2.65 + dy + goyang(t, i, 0.03), dz], 1.42 * hadir(t, s3 + i * 0.25)); }); taruh(inti, [1.8, 2.75, 1.1], hadir(t, s3 + 1)); taruh(inti2, [1.8, 2.75, 1.05], hadir(t, s3 + 1));
    kamBiasa(c, t, K);
    O.lencana('Satu satelit: masih banyak', 1240, 72, hadir(t, tn, s1 - 0.1)); O.lencana('Dua satelit: tinggal dua', 1240, 72, hadir(t, dua, s2 - 0.1)); O.lencana('Tiga satelit: ketemu!', 1240, 72, hadir(t, tm, s3 - 0.1)); O.lencana('Aslinya tiga bola', 1240, 72, hadir(t, s3 + 0.2));
  } };
}

// ---------- 4. jam ----------
function jamBab(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), S = WARNA_SAT.map(satelit), H = ponsel(), g = S.map((_, i) => sinyal(WARNA_SAT[i], 3)), J = [jam(UNGU, 'jam atom'), jam(ABU, 'jam HP'), jam(UNGU, 'di satelit'), jam(HIJAU, 'di Bumi')], B = bumi(0.75), ca = centang(), kp = papan(6.0, 2.3, [['0,000001 detik', 0.72, TINTA], ['= 300 meter', 0.86, MERAH]], {}), P = papanPeta(), N = [pin(TITIK), pin()];
  scene.add(orang, ...S, H, ...g, ...J, B, ca, kp, P); P.add(...N);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), tdk = K.W(0, 'sedangkan') - 0.1, tiga = K.W(1, 'jaraknya') - 0.1, bt = K.W(2, 'membetulkan') - 0.1;
  const TS = [[-1.3, 3.0, 0], [0.45, 4.25, -0.4], [3.1, 4.25, -0.4], [4.85, 3.0, 0]];
  return { scene, gambar(t, c, O) {
    const kacau = (t > tdk && t < s2) || t > s4; pandu(orang, t, O, { senyum: !kacau, kejut: t > tiga && t < s2 ? 1 : 0 }); if (t > s2 && t < s3) orang.position.x = -4.8;
    const a = hadir(t, K.mulai, s1 - 0.05), a2 = hadir(t, tdk, s1 - 0.05), d = hadir(t, s3, s4 - 0.05), b = hadir(t, s2, s3 - 0.05);
    taruh(J[0], [0.2, 2.75 + goyang(t), 0], 1.05 * a); J[0].userData.jarum.rotation.z = -Math.floor(t * 2) * (Math.PI / 6);
    [2, 3].forEach((n) => { taruh(J[n], [n === 2 ? 0.3 : 3.6, 2.35, 0], 0.95 * d); J[n].userData.jarum.rotation.z = -(t - s3) * (n === 2 ? 1.5 : 1.1); });
    taruh(J[1], [t < s2 ? 3.7 : 1.8, t < s2 ? 2.75 + goyang(t, 1) : 1.0, t < s2 ? 0 : 1.4], a2);
    J[1].userData.jarum.rotation.z = -t * 2 + Math.sin(t * 7) * 0.7; J[1].rotation.z = Math.sin(t * 9) * 0.06;
    taruh(kp, [1.8, 2.7 + goyang(t), 0], hadir(t, s1 + 0.1, s2 - 0.05));
    S.forEach((o, i) => { const e = i === 3 ? hadir(t, K.W(2, 'satelit') - 0.1, s3 - 0.05) : b; taruh(o, [TS[i][0], TS[i][1] + goyang(t, i), TS[i][2]], (i === 3 ? 0.62 : 0.52) * e); o.userData.atur(t + i); const q = TS[i]; g[i].userData.atur(t, [campur(q, [1.8, 1.9, 0.5], 0.28), campur(q, [1.8, 1.9, 0.5], 0.72)], e); });
    taruh(H, [1.8, 1.65 + goyang(t, 2), 0.4], 0.68 * b); H.userData.atur(t, { j: 'dengar', y: -0.9, teks: t > bt ? 'Jam sudah pas!' : 'Jam ngaco...' }, b); taruh(ca, [2.9, 0.9, 1.2], 0.8 * hadir(t, bt + 0.4, s3 - 0.05));
    taruh(B, [3.6, 4.2, 0], 0.72 * d, t * 0.4); if (d > 0) taruh(S[1], [0.3, 4.1 + goyang(t), 0], 0.45 * d);
    taruh(P, [1.8, 2.6, -0.2], hadir(t, s4)); P.userData.ulang({}); const T = P.userData.tempat, m = halus(maju(t, s4 + 0.7, 2.4)); taruh(N[0], T([30, 66], 0.3), 0.85 * hadir(t, s4 + 0.2)); taruh(N[1], T(campur([30, 66], [116, 40], m), 0.35), m > 0 ? 0.85 : 0);
    kamBiasa(c, t, K);
    O.lencana('Jam atom vs jam HP', 1240, 80, hadir(t, tdk, s1 - 0.1)); O.lencana('Salah sedikit, jauh hasilnya', 1240, 80, hadir(t, tiga, s2 - 0.1)); O.lencana('Satelit ke-4 membetulkan jam', 1130, 72, hadir(t, bt, s3 - 0.1)); O.lencana('Lebih cepat 38 mikrodetik', 1240, 80, hadir(t, K.W(3, 'lebih cepat') - 0.1, s4 - 0.1), 'setiap hari, dibanding jam di Bumi'); O.lencana('Meleset 10 km per hari', 1240, 72, hadir(t, K.W(4, '10') - 0.2));
  } };
}

// ---------- 5. meleset ----------
function meleset(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), L = lantaiPeta(14, 8), H = ponsel(), D = cakram(0.5), S = satelit(), G = [gedung(1.7, 4.0, '#7aa7e8'), gedung(1.7, 4.4, '#e59ab4')], g = sinyal('#ff7a3c', 7), g2 = sinyal('#4f8df0', 4), g3 = sinyal('#8a5cf0', 4), R = router(), M = menara(), X = silang(), lb = label('5 meter', 1.6, BIRU, 0.38), teman = tokoh({ jaket: '#1f9f78', rambut: '#20222b', rambut2: '#3a3d4a', kacamata: false, kumis: false });
  const rumah = grup(kotak(4.9, 0.28, 2.6, '#7a4a35', [0, 3.75, 0], 0.08), kotak(0.26, 3.7, 2.4, '#f6e3d2', [-2.3, 1.85, 0], 0.05), kotak(0.26, 3.7, 2.4, '#f6e3d2', [2.3, 1.85, 0], 0.05), kotak(4.7, 3.7, 0.2, '#fff3e6', [0, 1.85, -1.2], 0.05));
  scene.add(orang, L, H, D, S, ...G, g, g2, g3, R, M, X, lb, teman, rumah);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), lc = K.W(0, 'loncat') - 0.1, pn = K.W(2, 'memantul') - 0.2, th = K.W(3, 'sinyalnya') - 0.1, wf = K.W(3, 'WiFi') - 0.2, mn = K.W(3, 'menara') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s1 && t < s2, kejut: t > lc && t < s1 ? 0.8 : 0 }); orang.position.x = -4.6; L.visible = t > s1;
    const a = hadir(t, K.mulai, s1 - 0.05), k = halus(maju(t, lc, 0.3)); taruh(H, [1.8, 2.45 + goyang(t), 0.4], 1.02 * a, -0.1); H.userData.atur(t, { j: 'peta', x: bulat(campur(52, 26, k)), y: bulat(campur(70, 86, k)), luas: 7, teks: t > lc ? 'Lho, kok pindah?' : 'Kamu di sini' });
    const b = hadir(t, s1, s2 - 0.05), dl = hadir(t, s2, s3 - 0.05), r3 = hadir(t, s3);
    taruh(teman, [t < s3 ? 1.8 : 1.5, 0.06, t < s2 ? -0.9 : 0.3], 0.6 * (b + dl + r3)); teman.userData.atur(t, { kanan: 'jelas', lihat: [-0.2, -0.4], senyum: t < s2, kejut: t > pn && t < s3 ? 0.7 : 0 });
    const gs = t > pn && t < s3 ? halus(maju(t, pn + 0.6, 0.4)) : 0; taruh(D, [1.8 + gs * 2.1, 0, (t < s2 ? -0.9 : 0.2) + gs * 1.5], 1.05 * (b + dl)); D.userData.denyut(t); taruh(lb, [3.9, 0.6, -0.5], hadir(t, K.W(1, 'lima') - 0.1, s2 - 0.05));
    const TT = kunci(t, [[s2 - 0.2, [4.1, 3.95, -0.2]], [s2 + 0.3, [-0.9, 4.75, -0.4]], [s3 - 0.1, [-0.9, 4.75, -0.4]], [s3 + 0.4, [-1.3, 4.7, -0.2]]]); taruh(S, [TT[0], TT[1] + goyang(t), TT[2]], 0.6 * hadir(t, s1)); S.userData.atur(t);
    G.forEach((o, i) => taruh(o, [i ? 3.9 : -0.15, 0, -0.3], dl * (i ? 1 : 0.9)));
    if (t < s2) g.userData.atur(t, [[3.6, 3.5, 0.2], [2.5, 2.5, -0.3]], b); else if (t < s3) g.userData.atur(t, [[-0.5, 4.1, 0.6], [2.95, 3.5, 0.9], [2.1, 1.9, 0.9]], dl, 0.4); else g.userData.atur(t, [[-0.9, 4.6, 0.4], [-0.1, 4.05, 0.6]], hadir(t, th));
    taruh(rumah, [1.5, 0, 0], r3); taruh(X, [0.2, 4.1, 1.3], 0.6 * hadir(t, th + 0.3)); taruh(R, [2.8, 0, 0.6], 0.7 * hadir(t, wf)); taruh(M, [5.0, 0, 0.2], 1.05 * hadir(t, mn)); g2.userData.atur(t, [[2.7, 0.9, 1.1], [2.0, 1.2, 1.1]], hadir(t, wf + 0.1)); g3.userData.atur(t, [[4.8, 3.0, 1.0], [2.2, 1.9, 1.2]], hadir(t, mn + 0.1));
    kamBiasa(c, t, K);
    O.lencana('Kok loncat?', 1240, 72, hadir(t, lc + 0.2, s1 - 0.1)); O.lencana('Terbuka: sekitar 5 meter', 1040, 72, hadir(t, s1 + 0.4, s2 - 0.1)); O.lencana('Sinyal memantul', 1340, 72, hadir(t, pn, s3 - 0.1)); O.lencana('Dibantu WiFi dan menara', 1225, 72, hadir(t, wf));
  } };
}

// ---------- 6. tips ----------
function tips(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), H = ponsel(), S = satelit(), g = sinyal(), A = awan('#ffffff'), nt = label('internet', 1.7, BIRU, 0.36), X = silang(), ca = centang(), g2 = sinyal('#4f8df0', 5), ap = [['P', TERANG], ['S', '#e0a800'], ['G', UNGU]].map(([h, w]) => { const q = papan(1.15, 1.15, [[h, 0.75, '#ffffff']], { warna: w, tebal: 0.35, r: 0.25 }), m = wajah(0.17, 0.09, 0.38, 0.78); return grup(q, m, bola(0.42, w, [0, 0.72, 0], 20)); });
  nt.position.set(0, -0.3, 0.95); A.add(nt); scene.add(orang, H, S, g, A, X, ca, g2, ...ap);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), nn = K.W(0, 'Sebenarnya') - 0.1, ud = K.W(2, 'unduh') - 0.2, ak = K.W(3, 'aplikasi') - 0.2, mt = K.W(4, 'matikan') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s3 || t > s4 });
    const m = halus(maju(t, s1 + 0.4, 2.2)), p = bulat(maju(t, ud, 1.7)); taruh(H, [1.3, 2.3 + goyang(t), 0.3], 0.98, 0.08);
    H.userData.atur(t, t < s1 ? { j: 'peta', muat: 0, luas: 8 } : t < s2 ? { j: 'peta', muat: bulat(m), luas: 8 } : t < s3 ? { j: 'unduh', p, y: 50 } : t < s4 ? { j: 'peta', luas: 8 } : { j: 'izin', mati: t > mt + 0.5 ? 2 : t > mt ? 1 : 0 });
    taruh(S, [4.3, 4.35 + goyang(t, 1), 0], 0.66 * hadir(t, K.mulai, s2)); S.userData.atur(t); g.userData.atur(t, [[3.7, 3.9, 0.4], [2.7, 3.2, 0.7]], hadir(t, K.mulai + 1.5, s1)); taruh(ca, [5.15, 3.5, 0.8], 0.55 * hadir(t, nn, s1));
    taruh(A, [4.1, 1.7 + goyang(t, 2), 0.2], 0.95 * hadir(t, K.mulai + 1.2, s3)); taruh(X, [4.1, 1.7, 1.4], 0.95 * hadir(t, nn, s1)); g2.userData.atur(t, [[3.1, 1.8, 0.8], [2.5, 2.0, 0.8]], hadir(t, s1 + 0.2, s2) + hadir(t, ud, ud + 1.9));
    ap.forEach((o, i) => { taruh(o, [3.4 + (i % 2) * 1.2, 0.95 + i * 1.35 + goyang(t, i, 0.08), 0.6], 0.95 * hadir(t, ak + i * 0.2, s4)); o.children[1].userData.atur(t, [-0.6, 0]); });
    kamBiasa(c, t, K);
    O.lencana('GPS jalan tanpa internet', 1130, 72, hadir(t, nn, s1 - 0.1)); O.lencana('Internet untuk gambar petanya', 1130, 72, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Unduh peta sebelum pergi', 1130, 72, hadir(t, ud, s3 - 0.1)); O.lencana('Aplikasi bisa tahu', 1130, 72, hadir(t, ak, s4 - 0.1)); O.lencana('Cek izin lokasi', 1130, 72, hadir(t, s4 + 0.1));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), H = ponsel(), S = satelit(), T = teropong(), X = silang(), g = sinyal(), P = papanPeta(), N = pin(TITIK); S.add(T); T.position.set(0, 0.12, 0.85); scene.add(orang, H, S, X, g, P); P.add(N);
  const s1 = K.S(1), s2 = K.S(2), dg = K.W(0, 'HP kamu') - 0.1, akhir = K.E(2) + 0.2, JL = [[24, 66], [52, 30], [90, 70], [118, 30], [78, 44]];
  return { scene, gambar(t, c, O) {
    const d = t > s2 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)), a = hadir(t, K.mulai, s1 - 0.05), a2 = hadir(t, s2);
    taruh(orang, [campur(-4.0, -3.4, e), 0, 0.3], 0.95); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    taruh(H, [t < s1 ? 0.8 : 2.2, (t < s1 ? 1.9 : 1.7) + goyang(t), 0.5], 0.72 * (a + a2), 0.1); H.userData.atur(t, { j: 'dengar', x: t < s1 ? 0.7 : -0.6, y: t < s1 ? -0.7 : 0, teks: t < s1 ? 'Menghitung...' : 'Dadah!' }, 1);
    taruh(S, [3.9, 4.0 + goyang(t, 1), 0], 0.85 * a); S.userData.atur(t); T.visible = X.visible = t < dg + 0.2; taruh(X, [3.45, 3.85, 1.9], 0.95 * hadir(t, K.mulai + 1.8, dg + 0.2)); g.userData.atur(t, [[3.2, 3.4, 0.5], [2.1, 2.7, 0.8]], hadir(t, dg, s1 - 0.05));
    taruh(P, [1.9, 2.6, -0.2], hadir(t, s1, s2 - 0.05)); P.userData.ulang({}); const u = Math.max(0, (t - s1) / 0.9), i = Math.floor(u) % 5, k = jepit((u % 1) * 2), q = P.userData.tempat(campur(JL[i], JL[(i + 1) % 5], k), 0.35); taruh(N, [q[0], q[1] + 0.9 * 4 * k * (1 - k), q[2]], 0.9);
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
    O.lencana('HP yang mendengar dan berhitung', 1130, 72, hadir(t, dg, s1 - 0.1)); O.lencana('Tulis di komentar', 1240, 72, hadir(t, K.W(1, 'Tulis') - 0.1, s2 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#14603a');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#eefaff', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), L = lantaiPeta(16, 9), D = cakram(0.9), H = ponsel(), S = satelit(), T = teropong(), P = pin(); S.add(T); T.position.set(0, 0.12, 0.85);
  taruh(orang, [-4.0, -0.6, 0.4], 1.05, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.7] });
  taruh(D, [0.6, 0, 1.0]); taruh(P, [0.6, 0.15, 1.0], 1.5); taruh(S, [4.6, 2.75, 0.4], 0.88, -0.6); S.rotation.set(0.35, -0.6, -0.12); taruh(H, [3.3, 0.9, 1.2], 0.5, -0.2); H.visible = false;
  scene.add(orang, L, D, H, S, P);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['GPS KOK TAHU', 'POSISIMU?'], 'BUKAN KARENA DIINTIP'); } };
}

export const BAB = { pembuka, satelit: satelitBab, jarak, lingkaran, jam: jamBab, meleset, tips, penutup };
export const WARNA_BAB = { pembuka: ['#a9e0f5', '#0f4f6e'], satelit: ['#cdbcf8', '#43259b'], jarak: ['#ffe08a', '#7a4a00'], lingkaran: ['#a4ecbf', '#14603a'], jam: ['#ffc3d6', '#8c1d45'], meleset: ['#ffb9a3', '#8c2a12'], tips: ['#a9e0f5', '#0f4f6e'], penutup: ['#a4ecbf', '#14603a'] };
