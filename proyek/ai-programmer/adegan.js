// Delapan bab "Apakah AI akan menggantikan programmer?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bahan, bola, campur, centang, cincin, grup, hadir, halus, jepit, kanvas, keluar, kotak, kotakBulat, kunci, layar,
  lompat, maju, panggung, papan, silang, tabung, taruh, tokoh, tulis, wajah,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b4fd0', KUNING = '#ffcf3f', ABU = '#5b6785', JINGGA = '#d9661f', TOSKA = '#167d86';
const TAU = Math.PI * 2, LX = 1130, LY = 72;
const kam = (c, p, l = [0, 2.45, 0]) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.05) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.34, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const dadah = (t) => [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
const pegasX = (t, a, d = 0.45) => keluar(maju(t, a, d));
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
  g.userData.atur = (t, { kiri = 'turun', kanan = 'turun', lihat = [0, 0], cemas = 0, ucap = false, koki = 0 } = {}) => {
    badan.position.y = 0.16 + Math.sin(t * 2.3) * 0.07;
    kepala.rotation.set(-lihat[1] * 0.15, lihat[0] * 0.3, Math.sin(t * 1.5) * 0.03);
    const kedip = (t + 0.9) % 3.1 < 0.12 ? 0.12 : 1;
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
const TANDA = { kosong: ['#c5cde0', ''], ya: ['#2fbf7f', '✓'], tidak: ['#e2574c', '×'], tanya: ['#ef9a2d', '?'] };
/** Daftar berjudul. Keadaan: larik tanda per baris; null berarti baris belum tampil. */
function daftar(judul, isi, w = 4.4, warna = UNGU, tinggi = 0.72) {
  const g = papanUbah(w, 0.85 + isi.length * tinggi + 0.15, (x, a, b, s) => {
    kotakBulat(x, 0, 0, a, 140, 24, warna); tulis(x, judul, a / 2, 74, 68, '#ffffff', 'center', 900, a - 40);
    isi.forEach((q, i) => { if (s[i] == null) return; const y = 170 + (i + 0.5) * tinggi * 200, [c, m] = TANDA[s[i]]; x.beginPath(); x.arc(74, y, 38, 0, 7); x.fillStyle = c; x.fill(); tulis(x, m, 74, y + 3, 56, '#ffffff'); tulis(x, q, 136, y + 2, 64, TINTA, 'left', 900, a - 160); });
  }, isi.map(() => 'kosong'));
  return g;
}

// ---------- properti ----------
const teman = () => tokoh({ jaket: '#e2574c', rambut: '#22232e', rambut2: '#3a3c4d', kacamata: false, kumis: false });
/** Laptop dengan baris kode warna-warni. Keadaan: jumlah baris yang tampil, 0..7. */
function laptop() {
  const L = papanUbah(2.9, 1.9, (x, w, h, n) => {
    kotakBulat(x, 0, 0, w, h, 20, '#1d2145');
    [[0, 260, '#ff8fb8'], [1, 330, '#7fd0ff'], [1, 220, '#ffd479'], [2, 270, '#7fe9c0'], [1, 180, '#c9a8ff'], [1, 300, '#7fd0ff'], [0, 90, '#ff8fb8']].forEach(([d, p, c], i) => { const k = jepit(n - i); if (k > 0) kotakBulat(x, 40 + d * 50, 32 + i * 47, Math.max(20, p * k), 24, 12, c); });
  }, 7, '#cfd6e4');
  const g = grup(kotak(3.1, 0.16, 1.7, '#cfd6e4', [0, 0.08, 0.5], 0.06), kotak(2.6, 0.04, 0.9, '#7c86a6', [0, 0.17, 0.4], 0.02), taruh(L, [0, 1.25, -0.38])); L.rotation.x = -0.14;
  g.userData.layar = L.userData.layar; return g;
}
/** Komputer lemari 1950-an dengan dua gulungan pita. */
function komputerTua() {
  const pita = [-0.75, 0.75].map((x) => { const p = grup(cincin(0.46, 0.13, '#39456b', [0, 0, 0]), bola(0.13, '#e2574c', [0, 0, 0], 14), ...[0, 1, 2].map((i) => { const k = kotak(0.09, 0.42, 0.06, '#39456b', [0, 0, 0], 0.02); k.geometry = k.geometry.clone().translate(0, 0.22, 0); k.rotation.z = (i / 3) * TAU; return k; })); p.position.set(x, 2.75, 0.62); return p; });
  const lampu = Array.from({ length: 10 }, (_, i) => { const l = bola(0.09, new THREE.MeshBasicMaterial({ color: '#ffcf3f' }), [-1.2 + (i % 5) * 0.6, 1.75 - Math.floor(i / 5) * 0.32, 0.6], 10); l.castShadow = false; return l; });
  const g = grup(kotak(3.4, 3.7, 1.1, '#9fb3cf', [0, 1.85, 0], 0.16), kotak(3.1, 1.35, 0.1, '#eef3ff', [0, 2.75, 0.52], 0.08), ...pita, ...lampu, taruh(label('1957', 1.9, TINTA, 0.5), [0, 0.72, 0.6]));
  g.userData.atur = (t) => { pita.forEach((p) => (p.rotation.z = -t * 2)); lampu.forEach((l, i) => l.material.color.set(Math.sin(t * 5 + i * 2.3) > 0 ? '#ffcf3f' : '#5b6785')); }; g.userData.atur(0); return g;
}
function kertas(n = 14) { return grup(...Array.from({ length: n }, (_, i) => { const k = kotak(1.7, 0.13, 1.2, i % 2 ? '#ffffff' : '#dfe6f5', [Math.sin(i * 2.1) * 0.06, 0.07 + i * 0.15, 0], 0.03); k.rotation.y = Math.sin(i * 1.7) * 0.08; return k; })); }
/** Grafik perubahan dari garis nol. Keadaan: [naik 0..1, turun 0..1]. */
const grafik = () => papanUbah(5.6, 3.9, (x, w, h, [a, b]) => {
  tulis(x, 'Perubahan sejak Feb 2025', w / 2, 62, 58, ABU, 'center', 800);
  const nol = 500, s = 21;
  if (a > 0.01) { kotakBulat(x, 210, nol - 15 * s * a, 250, 15 * s * a, 16, '#2fbf7f'); tulis(x, 'hampir +15%', 335, nol - 15 * s * a - 42, 64, HIJAU); }
  if (b > 0.01) { kotakBulat(x, 660, nol, 250, 7 * s * b, 16, '#e2574c'); tulis(x, '−7%', 785, nol + 7 * s * b + 44, 70, MERAH); }
  kotakBulat(x, 60, nol - 4, w - 120, 8, 4, TINTA);
  if (a > 0.01) tulis(x, 'Software', 335, nol + 54, 58, TINTA); if (b > 0.01) tulis(x, 'Semua lowongan', 785, nol - 46, 54, TINTA, 'center', 900, 480);
}, [0, 0]);
/** Dua batang pembanding dari angka 100. Keadaan: tinggi 0..1 untuk tiap batang. */
const banding = (judul, A, B) => papanUbah(5.6, 3.9, (x, w, h, [a, b]) => {
  tulis(x, judul, w / 2, 62, 56, ABU, 'center', 800, w - 60);
  [[A, a, 300], [B, b, 820]].forEach(([[nama, n, warna, isi], k, cx]) => { const t = n * 4.3 * k; if (k < 0.01) return; kotakBulat(x, cx - 150, 640 - t, 300, t, 18, warna); if (k > 0.9) tulis(x, isi, cx, 640 - t / 2, 72, '#ffffff', 'center', 900, 270); tulis(x, nama, cx, 706, 52, TINTA, 'center', 900, 500); });
  if (b > 0.95) { x.setLineDash([20, 16]); x.lineWidth = 7; x.strokeStyle = MERAH; x.strokeRect(673, 640 - A[1] * 4.3, 294, (A[1] - B[1]) * 4.3); x.setLineDash([]); }
}, [0, 0]);
/** Cincin persen. Keadaan: 0..1. */
const donat = (p, bawah) => papanUbah(4.0, 3.9, (x, w, h, k) => {
  x.lineWidth = 92; x.lineCap = 'butt'; x.strokeStyle = '#e4e9f5'; x.beginPath(); x.arc(w / 2, 330, 210, 0, 7); x.stroke();
  x.strokeStyle = UNGU; x.beginPath(); x.arc(w / 2, 330, 210, -Math.PI / 2, -Math.PI / 2 + TAU * p * k + 0.001); x.stroke();
  tulis(x, `${Math.round(p * 100 * k)}%`, w / 2, 336, 128, UNGU); tulis(x, bawah, w / 2, 690, 60, TINTA, 'center', 900, w - 60);
}, 0);
/** Kantor dengan dua pintu; pintu pemula menyempit lewat userData.sempit(0..1). */
function kantor() {
  const p1 = grup(kotak(1.35, 2.3, 0.14, '#2fbf7f', [0, 1.15, 0], 0.06), bola(0.09, KUNING, [0.48, 1.1, 0.12], 12)), p2 = grup(kotak(1.6, 2.45, 0.1, '#39456b', [0, 1.2, -0.04], 0.05), kotak(1.35, 2.3, 0.14, '#ef9a2d', [0, 1.15, 0], 0.06), bola(0.09, KUNING, [0.48, 1.1, 0.12], 12));
  p1.position.set(-1.35, 0, 0.72); p2.position.set(1.35, 0, 0.72);
  const jen = [-1.8, -0.6, 0.6, 1.8].map((x) => kotak(0.8, 0.5, 0.1, '#bfe6ff', [x, 3.85, 0.7], 0.06));
  const g = grup(kotak(5.4, 4.5, 1.4, '#ffffff', [0, 2.25, 0], 0.16), kotak(5.7, 0.3, 1.6, UNGU, [0, 4.5, 0], 0.1), kotak(1.6, 2.45, 0.1, '#39456b', [-1.35, 1.2, 0.68], 0.05), ...jen, p1, p2, taruh(label('SENIOR', 1.9, HIJAU, 0.36), [-1.35, 2.95, 0.8]), taruh(label('PEMULA', 1.9, JINGGA, 0.36), [1.35, 2.95, 0.8]));
  g.userData.sempit = (k) => { p2.scale.set(1 - k * 0.62, 1 - k * 0.3, 1); }; return g;
}
const TUGAS = [['Mengetik kode', BIRU], ['Memahami masalah', HIJAU], ['Memilih solusi', JINGGA], ['Bertanggung jawab', MERAH]];
const balokTugas = () => TUGAS.map(([s, w]) => papan(3.9, 0.82, [[s, 0.42, '#ffffff']], { warna: w, tebal: 0.8, r: 0.14 }));
function peti(teks, warna) { return grup(kotak(2.9, 0.16, 1.5, warna, [0, 0.08, 0], 0.05), kotak(2.9, 1.25, 0.14, warna, [0, 0.62, 0.72], 0.05), kotak(2.9, 1.25, 0.14, warna, [0, 0.62, -0.72], 0.05), kotak(0.14, 1.25, 1.5, warna, [-1.42, 0.62, 0], 0.05), kotak(0.14, 1.25, 1.5, warna, [1.42, 0.62, 0], 0.05), taruh(papan(2.6, 0.75, [[teks, 0.42, TINTA]], { tebal: 0.06, r: 0.03 }), [0, 0.62, 0.82])); }
function matahari() { const w = wajah(0.26, 0.11, 0.8, 0.05), s = grup(...Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * TAU, k = kotak(0.16, 0.42, 0.16, '#ffb648', [Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0], 0.06); k.rotation.z = a - Math.PI / 2; return k; })), g = grup(bola(0.82, KUNING, [0, 0, 0]), s, w); g.userData.atur = (t) => { s.rotation.z = t * 0.5; w.userData.atur(t); }; g.userData.atur(0); return g; }
function awan(warna = '#ffffff') { const w = wajah(0.26, 0.1, 0.66, -0.05), hujan = Array.from({ length: 6 }, () => kotak(0.07, 0.3, 0.07, '#6fb4ff', [0, 0, 0], 0.03)), g = grup(...[[0, 0.1, 0, 0.68], [-0.7, -0.12, 0, 0.5], [0.7, -0.12, 0, 0.5], [-0.3, 0.4, -0.1, 0.45], [0.4, 0.35, -0.1, 0.42]].map(([x, y, z, r]) => bola(r, warna, [x, y, z])), w, ...hujan); g.userData.atur = (t) => { w.userData.atur(t); hujan.forEach((o, i) => { const k = (t * 1.1 + i * 0.37) % 1; o.position.set(-0.85 + i * 0.34, -0.55 - k * 1.1, 0.1); o.scale.setScalar(1 - k * 0.5); }); }; g.userData.atur(0); return g; }
function warung() {
  const g = grup(kotak(4.2, 1.15, 1.2, '#b4753f', [0, 0.58, 0], 0.08), kotak(4.4, 0.16, 1.4, '#e9b87f', [0, 1.2, 0], 0.05), kotak(0.16, 3.3, 0.16, '#8a5a2b', [-2.0, 1.65, -0.5], 0.04), kotak(0.16, 3.3, 0.16, '#8a5a2b', [2.0, 1.65, -0.5], 0.04), taruh(papan(2.6, 0.72, [['WARUNG', 0.46, '#ffffff']], { warna: MERAH }), [0, 0.6, 0.66]));
  for (let i = 0; i < 7; i++) { const a = kotak(0.68, 0.14, 1.9, i % 2 ? '#ffffff' : '#e2574c', [-2.04 + i * 0.68, 3.45, 0], 0.04); a.rotation.x = 0.28; g.add(a); }
  [['#ffcf3f', -1.6], ['#2fbf7f', -1.2]].forEach(([w, x]) => g.add(tabung(0.16, 0.16, 0.42, w, [x, 1.5, 0.2], 18))); return g;
}
const kasir = () => papanUbah(1.9, 1.5, (x, w, h, n) => { kotakBulat(x, 0, 0, w, 74, 18, HIJAU); tulis(x, 'KASIR', w / 2, 40, 48, '#ffffff'); ['Teh', 'Roti'].forEach((q, i) => { if (n > i) { tulis(x, q, 26, 118 + i * 54, 42, TINTA, 'left'); tulis(x, ['5.000', '8.000'][i], w - 26, 118 + i * 54, 42, TINTA, 'right'); } }); if (n > 2) tulis(x, 'Total 13.000', w / 2, 248, 50, HIJAU); }, 0);
/** Kode dengan tanda di tiap baris. Keadaan: jumlah baris yang sudah dijelaskan. */
const kodeJelas = () => papanUbah(5.3, 3.3, (x, w, h, n) => {
  kotakBulat(x, 0, 0, w, h, 24, '#1d2145');
  [['total = 0', 'mulai dari nol'], ['untuk tiap barang:', 'ulangi semua'], ['  total += harga', 'jumlahkan'], ['tampilkan(total)', 'beri hasilnya']].forEach(([k, a], i) => { const y = 95 + i * 156; if (n > i) kotakBulat(x, 18, y - 66, w - 36, 132, 20, '#34397a'); tulis(x, k, 44 + (k.startsWith(' ') ? 40 : 0), y, 56, ['#ffd479', '#ff8fb8', '#7fd0ff', '#7fe9c0'][i], 'left', 800); if (n > i) tulis(x, `✓ ${a}`, w - 44, y, 46, '#ffffff', 'right', 800); });
}, 0);
const tanya = (warna = UNGU) => papan(1.5, 1.8, [['?', 1.35, '#ffffff']], { warna, tebal: 0.4, r: 0.22 });
const garis = (o, t, i = 0) => goyang(t, i, 0.03) + o;

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' });
  const orang = tokoh(), T = teman(), L = laptop(), meja = grup(kotak(3.8, 0.16, 1.9, '#e9b87f', [0, 1.0, 0], 0.05), ...[-1.6, 1.6].map((x) => kotak(0.2, 1.0, 1.4, '#b4753f', [x, 0.5, 0], 0.05))), B = robot({ nama: 'AI' }), Y = label('YA', 2.0, HIJAU, 0.62), N = label('TIDAK', 2.5, MERAH, 0.62), q = tanya();
  scene.add(orang, T, L, meja, B, Y, N, q);
  const s1 = K.S(1), s2 = K.S(2), bl = K.W(0, 'percuma') - 0.2, jw = K.W(1, 'jawabannya') - 0.1, judul = K.E(2) + 0.1;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul - 0.2, 0.5));
    taruh(orang, [-4.2, 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: t > s1 && t < judul ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: t > bl + 0.4 && t < s1 ? 1 : 0, senyum: t > judul });
    taruh(meja, [-0.4, 0, 0], hadir(t, -1, s1)); taruh(L, [-0.4, 1.08, 0], 1.0 * hadir(t, -1, s1)); L.userData.layar(+Math.min(7, 1.5 + t * 1.3).toFixed(1));
    taruh(T, [campur(6.8, 3.8, halus(maju(t, K.W(0, 'temanmu') - 0.5, 0.6))), 0, 0.4], 0.92 * hadir(t, 0.1, s1), -0.35); T.userData.atur(t, { kiri: 'jelas', kanan: 'pinggang', ucap: t > bl && t < s1, bicara: t > bl && t < s1 ? O.bicara : 0, lihat: [-0.7, 0], jalan: t < bl - 0.3 ? 0.7 : 0 });
    taruh(B, [campur(1.6, 1.8, j), 0, -0.2], campur(1.02, 1.1, j) * hadir(t, s1) * (1 - halus(maju(t, judul - 0.2, 0.3)))); B.userData.atur(t, { kiri: 'jelas', kanan: 'jelas', lihat: [0, 0.1] });
    taruh(Y, [-0.75, 4.0 + goyang(t), 0.5], hadir(t, jw, s2)); taruh(N, [4.1, 4.0 + goyang(t, 1), 0.5], hadir(t, jw + 0.35, s2)); taruh(q, [4.5, 3.0 + goyang(t, 0, 0.1), 0.3], 1.1 * hadir(t, s2 + 0.1, judul), Math.sin(t * 2) * 0.3);
    if (t > judul) { taruh(B, [2.9, 0, 0.6], 0.5 * hadir(t, judul + 0.5)); taruh(T, [0.7, 0, 0.6], 0.5 * hadir(t, judul + 0.35)); T.userData.atur(t, { kiri: 'jelas', kanan: 'jelas', senyum: true }); }
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
    O.gelembung('Percuma, nanti diganti AI!', T, [-0.6, 4.75, 0], hadir(t, bl, s1 - 0.1));
    if (t > judul) O.judulBesar(['Programmer', 'diganti AI?'], 'APA KATA DATANYA', 1250, 330, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. sejarah ----------
function sejarah(K) {
  const scene = panggung({ atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' });
  const orang = tokoh(), B = robot({ nama: 'AI' }), L = laptop(), C = komputerTua(), P = kertas(), l1 = label('1.000 instruksi', 2.9, MERAH, 0.38), P2 = kertas(1), l2 = label('47', 1.5, HIJAU, 0.62), ora = [['#e2574c', '#22232e', false], ['#2fbf7f', '#74503f', true], ['#ef9a2d', '#22232e', false], ['#6b4fd0', '#4a332a', true]].map(([jaket, rambut, panjang]) => tokoh({ jaket, rambut, rambut2: rambut, panjang, kumis: false, kacamata: false })), U = [papan(4.2, 1.2, [['Petunjuk', 0.56, HIJAU]]), papan(4.2, 1.2, [['Jaminan', 0.56, MERAH]])], tu = [centang(), silang()];
  scene.add(orang, B, L, C, P, l1, P2, l2, ...ora, ...U, ...tu);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), sr = K.W(1, 'seribu') - 0.2, em = K.W(1, 'bisa') - 0.1, td = K.W(2, 'Tidak') - 0.1, u = [K.W(3, 'petunjuk') - 0.1, K.W(3, 'bukan') - 0.1], Z = K.mulai + 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > s2 && t < td ? 'pikir' : 'tunjuk', senyum: t > td });
    taruh(B, [3.4, 0, -0.4], hadir(t, Z, s1), -0.25); B.userData.atur(t, { kiri: 'tulis', kanan: 'tulis', lihat: [-0.6, 0] }); taruh(L, [0.3, 0.75, 0.2], 1.2 * hadir(t, Z, s1)); L.userData.layar(+(((t - K.mulai) * 2) % 8).toFixed(1));
    taruh(C, [0.2, 0.2, -0.6], 1.05 * hadir(t, s1, s2)); C.userData.atur(t);
    const s = halus(maju(t, em, 0.5)); taruh(P, [3.9, 0.5, 0.5], 1.15 * hadir(t, sr) * (1 - s)); P.scale.y *= jepit((t - sr) / 1.0, 0.05); taruh(l1, [3.9, 3.55, 0.6], hadir(t, sr + 0.4, em + 0.3)); taruh(P2, [3.9, 0.7, 0.5], 1.2 * hadir(t, em + 0.35, s2)); taruh(l2, [3.9, 2.0 + goyang(t), 0.6], 1.25 * hadir(t, em + 0.4, s2));
    ora.forEach((o, i) => { taruh(o, [-1.45 + i * 1.95, 0.25 + Math.abs(Math.sin(t * 3 + i)) * 0.08, 0], 0.66 * hadir(t, td + 0.2 + i * 0.3, s3)); o.userData.atur(t + i, { kanan: i % 2 ? 'atas' : 'jelas', kiri: 'jelas', senyum: true }); });
    U.forEach((o, i) => { taruh(o, [1.6, garis(3.75 - i * 1.7, t, i), 0], 1.05 * hadir(t, u[i])); taruh(tu[i], [-0.9, garis(4.2 - i * 1.7, t, i), 0.5], [0.62, 0.55][i] * hadir(t, u[i] + 0.3)); });
    kamBiasa(c, t, K);
    O.lencana('Alat penulis kode: ide lama', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Fortran, IBM, 1957', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Programmer langsung habis?', LX, LY, hadir(t, s2 + 0.1, td)); O.lencana('Lebih banyak orang bisa ikut', LX, LY, hadir(t, td + 0.1, s3 - 0.1)); O.lencana('Sejarah hanya petunjuk', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 2. lowongan ----------
function lowongan(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d59b', lantai: '#cdf0da' });
  const orang = tokoh(), G = grafik(), D = banding('Lowongan software', ['Sebelum pandemi', 100, BIRU, '100'], ['Pertengahan 2026', 72.5, JINGGA, 'sekitar 73']), U = [papan(4.4, 1.2, [['Tidak habis', 0.54, HIJAU]]), papan(4.4, 1.2, [['Belum pulih', 0.54, JINGGA]])], tu = [centang(), centang('#ef9a2d')];
  scene.add(orang, G, D, ...U, ...tu);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), nk = K.W(0, 'naik') - 0.1, tr = K.W(1, 'turun') - 0.2, bw = K.W(2, 'masih') - 0.2, u = [K.W(3, 'tidak habis') - 0.1, K.W(3, 'belum') - 0.1];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t < s1, kejut: t > bw && t < s3 ? 0.7 : 0 });
    taruh(G, [1.4, garis(2.75, t), 0], hadir(t, K.mulai + 0.1, s2)); G.userData.layar([+halus(maju(t, nk, 1.0)).toFixed(2), +halus(maju(t, tr, 0.8)).toFixed(2)]);
    taruh(D, [1.4, garis(2.75, t), 0], hadir(t, s2, s3)); D.userData.layar([+halus(maju(t, s2 + 0.3, 0.8)).toFixed(2), +halus(maju(t, bw, 0.9)).toFixed(2)]);
    U.forEach((o, i) => { taruh(o, [1.6, garis(3.75 - i * 1.7, t, i), 0], 1.05 * hadir(t, u[i])); taruh(tu[i], [-0.95, garis(4.2 - i * 1.7, t, i), 0.5], 0.62 * hadir(t, u[i] + 0.3)); });
    kamBiasa(c, t, K);
    O.lencana('Data Indeed, Amerika, Juli 2026', LX, LY, hadir(t, K.S(0) + 0.3, s2 - 0.1)); O.lencana('Masih di bawah sebelum pandemi', LX, LY, hadir(t, bw, s3 - 0.1)); O.lencana('Di tengah-tengah', LX, LY, hadir(t, s3 + 0.3));
  } };
}

// ---------- 3. pintu ----------
function pintu(K) {
  const scene = panggung({ atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f79f78', lantai: '#f8dac9' });
  const orang = tokoh(), G = kantor(), D = donat(0.71, 'dari posisi senior'), S = teman(), sd = label('SENIOR', 2.0, HIJAU, 0.38), E = banding('Pekerja umur 22–25, dibandingkan', ['Bidang lain', 100, HIJAU, '100'], ['Banyak tersentuh AI', 81, UNGU, 'sekitar 81']), U = [papan(4.6, 1.1, [['Perekrutan berkurang', 0.42, HIJAU]]), papan(4.6, 1.1, [['Pemecatan', 0.42, MERAH]])], tu = [centang(), silang()], q = papan(4.6, 1.1, [['Peran AI: belum pasti', 0.42, '#ffffff']], { warna: UNGU }), muda = tokoh({ jaket: '#ef9a2d', rambut: '#22232e', rambut2: '#3a3c4d', kumis: false, kacamata: false });
  scene.add(orang, G, D, S, sd, E, ...U, ...tu, q, muda);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), p = K.W(1, '71') - 0.1, bd = K.W(2, 'Di bidang') - 0.1, tt = K.W(2, 'tertinggal') - 0.2, u = [K.W(3, 'perekrutan') - 0.1, K.W(3, 'bukan') - 0.1], pn = K.W(3, 'peneliti') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    taruh(G, [1.3, 0.3, -0.9], 0.95 * hadir(t, K.mulai + 0.1, s1)); G.userData.sempit(halus(maju(t, K.S(0) + 0.9, 0.9)));
    const x3 = t > s2; taruh(muda, [4.6, 0.1, 0.9], 0.62 * hadir(t, K.mulai + 0.4, s1), -0.5); muda.userData.atur(t, { kiri: 'jelas', kanan: 'pikir', lihat: [-0.7, 0], kejut: t > K.S(0) + 1.2 ? 1 : 0 });
    taruh(D, [0.3, garis(2.75, t), 0], hadir(t, s1, s2)); D.userData.layar(+halus(maju(t, p, 1.0)).toFixed(2));
    taruh(S, [4.2, 0.1, 0.4], 0.86 * hadir(t, s1 + 0.2, s2), -0.25); S.userData.atur(t, { kiri: 'jelas', kanan: 'pinggang', senyum: true, lihat: [-0.5, 0] }); taruh(sd, [4.2, 4.45, 0.4], hadir(t, K.W(1, 'senior') - 0.1, s2));
    taruh(E, [1.4, garis(2.75, t), 0], x3 ? hadir(t, s2, s3) : 0); E.userData.layar([+halus(maju(t, bd, 0.8)).toFixed(2), +halus(maju(t, tt, 0.9)).toFixed(2)]);
    U.forEach((o, i) => { taruh(o, [1.7, garis(4.15 - i * 1.4, t, i), 0], hadir(t, u[i])); taruh(tu[i], [-0.95, garis(4.45 - i * 1.4, t, i), 0.5], [0.55, 0.48][i] * hadir(t, u[i] + 0.3)); }); taruh(q, [1.7, garis(1.35, t, 2), 0], hadir(t, pn));
    kamBiasa(c, t, K);
    O.lencana('Pintu masuknya menyempit', LX, LY, hadir(t, K.S(0) + 0.8, s1 - 0.1)); O.lencana('Indeed, Mei 2025 – Mei 2026', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Stanford, data sampai Juni 2026', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Yang masuk makin sedikit', LX, LY, hadir(t, u[0], pn - 0.1)); O.lencana('Penelitian masih berjalan', LX, LY, hadir(t, pn));
  } };
}

// ---------- 4. tugas ----------
function tugas(K) {
  const scene = panggung({ atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' });
  const orang = tokoh(), B = robot({ nama: 'AI' }), T = balokTugas(), lp = label('1 PEKERJAAN', 3.2, TINTA, 0.4), ya = [centang(), centang(), centang()], X = [papan(3.0, 2.9, [['Fokus menulis', 0.33, ABU], ['kode', 0.33, ABU], ['−7%', 0.95, MERAH]]), papan(3.0, 2.9, [['Merancang', 0.33, ABU], ['software', 0.33, ABU], ['+10%', 0.95, HIJAU]])];
  scene.add(orang, B, ...T, lp, ...ya, ...X);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), bn = K.W(0, 'satu') - 0.1, am = K.W(1, 'diserahkan') - 0.3, w = ['memahami', 'memilih', 'bertanggung'].map((v) => K.W(2, v) - 0.1), x = [K.W(3, 'pekerjaan') - 0.1, K.W(3, 'Tapi') - 0.1];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t < bn ? 'pikir' : 'tunjuk', senyum: t > s2 && t < s3 });
    const k = halus(maju(t, am, 0.8)), g = hadir(t, K.mulai + 0.1, s3);
    T.forEach((o, i) => { const y = 3.55 - i * 0.9; taruh(o, i ? [-0.2, y, 0] : lompat([-0.2, y, 0], [3.65, 3.85, 0.4], 0.5, k), (i ? 0.92 : campur(0.92, 0.72, k)) * hadir(t, K.mulai + 0.1 + i * 0.12, s3)); });
    taruh(lp, [-0.2, 4.4, 0], g * (1 - k));
    taruh(B, [3.9, 0, 0.2], 0.9 * hadir(t, s1, s3), -0.2); B.userData.atur(t, { kiri: k > 0.5 ? 'atas' : 'jelas', kanan: k > 0.5 ? 'atas' : 'jelas', lihat: [k > 0.5 ? 0 : -0.6, 0.2] });
    ya.forEach((o, i) => taruh(o, [1.75, 2.65 - i * 0.9, 0.6], 0.42 * hadir(t, w[i], s3)));
    X.forEach((o, i) => taruh(o, [-0.35 + i * 3.7, garis(2.75, t, i), 0], 1.05 * hadir(t, x[i])));
    kamBiasa(c, t, K);
    O.lencana('Satu pekerjaan, banyak tugas', LX, LY, hadir(t, bn, s1 - 0.1)); O.lencana('Yang berulang: ke AI', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Yang ini masih butuh orang', LX, LY, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('Perkiraan BLS, 2025–2035', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 5. fakta ----------
function fakta(K) {
  const scene = panggung({ atas: '#9fe3e6', bawah: '#e2f8f8', tirai: '#6fcdd2', lantai: '#c3eeee' });
  const orang = tokoh(), P = [peti('SUDAH TERJADI', '#7fd9b0'), peti('PERKIRAAN', '#c3b5fb')], kartu = [label('Lowongan', 2.0, HIJAU, 0.36), label('Pekerja', 1.8, HIJAU, 0.36), label('2035', 1.6, UNGU, 0.42)], M = matahari(), A = awan(), q = tanya(), Dt = [papan(3.1, 2.3, [['AMERIKA', 0.48, BIRU], ['ada datanya', 0.34, ABU]]), papan(3.1, 2.3, [['INDONESIA', 0.48, MERAH], ['bisa berbeda', 0.34, ABU]])], V = [teman(), tokoh({ jaket: '#2fbf7f', rambut: '#22232e', rambut2: '#3a3c4d', panjang: true, kumis: false, kacamata: false })], dm = label('DATANYA MANA?', 4.2, TINTA, 0.5);
  scene.add(orang, ...P, ...kartu, M, A, q, ...Dt, ...V, dm);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), w = [K.W(1, 'Lowongan'), K.W(1, 'jumlah'), K.W(2, '2035')], cu = K.W(2, 'Seperti') - 0.2, ind = K.W(3, 'Kondisi') - 0.1, v = [K.W(4, 'pasti habis') - 0.2, K.W(4, 'pasti aman') - 0.2], mn = K.W(4, 'tanya') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kanan: t > mn ? 'jelas' : 'tunjuk' });
    P.forEach((o, i) => taruh(o, [-0.4 + i * 3.8, 0.75, 0], 1.08 * hadir(t, K.mulai + 0.1 + i * 0.2, s3)));
    kartu.forEach((o, i) => { const k = halus(maju(t, w[i] - 0.1, 0.8)), x = [-0.75, -0.1, 3.4][i]; taruh(o, lompat([x, 4.6, 0], [x + 0.1, [2.38, 3.0, 2.38][i], 0], 0.2, k), 0.95 * hadir(t, w[i] - 0.2, s3), 0); o.rotation.z = [0.06, -0.05, 0.05][i]; });
    taruh(M, [2.55, 4.0, 0], 0.72 * hadir(t, cu, s3)); M.userData.atur(t); taruh(A, [4.6, 4.0 + goyang(t), 0.2], 0.8 * hadir(t, cu + 0.3, s3)); A.userData.atur(t);
    Dt.forEach((o, i) => taruh(o, [-0.3 + i * 3.7, garis(2.5, t, i), 0], 1.05 * hadir(t, [s3, ind][i], s4))); taruh(q, [4.7, 4.2 + goyang(t, 0, 0.06), 0.4], 0.62 * hadir(t, ind + 0.4, s4));
    V.forEach((o, i) => { taruh(o, [0.1 + i * 3.6, 0, 0], 0.88 * hadir(t, s4 + i * 0.15)); o.userData.atur(t, { kiri: 'jelas', kanan: 'jelas', ucap: t > v[i] && t < (i ? mn : v[1]), bicara: t > v[i] && t < (i ? mn : v[1]) ? O.bicara : 0, lihat: [-0.4, 0], kejut: t > mn ? 1 : 0 }); });
    taruh(dm, [1.9, 4.55 + goyang(t), 0.3], hadir(t, mn));
    kamBiasa(c, t, K);
    O.gelembung('Pasti habis!', V[0], [0, 4.6, 0], hadir(t, v[0], mn - 0.1)); O.gelembung('Pasti aman!', V[1], [0, 4.6, 0], hadir(t, v[1], mn - 0.1));
    O.lencana('Dua jenis angka', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Sudah dihitung', LX, LY, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('Bisa meleset', LX, LY, hadir(t, cu, s3 - 0.1)); O.lencana('Ini data Amerika', LX, LY, hadir(t, s3 + 0.2, s4 - 0.1));
  } };
}

// ---------- 6. mulai ----------
function mulai(K) {
  const scene = panggung({ atas: '#ffb9d2', bawah: '#fff0f5', tirai: '#f58fb4', lantai: '#fad5e2' });
  const orang = tokoh(), B = robot({ nama: 'AI' }), bata = [['LOGIKA', BIRU, 0, 0], ['DATA', HIJAU, 1, 0], ['TES', JINGGA, 0.5, 1], ['JARINGAN', UNGU, 0, 2], ['WEB', MERAH, 1, 2]].map(([s, w, x, y]) => { const o = papan(2.0, 0.85, [[s, 0.38, '#ffffff']], { warna: w, tebal: 0.9, r: 0.12 }); o.userData.p = [-1.0 + x * 2.1, 0.98 + y * 0.92, 0]; return o; }), sl = papan(2.3, 0.95, [['2 + 2 = 5', 0.44, TINTA]]), no = silang(), J = kodeJelas(), W = warung(), T = teman(), Q = kasir(), bd = [['Keuangan', HIJAU], ['Kesehatan', MERAH], ['Pendidikan', BIRU]].map(([s, w]) => papan(3.6, 0.98, [[s, 0.5, '#ffffff']], { warna: w, tebal: 0.3 })), pl = label('+ KODE', 2.3, TINTA, 0.5);
  scene.add(orang, B, ...bata, sl, no, J, W, T, Q, ...bd, pl);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), sa = K.W(0, 'Tanpa') - 0.1, jl = K.W(1, 'pastikan') - 0.1, ks = K.W(2, 'Misalnya') - 0.1, w = ['keuangan', 'kesehatan', 'pendidikan'].map((v) => K.W(3, v) - 0.1), jd = K.W(3, 'Jadi') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    bata.forEach((o, i) => { const k = hadir(t, K.mulai + 0.1 + i * 0.35, s1); const p = o.userData.p; taruh(o, [p[0], p[1] + (1 - keluar(maju(t, K.mulai + 0.1 + i * 0.35, 0.5))) * 2, 0], k); });
    taruh(B, [4.1, 0, 0.2], 0.84 * (t < s1 ? hadir(t, sa, s1) : hadir(t, s1, s2)), -0.25); B.userData.atur(t, { kiri: 'jelas', kanan: 'jelas', lihat: [-0.6, 0], cemas: t > sa + 1.2 && t < s1 ? 1 : 0 });
    taruh(sl, [3.9, 4.15 + goyang(t), 0.4], hadir(t, sa + 0.3, s1)); taruh(no, [5.0, 4.5, 0.7], 0.5 * hadir(t, sa + 1.2, s1));
    taruh(J, [0.35, garis(2.75, t), 0], 0.95 * hadir(t, s1, s2)); J.userData.layar(Math.floor(jepit((t - jl) / 0.55 + 0.6, 0, 4)));
    taruh(W, [1.6, 0.35, -0.4], 1.05 * hadir(t, s2, s3)); taruh(T, [2.35, 0.75, -1.5], 0.85 * hadir(t, s2 + 0.2, s3), -0.1); T.userData.atur(t, { kiri: 'jelas', kanan: 'jelas', senyum: true }); taruh(Q, [0.45, 2.55, 0.45], 0.85 * hadir(t, ks, s3), 0.1); Q.userData.layar(Math.floor(jepit((t - ks) / 0.6, 0, 3)));
    bd.forEach((o, i) => taruh(o, [0.3, garis(4.0 - i * 1.3, t, i), 0], hadir(t, w[i]))); taruh(pl, [3.9, 2.7 + goyang(t), 0.3], 1.1 * hadir(t, s3 + 0.1));
    kamBiasa(c, t, K);
    O.lencana('1. Kuatkan dasar', LX, LY, hadir(t, K.S(0), s1 - 0.1)); O.lencana('2. Pahami tiap baris', LX, LY, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('3. Buat yang dipakai orang', LX, LY, hadir(t, s2 + 0.1, s3 - 0.1)); O.lencana('4. Dalami satu bidang', LX, LY, hadir(t, s3 + 0.1, jd)); O.lencana('Paham masalahnya', LX, LY, hadir(t, jd));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' });
  const orang = tokoh(), B = robot({ nama: 'AI' }), U = [papan(4.4, 1.2, [['Sebagian tugasnya', 0.44, HIJAU]]), papan(4.4, 1.2, [['Semua orangnya', 0.44, MERAH]])], tu = [centang(), silang()], G = kantor(), M = tokoh({ jaket: '#ef9a2d', rambut: '#22232e', rambut2: '#3a3c4d', kumis: false, kacamata: false }), tas = grup(kotak(1.1, 1.2, 0.5, UNGU, [0, 0, 0], 0.18), taruh(label('BEKAL', 1.0, '#ffffff', 0.26, TINTA), [0, 0, 0.27])), Q = [['Masih!', HIJAU], ['Ragu', JINGGA], ['Sudah tidak', MERAH]].map(([s, w]) => label(s, 3.5, w, 0.5)), L = laptop();
  scene.add(orang, B, ...U, ...tu, G, M, tas, ...Q, L);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), u = [K.W(0, 'Sebagian') - 0.1, K.W(0, 'Semua') - 0.1], bk = K.W(1, 'bekal') - 0.1, tq = K.W(2, 'programmer'), akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5)), m = halus(maju(t, s3 - 0.1, 0.6));
    taruh(orang, [campur(-4.1, -3.5, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    const mu = t < u[0] ? hadir(t, K.mulai + 0.1) : 1, tampil = t < s1 ? mu * (1 - halus(maju(t, s1 - 0.3, 0.3))) : hadir(t, s2 + 0.1); taruh(B, [campur(t < s1 ? campur(1.6, 4.6, halus(maju(t, u[0] - 0.3, 0.5))) : 4.6, 1.7, m), 0, 0.2], campur(t < s1 ? 0.8 : 0.85, 1.05, m) * tampil * (1 - z), -0.2 * (1 - m)); B.userData.atur(t, { kiri: 'jelas', kanan: d ? 'atas' : 'jelas', lihat: d ? [0, 0] : [-0.6, 0] });
    U.forEach((o, i) => { taruh(o, [1.1, garis(3.75 - i * 1.7, t, i), 0], hadir(t, u[i], s1)); taruh(tu[i], [-1.35, garis(4.15 - i * 1.7, t, i), 0.5], [0.6, 0.52][i] * hadir(t, u[i] + 0.4, s1)); });
    taruh(G, [1.3, 0.3, -0.9], 0.95 * hadir(t, s1, s2)); G.userData.sempit(campur(1, 0.25, halus(maju(t, bk + 0.6, 0.8)))); taruh(M, [campur(4.7, 3.9, halus(maju(t, bk + 0.6, 0.8))), 0.1, 0.9], 0.72 * hadir(t, s1 + 0.2, s2), -0.4); M.userData.atur(t, { kiri: 'jelas', kanan: t > bk ? 'atas' : 'turun', senyum: t > bk, lihat: [-0.6, 0] }); taruh(tas, [2.35, 1.35 + goyang(t), 1.5], 0.95 * hadir(t, bk, s2));
    Q.forEach((o, i) => { taruh(o, [[0.7, 1.1, 0.7][i], 3.95 - i * 1.2 + goyang(t, i, 0.06), 0.6], hadir(t, tq + 0.2 + i * 0.4, s3 - 0.05)); o.rotation.z = goyang(t, i, 0.03); });
    taruh(L, [2.3, 0.6, 0.9], 0.98 * z); L.userData.layar(+Math.min(7, Math.max(0, t - akhir) * 3).toFixed(1));
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Tugasnya berubah', LX, LY, hadir(t, u[0], s1 - 0.1)); O.lencana('Bekal pemula harus lebih kuat', LX, LY, hadir(t, bk, s2 - 0.1)); O.lencana('Masih jadi impianmu?', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#ffdf8f', bawah: '#fff8e3', tirai: '#f8c654', lantai: '#f7e5b5' });
  const orang = tokoh(), B = robot({ nama: 'AI' }), L = laptop(); scene.add(orang, B, L);
  taruh(orang, [-4.0, -0.98, 0.4], 1.08, 0.25); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(B, [4.0, -0.9, 0.5], 1.08, -0.3); B.userData.atur(0.9, { kiri: 'samping', kanan: 'jelas', lihat: [-0.7, 0] }); taruh(L, [0.1, -0.35, 0.6], 1.15); L.userData.layar(7); 
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['PROGRAMMER', 'DIGANTI AI?'], 'APA KATA DATANYA'); } };
}

export const BAB = { pembuka, sejarah, lowongan, pintu, tugas, fakta, mulai, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], sejarah: ['#ffdf8f', '#7a4a00'], lowongan: ['#a4ecbf', '#14603a'], pintu: ['#ffc3a6', '#8a3300'], tugas: ['#a9d3f5', '#134a7c'], fakta: ['#9fe3e6', '#0f5a60'], mulai: ['#ffb9d2', '#8f1f4b'], penutup: ['#c9c0fb', '#43259b'] };
