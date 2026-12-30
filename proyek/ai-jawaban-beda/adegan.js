// Sembilan bab "Kenapa AI bisa menjawab beda untuk pertanyaan yang sama?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, acak, bola, campur, centang, cincin, grup, hadir, halus, jepit, kanvas, keluar, kotak, kotakBulat, kunci, layar,
  maju, panggung, papan, pipa, server, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b4fd0', KUNING = '#ffcf3f', ABU = '#5b6785', JINGGA = '#d9661f', TOSKA = '#167d86';
const LX = 1130, LY = 72;
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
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
const pesan = (teks, dariAI, w = 3.3, u = 0.32) => grup(papan(w, 0.66, [[teks, u, dariAI ? '#134a7c' : '#ffffff']], { warna: dariAI ? '#d9e8ff' : '#d9661f', tebal: 0.22, r: 0.16 }), kotak(0.2, 0.2, 0.18, dariAI ? '#d9e8ff' : '#d9661f', [dariAI ? -w / 2 + 0.25 : w / 2 - 0.25, -0.34, 0], 0.05));
const lebarKata = (q, u) => q.length * u * 0.58 + 0.42;
const balok = (q, warna = '#ffffff', u = 0.46, tinta = TINTA) => papan(lebarKata(q, u), u * 1.85, [[q, u, tinta]], { warna, tebal: 0.3 });
const kaca = () => { const g = grup(cincin(0.6, 0.11, TINTA, [0, 0, 0]), taruh(kotak(0.2, 0.9, 0.2, '#e2574c', [0, 0, 0], 0.08), [0.66, -0.72, 0])); g.children[1].rotation.z = 0.76; return g; };
const LATAR = { ungu: { atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' }, calon: { atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' }, roda: { atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' }, jalan: { atas: '#a4ecbf', bawah: '#e6faee', tirai: '#79d79d', lantai: '#c8f0d7' }, suhu: { atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f8a27c', lantai: '#fbdccb' }, nol: { atas: '#9fe3e6', bawah: '#e4f8f9', tirai: '#74cfd3', lantai: '#c5ecee' }, sengaja: { atas: '#ffb9d2', bawah: '#ffeaf2', tirai: '#f795b8', lantai: '#fbd5e2' }, pakai: { atas: '#d3ec9a', bawah: '#f4fadf', tirai: '#b8d973', lantai: '#e3f0c0' } };

// ---------- properti episode ini ----------
const MINUM = [['kopi', 0.5, '#8a5a2b'], ['teh', 0.25, '#2fa66f'], ['susu', 0.15, '#5f8fe0'], ['jamu', 0.1, '#e8912a']];
const NAMA = [['Mochi', 0.4, '#e86f9d'], ['Oyen', 0.3, '#e8912a'], ['Kumis', 0.18, '#6b4fd0'], ['Tahu', 0.12, '#167d86']];
/** Peluang setelah suhu: pangkat 1/suhu lalu dinormalkan, sama seperti softmax bersuhu. */
const bersuhu = (isi, s) => { const p = isi.map(([, v]) => v ** (1 / s)), j = p.reduce((a, c) => a + c, 0); return p.map((v) => v / j); };
/** Roda undian berwajah. putaran = [[mulai, lama, pemenang], ...]; suhu mengubah lebar potongan. */
function roda(isi) {
  const g = grup(), R = 1.6, piring = tabung(R + 0.1, R + 0.1, 0.24, '#ffffff', [0, 0, 0], 64), m = wajah(0.17, 0.08, 0.42, 0.04, TINTA), putar = grup();
  piring.rotation.x = Math.PI / 2;
  const k = kanvas(800, 800, (x, a, b, s) => {
    const p = bersuhu(isi, s ?? 1); let w = 0;
    p.forEach((v, i) => {
      x.save(); x.translate(a / 2, b / 2); x.rotate(-Math.PI / 2 + w * Math.PI * 2); x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, a / 2 - 4, 0, v * Math.PI * 2); x.fillStyle = isi[i][2]; x.fill(); if (v < 0.995) { x.lineWidth = 8; x.strokeStyle = '#ffffff'; x.closePath(); x.stroke(); } x.restore();
      if (v > 0.035) { x.save(); x.translate(a / 2, b / 2); x.rotate((w + v / 2) * Math.PI * 2); tulis(x, isi[i][0], 0, -a * 0.345, Math.min(104, 46 + v * 210), '#ffffff', 'center', 900, Math.min(400, 2 * Math.PI * a * 0.33 * v * 0.86)); x.restore(); }
      w += v;
    });
  });
  putar.add(piring, layar(2 * R, 2 * R, k.tex, [0, 0, 0.13]));
  const jarum = grup(tabung(0.24, 0.01, 0.5, MERAH, [0, 0, 0], 20), bola(0.13, '#ffffff', [0, 0.16, 0.16], 14)); jarum.position.set(0, R + 0.16, 0.24);
  const kaki = [-1, 1].map((s) => { const o = kotak(0.22, 2.6, 0.22, '#2a3963', [s * 0.72, -1.35, -0.3], 0.06); o.rotation.z = s * 0.42; return o; }), pusat = tabung(0.48, 0.48, 0.24, '#fff4d6', [0, 0, 0.26], 40); pusat.rotation.x = Math.PI / 2;
  g.add(...kaki, putar, pusat, m, jarum);
  g.userData.atur = (t, { putaran = [], suhu = 1, lihat = [0, 0], cemas = 0 } = {}) => {
    const s = Math.round(suhu * 50) / 50, p = bersuhu(isi, s); k.ulang(s);
    const arah = (i) => (p.slice(0, i).reduce((a, c) => a + c, 0) + p[i] / 2 + (acak(i + 5) - 0.5) * p[i] * 0.4) * Math.PI * 2;
    let z = arah(0), gerak = 0;
    for (const [a, d, i] of putaran) { if (t <= a) break; let tuju = arah(i); while (tuju > z - Math.PI * 7) tuju -= Math.PI * 2; const q = maju(t, a, d); z = campur(z, tuju, keluar(q)); if (q < 1) gerak = 1 - q; }
    putar.rotation.z = z; jarum.rotation.z = gerak > 0.05 ? Math.sin(t * 34) * 0.16 * gerak : 0; m.userData.atur(t, gerak ? [Math.sin(t * 7) * 0.5, 0.3] : lihat, cemas);
  };
  g.userData.atur(0); return g;
}
/** Diagram batang peluang. isi = [[kata, nilai, warna]]; keadaan: [jumlah baris, tumbuh 0..1, nilai pengganti?]. */
const peluang = (judul, isi, { w = 4.6, angka = true, kaki = 'Angka contoh', persen = 0 } = {}) => papanUbah(w, 1.1 + isi.length * 0.68, (x, a, b, [n, k, v]) => {
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); tulis(x, judul, a / 2, 62, 58, TINTA, 'center', 900, a - 60); const N = v ?? isi.map((q) => q[1]), maks = Math.max(...N);
  isi.forEach(([q, , c], i) => { if (i >= n) return; const y = 118 + i * 136, L = a - 440; tulis(x, q, 46, y + 54, 66, TINTA, 'left', 900, 200); kotakBulat(x, 260, y + 12, L, 84, 20, '#eef2fb'); kotakBulat(x, 260, y + 12, Math.max(16, (L * N[i] * k) / maks), 84, 18, c); if (angka && k > 0) tulis(x, (N[i] * 100 * (k > 0.97 ? 1 : k)).toFixed(persen).replace('.', ',') + '%', a - 34, y + 54, 58, c, 'right', 900, 140); });
  tulis(x, kaki, a / 2, b - 34, 34, ABU, 'center', 700, a - 60);
}, [isi.length, 0]);
function kucing(warna = '#f2a24a', belang = '#d97c22') {
  const g = grup(), kepala = grup(), m = wajah(0.27, 0.12, 0.66, 0.04, TINTA);
  const telinga = [-1, 1].map((s) => { const o = tabung(0.01, 0.26, 0.46, warna, [s * 0.42, 0.62, 0], 4); o.rotation.z = -s * 0.28; return o; });
  kepala.add(kotak(1.5, 1.2, 1.15, warna, [0, 0, 0], 0.42), ...telinga, m, bola(0.08, '#e86f9d', [0, -0.06, 0.62], 12), ...[-0.22, 0, 0.22].map((x) => kotak(0.09, 0.26, 0.06, belang, [x, 0.42, 0.55], 0.03)), ...[-1, 1].flatMap((s) => [0.02, -0.14].map((y) => kotak(0.42, 0.025, 0.03, '#ffffff', [s * 0.78, y - 0.1, 0.5], 0.01))));
  kepala.position.y = 1.62; const ekor = grup(pipa([[0, 0, 0], [0.45, 0.1, 0], [0.75, 0.55, 0], [0.62, 1.05, 0]], 0.12, belang, 30)); ekor.position.set(0.45, 0.35, -0.2);
  g.add(kotak(1.15, 1.2, 1.0, warna, [0, 0.62, 0], 0.42), kotak(0.66, 0.7, 0.1, '#fff0d8', [0, 0.6, 0.48], 0.2), ...[-0.28, 0.28].map((x) => bola(0.2, '#fff0d8', [x, 0.16, 0.5], 14)), ekor, kepala);
  g.userData.atur = (t, lihat = [0, 0], cemas = 0) => { m.userData.atur(t, lihat, cemas); kepala.rotation.z = Math.sin(t * 1.6) * 0.06; ekor.rotation.z = Math.sin(t * 2.6) * 0.18; }; g.userData.atur(0); return g;
}
/** Termometer berwajah: k 0..1 tinggi cairan. */
function termometer() {
  const isi = new THREE.MeshStandardMaterial({ color: '#4a90e2', roughness: 0.4 }), d = new THREE.Color('#4a90e2'), p = new THREE.Color('#e2362c'), air = tabung(0.17, 0.17, 1, isi, [0, 0, 0.16], 24), bul = bola(0.6, isi, [0, 0.62, 0]), m = wajah(0.2, 0.1, 0.57, 0.66, '#ffffff');
  const g = grup(kotak(0.72, 3.1, 0.3, '#ffffff', [0, 2.35, 0], 0.3), air, bul, m, ...[0, 1, 2, 3, 4].map((i) => kotak(0.16, 0.05, 0.04, GRIS, [0.25, 1.5 + i * 0.5, 0.16], 0.01)));
  g.userData.atur = (t, k) => { const h = 0.2 + k * 2.3; air.scale.y = h; air.position.y = 1.1 + h / 2; isi.color.copy(d).lerp(p, k); m.userData.atur(t, [-0.4, 0.2], k > 0.8 ? 1 : 0); }; g.userData.atur(0, 0.4); return g;
}
const GRIS = '#c3cbdd';
/** Jalur melengkung yang tumbuh dari kiri ke kanan. */
function jalur(titik, warna, r = 0.09) { const o = pipa(titik, r, warna, 60), n = o.geometry.index.count; o.userData.tumbuh = (k) => { o.visible = k > 0.01; o.geometry.setDrawRange(0, Math.floor((n * jepit(k)) / 60) * 60); }; o.userData.kurva = new THREE.CatmullRomCurve3(titik.map((p) => new THREE.Vector3(...p))); return o; }
/** Lembar tulisan yang diketik baris demi baris. keadaan: jumlah huruf. */
const ketikan = (judul, baris, warna, w = 4.4, u = 60) => papanUbah(w, 1.0 + baris.length * 0.5, (x, a, b, n) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); kotakBulat(x, 0, 0, a, 130, 20, warna); tulis(x, judul, a / 2, 70, 66, '#ffffff', 'center', 900, a - 40); let s = n; baris.forEach((q, i) => { if (s > 0) tulis(x, q.slice(0, s), 44, 194 + i * 98, u, TINTA, 'left', 800, a - 80); s -= q.length; }); }, 0);

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung(LATAR.ungu);
  const orang = tokoh(), B = ai(), C = kucing(), T1 = pesan('Kasih nama untuk kucingku', 0, 4.4, 0.32), J = [pesan('Mochi', 1, 2.1, 0.44), pesan('Oyen', 1, 2.1, 0.44)], R = roda(NAMA), ty = label('?', 0.8, MERAH, 0.5);
  scene.add(orang, B, C, T1, ...J, R, ty);
  const s1 = K.S(1), s2 = K.S(2), j1 = K.W(0, 'Mochi') - 0.1, j2 = K.W(1, 'Oyen') - 0.1, lho = K.W(1, 'Lho') - 0.1, und = K.W(2, 'Ada') - 0.1, judul = K.E(2) + 0.1;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul - 0.2, 0.5)), z = halus(maju(t, und - 0.1, 0.5));
    taruh(orang, [-4.3, 0, 0.6], 0.92, 0.12); orang.userData.atur(t, { kiri: t > lho && t < s2 ? 'atas' : 'turun', kanan: t > lho && t < s2 ? 'atas' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t > lho && t < s2 ? 1 : 0, senyum: t > judul });
    taruh(C, [-1.35, 0.35, 0.7], campur(1.05, 0.75, j) * hadir(t, 0.15)); C.userData.atur(t, [0.5, 0.2], t > lho && t < s2 ? 1 : 0);
    taruh(T1, [-0.4, 4.45 + goyang(t), 0.3], hadir(t, 0.4, s1 - 0.1) + hadir(t, s1 + 0.1, und));
    taruh(J[0], [1.35, 3.4 + goyang(t, 1), 0.4], hadir(t, j1, s1 + 0.2)); taruh(J[1], [1.35, 3.4 + goyang(t, 1), 0.4], hadir(t, j2, und)); taruh(ty, [-0.2, 3.4 + goyang(t, 2), 0.4], hadir(t, lho, und));
    taruh(B, [campur(3.7, 4.55, z), 0, 0], campur(campur(1, 0.72, z), 0.62, j) * hadir(t, 0.25), -0.25); B.userData.atur(t, { kiri: 'jelas', kanan: t > und ? 'atas' : 'turun', lihat: [-0.6, 0.1], ucap: (t > j1 && t < s1) || (t > j2 && t < lho) });
    taruh(R, [campur(1.6, 1.75, j), campur(2.45, 1.45, j), 0.2], campur(1, 0.62, j) * hadir(t, und)); R.userData.atur(t, { putaran: [[und + 0.4, 2.8, 1], [judul + 0.5, 2.5, 0]] });
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]));
    O.lencana('Pertanyaan yang sama', LX, LY, hadir(t, s1 + 0.4, j2 - 0.1)); O.lencana('Jawabannya berubah!', LX, LY, hadir(t, j2, s2 - 0.1)); O.lencana('Ada undian di dalamnya', LX, LY, hadir(t, und, judul - 0.1));
    if (t > judul) O.judulBesar(['Kenapa jawaban AI', 'bisa berubah?'], 'PADAHAL PERTANYAANNYA SAMA', 1190, 300, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. calon ----------
function calon(K) {
  const scene = panggung(LATAR.calon);
  const orang = tokoh(), B = ai(), W1 = ['Setiap', 'pagi,', 'aku', 'minum'].map((q) => balok(q, '#ffffff', 0.42)), kos = balok('...?', KUNING, 0.42), P = peluang('Calon kata berikutnya', MINUM), bs = label('paling besar', 2.3, '#8a5a2b', 0.32), kc = label('paling kecil', 2.3, '#b86a10', 0.32), sama = label('daftarnya hampir sama', 4.2, HIJAU, 0.36), apa = label('Apa yang berubah?', 4.2, MERAH, 0.42);
  scene.add(orang, B, ...W1, kos, P, bs, kc, sama, apa);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), hi = K.W(0, 'menghitung') - 0.1, w = ['Setiap', 'pagi', 'aku', 'minum'].map((q) => K.W(1, q) - 0.1), cl = ['kopi', 'teh', 'susu', 'jamu'].map((q) => K.W(1, q) - 0.1), kb = K.W(2, 'kopi') - 0.1, jk = K.W(2, 'jamu') - 0.1, dp = K.W(3, 'daftar') - 0.1, ap = K.W(3, 'Lalu') - 0.1, px = [-1.35, 0.35, 1.72, 3.1];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > ap ? 'pikir' : 'tunjuk' });
    const g = halus(maju(t, s1 - 0.2, 0.5)); taruh(B, [campur(3.0, 4.7, g), 0, campur(0, 0.4, g)], campur(1, 0.62, g) * hadir(t, K.mulai + 0.1), -0.25); B.userData.atur(t, { kiri: t < s1 ? 'tulis' : 'jelas', kanan: t < s1 ? 'tulis' : 'turun', lihat: [-0.6, 0.3] });
    // potongan kata keluar satu per satu di bab pertama
    W1.forEach((o, i) => { const a = K.S(0) + 0.25 + i * 0.55; if (t < s1 - 0.25) taruh(o, [-1.5 + (i % 2) * 1.75, 3.9 - Math.floor(i / 2) * 1.05 + goyang(t, i), 0.3], hadir(t, a, s1 - 0.25)); else taruh(o, [px[i], 4.42 + goyang(t, i, 0.03), 0.3], 0.92 * hadir(t, w[i])); });
    taruh(kos, [t < s1 - 0.25 ? -0.6 : 4.45, (t < s1 - 0.25 ? 1.75 : 4.42) + goyang(t, 4, 0.03), 0.3], t < s1 - 0.25 ? 1.15 * hadir(t, hi, s1 - 0.25) : 0.92 * hadir(t, w[3] + 0.4));
    const n = cl.filter((q) => t > q).length; taruh(P, [1.0, 2.2 + goyang(t, 0, 0.02), 0], 0.9 * hadir(t, cl[0] - 0.5)); P.userData.layar([n, +halus(maju(t, s2 - 0.1, 1.0)).toFixed(2)]);
    taruh(bs, [4.25, 3.05, 0.6], hadir(t, kb, s3)); taruh(kc, [4.25, 1.25, 0.9], hadir(t, jk, s3)); taruh(sama, [1.0, 0.8, 0.7], 0.9 * hadir(t, dp, ap)); taruh(apa, [1.0, 0.8, 0.7], 0.9 * hadir(t, ap));
    kamBiasa(c, t, K);
    O.lencana('Sepotong demi sepotong', LX, LY, hadir(t, K.S(0) + 0.2, s1 - 0.1)); O.lencana('Apa kata berikutnya?', LX, LY, hadir(t, w[3] + 0.4, s2 - 0.1)); O.lencana('Tiap calon punya peluang', LX, LY, hadir(t, s2, s3 - 0.1)); O.lencana('Pertanyaan sama persis', LX, LY, hadir(t, s3 + 0.1));
  } };
}

// ---------- 2. roda ----------
function undian(K) {
  const scene = panggung(LATAR.roda);
  const orang = tokoh(), B = ai(), R = roda(MINUM), P = peluang('Peluang', MINUM, { w: 3.3 }), H = ['kopi', 'kopi', 'teh'].map((q, i) => balok(q, i < 2 ? '#8a5a2b' : '#2fa66f', 0.5, '#ffffff')), sm = label('sampling = mengundi', 4.0, UNGU, 0.4), sn = balok('sandal', '#e2574c', 0.5, '#ffffff'), X = silang(), kl = label('peluang hampir nol', 3.2, MERAH, 0.34), sol = grup(kotak(0.75, 0.16, 1.6, '#3f6fc4', [0, 0, 0], 0.08), cincin(0.32, 0.07, '#ffcf3f', [0, 0.06, -0.15], Math.PI));
  scene.add(orang, B, R, P, ...H, sm, sn, X, kl, sol);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), rd = K.W(0, 'Bayangkan') - 0.1, mk = K.W(0, 'Makin') - 0.1, h = [K.W(1, 'Kopi') - 0.1, K.W(1, 'kopi lagi') - 0.1, K.W(1, 'teh') - 0.1], pt = [s1, h[0] + 0.25, K.W(1, 'sekali') - 0.2], sd = K.W(3, 'sandal') - 0.6, hm = K.W(3, 'hampir') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > h[2] && t < s2 ? 1 : 0, kiri: t > h[2] && t < s2 ? 'atas' : 'turun', senyum: true });
    const awal = halus(maju(t, s1 - 0.4, 0.5)); taruh(R, [campur(0.1, 0.4, awal), 2.55, 0.2], 1.12 * hadir(t, rd)); R.userData.atur(t, { putaran: [[pt[0], h[0] - pt[0], 0], [pt[1], h[1] - pt[1], 0], [pt[2], h[2] - pt[2], 1], [s2 + 0.2, 2.6, 2]], lihat: [-0.3, 0] });
    taruh(P, [3.85, 2.75 + goyang(t, 0, 0.03), 0], 0.95 * hadir(t, mk - 0.2, s1)); P.userData.layar([4, 1]);
    H.forEach((o, i) => taruh(o, [3.7, 4.2 - i * 1.15 + goyang(t, i), 0.3], (i === 2 ? 1.25 : 1.05) * hadir(t, h[i], s2)));
    taruh(B, [3.9, 0, 0.1], 0.92 * (t < rd ? hadir(t, K.mulai + 0.1, mk - 0.3) : hadir(t, s2, s3)), -0.3); B.userData.atur(t, { kiri: 'samping', kanan: 'atas', lihat: [-0.6, 0.2] });
    taruh(sm, [0.4, 0.98, 1.6], 0.92 * hadir(t, K.W(2, 'sampling') - 0.2, s3));
    taruh(sn, [3.9, 4.1 + goyang(t), 0.3], 1.1 * hadir(t, sd)); taruh(sol, [3.9, 2.75 + goyang(t, 1), 0.3], 1.05 * hadir(t, sd + 0.15)); sol.rotation.set(0.9, 0.5, 0); taruh(X, [3.9, 2.75, 1.0], 0.9 * hadir(t, hm)); taruh(kl, [3.8, 1.35, 0.6], 0.9 * hadir(t, hm + 0.2));
    kamBiasa(c, t, K);
    O.lencana('Lebar potongan = peluang', LX, LY, hadir(t, mk, s1 - 0.1)); O.lencana('Putar!', LX, LY, hadir(t, s1, h[2] - 0.1)); O.lencana('Sesekali, teh menang', LX, LY, hadir(t, h[2], s2 - 0.1)); O.lencana('Namanya sampling', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Bukan asal acak', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 3. jalan ----------
function jalan(K) {
  const scene = panggung(LATAR.jalan);
  const orang = tokoh(), B = ai(), W1 = ['aku', 'minum'].map((q) => balok(q, '#ffffff', 0.44)), kp = balok('kopi', '#8a5a2b', 0.44, '#ffffff'), th = balok('teh', '#2fa66f', 0.44, '#ffffff'), A = [['warung', '#f3d9b8'], ['begadang', '#f3d9b8']].map(([q, w]) => balok(q, w, 0.42)), D = [['kebun', '#cdf0d8'], ['sore santai', '#cdf0d8']].map(([q, w]) => balok(q, w, 0.42));
  const J0 = jalur([[-1.7, 2.85, 0], [-0.9, 2.85, 0], [-0.1, 2.85, 0]], '#7a86a8'), JA = [jalur([[-0.1, 2.85, 0], [0.5, 3.2, 0], [0.8, 3.95, 0], [1.7, 4.15, 0]], '#8a5a2b'), jalur([[1.7, 4.15, 0], [3.0, 4.15, 0], [4.4, 4.15, 0]], '#8a5a2b')], JB = [jalur([[-0.1, 2.85, 0], [0.5, 2.5, 0], [0.8, 1.75, 0], [1.7, 1.55, 0]], '#2fa66f'), jalur([[1.7, 1.55, 0], [3.0, 1.55, 0], [4.4, 1.55, 0]], '#2fa66f')];
  const bl = [bola(0.24, KUNING, [0, 0, 0]), bola(0.24, KUNING, [0, 0, 0])], bd = label('beda satu kata', 2.7, UNGU, 0.34), jh = label('beda jauh!', 2.2, MERAH, 0.38), pn = kotak(0.12, 1.7, 0.12, MERAH, [0, 0, 0], 0.04), kaca1 = kaca(), pg = label('dibaca lagi', 2.2, UNGU, 0.34);
  scene.add(orang, B, ...W1, kp, th, ...A, ...D, J0, ...JA, ...JB, ...bl, bd, jh, pn, kaca1, pg);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), a = [K.W(1, 'warung') - 0.1, K.W(1, 'begadang') - 0.1], d = [K.W(2, 'kebun') - 0.1, K.W(2, 'sore') - 0.1], jk = K.W(1, 'kopi') - 0.1, jt = K.W(2, 'teh') - 0.1, bk = K.W(3, 'Beloknya') - 0.1, sj = K.W(3, 'sampainya') - 0.1, ib = K.W(0, 'dibaca') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    const g = t < s1 - 0.1; // kalimat 0: kata terpilih masuk ke barisan dan dibaca ulang
    W1.forEach((o, i) => taruh(o, g ? [[-1.3, 0.35][i], 3.5 + goyang(t, i, 0.03), 0.2] : [[-1.75, -0.95][i], [3.2, 2.5][i], 0.3], (g ? 1.1 : 0.7) * (g ? hadir(t, K.S(0) + i * 0.15, s1 - 0.1) : hadir(t, s1 - 0.05))));
    const m = keluar(maju(t, K.S(0) + 0.5, 0.6)); taruh(kp, g ? [campur(3.2, 1.95, m), campur(1.9, 3.5, m), 0.3] : [0.95, 4.15, 0.3], g ? 1.1 * hadir(t, K.S(0) + 0.3, s1 - 0.1) : 0.9 * hadir(t, jk));
    taruh(kaca1, [campur(-1.3, 2.0, halus(maju(t, ib + 0.2, 1.4))), 3.45, 0.9], 1.0 * hadir(t, ib, s1 - 0.1)); taruh(pg, [0.35, 2.15, 0.4], hadir(t, ib + 0.5, s1 - 0.1));
    taruh(B, [3.9, 0, 0.1], 0.85 * hadir(t, K.mulai + 0.1, s1 - 0.1), -0.3); B.userData.atur(t, { kiri: 'jelas', lihat: [-0.7, 0.3] });
    J0.userData.tumbuh(g ? 0 : maju(t, s1, 0.4)); JA.forEach((o, i) => o.userData.tumbuh(maju(t, [jk - 0.2, a[0] + 0.1][i], 0.6))); JB.forEach((o, i) => o.userData.tumbuh(maju(t, [jt - 0.2, d[0] + 0.1][i], 0.6)));
    A.forEach((o, i) => taruh(o, [[2.5, 4.3][i], 4.15, 0.3], [0.82, 0.76][i] * hadir(t, a[i]))); taruh(th, [0.95, 1.55, 0.3], 0.9 * hadir(t, jt)); D.forEach((o, i) => taruh(o, [[2.4, 4.3][i], 1.55, 0.3], [0.86, 0.58][i] * hadir(t, d[i])));
    const f = halus(maju(t, bk, sj - bk + 1.2)) * 3; [[JA, bl[0], -0.52], [JB, bl[1], 0.52]].forEach(([Q, o, dy]) => { const p = f < 1 ? J0.userData.kurva.getPoint(f) : Q[Math.min(1, Math.floor(f) - 1)].userData.kurva.getPoint(Math.min(1, f - Math.min(2, Math.floor(f)))); taruh(o, [p.x, p.y + dy * jepit(f - 1), 0.75], hadir(t, bk - 0.2)); });
    taruh(bd, [-1.05, 1.25, 0.9], 0.85 * hadir(t, bk)); taruh(pn, [4.4, 2.85, 0.2], hadir(t, sj + 0.8)); taruh(jh, [4.1, 2.85, 0.7], hadir(t, sj + 0.8));
    kamBiasa(c, t, K);
    O.lencana('Kata terpilih dibaca lagi', LX, LY, hadir(t, ib, s1 - 0.1)); O.lencana('Kalau keluar kopi', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Kalau keluar teh', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Mirip persimpangan', LX, LY, hadir(t, s3 + 0.1));
  } };
}

// ---------- 4. suhu ----------
function suhu(K) {
  const scene = panggung(LATAR.suhu);
  const orang = tokoh(), T = termometer(), R = roda(MINUM), nm = label('temperature = suhu', 3.8, UNGU, 0.38), dg = label('Suhu rendah', 2.4, BIRU, 0.36), pn = label('Suhu tinggi', 2.4, MERAH, 0.36), S1 = [0, 1, 2].map(() => balok('kopi', '#8a5a2b', 0.42, '#ffffff')), S2 = [['jamu', '#e8912a'], ['kopi', '#8a5a2b'], ['susu', '#5f8fe0']].map(([q, w]) => balok(q, w, 0.42, '#ffffff')), H = grup(kotak(2.3, 3.9, 0.24, '#141d38', [0, 0, 0], 0.16)), B = ai(), kod = papanUbah(3.6, 1.6, (x, a, b) => { x.fillStyle = '#1b2350'; x.fillRect(0, 0, a, b); tulis(x, 'model: "contoh"', 40, 90, 60, '#7fe0b4', 'left', 800, a - 70); tulis(x, 'temperature: 0.7', 40, 210, 70, '#ffe08a', 'left', 800, a - 70); }, 0, '#1b2350'), k2 = kanvas(480, 860, (x, a, b) => { kotakBulat(x, 0, 0, a, b, 34, '#eef3ff'); kotakBulat(x, 0, 0, a, 130, 34, BIRU); tulis(x, 'Chat AI', a / 2, 76, 62, '#ffffff'); kotakBulat(x, 130, 180, 310, 100, 30, JINGGA); tulis(x, 'Halo!', 285, 232, 54, '#ffffff'); kotakBulat(x, 40, 320, 340, 170, 30, '#ffffff'); tulis(x, 'Halo juga!', 210, 375, 50, TINTA); tulis(x, 'Ada apa?', 210, 440, 50, TINTA); kotakBulat(x, 40, 720, 400, 90, 40, '#ffffff'); tulis(x, 'Tulis pesan...', 80, 767, 42, ABU, 'left', 700); }), tk = label('suhunya mana?', 2.7, MERAH, 0.34);
  H.add(layar(2.1, 3.7, k2.tex, [0, 0, 0.126])); scene.add(orang, T, R, nm, dg, pn, ...S1, ...S2, H, B, kod, tk);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), na = K.W(0, 'Namanya') - 0.1, jw = K.W(1, 'Jawabannya') - 0.1, j2 = K.W(2, 'Jawabannya') - 0.1, ml = K.W(2, 'gampang') - 0.1, pr = K.W(3, 'Programmer') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > ml && t < s3 ? 0.7 : 0 });
    const k = kunci(t, [[K.S(0), 0.45], [K.S(0) + 1.2, 0.75], [K.S(0) + 2.4, 0.4], [s1, 0.4], [s1 + 1.0, 0.06], [s2, 0.06], [s2 + 1.2, 0.98]]), su = kunci(t, [[s1, 1], [s1 + 1.3, 0.36], [s2, 0.36], [s2 + 1.4, 3.2]]);
    taruh(T, [-1.75, 0.45, 0.4], 1.02 * hadir(t, K.mulai + 0.1, s3)); T.userData.atur(t, k); T.rotation.z = k > 0.9 ? Math.sin(t * 30) * 0.015 : 0;
    taruh(R, [1.05, 2.65, 0.1], 1.12 * hadir(t, K.mulai + 0.2, s3)); R.userData.atur(t, { suhu: su, cemas: t > ml ? 1 : 0, lihat: [0, 0.2], putaran: [] });
    taruh(nm, [1.05, 0.96, 1.5], 0.9 * hadir(t, na, s1)); taruh(dg, [1.05, 0.96, 1.5], hadir(t, s1, s2)); taruh(pn, [1.05, 0.96, 1.5], hadir(t, s2, s3));
    S1.forEach((o, i) => taruh(o, [4.15, 4.0 - i * 1.05 + goyang(t, i), 0.3], 1.05 * hadir(t, jw + i * 0.3, s2))); S2.forEach((o, i) => { taruh(o, [4.15, 4.0 - i * 1.05 + goyang(t, i), 0.3], 1.05 * hadir(t, j2 + i * 0.3, s3)); o.rotation.z = t > ml ? Math.sin(t * 5 + i * 2) * 0.16 : 0; });
    taruh(H, [-0.5, 2.7 + goyang(t, 0, 0.03), 0.2], 0.98 * hadir(t, s3)); taruh(tk, [-0.5, 1.1, 0.8], hadir(t, s3 + 1.2, pr)); taruh(kod, [3.25, 3.75 + goyang(t, 1, 0.03), 0.2], 0.98 * hadir(t, pr)); taruh(B, [3.25, 0, 0.2], 0.68 * hadir(t, pr + 0.2)); B.userData.atur(t, { kiri: 'atas', kanan: 'atas', lihat: [0, 0.6] });
    kamBiasa(c, t, K);
    O.lencana('Seberapa acak?', LX, LY, hadir(t, K.S(0) + 0.2, s1 - 0.1)); O.lencana('Lebih konsisten', LX, LY, hadir(t, jw, s2 - 0.1)); O.lencana('Lebih beragam', LX, LY, hadir(t, j2, ml - 0.1)); O.lencana('Tapi gampang melantur', LX, LY, hadir(t, ml, s3 - 0.1)); O.lencana('Diatur lewat API', LX, LY, hadir(t, pr));
  } };
}

// ---------- 5. nol ----------
function nol(K) {
  const scene = panggung(LATAR.nol);
  const orang = tokoh(), T = termometer(), R = roda(MINUM), S1 = [0, 1, 2].map(() => balok('kopi', '#8a5a2b', 0.42, '#ffffff')), kan = label('selalu sama?', 2.5, HIJAU, 0.36), B = ai(), F = Array.from({ length: 70 }, (_, i) => grup(kotak(0.5, 0.36, 0.1, ['#ffffff', '#ffe3a3', '#cfe3ff', '#d5f5e4'][i % 4], [0, 0, 0], 0.05), kotak(0.3, 0.05, 0.03, GRIS, [0, 0.04, 0.06], 0.01))), rb = label('1.000 kali', 3.0, TINTA, 0.54);
  const bat = jalur([[-1.9, 2.0, 0], [-0.9, 2.0, 0], [0.4, 2.0, 0]], '#167d86', 0.17), cab = Array.from({ length: 13 }, (_, i) => { const y = 1.1 + i * 0.26; return jalur([[0.4, 2.0, 0], [1.1, campur(2.0, y, 0.45), 0], [2.2, y, 0], [4.9, y + (acak(i) - 0.5) * 0.12, 0]], ['#d9661f', '#6b4fd0', '#e86f9d', '#3f6fc4', '#2fa66f'][i % 5], 0.055); }), km = label('awalnya kembar', 2.6, TOSKA, 0.32);
  const SV = server('SERVER'), ROM = Array.from({ length: 12 }, (_, i) => { const m = wajah(0.13, 0.07, 0.24, 0.02, TINTA), o = grup(kotak(0.78, 0.6, 0.44, ['#ffb648', '#ff8fb8', '#8fd0ff', '#9fe3a4'][i % 4], [0, 0, 0], 0.14), m); o.userData.m = m; return o; }), jum = papanUbah(3.6, 1.55, (x, a, b, n) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); tulis(x, `${n} permintaan bareng`, a / 2, 82, 60, ABU, 'center', 800, a - 40); tulis(x, '0,40000' + ((n * 7) % 9 + 1), a / 2, 205, 118, MERAH, 'center', 900, a - 40); }, 3);
  const V = peluang('Hampir seri', [['kopi', 0.4, '#8a5a2b'], ['teh', 0.4, '#2fa66f']], { w: 5.4, angka: false, kaki: 'Ilustrasi, selisihnya dibesar-besarkan' }), men = label('menang', 1.7, MERAH, 0.4), J = [balok('kopi', '#8a5a2b', 0.5, '#ffffff'), balok('teh', '#2fa66f', 0.5, '#ffffff')];
  scene.add(orang, T, R, ...S1, kan, B, ...F, rb, bat, ...cab, km, SV, ...ROM, jum, V, men, ...J);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), hr = K.W(0, 'Harusnya') - 0.1, sr = K.W(1, 'seribu') - 0.1, aw = K.W(2, 'Awalnya') - 0.1, cb = K.W(2, 'lalu') - 0.1, jm = K.W(3, 'Jumlahnya') - 0.1, gs = K.W(4, 'geseran') - 0.1, ub = K.W(4, 'mengubah') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > hr && t < s1 ? 'pikir' : 'tunjuk', kejut: (t > s2 && t < aw) || t > ub ? 0.9 : 0 });
    const su = kunci(t, [[K.S(0), 1], [K.S(0) + 1.3, 0.14]]); taruh(T, [-1.75, 0.45, 0.4], 1.02 * hadir(t, K.mulai + 0.1, s1)); T.userData.atur(t, kunci(t, [[K.S(0), 0.45], [K.S(0) + 1.1, 0]])); taruh(R, [1.05, 2.65, 0.1], 1.12 * hadir(t, K.mulai + 0.15, s1)); R.userData.atur(t, { suhu: su });
    S1.forEach((o, i) => taruh(o, [4.15, 4.2 - i * 0.98 + goyang(t, i), 0.3], hadir(t, hr + i * 0.3, s1))); taruh(kan, [4.15, 1.25, 0.6], hadir(t, hr + 1.0, s1));
    if (t < s2) taruh(B, [3.9, 0, 0], hadir(t, s1, s2), -0.3); else taruh(B, [1.1, 0.25, 0.4], 0.52 * hadir(t, s2 + 0.2, aw)); B.userData.atur(t, t < s2 ? { kiri: 'tulis', kanan: 'tulis', lihat: [-0.7, 0.2] } : { kiri: 'samping', kanan: 'samping', lihat: [0, 0.4], cemas: 1 });
    F.forEach((o, i) => { const q = ((t - sr + 0.6) * 0.55 - i / 70 + 5) % 1, y = 2.0 + acak(i) * 2.0; taruh(o, [campur(-2.3, 3.2, q), y + Math.sin(q * 6 + i) * 0.12, acak(i + 9) * 0.8 - 0.2], Math.min(1, q * 6, (1 - q) * 6) * hadir(t, i % 9 ? sr - 0.4 : s1 + 0.2, s2)); }); taruh(rb, [0.3, 1.15, 1.2], hadir(t, sr, s2));
    bat.userData.tumbuh(t < s3 ? maju(t, aw - 0.1, 0.9) : 0); cab.forEach((o, i) => o.userData.tumbuh(t < s3 ? maju(t, cb + 0.1 + (i % 4) * 0.12, 1.1) : 0)); taruh(km, [-0.8, 1.2, 0.5], hadir(t, aw, s3));
    taruh(SV, [3.5, 0.2, 0], 1.02 * hadir(t, s3, s4), -0.2); const n = t < jm ? 6 : [3, 12, 7, 10, 5][Math.floor((t - jm) / 0.8) % 5]; SV.userData.atur(t, { sibuk: n / 12, lihat: [-0.5, 0] });
    ROM.forEach((o, i) => { const a = t < jm ? hadir(t, s3 + 0.1 + i * 0.08, s4) : hadir(t, s3, s4); taruh(o, [-1.8 + (i % 6) * 0.66, 1.3 + Math.floor(i / 6) * 0.72 + Math.abs(Math.sin(t * 4 + i)) * 0.06, 0.6], i < n ? 0.82 * a : 0); o.userData.m.userData.atur(t + i, [0.6, 0]); });
    taruh(jum, [-0.15, 3.75 + goyang(t, 0, 0.03), 0.2], hadir(t, jm, s4)); jum.userData.layar(n);
    const d = halus(maju(t, gs + 0.3, 1.2)); V.userData.layar([2, 1, [campur(0.4, 0.388, d), campur(0.39, 0.4, d)].map((q) => +q.toFixed(4))]); taruh(V, [0.9, 3.2 + goyang(t, 0, 0.02), 0], hadir(t, s4)); const p = d > 0.5; taruh(men, [4.35, p ? 2.75 : 3.42, 0.7], hadir(t, s4 + 0.6)); J.forEach((o, i) => taruh(o, [0.9, 1.35 + goyang(t), 0.5], 1.15 * (i ? hadir(t, ub) : hadir(t, s4 + 0.6, gs + 0.6))));
    kamBiasa(c, t, K);
    O.lencana('Selalu ambil yang terbesar', LX, LY, hadir(t, K.S(0) + 0.3, hr - 0.1)); O.lencana('Harusnya sama terus?', LX, LY, hadir(t, hr, s1 - 0.1)); O.lencana('Diuji seribu kali', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1));
    O.angka('80 versi', 'dari 1.000 jawaban', 'Thinking Machines Lab, 2025', LX, 320, hadir(t, s2 + 0.1, aw - 0.05)); O.lencana('80 versi jawaban', LX, LY, hadir(t, aw, s3 - 0.1)); O.lencana('Dihitung bareng-bareng', LX, LY, hadir(t, s3 + 0.2, jm - 0.1)); O.lencana('Hasilnya bergeser sedikit', LX, LY, hadir(t, jm + 0.6, s4 - 0.1)); O.lencana('Pemenangnya bisa berubah', LX, LY, hadir(t, ub));
  } };
}

// ---------- 6. sengaja ----------
function sengaja(K) {
  const scene = panggung(LATAR.sengaja);
  const orang = tokoh(), R = roda(MINUM), X = silang(), B = ai(), U = ketikan('Selalu kata paling mungkin', ['Kopi itu enak karena', 'kopi itu enak karena', 'kopi itu enak karena', 'kopi itu enak karena', 'kopi itu enak...'], MERAH, 4.6), hb = label('hambar', 1.6, ABU, 0.38), ul = label('mengulang', 2.1, MERAH, 0.38), soal = papan(3.4, 0.95, [['12 × 3 + 6 = ?', 0.48, TINTA]]), A = ['42', '40', '42', '42', '42'].map((q) => papanUbah(1.05, 1.25, (x, a, b, s) => { kotakBulat(x, 0, 0, a, b, 20, s ? (q === '42' ? '#cdf0d8' : '#ffd9d3') : '#ffffff'); tulis(x, q, a / 2, b / 2 + 6, 120, s ? (q === '42' ? HIJAU : MERAH) : TINTA); }, 0)), sk = label('42 paling sering', 3.2, HIJAU, 0.4), ct = centang();
  scene.add(orang, R, X, B, U, hb, ul, soal, ...A, sk, ct);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ka = K.W(0, 'Karena') - 0.1, hm = K.W(1, 'hambar') - 0.1, mu = K.W(1, 'mengulang') - 0.1, ht = K.W(2, 'Untuk') - 0.1, bb = K.W(2, 'beberapa') - 0.7, tp = K.W(3, 'Dalam') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > hm && t < s2 ? 0.5 : 0, senyum: t > s3 });
    taruh(R, [0.2, 2.6, 0.1], 1.1 * hadir(t, K.mulai + 0.1, s1)); R.userData.atur(t, { cemas: 1, lihat: [0, 0.2] }); taruh(X, [0.2, 2.6, 1.0], 1.9 * hadir(t, K.S(0) + 1.0, ka));
    const g = halus(maju(t, s2 - 0.2, 0.5)); taruh(B, [campur(3.9, 4.45, g), 0, 0.1], campur(0.95, 0.72, g) * hadir(t, K.mulai + 0.2), -0.3); B.userData.atur(t, { kiri: t > s1 && t < s2 ? 'tulis' : 'jelas', kanan: t > s1 && t < s2 ? 'tulis' : t > s3 ? 'atas' : 'turun', lihat: [-0.6, 0.2], cemas: t > hm && t < s2 ? 1 : 0 });
    taruh(U, [0.3, 3.0 + goyang(t, 0, 0.02), 0], 0.98 * hadir(t, s1, s2)); U.userData.layar(Math.max(0, Math.floor((t - s1 - 0.3) * 21))); taruh(hb, [-0.85, 1.12, 0.6], hadir(t, hm, s2)); taruh(ul, [1.35, 1.12, 0.6], hadir(t, mu, s2));
    taruh(soal, [0.7, 4.25 + goyang(t), 0.2], hadir(t, ht)); A.forEach((o, i) => { const v = t > s3 + 0.5, b = v && i !== 1; taruh(o, [-1.65 + i * 1.18, (b ? 2.95 : 2.75) + goyang(t, i, 0.03), 0.2], (v && i === 1 ? 0.8 : 0.98) * hadir(t, bb + i * 0.28)); o.userData.layar(v ? 1 : 0); });
    taruh(sk, [0.4, 1.35 + goyang(t, 1), 0.6], hadir(t, s3 + 0.9)); taruh(ct, [2.55, 1.35, 0.8], 0.72 * hadir(t, tp));
    kamBiasa(c, t, K);
    O.lencana('Kenapa tidak dibuang saja?', LX, LY, hadir(t, K.S(0) + 0.2, ka - 0.1)); O.lencana('Tulisannya bisa jadi aneh', LX, LY, hadir(t, ka, s1 - 0.1)); O.lencana('Hambar dan mengulang', LX, LY, hadir(t, hm, s2 - 0.1)); O.lencana('Jawab beberapa kali', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Ambil yang paling sering', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 7. pakai ----------
function pakai(K) {
  const scene = panggung(LATAR.pakai);
  const no = ['1', '2', '3', '!'].map((q) => label(q, 0.85, '#4a6410', 0.56)), orang = tokoh(), C = kucing(), N = [['Mochi', '#e86f9d'], ['Oyen', '#e8912a'], ['Kumis', '#6b4fd0']].map(([q, w]) => label(q, 1.75, w, 0.44)), ct = centang(), F = ketikan('Permintaanmu', ['Buat 3 judul.', 'Maksimal 5 kata.', 'Contoh: "Kopi Pagi"'], BIRU, 4.0, 62), R = roda(MINUM), sp = label('pilihan lebih sempit', 3.5, HIJAU, 0.34);
  const Q = ['1912', '1908', '1915'].map((q, i) => papanUbah(1.85, 2.0, (x, a, b, s) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, a, b); kotakBulat(x, 0, 0, a, 100, 16, s ? ABU : BIRU); tulis(x, `Obrolan ${i + 1}`, a / 2, 54, 52, '#ffffff', 'center', 900, a - 30); tulis(x, 'Tahun', a / 2, 170, 52, ABU, 'center', 800); tulis(x, s ? '1912' : q, a / 2, 275, 122, s ? TINTA : [HIJAU, MERAH, UNGU][i], 'center', 900, a - 30); }, 0)), pr = label('Periksa!', 2.2, MERAH, 0.46), L = kaca(), bl = label('Belum tentu benar', 3.6, MERAH, 0.42);
  scene.add(orang, ...no, C, ...N, ct, F, R, sp, ...Q, pr, L, bl);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), pl = K.W(0, 'pilih') - 0.1, sm = K.W(1, 'Pilihannya') - 0.1, ub = K.W(2, 'Kalau') - 0.1, pk = K.W(2, 'diperiksa') - 0.4, bt = K.W(3, 'juga') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > ub && t < s3 ? 0.7 : 0, senyum: t < s2 });
    no.forEach((o, i) => taruh(o, [-2.15, 4.3 + goyang(t), 0.5], 0.9 * hadir(t, [K.S(0), s1, s2, s3][i] - 0.05, [s1, s2, s3, 1e9][i])));
    taruh(C, [1.6, 0.45, 0.3], 1.3 * hadir(t, K.mulai + 0.2, s1)); C.userData.atur(t, [0, 0.4]); N.forEach((o, i) => taruh(o, [-0.3 + i * 2.05, 3.95 + goyang(t, i) + (i === 1 ? 0.12 * hadir(t, pl) : 0), 0.3], (i === 1 ? 1 + 0.2 * hadir(t, pl) : 1) * hadir(t, K.S(0) + 0.6 + i * 0.45, s1))); taruh(ct, [3.25, 3.0, 0.8], 0.62 * hadir(t, pl + 0.2, s1));
    taruh(F, [0.5, 3.1 + goyang(t, 0, 0.02), 0], hadir(t, s1, s2)); F.userData.layar(Math.max(0, Math.floor((t - s1 - 0.8) * 16))); taruh(R, [4.1, 2.75, 0], 0.88 * hadir(t, s1 + 0.3, s2)); R.userData.atur(t, { suhu: kunci(t, [[sm, 1.6], [sm + 1.2, 0.45]]), lihat: [-0.4, 0] }); taruh(sp, [0.5, 1.15, 0.6], hadir(t, sm, s2));
    Q.forEach((o, i) => { taruh(o, [-0.6 + i * 2.2, 3.05 + goyang(t, i, 0.03), 0.1], hadir(t, s2 + 0.5 + i * 0.4)); o.userData.layar(t > s3 ? 1 : 0); });
    taruh(pr, [1.6, 1.3 + goyang(t), 0.7], hadir(t, pk, s3)); taruh(L, [-0.6 + 2.2 * (1 + Math.sin((t - ub) * 1.8 - 1.57)), 3.0, 0.8], 1.05 * hadir(t, ub, s3)); taruh(bl, [1.6, 1.3 + goyang(t), 0.7], hadir(t, bt));
    kamBiasa(c, t, K);
    O.lencana('Cari ide: ulangi', LX, LY, hadir(t, K.S(0) + 0.2, s1 - 0.1)); O.lencana('Format dan contoh', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Fakta: tanya ulang', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Sama terus bukan bukti', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 8. penutup ----------
function penutup(K) {
  const scene = panggung(LATAR.ungu);
  const orang = tokoh(), B = ai(), R = roda(MINUM), C = kucing(), I = papan(2.7, 1.6, [['IDE', 0.56, '#ffffff'], ['bonus', 0.42, '#fff2b8']], { warna: HIJAU }), F = papan(2.7, 1.6, [['FAKTA', 0.56, '#ffffff'], ['alarm', 0.42, '#fff2b8']], { warna: MERAH }), ty = label('Namanya siapa?', 3.0, JINGGA, 0.38), hati = pesan('Kasih nama untuk kucingku', 0, 4.4, 0.32);
  scene.add(orang, B, R, C, I, F, ty, hati);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), fk = K.W(1, 'Untuk fakta') - 0.1, dp = K.W(2, 'Dapat') - 0.1, akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5)), g = halus(maju(t, s2 - 0.2, 0.5));
    taruh(orang, [campur(-4.3, -3.6, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    taruh(R, [0.2, 2.6, 0.1], 1.1 * hadir(t, K.mulai + 0.1, s1)); R.userData.atur(t, { putaran: [[K.W(0, 'mengundi') - 0.2, 2.2, 1]] });
    taruh(B, [3.8, 0, 0], campur(0.98, 0.72, Math.max(z, halus(maju(t, s1 - 0.1, 0.4)))) * hadir(t, K.mulai + 0.2), -0.25); B.userData.atur(t, { kiri: 'jelas', kanan: d ? [0.2, 2.4 + Math.sin(t * 9) * 0.25] : 'turun', lihat: [-0.4, 0.1] });
    taruh(I, [0.0, 3.9 + goyang(t), 0.2], hadir(t, s1, s2)); taruh(F, [3.1, 3.9 + goyang(t, 1), 0.2], hadir(t, fk, s2)); F.rotation.z = t > fk ? Math.sin(t * 26) * 0.05 * jepit(1 - (t - fk) / 1.4) : 0;
    taruh(C, [0.6, 0.4, 0.7], campur(1.25, 0.95, z) * hadir(t, s2 - 0.1)); C.userData.atur(t, [Math.sin(t) * 0.4, 0.2]); taruh(hati, [0.6, 4.4 + goyang(t), 0.3], hadir(t, s2, dp)); taruh(ty, [0.6, 4.3 + goyang(t), 0.3], hadir(t, dp, s3));
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Mengundi, bukan plin-plan', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Tulis di komentar, ya', LX, LY, hadir(t, dp, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung(LATAR.roda);
  const orang = tokoh(), B = ai(), R = roda(NAMA), J = [pesan('Mochi', 1, 2.0, 0.46), pesan('Oyen', 1, 2.0, 0.46)]; scene.add(orang, B, R, ...J);
  taruh(orang, [-4.0, -0.98, 0.4], 1.08, 0.25); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'atas', bicara: 0.6, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(R, [0.1, 1.1, 0.3], 0.92); R.userData.atur(1, { lihat: [0.4, 0.2] }); taruh(B, [4.45, -0.9, 0.3], 0.92, -0.25); B.userData.atur(1, { kiri: 'jelas', kanan: 'jelas', lihat: [-0.6, 0.1], cemas: 0 }); J.forEach((o, i) => { taruh(o, [2.42, 2.35 - i * 1.0, 0.9], 0.8); o.rotation.z = i ? -0.06 : 0.06; });
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['DITANYA SAMA', 'KOK BEDA?'], 'ADA UNDIAN DI DALAM AI'); } };
}

export const BAB = { pembuka, calon, roda: undian, jalan, suhu, nol, sengaja, pakai, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], calon: ['#a9d3f5', '#134a7c'], roda: ['#ffdf8f', '#7a4a00'], jalan: ['#a4ecbf', '#14603a'], suhu: ['#ffc3a6', '#8a3300'], nol: ['#9fe3e6', '#0f5a60'], sengaja: ['#ffb9d2', '#8f1f4b'], pakai: ['#d3ec9a', '#4a6410'], penutup: ['#c9c0fb', '#43259b'] };
