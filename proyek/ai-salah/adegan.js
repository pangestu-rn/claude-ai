// Tujuh bab "Kenapa AI bisa salah tapi terdengar yakin?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, bahan, bola, buku, campur, centang, cincin, grup, hadir, halus, jepit, kanvas, keluar, kotak, kotakBulat, kunci, layar,
  lompat, maju, panggung, papan, silang, tabung, taruh, tokoh, tulis,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', UNGU = '#6b4fd0', ABU = '#5b6785';
const kam = (c, p, l) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.06) => Math.sin(t * 1.8 + i * 1.7) * k;
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });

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
const hadirRobot = (r, t, p, a, b, s = 1, ry = -0.2) => taruh(r, p, s * hadir(t, a, b), ry);

// ---------- layar besar ----------
/** Layar 3D yang isinya digambar ulang menurut keadaan. Satuan gambar: 200 px per satuan. */
function monitor(w, h, gambar, warna = '#ffffff', bingkai = '#2a3963') {
  const g = grup(kotak(w + 0.2, h + 0.2, 0.18, bingkai, [0, 0, 0], 0.14));
  const k = kanvas(w * 200, h * 200, (x, cw, ch, s) => { kotakBulat(x, 0, 0, cw, ch, 22, warna); gambar(x, cw, ch, s ?? {}); });
  g.add(layar(w, h, k.tex, [0, 0, 0.1]));
  g.userData.layar = (s) => k.ulang(s);
  return g;
}
/** Obrolan: tanya di kanan, jawaban AI di kiri. jawab = baris teks, n = jumlah huruf yang sudah tampil. */
function obrolan(x, w, h, { tanya, jawab, n = 1e9, u = 44, ut = 42 }) {
  kotakBulat(x, 0, 0, w, 74, 22, UNGU); x.fillStyle = UNGU; x.fillRect(0, 40, w, 34); tulis(x, 'Obrolan dengan AI', 30, 40, 32, '#ffffff', 'left', 800);
  if (tanya) { x.font = `900 ${ut}px Figtree`; const lb = x.measureText(tanya).width + 56; kotakBulat(x, w - lb - 24, 98, lb, 84, 30, '#dbe6fa'); tulis(x, tanya, w - lb / 2 - 24, 142, ut, TINTA); }
  if (jawab && n > 0) {
    kotakBulat(x, 24, 206, w - 74, jawab.length * u * 1.42 + 44, 30, '#efeaff');
    let sisa = n;
    jawab.forEach((b, i) => { tulis(x, b.slice(0, Math.max(0, Math.floor(sisa))), 56, 206 + 22 + u * 0.71 + i * u * 1.42, u, TINTA, 'left', 800, w - 140); sisa -= b.length; });
  }
}
const ketik = (t, a, b, n) => Math.floor(kunci(t, [[a, 0], [b, n]], (k) => k));

// ---------- properti ----------
const orangLain = (jaket, rambut, rambut2, panjang) => tokoh({ jaket, rambut, rambut2, panjang, kacamata: false, kumis: false, celana: '#3a4058' });
function kaca(r = 0.8) {
  const lensa = tabung(r, r, 0.04, bahan('#d8f1ff', { transparent: true, opacity: 0.35 }), [0, 0, 0], 40); lensa.rotation.x = Math.PI / 2; lensa.castShadow = false;
  const gagang = kotak(0.22, 1.15, 0.22, '#8a5a2b', [r * 0.72 + 0.35, -r * 0.72 - 0.35, 0], 0.08); gagang.rotation.z = Math.PI / 4;
  return grup(cincin(r, 0.12, '#2a3963', [0, 0, 0]), lensa, gagang);
}
function palu() {
  const g = grup(tabung(0.38, 0.38, 1.15, '#8a5a2b', [0, 0, 0]), tabung(0.42, 0.42, 0.14, '#f2b632', [0, 0.36, 0]), tabung(0.42, 0.42, 0.14, '#f2b632', [0, -0.36, 0]), kotak(1.9, 0.2, 0.2, '#a9795a', [1.2, 0, 0], 0.08));
  return g;
}
function kucing() {
  const O = '#f3a95f', M = '#fff3e2', T = '#20222b';
  const kepala = grup(kotak(1.5, 1.2, 1.1, O, [0, 0, 0], 0.26), kotak(0.7, 0.42, 0.1, M, [0, -0.26, 0.54], 0.14), kotak(0.16, 0.1, 0.08, '#e8638c', [0, -0.12, 0.6], 0.03));
  for (const s of [-1, 1]) {
    const tl = grup(tabung(0.01, 0.3, 0.5, O, [0, 0, 0], 4)); tl.position.set(s * 0.48, 0.74, 0); kepala.add(tl);
    kepala.add(bola(0.13, T, [s * 0.38, 0.1, 0.5], 16), bola(0.045, '#ffffff', [s * 0.38 - 0.04, 0.15, 0.62], 8));
    for (const y of [-0.16, -0.32]) { const k = kotak(0.5, 0.025, 0.025, T, [s * 0.68, y, 0.55], 0.01); k.rotation.z = s * (y + 0.24) * 1.6; kepala.add(k); }
  }
  const topi = grup(tabung(0.01, 0.36, 0.8, '#6b4fd0', [0, 0, 0], 24), bola(0.12, '#ffd05c', [0, 0.42, 0], 14)); topi.position.set(0, 0.95, 0);
  kepala.add(topi); kepala.position.set(0, 1.75, 0.2);
  const ekor = grup(kotak(0.2, 1.1, 0.2, O, [0, 0.5, 0], 0.09)); ekor.position.set(0.6, 0.4, -0.3);
  const g = grup(kotak(1.15, 1.15, 0.95, O, [0, 0.65, 0], 0.28), kotak(0.62, 0.7, 0.1, M, [0, 0.62, 0.45], 0.16), kotak(0.34, 0.26, 0.45, M, [-0.3, 0.13, 0.42], 0.1), kotak(0.34, 0.26, 0.45, M, [0.3, 0.13, 0.42], 0.1), ekor, kepala);
  g.userData.atur = (t) => { ekor.rotation.z = -0.5 + Math.sin(t * 3) * 0.25; kepala.rotation.z = Math.sin(t * 1.7) * 0.08; };
  return g;
}
function pensil() {
  const uj = tabung(0.15, 0.02, 0.32, '#f3dfc8', [0, -0.86, 0], 12);
  return grup(tabung(0.15, 0.15, 1.4, '#f2b632', [0, 0, 0], 12), uj, tabung(0.155, 0.155, 0.22, '#e8638c', [0, 0.75, 0], 12), bola(0.045, TINTA, [0, -1.0, 0], 10));
}
function toga() {
  const p = kotak(1.7, 0.1, 1.7, '#2a3060', [0, 0.3, 0], 0.03); p.rotation.y = Math.PI / 4;
  return grup(tabung(0.62, 0.66, 0.4, '#2a3060', [0, 0.08, 0]), p, kotak(0.05, 0.62, 0.05, '#ffcf3f', [0.92, 0.02, 0.3], 0.02), bola(0.1, '#ffcf3f', [0.92, -0.3, 0.3], 10));
}
function bohlam() {
  return grup(bola(0.6, bahan('#ffd84d', { emissive: '#ffb300', emissiveIntensity: 0.35 }), [0, 0.3, 0]), tabung(0.28, 0.24, 0.42, '#8a96b8', [0, -0.42, 0]), tabung(0.3, 0.3, 0.06, '#5b6785', [0, -0.36, 0]), tabung(0.29, 0.29, 0.06, '#5b6785', [0, -0.5, 0]));
}
function dokumen(judul = 'Dokumen', w = '#3f8fe0') {
  const g = grup(kotak(1.25, 1.6, 0.12, '#ffffff', [0, 0, 0], 0.06), taruh(label(judul, 1.05, w, 0.19), [0, 0.52, 0.05]));
  for (let i = 0; i < 4; i++) g.add(kotak(i === 3 ? 0.55 : 0.95, 0.08, 0.04, '#c5cde0', [i === 3 ? -0.2 : 0, 0.16 - i * 0.22, 0.07], 0.02));
  return g;
}
function koran() {
  return grup(papan(1.7, 1.4, [['BERITA', 0.34, TINTA], ['HARI INI', 0.24, MERAH], ['▬▬▬▬▬', 0.2, '#c5cde0'], ['▬▬▬▬▬', 0.2, '#c5cde0']], { warna: '#fffaf0', tebal: 0.14, r: 0.04 }));
}
function risiko() {
  const palang = grup(kotak(0.85, 0.85, 0.2, '#ffffff', [0, 0, 0], 0.14), kotak(0.56, 0.18, 0.1, '#e2574c', [0, 0, 0.09], 0.03), kotak(0.18, 0.56, 0.1, '#e2574c', [0, 0, 0.09], 0.03));
  const koin = grup(tabung(0.42, 0.42, 0.14, '#f2b632', [0, 0, 0], 36)); koin.children[0].rotation.x = Math.PI / 2; koin.add(taruh(papan(0.5, 0.36, [['Rp', 0.3, '#7a5510']], { warna: '#ffd76a', tebal: 0.03, r: 0.01 }), [0, 0, 0.07]));
  const p = palu(); p.scale.setScalar(0.52); p.rotation.z = -0.5; p.position.set(-0.15, 0.62, 0);
  palang.position.set(-0.45, -0.25, 0.1); koin.position.set(0.48, -0.28, 0.1);
  return grup(palang, koin, p);
}

// ---------- 0. pembuka ----------
const NGAWUR = ['Prof. Tempo Lawas,', 'tahun 1987.', 'Sumber: Jurnal Waktu,', 'halaman 42.'];
function pembuka(K) {
  const scene = panggung({ atas: '#c9c0fb', bawah: '#eeeaff', tirai: '#a698f0', lantai: '#dcd5fa' });
  const orang = tokoh(), r = robot(), m = monitor(4.3, 2.75, (x, w, h, s) => obrolan(x, w, h, { tanya: 'Siapa penemu mesin waktu?', jawab: NGAWUR, ...s })), no = silang(), cap = label('SALAH TOTAL', 3.3, MERAH, 0.46);
  const jurnal = grup(kotak(1.5, 1.95, 0.4, '#e79a3c', [0, 0, 0], 0.06), taruh(papan(1.25, 0.9, [['Jurnal', 0.28], ['Waktu', 0.28]], { tebal: 0.04, warna: '#fffaf0' }), [0, 0.3, 0.2])), nihil = label('TIDAK PERNAH ADA', 3.4, MERAH, 0.34);
  scene.add(orang, r, m, no, cap, jurnal, nihil);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), judul = K.E(3) + 0.1, salah = K.W(1, 'salah'), tiada = K.W(2, 'tidak');
  return { scene, gambar(t, c, O) {
    taruh(orang, [campur(-4.1, -3.5, halus(maju(t, judul, 0.7))), 0, 0.2], 1, 0.1);
    orang.userData.atur(t, { kanan: t > judul ? 'tunjuk' : t > s3 ? 'pikir' : t > salah && t < s2 ? 'atas' : 'jelas', kiri: t > salah && t < s2 ? 'atas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [t > s3 && t < judul ? 0.2 : 0.7, 0], kejut: hadir(t, salah, s3) * 0.9, senyum: t < s1 || t > judul });
    hadirRobot(r, t, [campur(4.2, 1.9, halus(maju(t, s3 - 0.2, 0.6))), 0, 0], -1, judul + 0.1, 1);
    r.userData.atur(t, { kiri: t > s3 ? 'jelas' : 'samping', kanan: t > s3 ? 'jelas' : 'turun', lihat: [-0.7, 0], yakin: maju(t, K.W(0, 'sangat') - 0.1, 0.4), ucap: t > 0.5 && t < K.E(0) });
    taruh(m, [0.15, 3.0 + goyang(t), 0], hadir(t, 0.05, s2 - 0.05)); m.userData.layar({ n: ketik(t, 0.5, K.W(0, 'sangat') + 0.3, 68) });
    taruh(cap, [0.15, 2.45, 0.6], 1.1 * hadir(t, salah, s2 - 0.1, 0.3)); cap.rotation.z = 0.12;
    const hil = halus(maju(t, tiada + 0.1, 0.5));
    taruh(jurnal, [0.2, 3.0 + goyang(t), 0], 1.25 * hadir(t, s2 + 0.1, s3 - 0.1) * (1 - 0.25 * hil), Math.sin(t * 1.6) * 0.35);
    taruh(no, [0.2, 3.0, 0.9], 1.5 * hadir(t, tiada, s3 - 0.1)); taruh(nihil, [0.2, 1.35, 0.8], hadir(t, tiada + 0.25, s3 - 0.1));
    kam(c, kunci(t, [[0, [0, 3.1, 12.8]], [s1, [0.1, 3, 11.8]], [s2, [0, 3, 12]], [s3, [0, 3, 11.6]], [judul, [0, 3, 11.8]], [judul + 3.4, [0, 3, 11.4]]]), [0, 2.45, 0]);
    if (t > judul) O.judulBesar(['Kenapa AI', 'bisa salah', 'tapi yakin?'], 'DAN CARA MENGECEKNYA', 1230, 400, maju(t, judul, 0.9), '#43259b');
  } };
}

// ---------- 1. kasus nyata ----------
function kasus(K) {
  const scene = panggung({ atas: '#a9d3f5', bawah: '#e6f3fd', tirai: '#84b9e8', lantai: '#cfe4f6' });
  const orang = tokoh(), adv = orangLain('#3a4468', '#2f2a2a', '#4a4242'), r = robot(), pl = palu(), alas = grup(tabung(1.0, 1.1, 0.3, '#8a5a2b', [0, 0.15, 0], 40), tabung(0.8, 0.8, 0.1, '#a9795a', [0, 0.35, 0], 40));
  adv.userData.kepala.parent.add(kotak(0.2, 0.75, 0.06, '#b3261e', [0, 1.55, 0.45], 0.04));
  const th = papan(3.6, 1.5, [['2023', 0.68, BIRU], ['New York, Amerika', 0.32, ABU]]), dd = papan(4.2, 1.6, [['Denda', 0.34, ABU], ['US$ 5.000', 0.74, MERAH]]);
  const map = Array.from({ length: 6 }, (_, i) => dokumen(`Putusan ${i + 1}`, BIRU)), no = map.map(() => silang());
  scene.add(orang, adv, r, pl, alas, th, dd, ...map, ...no);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), s6 = K.S(6), jwb = K.W(3, 'AI'), denda = K.W(5, 'didenda');
  return { scene, gambar(t, c, O) {
    const akhir = halus(maju(t, s6 - 0.3, 0.5));
    taruh(orang, [-3.7, 0, 0.3], t < s1 ? hadir(t, K.mulai, s1 - 0.05) : hadir(t, s6 - 0.05), 0.12);
    orang.userData.atur(t, { kanan: t < s1 ? 'tunjuk' : 'jelas', kiri: t > s6 ? 'jelas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [t > s6 ? 0.3 : 0.7, 0] });
    taruh(adv, [-3.9, 0, 0.2], hadir(t, s1, s6 - 0.1), 0.15);
    adv.userData.atur(t, { kanan: t > s4 ? 'atas' : 'jelas', kiri: t > s4 ? 'atas' : 'turun', lihat: [0.8, t > s4 ? 0.2 : 0], kejut: hadir(t, s4 + 0.4), senyum: t < s4 });
    hadirRobot(r, t, [campur(4.1, 2.0, akhir), 0, 0], s1 + 0.15, 1e9);
    r.userData.atur(t, { kiri: t > s2 && t < s4 ? 'samping' : t > s6 ? 'jelas' : 'turun', kanan: t > s6 ? 'jelas' : 'turun', lihat: [-0.7, 0], yakin: maju(t, jwb, 0.4) * (1 - maju(t, s4 + 0.2, 0.4)), cemas: hadir(t, s4 + 0.5, s6 - 0.1), ucap: hadir(t, s2, K.E(2)) > 0.5 || (t > jwb && t < K.E(3)) });
    // palu hakim: di awal dan saat denda dijatuhkan
    const di = hadir(t, K.mulai, s1 - 0.1) + hadir(t, s5, s6 - 0.1), pukul = t < s1 ? K.W(0, 'Amerika') : denda;
    const ay = t < pukul - 0.35 ? 0 : t < pukul ? -halus((t - pukul + 0.35) / 0.22) * 0.7 + keluar((t - pukul + 0.12) / 0.12) * 0.7 * (t > pukul - 0.12) : -0.12 * Math.max(0, 1 - (t - pukul) * 4);
    taruh(alas, [0.5, 0.55, 0.8], di); taruh(pl, [0.5, 1.6 + goyang(t, 0, 0.02) - ay * 0.7, 0.8], di * 1.05); pl.rotation.z = -ay * 0.9 + 0.05;
    taruh(th, [0.9, 3.85 + goyang(t), 0], 1.05 * hadir(t, K.W(0, 'Amerika') - 0.5, s1 - 0.1)); taruh(dd, [0.3, 3.75 + goyang(t), 0], hadir(t, denda, s6 - 0.1));
    map.forEach((d, i) => {
      const p = [-1.55 + (i % 3) * 1.75, 3.85 - Math.floor(i / 3) * 1.95, 0], a = s2 + 0.25 + i * 0.28, x = s4 + 0.55 + i * 0.22;
      taruh(d, lompat([3.4, 1.8, 0.6], p, 0.8, halus(maju(t, a, 0.6))), hadir(t, a, s5 - 0.1) * (1 - 0.12 * maju(t, x, 0.3))); d.rotation.z = maju(t, x, 0.3) * (i % 2 ? 0.08 : -0.08);
      taruh(no[i], [p[0], p[1] - 0.15, 0.4], 0.85 * hadir(t, x, s5 - 0.1));
    });
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12]], [s4, [0, 3, 11.8]], [s5, [0, 3, 12]], [s6, [0, 3, 12]], [K.selesai, [0, 3, 11.4]]]), [0, 2.4, 0]);
    O.gelembung('Carikan contoh kasusnya, ya', adv, [0.6, 4.7, 0], hadir(t, s1 + 0.4, s2 - 0.1));
    O.gelembung('Kasus ini asli?', adv, [0, 4.7, 0], hadir(t, K.W(3, 'apakah'), s4 - 0.1));
    O.gelembung('Asli!', r, [0, 4.35, 0], hadir(t, jwb + 0.2, s4 - 0.1), '#d9d0ff');
    O.lencana('6 putusan ini tidak pernah ada', 990, 78, hadir(t, s4 + 1.2, s5 - 0.1));
    O.lencana('Halusinasi AI', 1010, 104, hadir(t, K.W(6, 'halusinasi') - 0.1), 'jawaban karangan yang terdengar meyakinkan');
  } };
}

// ---------- 2. menebak kata ----------
function tebak(K) {
  const scene = panggung({ atas: '#ffdf8f', bawah: '#fff4d6', tirai: '#f8c654', lantai: '#f7e5b5' });
  const orang = tokoh(), r = robot(), kc = kaca(0.95), W = ['#e2574c', '#3f8fe0', '#59c98f', '#a78bf0', '#f59ab5', '#ff9d4a'], bk = Array.from({ length: 12 }, (_, i) => buku(W[i % 6]));
  const PIL = [['timur', 97, '#1f9d63'], ['barat', 2, '#8a96b8'], ['utara', 1, '#8a96b8']];
  const kal = monitor(6.6, 1.0, (x, w, h, s) => { tulis(x, 'Matahari terbit dari sebelah', 40, 104, 68, TINTA, 'left'); kotakBulat(x, 990, 30, 290, 140, 26, s.isi ? '#1f9d63' : '#ffe9b0'); tulis(x, s.isi ? 'timur' : '?', 1135, 104, 74, s.isi ? '#ffffff' : '#7a4a00'); });
  const pil = monitor(4.9, 2.35, (x, w, h, { k = 0 }) => {
    tulis(x, 'Kata berikutnya?', 40, 56, 42, ABU, 'left', 800); tulis(x, 'angka ilustrasi', w - 40, 56, 30, '#7a86a3', 'right', 800);
    PIL.forEach(([q, n, c], i) => { const y = 148 + i * 118; tulis(x, q, 40, y, 56, TINTA, 'left'); kotakBulat(x, 230, y - 36, 540, 72, 20, '#eef1f8'); kotakBulat(x, 230, y - 36, Math.max(20, 540 * (n / 100) * k), 72, 20, c); tulis(x, `${Math.round(n * k)}%`, w - 40, y, 52, i ? ABU : HIJAU, 'right'); });
  });
  const ya = centang(), a = papan(3.7, 1.15, [['Kata paling mungkin', 0.36]]), b = papan(3.7, 1.15, [['Fakta yang sudah dicek', 0.32]]), ya2 = centang(), no2 = silang();
  scene.add(orang, r, kc, ...bk, kal, pil, ya, a, b, ya2, no2);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), timur = K.W(3, 'timur') - 0.15, bukan = K.W(5, 'bukan');
  return { scene, gambar(t, c, O) {
    const geser = halus(maju(t, s2 - 0.3, 0.6));
    taruh(orang, [campur(-3.6, -4.5, geser), 0, 0.2], campur(1, 0.88, geser), 0.15);
    orang.userData.atur(t, { kanan: t < s1 ? 'depan' : t > s4 && t < s5 ? 'atas' : 'jelas', bicara: O.bicara, ucap: O.ucap, lihat: [0.8, t > s2 ? 0.25 : 0], senyum: true });
    taruh(r, [campur(1.8, 4.5, geser), 0, 0], campur(1.12, 0.9, geser), -0.15);
    r.userData.atur(t, { kiri: t > s1 && t < s2 ? 'atas' : t > s3 ? 'samping' : 'turun', kanan: t > s1 && t < s2 ? 'atas' : 'turun', lihat: t < s1 ? [-0.3, 0] : [-0.7, 0.3], ucap: t > timur && t < K.E(3) + 0.2 });
    taruh(kc, [1.9 + Math.sin(t * 1.5) * 0.35, 3.2 + Math.cos(t * 1.9) * 0.2, 1.7], hadir(t, K.S(0), s1 - 0.05));
    bk.forEach((q, i) => { const k = maju(t, s1 + 0.2 + i * 0.26, 0.95); taruh(q, lompat([-3.2 + (i % 3) * 0.5, 1.0, 1.2], [1.8, 4.2, 0], 1.6, halus(k)), k > 0 && k < 1 && t < s2 ? 1.15 * (1 - 0.7 * halus((k - 0.7) / 0.3)) : 0); q.rotation.set(k * 3, k * 4, k * 5); });
    taruh(kal, [0, 4.5 + goyang(t, 0, 0.03), 0], 0.9 * hadir(t, s2, s5 - 0.1)); kal.userData.layar({ isi: t > timur ? 1 : 0 });
    taruh(pil, [0, 2.2 + goyang(t, 1, 0.03), 0.2], 0.98 * hadir(t, K.W(2, 'menebak') - 0.1, s5 - 0.1)); pil.userData.layar({ k: +keluar(maju(t, K.W(3, 'terbit'), 1.3)).toFixed(2) });
    taruh(ya, [2.95, 4.0, 0.6], 0.8 * hadir(t, K.W(4, 'tebakannya'), s5 - 0.1));
    taruh(a, [-0.3, 3.85 + goyang(t), 0.2], hadir(t, K.W(5, 'kata'))); taruh(ya2, [2.05, 3.85, 0.4], 0.8 * hadir(t, K.W(5, 'paling')));
    taruh(b, [-0.3, 2.1 + goyang(t, 1), 0.2], hadir(t, bukan)); taruh(no2, [2.05, 2.1, 0.4], 0.8 * hadir(t, bukan + 0.4));
    kam(c, kunci(t, [[K.mulai, [0, 3, 12.8]], [s1, [0, 3, 11.8]], [s2, [0, 3, 12.4]], [s4, [0, 3, 12.2]], [s5, [0, 3, 12.4]], [K.selesai, [0, 3, 11.9]]]), [0, 2.45, 0]);
    O.gelembung('timur!', r, [0, 4.35, 0], hadir(t, timur + 0.1, s4 - 0.1), '#d9d0ff');
  } };
}

// ---------- 3. kenapa dia yakin ----------
function yakin(K) {
  const scene = panggung({ atas: '#ffb9cf', bawah: '#ffeaf1', tirai: '#f58fb0', lantai: '#fbd6e2' });
  const orang = tokoh(), r = robot(), kc = kucing(), pn = pensil(), tanda = papan(1.7, 2.1, [['?', 1.6, '#8c1d45']]);
  const PIL = ['A. 3 Januari', 'B. 14 Maret', 'C. 9 Agustus', 'D. Tidak tahu'];
  const soal = monitor(4.6, 3.5, (x, w, h, { pilih }) => {
    tulis(x, 'Kapan kucing ini lahir?', w / 2, 74, 58, TINTA);
    PIL.forEach((q, i) => { const y = 142 + i * 134, on = pilih === i; kotakBulat(x, 40, y, w - 80, 112, 26, on ? '#ffd45e' : '#fdeef3'); tulis(x, q, 90, y + 60, 54, TINTA, 'left'); });
  });
  const kosong = papan(2.5, 2.5, [['Dikosongkan', 0.32, ABU], ['0', 1.1, MERAH], ['pasti', 0.3]]), isi = papan(2.5, 2.5, [['Menebak', 0.32, ABU], ['0 / 1', 0.95, HIJAU], ['siapa tahu benar', 0.28]]);
  const riset = papan(5.2, 2.2, [['Penelitian OpenAI, 2025', 0.32, ABU], ['“Why Language', 0.5], ['Models Hallucinate”', 0.5]]);
  const tb = papan(3.0, 1.4, [['Tebak saja', 0.48, '#ffffff']], { warna: '#1f9d63', tebal: 0.4, r: 0.2 }), tt = papan(3.0, 1.4, [['Tidak tahu', 0.48, '#5b6785']], { warna: '#dfe3ee', tebal: 0.4, r: 0.2 });
  const ukur = monitor(5.2, 2.7, (x, w, h, { a = 0 }) => [['Nada yakin', 1, UNGU], ['Bukti benar', 0.04, '#1f9d63']].forEach(([q, n, c], i) => { const y = 78 + i * 250; tulis(x, q, 50, y, 58, TINTA, 'left'); kotakBulat(x, 50, y + 50, w - 100, 92, 30, '#eef1f8'); kotakBulat(x, 50, y + 50, Math.max(36, (w - 100) * n * a), 92, 30, c); if (i) tulis(x, 'belum tentu ada', w / 2, y + 98, 42, ABU, 'center', 800); }));
  scene.add(orang, r, kc, pn, tanda, soal, kosong, isi, riset, tb, tt, ukur);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), s6 = K.S(6), s7 = K.S(7), lancar = K.W(2, 'menjawab'), tekan = K.W(6, 'menebak');
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.2, 0, 0.2], 0.95, 0.15);
    orang.userData.atur(t, { kanan: t > s4 && t < s5 ? 'pikir' : t > s7 ? 'tunjuk' : 'jelas', kiri: t > s7 ? 'jelas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: hadir(t, lancar, s3) * 0.6 });
    taruh(r, [4.2, 0, 0], 0.98, -0.2);
    const uji = t > s3 && t < s5;
    r.userData.atur(t, { kiri: uji ? 'tulis' : t > s6 && t < s7 ? 'samping' : t > lancar && t < s3 ? 'jelas' : 'turun', kanan: t > lancar && t < s3 ? 'jelas' : 'turun', lihat: [-0.7, uji ? -0.1 : 0], yakin: maju(t, lancar, 0.4) * (1 - maju(t, s3 - 0.1, 0.3)) + maju(t, s7, 0.4), ucap: t > lancar && t < K.E(2) });
    taruh(tanda, [0, 2.8 + goyang(t), 0], 1.1 * hadir(t, K.S(0), s1 - 0.1), Math.sin(t * 1.5) * 0.3);
    taruh(kc, [0, 0.55 + Math.abs(Math.sin(t * 3.2)) * 0.12, 0.3], 1.3 * hadir(t, s1, s3 - 0.1), Math.sin(t) * 0.12); kc.userData.atur(t);
    // kertas ujian
    const pil = t < s3 + 0.9 ? undefined : t < s4 - 0.3 ? Math.floor((t - s3) * 2.2) % 4 : 1;
    taruh(soal, [0, 2.75 + goyang(t, 0, 0.03), 0], 0.96 * hadir(t, s3, s4 - 0.05)); soal.userData.layar({ pilih: pil });
    taruh(pn, [2.75 + Math.sin(t * 9) * 0.06, 1.95, 1.1], uji && t < s4 ? hadir(t, s3 + 0.3, s4 - 0.05) : 0); pn.rotation.z = -0.75;
    taruh(kosong, [-1.35, 2.9 + goyang(t), 0], hadir(t, s4, s5 - 0.1), 0.06); taruh(isi, [1.55, 2.9 + goyang(t, 1), 0], hadir(t, K.W(4, 'sedangkan'), s5 - 0.1), -0.06);
    taruh(riset, [0, 3.1 + goyang(t), 0], hadir(t, s5, s6 - 0.1));
    const tk = hadir(t, tekan, tekan + 0.7, 0.2);
    taruh(tb, [0, 3.75, 0.2 - tk * 0.3], (1 + 0.08 * hadir(t, tekan)) * hadir(t, s6, s7 - 0.1)); taruh(tt, [0, 1.95, 0], (1 - 0.12 * hadir(t, tekan)) * hadir(t, s6 + 0.2, s7 - 0.1));
    taruh(ukur, [0, 2.9 + goyang(t, 0, 0.03), 0], 0.96 * hadir(t, s7)); ukur.userData.layar({ a: +keluar(maju(t, K.W(7, 'nada'), 1)).toFixed(2) });
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12.2]], [s3, [0, 3, 12]], [s5, [0, 3, 12.2]], [s7, [0, 3, 12.2]], [K.selesai, [0, 3, 11.8]]]), [0, 2.45, 0]);
    O.gelembung('14 Maret 2021!', r, [0, 4.35, 0], hadir(t, lancar + 0.2, s3 - 0.1), '#d9d0ff');
    O.lencana('Padahal cuma tebakan', 960, 220, hadir(t, lancar + 1, s3 - 0.1));
  } };
}

// ---------- 4. kapan harus curiga ----------
function curiga(K) {
  const scene = panggung({ atas: '#ffc3a6', bawah: '#ffeee4', tirai: '#f79f78', lantai: '#f8dac9' });
  const orang = tokoh(), W = ['#ff9f8f', '#ffd05c', '#8fc9f5', '#8fd18a'], NM = ['Angka & tanggal', 'Kutipan & link', 'Berita terbaru', 'Sehat, hukum, uang'];
  const isi = [papan(1.7, 1.35, [['37,42%', 0.42, MERAH], ['12-03-1894', 0.27]], { tebal: 0.14 }), grup(taruh(buku('#a78bf0'), [-0.35, 0.05, 0], 1.55), taruh(papan(0.9, 0.8, [['“ ”', 0.62, BIRU]], { tebal: 0.1 }), [0.52, -0.15, 0.25])), koran(), risiko()];
  const lapak = isi.map((m, i) => { m.position.set(0, 1.55, 0); return grup(kotak(1.95, 0.7, 1.3, W[i], [0, 0.35, 0], 0.12), m, taruh(papan(1.88, 0.5, [[NM[i], 0.24, TINTA]], { tebal: 0.06, r: 0.08 }), [0, 0.35, 0.68])); });
  scene.add(orang, ...lapak);
  const S = [1, 2, 3, 4].map((i) => K.S(i)), X = [-1.95, 0.15, 2.25, 4.35];
  return { scene, gambar(t, c, O) {
    const n = S.findLastIndex((s) => t >= s);
    taruh(orang, [-4.4, 0, 0.3], 0.95, 0.15);
    orang.userData.atur(t, { kanan: 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.8, 0], kejut: n === 3 ? 0.4 : 0 });
    lapak.forEach((g, i) => { const a = hadir(t, S[i] - 0.1, S[i + 1] ?? 1e9); taruh(g, [X[i], 1.1 + a * 0.3, a * 0.7], hadir(t, K.S(0) + 0.2 + i * 0.22) * (0.94 + 0.16 * a), -0.06 * i); isi[i].rotation.y = Math.sin(t * 2 + i) * 0.22 * (0.4 + a); });
    const px = kunci(t, [[K.S(0), 0], [S[0] + 0.4, -0.5], [S[1], -0.5], [S[1] + 0.6, 0], [S[2], 0], [S[2] + 0.6, 0.15], [S[3], 0.15], [S[3] + 0.6, 0.25]]);
    kam(c, [px, 3.1, kunci(t, [[K.mulai, 13], [S[0], 12.4], [K.selesai, 12]])], [px * 0.7, 2.45, 0]);
    const T = [['1. Angka dan tanggal spesifik', 'tanya: dari mana angkanya?'], ['2. Kutipan, judul buku, link', 'bisa terlihat asli, padahal karangan'], ['3. Berita terbaru', 'pengetahuannya bisa ketinggalan'], ['4. Kesehatan, hukum, uang', 'tanya ahlinya juga']];
    T.forEach(([a, b], i) => O.lencana(a, 1070, 116, hadir(t, S[i], (S[i + 1] ?? 1e9) - 0.1), b));
  } };
}

// ---------- 5. cara mengecek ----------
function cek(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d59b', lantai: '#cdf0da' });
  const orang = tokoh(), r = robot(), kc = kaca(0.95), besar = centang(), no = silang(), ya = centang(), no2 = silang(), dok = dokumen('Dokumen');
  const web = monitor(4.9, 3.2, (x, w, h, s) => {
    if (!s.buka) { obrolan(x, w, h, { tanya: 'Sumbernya dari mana?', jawab: ['Ini sumbernya:'], u: 50 }); kotakBulat(x, 56, 372, w - 180, 108, 30, s.klik ? '#24478c' : BIRU); tulis(x, 'jurnal-waktu.contoh/42', 56 + (w - 180) / 2, 428, 52, '#ffffff'); return; }
    kotakBulat(x, 30, 26, w - 60, 76, 38, '#eef1f8'); tulis(x, 'jurnal-waktu.contoh/42', 70, 66, 38, ABU, 'left', 800);
    tulis(x, '404', w / 2, 280, 230, MERAH); tulis(x, 'Halaman tidak ditemukan', w / 2, 460, 62, TINTA);
  });
  const jari = grup(kotak(0.3, 0.8, 0.26, '#f3dfc8', [0, -0.3, 0], 0.12), kotak(0.75, 0.7, 0.4, '#f3dfc8', [0.12, -0.95, 0], 0.16), kotak(0.8, 0.4, 0.46, BIRU, [0.12, -1.4, 0], 0.1)); jari.rotation.z = 0.35;
  const sA = papan(3.1, 2.1, [['Kata AI', 0.32, UNGU], ['Museum tutup', 0.32], ['21.00', 0.82, MERAH]]), sB = papan(3.1, 2.1, [['Situs resmi museum', 0.28, HIJAU], ['Museum tutup', 0.32], ['17.00', 0.82, HIJAU]]);
  const PESAN = ['Kalau tidak yakin,', 'bilang tidak tahu.'];
  const izin = monitor(4.9, 2.3, (x, w, h, { n = 0 }) => { tulis(x, 'Pesan untuk AI', 44, 60, 42, ABU, 'left', 800); kotakBulat(x, 34, 108, w - 68, 310, 34, '#eef1f8'); let q = n; PESAN.forEach((b, i) => { tulis(x, b.slice(0, Math.max(0, q)), 78, 200 + i * 116, 84, TINTA, 'left'); q -= b.length; }); });
  scene.add(orang, r, kc, besar, web, jari, no, sA, sB, ya, no2, dok, izin);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), s6 = K.S(6), s7 = K.S(7), buka = K.W(1, 'buka'), tanya = K.W(4, 'kamu'), lagi = K.W(4, 'Dia'), tempel = K.W(5, 'Tempelkan'), tulisan = K.W(6, 'kalau');
  return { scene, gambar(t, c, O) {
    taruh(orang, [-4.1, 0, 0.3], 0.97, 0.14);
    orang.userData.atur(t, { kanan: t < s1 ? 'depan' : t > s4 && t < s5 ? 'jelas' : t > tempel && t < s6 ? 'depan' : 'tunjuk', kiri: t > s7 ? 'jelas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: true });
    taruh(besar, [1.5, 2.9 + goyang(t), 0], 2.1 * hadir(t, K.S(0), s1 - 0.1), Math.sin(t * 1.5) * 0.25); taruh(kc, [-1.7, 3.0 + goyang(t), 1.1], 0.8 * hadir(t, K.S(0), s1 - 0.1));
    const klik = K.W(1, 'sendiri') + 0.1;
    taruh(web, [1.1, 2.7 + goyang(t, 0, 0.03), 0], hadir(t, s1, s3 - 0.1), -0.08); web.userData.layar({ klik: t > klik ? 1 : 0, buka: t > s2 - 0.1 ? 1 : 0 });
    taruh(jari, campur([4.4, 0.6, 0.9], [1.3, 2.1 - 0.12 * hadir(t, klik, klik + 0.35, 0.1), 0.9], halus(maju(t, buka - 0.2, 0.7))), 0.85 * hadir(t, buka - 0.2, s2 - 0.05));
    taruh(no, [3.7, 1.5, 0.7], 1.25 * hadir(t, K.W(2, 'jangan'), s3 - 0.1));
    taruh(sA, [-0.6, 2.75 + goyang(t), 0], hadir(t, s3, s4 - 0.1), 0.06); taruh(sB, [2.95, 2.75 + goyang(t, 1), 0], hadir(t, K.W(3, 'sumber'), s4 - 0.1), -0.06);
    taruh(no2, [0.75, 1.75, 0.6], 0.72 * hadir(t, K.W(3, 'situs'), s4 - 0.1)); taruh(ya, [4.35, 1.75, 0.6], 0.8 * hadir(t, K.W(3, 'situs') + 0.2, s4 - 0.1));
    // robot: ditanya ulang, diberi bahan, lalu mengaku tidak tahu
    const pinggir = halus(maju(t, s6 - 0.3, 0.5));
    taruh(r, [campur(2.4, 4.4, pinggir), 0, 0], campur(1.08, 0.9, pinggir) * hadir(t, s4), -0.2);
    r.userData.atur(t, { kiri: t > s5 && t < s6 ? 'depan' : 'turun', kanan: t > lagi && t < s5 ? 'atas' : t > s5 && t < s6 ? 'depan' : 'turun', lihat: [-0.7, t > s6 ? 0.1 : 0], yakin: maju(t, lagi, 0.4) * (1 - maju(t, s5 - 0.1, 0.3)), ucap: (t > lagi && t < K.E(4)) || (t > K.W(5, 'minta') && t < K.E(5)) || (t > K.W(6, 'bilang') && t < K.E(6)) });
    taruh(dok, t < tempel ? [-1.2, 2.4 + goyang(t), 0.9] : lompat([-1.2, 2.4, 0.9], [2.0, 1.75, 1.35], 1.0, halus(maju(t, tempel, 0.8))), hadir(t, s5, s6 - 0.1), 0.1);
    taruh(izin, [0.3, 2.9 + goyang(t, 0, 0.03), 0], hadir(t, s6)); izin.userData.layar({ n: ketik(t, tulisan, K.E(6) - 0.2, 36) });
    kam(c, kunci(t, [[K.mulai, [0, 3, 12.8]], [s1, [0, 3, 12]], [s3, [0, 3, 12.2]], [s4, [0, 3, 12]], [s6, [0, 3, 12.4]], [K.selesai, [0, 3, 11.9]]]), [0, 2.45, 0]);
    [[s1, s3, 'Buka sumbernya'], [s3, s5, 'Cocokkan dengan sumber lain'], [s5, s6, 'Beri dia bahan'], [s6, s7, 'Izinkan bilang tidak tahu']].forEach(([a, b, q], i) => O.lencana(`${i + 1}. ${q}`, 960, 78, hadir(t, a, b - 0.1)));
    O.gelembung('Kamu yakin?', orang, [0.3, 4.75, 0], hadir(t, tanya, s5 - 0.1));
    O.gelembung('Yakin!', r, [0, 4.35, 0], hadir(t, lagi + 0.2, s5 - 0.1), '#d9d0ff');
    O.gelembung('Menurut dokumen ini...', r, [0, 4.35, 0], hadir(t, K.W(5, 'minta'), s6 - 0.1), '#d9d0ff');
    O.gelembung('Saya tidak tahu.', r, [0, 4.35, 0], hadir(t, K.W(6, 'bilang') + 0.4), '#d9d0ff');
    O.lencana('Tetap cek lagi, ya', 960, 160, hadir(t, s7), 'mengurangi kesalahan, bukan menghilangkan');
  } };
}

// ---------- 6. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#b5e0fb', bawah: '#eaf6fe', tirai: '#8ccaf2', lantai: '#d3eaf8' });
  const orang = tokoh(), r = robot(), tg = toga(), ya = centang(), kc = kaca(0.95), W = ['#ffd05c', '#8fd18a', '#ff9f8f'], NM = ['Cari ide', 'Merangkum', 'Draf pertama'];
  const isi = [bohlam(), dokumen('Ringkasan', '#1f9d63'), pensil()]; isi[1].scale.setScalar(0.82); isi[2].rotation.z = -0.5;
  const lapak = isi.map((m, i) => { m.position.set(0, 1.5, 0); return grup(kotak(2.1, 0.62, 1.3, W[i], [0, 0.31, 0], 0.12), m, taruh(papan(2.02, 0.5, [[NM[i], 0.29, TINTA]], { tebal: 0.06, r: 0.08 }), [0, 0.31, 0.68])); });
  const fakta = monitor(4.4, 2.7, (x, w, h, { n = 0 }) => { tulis(x, 'Fakta penting', 44, 66, 56, BIRU, 'left'); ['Angka', 'Sumber', 'Tanggal'].forEach((q, i) => { const y = 178 + i * 132; kotakBulat(x, 44, y - 40, 80, 80, 20, n > i ? '#2fbf7f' : '#e3e8f3'); if (n > i) { x.beginPath(); x.moveTo(62, y); x.lineTo(80, y + 18); x.lineTo(108, y - 18); x.lineWidth = 12; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#ffffff'; x.stroke(); } tulis(x, q, 160, y + 4, 58, TINTA, 'left'); }); });
  const komen = monitor(5.0, 2.7, (x, w, h, { n = 0 }) => { tulis(x, 'Komentar', 44, 62, 50, ABU, 'left', 800); kotakBulat(x, 34, 116, w - 68, 380, 34, '#eef1f8'); x.beginPath(); x.arc(110, 200, 46, 0, 7); x.fillStyle = '#ff9d4a'; x.fill(); tulis(x, 'Kamu', 180, 200, 44, ABU, 'left', 800); let q = n; ['AI pernah bilang', 'kalau ikan bisa...'].forEach((b, i) => { tulis(x, b.slice(0, Math.max(0, q)), 74, 306 + i * 100, 72, TINTA, 'left'); q -= b.length; }); });
  r.userData.kepala.add(taruh(tg, [0, 1.72, 0], 1.05));
  scene.add(orang, r, ya, kc, ...lapak, fakta, komen);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), akhir = K.E(5) + 0.2, tahu = K.W(3, 'sok');
  return { scene, gambar(t, c, O) {
    const dadah = t > s5 - 0.1, da = [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0];
    taruh(orang, [campur(-3.9, -3.5, halus(maju(t, akhir, 0.7))), 0, 0.2], 1, 0.08);
    orang.userData.atur(t, { kanan: dadah ? da : t > s4 || t < s1 ? 'jelas' : t > s3 ? 'tunjuk' : t > s2 ? 'depan' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: dadah ? [0.1, 0] : [0.7, 0], senyum: true });
    const p3 = hadir(t, s3 - 0.05, s4 - 0.1);
    taruh(r, dadah ? [1.2, 0, 0.2] : [1.9, 0, 0], (hadir(t, K.mulai, s1 - 0.1) + p3 + hadir(t, s5 - 0.05, akhir + 0.1)) * 1.08, -0.15);
    r.userData.atur(t, { kanan: dadah ? [0.2, 2.4 + Math.sin(t * 9 + 1) * 0.25] : t > tahu ? 'jelas' : 'turun', kiri: t > tahu && !dadah ? 'jelas' : 'turun', lihat: dadah ? [0, 0] : [-0.6, 0], yakin: dadah ? 0 : t > s3 ? maju(t, tahu, 0.4) : 0 });
    taruh(tg, [0, campur(2.6, 1.7, keluar(maju(t, K.W(3, 'pintar') - 0.1, 0.4))), 0], t > K.W(3, 'pintar') - 0.1 && t < s4 ? 1.05 : 0);
    taruh(ya, [4.3, 3.7, 0.4], 1.0 * hadir(t, K.W(0, 'Tentu'), s1 - 0.1));
    ['mencari', 'merangkum', 'membuat'].forEach((q, i) => { const a = K.W(1, q); taruh(lapak[i], [-0.9 + i * 2.4, 1.1, 0], hadir(t, s1 + i * 0.15, s2 - 0.1) * (1 + 0.12 * hadir(t, a, a + 1.3)), -0.05); if (i !== 2) isi[i].rotation.y = Math.sin(t * 2 + i) * 0.25; });
    taruh(fakta, [1.5, 2.8 + goyang(t, 0, 0.03), 0], hadir(t, s2, s3 - 0.1), -0.08); fakta.userData.layar({ n: t < K.W(2, 'tetap') ? 0 : 1 + Math.floor((t - K.W(2, 'tetap')) / 0.4) });
    taruh(kc, [2.7 + Math.sin(t * 2) * 0.2, kunci(t, [[s2 + 0.5, 3.4], [s3 - 0.4, 1.9]]), 1.3], 0.8 * hadir(t, s2 + 0.3, s3 - 0.1));
    taruh(komen, [1.4, 2.8 + goyang(t, 0, 0.03), 0], hadir(t, s4, s5 - 0.1), -0.08); komen.userData.layar({ n: ketik(t, s4 + 0.5, K.E(4) - 0.3, 34) });
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12]], [s3, [0, 3, 11.9]], [s4, [0, 3, 12]], [K.selesai, [0, 3, 11.2]]]), [0, 2.45, 0]);
    O.lencana('Teman pintar, kadang sok tahu', 720, 110, hadir(t, tahu, s4 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 330, maju(t, akhir, 0.8), '#17507e');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#ffd98a', bawah: '#fff3d3', tirai: '#f7bf4d', lantai: '#f8e2a8' });
  const orang = tokoh(), r = robot(), no = silang(), p = papan(2.2, 1.3, [['1 + 1 = 3', 0.5]]);
  taruh(orang, [-3.8, -0.6, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'pikir', kiri: 'atas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(r, [3.6, -0.75, 0.5], 1.22, -0.25); r.userData.atur(0.5, { kiri: 'samping', kanan: 'atas', lihat: [-0.5, 0], yakin: 1 });
  taruh(p, [0.0, 1.35, 0.4], 1.15); p.rotation.z = 0.06; taruh(no, [1.15, 0.75, 0.8], 0.75);
  scene.add(orang, r, no, p);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['AI BISA SALAH', 'TAPI YAKIN'], 'KENAPA BISA BEGITU?'); } };
}

export const BAB = { pembuka, kasus, tebak, yakin, curiga, cek, penutup };
export const WARNA_BAB = { pembuka: ['#c9c0fb', '#43259b'], kasus: ['#a9d3f5', '#17417a'], tebak: ['#ffdf8f', '#7a4a00'], yakin: ['#ffb9cf', '#8c1d45'], curiga: ['#ffc3a6', '#8c2a12'], cek: ['#a4ecbf', '#14603a'], penutup: ['#b5e0fb', '#17507e'] };
