// Delapan bab "Kenapa noise cancelling bisa bikin suara hilang?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bola, campur, centang, cincin, grup, hadir, halus, hp, jamTangan, jepit, kotak, kotakBulat, kunci,
  lompat, maju, panggung, papan, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b3fe0', KUNING = '#ffcf3f', ABU = '#5b6785', TERANG = '#2fbf7f', KULIT = '#f3cfae';
const W_BISING = '#f2604f', W_LAWAN = '#3f8df0', W_TENANG = '#2fbf7f';
const TAU = Math.PI * 2;
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.3, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };
const lingkar = (x, a, b, r, w) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = w; x.fill(); };
const bulat = (k) => +jepit(k).toFixed(2);

// ---------- gelombang ----------
class Garis extends THREE.Curve { constructor(f) { super(); this.f = f; } getPoint(u, v = new THREE.Vector3()) { return v.set(...this.f(u)); } getPointAt(u, v) { return this.getPoint(u, v); } getTangentAt(u, v) { return this.getTangent(u, v); } }
/** Selang bergelombang dari a ke b. amp boleh angka atau fungsi (u); bentuk(sudut, u) bawaan sinus. Kepalanya bermata. */
function gelombang(warna, r = 0.11) {
  const m = new THREE.MeshStandardMaterial({ color: warna, roughness: 0.45 }), j = new THREE.Mesh(new THREE.BufferGeometry(), m), w = wajah(0.13, 0.065, 0.29, 0.03), kepala = grup(bola(0.32, m, [0, 0, 0], 24), w); j.castShadow = true; j.frustumCulled = false;
  const ekor = bola(r, m, [0, 0, 0], 14), g = grup(j, kepala, ekor), asli = new THREE.Color(warna);
  w.children[2].position.z = 0.05; g.userData.bahan = m;
  g.userData.atur = (t, { a, b, amp = 0.5, n = 3, fase = 0, balik = 1, tampak = 1, muka = 1, cemas = 0, bentuk = Math.sin, warna: ke, k = 0 } = {}) => {
    g.visible = tampak > 0.02; if (!g.visible) return;
    const f = (v) => { const u = v * tampak, p = campur(a, b, u); p[1] += balik * (typeof amp === 'function' ? amp(u) : amp) * bentuk(n * TAU * u - fase, u); return p; };
    j.geometry.dispose(); j.geometry = new THREE.TubeGeometry(new Garis(f), 150, r, 10);
    m.color.copy(asli); if (ke) m.color.lerp(new THREE.Color(ke), k);
    ekor.position.set(...f(0)); kepala.visible = muka > 0.02; kepala.scale.setScalar(Math.max(muka, 0.01)); kepala.position.set(...f(1)); w.userData.atur(t, [b[0] > a[0] ? 0.4 : -0.4, 0], cemas);
  };
  return g;
}
/** Suara orang: banyak nada bercampur dan berubah-ubah. */
const obrolan = (s, u) => 0.55 * Math.sin(s * 1.7) + 0.6 * Math.sin(s * 3.1 + 1) * Math.sin(s * 0.37) + 0.35 * Math.sin(s * 4.3 + u * 5);

// ---------- earphone dan bagiannya ----------
function kuping(warna = '#ffffff', lubang = false) {
  const m = wajah(0.27, 0.13, 0.72, 0.08), ujung = tabung(0.34, 0.42, 0.3, '#c9d2e4', [-0.72, 0.18, -0.1]); ujung.rotation.z = Math.PI / 2 - 0.25; m.children[2].position.z = 0.08;
  const bd = new THREE.MeshStandardMaterial({ color: warna, roughness: 0.55, transparent: true }), g = grup(bola(0.78, bd, [0, 0, 0], 32), kotak(0.42, 1.5, 0.42, bd, [0.12, -1.05, 0], 0.19), kotak(0.3, 0.1, 0.3, KUNING, [0.12, -1.8, 0], 0.04), ujung, m);
  if (lubang) g.add(...[0, 1, 2].map((i) => bola(0.055, TINTA, [0.12 + (i - 1) * 0.1, -0.95, 0.2], 10)));
  g.userData.ujung = ujung; g.userData.bahan = bd;
  g.userData.atur = (t, { cemas = 0, lihat = [0.4, 0], joget = 0 } = {}) => { m.userData.atur(t, lihat, cemas); g.rotation.z = Math.sin(t * 7) * 0.09 * joget + Math.sin(t * 1.5) * 0.02; };
  g.userData.atur(0); return g;
}
/** Memasang earphone kecil di kedua telinga tokoh. */
function pakai(o) { for (const d of [-1, 1]) o.userData.kepala.add(bola(0.15, '#ffffff', [d * 1.08, 0.82, 0.16], 16), kotak(0.11, 0.42, 0.12, '#ffffff', [d * 1.11, 0.6, 0.2], 0.05)); return o; }
function telinga() {
  const luar = bola(1, KULIT, [0, 0, 0], 32), cuping = bola(0.45, KULIT, [-0.12, -1.05, 0], 20), dalam = bola(0.68, '#e3ac86', [-0.02, 0.12, 0.2], 28), lubang = bola(0.27, '#7d4a35', [-0.22, -0.1, 0.42], 18), w = wajah(0.14, 0.065, 0.37, -0.95);
  luar.scale.set(0.86, 1.25, 0.36); dalam.scale.set(0.86, 1.2, 0.4); lubang.scale.set(0.8, 1.1, 0.5); cuping.scale.z = 0.7; w.position.x = -0.1;
  const g = grup(luar, cuping, dalam, lubang, w); g.userData.atur = (t, { getar = 0, cemas = 0 } = {}) => { g.rotation.z = Math.sin(t * 34) * 0.035 * getar; w.userData.atur(t, [-0.4, 0], cemas); }; g.userData.atur(0); return g;
}
function mikrofon() {
  const w = wajah(0.17, 0.08, 0.44, 0.42), g = grup(bola(0.47, '#8a96b8', [0, 0.42, 0], 28), cincin(0.46, 0.06, TINTA, [0, 0.2, 0]), tabung(0.27, 0.2, 0.75, '#2a3963', [0, -0.25, 0])); g.children[1].rotation.x = Math.PI / 2; g.add(w); g.userData.atur = (t) => w.userData.atur(t, [-0.5, 0]); g.userData.atur(0); return g;
}
function chip() {
  const m = wajah(0.3, 0.12, 0.33, 0.2), n = label('CHIP', 1.0, TINTA, 0.32), kaki = [-1, 1].flatMap((s) => [-0.4, 0, 0.4].map((y) => kotak(0.3, 0.14, 0.2, '#f2b632', [s * 0.85, y, 0], 0.04))); n.position.set(0, -0.4, 0.32);
  const g = grup(kotak(1.5, 1.4, 0.6, '#6fd6b4', [0, 0, 0], 0.16), m, n, ...kaki); g.userData.atur = (t, { sibuk = 0, cemas = 0 } = {}) => { m.userData.atur(t, [0, 0], cemas); g.rotation.z = Math.sin(t * 13) * 0.04 * sibuk; }; g.userData.atur(0); return g;
}
function speaker() {
  const kerucut = grup(cincin(0.42, 0.1, '#2a3963', [0, 0, 0]), bola(0.38, '#5b6785', [0, 0, -0.1], 24), bola(0.16, KUNING, [0, 0, 0.24], 16)); kerucut.position.set(0, -0.22, 0.33); const w = wajah(0.18, 0.08, 0.33, 0.52);
  const g = grup(kotak(1.25, 1.7, 0.6, '#a58bf5', [0, 0, 0], 0.16), kerucut, w); g.userData.atur = (t, k = 0) => { kerucut.scale.setScalar(1 + Math.sin(t * 22) * 0.07 * k); w.userData.atur(t, [0.4, 0]); }; g.userData.atur(0); return g;
}
function not(warna = TINTA) {
  const kepala = [-0.24, 0.2].map((x) => { const k = bola(0.17, warna, [x, x > 0 ? -0.26 : -0.32, 0], 16); k.scale.set(1.2, 0.85, 0.6); return k; }), palang = kotak(0.54, 0.16, 0.1, warna, [0.12, 0.33, 0], 0.03); palang.rotation.z = 0.12;
  return grup(...kepala, kotak(0.09, 0.62, 0.09, warna, [-0.1, 0.0, 0], 0.03), kotak(0.09, 0.62, 0.09, warna, [0.34, 0.05, 0], 0.03), palang);
}
const WNOT = [UNGU, '#1f9f78', '#ef8a1d', BIRU];
/** Deretan not yang meloncat dari a ke b. */
function lagu(n = 4) { const g = grup(...Array.from({ length: n }, (_, i) => not(WNOT[i % 4]))); g.userData.atur = (t, a, b, s, tinggi = 0.5, laju = 0.35) => g.children.forEach((o, i) => { const p = (t * laju + i / n) % 1; taruh(o, lompat(a, b, tinggi, p), s * Math.min(1, p * 7, (1 - p) * 7)); o.rotation.z = Math.sin(t * 5 + i) * 0.15; }); return g; }
/** Sakelar geser dengan tulisan. atur(0..1) */
function sakelar(teks, w = 3.4) {
  const m = new THREE.MeshStandardMaterial({ color: '#b9c2d8', roughness: 0.5 }), tb = bola(0.27, '#ffffff', [0, 0, 0.16], 24), lb = papan(w - 1.45, 0.7, [[teks, 0.42, TINTA]], { warna: '#ffffff', tebal: 0.1 }); lb.position.set(-0.62, 0, 0.04);
  const g = grup(kotak(w, 0.95, 0.2, '#ffffff', [0, 0, -0.04], 0.3), lb, kotak(1.15, 0.62, 0.2, m, [w / 2 - 0.75, 0, 0.08], 0.3), tb);
  g.userData.atur = (k) => { m.color.set('#b9c2d8').lerp(new THREE.Color(TERANG), k); tb.position.x = w / 2 - 0.75 + campur(-0.26, 0.26, k); }; g.userData.atur(0); return g;
}

// ---------- sumber bising ----------
function kereta() {
  const w = wajah(0.45, 0.17, 0.98, 2.35), lampu = [-1, 1].map((s) => bola(0.2, KUNING, [s * 1.0, 1.0, 0.92], 18)), p = label('KERETA', 1.6, '#ffffff', 0.34, BIRU); p.position.set(0, 3.15, 0.9);
  const badan = grup(kotak(3.1, 3.1, 1.8, '#4f8df0', [0, 1.95, 0], 0.4), kotak(2.6, 1.05, 0.12, '#dff1ff', [0, 2.35, 0.88], 0.2), kotak(3.14, 0.3, 1.84, '#ffffff', [0, 1.45, 0], 0.08), ...lampu, kotak(1.4, 0.3, 0.3, ABU, [0, 0.55, 0.85], 0.08), w, p);
  const g = grup(badan, ...[-0.95, 0.95].map((x) => kotak(0.18, 0.14, 5, '#8a96b8', [x, 0.07, 0.4], 0.04)), ...[-1, 0, 1, 2].map((z) => kotak(2.9, 0.08, 0.35, '#b98a6a', [0, 0.04, z * 0.9], 0.03)));
  g.userData.atur = (t, { getar = 1, lihat = [-0.5, 0], cemas = 0 } = {}) => { badan.position.y = Math.abs(Math.sin(t * 16)) * 0.05 * getar; badan.rotation.z = Math.sin(t * 23) * 0.008 * getar; w.userData.atur(t, lihat, cemas); }; g.userData.atur(0); return g;
}
function pesawat() {
  const b = bola(0.62, '#ffffff', [0, 0, 0], 32), w = wajah(0.18, 0.08, 0.6, 0.06), bl = [-1, 1].map((s) => { const q = grup(...[0, 1, 2].map((i) => { const d = kotak(0.08, 0.5, 0.04, TINTA, [0, 0.0, 0], 0.02); d.rotation.z = (i * Math.PI) / 3; return d; })); q.position.set(s * 1.05, -0.32, 0.52); return q; });
  const g = grup(b, w, kotak(3.4, 0.13, 0.6, '#7fb2ff', [0, -0.12, -0.1], 0.06), kotak(0.14, 0.85, 0.4, '#f2604f', [0, 0.8, -0.35], 0.06), ...[-1, 1].map((s) => { const q = tabung(0.3, 0.3, 0.6, '#a9b6d4', [s * 1.05, -0.32, 0.2], 24); q.rotation.x = Math.PI / 2; return q; }), ...bl);
  g.userData.atur = (t) => { bl.forEach((q) => (q.rotation.z = t * 25)); w.userData.atur(t, [-0.5, 0]); g.rotation.z = Math.sin(t * 1.6) * 0.05; }; g.userData.atur(0); return g;
}
function piring() {
  const mk = (r) => { const d = tabung(r, r * 0.7, 0.12, '#ffffff', [0, 0, 0], 40), e = cincin(r * 0.72, 0.03, '#7fb2ff', [0, 0, 0.07]); d.rotation.x = Math.PI / 2; return grup(d, e); }, utuh = mk(0.85), w = wajah(0.22, 0.1, 0.12, 0.02); utuh.add(w);
  const keping = Array.from({ length: 7 }, (_, i) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.12, 3), new THREE.MeshStandardMaterial({ color: i % 2 ? '#a9ccff' : '#7fb2ff', roughness: 0.4 })); o.castShadow = true; return o; });
  const g = grup(utuh, ...keping); g.userData.atur = (t, jatuh, tinggi) => { const k = maju(t, jatuh - 0.55, 0.55), p = maju(t, jatuh, 0.7); utuh.visible = p <= 0; utuh.position.y = tinggi * (1 - k * k) + 0.35; utuh.rotation.z = k * 1.2; w.userData.atur(t, [0, 0], k > 0 ? 1 : 0); keping.forEach((o, i) => { const s = (i - 3) / 3; o.visible = p > 0; o.position.set(s * 1.25 * halus(p), 0.2 + Math.sin(Math.PI * p) * (0.9 - Math.abs(s) * 0.4), 0.2 + (i % 3) * 0.25); o.rotation.set(1.2 + p * i, p * 3 * s, i); }); }; g.userData.atur(0, 9, 1); return g;
}
function mobil() {
  const w = wajah(0.24, 0.11, 0.62, 1.32), rd = [-0.95, 0.95].map((x) => { const r = grup(tabung(0.36, 0.36, 0.24, TINTA, [0, 0, 0], 24), tabung(0.17, 0.17, 0.26, '#ffffff', [0, 0, 0], 16)); r.rotation.x = Math.PI / 2; r.position.set(x, 0.36, 0.55); return r; });
  const g = grup(kotak(3.1, 0.85, 1.3, '#ef8a1d', [0, 0.8, 0], 0.24), kotak(1.8, 0.85, 1.15, '#ffd9a8', [0.1, 1.4, 0], 0.26), ...rd, bola(0.14, KUNING, [-1.5, 0.85, 0.35], 14), w); w.position.x = -0.1; g.userData.atur = (t) => { w.userData.atur(t, [-0.6, 0]); g.position.y += Math.abs(Math.sin(t * 12)) * 0.03; }; g.userData.atur(0); return g;
}
function karet(teks, s, warna = '#ff9dbb') {
  const k = new THREE.Mesh(new THREE.LatheGeometry([[0.16, -0.4], [0.2, 0.42], [0.42, 0.34], [0.58, 0.05], [0.62, -0.3], [0.54, -0.3], [0.48, 0.02], [0.3, 0.2]].map((p) => new THREE.Vector2(...p)), 36), new THREE.MeshStandardMaterial({ color: warna, roughness: 0.5, side: THREE.DoubleSide })); k.castShadow = true;
  const w = wajah(0.16, 0.07, 0.6, -0.02), g = grup(grup(k, w)); g.children[0].scale.setScalar(s); if (teks) { const l = label(teks, 0.65, TINTA, 0.36); l.position.set(0, -0.95, 0.3); g.add(l); } g.userData.atur = (t, cemas = 0) => w.userData.atur(t, [0, 0], cemas); g.userData.atur(0); return g;
}
function kain() {
  const m = wajah(0.2, 0.09, 0.2, 0.08), g = grup(kotak(1.35, 1.05, 0.3, '#ffffff', [0, 0, 0], 0.14), ...[-0.4, 0.4].map((y) => kotak(1.36, 0.1, 0.32, '#7fb2ff', [0, y, 0], 0.04)), m); g.userData.atur = (t) => m.userData.atur(t); g.userData.atur(0); return g;
}
function dus(teks, kecil, warna) {
  const p = papan(2.0, 1.25, [[teks, 0.62, warna], [kecil, 0.24, TINTA]], { warna: '#ffffff', tebal: 0.08 }), a = kuping(); p.position.set(0, 0.68, 0.72); a.scale.setScalar(0.52); a.position.set(-0.05, 2.25, 0.62);
  const g = grup(kotak(2.4, 3.2, 1.3, warna, [0, 1.6, 0], 0.14), kotak(1.9, 1.5, 0.08, '#eef3ff', [0, 2.2, 0.64], 0.12), p, a); a.position.z = 0.75; g.userData.atur = (t, cemas = 0) => a.userData.atur(t, { cemas, lihat: [0, 0] }); return g;
}
const teman = () => tokoh({ jaket: '#1f9f78', rambut: '#20222b', rambut2: '#3a3d4a', kacamata: false, kumis: false });
const ponsel = () => hp((x, w, h) => { const l = x.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#2fbf7f'); l.addColorStop(1, '#14603a'); x.fillStyle = l; x.fillRect(0, 0, w, h); lingkar(x, w / 2, 400, 150, '#ffffff'); lingkar(x, w / 2, 365, 55, '#7fb2ff'); kotakBulat(x, w / 2 - 90, 430, 180, 80, 40, '#7fb2ff'); tulis(x, 'Menelepon', w / 2, 680, 84, '#ffffff'); lingkar(x, w / 2, 1000, 90, '#e2574c'); });

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#bfe3ff', bawah: '#eaf6ff', tirai: '#93c8f2', lantai: '#d2e8f8' });
  const orang = pakai(tokoh()), R = kereta(), G = [0, 1].map(() => gelombang(W_BISING, 0.13)), L = gelombang(W_LAWAN, 0.13), S = sakelar('ANC', 3.0), T = label('?', 0.95, KUNING, 0.6, TINTA), N = lagu(3); scene.add(orang, R, ...G, L, S, T, N);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ny = K.W(1, 'nyalakan') + 0.15, ss = K.W(1, 'Sst') - 0.15, lw = K.W(3, 'dilawan') - 0.2, judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    const sunyi = halus(maju(t, ss, 0.5)), a = 1 - sunyi; taruh(orang, [-3.6, 0, 0.6], 0.95);
    orang.userData.atur(t, { kiri: t < s1 ? 'pikir' : 'turun', kanan: t > ny - 0.3 && t < ss ? 'pikir' : t > s2 && t < s3 ? 'jelas' : t > s3 ? 'tunjuk' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [0.5, 0], kejut: t < ss ? 0.9 : 0, senyum: t > ss });
    taruh(R, [3.3, 0, campur(-6, 0, halus(maju(t, -0.2, 1.1)))], 0.98, -0.18); R.userData.atur(t, { getar: 1, cemas: t > s2 && t < s3 ? 1 : 0 });
    const amp = 0.5 * a, kuat = halus(maju(t, 0.7, 0.5)), l3 = hadir(t, lw - 0.3), sisa = t > s3 ? Math.max(amp, 0.42 * halus(maju(t, s3, 0.4)) * (1 - halus(maju(t, lw + 0.6, 0.6)))) : amp;
    G.forEach((o, i) => o.userData.atur(t, { a: [1.65, i ? 1.45 : 2.75, 1.0], b: [-2.0, i ? 1.45 : 2.75, 1.0], amp: i ? amp : sisa, n: 2.5, fase: t * 9 + i, tampak: kuat * (i ? 1 - sunyi : t > s3 ? 1 - halus(maju(t, judul - 0.4, 0.3)) : 1 - halus(maju(t, ss + 0.4, 0.5))), muka: (i && t > ss) || t > judul - 0.2 ? 0 : t > ss && t < s3 ? 1 - halus(maju(t, ss + 0.4, 0.4)) : 1, cemas: t > ss ? 1 : 0 }));
    L.userData.atur(t, { a: [-2.0, 2.75, 1.15], b: [1.65, 2.75, 1.15], amp: (u) => sisa, n: 2.5, fase: -t * 9 + Math.PI * 5, tampak: t > s3 ? l3 * (1 - halus(maju(t, judul - 0.4, 0.3))) : 0 });
    taruh(S, [0.05, 4.35, 0.8], hadir(t, s1 + 0.2, s2 - 0.05)); S.userData.atur(halus(maju(t, ny, 0.25)));
    taruh(T, [0.1, 3.9 + goyang(t, 1, 0.08), 1.0], 1.3 * hadir(t, K.W(2, 'Suaranya') - 0.1, s3)); N.userData.atur(t, [-1.9, 1.9, 1.2], [1.3, 2.0, 1.2], 0.85 * hadir(t, ss + 0.5, s3 - 0.05));
    kam(c, kunci(t, [[0, [0, 3.4, 13]], [s1, [0, 3.3, 12.4]], [judul, [0, 3.2, 12.2]]]));
    if (t > judul - 0.1) { taruh(R, [3.3, 0, 0], 0.98 - 0.2 * halus(maju(t, judul - 0.1, 0.4)), -0.18); }
    O.lencana('DRRRRR...', 1130, 90, hadir(t, 0.9, s1 - 0.1)); if (t > judul) O.judulBesar(['Suaranya pergi', 'ke mana?'], 'DILAWAN PAKAI SUARA JUGA', 1230, 230, maju(t, judul + 0.05, 0.9), '#134a7c');
  } };
}

// ---------- 1. gelombang ----------
function gelombangBab(K) {
  const scene = panggung({ atas: '#c9bcfb', bawah: '#f0ebff', tirai: '#a893f3', lantai: '#dfd6fc' });
  const orang = tokoh(), P = speaker(), E = telinga(), G = gelombang(W_BISING, 0.12), M = label('KERAS', 1.8, MERAH, 0.44), Z = label('SUNYI', 1.8, HIJAU, 0.44);
  const KX = 30, KY = 3, mt = [0, 1, 2].map((i) => new THREE.MeshStandardMaterial({ color: ['#8fb4f5', '#f2604f', '#ffffff'][i], roughness: 0.5 })), udara = Array.from({ length: KX * KY }, () => bola(0.075, mt[0], [0, 0, 0], 12)); scene.add(orang, P, E, G, M, Z, ...udara);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tu = K.W(1, 'Saat turun') - 0.1, dt = K.W(3, 'Kalau') - 0.1, A = -0.75, B = 3.55, n = 2.5, Y = 3.35;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > dt });
    // waktu gelombang dibekukan selama kalimat kedua supaya puncak dan lembahnya bisa ditunjuk
    const beku = t < s1 ? t : t < s2 ? s1 : t - (s2 - s1), f = beku * 5 - (s1 * 5 - TAU * n * 0.5 + Math.PI / 2) , besar = halus(maju(t, s3 + 0.2, 1.4)), datar = halus(maju(t, dt + 0.2, 0.7)), amp = (0.5 + 0.42 * besar) * (1 - datar), nyala = halus(maju(t, K.S(0) + 0.3, 0.9));
    taruh(P, [-1.65, 2.6, 0.2], 0.95 * hadir(t, K.mulai + 0.2)); P.userData.atur(t, t > s1 && t < s2 ? 0 : 1 - datar); taruh(E, [4.75, 2.75, 0.1], 1.02 * hadir(t, K.mulai + 0.3)); E.userData.atur(t, { getar: t > s2 ? (0.7 + besar) * (1 - datar) : 0 });
    G.userData.atur(t, { a: [A, Y, 0.4], b: [B, Y, 0.4], amp, n, fase: f, tampak: nyala, muka: 0.9, warna: W_TENANG, k: datar });
    const L = B - A; udara.forEach((o, i) => { const u = ((i % KX) + 0.5) / KX, s = n * TAU * u - f, r = Math.floor(i / KX), x = A + u * L + (amp / 0.5) * 0.17 * Math.cos(s); taruh(o, [x, 1.75 - r * 0.33, 0.6], hadir(t, K.W(0, 'udara') - 0.2 + u * 0.4)); o.material = t > s1 && t < tu ? mt[Math.sin(s) > 0.55 ? 1 : 0] : mt[t > tu && t < s2 && Math.sin(s) < -0.55 ? 2 : 0]; });
    taruh(M, [1.4, 4.75, 0.5], 0.95 * hadir(t, K.W(3, 'makin keras') - 0.1, dt)); taruh(Z, [1.4, 4.15, 0.5], hadir(t, K.W(3, 'Berarti') - 0.1));
    kamBiasa(c, t, K);
    O.lencana('Suara = getaran udara', 1130, 72, hadir(t, K.W(0, 'getaran'), s1 - 0.1)); O.lencana('Naik: merapat, turun: merenggang', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Gendang telinga ikut bergetar', 1130, 72, hadir(t, s2 + 0.3, s3 - 0.1)); 
    const px = (u) => [A + u * L, 0, 0.4]; // puncak di u = 0,5; lembah di u = 0,7
    O.titik('Rapat', [px(0.5)[0], Y + 0.62, 0.4], 0.85 * hadir(t, s1 + 0.5, s2 - 0.1)); O.titik('Renggang', [px(0.7)[0], Y - 0.18, 0.4], 0.85 * hadir(t, tu + 0.3, s2 - 0.1));
  } };
}

// ---------- 2. lawan ----------
function lawanBab(K) {
  const scene = panggung({ atas: '#ffd9a8', bawah: '#fff3e2', tirai: '#f7b567', lantai: '#fbe3c4' });
  const orang = tokoh(), G = gelombang(W_BISING, 0.13), L = gelombang(W_LAWAN, 0.13), H = gelombang(W_TENANG, 0.13), l1 = label('bising', 1.45, MERAH, 0.38), l2 = label('lawan', 1.45, BIRU, 0.38), q = [['1', W_BISING], ['+', TINTA], ['-1', W_LAWAN], ['=', TINTA], ['0', TERANG]].map(([s, w]) => papan(1.15, 1.15, [[s, 0.8, '#ffffff']], { warna: w, tebal: 0.4, r: 0.2 }));
  const pn = [bola(0.24, KUNING, [0, 0, 0]), bola(0.24, KUNING, [0, 0, 0])], tk = kotak(0.05, 3.2, 0.05, '#ffffff', [0, 0, 0], 0.02); scene.add(orang, G, L, H, l1, l2, ...q, ...pn, tk);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tm = K.W(2, 'bertemu') - 0.4, hp0 = K.W(2, 'saling') + 0.1, wq = [K.W(3, 'Satu'), K.W(3, 'ditambah'), K.W(3, 'minus'), K.W(3, 'sama'), K.W(3, 'nol')], A = -1.7, B = 4.9, n = 2.75;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > hp0 });
    const d = halus(maju(t, tm, 0.9)), h = halus(maju(t, hp0, 0.8)), y = campur(2.75, 3.6, halus(maju(t, s3 - 0.1, 0.6))), y1 = campur(3.55, y, d), y2 = campur(1.85, y, d), amp = 0.58 * (1 - h), f = t * 3.2, m = hadir(t, K.mulai + 0.4), sat = t < hp0 + 0.8;
    G.userData.atur(t, { a: [A, y1, 0.3], b: [B, y1, 0.3], amp, n, fase: f, tampak: sat ? m : 0, cemas: d > 0.5 ? 1 : 0, muka: 1 - h }); L.userData.atur(t, { a: [A, y2, 0.55], b: [B, y2, 0.55], amp, n, fase: f, balik: -1, tampak: sat ? halus(maju(t, K.S(0) + 0.5, 0.9)) : 0, muka: 1 - h });
    H.userData.atur(t, { a: [A, y, 0.42], b: [B, y, 0.42], amp: 0.045, n, fase: f, tampak: sat ? 0 : 1 });
    taruh(l1, [-1.35, 4.42, 0.7], 0.8 * hadir(t, K.mulai + 0.5, tm)); taruh(l2, [-1.35, 1.0, 0.8], 0.8 * hadir(t, K.W(0, 'kedua') - 0.1, tm));
    const u = 0.52, s = Math.sin(n * TAU * u - f), v = hadir(t, s1, tm - 0.1); pn.forEach((o, i) => taruh(o, [campur(A, B, u), (i ? y2 : y1) + (i ? -1 : 1) * amp * s, i ? 0.62 : 0.4], v)); taruh(tk, [campur(A, B, u), 2.85, 0.2], v);
    q.forEach((o, i) => { taruh(o, [-0.95 + i * 1.32, 1.75 + goyang(t, i, 0.05), 0.6], hadir(t, wq[i] - 0.1)); });
    kamBiasa(c, t, K);
    O.lencana('Gelombang yang terbalik', 1130, 72, hadir(t, K.W(0, 'persis'), s1 - 0.1)); O.lencana('Satu naik, satu turun', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Saling menghapus', 1130, 72, hadir(t, hp0, s3 - 0.1)); O.lencana('1 + (-1) = 0', 1130, 72, hadir(t, wq[4]));
  } };
}

// ---------- 3. dalam ----------
function dalamBab(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), wd = kotak(5.0, 3.6, 0.3, '#ffffff', [0, 0, 0], 0.5), M = mikrofon(), C = chip(), P = speaker(), E = telinga(), G = gelombang(W_BISING, 0.12), L = gelombang(W_LAWAN, 0.12), l = lagu(3), J = jamTangan(), U = kuping(), X = label('telat!', 1.5, MERAH, 0.4), kb = [0, 1].map(() => kotak(0.75, 0.12, 0.12, '#f2b632', [0, 0, 0], 0.04)), lb = [['mikrofon', 1.5, BIRU], ['speaker', 1.4, UNGU]].map((q) => label(...q, 0.3)), ti = Array.from({ length: 6 }, () => bola(0.11, KUNING, [0, 0, 0], 14)); scene.add(U, orang, wd, M, C, P, E, G, L, l, J, X, ...kb, ...lb, ...ti);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), hp1 = K.W(2, 'Bisingnya') - 0.2, lg = K.W(2, 'bersama') - 0.1, tl = K.W(3, 'Telat') - 0.1, Y = 1.55, XP = 3.0;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: 'turun', lihat: [0.7, 0.1], senyum: t > hp1 && t < tl, kejut: t > tl ? 0.8 : 0 });
    const a = hadir(t, K.mulai + 0.2), ps = [[-0.15, 3.25, 0.4], [1.55, 3.35, 0.4], [XP, 3.3, 0.4]]; taruh(wd, [1.45, 2.85, -0.3], a); taruh(M, ps[0], a); M.userData.atur(t); taruh(C, ps[1], 0.88 * a); C.userData.atur(t, { sibuk: t > s1 ? 1 : 0, cemas: t > tl ? 1 : 0 }); taruh(P, ps[2], 0.86 * a); P.userData.atur(t, t > s2 ? 1 : 0); kb.forEach((o, i) => taruh(o, [i ? 2.35 : 0.62, 3.3, 0.35], a));
    lb.forEach((o, i) => taruh(o, [i ? XP : -0.1, 4.35, 0.5], 0.95 * a)); taruh(E, [4.95, 2.05, 0.2], 0.82 * a);
    ti.forEach((o, i) => { const k = (t * 0.7 + i / 6) % 1; taruh(o, [campur(0.2, 2.6, k), 3.3 + Math.sin(k * 12) * 0.05, 0.36], t > s1 - 0.2 ? Math.min(1, k * 6, (1 - k) * 6) : 0); });
    // bising lewat di jalur bawah menuju kuping; lawan keluar dari speaker
    const tekan = halus(maju(t, hp1, 0.6)), telat = halus(maju(t, tl, 0.6)), sisa = 1 - tekan * (1 - telat), f = t * 6, batas = (XP + 2.6) / 6.7, A = [-2.6, Y, 0.9], B = [4.1, Y, 0.9];
    G.userData.atur(t, { a: A, b: B, amp: (u) => 0.4 * campur(1, sisa * 0.95 + 0.05, halus((u - batas + 0.06) / 0.1)), n: 4, fase: f, tampak: halus(maju(t, K.S(0) + 0.4, 1.4)), muka: 0.8, cemas: tekan * (1 - telat) });
    const lt = t > s2 ? halus(maju(t, s2 + 0.1, 0.7)) * (1 - tekan * (1 - telat)) : 0; L.userData.atur(t, { a: [XP - 0.05, Y, 1.1], b: [4.1, Y, 1.1], amp: 0.4, n: (4 * 1.15) / 6.7, fase: f - 4 * TAU * batas + telat * 1.6, balik: -1, tampak: lt, muka: 0.7, cemas: telat });
    E.userData.atur(t, { getar: sisa * 0.9, cemas: t > K.S(0) + 1.6 && sisa > 0.5 ? 1 : 0 }); l.userData.atur(t, [XP + 0.35, 3.0, 1.2], [4.8, 2.9, 1.0], 0.75 * hadir(t, lg), 0.7);
    taruh(J, [-1.9, 3.6, 0.4], 0.6 * hadir(t, s3)); taruh(U, [-1.9, 3.75 + goyang(t), 0.4], 0.62 * hadir(t, K.mulai + 0.2, s3)); U.userData.atur(t); J.userData.jarum.rotation.z = -t * 6; taruh(X, [1.45, 2.3, 0.9], hadir(t, tl));
    kamBiasa(c, t, K);
    O.lencana('Mikrofon mendengar bising', 1130, 72, hadir(t, K.S(0) + 0.6, s1 - 0.1)); O.lencana('Chip membuat gelombang lawan', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Bising hilang, lagu tetap ada', 1130, 72, hadir(t, hp1, s3 - 0.1)); O.lencana('Harus pas dan cepat', 1130, 72, hadir(t, s3 + 0.2));
  } };
}

// ---------- 4. lolos ----------
const runcing = (s, u) => Math.sin(s * 2.6) * Math.exp(-(((u - 0.55) / 0.22) ** 2)) * 1.6;
function lolos(K) {
  const scene = panggung({ atas: '#bccbfb', bawah: '#eaf0ff', tirai: '#93a9f3', lantai: '#d6e0fc' });
  const orang = pakai(tokoh()), U = kuping(), F = pesawat(), T = teman(), D = piring(), G = gelombang(W_BISING, 0.12), S = gelombang(W_BISING, 0.1), X = silang(), ca = centang(), R = karet('', 1.15), pg = label('PYAR!', 1.9, MERAH, 0.5); scene.add(orang, U, F, T, D, G, S, X, ca, R, pg);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), gp = K.W(0, 'Jadi') - 0.1, jt = K.W(2, 'jatuh') + 0.1, kr = K.W(3, 'Karet yang') - 0.1;
  return { scene, gambar(t, c, O) {
    const akhir = halus(maju(t, s3, 0.5)), bocor = t < s1 ? 1 - halus(maju(t, gp, 0.6)) : t < s2 ? halus(maju(t, s1 + 0.4, 0.4)) : t < s3 ? halus(maju(t, jt + 0.1, 0.2)) : 1 - halus(maju(t, kr + 0.2, 0.7));
    taruh(orang, [-4.15, 0, 0.5], 0.9, 0.15); orang.userData.atur(t, { bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: bocor > 0.5 ? 0.8 : 0, senyum: bocor < 0.5, kanan: t > s3 ? 'jelas' : 'turun' });
    taruh(U, [-0.75, 2.95 + goyang(t, 0, 0.04), 0.4], 1.05 * hadir(t, K.mulai + 0.2)); U.userData.atur(t, { cemas: bocor > 0.5 ? 1 : 0 }); taruh(R, [campur(-1.75, -1.72, akhir), 3.1 + goyang(t, 0, 0.04), 0.35], 0.95 * hadir(t, s3 + 0.1)); R.children[0].rotation.z = Math.PI / 2 - 0.2; R.children[0].children[1].visible = false;
    taruh(F, [4.1, 3.2 + goyang(t, 1, 0.09), 0.2], 1.0 * hadir(t, K.mulai + 0.2, s1 - 0.05) + 0.9 * hadir(t, s3 + 0.1)); F.userData.atur(t); taruh(T, [4.2, 0, 0.2], 0.92 * hadir(t, s1, s2 - 0.05), -0.35); T.userData.atur(t, { kiri: 'jelas', bicara: 0.5 + 0.5 * Math.sin(t * 13), ucap: true, lihat: [-0.6, 0] });
    taruh(D, [3.7, 0.75, 0.6], 1.15 * hadir(t, s2, s3 - 0.05)); D.userData.atur(t, jt, 2.4); taruh(pg, [3.7, 3.2, 0.9], 1.1 * hadir(t, jt, s3 - 0.05));
    const bk = t < s1 || t > s3 ? Math.sin : t < s2 ? obrolan : runcing, src = t > s1 && t < s2 ? 3.0 : t > s2 && t < s3 ? 2.55 : 2.35, ada = t < s1 ? halus(maju(t, K.S(0), 0.6)) : t < s2 ? halus(maju(t, s1 + 0.2, 0.5)) : t < s3 ? halus(maju(t, jt, 0.2)) : halus(maju(t, s3 + 0.2, 0.6)), n = bk === Math.sin ? 2 : bk === obrolan ? 1.5 : 2.5, f = t * (bk === obrolan ? 9 : 5);
    G.userData.atur(t, { a: [src, 2.95, 0.6], b: [0.35, 2.95, 0.6], amp: bk === Math.sin ? 0.6 : 0.5, n, fase: f, tampak: ada, muka: 0.75, bentuk: bk });
    S.userData.atur(t, { a: [-1.95, 3.0, 0.7], b: [-2.85, 3.0, 0.7], amp: 0.28 * bocor + 0.01, n: bk === Math.sin ? 1 : bk === obrolan ? 0.7 : 1.3, fase: f, tampak: ada * jepit(bocor * 1.4), muka: 0.6, bentuk: bk });
    taruh(X, [-0.75, 4.32, 0.7], 0.55 * (hadir(t, K.W(1, 'lebih') - 0.1, s2 - 0.05) + hadir(t, K.W(2, 'lolos') - 0.1, s3 - 0.05))); taruh(ca, [-0.75, 4.32, 0.7], 0.6 * (hadir(t, gp + 0.3, s1 - 0.05) + hadir(t, kr + 0.7)));
    kamBiasa(c, t, K);
    O.lencana('Rendah dan terus sama: gampang', 1130, 72, hadir(t, K.S(0) + 0.5, s1 - 0.1)); O.lencana('Berubah terus: lebih susah', 1130, 72, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Mendadak: sering lolos', 1130, 72, hadir(t, s2 + 0.3, s3 - 0.1)); O.lencana('Karet yang rapat ikut menahan', 1130, 72, hadir(t, s3 + 0.4));
  } };
}

// ---------- 5. beda ----------
function beda(K) {
  const scene = panggung({ atas: '#9fe3e6', bawah: '#e2f8f8', tirai: '#6fcdd2', lantai: '#c3eeee' });
  const orang = tokoh(), A = dus('ANC', 'untuk kuping kamu', '#2f8fd0'), N = dus('ENC', 'untuk telepon', '#8a5cf0'), E = telinga(), G = gelombang(W_BISING, 0.12), G2 = gelombang(W_BISING, 0.11), H = ponsel(), T = teman(), ca = centang(), X = label('tidak bikin kuping sunyi', 3.3, MERAH, 0.27); scene.add(orang, A, N, E, G, G2, H, T, ca, X);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), rs = K.W(1, 'Jadi') - 0.1, br = K.W(2, 'dibersihkan') - 0.1, pl = K.W(3, 'pilih') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > rs });
    const b1 = hadir(t, s1 - 0.05, s2 - 0.05), b2 = hadir(t, s2 - 0.05, s3 - 0.05), dua = t < s1 || t > s3 - 0.05, sd = hadir(t, K.mulai + 0.2, s1 - 0.1) + hadir(t, s3), nk = halus(maju(t, pl, 0.4));
    taruh(A, dua ? [0.2, 0.55 + 0.2 * nk, 0.3] : [-0.55, 0.75, 0.3], dua ? (1.02 + 0.1 * nk) * sd : 0.95 * b1, dua ? 0.12 : 0.15); taruh(N, dua ? [3.6, 0.55, 0.3] : [-0.55, 0.75, 0.3], dua ? (1.02 - 0.17 * nk) * sd : 0.95 * b2, dua ? -0.12 : 0.15); A.userData.atur(t); N.userData.atur(t);
    const h = halus(maju(t, rs, 0.6)); taruh(E, [4.5, 2.5, 0.2], 1.05 * b1); E.userData.atur(t, { getar: 1 - h, cemas: h < 0.5 ? 1 : 0 }); G.userData.atur(t, { a: [0.95, 2.6, 0.6], b: [3.4, 2.6, 0.6], amp: 0.5 * (1 - h) + 0.02, n: 2, fase: t * 7, tampak: b1 * halus(maju(t, s1 + 0.2, 0.6)), muka: 0.8, warna: W_TENANG, k: h });
    const r = halus(maju(t, br, 0.8)); taruh(H, [1.65, 2.35, 0.3], 0.68 * b2, 0.1); H.userData.layar(1); taruh(T, [4.75, 0, 0.2], 0.9 * b2, -0.3); T.userData.atur(t, { kiri: 'pikir', lihat: [-0.6, 0], senyum: r > 0.5, kejut: r < 0.5 ? 0.6 : 0 });
    G2.userData.atur(t, { a: [2.4, 2.9, 0.9], b: [3.4, 2.9, 0.9], amp: 0.3, n: 1.3, fase: t * 8, tampak: b2 * halus(maju(t, s2 + 0.4, 0.5)), muka: 0.6, bentuk: (s, u) => campur(obrolan(s, u), Math.sin(s), r), warna: W_TENANG, k: r });
    taruh(ca, [1.35, 4.35, 1.1], 0.85 * hadir(t, pl + 0.2)); taruh(X, [3.6, 3.95, 0.7], 0.84 * hadir(t, s3 + 0.4));
    kamBiasa(c, t, K);
    O.lencana('Baca tulisan di kotaknya', 1130, 72, hadir(t, K.S(0) + 0.5, s1 - 0.1)); O.lencana('ANC: kuping kamu lebih sunyi', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1), 'Active Noise Cancelling'); O.lencana('ENC: suara teleponmu lebih jelas', 1130, 72, hadir(t, s2 + 0.2, s3 - 0.1), 'Environmental Noise Cancellation'); O.lencana('Mau tenang? Cari ANC', 1130, 72, hadir(t, s3 + 0.2));
  } };
}

// ---------- 6. tips ----------
function tips(K) {
  const scene = panggung({ atas: '#ffb9c9', bawah: '#ffeaf0', tirai: '#f58fa8', lantai: '#fbd3dd' });
  const orang = tokoh(), KR = [['S', 0.72], ['M', 0.95], ['L', 1.2]].map(([s, u], i) => karet(s, u, ['#7fd0ff', '#ff9dbb', '#ffcf3f'][i])), U = kuping('#ffffff', true), G = gelombang(W_BISING, 0.11), ka = kain(), db = Array.from({ length: 6 }, (_, i) => bola(0.08 + (i % 3) * 0.02, '#8a6a4a', [0, 0, 0], 10)), M = mobil(), jl = grup(kotak(9.4, 0.5, 2.2, '#5b6785', [0, 0, 0], 0.1), ...[0, 1, 2, 3, 4].map((i) => kotak(1.0, 0.03, 0.16, '#ffffff', [-3.8 + i * 1.9, 0.26, 0.2], 0.01))), S = sakelar('ANC', 3.0), Q = sakelar('Transparan', 4.3), ca = centang(), nt = lagu(3), bp = label('TIN TIN!', 2.2, MERAH, 0.46); scene.add(orang, ...KR, U, G, ka, ...db, M, jl, S, Q, ca, nt, bp);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), lg = K.W(0, 'Kalau') - 0.1, bs = K.W(1, 'dengan') - 0.2, mt = K.W(2, 'matikan') + 0.2, kl = K.W(2, 'Kamu') - 0.1, tr = K.W(3, 'mode') + 0.3, rs = K.W(3, 'diteruskan') - 0.1;
  return { scene, gambar(t, c, O) {
    if (t > s2) pakai1(orang); pandu(orang, t, O, { kanan: t > s2 ? 'turun' : 'tunjuk', senyum: t < lg || t > s1 });
    // 1: karet S terlalu longgar, M pas
    const a = hadir(t, K.mulai + 0.2, s1 - 0.05); KR.forEach((o, i) => { const p = i === 1 ? halus(maju(t, K.W(0, 'pas') - 0.1, 0.4)) * (1 - halus(maju(t, lg, 0.3))) : i === 0 ? halus(maju(t, lg, 0.4)) : 0; taruh(o, [-0.8 + i * 2.1, 2.3 + p * 0.45, 0.4], (1.15 + p * 0.25) * a); o.userData.atur(t + i, t > lg && i === 0 ? 1 : 0); });
    taruh(ca, [1.3, 4.35, 0.6], 0.7 * hadir(t, K.W(0, 'pas'), lg) + 0);
    const bc = t > lg && t < s1 ? hadir(t, lg + 0.2, s1 - 0.1) : 0, lr = t > kl && t < s3 ? hadir(t, kl + 0.2) : t > s3 ? hadir(t, rs) : 0;
    if (t < s1 + 0.1) G.userData.atur(t, { a: [4.9, 4.1, 0.6], b: [-0.5, 4.1, 0.6], amp: 0.28, n: 4, fase: t * 7, tampak: bc, muka: 0.8 });
    else G.userData.atur(t, { a: [1.0, 2.2, 1.0], b: [-2.6, t > s3 ? 2.6 : 2.4, 1.0], amp: 0.34, n: 3, fase: t * 9, tampak: lr, muka: 0.8, warna: TERANG, k: t > s3 ? 1 : 0 });
    // 2: lubang mikrofon dilap
    const b = hadir(t, s1, s2 - 0.05), g = maju(t, bs, 1.6), kg = Math.sin(t * 9) * 0.25; const pu = [1.3, 3.55, 0.2], pl = [pu[0] + 0.12 * 1.5, pu[1] - 0.95 * 1.5, 0.75];
    if (t < s3) { taruh(U, pu, 1.5 * b); U.userData.bahan.opacity = 1; } else { taruh(U, [0.35, 3.3 + goyang(t, 0, 0.05), 0.4], 0.95 * hadir(t, s3)); U.userData.bahan.opacity = campur(1, 0.42, halus(maju(t, tr, 0.5))); } U.userData.atur(t, { joget: t > s1 + 3 && t < s2 ? 0.4 : 0, cemas: t < bs && t > s1 && t < s2 ? 1 : 0, lihat: [0, -0.2] });
    db.forEach((o, i) => taruh(o, [pl[0] + ((i % 3) - 1) * 0.2, pl[1] + (i < 3 ? 0.13 : -0.13), pl[2] - 0.35], 1.15 * b * (1 - halus(maju(t, bs + 0.5 + i * 0.15, 0.3))))); taruh(ka, [campur(3.9, pl[0] + 0.35, halus(maju(t, bs, 0.5))) + kg + 1.6 * halus(maju(t, bs + 1.9, 0.5)), pl[1] + 0.05, 1.15], 1.0 * hadir(t, bs - 0.6, s2 - 0.05)); ka.rotation.z = kg * 0.3; ka.userData.atur(t); 
    if (t > s1 && t < s2) taruh(ca, [3.5, 4.3, 0.6], 0.8 * hadir(t, bs + 1.9, s2 - 0.05));
    // 3 dan 4: di pinggir jalan
    const j = hadir(t, s2); taruh(jl, [2.2, 0.6, 0], j); jl.scale.set(Math.max(j, 0.001) * 0.95, Math.max(j, 0.001), Math.max(j, 0.001)); taruh(M, [campur(6.5, 3.0, halus(maju(t, s2 + 0.2, 1.4))), 0.85, 0.3], 1.0 * j); M.userData.atur(t); taruh(bp, [3.1, 3.55, 0.8], hadir(t, kl + 0.3, s3 - 0.05) + 0.9 * hadir(t, rs)); 
    taruh(S, [0.3, 4.2, 0.6], hadir(t, s2 + 0.3, s3 - 0.05)); S.userData.atur(1 - halus(maju(t, mt, 0.25))); taruh(Q, [1.0, 4.65, 0.4], 0.8 * hadir(t, s3 + 0.1)); Q.userData.atur(halus(maju(t, tr, 0.25)));
    nt.userData.atur(t, [0.4, 3.4, 1.1], [-2.6, 3.5, 1.0], 0.62 * hadir(t, rs + 0.3), 0.4);
    kamBiasa(c, t, K);
    O.lencana('1. Karet harus pas', 1130, 72, hadir(t, K.S(0) + 0.2, lg)); O.lencana('Longgar = bising bocor', 1130, 72, hadir(t, lg + 0.1, s1 - 0.1)); O.lencana('2. Bersihkan lubang mikrofon', 1130, 72, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('3. Matikan di dekat jalan raya', 1130, 72, hadir(t, s2 + 0.3, s3 - 0.1)); 
  } };
}
const pakai1 = (o) => { if (!o.userData.pakai) { o.userData.pakai = true; pakai(o); } };

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#bfe3ff', bawah: '#eaf6ff', tirai: '#93c8f2', lantai: '#d2e8f8' });
  const orang = pakai(tokoh()), G = gelombang(W_BISING, 0.13), L = gelombang(W_LAWAN, 0.13), H = gelombang(W_TENANG, 0.13), U = kuping(), N = lagu(5), R = [['bor tetangga?', MERAH], ['alarm pagi?', UNGU], ['knalpot berisik?', '#b65a00']].map(([s, w]) => label(s, 4.0, w, 0.46)); scene.add(orang, G, L, H, U, N, ...R);
  const s1 = K.S(1), s2 = K.S(2), lw = K.W(0, 'Suaranya dilawan') - 0.1, tb = K.W(0, 'terbalik') + 0.1, ap = K.W(1, 'suara apa'), akhir = K.E(2) + 0.2, A = -1.7, B = 4.9;
  return { scene, gambar(t, c, O) {
    const d = t > s2 - 0.1, e = halus(maju(t, akhir - 0.2, 0.5)), a = hadir(t, K.mulai, s1 - 0.05), z = hadir(t, s2), m = halus(maju(t, lw + 0.3, 0.8)), h = halus(maju(t, tb, 0.6)), ada = a * (h < 1 ? 1 : 0), y1 = campur(2.9, 2.9, m), y2 = campur(1.4, 2.9, m), amp = 0.6 * (1 - h) + 0.03;
    taruh(orang, [campur(-4.0, -3.4, e), 0, 0.3], 0.95); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    G.userData.atur(t, { a: [A, y1, 0.3], b: [B, y1, 0.3], amp, n: 2.75, fase: t * 3.5, tampak: ada, cemas: m > 0.5 ? 1 : 0 }); L.userData.atur(t, { a: [A, y2, 0.5], b: [B, y2, 0.5], amp, n: 2.75, fase: t * 3.5, balik: -1, tampak: ada * halus(maju(t, lw - 0.2, 0.7)) }); H.userData.atur(t, { a: [A, 2.9, 0.4], b: [B, 2.9, 0.4], amp: 0.03, n: 2.75, fase: t * 3.5, tampak: h < 1 ? 0 : a });
    R.forEach((o, i) => { taruh(o, [[0.6, 2.9, 1.3][i], 3.95 - i * 1.15 + goyang(t, i, 0.06), 0.6], 0.95 * hadir(t, ap + 0.3 + i * 0.55, s2 - 0.05)); o.rotation.z = goyang(t, i, 0.03); });
    taruh(U, [2.0, 2.85 + Math.abs(Math.sin(t * 4)) * 0.18, 0.8], 1.25 * z * (1 - e)); U.userData.atur(t, { joget: 1, lihat: [0, 0] }); N.userData.atur(t, [-1.2, 1.2, 1.4], [5.0, 1.6, 1.0], 1.0 * z * (1 - e), 0.7);
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Suara dilawan dengan suara', 1130, 72, hadir(t, lw, s1 - 0.1)); O.lencana('Suara apa yang mau kamu hilangkan?', 1130, 72, hadir(t, s1 + 0.2, s2 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#134a7c');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#bfe3ff', bawah: '#f0f9ff', tirai: '#93c8f2', lantai: '#d2e8f8' });
  const orang = pakai(tokoh()), R = kereta(), U = kuping(), G = gelombang(W_BISING, 0.17), L = gelombang(W_LAWAN, 0.17);
  taruh(orang, [-4.05, -0.98, 0.4], 1.05, 0.2); orang.userData.atur(0.9, { kanan: 'jelas', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.2] });
  taruh(R, [4.45, -0.55, -0.3], 0.86, -0.3); R.userData.atur(0.9, { cemas: 1, getar: 0 }); taruh(U, [-1.3, 1.75, 0.9], 0.85); U.userData.atur(0.9, { lihat: [0.5, 0] });
  G.userData.atur(0.9, { a: [3.0, 1.45, 1.1], b: [1.6, 1.45, 1.1], amp: 0.5, n: 1.5, fase: 0, cemas: 1, muka: 1.25 }); L.userData.atur(0.9, { a: [-0.6, 1.45, 1.1], b: [0.72, 1.45, 1.1], amp: 0.5, n: 1.5, fase: 0, muka: 1.25 });
  scene.add(orang, R, U, G, L);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['SUARANYA HILANG', 'KE MANA?'], 'RAHASIA NOISE CANCELLING'); } };
}

export const BAB = { pembuka, gelombang: gelombangBab, lawan: lawanBab, dalam: dalamBab, lolos, beda, tips, penutup };
export const WARNA_BAB = { pembuka: ['#bfe3ff', '#134a7c'], gelombang: ['#c9bcfb', '#43278f'], lawan: ['#ffd9a8', '#8a3d00'], dalam: ['#a4ecbf', '#14603a'], lolos: ['#bccbfb', '#2b3c9b'], beda: ['#9fe3e6', '#0f5a60'], tips: ['#ffb9c9', '#8c1d45'], penutup: ['#bfe3ff', '#134a7c'] };
