// Delapan bab "Kenapa aplikasi selalu ada bug?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bahan, bola, campur, centang, cincin, grup, hadir, halus, hp, jepit, kanvas, keluar, kotak, kotakBulat, kunci, layar,
  lompat, maju, panggung, papan, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b4fd0', KUNING = '#ffcf3f', ABU = '#5b6785', JINGGA = '#c2560f', TERANG = '#2fbf7f';
const LX = 1130, LY = 72;
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const kamBiasa = (c, t, K) => kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [K.S(1), [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
const pandu = (o, t, O, isi = {}) => { taruh(o, [-4.3, 0, 0.6], 0.88, 0.2); o.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], ...isi }); };

// ---------- robot AI ----------
function robot() {
  const g = grup(), badan = grup(), kepala = grup();
  const PUTIH = '#f4f1ff', LAYAR = '#1b2350', nyala = new THREE.MeshBasicMaterial({ color: '#7fe9ff' });
  g.add(badan);
  badan.add(kotak(1.5, 1.15, 0.95, PUTIH, [0, 1.35, 0], 0.32), kotak(0.95, 0.4, 0.1, UNGU, [0, 1.42, 0.46], 0.08), tabung(0.42, 0.26, 0.3, '#a99be8', [0, 0.68, 0]), tabung(0.22, 0.22, 0.3, '#a99be8', [0, 2.0, 0]));
  badan.add(taruh(papan(0.8, 0.34, [['AI', 0.28, '#ffffff']], { warna: UNGU, tebal: 0.04, r: 0.02 }), [0, 1.42, 0.52]));
  kepala.position.set(0, 2.1, 0);
  kepala.add(kotak(2.1, 1.55, 1.35, PUTIH, [0, 0.82, 0], 0.36), kotak(1.7, 1.12, 0.1, LAYAR, [0, 0.82, 0.66], 0.24), tabung(0.05, 0.05, 0.4, '#a99be8', [0, 1.75, 0], 10));
  const lampu = bola(0.15, '#ffb648', [0, 2.02, 0], 16); kepala.add(lampu);
  for (const s of [-1, 1]) kepala.add(kotak(0.2, 0.6, 0.6, UNGU, [s * 1.1, 0.82, 0], 0.09));
  const mata = [-0.4, 0.4].map((x) => { const m = kotak(0.24, 0.36, 0.04, nyala, [x, 0.95, 0.73], 0.1); m.castShadow = false; kepala.add(m); return m; });
  const senyum = cincin(0.17, 0.04, nyala, [0, 0.56, 0.73], Math.PI); senyum.rotation.z = Math.PI;
  const mulut = kotak(0.4, 0.2, 0.04, nyala, [0, 0.48, 0.73], 0.08);
  for (const m of [senyum, mulut]) m.castShadow = false;
  // kacamata hitam: turun saat ia terlalu yakin
  const HITAM = bahan('#15161d', { roughness: 0.25 }), gaya = grup(kotak(0.76, 0.42, 0.08, HITAM, [-0.43, 0, 0], 0.09), kotak(0.76, 0.42, 0.08, HITAM, [0.43, 0, 0], 0.09), kotak(1.9, 0.1, 0.08, HITAM, [0, 0.15, 0], 0.03));
  for (const x of [-0.6, 0.26]) { const k = kotak(0.07, 0.24, 0.02, '#ffffff', [x, 0.04, 0.045], 0.01); k.rotation.z = -0.5; gaya.add(k); }
  const keringat = grup(bola(0.13, '#8fd0ff', [0, 0, 0], 14), taruh(tabung(0.005, 0.11, 0.22, '#8fd0ff', [0, 0, 0], 14), [0, 0.13, 0]));
  kepala.add(senyum, mulut, gaya, keringat);
  badan.add(kepala);
  const lengan = [-1, 1].map((s) => { const b = grup(kotak(0.32, 0.8, 0.34, '#a99be8', [0, -0.32, 0], 0.14), bola(0.23, PUTIH, [0, -0.82, 0], 16)); b.position.set(s * 0.93, 1.72, 0); badan.add(b); return b; });
  g.userData.kepala = kepala;
  const POSE = { turun: [0, 0.15], jelas: [0.9, 0.3], depan: [1.4, 0.1], samping: [0.2, 1.45], atas: [0.1, 2.5], tulis: [1.1, -0.25] };
  /** yakin: 0..1 kacamata hitam; cemas: 0..1 keringat dan mulut terbalik; ucap: sedang bicara */
  g.userData.atur = (t, { kiri = 'turun', kanan = 'turun', lihat = [0, 0], yakin = 0, cemas = 0, ucap = false } = {}) => {
    badan.position.y = 0.16 + Math.sin(t * 2.3) * 0.07;
    kepala.rotation.set(-lihat[1] * 0.15, lihat[0] * 0.3, Math.sin(t * 1.5) * 0.03);
    const kedip = (t + 0.9) % 3.1 < 0.12 ? 0.12 : 1;
    mata.forEach((m, i) => { m.scale.set(1 + cemas * 0.2, kedip * (1 + cemas * 0.2), 1); m.position.x = (i ? 0.4 : -0.4) + lihat[0] * 0.09; });
    mulut.visible = ucap; mulut.scale.y = 0.5 + 0.9 * Math.abs(Math.sin(t * 13));
    senyum.visible = !ucap; senyum.rotation.z = cemas > 0.5 ? 0 : Math.PI; senyum.position.y = cemas > 0.5 ? 0.42 : 0.56;
    taruh(gaya, [0, campur(2.4, 0.97, keluar(yakin)), 0.82], yakin > 0.02 ? 1 : 0);
    taruh(keringat, [0.93, 1.35 - ((t * 0.7) % 1) * 0.35, 0.72], cemas);
    [kiri, kanan].forEach((n, i) => { const p = typeof n === 'string' ? POSE[n] : n; lengan[i].rotation.set(-p[0] + Math.sin(t * 2.4 + i) * 0.06, 0, (i ? 1 : -1) * p[1]); });
    lampu.position.y = 2.02 + Math.sin(t * 6) * 0.02;
  };
  g.userData.atur(0);
  return g;
}

// ---------- si kutu (bug) ----------
/** atur(t, { cemas, kabur, lihat }) */
function kutu(warna = '#e2574c') {
  const w = wajah(0.17, 0.08, 0.36, 0.5), sungut = [-1, 1].map((s) => { const q = grup(kotak(0.05, 0.36, 0.05, TINTA, [0, 0.18, 0], 0.02), bola(0.07, warna, [0, 0.38, 0], 10)); q.position.set(s * 0.14, 0.78, 0); q.rotation.z = -s * 0.4; return q; });
  const g = grup(bola(0.55, warna, [0, 0, 0], 26), bola(0.36, TINTA, [0, 0.5, 0.05], 20), kotak(0.05, 0.95, 0.06, TINTA, [0, -0.05, 0.53], 0.02), ...[[-0.25, 0.1], [0.25, 0.05], [-0.22, -0.25], [0.24, -0.27]].map(([a, b]) => bola(0.09, TINTA, [a, b, 0.44], 10)), w, ...sungut);
  const kaki = [-1, 1].flatMap((s) => [0.25, 0, -0.25].map((y) => { const k = kotak(0.5, 0.08, 0.08, TINTA, [s * 0.65, y, 0], 0.03); k.rotation.z = s * y; g.add(k); return k; }));
  w.children.slice(0, 2).forEach((m) => { m.children[0].material = bahan('#ffffff'); m.children[1].material = bahan(TINTA); }); w.children[2].material = bahan('#ffffff');
  g.userData.atur = (t, { cemas = 0, kabur = 0, lihat = [0, 0] } = {}) => { w.userData.atur(t, lihat, cemas); g.rotation.z = Math.sin(t * (2 + kabur * 9)) * (0.12 + kabur * 0.1); kaki.forEach((k, i) => (k.position.y = [0.25, 0, -0.25][i % 3] + Math.sin(t * (10 + kabur * 14) + i * 2) * 0.05)); };
  g.userData.atur(0); return g;
}
const WARNA_KUTU = ['#e2574c', '#ef8a1d', '#8a5be0', '#e2574c', '#1f9f78', '#ef8a1d'];
const kawanan = (n) => Array.from({ length: n }, (_, i) => kutu(WARNA_KUTU[i % 6]));

// ---------- HP ----------
function tampilan(x, w, h, { m = 'update', tekan = 0, miring = 0 }) {
  x.fillStyle = '#eaf0ff'; x.fillRect(0, 0, w, h); kotakBulat(x, 0, 0, w, 190, 0, '#4f8df0'); tulis(x, 'Tokoku', w / 2, 122, 74, '#ffffff');
  if (m === 'update') {
    kotakBulat(x, 40, 260, w - 80, 760, 44, '#ffffff'); kotakBulat(x, w / 2 - 80, 310, 160, 160, 40, KUNING); tulis(x, '↑', w / 2, 392, 120, TINTA);
    tulis(x, 'Pembaruan', w / 2, 550, 76, TINTA); tulis(x, 'Yang baru:', w / 2, 650, 46, ABU, 'center', 800); tulis(x, 'Perbaikan bug', w / 2, 725, 66, MERAH);
    kotakBulat(x, 90, 850, w - 180, 120, 60, TERANG); tulis(x, 'Perbarui', w / 2, 914, 62, '#ffffff'); return;
  }
  for (let i = 0; i < 4; i++) { const a = 40 + (i % 2) * 275, b = 240 + (i >> 1) * 340; kotakBulat(x, a, b, 245, 305, 30, '#ffffff'); x.save(); x.translate(a + 122, b + 105); x.rotate(i === 1 ? miring * 0.35 : 0); kotakBulat(x, -75, -65, 150, 130, 26, ['#ff9dbb', '#ffcf3f', '#6fd6b4', '#7fb2ff'][i]); x.restore(); kotakBulat(x, a + 30, b + 210, 180, 24, 10, '#b4c1df'); kotakBulat(x, a + 30, b + 252, 110, 24, 10, '#d5ddf0'); }
  kotakBulat(x, 80, 970 + tekan * 10, w - 160, 150, 60, tekan ? '#2c5fae' : '#4f8df0'); tulis(x, 'Beli', w / 2, 1048 + tekan * 10, 90, '#ffffff');
}
const ponsel = (m = 'update', o) => hp(tampilan, { m }, o);
function jari() { const g = grup(kotak(0.42, 1.2, 0.4, '#f3dfc8', [0, -0.6, 0], 0.18), kotak(0.56, 0.7, 0.54, BIRU, [0, -1.4, 0], 0.12)); g.rotation.z = 0.5; return g; }
const tanya = (u = 1.6) => papan(1.7, 2.0, [['?', u, '#ffffff']], { warna: UNGU, tebal: 0.4, r: 0.25 });
const kaca = () => { const kc = new THREE.MeshStandardMaterial({ color: '#cfeaff', transparent: true, opacity: 0.35 }), d = tabung(0.7, 0.7, 0.04, kc, [0, 0, 0], 36); d.rotation.x = Math.PI / 2; d.castShadow = false; const p = kotak(0.22, 1.1, 0.22, '#e2574c', [0.86, -0.92, 0], 0.09); p.rotation.z = 0.75; return grup(cincin(0.72, 0.12, TINTA, [0, 0, 0]), p, d); };

// ---------- 1947 ----------
function ngengat() {
  const sayap = [-1, 1].map((s) => { const a = bola(0.55, '#b98a5e', [s * 0.48, 0.1, 0], 20), b = bola(0.36, '#d3ab80', [s * 0.36, -0.35, 0.02], 18), c = bola(0.12, '#7a5230', [s * 0.55, 0.15, 0.1], 12); a.scale.set(1, 0.72, 0.18); b.scale.set(1, 0.9, 0.2); c.scale.z = 0.4; return grup(a, b, c); });
  const w = wajah(0.09, 0.05, 0.2, 0.36), badan = bola(0.2, '#8a5f3a', [0, -0.05, 0.05], 18); badan.scale.y = 2.3;
  const g = grup(...sayap, badan, w, ...[-1, 1].map((s) => { const q = kotak(0.04, 0.36, 0.04, '#7a5230', [s * 0.12, 0.62, 0.05], 0.01); q.rotation.z = -s * 0.4; return q; }));
  g.userData.atur = (t, kepak = 1) => { sayap.forEach((q, i) => (q.rotation.y = (i ? -1 : 1) * Math.abs(Math.sin(t * 13)) * 0.9 * kepak)); w.userData.atur(t); }; g.userData.atur(0); return g;
}
/** Komputer besar dari masa relai: lemari dengan gulungan dan saklar. */
function komputerTua() {
  const badan = [-1.75, 0, 1.75].map((x) => kotak(1.68, 3.4, 1.2, '#8a96b8', [x, 1.8, 0], 0.1)), putar = [-2.1, -1.4].map((x) => grup(taruh(tabung(0.28, 0.28, 0.1, '#ffffff', [0, 0, 0], 24), [0, 0, 0]), kotak(0.08, 0.12, 0.5, TINTA, [0, 0, 0], 0.02))), lampu = [];
  putar.forEach((o, i) => { o.children[0].rotation.x = Math.PI / 2; o.position.set([-2.1, -1.4][i], 2.7, 0.66); });
  for (let i = 0; i < 12; i++) { const l = bola(0.09, new THREE.MeshBasicMaterial({ color: '#ffd45e' }), [1.3 + (i % 4) * 0.3, 2.9 - Math.floor(i / 4) * 0.34, 0.62], 12); l.castShadow = false; lampu.push(l); }
  const g = grup(...badan, ...putar, ...lampu, kotak(1.3, 2.4, 0.06, '#3a4668', [0, 1.95, 0.6], 0.03), ...Array.from({ length: 12 }, (_, i) => kotak(0.26, 0.42, 0.14, i % 2 ? '#c99a72' : '#e0b98f', [-0.42 + (i % 4) * 0.28, 2.75 - Math.floor(i / 4) * 0.8, 0.66], 0.03)), ...[-2.1, -1.75, -1.4].map((x) => kotak(0.12, 0.7, 0.1, TINTA, [x, 1.5, 0.64], 0.03)), taruh(label('MARK II', 1.6, TINTA, 0.36), [0, 3.75, 0.4]));
  g.userData.atur = (t) => { putar.forEach((o, i) => (o.rotation.z = t * (i ? -1.5 : 1.2))); lampu.forEach((l, i) => l.material.color.set(Math.sin(t * 5 + i * 2.3) > 0 ? '#ffd45e' : '#6a7596')); }; g.userData.atur(0); return g;
}
function bukuCatatan() {
  const hal = [-1, 1].map((s) => { const q = kotak(2.2, 3.0, 0.14, '#fffaf0', [s * 1.12, 0, 0], 0.05); q.rotation.y = -s * 0.08; return q; }), garis = Array.from({ length: 14 }, (_, i) => kotak([1.6, 1.3, 1.7, 1.1, 1.5, 1.4, 0.9][i % 7], 0.05, 0.02, '#b4c1df', [i < 7 ? -1.12 : 1.12, 1.1 - (i % 7) * 0.36, 0.17], 0.01)).filter((_, i) => i < 7 || i > 11);
  return grup(kotak(4.7, 3.25, 0.1, '#8a4b2b', [0, 0, -0.1], 0.06), ...hal, ...garis, taruh(label('1947', 1.1, '#8a4b2b', 0.36), [1.12, 1.12, 0.16]));
}
const bohlam = () => { const k = bola(0.62, bahan('#ffe27a', { emissive: '#ffcf3f', emissiveIntensity: 0.45 }), [0, 0.3, 0], 30); return grup(k, tabung(0.3, 0.26, 0.42, '#8a96b8', [0, -0.42, 0]), tabung(0.32, 0.32, 0.06, ABU, [0, -0.36, 0]), tabung(0.28, 0.28, 0.06, ABU, [0, -0.52, 0]), cincin(0.17, 0.03, JINGGA, [0, 0.3, 0.55])); };

// ---------- belanja ----------
function susu() {
  const atap = grup(kotak(0.86, 0.5, 0.05, '#ffffff', [0, 0.18, 0.21], 0.02), kotak(0.86, 0.5, 0.05, '#ffffff', [0, 0.18, -0.21], 0.02)); atap.children[0].rotation.x = -0.95; atap.children[1].rotation.x = 0.95; atap.position.y = 0.62;
  const w = wajah(0.17, 0.075, 0.45, 0.32);
  const g = grup(kotak(0.88, 1.2, 0.86, '#ffffff', [0, 0, 0], 0.05), kotak(0.9, 0.42, 0.88, '#4f8df0', [0, -0.28, 0], 0.04), atap, kotak(0.88, 0.2, 0.08, '#4f8df0', [0, 0.95, 0], 0.03), taruh(label('SUSU', 0.8, '#4f8df0', 0.24), [0, -0.27, 0.42]), w); g.userData.atur = (t) => w.userData.atur(t); return g;
}
const telur = () => { const b = bola(0.3, '#f0c9a0', [0, 0, 0], 24); b.scale.y = 1.28; return b; };
const sarang = () => grup(kotak(2.6, 0.5, 0.95, '#a9b3c9', [0, -0.35, 0], 0.12), ...[-0.85, -0.28, 0.28, 0.85].map((x) => taruh(telur(), [x, 0.08, 0.1])));

// ---------- pengaturan ----------
function sakelar() {
  const mt = new THREE.MeshStandardMaterial({ color: '#c5cde0', roughness: 0.6 }), a = new THREE.Color('#aab4cb'), b = new THREE.Color(TERANG), kn = bola(0.42, '#ffffff', [0, 0, 0.3], 26), g = grup(kotak(2.1, 1.05, 0.4, mt, [0, 0, 0], 0.5), kn);
  g.userData.atur = (k) => { kn.position.x = campur(-0.52, 0.52, k); mt.color.copy(a).lerp(b, k); }; g.userData.atur(0); return g;
}
/** Papan sakelar. isi({ n: jumlah, d: nomor kocokan }) */
function papanSakelar() {
  const k = kanvas(1160, 560, (x, w, h, s = { n: 10, d: 0 }) => {
    kotakBulat(x, 0, 0, w, h, 40, '#ffffff'); const r = Math.ceil(s.n / 5), u = h / (r + 0.35);
    for (let i = 0; i < s.n; i++) { const a = 50 + (i % 5) * 216, y = u * (Math.floor(i / 5) + 0.68), q = Math.min(48, u * 0.36), on = Math.sin((i + 1) * 91.7 + s.d * 37.3) > 0; kotakBulat(x, a, y - q, 190, q * 2, q, on ? TERANG : '#c5cde0'); x.beginPath(); x.arc(on ? a + 190 - q : a + q, y, q * 0.78, 0, 7); x.fillStyle = '#ffffff'; x.fill(); }
  });
  const g = grup(kotak(5.35, 2.65, 0.2, '#2a3963', [0, 0, 0], 0.16), layar(5.12, 2.47, k.tex, [0, 0, 0.11])); g.userData.isi = (s) => k.ulang(s); return g;
}

// ---------- jaringan halaman aplikasi ----------
const TITIK = [['Masuk', -0.9, 3.95, BIRU], ['Promo', -0.9, 1.7, JINGGA], ['Keranjang', 1.8, 2.85, UNGU], ['Bayar', 4.4, 3.95, HIJAU], ['Profil', 4.4, 1.7, BIRU]], SISI = [[0, 2], [1, 2], [2, 3], [2, 4], [0, 1], [3, 4]];
const batang = (a, b, warna = '#ffffff', r = 0.07) => { const v = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), m = tabung(r, r, v.length(), warna, campur(a, b, 0.5), 12); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); return m; };
function halaman(nama, warna) {
  const m = new THREE.MeshStandardMaterial({ color: warna, roughness: 0.6 }), asli = new THREE.Color(warna), rusak = new THREE.Color('#d8453a'), w = wajah(0.24, 0.1, 0.24, 0.3), l = papan(1.75, 0.5, [[nama, 0.36, TINTA]], { warna: '#ffffff', tebal: 0.08, r: 0.04 }); l.position.set(0, -0.3, 0.24);
  const g = grup(kotak(2.0, 1.45, 0.44, m, [0, 0, 0], 0.18), w, l); w.children.forEach((q) => q.traverse((o) => o.material && (o.castShadow = false)));
  g.userData.atur = (t, r = 0) => { m.color.copy(asli).lerp(rusak, r); w.userData.atur(t, [0, 0], r > 0.5 ? 1 : 0); g.rotation.z = r * Math.sin(t * 30) * 0.02; }; g.userData.atur(0); return g;
}

// ---------- Mars ----------
function planet() {
  const k = kanvas(1024, 512, (x, w, h) => { x.fillStyle = '#d9683c'; x.fillRect(0, 0, w, h); for (let i = 0; i < 46; i++) { const a = (i * 197) % w, b = 50 + ((i * 113) % (h - 100)), r = 12 + ((i * 29) % 34); x.fillStyle = i % 3 ? '#c4552c' : '#e88a5c'; x.beginPath(); x.ellipse(a, b, r * 1.5, r, 0, 0, 7); x.fill(); } });
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.MeshStandardMaterial({ map: k.tex, roughness: 0.9 })), u = new THREE.Mesh(new THREE.SphereGeometry(1.22, 48, 32), new THREE.MeshBasicMaterial({ color: '#ff9f6b', transparent: true, opacity: 0.24, depthWrite: false })), w = wajah(0.27, 0.12, 1.02, 0.05); m.receiveShadow = false;
  const g = grup(m, u, w); g.userData.atur = (t, cemas = 0, lihat = [0, 0]) => { m.rotation.y = t * 0.12; w.userData.atur(t, lihat, cemas); }; g.userData.atur(0); return g;
}
function wahana() {
  const w = wajah(0.2, 0.085, 0.42, 0.04), piring = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 12, 0, Math.PI * 2, 0, 1.1), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5, side: THREE.DoubleSide })); piring.castShadow = true; piring.rotation.x = Math.PI; piring.position.set(0, 1.0, 0);
  const g = grup(kotak(0.95, 0.95, 0.8, '#f2b632', [0, 0, 0], 0.1), kotak(0.08, 0.35, 0.08, ABU, [0, 0.55, 0], 0.02), piring, w, kotak(0.4, 0.08, 0.08, ABU, [0.6, 0, 0], 0.02), kotak(1.5, 0.75, 0.07, '#3a57b8', [1.5, 0, 0], 0.03), ...[1.1, 1.5, 1.9].map((x) => kotak(0.03, 0.75, 0.09, '#a9c0ff', [x, 0, 0], 0.01)), kotak(1.5, 0.03, 0.09, '#a9c0ff', [1.5, 0, 0], 0.01));
  g.userData.atur = (t, cemas = 0) => { w.userData.atur(t, [0.4, 0], cemas); }; g.userData.atur(0); return g;
}
const titik = (n, warna) => Array.from({ length: n }, () => { const b = bola(0.075, new THREE.MeshBasicMaterial({ color: warna }), [0, 0, 0], 10); b.castShadow = false; return b; });

// ---------- kartu antrean ----------
function kartu(teks, w = 3.7, h = 0.85) {
  const g = grup(kotak(w, h, 0.18, '#ffffff', [0, 0, 0], 0.14)), k = kanvas(w * 200, h * 200, (x, cw, ch, s = ['', ABU]) => { kotakBulat(x, 22, 22, ch - 44, ch - 44, 30, s[1]); tulis(x, s[0], ch / 2, ch / 2 + 3, ch * 0.5, '#ffffff'); tulis(x, teks, ch + 6, ch / 2 + 3, 68, TINTA, 'left', 900, cw - ch - 30); });
  g.add(layar(w, h, k.tex, [0, 0, 0.1])); g.userData.isi = (s) => k.ulang(s); return g;
}

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#ffb9b0', bawah: '#ffeeea', tirai: '#f79488', lantai: '#fbd8d2' });
  const orang = tokoh(), H = ponsel(), B = kawanan(9), V = ['Minggu ini', 'Minggu depan', 'Bulan depan'].map((s, i) => label(s, 2.7, [MERAH, JINGGA, UNGU][i], 0.4)), Q = tanya(); scene.add(orang, H, ...B, ...V, Q);
  const s1 = K.S(1), s2 = K.S(2), pb = K.W(0, 'perbaikan') - 0.1, w = [0.7, K.W(1, 'Minggu') - 0.05, K.W(1, 'Bulan') - 0.1], crb = K.W(2, 'Apakah'), judul = K.E(2) + 0.1;
  const P = [[-1.65, 3.0], [1.65, 2.3], [-1.75, 1.45], [1.6, 3.8], [-1.0, 0.75], [2.95, 1.45], [5.1, 1.5], [1.95, 0.85], [4.0, 0.95]];
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul, 0.5));
    taruh(orang, [-4.15, 0, 0.5], 0.93, 0.15); orang.userData.atur(t, { kanan: t > s2 && t < judul ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t > w[1] && t < judul ? 0.7 : 0, senyum: t > judul });
    taruh(H, [0, 2.55 + goyang(t, 0, 0.03), 0], hadir(t, 0.15, judul + 0.1), 0.06); H.userData.layar({ m: 'update' });
    B.forEach((o, i) => { const a = i < 2 ? pb + i * 0.3 : i < 5 ? w[1] + 0.2 + (i - 2) * 0.25 : w[2] + 0.2 + (i - 5) * 0.22, q = halus(maju(t, a, 0.7)), z = [P[i][0] + goyang(t, i, 0.1), P[i][1], i < 5 ? 0.9 : 0.4], tuju = [-1.2 + i * 0.7, 0.95 + Math.abs(Math.sin(t * 5 + i)) * 0.15, 1.2]; taruh(o, campur(lompat([0, 2.4, -0.6], z, 0.8, q), tuju, j), campur(0.78, 0.6, j) * hadir(t, a)); o.userData.atur(t + i, { kabur: q < 1 ? 1 : 0.2 }); });
    V.forEach((o, i) => { taruh(o, [3.9, 4.15 - i * 0.8, 0], hadir(t, w[i], s2)); });
    taruh(Q, [3.9, 3.35 + goyang(t, 0, 0.09), 0.2], 0.95 * hadir(t, s2, judul), Math.sin(t * 2) * 0.35);
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
    O.gelembung('Programmernya ceroboh?', orang, [0.9, 4.75, 0], hadir(t, crb, judul));
    if (t > judul) O.judulBesar(['Kenapa selalu', 'ada bug?'], 'TERNYATA BUKAN CUMA CEROBOH', 1230, 330, maju(t, judul, 0.9), '#8f1f2b');
  } };
}

// ---------- 1. serangga ----------
function serangga(K) {
  const scene = panggung({ atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' });
  const orang = tokoh(), H = ponsel('toko'), J = jari(), B = kutu(), M = komputerTua(), N = ngengat(), C = bukuCatatan(), pl = kotak(1.5, 0.2, 0.03, bahan('#f3e7a8', { transparent: true, opacity: 0.75 }), [0, 0, 0], 0.01), L = bohlam(), E = papan(3.4, 1.5, [['Thomas Edison', 0.42, '#ffffff'], ['tahun 1870-an', 0.36, '#ffe9b0']], { warna: '#8a4b2b', tebal: 0.2 }), D = label('diam saja...', 2.2, MERAH, 0.36); scene.add(orang, H, J, B, M, N, C, pl, L, E, D);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tb = K.W(0, 'tombol'), td = K.W(0, 'tapi') - 0.1, th = K.W(1, 'Dan tahun') - 0.1, su = K.W(1, 'serangga sungguhan') - 0.1, nm = K.W(2, 'menempelnya') - 0.5, ed = K.W(3, 'Thomas') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: (t > td && t < s1) || (t > su && t < s2) ? 0.9 : 0, senyum: t > nm, kiri: t > td && t < s1 ? 'pikir' : 'turun' });
    const tk = [0, 0.55, 1.1, 1.65].reduce((a, d) => a + halus(maju(t, tb + d - 0.12, 0.12)) * (1 - halus(maju(t, tb + d + 0.1, 0.18))), 0);
    taruh(H, [1.0, 2.55, 0], hadir(t, K.mulai + 0.2, s1)); H.userData.layar({ m: 'toko', tekan: tk > 0.5 ? 1 : 0 }); taruh(J, [1.3, 1.65 - (1 - tk) * 0.25, campur(0.95, 0.5, tk)], hadir(t, tb - 0.5, s1));
    taruh(D, [3.5, 3.3 + goyang(t), 0.3], hadir(t, td, s1)); const k1 = t < s1; taruh(B, k1 ? [3.4, 1.7, 0.5] : [1.6, 2.6 + goyang(t), 0.5], (k1 ? 1.1 : 1.7) * (k1 ? hadir(t, K.S(0) + 0.3, s1) : hadir(t, s1, th))); B.userData.atur(t, { lihat: [k1 ? -0.5 : -0.2, 0] });
    taruh(M, [1.75, 0.35, -0.5], 1.0 * hadir(t, th, nm + 0.1)); M.userData.atur(t);
    const f = halus(maju(t, su, 1.5)), g = halus(maju(t, nm, 0.9)), a = lompat([5.6, 4.2, 1.2], [1.75, 2.35, 0.75], 0.5, f); taruh(N, campur([a[0] + Math.sin(t * 5) * 0.2 * (1 - f), a[1], a[2]], [2.65, 2.1, 0.75], g), campur(0.85, 1.0, g) * hadir(t, su, s3)); N.userData.atur(t, f < 1 ? 1 : t < s2 + 1.2 ? 0.25 : 0);
    taruh(C, [1.5, 2.45, 0.35], hadir(t, nm, s3)); taruh(pl, [2.65, 2.05, 1.1], hadir(t, nm + 0.8, s3)); pl.rotation.z = -0.25;
    taruh(L, [0.0, 2.9 + goyang(t), 0.3], 1.35 * hadir(t, s3)); taruh(E, [3.1, 2.75, 0], 1.05 * hadir(t, ed));
    kamBiasa(c, t, K);
    O.lencana('Bug = hasilnya di luar harapan', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Bug = serangga', LX, LY, hadir(t, s1 + 0.1, th)); O.lencana('Tahun 1947', LX, LY, hadir(t, th + 0.3, s2 - 0.1)); O.lencana('Ngengat di komputer Harvard', LX, LY, hadir(t, s2 + 0.1, s3 - 0.1), 'buku aslinya disimpan museum Smithsonian'); O.lencana('Istilahnya sudah lebih tua', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 2. patuh ----------
function patuh(K) {
  const scene = panggung({ atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' });
  const orang = tokoh(), r = robot(), D = papan(4.0, 2.7, [['PERINTAH', 0.36, ABU], ['1. Beli 1 susu', 0.46], ['2. Kalau ada telur,', 0.42, JINGGA], ['    beli 6', 0.5, JINGGA]], { tebal: 0.2 }), S = Array.from({ length: 6 }, susu), T = sarang(), ya = centang(), A = papan(4.6, 1.15, [['Kalau ada telur, beli 6 ...', 0.36, '#ffffff'], ['6 apa?', 0.42, KUNING]], { warna: UNGU, tebal: 0.2 }), G = [label('telur?', 1.8, HIJAU, 0.46), label('susu?', 1.8, BIRU, 0.46)], b = kutu(), Q = tanya(); scene.add(orang, r, D, ...S, T, ya, A, ...G, b, Q);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), be = K.W(1, 'Beli'), ka = K.W(1, 'Kalau'), tl = K.W(2, 'telurnya') - 0.2, pr = K.W(3, 'Perintahnya') - 0.1, bn = K.W(3, 'Banyak') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > s1 && t < s2 ? 'jelas' : 'tunjuk', kejut: t > s2 && t < s3 ? 1 : 0 });
    const g = halus(maju(t, s2 - 0.3, 0.7)), h = halus(maju(t, s3 - 0.2, 0.6)); taruh(r, [campur(campur(3.6, 4.3, g), 3.9, h), 0, 0], 0.98 * hadir(t, K.mulai + 0.2), -0.25); r.userData.atur(t, { kiri: t > s2 && t < s3 ? 'jelas' : 'turun', kanan: t < s1 ? 'atas' : t > s3 ? 'jelas' : 'turun', lihat: [-0.6, 0], ucap: t > tl && t < s3, cemas: t > pr ? 1 : 0 });
    taruh(D, [0.1, 2.8 + goyang(t, 0, 0.03), 0], t < s2 ? hadir(t, be - 0.2, s2) : hadir(t, s3, pr)); taruh(Q, [1.25, 3.2 + goyang(t, 1, 0.09), 0], hadir(t, K.S(0) + 0.3, be - 0.2), Math.sin(t * 2) * 0.35);
    S.forEach((o, i) => { const a = s2 + 0.5 + i * 0.28; taruh(o, lompat([4.2, 2.0, 0.5], [-1.4 + (i % 3) * 1.25 , 1.1 + (i > 2 ? 1.85 : 0), 0.5], 1.2, halus(maju(t, a, 0.6))), 0.98 * hadir(t, a, s3)); o.userData.atur(t + i); });
    taruh(T, [4.3, 4.15, 0.2], 0.75 * hadir(t, tl, s3)); taruh(ya, [3.0, 4.3, 0.6], 0.5 * hadir(t, tl + 0.4, s3));
    taruh(A, [0.1, 3.5, 0.2], 1.0 * hadir(t, pr)); G.forEach((o, i) => { taruh(o, [i ? 1.3 : -1.1, 2.2 + goyang(t, i * 2, 0.08), 0.3], hadir(t, pr + 0.5 + i * 0.3)); }); if (t < s3) taruh(b, [-0.6, 2.4 + goyang(t), 0.4], 1.35 * hadir(t, K.S(0) - 0.2, be - 0.2)); else taruh(b, [0.1, 1.3, 1.0], 0.85 * hadir(t, bn)); b.userData.atur(t, { kabur: 0.4 });
    kamBiasa(c, t, K); O.gelembung('Siap, perintah diterima!', r, [0, 4.3, 0], hadir(t, K.W(0, 'Pertama'), s1 - 0.1));
    O.lencana('Sebab 1: perintah kurang jelas', LX, LY, hadir(t, K.W(0, 'komputer mengikuti') + 1.2, s1 - 0.1)); O.lencana('Kamu maunya 6 telur, kan?', LX, LY, hadir(t, ka + 1.2, s2 - 0.1)); O.lencana('Yang datang: 6 susu', LX, LY, hadir(t, s2 + 1, s3 - 0.1)); O.lencana('Perintah kurang jelas = bug', LX, LY, hadir(t, pr + 0.2));
  } };
}

// ---------- 3. kombinasi ----------
function kombinasi(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), Z = sakelar(), P = papanSakelar(), kn = kanvas(1100, 240, (x, w, h, s = '') => { kotakBulat(x, 0, 0, w, h, 40, TINTA); tulis(x, s, w / 2, 92, 128, KUNING); tulis(x, 'kemungkinan', w / 2, 192, 54, '#ffffff', 'center', 800); }), A = grup(kotak(4.7, 1.12, 0.16, TINTA, [0, 0, 0], 0.14), layar(4.6, 1.0, kn.tex, [0, 0, 0.09]));
  const H = ['#e2574c', '#1f9f78', '#ef8a1d', '#6b4fd0'].map((q) => ponsel('toko', { warna: q })), J = ['WiFi', '5G', '4G', 'putus'].map((s, i) => label(s, 1.15, [BIRU, HIJAU, JINGGA, MERAH][i], 0.34)), Q = papan(5.4, 1.5, [['Tes menunjukkan adanya bug,', 0.38, TINTA], ['bukan bukti bug sudah habis.', 0.38, MERAH]], { tebal: 0.18 }), G = kaca(), B = kawanan(4), ya = centang(), X = Array.from({ length: 3 }, () => tanya(1.4)); scene.add(orang, Z, P, A, ...H, ...J, Q, G, ...B, ya, ...X);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), sp = K.W(1, 'Sepuluh') - 0.1, sb = K.W(1, 'seribu') - 0.2, jt = K.W(2, 'Lebih') - 0.1, pd = K.W(2, 'Padahal') - 0.1, ad = K.W(3, 'adanya') - 0.5, cr = s3 + 0.1, hb = K.W(3, 'tapi') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > jt && t < pd ? 1 : 0, kanan: t < s1 ? 'pikir' : 'tunjuk' });
    X.forEach((o, i) => taruh(o, [-0.3 + i * 2.0, 2.8 + goyang(t, i * 2, 0.15), 0], 0.85 * hadir(t, K.S(0) + 0.2 + i * 0.25, s1 - 0.05), Math.sin(t * 2 + i) * 0.4));
    taruh(Z, [1.6, 3.5, 0.2], 1.35 * hadir(t, s1, sp)); Z.userData.atur(halus(0.5 + 1.6 * Math.sin((t - s1) * 3.4)));
    const n = t < s2 ? 10 : 20, c1 = t < pd; taruh(P, [1.65, 3.25, 0], 1.0 * hadir(t, sp, pd)); P.userData.isi({ n, d: Math.floor(t * 7) });
    const angka = t < sb ? '2' : t < s2 ? '1.024' : t < jt ? '...' : Math.round(1048576 * keluar(maju(t, jt, 0.9))).toLocaleString('id-ID'); kn.ulang(angka); taruh(A, [1.65, 1.2, 0.5], c1 ? hadir(t, K.W(1, 'dua') - 0.2, pd) * (t > sp && t < sb ? 0.001 : 1) * (t > sb ? 0.85 + 0.15 * hadir(t, sb) : 1) : 0);
    H.forEach((o, i) => { taruh(o, [-1.3 + i * 1.75, 2.75 + goyang(t, i), 0], 0.66 * hadir(t, pd + 0.2 + i * 0.22, s3)); o.userData.layar({ m: 'toko' }); }); J.forEach((o, i) => taruh(o, [-1.3 + i * 1.75, 0.98, 0.5], 1.1 * hadir(t, K.W(2, 'jaringan') - 0.2 + i * 0.18, s3)));
    taruh(Q, [1.65, 3.75, 0], 1.0 * hadir(t, ad)); const e = halus(maju(t, cr, 0.9)), l = halus(maju(t, hb, 0.6)); B.forEach((o, i) => { const y = i ? 1.1 : 1.65; taruh(o, [[0.2, 2.6, 3.7, 4.8][i], y + goyang(t, i, 0.08), 0.2], (i ? 0.72 * hadir(t, hb + 0.3 + i * 0.25) : 0.85 * hadir(t, cr - 0.1)) * 1); o.userData.atur(t + i, { cemas: i ? 0 : 1, kabur: i ? 0.3 : 0, lihat: [i ? 0 : -0.2, 0] }); });
    taruh(G, [0.2 + (1 - e) * -1.6, 1.8, 1.1], 1.05 * hadir(t, cr)); taruh(ya, [-1.35, 1.7, 0.8], 0.6 * hadir(t, ad + 0.9)); G.rotation.z = 0.1 * l;
    kamBiasa(c, t, K);
    O.lencana('Sebab 2: terlalu banyak', LX, LY, hadir(t, K.S(0) + 0.5, s1 - 0.1)); O.lencana('1 pengaturan', LX, LY, hadir(t, s1 + 0.1, sp)); O.lencana('10 pengaturan', LX, LY, hadir(t, sp + 0.1, s2 - 0.1)); O.lencana('20 pengaturan', LX, LY, hadir(t, s2 + 0.1, pd)); O.lencana('HP dan jaringan beda-beda', LX, LY, hadir(t, pd + 0.4, s3 - 0.1)); O.lencana('Edsger W. Dijkstra', LX, LY, hadir(t, K.W(3, 'Dijkstra') - 0.2), 'ilmuwan komputer dari Belanda');
  } };
}

// ---------- 4. sambung ----------
function sambung(K) {
  const scene = panggung({ atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' });
  const orang = tokoh(), N = TITIK.map(([s, , , w]) => halaman(s, w)), G = SISI.map(([a, b]) => batang([TITIK[a][1], TITIK[a][2], -0.25], [TITIK[b][1], TITIK[b][2], -0.25], '#7a6bd6')), B = kutu(), ya = centang(), X = silang(), F = halaman('Fitur baru', '#1f8fa3'), GF = batang([1.8, 2.85, -0.25], [1.8, 1.0, -0.25], '#7a6bd6'), U = kawanan(2), nyala = titik(6, KUNING); scene.add(orang, ...N, ...G, B, ya, X, F, GF, ...U, ...nyala);
  const s1 = K.S(1), s2 = K.S(2), eh = K.W(1, 'Eh') - 0.1, by = K.W(1, 'bayar') - 0.2, fx = K.W(1, 'memperbaiki') + 0.5, sb = K.W(2, 'tempat') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > eh && t < s2 ? 1 : 0, senyum: t > fx && t < eh }); const naik = halus(maju(t, s2 - 0.2, 0.6));
    const pos = (i) => [TITIK[i][1], TITIK[i][2] + goyang(t, i, 0.02), 0];
    N.forEach((o, i) => { taruh(o, pos(i), 0.95 * hadir(t, K.mulai + 0.3 + i * 0.12)); o.userData.atur(t + i, i === 1 ? hadir(t, K.S(1) - 0.3) * (1 - halus(maju(t, fx, 0.4))) : i === 3 ? halus(maju(t, by, 0.4)) * (1 - naik) : 0); });
    G.forEach((o, i) => { o.visible = t > K.S(0) + 0.2 + i * 0.1; }); nyala.forEach((o, i) => { const [a, b] = SISI[i], q = (t * 0.6 + i * 0.3) % 1; taruh(o, [...campur(pos(a), pos(b), q).slice(0, 2), -0.1], 1.6 * hadir(t, K.S(0) + 0.9)); });
    const l = halus(maju(t, eh - 0.1, 0.55)), m = halus(maju(t, eh + 0.5, 0.55)), awal = [TITIK[1][1] + 0.85, TITIK[1][2] + 0.85, 0.7], tg = [1.8, 3.9, 0.7], ak = [2.85, 4.1, 0.7]; taruh(B, m > 0 ? lompat(tg, ak, 0.5, m) : lompat(awal, tg, 0.7, l), 0.72 * hadir(t, s1 - 0.2, s2)); B.userData.atur(t, { kabur: l > 0 && m < 1 ? 1 : 0.2, lihat: [0.4, 0] });
    taruh(ya, [TITIK[1][1] - 0.85, TITIK[1][2] + 0.75, 0.6], 0.55 * hadir(t, fx, s2)); taruh(X, [TITIK[3][1] + 0.85, TITIK[3][2] - 0.6, 0.6], 0.6 * hadir(t, by + 0.1, s2));
    taruh(F, [1.8, 1.15, 0.1], 0.95 * hadir(t, s2 + 0.1)); F.userData.atur(t); GF.visible = t > s2 + 0.3; U.forEach((o, i) => { const q = halus(maju(t, sb + i * 0.3, 0.5)); taruh(o, [campur(1.8, [0.45, 3.1][i], q), 1.15, campur(-0.5, 0.5, q)], 0.5 * hadir(t, sb + i * 0.3)); o.userData.atur(t + i, { kabur: 0.4 }); });
    kamBiasa(c, t, K);
    O.lencana('Sebab 3: semuanya terhubung', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Promo beres, Bayar rusak', LX, LY, hadir(t, by, K.W(1, 'regresi') - 0.2)); O.lencana('Regresi', LX, LY, hadir(t, K.W(1, 'regresi') - 0.1, s2 - 0.1), 'yang tadinya jalan, jadi rusak lagi'); O.lencana('Kode baru, tempat sembunyi baru', LX, LY, hadir(t, sb));
  } };
}

// ---------- 5. mars ----------
function mars(K) {
  const scene = panggung({ atas: '#bccbfb', bawah: '#ebf0ff', tirai: '#92aaf5', lantai: '#d5defc' });
  const orang = tokoh(), P = planet(), W = wahana(), A = tokoh({ jaket: '#c2410c', rambut: '#20222b', rambut2: '#3a3d4a', kacamata: false, kumis: false }), B = tokoh({ jaket: '#1f9f78', kumis: false, panjang: true }), PA = papan(2.5, 1.35, [['100', 0.55, JINGGA], ['pound-force', 0.34]], { tebal: 0.16 }), PB = papan(2.5, 1.35, [['445', 0.55, HIJAU], ['newton', 0.34]], { tebal: 0.16 }), sama = papan(1.3, 1.3, [['≠', 0.9, '#ffffff']], { warna: MERAH, tebal: 0.3, r: 0.2 }), R = titik(26, HIJAU), M = titik(26, '#e2574c'), lr = label('rencana', 1.7, HIJAU, 0.36), ln = label('kenyataan', 2.0, MERAH, 0.36), asap = Array.from({ length: 8 }, (_, i) => bola(0.2 + (i % 3) * 0.08, new THREE.MeshStandardMaterial({ color: '#ffb27a', transparent: true, opacity: 0.8 }), [0, 0, 0], 14)), ck = papan(3.9, 2.7, [['PEMERIKSAAN', 0.42, BIRU], ['Mesin: aman', 0.38], ['Arah: aman', 0.38], ['Satuan: ???', 0.44, MERAH]], { tebal: 0.18 }), b = kutu(); scene.add(orang, P, W, A, B, PA, PB, sama, ...R, ...M, lr, ln, ...asap, ck, b);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), th = K.W(0, 'Tahun') - 0.1, ln2 = K.W(1, 'Tim lain') - 0.1, ang = K.W(1, 'Angkanya') - 0.1, hl = K.W(2, 'lalu hilang') - 0.1, sk = K.W(3, 'Jadi') - 0.1;
  const jalur = (u, d) => { const a = -2.0 + u * 6.9; return [a, 4.15 - d * 1.75 * halus(u * 1.35) - 0.5 * Math.sin(u * Math.PI) * (1 - d), 0.9]; };
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > hl && t < s3 ? 1 : 0 });
    const besar = t < s1, z = halus(maju(t, s3 - 0.1, 0.1)); taruh(P, besar ? [4.0, 2.05, -0.3] : [3.2, 1.45, -0.6], (besar ? 1.45 : 1.2) * (besar ? hadir(t, K.mulai + 0.2, s1) : hadir(t, s2 - 0.1, s3))); P.userData.atur(t, t > hl ? 1 : 0, [-0.4, t > s2 ? 0.4 : 0]);
    const u = halus(maju(t, s2 + 0.2, Math.max(1, hl - s2 + 0.1))) * 0.66; if (besar) taruh(W, campur([-3.4, 4.6, 0.8], [-0.7, 3.5, 0.8], keluar(maju(t, th, 2.6))), 0.95 * hadir(t, th, s1)); else taruh(W, jalur(u, 1), 0.6 * hadir(t, s2 - 0.1, hl + 0.7)); W.rotation.z = besar ? 0.15 + goyang(t) : -0.25 + goyang(t, 0, 0.1); W.userData.atur(t, !besar && u > 0.35 ? 1 : 0);
    R.forEach((o, i) => taruh(o, jalur(i / 25, 0), t > s2 + 0.1 + i * 0.03 ? hadir(t, s2, s3) : 0)); M.forEach((o, i) => { const q = i / 25; taruh(o, jalur(q, 1), q < u ? hadir(t, s2, s3) : 0); }); taruh(lr, [2.6, 4.45, 1.0], hadir(t, s2 + 0.6, s3)); taruh(ln, [0.3, 2.45, 1.0], hadir(t, s2 + 1.3, s3));
    asap.forEach((o, i) => { const q = jepit((t - hl - 0.2 - i * 0.05) / 1.1), p = jalur(0.66, 1); taruh(o, [p[0] + Math.cos(i * 2.4) * q * 0.9, p[1] + Math.sin(i * 2.4) * q * 0.7, 1.1], t < s3 ? 1.4 * Math.sin(q * Math.PI) : 0); });
    const a = hadir(t, s1, s2 - 0.05), bb = hadir(t, ln2, s2 - 0.05); taruh(A, [-0.5, 0.45, 0], 0.66 * a, 0.15); A.userData.atur(t, { kanan: 'atas', senyum: true }); taruh(B, [3.8, 0.45, 0], 0.66 * bb, -0.15); B.userData.atur(t, { kiri: 'atas', senyum: true }); taruh(PA, [-0.5, 4.15, 0.2], a); taruh(PB, [3.8, 4.15, 0.2], bb); taruh(sama, [1.65, 2.9, 0.4], 1.0 * hadir(t, ang, s2 - 0.05), Math.sin(t * 2) * 0.2);
    taruh(ck, [1.5, 2.8, 0], 1.1 * hadir(t, s3)); taruh(b, [3.65, 1.7 + goyang(t), 0.7], 0.95 * hadir(t, K.W(3, 'tidak') - 0.1) * (z || 1)); b.userData.atur(t, { kabur: 0.3 });
    kamBiasa(c, t, K);
    O.lencana('Mars Climate Orbiter, 1999', LX, LY, hadir(t, th + 0.4, s1 - 0.1)); O.lencana('Gaya yang sama, angkanya beda', LX, LY, hadir(t, ln2 + 0.6, ang), 'angka contoh'); O.lencana('Lupa dikonversi!', LX, LY, hadir(t, ang, s2 - 0.1)); O.lencana('Terlalu dekat, lalu hilang', LX, LY, hadir(t, hl, s3 - 0.1)); O.lencana('Lolos dari pemeriksaan', LX, LY, hadir(t, s3 + 0.3, sk)); O.lencana('Sekelas NASA pun bisa kena', LX, LY, hadir(t, sk + 0.1));
  } };
}

// ---------- 6. rilis ----------
function rilis(K) {
  const scene = panggung({ atas: '#ffd9a8', bawah: '#fff3e2', tirai: '#f7b567', lantai: '#fbe3c4' });
  const orang = tokoh(), H = ponsel('toko'), b = kutu(), Q = tanya(), kr = ['Uang hilang', 'Data bocor', 'Tombol macet', 'Ikon miring'].map((s) => kartu(s)), an = [label('SEKARANG', 2.0, MERAH, 0.38), label('ANTRE', 1.5, ABU, 0.38)], lp = ['Langkah kejadiannya', 'Tangkapan layar', 'Versi aplikasi'].map((s) => kartu(s, 5.0, 1.0)), jl = papan(3.6, 1.0, [['LAPORAN BUG', 0.42, '#ffffff']], { warna: UNGU, tebal: 0.16 }), ya = centang(), kb = kawanan(3), kj = papan(3.4, 2.1, [['Rilis kalau', 0.4], ['sudah sempurna', 0.4], ['tahun 3026?', 0.46, MERAH]], { tebal: 0.18 }); scene.add(orang, H, b, Q, ...kr, ...an, ...lp, jl, ya, ...kb, kj);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), ml = K.W(1, 'Jadi') - 0.1, ik = K.W(2, 'Ikon') - 0.1, wl = [K.W(3, 'langkahnya'), K.W(3, 'tangkapan'), K.W(3, 'versi')].map((v) => v - 0.3), up = K.W(4, 'update'), bs = K.W(4, 'sudah') - 0.2;
  const acakY = [2, 0, 3, 1];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t < s1 ? 'pikir' : 'tunjuk', senyum: t > s3 });
    const a = t < s1 ? hadir(t, K.mulai + 0.2, s1) : t > s4 - 0.1 ? hadir(t, s4) : 0; taruh(H, [t < s1 ? 0.6 : 1.2, 2.6 + goyang(t, 0, 0.03), 0], a, 0.08); H.userData.layar(t > s4 - 0.1 && t < up + 0.4 ? { m: 'update' } : { m: 'toko', miring: t < s1 ? 1 : 0 });
    if (t < s1) taruh(b, [2.4, 1.5, 0.6], hadir(t, K.S(0) + 0.3, s1)); else taruh(b, [1.6, 1.95 + goyang(t), 0.5], 1.3 * hadir(t, s3 + 0.1, wl[0] + 0.1)); b.userData.atur(t, { lihat: [-0.4, 0] }); taruh(Q, [4.1, 3.1 + goyang(t, 1, 0.1), 0], 0.95 * hadir(t, K.W(0, 'kenapa') - 0.1, s1), Math.sin(t * 2) * 0.35);
    taruh(kj, [1.6, 2.9, 0], 1.25 * hadir(t, s1, ml + 0.35), -0.05); const u = halus(maju(t, s2 - 0.5, 0.7));
    kr.forEach((o, i) => { taruh(o, [1.2 + goyang(t, i, 0.03), campur(4.1 - acakY[i] * 1.0, 4.1 - i * 1.0, u), 0.2 + 0.4 * Math.sin(u * Math.PI) * (i % 2)], 1.0 * hadir(t, ml + 0.25 + i * 0.12, s3)); const m = i < 2 ? t > s2 + i * 0.9 : t > ik; o.userData.isi(m ? [i < 2 ? '!' : '…', i < 2 ? '#e2574c' : '#8a96b8'] : ['?', '#c5cde0']); });
    taruh(an[0], [4.2, 3.6, 0.4], hadir(t, K.W(2, 'perbaiki') - 0.1, s3)); taruh(an[1], [4.0, 1.6, 0.4], hadir(t, K.W(2, 'antre') - 0.4, s3));
    taruh(jl, [1.6, 4.3, 0], hadir(t, s3, s4)); lp.forEach((o, i) => { taruh(o, [1.6, 3.2 - i * 1.12, 0.2], hadir(t, wl[i], s4)); o.userData.isi([['1', BIRU], ['2', HIJAU], ['3', JINGGA]][i]); });
    kb.forEach((o, i) => { const q = halus(maju(t, bs + i * 0.2, 0.9)); taruh(o, lompat([[3.1, 4.3, 3.7][i], [1.3, 1.6, 3.0][i], 0.6], [7.5, 1.2 + i, 0.6], 0.8, q), 0.8 * hadir(t, s4 + 0.3 + i * 0.15)); o.userData.atur(t + i, { kabur: q > 0 ? 1 : 0.2, cemas: t > up + 0.4 ? 1 : 0 }); }); taruh(ya, [3.7, 2.7, 0.6], 1.5 * hadir(t, bs + 1.0));
    kamBiasa(c, t, K);
    O.lencana('Kok berani rilis?', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Tidak akan pernah keluar', LX, LY, hadir(t, s1 + 1, ml)); O.lencana('Pilih yang paling gawat dulu', LX, LY, hadir(t, ml + 0.2, s3 - 0.1)); O.lencana('Bantu dengan laporan yang jelas', LX, LY, hadir(t, s3 + 0.2, s4 - 0.1)); O.lencana('Rajin update aplikasi', LX, LY, hadir(t, s4 + 0.2));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffb9b0', bawah: '#ffeeea', tirai: '#f79488', lantai: '#fbd8d2' });
  const orang = tokoh(), L = [['1. Perintah bisa keliru', JINGGA], ['2. Kemungkinan terlalu banyak', HIJAU], ['3. Semuanya terhubung', UNGU]].map(([s, w]) => label(s, 5.8, w, 0.46)), G = kaca(), b = kutu(), ya = centang(), B = kawanan(5), Q = [['tombol kabur?', BIRU], ['foto terbalik?', JINGGA], ['saldo minus?', MERAH]].map(([s, w]) => label(s, 3.7, w, 0.48)); scene.add(orang, ...L, G, b, ya, ...B, ...Q);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), w = ['perintahnya', 'kemungkinannya', 'semuanya'].map((q) => K.W(0, q) - 0.1), ck = K.W(1, 'tapi') - 0.1, pb = K.W(1, 'memperbaikinya') - 0.1, akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1; taruh(orang, [campur(-4.15, -3.6, halus(maju(t, akhir - 0.2, 0.5))), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.7, 0], senyum: true });
    L.forEach((o, i) => taruh(o, [1.6, 4.0 - i * 1.2 + goyang(t, i, 0.02), 0], hadir(t, w[i], s1)));
    const q = halus(maju(t, ck, 1.0)); taruh(b, t < s1 ? [1.6, 2.4 + goyang(t), 0.2] : [3.0, 2.3 + goyang(t), 0.2], 1.7 * (t < s1 ? hadir(t, K.mulai + 0.2, w[0] + 0.1) : hadir(t, s1, pb + 0.2))); b.userData.atur(t, { cemas: t > ck + 0.6 ? 1 : 0, lihat: [-0.3, 0] }); taruh(G, [campur(0.0, 2.9, q) + Math.sin(t * 2) * 0.1, 2.6, 1.2], 1.6 * hadir(t, s1 + 0.2, s2)); taruh(ya, [2.8, 2.6, 0.9], 1.4 * hadir(t, pb + 0.3, s2));
    Q.forEach((o, i) => { taruh(o, [[0.4, 2.2, 0.7][i], 4.0 - i * 1.2 + goyang(t, i, 0.06), 0.4], hadir(t, s2 + 0.3 + i * 0.6, s3)); o.rotation.z = goyang(t, i, 0.03); });
    B.forEach((o, i) => { taruh(o, [-1.2 + i * 1.36, 1.2 + Math.abs(Math.sin(t * 5 + i)) * 0.3, 0.6], 0.9 * hadir(t, s3 + i * 0.08)); o.userData.atur(t + i, {}); });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Tiga sebab bug selalu ada', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Cepat ditemukan, cepat diperbaiki', LX, LY, hadir(t, ck, s2 - 0.1)); O.lencana('Bug paling aneh versi kamu?', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#8f1f2b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#ffb9b0', bawah: '#fff2ef', tirai: '#f79488', lantai: '#fbd8d2' });
  const orang = tokoh(), H = ponsel(), B = kawanan(4); scene.add(orang, H, ...B);
  taruh(orang, [-4.05, -0.98, 0.4], 1.05, 0.2); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(H, [1.0, 1.0, 0], 0.82, 0.06); H.userData.layar({ m: 'toko', miring: 1 }); [[-0.65, 0.72, 1.0], [2.5, 0.66, 0.95], [3.05, 1.9, 0.55], [4.25, 0.95, 1.25]].forEach(([x, y, s], i) => { taruh(B[i], [x, y, 0.8], s); B[i].userData.atur(0.9 + i * 0.7, { lihat: [-0.3, 0] }); });
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['BUG LAGI,', 'BUG LAGI!'], 'KOK TIDAK HABIS-HABIS?'); } };
}

export const BAB = { pembuka, serangga, patuh, kombinasi, sambung, mars, rilis, penutup };
export const WARNA_BAB = { pembuka: ['#ffb9b0', '#8f1f2b'], serangga: ['#a9d3f5', '#134a7c'], patuh: ['#ffdf8f', '#7a4a00'], kombinasi: ['#a4ecbf', '#14603a'], sambung: ['#c9c0fb', '#43259b'], mars: ['#bccbfb', '#2b3c9b'], rilis: ['#ffd9a8', '#8a3d00'], penutup: ['#ffb9b0', '#8f1f2b'] };
