// Sembilan bab "Apa itu API?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, acak, bahan, bola, buatGembok, campur, centang, cincin, grup, hadir, halus, jepit, kanvas, keluar, kotak, kotakBulat, kunci, kunciEmas, layar,
  lompat, maju, panggung, papan, server, silang, tabung, taruh, tokoh, tulis, wajah,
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
const maling = () => tokoh({ jaket: '#2b2d3a', rambut: '#1b1c26', rambut2: '#2b2d3a', celana: '#1b1c26', kumis: false, kacamata: false });
const BIRU_LANGIT = '#5aa9f0';
function awanKecil(x, a, b, s, w = '#ffffff') { x.fillStyle = w; x.beginPath(); x.arc(a - 70 * s, b, 48 * s, 0, 7); x.arc(a, b - 34 * s, 68 * s, 0, 7); x.arc(a + 76 * s, b, 50 * s, 0, 7); x.fill(); x.fillRect(a - 70 * s, b, 146 * s, 49 * s); }
/** Isi layar aplikasi. Bagian bawah layar dikosongkan untuk wajahnya. */
const LAYAR = {
  hujan(x, w, ket = 'Besok hujan', bg = BIRU_LANGIT) { x.fillStyle = bg; x.fillRect(0, 0, w, 1230); awanKecil(x, w / 2, 270, 1.6); for (let i = 0; i < 5; i++) kotakBulat(x, 170 + i * 62, 390 + (i % 2) * 34, 16, 62, 8, '#dff1ff'); tulis(x, ket, w / 2, 560, 80, '#ffffff', 'center', 900, w - 50); },
  tanya(x, w) { x.fillStyle = '#7d8fb8'; x.fillRect(0, 0, w, 1230); tulis(x, 'Besok', w / 2, 180, 90, '#ffffff'); tulis(x, '?', w / 2, 430, 330, '#ffffff'); },
  derajat(x, w) { x.fillStyle = BIRU_LANGIT; x.fillRect(0, 0, w, 1230); tulis(x, '31°', w / 2 + 14, 150, 190, '#ffffff'); awanKecil(x, w / 2, 345, 1.05); for (let i = 0; i < 4; i++) kotakBulat(x, 216 + i * 50, 420 + (i % 2) * 20, 13, 46, 6, '#dff1ff'); tulis(x, 'Hujan ringan', w / 2, 560, 80, '#ffffff', 'center', 900, w - 50); },
  lama(x, w) { LAYAR.hujan(x, w, 'Hujan ringan', '#4f86c4'); tulis(x, 'Data 09.00', w / 2 - 40, 72, 58, '#ffe08a'); },
  kosong(x, w) { x.fillStyle = '#f2f4fa'; x.fillRect(0, 0, w, 1230); tulis(x, 'Tidak ada data', w / 2, 330, 72, '#98a3bd', 'center', 800); },
  peta(x, w) { x.fillStyle = '#d9efcf'; x.fillRect(0, 0, w, 1230); x.strokeStyle = '#ffffff'; x.lineWidth = 46; x.beginPath(); for (const [a, b, c, d] of [[0, 210, w, 330], [170, 0, 250, 700], [430, 0, 400, 700], [0, 540, w, 480]]) { x.moveTo(a, b); x.lineTo(c, d); } x.stroke(); x.strokeStyle = BIRU; x.lineWidth = 22; x.beginPath(); x.moveTo(215, 520); x.lineTo(192, 245); x.lineTo(420, 285); x.stroke(); x.fillStyle = '#e2574c'; x.beginPath(); x.arc(420, 215, 48, 0, 7); x.fill(); x.beginPath(); x.moveTo(378, 238); x.lineTo(420, 300); x.lineTo(462, 238); x.fill(); x.beginPath(); x.arc(215, 520, 30, 0, 7); x.fillStyle = BIRU; x.fill(); },
  masuk(x, w) { x.fillStyle = '#eef2fb'; x.fillRect(0, 0, w, 1230); tulis(x, 'Halo!', w / 2, 190, 120, TINTA); kotakBulat(x, 40, 330, w - 80, 130, 65, '#ffffff'); x.lineWidth = 6; x.strokeStyle = '#c5cde0'; x.stroke(); tulis(x, 'Masuk dengan Google', w / 2, 397, 54, TINTA, 'center', 800, w - 140); },
  ongkir(x, w) { x.fillStyle = '#fff1e0'; x.fillRect(0, 0, w, 1230); tulis(x, 'Cek ongkir', w / 2, 140, 92, JINGGA); [['Reguler', '12.000'], ['Kilat', '20.000'], ['Hemat', '9.000']].forEach(([a, b], i) => { kotakBulat(x, 40, 230 + i * 130, w - 80, 108, 24, '#ffffff'); tulis(x, a, 70, 286 + i * 130, 54, TINTA, 'left', 800); tulis(x, b, w - 70, 286 + i * 130, 54, HIJAU, 'right'); }); },
  obrol(x, w) { x.fillStyle = '#ece8ff'; x.fillRect(0, 0, w, 1230); kotakBulat(x, 130, 130, w - 170, 150, 40, JINGGA); tulis(x, 'Resep nasi goreng?', w / 2 + 45, 208, 50, '#ffffff', 'center', 800, w - 210); kotakBulat(x, 40, 340, w - 170, 230, 40, '#ffffff'); [0, 1, 2].forEach((i) => kotakBulat(x, 80, 385 + i * 56, [320, 280, 200][i], 26, 13, '#b9c6ea')); },
};
/** Aplikasi di HP: layar di atas, wajah di bawah, punya tangan dan kaki. */
function aplikasi(awal = 'hujan', warna = '#1b2350') {
  const W = '#ffffff', g = grup(), badan = grup(kotak(2.0, 3.0, 0.42, warna, [0, 0, 0], 0.2)), w = wajah(0.36, 0.14, 0.24, -0.72, TINTA);
  const k = kanvas(600, 920, (x, a, b, s) => { x.save(); x.beginPath(); x.roundRect(0, 0, a, b, 60); x.clip(); LAYAR[s ?? awal](x, a); x.fillStyle = W; x.fillRect(0, 640, a, 300); x.restore(); });
  badan.add(layar(1.8, 2.76, k.tex, [0, 0, 0.215]), w); badan.position.y = 1.95; g.add(badan);
  const kaki = [-0.42, 0.42].map((x) => { const o = kotak(0.3, 0.55, 0.34, warna, [x, 0.26, 0.03], 0.1); g.add(o); return o; });
  const tangan = [-1, 1].map((s) => { const o = grup(kotak(0.24, 0.75, 0.26, warna, [0, -0.3, 0], 0.11), bola(0.19, '#ffd9b0', [0, -0.74, 0], 14)); o.position.set(s * 1.08, -0.35, 0); badan.add(o); return o; });
  g.userData.atur = (t, { isi = awal, lihat = [0, 0], cemas = 0, kiri = 0.2, kanan = 0.2, jalan = 0 } = {}) => {
    k.ulang(isi); w.userData.atur(t, lihat, cemas); badan.position.y = 1.95 + Math.sin(t * 2.6) * 0.03 + jalan * Math.abs(Math.sin(t * 9)) * 0.08; badan.rotation.z = Math.sin(t * 1.7) * 0.015 + jalan * Math.sin(t * 9) * 0.03;
    tangan[0].rotation.z = -kiri + Math.sin(t * 3) * 0.05; tangan[1].rotation.z = kanan + Math.sin(t * 3 + 1) * 0.05; kaki.forEach((o, i) => (o.rotation.x = jalan * Math.sin(t * 9 + i * Math.PI) * 0.5));
  };
  g.userData.atur(0); return g;
}
/** Si loket: API. tutup 0..1 menurunkan pintu gulungnya. */
function loket(nama = 'API', warna = UNGU, ket) {
  const g = grup(), MUDA = '#fff4dc';
  g.add(kotak(3.0, 1.25, 1.3, warna, [0, 0.63, 0], 0.1), kotak(3.3, 0.18, 1.6, MUDA, [0, 1.32, 0.05], 0.06), kotak(3.0, 2.1, 0.2, '#2a2f52', [0, 2.3, -0.5], 0.04));
  for (const s of [-1, 1]) g.add(kotak(0.26, 2.1, 1.1, warna, [s * 1.37, 2.35, 0], 0.06));
  for (let i = 0; i < 7; i++) { const o = kotak(0.47, 0.16, 1.15, i % 2 ? '#ffffff' : warna, [-1.41 + i * 0.47, 3.3, 0.45], 0.04); o.rotation.x = 0.38; g.add(o); }
  g.add(taruh(papan(2.5, 0.82, [[nama, Math.min(0.6, 3.1 / nama.length), '#ffffff']], { warna, tebal: 0.3, r: 0.14 }), [0, 3.98, 0.1]));
  if (ket) g.add(taruh(papan(2.3, 0.56, [[ket, 0.32, TINTA]], { warna: MUDA, tebal: 0.08 }), [0, 0.8, 0.68]));
  const w = wajah(0.42, 0.17, -0.3, 2.45, '#ffffff'); w.children.forEach((e) => e.isGroup && (e.children[1].material = bahan(TINTA))); g.add(w);
  const pintu = grup(...Array.from({ length: 7 }, (_, i) => kotak(2.5, 0.25, 0.1, i % 2 ? '#c5cde0' : '#aab4cc', [0, -0.13 - i * 0.255, 0], 0.03))); pintu.position.set(0, 3.25, 0.32); g.add(pintu);
  const plat = taruh(papan(1.7, 0.62, [['TUTUP', 0.4, '#ffffff']], { warna: '#e2574c', tebal: 0.1 }), [0, 2.35, 0.48]); g.add(plat);
  g.userData.atur = (t, { lihat = [0, 0], cemas = 0, tutup = 0 } = {}) => { w.userData.atur(t, lihat, cemas); w.position.y = 2.45 + Math.sin(t * 2.2) * 0.04; w.visible = tutup < 0.6; pintu.visible = tutup > 0.01; pintu.scale.y = Math.max(0.01, tutup); taruh(plat, [0, 2.35, 0.48], tutup > 0.95 ? 1 : 0); };
  g.userData.atur(0); return g;
}
/** Si api: lidah api berwajah, bukan API yang dimaksud. */
function siApi() {
  const lidah = [['#f4511e', 0.85, 0], ['#ff9a2e', 0.62, 0.3], ['#ffd54a', 0.4, 0.55]].map(([c, r, z]) => { const p = []; for (let i = 0; i <= 16; i++) { const k = i / 16; p.push(new THREE.Vector2(r * Math.sin(Math.PI * Math.min(1, k * 0.94 + 0.06)) ** 0.8 * (1 - k * 0.45) + (k === 1 ? 0 : 0.015), k * r * 2.9)); } const m = new THREE.Mesh(new THREE.LatheGeometry(p, 28), new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, emissive: c, emissiveIntensity: 0.25 })); m.position.set(0, 0, z); m.castShadow = true; return m; });
  const w = wajah(0.2, 0.1, 0.98, 0.5), g = grup(...lidah, w);
  g.userData.atur = (t, { lihat = [0, 0], cemas = 0 } = {}) => { lidah.forEach((o, i) => { o.scale.set(1 + Math.sin(t * 7 + i) * 0.04, 1 + Math.sin(t * 9 + i * 2) * 0.07, 1); o.rotation.z = Math.sin(t * 5 + i * 1.3) * 0.06; }); w.userData.atur(t, lihat, cemas); }; g.userData.atur(0); return g;
}
const roda = (r, warna) => { const g = grup(); const d = tabung(r, r, 0.34, warna, [0, 0, 0], 32); d.rotation.x = Math.PI / 2; const p = tabung(r * 0.35, r * 0.35, 0.4, '#ffffff', [0, 0, 0], 24); p.rotation.x = Math.PI / 2; g.add(d, p); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, k = kotak(r * 0.34, r * 0.34, 0.32, warna, [Math.cos(a) * r * 1.08, Math.sin(a) * r * 1.08, 0], 0.04); k.rotation.z = a; g.add(k); } return g; };
/** Mesin rumit di belakang loket: roda gigi, pipa, dan lampu. */
function mesin(w = '#ef9a2d') {
  const R = [[0.75, -0.95, 1.5, w], [0.5, 0.28, 2.15, '#3f6fc4'], [0.62, 0.95, 1.05, '#2fbf7f'], [0.38, -0.2, 0.75, '#e2574c']].map(([r, x, y, c]) => { const o = roda(r, c); o.position.set(x, y, 0.55); return o; });
  const g = grup(kotak(3.7, 3.3, 0.9, '#55618a', [0, 1.65, 0], 0.14), ...R, ...[-1.4, 1.4].map((x) => tabung(0.18, 0.18, 0.9, '#8a96b8', [x, 3.6, 0])), ...[0, 1, 2].map((i) => bola(0.11, ['#ffcf3f', '#7fe9c0', '#ff8fb8'][i], [0.5 + i * 0.4, 2.9, 0.48], 12)));
  g.userData.atur = (t) => R.forEach((o, i) => (o.rotation.z = t * (i % 2 ? -1.6 : 1.1))); return g;
}
/** Kertas permintaan. */
const surat = (a, b, w = 2.0, c = '#fff6d8') => grup(papan(w, 1.15, [[a, 0.24, JINGGA], [b, 0.3, TINTA]], { warna: c, tebal: 0.08, r: 0.05 }));
/** Teks JSON. Keadaan: [jumlah baris tampil, baris yang disorot]. */
const ISI_JSON = [['{', ''], ['  "suhu": ', '31,'], ['  "cuaca": ', '"Hujan Ringan",'], ['  "kelembapan": ', '84'], ['}', '']];
const ISI_ASLI = [['{', ''], ['  "t": ', '31,'], ['  "hu": ', '84,'], ['  "weather_desc": ', '"Hujan Ringan"'], ['}', '']];
function barisJson(x, a, atas, [n, sorot], isi = ISI_JSON, u = 58) {
  isi.forEach(([k, v], i) => { if (i >= n) return; const y = atas + i * u * 1.5; if (Array.isArray(sorot) ? sorot.includes(i) : i === sorot) kotakBulat(x, 24, y - u * 0.7, a - 48, u * 1.4, 16, '#4a5aa8'); const q = k.trimStart(), g = 52 + (k.length - q.length) * u * 0.42; tulis(x, q, g, y, u, k.includes('"') ? '#8fd0ff' : '#ffffff', 'left', 800); const w = x.measureText(q).width; tulis(x, v, g + w + (v ? 16 : 0), y, u, v.startsWith('"') ? '#a5efb8' : '#ffd76a', 'left', 800); });
}
const json = (w = 3.9, u = 51) => papanUbah(w, 2.75, (x, a, b, s) => { kotakBulat(x, 0, 0, a, b, 24, '#1b2350'); kotakBulat(x, 0, 0, a, 92, 24, '#39457d'); tulis(x, 'JSON', a / 2, 48, 54, '#ffffff'); barisJson(x, a, 158, s, ISI_JSON, u); }, [5, -1], '#1b2350');
const lembar = (judul, isi, w = 3.6, warna = JINGGA, u = 58) => papanUbah(w, 0.85 + isi.length * 0.62, (x, a, b, n) => {
  kotakBulat(x, 0, 0, a, 136, 24, warna); tulis(x, judul, a / 2, 72, 66, '#ffffff', 'center', 900, a - 50);
  isi.forEach(([k, v], i) => { const y = 196 + i * 124; kotakBulat(x, 36, y + 52, a - 72, 4, 2, '#dfe5f3'); if (i >= n) return; tulis(x, k, 46, y + 2, u, v ? ABU : TINTA, 'left', 900, a - 90); if (v) tulis(x, v, a - 46, y + 2, u, TINTA, 'right', 900); });
}, isi.length);
/** Kartu pengenal: API key. */
function kartuKunci() { const k = taruh(kunciEmas(), [-0.62, -0.12, 0.2], 0.5); return grup(papan(2.5, 1.45, [['', 0.1]], { warna: '#ffffff', tebal: 0.12 }), taruh(label('API KEY', 2.5, TOSKA, 0.3), [0, 0.5, 0.05]), k, kotak(0.75, 0.13, 0.04, '#c5cde0', [0.62, -0.02, 0.08], 0.02), kotak(0.55, 0.13, 0.04, '#c5cde0', [0.52, -0.3, 0.08], 0.02)); }
function awan() { const m = '#ffffff'; return grup(bola(0.55, m, [-0.55, 0, 0]), bola(0.75, m, [0.05, 0.25, 0]), bola(0.58, m, [0.7, 0.02, 0]), kotak(1.5, 0.6, 0.8, m, [0.05, -0.2, 0], 0.28)); }
function satelit() { return grup(kotak(0.8, 0.8, 0.8, '#d8deec', [0, 0, 0], 0.1), ...[-1, 1].map((s) => grup(kotak(1.3, 0.62, 0.08, BIRU, [s * 1.15, 0, 0], 0.03), ...[0, 1].map((i) => kotak(0.05, 0.62, 0.1, '#ffffff', [s * (0.95 + i * 0.4), 0, 0], 0.01)))), tabung(0.36, 0.1, 0.26, '#ffffff', [0, -0.55, 0]), bola(0.1, '#e2574c', [0, 0.5, 0], 12)); }
const nomor = (n, ket, w) => grup(papan(2.6, 1.6, [[n, 0.78, w], [ket, 0.29, TINTA]], { tebal: 0.24 }), kotak(2.6, 0.16, 0.28, w, [0, -0.78, 0], 0.05));
/** Jendela browser. Keadaan: [alamat 0..1, baris JSON, sorotan]. */
const ALAMAT = 'bmkg.go.id/publik/cuaca/31.71.03.1001';
const jendela = () => papanUbah(6.2, 3.7, (x, a, b, [k, n, s]) => { kotakBulat(x, 0, 0, a, b, 24, '#1b2350'); kotakBulat(x, 0, 0, a, 150, 24, '#d5dcee'); ['#e2574c', '#ffcf3f', '#2fbf7f'].forEach((c, i) => { x.beginPath(); x.arc(48 + i * 48, 75, 16, 0, 7); x.fillStyle = c; x.fill(); }); kotakBulat(x, 200, 26, a - 236, 98, 49, '#ffffff'); tulis(x, ALAMAT.slice(0, Math.round(k * ALAMAT.length)), 240, 78, 50, TINTA, 'left', 800); barisJson(x, a, 230, [n, s], ISI_ASLI, 72); }, [0, 0, -1], '#d5dcee');
const web = () => papanUbah(3.7, 3.3, (x, a, b, s) => { kotakBulat(x, 0, 0, a, b, 24, BIRU_LANGIT); kotakBulat(x, 0, 0, a, 110, 24, '#134a7c'); tulis(x, 'Cuaca Hari Ini', a / 2, 58, 60, '#ffffff'); awanKecil(x, 200, 320, 1.2); for (let i = 0; i < 4; i++) kotakBulat(x, 130 + i * 44, 400, 12, 46, 6, '#dff1ff'); tulis(x, '31°', 530, 290, 170, '#ffffff'); tulis(x, 'Hujan ringan', 530, 420, 54, '#ffffff', 'center', 800); kotakBulat(x, 60, 530, a - 120, 90, 45, s ? KUNING : '#83bff3'); if (s) tulis(x, 'Sumber: BMKG', a / 2, 577, 56, TINTA); }, 0);
const UNGU_LATAR = { atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' };

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), H = aplikasi('hujan'), S = satelit(), A = awan(), X = [silang(), silang()], L = loket(), F = siApi(), XF = silang(), hujan = Array.from({ length: 9 }, () => kotak(0.07, 0.3, 0.07, '#5aa9f0', [0, 0, 0], 0.03));
  scene.add(orang, H, S, A, ...X, L, F, XF, ...hujan);
  const s1 = K.S(1), s2 = K.S(2), st = K.W(1, 'satelit') - 0.3, aw = K.W(1, 'mengukur') - 0.1, dr = K.W(1, 'Lalu') - 0.1, bk = K.W(2, 'Bukan') - 0.1, yk = K.W(2, 'Yuk') - 0.1, judul = K.E(2) + 0.1;
  return { scene, gambar(t, c, O) {
    const j = halus(maju(t, judul - 0.2, 0.5)), g = halus(maju(t, s2 - 0.1, 0.6));
    taruh(orang, [-4.2, 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: t > dr && t < s2 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: t < s1 || t > bk });
    taruh(H, [campur(campur(0.6, -1.2, g), -0.1, j), 0, 0.5], campur(campur(1.2, 0.85, g), 0.5, j) * hadir(t, 0.05), 0.05); H.userData.atur(t, { lihat: [t > s2 ? 0.7 : -0.3, 0], isi: t > s1 && t < s2 ? 'tanya' : 'hujan', cemas: t > dr && t < s2 ? 1 : 0, kanan: t > s2 ? 1.3 : 0.3 });
    taruh(A, [t < s1 ? 3.3 : 3.6, (t < s1 ? 4.1 : 2.1) + goyang(t), 0], (t < s1 ? hadir(t, 0.4, s1) : hadir(t, aw, s2))); hujan.forEach((o, i) => { const k = (t * 1.1 + acak(i)) % 1; taruh(o, [2.75 + (i % 5) * 0.32, 3.6 - k * 2.6, 0.1], hadir(t, 0.7, s1) * (1 - k * 0.5)); });
    taruh(S, [3.75, 4.1 + goyang(t, 1), -0.2], 0.85 * hadir(t, st, s2), Math.sin(t) * 0.25); taruh(X[0], [3.6, 4.05, 0.8], 0.8 * hadir(t, st + 0.7, s2)); taruh(X[1], [3.65, 2.1, 0.9], 0.8 * hadir(t, aw + 0.8, s2));
    taruh(L, [campur(2.15, 1.7, j), 0, 0], campur(0.96, 0.56, j) * hadir(t, s2), -0.15); L.userData.atur(t, { lihat: [-0.6, 0] });
    taruh(F, [campur(4.45, 3.5, j), 0.35, 1.2], campur(0.66, 0.5, j) * hadir(t, bk), -0.2); F.userData.atur(t, { lihat: [-0.6, 0], cemas: 1 }); taruh(XF, [4.4, 1.75, 1.7], 0.4 * hadir(t, bk + 0.4, judul));
    kam(c, kunci(t, [[0, [0, 3.1, 12.9]], [s1, [0, 3, 12.2]], [K.selesai, [0, 3, 11.7]]]));
    O.gelembung('Besok hujan!', H, [0, 3.75, 0], hadir(t, 0.9, s1 - 0.1)); O.gelembung('Kok bukan aku?', F, [-0.6, 3.0, 0], hadir(t, bk + 1.3, yk + 0.6));
    if (t > judul) O.judulBesar(['Apa itu API?'], 'BUKAN API YANG PANAS, YA', 1190, 300, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. loket ----------
function loketBab(K) {
  const scene = panggung({ atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' });
  const orang = tokoh(), kata = [['A', 'pplication', BIRU, 3.2], ['P', 'rogramming', JINGGA, 3.7], ['I', 'nterface', HIJAU, 2.8]].map(([a, b, w, l]) => grup(papan(1.1, 1.1, [[a, 0.85, '#ffffff']], { warna: w, tebal: 0.3 }), taruh(papan(l, 0.92, [[b, 0.6, w]], { tebal: 0.16 }), [0.6 + l / 2, 0, -0.05])));
  const L = loket(), H = aplikasi('tanya'), R = surat('MINTA', 'cuaca besok'), P = server(null), T = temanku(), H2 = aplikasi('hujan', '#8a3300'), tbl = label('TOMBOL', 2.0, JINGGA, 0.36), lap = label('API', 1.5, UNGU, 0.42), M = lembar('ATURAN LOKET', [['Apa yang boleh diminta'], ['Bagaimana cara meminta']], 4.2, UNGU, 56), cen = [centang(), centang()];
  scene.add(orang, ...kata, L, H, R, P, T, H2, tbl, lap, M, ...cen);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), mt = K.W(1, 'meminta') - 0.2, sp = K.W(2, 'Sesama') - 0.1, w = ['application', 'programming', 'interface'].map((q) => K.W(0, q) - 0.1), at = [K.W(3, 'Apa') - 0.1, K.W(3, 'bagaimana') - 0.1];
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > s1 });
    kata.forEach((o, i) => taruh(o, [-1.3, garis(4.0 - i * 1.25, t, i), 0.2], 1.1 * hadir(t, w[i], s1)));
    const b = t < s2;
    taruh(L, b ? [1.0, 0, -0.1] : [4.1, 0, -0.3], b ? 1.0 * hadir(t, s1, s2) : 0.95 * hadir(t, s3), b ? 0 : -0.15); L.userData.atur(t, { lihat: [b && t > mt + 0.6 ? 0.6 : -0.6, 0] });
    if (t < s2) { taruh(H, [-1.75, 0, 0.6], 0.82 * hadir(t, s1 + 0.2, s2), 0.25); taruh(P, [4.1, 0, -0.1], 0.85 * hadir(t, s1 + 0.4, s2), -0.25); }
    else { taruh(H, [-1.2, 0, 0.3], 0.95 * hadir(t, s2, s3), 0.15); taruh(P, [4.35, 0, 0], 0.8 * hadir(t, sp + 0.2, s3), -0.2); }
    H.userData.atur(t, { isi: b ? 'tanya' : 'hujan', lihat: [0.7, 0], kanan: 1.2 }); P.userData.atur(t, { lihat: [-0.6, 0], sibuk: 0.7 });
    const k = maju(t, mt, 1.1); taruh(R, k < 1 ? lompat([-0.9, 2.4, 1.1], [1.0, 2.0, 0.9], 0.8, halus(k)) : [1.0, 2.0, 0.9], 0.72 * hadir(t, mt - 0.3, s2));
    taruh(T, [0.75, 0, 0.1], 0.85 * hadir(t, s2, sp), -0.3); T.userData.atur(t, { kiri: 'tunjuk', lihat: [-0.7, 0], senyum: true }); taruh(tbl, [-0.2, 4.2 + goyang(t), 0.4], hadir(t, K.W(2, 'tombol') - 0.1, sp));
    taruh(H2, [1.25, 0, 0.2], 0.95 * hadir(t, sp, s3), 0.1); H2.userData.atur(t, { isi: 'peta', lihat: [0.7, 0], kanan: 1.4 }); taruh(lap, [2.85, 2.1 + goyang(t), 0.9], 1.05 * hadir(t, sp + 0.7, s3));
    taruh(M, [-0.1, garis(2.75, t), 0.1], 1.05 * hadir(t, s3)); M.userData.layar(at.filter((v) => t > v).length); cen.forEach((o, i) => taruh(o, [1.85, 2.93 - i * 0.68, 0.5], 0.42 * hadir(t, at[i] + 0.6)));
    kamBiasa(c, t, K);
    O.lencana('API = singkatan', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Loket resmi antarprogram', LX, LY, hadir(t, s1 + 0.4, s2 - 0.1)); O.lencana('Kamu: tombol dan layar', LX, LY, hadir(t, s2 + 0.2, sp - 0.1)); O.lencana('Sesama program: API', LX, LY, hadir(t, sp + 0.1, s3 - 0.1)); O.lencana('Ada aturannya', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 2. minta ----------
function minta(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e6faee', tirai: '#79d79d', lantai: '#c8f0d7' });
  const orang = tokoh(), L = loket('API CUACA', TOSKA, 'BMKG'), A = awan(), H = aplikasi('tanya'), R = surat('PERMINTAAN', 'Kel. Kemayoran', 2.4), J = json(), G = grup(papan(1.9, 1.7, [['', 0.1]], { tebal: 0.12 }), taruh(awan(), [0, 0.05, 0.2], 0.55)), X = silang(), buka = label('TERBUKA UNTUK UMUM', 3.6, HIJAU, 0.32);
  G.children[1].children.forEach((o) => (o.material = bahan('#8fb4ee')));
  scene.add(orang, L, A, H, R, J, G, X, buka);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tb = K.W(0, 'terbuka') - 0.1, tl = K.W(1, 'Tolong') - 0.1, tk = K.W(2, 'tapi') - 0.1, su = K.W(3, 'suhu') - 0.1, hj = K.W(3, 'hujan') - 0.1, ub = K.W(3, 'Aplikasinya') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: t > ub });
    const m = halus(maju(t, s1 - 0.1, 0.6)); taruh(L, [campur(1.2, 3.3, m), 0, -0.1], campur(1.08, 0.98, m) * hadir(t, K.mulai + 0.1, s3), -0.12 * m); L.userData.atur(t, { lihat: [-0.6 * m, 0] });
    taruh(A, [3.9, 4.0 + goyang(t), -0.6], 0.85 * hadir(t, K.S(0) + 0.3, s1)); taruh(buka, [1.2, 1.9 + goyang(t), 1.1], 0.9 * hadir(t, tb, s1));
    taruh(H, t < s2 ? [-1.1, 0, 0.4] : [3.6, 0, 0.2], t < s2 ? 1.0 * hadir(t, s1, s2) : 1.12 * hadir(t, s3), t < s2 ? 0.2 : -0.12); H.userData.atur(t, { isi: t > ub ? 'derajat' : 'tanya', lihat: [t < s2 ? 0.7 : -0.6, 0], kanan: t < s2 ? 1.3 : 0.2, kiri: t > s3 ? 1.2 : 0.2 });
    const k = maju(t, tl + 1.6, 1.0); taruh(R, k < 1 ? lompat([0.7, 3.2 + goyang(t), 1.0], [3.1, 2.1, 1.0], 0.6, halus(k)) : [3.1, 2.1, 1.0], campur(0.92, 0.7, k) * hadir(t, s1 + 0.6, s2));
    taruh(G, [-0.4, garis(2.6, t), 0.4], 1.1 * hadir(t, s2 + 0.2, tk)); taruh(X, [-0.4, 2.6, 1.0], 1.0 * hadir(t, s2 + 0.9, tk));
    const q = halus(maju(t, s3 - 0.1, 0.5)); taruh(J, [campur(-0.35, -0.2, q), garis(2.75, t), 0.3], 0.98 * hadir(t, tk)); J.userData.layar([Math.min(5, Math.floor((t - tk) * 2.6)), t < su ? -1 : t < hj ? 1 : t < ub ? 2 : -1]);
    kamBiasa(c, t, K);
    O.gelembung('Tolong, cuaca di sini!', H, [0.1, 3.75, 0], hadir(t, tl, s2 - 0.1));
    O.lencana('Contoh: API cuaca BMKG', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('1. Permintaan', LX, LY, hadir(t, s1 + 0.1, s2 - 0.1)); O.lencana('2. Jawaban berupa teks', LX, LY, hadir(t, tk, s3 - 0.1), 'Isi disederhanakan sebagai contoh'); O.lencana('3. Aplikasi mempercantik', LX, LY, hadir(t, ub));
  } };
}

// ---------- 3. dalam ----------
function dalam(K) {
  const scene = panggung({ atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' });
  const orang = tokoh(), L = loket(), M = mesin(), B = server(null, '#167d86'), H = aplikasi('hujan'), baru = label('MESIN BARU', 2.4, TOSKA, 0.36), sama = label('LOKET TETAP', 2.4, UNGU, 0.34), lain = [['peta', '#8a3300'], ['ongkir', '#14603a'], ['obrol', '#43259b']].map(([a, w]) => aplikasi(a, w)), T = temanku(), balok = [['Peta', BIRU], ['Cuaca', TOSKA], ['Login', JINGGA], ['Kodeku', UNGU]].map(([q, w]) => papan(2.5, 0.78, [[q, 0.46, '#ffffff']], { warna: w, tebal: 0.9 })), nol = [0, 1, 2].map((i) => label(['API', 'API', 'API'][i], 1.1, '#ffffff', 0.34, UNGU));
  scene.add(orang, L, M, B, H, baru, sama, ...lain, T, ...balok, ...nol);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), gt = K.W(1, 'mengganti') - 0.1, sl = K.W(1, 'Selama') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O);
    const p = t < s2 ? 1 : 0; taruh(L, p ? [1.35, 0, 0.7] : [1.0, 0, -0.6], p ? 0.86 * hadir(t, K.mulai + 0.1, s2) : 0.98 * hadir(t, s2, s3)); L.userData.atur(t, { lihat: [p ? -0.6 : Math.sin(t * 2) * 0.8, 0] });
    taruh(M, [3.55, 0, -0.9], 1.1 * hadir(t, K.S(0) + 0.6, gt + 0.4), -0.1); M.userData.atur(t); taruh(B, [3.95, 0, -0.5], 1.05 * hadir(t, gt + 0.5, s2), -0.15); B.userData.atur(t, { sibuk: 1, lihat: [-0.5, 0] });
    taruh(baru, [3.95, 4.5 + goyang(t), 0.3], hadir(t, gt + 0.7, s2)); taruh(sama, [1.35, 4.35 + goyang(t, 1), 0.9], hadir(t, sl + 0.3, s2));
    taruh(H, p ? [-1.35, 0, 0.7] : [-1.6, 0, 0.7], p ? 0.88 * hadir(t, K.mulai + 0.2, s2) : 0.75 * hadir(t, s2, s3), 0.2); H.userData.atur(t, { lihat: [0.7, 0], kanan: 1.2 });
    lain.forEach((o, i) => { taruh(o, [[-0.35, 2.75, 4.3][i], 0, [1.3, 1.2, 0.5][i]], [0.6, 0.62, 0.75][i] * hadir(t, s2 + 0.25 + i * 0.25, s3), [0.1, -0.15, -0.3][i]); o.userData.atur(t + i, { lihat: [i ? -0.6 : 0.6, 0.4], kiri: i ? 1.1 : 0.2, kanan: i ? 0.2 : 1.1 }); });
    taruh(T, [3.3, 0, 0.1], 0.92 * hadir(t, s3), -0.25); T.userData.atur(t, { kiri: 'tunjuk', lihat: [-0.7, 0.2], senyum: true });
    balok.forEach((o, i) => { const a = s3 + 0.1 + i * 0.4, k = keluar(maju(t, a, 0.45)); taruh(o, [0.2 + [0.05, -0.08, 0.06, 0][i], campur(6.5, 1.15 + i * 0.84, k), 0.1], maju(t, a, 0.1)); if (nol[i]) taruh(nol[i], [-1.35, 1.15 + i * 0.84, 0.7], 0.85 * hadir(t, a + 0.5)); });
    kamBiasa(c, t, K);
    O.gelembung('Aku cuma lihat loketnya', H, [0.1, 3.75, 0], hadir(t, K.S(0) + 1.3, s1 - 0.1)); O.gelembung('Tetap jalan!', H, [0.1, 3.75, 0], hadir(t, K.W(1, 'aplikasi') - 0.1, s2 - 0.1));
    O.lencana('Yang rumit ada di belakang', LX, LY, hadir(t, K.S(0) + 0.4, s1 - 0.1)); O.lencana('Mesin boleh diganti', LX, LY, hadir(t, gt, s2 - 0.1)); O.lencana('Satu loket, banyak aplikasi', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1)); O.lencana('Tidak mulai dari nol', LX, LY, hadir(t, s3 + 0.3));
  } };
}

// ---------- 4. mana ----------
function mana(K) {
  const scene = panggung({ atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f79f78', lantai: '#f8dac9' });
  const orang = tokoh(), H = ['peta', 'masuk', 'ongkir'].map((q, i) => aplikasi(q, ['#14603a', '#1b2350', '#8a3300'][i])), nama = [['PETA', HIJAU], ['LOGIN', BIRU], ['ONGKIR', JINGGA]].map(([q, w]) => label(q, 1.9, w, 0.38)), cap = [0, 1, 2].map(() => label('API', 1.2, UNGU, 0.42)), C = aplikasi('obrol', '#43259b'), L = loket(), B = ai(), R = [surat('TANYA', 'Resep?', 1.6), surat('JAWAB', 'Ini resepnya', 1.8, '#d9e8ff')];
  scene.add(orang, ...H, ...nama, ...cap, C, L, B, ...R);
  const s2 = K.S(2), a = [K.S(0), K.S(1), K.W(1, 'Cek') - 0.1], p = [K.W(0, 'API') - 0.1, K.W(1, 'API') - 0.1, K.W(1, 'Biasanya') - 0.1], kr = K.W(2, 'dikirim') - 0.2, ml = K.W(2, 'milik') - 0.2;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    H.forEach((o, i) => { taruh(o, [-1.35 + i * 2.6, 0, 0.1], 1.0 * hadir(t, i ? a[i] : K.mulai + 0.1, s2), 0.08 - i * 0.08); o.userData.atur(t + i, { lihat: [0, 0], kiri: 0.4, kanan: 0.4 }); taruh(nama[i], [-1.35 + i * 2.6, 4.1 + goyang(t, i), 0.3], hadir(t, a[i] + 0.2, s2)); taruh(cap[i], [-0.75 + i * 2.6, 3.45, 0.7], 0.9 * hadir(t, p[i], s2)); cap[i].rotation.z = 0.12; });
    taruh(C, [-1.7, 0, 0.5], 0.88 * hadir(t, s2), 0.2); C.userData.atur(t, { lihat: [0.7, 0], kanan: 1.2 }); taruh(L, [1.05, 0, -0.3], 0.85 * hadir(t, s2 + 0.2)); L.userData.atur(t, { lihat: [t > ml ? -0.6 : 0.6, 0] }); taruh(B, [4.05, 0, 0.1], 0.9 * hadir(t, s2 + 0.4), -0.25); B.userData.atur(t, { kiri: 'jelas', lihat: [-0.6, 0], ucap: t > ml });
    const k = halus(maju(t, kr, 1.3)), q = halus(maju(t, ml, 1.4)); taruh(R[0], lompat([-0.9, 2.6, 1.2], [3.2, 2.6, 1.2], 0.9, k), 0.75 * hadir(t, kr, ml)); taruh(R[1], lompat([3.3, 1.5, 1.2], [-0.7, 2.4, 1.2], 0.9, q), 0.75 * hadir(t, ml));
    kamBiasa(c, t, K);
    O.lencana('Dipakai diam-diam', LX, LY, hadir(t, K.S(0) + 0.3, s2 - 0.1)); O.lencana('Aplikasi AI juga', LX, LY, hadir(t, s2 + 0.2));
  } };
}

// ---------- 5. kunci ----------
function kunciBab(K) {
  const scene = panggung({ atas: '#9fe3e6', bawah: '#e2f8f8', tirai: '#6fcdd2', lantai: '#c3eeee' });
  const orang = tokoh(), L = loket(), G = buatGembok(), N = kartuKunci(), H = aplikasi('tanya'), C = lembar('CATATAN LOKET', [['Siapa', 'Aplikasi A'], ['Berapa kali', '1.250'], ['Tagihan', 'Rp50.000']], 4.5, TOSKA, 58), LB = loket('API CUACA', TOSKA, 'BMKG'), D = papanUbah(3.4, 1.9, (x, w, h, n) => { tulis(x, `${n}/60`, w / 2, 130, 150, n > 59 ? MERAH : HIJAU); kotakBulat(x, 40, 240, w - 80, 80, 40, '#e4e9f5'); if (n > 2) kotakBulat(x, 40, 240, (w - 80) * n / 60, 80, 40, n > 59 ? '#e2574c' : '#2fbf7f'); }, 0);
  const P = papanUbah(3.9, 2.5, (x, w, h) => { kotakBulat(x, 0, 0, w, h, 24, '#1b2350'); kotakBulat(x, 0, 0, w, 96, 24, '#39457d'); tulis(x, 'KODE PUBLIK', w / 2, 50, 54, '#ffffff'); [[300, '#8fd0ff'], [470, '#a5efb8']].forEach(([a, c], i) => kotakBulat(x, 50, 146 + i * 66, a, 30, 15, c)); kotakBulat(x, 34, 286, w - 68, 92, 18, '#8a2b36'); tulis(x, 'API_KEY = "abc123"', 60, 334, 58, '#ffffff', 'left', 900, w - 120); kotakBulat(x, 50, 424, 380, 30, 15, '#ffd76a'); }, 0, '#1b2350'), Z = maling(), topeng = kotak(1.5, 0.4, 0.08, '#14151d', [0, 0.92, 0.735], 0.05), T = papanUbah(2.6, 1.3, (x, w, h, n) => { tulis(x, 'TAGIHANMU', w / 2, 60, 58, ABU); tulis(x, `Rp${n.toLocaleString('id-ID')}`, w / 2, 170, 96, MERAH, 'center', 900, w - 40); }, 50000), X = silang();
  Z.userData.kepala.add(topeng);
  scene.add(orang, L, G, N, H, C, LB, D, P, Z, T, X);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ak = K.W(0, 'API key') - 0.1, isi = [K.W(1, 'siapa'), K.W(1, 'seberapa'), K.W(1, 'berapa tagihannya')], en = K.W(2, '60') - 0.2, ol = K.W(3, 'orang') - 0.1, tg = K.W(3, 'tagihannya') - 0.1, jg = K.W(3, 'Jadi') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t > ol && t < jg ? 0.9 : 0 });
    const m = halus(maju(t, s1 - 0.1, 0.5)); taruh(L, [campur(3.0, 4.0, m), 0, -0.1], campur(1, 0.85, m) * hadir(t, K.mulai + 0.1, s2), -0.12); L.userData.atur(t, { lihat: [-0.6, 0] }); taruh(G, [2.95, 2.2 + goyang(t), 1.0], 1.15 * hadir(t, K.S(0) + 0.5, ak + 1.4));
    taruh(H, t < s1 ? [-1.5, 0, 0.4] : [-1.4, 0, 0.5], t < s1 ? 0.95 * hadir(t, K.mulai + 0.2, s1) : 0.9 * hadir(t, s2, s3), 0.2); H.userData.atur(t, { isi: t > ak + 1.5 ? 'hujan' : 'tanya', lihat: [0.7, 0], kanan: 1.3, cemas: t > en + 1.4 ? 1 : 0 });
    const k = halus(maju(t, ak + 0.6, 0.9)); if (t < s1) taruh(N, lompat([0.5, 2.9, 1.0], [2.0, 2.3, 1.2], 0.4, k), 1.0 * hadir(t, ak, s1)); else { const z = halus(maju(t, ol + 0.2, 0.9)); taruh(N, lompat([0.1, 2.0, 1.0], [3.3, 1.55, 1.4], 0.8, z), 0.8 * hadir(t, s3 + 0.5, jg)); }
    taruh(C, [0.15, garis(2.7, t), 0.3], 0.98 * hadir(t, s1, s2)); C.userData.layar(isi.filter((v) => t > v - 0.1).length);
    const n = Math.round(60 * jepit((t - s2 - 1.5) / Math.max(0.5, en + 0.9 - s2 - 1.5))), tt = halus(maju(t, en + 1.1, 0.4)); taruh(LB, [3.8, 0, -0.1], 0.95 * hadir(t, s2, s3), -0.15); LB.userData.atur(t, { lihat: [-0.6, 0], tutup: tt * 0.45 }); taruh(D, [0.9, garis(3.65, t), 0.0], 0.86 * hadir(t, s2 + 0.8, s3)); D.userData.layar(n);
    taruh(P, [t < s3 ? 0 : -0.35, garis(2.7, t), 0.1], 1.02 * hadir(t, s3)); taruh(Z, [3.7, 0, 0.3], 0.92 * hadir(t, ol, jg), -0.3); Z.userData.atur(t, { kiri: 'jelas', lihat: [-0.6, 0], senyum: true }); taruh(T, [3.6, 3.3 + goyang(t), 0.4], 1.05 * hadir(t, jg - 0.05)); if (t > tg && t < jg) taruh(T, [1.7, 4.45 + goyang(t), 0.9], 0.92 * hadir(t, tg, jg)); T.userData.layar(Math.round(campur(50, 9750, halus(maju(t, tg + 0.2, 1.4)))) * 1000); taruh(X, [-0.35, 2.7, 0.9], 1.7 * hadir(t, jg + 0.6));
    kamBiasa(c, t, K);
    O.gelembung('Kartunya mana?', L, [-0.3, 4.65, 0], hadir(t, K.S(0) + 1.2, ak + 0.7));
    O.lencana('API key = kartu pengenal', LX, LY, hadir(t, ak, s1 - 0.1)); O.lencana('Semua tercatat', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1), 'Angka hanya contoh'); O.lencana('Ada batas pemakaian', LX, LY, hadir(t, s2 + 0.3, s3 - 0.1), '60 per menit per alamat IP'); O.lencana('Kunci bocor = bahaya', LX, LY, hadir(t, s3 + 0.2, tg - 0.1)); O.lencana('Jangan taruh di kode publik', LX, LY, hadir(t, jg + 0.2));
  } };
}

// ---------- 6. rusak ----------
function rusak(K) {
  const scene = panggung({ atas: '#ffb9d2', bawah: '#fff0f5', tirai: '#f58fb4', lantai: '#fad5e2' });
  const orang = tokoh(), L = loket(), H = aplikasi('kosong'), N = [['200', 'Berhasil', HIJAU], ['404', 'Tidak ditemukan', JINGGA], ['429', 'Terlalu sering', UNGU], ['500', 'Server bermasalah', MERAH]].map((a) => nomor(...a)), B = [aplikasi('kosong'), aplikasi('lama')], X = silang(), V = centang(), S = server(null);
  scene.add(orang, L, H, ...N, ...B, X, V, S);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), ik = K.W(0, 'aplikasi') - 0.2, a = [K.W(1, '200') - 0.1, K.W(1, '404') - 0.1, K.W(2, '429') - 0.1, K.W(2, '500') - 0.1], dt = K.W(3, 'menampilkan') - 0.1, ks = K.W(3, 'bukan') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { kejut: t < s1 ? 0.6 : 0, senyum: t > dt });
    taruh(L, [2.9, 0, -0.1], 1.02 * hadir(t, K.mulai + 0.1, s1), -0.1); L.userData.atur(t, { lihat: [-0.6, 0], tutup: halus(maju(t, K.S(0) + 0.3, 0.8)) }); taruh(H, [-1.0, 0, 0.4], 1.0 * hadir(t, K.mulai + 0.2, s1), 0.15); H.userData.atur(t, { isi: t > ik ? 'kosong' : 'tanya', lihat: [0.6, 0], cemas: t > K.S(0) + 0.9 ? 1 : 0, kanan: 1.1 });
    const aktif = a.findLastIndex((v) => t > v); N.forEach((o, i) => { taruh(o, [-0.95 + (i % 2) * 2.95, garis(3.85 - Math.floor(i / 2) * 1.95, t, i), 0.2], (i === aktif ? 1.12 : 1.0) * hadir(t, a[i], s3), 0.04); });
    taruh(S, [4.6, 0, -0.3], 0.66 * hadir(t, s1, s3), -0.35); S.userData.atur(t, { lihat: [-0.7, 0.3], panas: hadir(t, a[3], s3), cemas: t > a[3] ? 1 : 0 });
    B.forEach((o, i) => { taruh(o, [[3.6, 0.2][i], 0, 0.2], 1.05 * hadir(t, i ? dt - 0.8 : ks - 0.1), [-0.12, 0.05][i]); o.userData.atur(t + i, { lihat: [0, 0], cemas: i ? 0 : 1, kanan: i ? 0.6 : 0.2 }); }); taruh(V, [1.35, 3.65, 0.7], 0.66 * hadir(t, dt + 0.5)); taruh(X, [4.6, 3.5, 0.7], 0.65 * hadir(t, ks + 0.4));
    if (t > s3 && t < dt - 0.6) { taruh(H, [0.2, 0, 0.2], 1.05 * hadir(t, s3, dt - 0.5), 0.05); H.userData.atur(t, { isi: 'tanya', lihat: [0, 0] }); }
    kamBiasa(c, t, K);
    O.gelembung('Halo? Ada orang?', H, [0.1, 3.75, 0], hadir(t, ik, s1 - 0.1));
    O.lencana('Loket tutup, aplikasi ikut repot', LX, LY, hadir(t, K.S(0) + 0.9, s1 - 0.1)); O.lencana('Jawaban punya nomor', LX, LY, hadir(t, s1 + 0.1, s3 - 0.1)); O.lencana('Siap saat gangguan', LX, LY, hadir(t, s3 + 0.2));
  } };
}

// ---------- 7. coba ----------
function coba(K) {
  const scene = panggung({ atas: '#d3ec9a', bawah: '#f4fbe2', tirai: '#b5d96a', lantai: '#e3f2c2' });
  const orang = tokoh(), B = ai(), J = jendela(), L = loket('API CUACA', TOSKA, 'BMKG'), W = web(), tk = papan(2.7, 1.2, [['KODE?', 0.6, TINTA]], { tebal: 0.2 }), X = silang();
  scene.add(orang, B, J, L, W, tk, X);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), al = K.W(1, 'situs') - 0.2, sh = K.W(2, 'suhu') - 0.2, sb = K.W(3, 'cantumkan') - 0.1, tn = K.W(0, 'tanpa') - 0.1;
  return { scene, gambar(t, c, O) {
    pandu(orang, t, O, { senyum: true });
    taruh(L, [0.2, 0, 0], 1.0 * hadir(t, K.mulai + 0.1, s1)); L.userData.atur(t, { lihat: [-0.4, 0] }); taruh(tk, [3.6, 2.7 + goyang(t), 0.3], hadir(t, K.S(0) + 0.4, s1)); taruh(X, [3.6, 2.7, 0.9], 1.0 * hadir(t, tn, s1));
    taruh(J, [1.5, garis(2.75, t), 0], 1.02 * hadir(t, s1, s3)); J.userData.layar([+jepit((t - al) / 3.2).toFixed(2), t < s2 ? 0 : Math.min(5, Math.floor((t - s2) * 4)), t > sh ? [1, 3] : -1]);
    taruh(B, [3.9, 0, 0.3], 0.92 * hadir(t, s3), -0.25); B.userData.atur(t, { kiri: 'jelas', kanan: t > sb ? 'atas' : 'turun', lihat: [-0.7, 0] }); taruh(W, [0.25, garis(2.7, t), 0.1], 1.08 * hadir(t, s3 + 0.3)); W.userData.layar(+(t > sb));
    kamBiasa(c, t, K);
    O.gelembung('Siap, aku bantu!', B, [0, 4.35, 0], hadir(t, s3 + 0.6, sb - 0.2));
    O.lencana('Tanpa menulis kode', LX, LY, hadir(t, tn, s1 - 0.1)); O.lencana('1. Buka alamat API-nya', LX, LY, hadir(t, s1 + 0.2, s2 - 0.1), 'Tautan ada di deskripsi'); O.lencana('2. Cari suhu dan cuaca', LX, LY, hadir(t, s2 + 0.1, s3 - 0.1), 't = suhu, angka hanya contoh'); O.lencana('3. Bikin halaman sendiri', LX, LY, hadir(t, s3 + 0.2, sb - 0.1)); O.lencana('Cantumkan sumbernya', LX, LY, hadir(t, sb));
  } };
}

// ---------- 8. penutup ----------
function penutup(K) {
  const scene = panggung(UNGU_LATAR);
  const orang = tokoh(), L = loket(), H = aplikasi('tanya'), R = [surat('MINTA', 'cuaca', 1.6), surat('JAWAB', '31°, hujan', 1.7, '#d9e8ff')], lain = [['peta', '#14603a'], ['ongkir', '#8a3300'], ['obrol', '#43259b'], ['derajat', '#1b2350']].map(([a, w]) => aplikasi(a, w)), F = siApi();
  scene.add(orang, L, H, ...R, ...lain, F);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), jw = K.W(0, 'menjawab') - 0.3, mt = K.W(0, 'meminta') - 0.6, akhir = K.E(3) + 0.2;
  return { scene, gambar(t, c, O) {
    const d = t > s3 - 0.1, z = halus(maju(t, akhir - 0.2, 0.5));
    taruh(orang, [campur(-4.1, -3.5, z), 0, 0.4], 0.92, 0.12); orang.userData.atur(t, { kanan: d ? dadah(t) : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: d ? [0.1, 0] : [0.6, 0], senyum: true });
    taruh(L, t < s1 ? [3.2, 0, 0] : [campur(2.2, 2.2, z), 0, 0], t < s1 ? 1.0 * hadir(t, K.mulai + 0.1, s1) : campur(1.0, 0.68, z) * hadir(t, s3 - 0.1), -0.12); L.userData.atur(t, { lihat: [-0.6, 0] });
    taruh(H, t < s1 ? [-0.9, 0, 0.3] : [campur(-0.6, -0.4, z), 0, 0.5], t < s1 ? 0.95 * hadir(t, K.mulai + 0.2, s1) : campur(0.88, 0.62, z) * hadir(t, s3), 0.15); H.userData.atur(t, { isi: t > jw + 0.7 ? 'hujan' : 'tanya', lihat: [0.6, 0], kanan: d ? 2.4 : 1.2 });
    taruh(R[0], lompat([0.1, 2.6, 1.0], [2.9, 2.2, 1.0], 0.7, halus(maju(t, mt, 0.8))), 0.85 * hadir(t, mt - 0.2, jw)); taruh(R[1], lompat([2.9, 2.2, 1.0], [0.4, 2.7, 1.1], 0.7, halus(maju(t, jw, 0.8))), 0.85 * hadir(t, jw, s1));
    lain.forEach((o, i) => { taruh(o, [-1.75 + i * 2.05, 0, 0.1 + (i % 2) * 0.3], 0.88 * hadir(t, s1 + 0.1 + i * 0.3, s3 - 0.05), 0.12 - i * 0.1); o.userData.atur(t + i * 0.7, { lihat: [-0.3, 0.1], kiri: t > s2 ? 1.2 + Math.sin(t * 6 + i) * 0.5 : 0.3, kanan: 0.3 }); });
    taruh(F, [campur(4.55, 4.1, z), 0.4, 1.1], campur(0.68, 0.55, z) * hadir(t, s3), -0.2); F.userData.atur(t, { lihat: [-0.4, 0] });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.3]], [K.selesai, [0, 3, 12]]]));
    O.lencana('Program meminta, loket menjawab', LX, LY, hadir(t, K.S(0) + 0.3, s1 - 0.1)); O.lencana('Jarang terlihat, sering dipakai', LX, LY, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Tulis tebakanmu di komentar', LX, LY, hadir(t, s2 + 0.2, s3 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 215, maju(t, akhir, 0.8), '#43259b');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#a9d3f5', bawah: '#e9f5fe', tirai: '#84b9e8', lantai: '#cfe4f6' });
  const orang = tokoh(), L = loket(), F = siApi(), X = silang(); scene.add(orang, L, F, X);
  taruh(orang, [-4.0, -0.98, 0.4], 1.08, 0.25); orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'jelas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(L, [3.7, -0.75, 0], 0.92, -0.2); L.userData.atur(0.5, { lihat: [-0.6, 0] }); taruh(F, [0.35, 0.15, 0.8], 0.95, 0); F.userData.atur(0.5, { lihat: [0.5, 0], cemas: 1 }); taruh(X, [0.95, 1.8, 1.9], 0.5);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['API ITU', 'APA SIH?'], 'BUKAN YANG PANAS'); } };
}

export const BAB = { pembuka, loket: loketBab, minta, dalam, mana, kunci: kunciBab, rusak, coba, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], loket: ['#a9d3f5', '#134a7c'], minta: ['#a4ecbf', '#14603a'], dalam: ['#ffdf8f', '#7a4a00'], mana: ['#ffc3a6', '#8a3300'], kunci: ['#9fe3e6', '#0f5a60'], rusak: ['#ffb9d2', '#8f1f4b'], coba: ['#d3ec9a', '#4a6410'], penutup: ['#c9c0fb', '#43259b'] };
