// Delapan bab "Apa yang terjadi saat kamu membuka website?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  THREE, TINTA, acak, bahan, bola, buatGembok, buku, campur, centang, cincin, database, grup, hadir, halus, hp, jamTangan, jepit, kanvas, keluar, kotak, kotakBulat, kunci, kunciEmas,
  lompat, maju, paket, panggung, papan, pegas, permata, pipa, rak, router, server, silang, tabung, tanaman, taruh, tokoh, tulis, layar,
} from './panggung.js';

export const SITUS = 'tokobuku.contoh';
export const IP = '203.0.113.10';

// ---------- tampilan layar hp ----------
const WARNA_BUKU = ['#ff8f6b', '#5fb8f0', '#ffd05c', '#8fd18a'];
function halaman(x, w, h, { css = 1, tekan = 0, isi = 1 } = {}, y0 = 150) {
  const abu = '#cdd3df';
  const warna = (c) => (css > 0.5 ? c : abu);
  kotakBulat(x, 36, y0, w - 72, 90, css > 0.5 ? 26 : 0, warna('#3f6fc4'));
  tulis(x, 'Toko Buku', 66, y0 + 47, 44, '#ffffff', 'left');
  for (let i = 0; i < 4 * isi; i++) {
    const a = 36 + (i % 2) * ((w - 100) / 2 + 28), b = y0 + 118 + Math.floor(i / 2) * 372, lw = (w - 100) / 2;
    kotakBulat(x, a, b, lw, 346, css > 0.5 ? 26 : 0, css > 0.5 ? '#ffffff' : '#e8ebf1');
    kotakBulat(x, a + 46, b + 26, lw - 92, 186, css > 0.5 ? 12 : 0, warna(WARNA_BUKU[i]));
    kotakBulat(x, a + 70, b + 62, lw - 140, 18, 4, '#ffffffcc');
    kotakBulat(x, a + 24, b + 232, lw - 70, 18, css > 0.5 ? 9 : 0, css > 0.5 ? TINTA : '#9aa3b5');
    kotakBulat(x, a + 24, b + 272, lw - 48, 50, css > 0.5 ? 25 : 0, i === 0 && tekan ? '#1f9d63' : warna('#ffb648'));
    tulis(x, i === 0 && tekan ? 'Masuk!' : 'Beli', a + lw / 2, b + 298, 28, css > 0.5 && !(i === 0 && tekan) ? TINTA : '#ffffff');
  }
}
function layarBrowser(x, w, h, s) {
  x.fillStyle = '#eef3fb'; x.fillRect(0, 0, w, h);
  if (s.jenis === 'halaman') {
    kotakBulat(x, 36, 78, w - 72, 56, 28, '#ffffff');
    tulis(x, SITUS, w / 2, 107, 28, '#5b6785', 'center', 800);
    return halaman(x, w, h, s, 156);
  }
  tulis(x, 'Browser', w / 2, 260, 62, TINTA);
  kotakBulat(x, 40, 400, w - 80, 118, 59, '#ffffff');
  const teks = SITUS.slice(0, s.n ?? 0);
  if (teks) tulis(x, teks, 78, 461, 50, TINTA, 'left', 800);
  else tulis(x, 'ketik alamat', 78, 461, 44, '#a4aec4', 'left', 800);
  if (s.kursor) { x.font = `800 50px Figtree`; kotakBulat(x, 82 + (teks ? x.measureText(teks).width : 0), 432, 6, 58, 3, '#3f6fc4'); }
  kotakBulat(x, 150, 590, w - 300, 116, 58, s.tekan ? '#1f9d63' : '#3f6fc4');
  tulis(x, 'Buka', w / 2, 650, 52, '#ffffff');
  if (s.muat) for (let i = 0; i < 3; i++) { x.globalAlpha = (s.muat - 1) % 3 === i ? 1 : 0.3; x.beginPath(); x.arc(w / 2 - 50 + i * 50, 830, 15, 0, 7); x.fillStyle = '#3f6fc4'; x.fill(); x.globalAlpha = 1; }
}
const jari = () => grup(kotak(0.34, 0.95, 0.34, '#f3dfc8', [0, -0.5, 0], 0.16), kotak(0.62, 0.72, 0.46, '#f3dfc8', [0.12, -1.2, 0], 0.16), kotak(0.72, 0.5, 0.56, '#3f6fc4', [0.12, -1.72, 0], 0.14));
const kam = (c, p, l) => { c.position.set(...p); c.lookAt(...l); };

// ---------- 0. pembuka ----------
const BENUA = [
  [[-17, 15], [-6, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -3], [40, -16], [33, -27], [20, -35], [13, -18], [9, 0], [8, 5], [-8, 5]],
  [[-9, 37], [-9, 43], [0, 44], [-4, 48], [5, 52], [9, 57], [6, 61], [16, 69], [28, 71], [42, 67], [68, 70], [100, 77], [140, 73], [179, 68], [163, 60], [156, 52], [140, 54], [135, 44], [128, 39], [126, 35], [121, 38], [122, 30], [113, 22], [108, 19], [109, 12], [102, 13], [104, 2], [99, 9], [97, 17], [90, 22], [80, 14], [77, 8], [72, 20], [66, 25], [56, 27], [50, 30], [57, 24], [52, 16], [43, 13], [35, 29], [36, 36], [27, 37], [24, 38], [19, 41], [13, 45], [16, 39], [8, 44], [0, 39]],
  [[95, 5], [104, -2], [106, -6], [101, -2]], [[105, -6], [114, -7], [114, -8.6], [106, -7.6]], [[109, 1], [117, 7], [118, 1], [115, -4], [110, -2]], [[119, 1], [125, 1], [121, -1], [123, -5], [120, -5]], [[131, -1], [141, -3], [150, -10], [138, -8]],
  [[114, -22], [122, -18], [131, -12], [137, -15], [142, -11], [153, -27], [148, -38], [138, -35], [129, -32], [115, -34]],
  [[130, 31], [141, 36], [142, 43], [136, 36]], [[-5, 50], [1, 52], [-3, 58], [-6, 56]], [[44, -25], [50, -15], [48, -25]],
];
function bumi() {
  const k = kanvas(1400, 700, (x, w, h) => {
    x.fillStyle = '#6fbdf0'; x.fillRect(0, 0, w, h);
    x.lineJoin = 'round'; x.lineWidth = 9; x.fillStyle = x.strokeStyle = '#9ad67f';
    for (const b of BENUA) { x.beginPath(); b.forEach(([lo, la]) => x.lineTo(((lo + 180) / 360) * w, ((90 - la) / 180) * h)); x.closePath(); x.fill(); x.stroke(); }
  });
  const g = grup(new THREE.Mesh(new THREE.SphereGeometry(2, 64, 40), new THREE.MeshStandardMaterial({ map: k.tex, roughness: 0.7 })));
  g.children[0].castShadow = true;
  return g;
}
const titikBumi = (lo, la, r) => { const p = ((90 - la) * Math.PI) / 180, q = ((lo + 180) * Math.PI) / 180; return new THREE.Vector3(-r * Math.sin(p) * Math.cos(q), r * Math.cos(p), r * Math.sin(p) * Math.sin(q)); };

function pembuka(K) {
  const scene = panggung({ atas: '#ffcf9e', bawah: '#fdeedb', tirai: '#f7a97b', lantai: '#f6dcc0' });
  const orang = tokoh(), h = hp(layarBrowser, { n: 15 }), j = jari();
  const b = bumi(), pk = paket();
  const A = titikBumi(107, -6, 2), Z = titikBumi(5, 52, 2);
  const busur = (k) => { const v = A.clone().lerp(Z, k).normalize(); return v.multiplyScalar(2.05 + Math.sin(k * Math.PI) * 0.75); };
  const jejak = Array.from({ length: 34 }, (_, i) => bola(0.045, '#ffffff', busur(i / 33).toArray(), 10));
  jejak.forEach((d) => (d.castShadow = false));
  const pinA = bola(0.12, '#e2574c', A.toArray()), pinZ = bola(0.12, '#ffb648', Z.toArray());
  b.add(...jejak, pinA, pinZ);
  const pkb = paket(); b.add(pkb);
  scene.add(orang, h, j, b);
  const tap = K.W(0, 'ketuk'), muncul = K.W(0, 'halamannya'), jauh = K.S(2), balik = K.S(3), judul = K.E(3) + 0.15;
  return { scene, gambar(t, c, O) {
    const pindah = halus(maju(t, jauh - 0.15, 0.7)), kembali = halus(maju(t, balik - 0.35, 0.6));
    taruh(orang, [-2.5 - 7 * pindah + 7 * kembali - 0.9 * halus(maju(t, judul, 0.7)), 0, 0.3]);
    orang.userData.atur(t, { kiri: 'turun', kanan: t < jauh ? undefined : 'jelas', kananK: t < jauh ? ['turun', 'tunjuk', maju(t, 0.1, 0.4)] : t > judul ? ['jelas', 'tunjuk', maju(t, judul, 0.5)] : null, bicara: O.bicara, ucap: O.ucap, lihat: [t < jauh ? 0.8 : t > judul ? 0.7 : 0, 0], kejut: hadir(t, muncul, jauh) * 0.7, senyum: true });
    taruh(h, [2.1 + 8 * pindah, 2.75 + Math.sin(t * 1.7) * 0.05, 0], 1.12, -0.16);
    h.userData.layar(t < muncul ? { n: 15, tekan: t > tap } : { jenis: 'halaman' });
    const tekan = Math.sin(jepit((t - tap + 0.3) / 0.5) * Math.PI);
    taruh(j, [2.5 + 8 * pindah, 2.45 + 0.35 * tekan - (t > tap + 0.4 ? 3 * halus(maju(t, tap + 0.4, 0.4)) : 0), 0.95 - 0.35 * tekan], 1);
    const s = halus(maju(t, jauh, 0.6)) * (1 - halus(maju(t, balik - 0.45, 0.4)));
    taruh(b, [0, 2.75, 0], s);
    b.rotation.set(0.5, -2.8 + (t - jauh) * 0.05, 0);
    const k = halus(maju(t, jauh + 0.5, 2.4));
    jejak.forEach((d, i) => (d.visible = i / 33 <= k));
    const p = busur(k), q = busur(Math.min(1, k + 0.02));
    taruh(pkb, p.toArray(), 0.42);
    pkb.up.copy(p).normalize(); pkb.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize());
    pkb.userData.atur(t, { jalan: 1 });
    kam(c, kunci(t, [[0, [0.3, 3.3, 12.6]], [jauh, [0, 3.1, 11.6]], [jauh + 0.7, [0, 3.2, 11.8]], [balik, [0, 3.2, 11]], [judul, [0, 3.1, 12]], [judul + 3.5, [0, 3.1, 11.6]]]), [0, 2.55, 0]);
    O.lencana('Jakarta ke Amsterdam: ± 11.000 km', 960, 92, hadir(t, jauh + 1.2, balik - 0.3, 0.4));
    if (t > judul) O.judulBesar(['Apa yang terjadi', 'saat kamu buka', 'website?'], 'PERJALANAN SATU KLIK', 1240, 400, maju(t, judul, 0.9), '#8a3d12');
  } };
}

// ---------- 1. ketuk ----------
function ketuk(K) {
  const scene = panggung({ atas: '#a9cdfb', bawah: '#e6f0fd', tirai: '#7fb0f2', lantai: '#cfe0f7' });
  const orang = tokoh(), h = hp(layarBrowser, { n: 0 }), j = jari(), pk = paket();
  const tanya = [0, 1, 2].map((i) => papan(0.78, 0.78, [['?', 0.62, '#ffffff']], { warna: ['#e2574c', '#8f7bea', '#2fa7a0'][i], r: 0.2 }));
  const arah = grup(tabung(0.08, 0.1, 3, '#a9795a', [0, 1.5, 0], 12));
  [[2.65, 0.35, 0.12], [2.05, -0.35, -0.1], [1.45, 0.3, 0.06]].forEach(([y, x, r]) => { const p = papan(1.35, 0.46, [['?', 0.34, TINTA]], { warna: '#ffffff' }); p.position.set(x, y, 0.12); p.rotation.z = r; arah.add(p); });
  scene.add(orang, h, j, pk, arah, ...tanya);
  const ketik = K.W(1, 'alamatnya'), tap = K.W(2, 'diketuk'), keluarP = tap + 0.55, bayang = K.S(3), bingung = K.S(4);
  return { scene, gambar(t, c, O) {
    taruh(orang, [-3.3 - 5 * halus(maju(t, keluarP + 0.9, 0.9)), 0, 0], 1, 0.12);
    orang.userData.atur(t, { kananK: ['turun', 'tunjuk', maju(t, K.S(0), 0.5) * (1 - maju(t, tap, 0.5))], kiri: t > bayang ? 'pikir' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [0.8, t > keluarP ? -0.5 : 0] });
    const n = Math.floor(kunci(t, [[ketik, 0], [ketik + 1.7, 15]], (k) => k));
    taruh(h, [0, 2.7 + Math.sin(t * 1.6) * 0.04, 0], 1.14 * pegas(maju(t, K.mulai, 0.5)));
    h.userData.layar({ n, kursor: t < tap && Math.floor(t * 2.4) % 2, tekan: t > tap && t < tap + 0.5, muat: t > tap + 0.4 ? 1 + (Math.floor(t * 4) % 3) : 0 });
    const dekat = Math.sin(jepit((t - tap + 0.35) / 0.6) * Math.PI);
    taruh(j, [0.3, -0.2 + 2.35 * halus(maju(t, tap - 0.7, 0.4)) - 3 * halus(maju(t, tap + 0.35, 0.4)) + dekat * 0.1, 0.95 - 0.3 * dekat], 1);
    const k = maju(t, keluarP, 0.85), L = lompat([0.1, 2.0, 0.4], [3, 0, 0.9], 1.6, k);
    const jatuh = Math.max(0, 1 - Math.abs(t - keluarP - 0.95) / 0.18);
    taruh(pk, L, (0.25 + 0.95 * keluar(k)) * (t > keluarP ? 1 : 0), 0.15);
    pk.rotation.z = -k * Math.PI * 2 * (k < 1 ? 1 : 0);
    pk.userData.atur(t, { gepeng: jatuh, lihat: t > bingung ? [Math.sin((t - bingung) * 3.2), 0.1] : [-0.3, 0.3], cemas: t > bingung ? 1 : 0 });
    tanya.forEach((q, i) => { taruh(q, [2.1 + i * 0.95, 2.35 + (i === 1 ? 0.45 : 0) + Math.sin(t * 2.5 + i) * 0.07, 0.8], hadir(t, bingung + 0.35 + i * 0.22) * 0.85); q.rotation.z = Math.sin(t * 2 + i * 2) * 0.12; });
    taruh(arah, [4.75, 0, -0.5], hadir(t, bingung), -0.2);
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [ketik - 0.3, [0, 2.9, 11.5]], [ketik + 0.6, [0.1, 3.3, 8.8]], [tap, [0.1, 3.1, 8.8]], [keluarP + 0.7, [0.7, 2.9, 11]], [bayang, [1.2, 2.6, 10]], [bingung + 0.6, [1.6, 2.5, 9.4]], [K.selesai, [1.7, 2.5, 9]]]),
      kunci(t, [[K.mulai, [0, 2.5, 0]], [ketik + 0.6, [0.05, 2.75, 0]], [tap, [0.05, 2.6, 0]], [keluarP + 0.7, [0.7, 2.2, 0]], [bingung + 0.6, [1.9, 1.75, 0]]]));
    O.gelembung('Tolong ambilkan halaman ini!', pk, [0, 1.7, 0], hadir(t, K.W(2, 'tolong'), bayang - 0.1));
    O.gelembung('Paket permintaan', pk, [0, 1.7, 0], hadir(t, bayang + 0.7, bingung), '#ffb648');
  } };
}

// ---------- 2. dns ----------
const daftarHp = (x, w, h, s) => {
  x.fillStyle = '#fffaf0'; x.fillRect(0, 0, w, h);
  tulis(x, s.judul, w / 2, 130, 56, TINTA);
  s.baris.forEach(([a, b, nyala], i) => {
    const y = 210 + i * 196;
    kotakBulat(x, 34, y, w - 68, 172, 30, nyala ? '#ffcf5c' : '#ffffff');
    tulis(x, a, 66, y + 58, 42, TINTA, 'left', 900, w - 130);
    tulis(x, b, 66, y + 118, 40, nyala ? '#a03c10' : '#7a86a3', 'left', 800, w - 130);
  });
};
function dns(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const kNama = papan(3.7, 1.7, [['Untuk manusia', 0.24, '#a03c10'], [SITUS, 0.46]], {}), kAngka = papan(3.7, 1.7, [['Untuk komputer', 0.24, '#3f6fc4'], [IP, 0.5]], {});
  const orang = tokoh();
  const lap = grup(kotak(1.9, 1.2, 0.12, '#2a3963', [0, 1.1, 0], 0.08), kotak(1.7, 1.0, 0.05, '#cfe9ff', [0, 1.1, 0.06], 0.05), kotak(2.1, 0.12, 1.2, '#dfe5f2', [0, 0.4, 0.6], 0.05), taruh(papan(1.5, 0.8, [['01001', 0.3, '#3f6fc4'], ['10110', 0.3, '#3f6fc4']], { warna: '#cfe9ff', tebal: 0.03 }), [0, 1.1, 0.09]));
  const kontak = hp(daftarHp, { judul: 'Kontak', baris: [] }), catatan = hp(daftarHp, { judul: 'Catatan HP', baris: [] });
  const d = server('DNS', '#c9721f'), pk = paket(), meja = grup(kotak(4.2, 1.15, 1.1, '#fffaf0', [0, 0.58, 0], 0.12), kotak(4.5, 0.18, 1.35, '#e79a3c', [0, 1.2, 0], 0.07));
  const kartu = papan(2.1, 0.7, [[IP, 0.32, '#ffffff']], { warna: '#e2574c', tebal: 0.12 }), x1 = silang();
  scene.add(kNama, kAngka, orang, lap, kontak, catatan, d, pk, meja, kartu, x1);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), s6 = K.S(6), bilang = K.W(6, '203.0.113.10');
  return { scene, gambar(t, c, O) {
    const naik = halus(maju(t, s2 - 0.2, 0.6));
    taruh(kNama, [-2.5 - naik * 0.7, 4.0 + Math.sin(t * 1.6) * 0.04, 0], hadir(t, K.S(0) - 0.2, s3 - 0.1), 0.08);
    taruh(kAngka, [2.5 + naik * 0.7, 4.0 + Math.sin(t * 1.6 + 1) * 0.04, 0], hadir(t, K.W(1, 'alamat'), s3 - 0.1), -0.08);
    taruh(orang, [-2.5, 0, 0], 0.74 * hadir(t, K.S(0) - 0.6, s2 - 0.1));
    orang.userData.atur(t, { kanan: 'atas', kiri: 'atas', bicara: O.bicara, ucap: O.ucap, lihat: [0.2, 0.5], senyum: true });
    taruh(lap, [2.6, 0, 0], 1.35 * hadir(t, s1 + 0.2, s2 - 0.1), -0.1);
    const kMeja = hadir(t, s2, s3 - 0.1), kMeja2 = hadir(t, s5 - 0.2);
    taruh(d, t < s3 ? [0, 0, 0] : [2.0, 0, -0.6], t < s3 ? kMeja : kMeja2);
    d.userData.atur(t, { sibuk: t > s6 - 0.6 ? 1 : 0.4, lihat: t > s5 ? [-0.8, -0.4] : [Math.sin(t * 1.5) * 0.6, 0.3] });
    taruh(meja, [2.0, 0, 0.75], kMeja2);
    const cari = K.W(3, 'cari'), dapat = K.W(3, 'keluar');
    taruh(kontak, [1.6, 2.7, 0.4], 1.18 * hadir(t, s3, s4 - 0.1), -0.12);
    kontak.userData.layar({ judul: 'Kontak', baris: [['Ibu', '0812-xxxx-1100'], ['Andi', '0813-xxxx-2200', t > cari && t < dapat + 9], ['Pak RT', '0815-xxxx-3300'], ['Sinta', '0817-xxxx-4400'], ['Kurir', '0819-xxxx-5500']] });
    const diKontak = t >= s3 - 0.1 && t < s4;
    if (diKontak) { taruh(orang, [-2.5, 0, 0.2], hadir(t, s3, s4 - 0.1)); orang.userData.atur(t, { kananK: ['turun', 'tunjuk', maju(t, s3 + 0.2, 0.5)], bicara: O.bicara, ucap: O.ucap, lihat: [0.8, 0.1] }); }
    taruh(catatan, [-1.2, 2.7, 0], 1.15 * hadir(t, s4, s5 - 0.1), 0.1);
    catatan.userData.layar({ judul: 'Catatan HP', baris: [['berita.contoh', '198.51.100.7'], ['resep.contoh', '198.51.100.22'], ['cuaca.contoh', '192.0.2.41'], [SITUS, 'tidak ada', t > s4 + 1.2]] });
    taruh(x1, [0.75, 1.75, 0.6], 0.9 * hadir(t, s4 + 1.3, s5 - 0.1));
    const datang = maju(t, s5 - 0.2, 1.5), xp = campur(-6.5, -1.9, keluar(datang));
    const terima = maju(t, bilang + 0.1, 0.8);
    if (t < s4 + 0.1) taruh(pk, [0, 0, 0], 0);
    else if (t < s5 - 0.2) taruh(pk, [3.0, 0, 0.6], 1.25 * hadir(t, s4, s5 - 0.2), -0.25);
    else taruh(pk, [xp, 0, 0.9], 1.25, 0.35);
    const girang = t > bilang + 0.9 ? Math.abs(Math.sin((t - bilang - 0.9) * 5)) * 0.5 * (1 - maju(t, bilang + 3, 1)) : 0;
    pk.position.y += girang;
    pk.userData.atur(t, { jalan: t > s5 - 0.2 && datang < 1 ? 1 : 0, lihat: t < s5 ? [-0.8, 0.5] : [0.7, 0.5], ip: pegas(maju(t, bilang + 0.8, 0.35)), cemas: t > s4 + 1.4 && t < s5 ? 1 : 0 });
    const kp = lompat([2, 1.75, 1.35], [-1.75, 0.95, 1.6], 1.3, halus(terima));
    taruh(kartu, kp, t > s6 && terima < 1 ? hadir(t, s6 + 0.2) * (1 - terima * 0.45) : 0);
    kam(c, kunci(t, [[K.mulai, [0, 3.2, 13]], [s2, [0, 3.1, 11.6]], [s3 - 0.2, [0, 3.1, 11.4]], [s3 + 0.5, [0, 3, 11]], [s4 - 0.1, [0.4, 3, 10.2]], [s4 + 0.4, [-0.1, 2.8, 11]], [s5, [-0.1, 2.8, 10.6]], [s5 + 0.8, [0, 2.9, 11.4]], [bilang, [0, 2.8, 10.8]], [bilang + 1.4, [-0.9, 2.3, 8.6]], [K.selesai, [-1, 2.2, 8.3]]]),
      kunci(t, [[K.mulai, [0, 2.5, 0]], [s5, [0, 2.35, 0]], [bilang, [0, 2.2, 0]], [bilang + 1.4, [-0.9, 1.55, 0]]]));
    O.lencana('Alamat IP', 960, 150, hadir(t, K.W(1, 'namanya'), s2 - 0.1));
    O.lencana('DNS = buku alamat internet', 960, 118, hadir(t, s2 + 0.4, s3 - 0.1));
    O.gelembung(`${SITUS} di mana, ya?`, pk, [0, 1.75, 0], hadir(t, s5 + 1.0, s6 - 0.1));
  } };
}

// ---------- 3. jalan ----------
function jalan(K) {
  const scene = panggung({ atas: '#a5e5dc', bawah: '#e2f7ee', tirai: '#7fd0c2', ruang: false, lantai: '#cdeccf' });
  scene.fog = new THREE.Fog('#dff5ee', 20, 44);
  const cv = kanvas(64, 512, (x) => { const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#8fdcd8'); g.addColorStop(0.75, '#e6f8ee'); x.fillStyle = g; x.fillRect(0, 0, 64, 512); });
  scene.background = cv.tex;
  const RUMPUT = '#a9dc92', TANAH = '#d9b48c';
  scene.add(kotak(24, 1.2, 9, RUMPUT, [2, -0.6, -1.5], 0.25), kotak(24, 5, 8.8, TANAH, [2, -3.65, -1.5], 0.25), kotak(22, 1.2, 9, RUMPUT, [46, -0.6, -1.5], 0.25), kotak(22, 5, 8.8, TANAH, [46, -3.65, -1.5], 0.25));
  scene.add(kotak(22, 1, 8.8, '#efd9a6', [24.6, -5.3, -1.5], 0.2));
  const air = kotak(21.2, 4.6, 6.3, bahan('#63bdf0', { transparent: true, opacity: 0.32, roughness: 0.2, depthWrite: false }), [24.6, -2.65, -2.65], 0.1); air.castShadow = air.receiveShadow = false; air.renderOrder = 3; scene.add(air);
  // rumah
  const rumah = grup(kotak(4.6, 0.12, 3, '#fff6e6', [0, 0.06, 0], 0.04), kotak(4.6, 3, 0.18, '#ffe6c9', [0, 1.5, -1.45], 0.06), kotak(0.18, 3, 3, '#ffd9b3', [-2.25, 1.5, 0], 0.06));
  const atap = [-1, 1].map((s) => { const a = kotak(3.1, 0.22, 3.5, '#e2735c', [s * 1.25, 3.62, -0.1], 0.08); a.rotation.z = -s * 0.5; return a; });
  rumah.add(...atap, kotak(1, 0.9, 0.06, '#bfe6ff', [-0.9, 1.75, -1.34], 0.05), kotak(1.5, 0.75, 1.0, '#c98f62', [1.2, 0.45, -0.6], 0.08));
  rumah.position.set(-3.4, 0, -1.2);
  const r = router(); r.scale.setScalar(0.72); r.position.set(-2.2, 0.83, -1.75);
  const h = hp(layarBrowser, { n: 15, muat: 1 }); h.scale.setScalar(0.42); h.position.set(-5.0, 1.1, -0.3); h.rotation.y = 0.25;
  const gel = [0, 1, 2].map(() => { const c = cincin(0.5, 0.05, bahan('#3f8fe0', { transparent: true, opacity: 0.8 }), [0, 0, 0], 1.7); c.castShadow = false; return c; });
  // penyedia internet
  const isp = grup(kotak(2.6, 3.2, 2, '#ffffff', [0, 1.6, 0], 0.12), kotak(2.8, 0.25, 2.2, '#8f7bea', [0, 3.25, 0], 0.08));
  for (let i = 0; i < 6; i++) isp.add(kotak(0.52, 0.52, 0.05, '#bfe0ff', [-0.75 + (i % 3) * 0.75, 1.15 + Math.floor(i / 3) * 0.8, 1.01], 0.04));
  const papanIsp = papan(2.5, 0.62, [['Penyedia internet', 0.27, '#ffffff']], { warna: '#6b56cf' }); papanIsp.position.set(0, 2.78, 1.1); isp.add(papanIsp);
  isp.add(tabung(0.05, 0.09, 1.7, '#7a86a3', [0.8, 4.1, 0], 8), bola(0.13, '#e2574c', [0.8, 5, 0]));
  isp.position.set(6.6, 0, -1.6);
  // seberang
  const seb = grup(kotak(4.6, 2.6, 2.6, '#f3f6ff', [0, 1.3, 0], 0.14), kotak(4.8, 0.25, 2.8, '#3f6fc4', [0, 2.65, 0], 0.08));
  for (let i = 0; i < 4; i++) seb.add(kotak(0.7, 1.3, 0.08, '#2a3963', [-1.5 + i, 0.95, 1.32], 0.05), kotak(0.42, 0.08, 0.04, ['#7fe0b4', '#8fd0ff', '#ffd76a', '#7fe0b4'][i], [-1.5 + i, 1.25, 1.38], 0.02), kotak(0.42, 0.08, 0.04, '#5fe3a1', [-1.5 + i, 0.95, 1.38], 0.02));
  const ps = papan(2.9, 0.56, [['Gedung server', 0.28, '#ffffff']], { warna: '#3f6fc4' }); ps.position.set(0, 2.1, 1.4); seb.add(ps);
  seb.position.set(39.6, 0, -1.6);
  scene.add(rumah, r, h, isp, seb, ...gel);
  [[-8.3, -3], [1.3, -4], [3.3, -3.6], [10.4, -4], [45, -3.5]].forEach(([x, z], i) => scene.add(taruh(grup(tabung(0.12, 0.15, 1.1, '#b98a6a', [0, 0.5, 0], 8), permata(0.85, i % 2 ? '#8fcf7c' : '#7cc26a', [0, 1.7, 0]), permata(0.55, '#a5da8c', [0.5, 1.35, 0.2])), [x, 0, z], 1.05)));
  // kabel
  const jalur = [[-2.2, 1.0, -1.6], [-0.9, 0.9, -0.2], [0.3, 0.16, 0.8], [3.5, 0.14, 0.9], [6.6, 0.14, 1.0], [11, 0.14, 1.0], [13.2, 0.1, 1.0], [14.4, -1.6, 1.0], [15.8, -4.0, 1.0], [18.5, -4.62, 1.0], [24, -4.62, 1.0], [31, -4.62, 1.0], [33.6, -3.8, 1.0], [34.9, -1.5, 1.0], [36, 0.1, 1.0], [39.6, 0.14, 1.0]];
  const kurva = new THREE.CatmullRomCurve3(jalur.map((p) => new THREE.Vector3(...p)));
  const bk = bahan('#2a3963', { roughness: 0.45 });
  scene.add(pipa(jalur, 0.13, bk, 260));
  for (let i = 0; i < 9; i++) scene.add(cincin(0.17, 0.05, '#ffb648', [17.6 + i * 1.75, -4.62, 1.0]));
  scene.children.slice(-9).forEach((c) => (c.rotation.y = Math.PI / 2));
  const kilau = Array.from({ length: 7 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.3 - i * 0.03, 16, 10), new THREE.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: 0.85 - i * 0.11 })); scene.add(m); return m; });
  const ikan = Array.from({ length: 7 }, (_, i) => { const w = ['#ff9f6b', '#ffd05c', '#ff8fb0'][i % 3]; const ek = tabung(0.02, 0.26, 0.3, w, [-0.5, 0, 0], 4); ek.rotation.z = -Math.PI / 2; const g = grup(bola(0.34, w, [0, 0, 0], 14), ek, bola(0.05, '#20222b', [0.24, 0.08, 0.24], 8)); g.children[0].scale.set(1.2, 0.8, 0.6); scene.add(g); return g; });
  for (let i = 0; i < 10; i++) { const x = 16.5 + i * 1.75; scene.add(taruh(grup(tabung(0.07, 0.13, 0.9 + acak(i) * 0.7, ['#ff9aa8', '#8fd6a5', '#c7a5f0'][i % 3], [0, 0.4, 0], 7), bola(0.2, ['#ff9aa8', '#8fd6a5', '#c7a5f0'][i % 3], [0.02, 0.95, 0], 10)), [x, -4.85, -1.4 - acak(i + 9) * 2], 1)); }
  const kapal = grup(kotak(2.6, 0.65, 1.1, '#e2574c', [0, 0.1, 0], 0.2), kotak(1.2, 0.6, 0.8, '#ffffff', [-0.3, 0.7, 0], 0.08), tabung(0.16, 0.16, 0.6, '#2a3963', [-0.4, 1.2, 0], 12));
  const satelit = grup(kotak(0.8, 0.8, 0.8, '#dfe5f2', [0, 0, 0], 0.1), kotak(1.7, 0.7, 0.06, '#4a7fd6', [1.4, 0, 0], 0.03), kotak(1.7, 0.7, 0.06, '#4a7fd6', [-1.4, 0, 0], 0.03), tabung(0.45, 0.1, 0.25, '#ffffff', [0, -0.55, 0.1]));
  const no = silang(), ya = centang();
  scene.add(kapal, satelit, no, ya);
  const awan = Array.from({ length: 8 }, (_, i) => { const g = grup(bola(0.7, '#ffffff', [0, 0, 0]), bola(0.55, '#ffffff', [0.7, -0.1, 0]), bola(0.5, '#ffffff', [-0.7, -0.12, 0])); g.children.forEach((c) => (c.castShadow = false)); scene.add(taruh(g, [-9 + i * 7.5, 5.6 + acak(i) * 1.6, -7], 1.1)); return g; });
  const pk = paket(); scene.add(pk);
  const s1 = K.S(1), wifi = K.W(1, 'melompat'), masukK = K.E(1) + 0.05, s2 = K.S(2), s3 = K.S(3), laut = K.W(3, 'paket'), s4 = K.S(4), akhir = K.selesai;
  // posisi sepanjang kabel sebagai fungsi waktu
  const U = [[masukK, 0], [s2 + 0.4, 0.13], [K.E(2), 0.225], [s3 + 0.6, 0.32], [laut + 0.3, 0.46], [K.E(3), 0.66], [s4 + 1.4, 0.76], [K.E(4) - 0.1, 0.925], [akhir - 0.35, 1]];
  return { scene, gambar(t, c, O) {
    const diKabel = t > masukK;
    h.userData.layar({ n: 15, muat: 1 + (Math.floor(t * 4) % 3) });
    const u = kunci(t, U), p = kurva.getPointAt(jepit(u)), arah = kurva.getTangentAt(jepit(u));
    kilau.forEach((m, i) => { const q = kurva.getPointAt(jepit(u - i * 0.0045)); m.position.copy(q); m.visible = diKabel; });
    // paket: di darat ia duduk di atas kabel, di laut ia meluncur sepanjang kabel
    const L = t < wifi ? [-4.2, 0.1, 0.2] : lompat([-4.2, 0.1, 0.2], [-2.2, 1.0, -1.3], 1.1, maju(t, wifi, 0.8));
    if (diKabel) { taruh(pk, [p.x, p.y + 0.08, p.z], 0.82, 0.5); pk.rotation.z = Math.atan2(arah.y, arah.x) * 0.75; } else { taruh(pk, L, 0.82, 0.35); pk.rotation.z = 0; }
    pk.userData.atur(t, { jalan: t < wifi || diKabel ? 0.8 : 0, ip: 1, lihat: [0.8, 0] });
    gel.forEach((g, i) => { const k = ((t * 1.1 + i / 3) % 1); g.position.set(-2.2, 1.75, -1.6); g.rotation.z = 0.72; g.scale.setScalar(0.35 + k * 1.25); g.material.opacity = (1 - k) * 0.9; g.visible = t < s2 + 0.3; });
    ikan.forEach((g, i) => { const x = 15.6 + ((i * 2.9 + t * (0.5 + acak(i) * 0.5)) % 18); g.position.set(x, -1.6 - acak(i + 3) * 2.0 + Math.sin(t * 2 + i) * 0.12, -0.6 - acak(i + 5) * 2.4); g.scale.setScalar(0.85); });
    kapal.position.set(22 + (t - s3) * 0.3, -0.3 + Math.sin(t * 1.4) * 0.07, -1.2); kapal.rotation.z = Math.sin(t * 1.1) * 0.04;
    const sx = 34.4, tampil = hadir(t, s4 + 0.1);
    taruh(satelit, [sx, 2.9 + Math.sin(t) * 0.1, -1], tampil * 0.95); satelit.rotation.set(0.2, 0.35, 0.2);
    taruh(no, [sx + 0.1, 2.9, 0.3], 1.2 * hadir(t, K.W(4, 'satelit')));
    taruh(ya, [30.2, -2.7, 1.6], 1.0 * hadir(t, K.W(4, 'satelit') + 0.35));
    awan.forEach((a, i) => (a.position.x = -9 + i * 7.5 + t * 0.05));
    const px = diKabel ? p.x : L[0];
    const kx = kunci(t, [[K.mulai, -3.2], [s1, -2.9], [masukK, -2.0], [s2 + 0.4, 1.4]]);
    const ikut = diKabel ? campur(kx, px + 0.6, halus(maju(t, masukK, 1.6))) : kx;
    const kamX = kunci(t, [[s4 - 0.2, 0], [s4 + 0.6, 1]]) * (1 - halus(maju(t, K.E(4) - 0.2, 0.8)));
    const X = campur(ikut, 31, kamX);
    const dalam = halus(maju(t, s3 + 0.4, 1.6)) * (1 - halus(maju(t, K.E(4) - 0.6, 0.9)));
    const Y = campur(1.75, -2.9, dalam) + kamX;
    kam(c, [X, Y + 1.4, kunci(t, [[K.mulai, 12.5], [s1 + 0.5, 10.5], [s2, 11.5], [s3 + 1.6, 13.5], [s4, 13.5], [s4 + 0.7, 21], [K.E(4), 20.5], [akhir - 0.6, 12.5]])], [X, Y, 0]);
    const lm = scene.userData.utama; lm.position.set(X - 5, 9, 8); lm.target.position.set(X, dalam > 0.5 ? -3 : 0, 0);
    O.titik('Router', [-2.2, 2.15, -1.6], hadir(t, K.W(1, 'router'), s2 + 0.2));
    O.lencana('Kabel serat optik di dasar laut', 960, 290, hadir(t, K.W(3, 'kabel'), s4 - 0.1));
    O.lencana('± 99% data internasional lewat kabel laut', 570, 188, hadir(t, s4 + 0.7, K.E(4) + 0.1), 'Sumber: ITU');
  } };
}

// ---------- 4. https ----------
function https(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const s = server('SERVER', '#33437a'), pk = paket(), h = hp((x, w, hh) => { x.fillStyle = '#cfe9ff'; x.fillRect(0, 0, w, hh); for (const a of [190, 410]) { x.beginPath(); x.arc(a, 520, 46, 0, 7); x.fillStyle = '#20222b'; x.fill(); x.beginPath(); x.arc(a - 14, 504, 15, 0, 7); x.fillStyle = '#fff'; x.fill(); } x.beginPath(); x.arc(300, 600, 56, 0.2, Math.PI - 0.2); x.lineWidth = 16; x.lineCap = 'round'; x.strokeStyle = '#20222b'; x.stroke(); }, 0);
  const sert = grup(papan(2.7, 1.9, [['SERTIFIKAT', 0.24, '#6b56cf'], [SITUS, 0.33], ['asli dan masih berlaku', 0.18, '#5b6785']], { tebal: 0.12 }), taruh(centang(), [1.2, -0.8, 0.2], 0.62));
  const kc = kunciEmas();
  const pipaBening = tabung(1.05, 1.05, 7.4, bahan('#ffffff', { transparent: true, opacity: 0.28, roughness: 0.1, depthWrite: false, side: THREE.DoubleSide }), [0, 0, 0], 40); pipaBening.rotation.z = Math.PI / 2; pipaBening.castShadow = false;
  const ring = [-3.6, -1.2, 1.2, 3.6].map((x) => { const c = cincin(1.07, 0.09, '#8f7bea', [x, 0, 0]); c.rotation.y = Math.PI / 2; return c; });
  const terowongan = grup(pipaBening, ...ring);
  const peng = tokoh({ jaket: '#d8604f', rambut: '#b5722f', rambut2: '#d08a42', kacamata: false, celana: '#4a5270' });
  const kacaP = grup(cincin(0.62, 0.1, '#2a3963', [0, 0, 0]), tabung(0.6, 0.6, 0.03, bahan('#cfe9ff', { transparent: true, opacity: 0.35 }), [0, 0, 0], 32), kotak(0.2, 1.0, 0.2, '#8a5a2b', [0, -1.15, 0], 0.08)); kacaP.children[1].rotation.x = Math.PI / 2;
  const palsu = papan(4.3, 2.5, [['toko-palsu.contoh', 0.4, '#b3261e'], ['HTTPS aktif', 0.3, '#1f9d63'], ['tapi penjualnya penipu', 0.26, '#5b6785']], { tebal: 0.16 });
  const gp = buatGembok('#59c98f'), orang = tokoh();
  const topeng = grup(tabung(0.74, 0.74, 0.2, '#e2574c', [0, 0, 0], 3), kotak(0.14, 0.44, 0.08, '#ffffff', [0, 0.1, 0.12], 0.04), bola(0.085, '#ffffff', [0, -0.24, 0.12], 10)); topeng.children[0].rotation.x = -Math.PI / 2;
  scene.add(s, pk, h, sert, kc, terowongan, kacaP, peng, palsu, gp, orang, topeng);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), isi = K.W(4, 'isi'), intip = K.W(4, 'orang'), s5 = K.S(5), s6 = K.S(6);
  return { scene, gambar(t, c, O) {
    const A = t < s5 - 0.1;
    const skl = 1 - halus(maju(t, s5 - 0.35, 0.3));
    taruh(h, [-4.2, 1.95 + Math.abs(Math.sin(jepit((t - s1) / 0.9) * Math.PI * 2)) * 0.25, 0], 0.88 * skl, 0.3);
    taruh(s, [4.2, 0, 0], 1.02 * skl, -0.28);
    s.userData.atur(t, { lihat: [-0.8, 0], sibuk: 0.4 }); s.position.y = Math.abs(Math.sin(jepit((t - s1 - 0.5) / 0.9) * Math.PI * 2)) * 0.2;
    const tiba = maju(t, K.mulai + 0.3, 1.9);
    const lewat = kunci(t, [[isi + 0.4, 0], [s5 - 0.5, 1]], (k) => k);
    if (t < isi) taruh(pk, [campur(-2.4, 1.3, keluar(tiba)) - 1.3 * halus(maju(t, s1 - 0.2, 0.7)), 0, 1.0], 1.15 * (1 - halus(maju(t, s2 - 0.2, 0.3)) + hadir(t, s4 - 0.1)) , 0.3);
    else taruh(pk, [campur(-2.6, 2.4, lewat), 0.62, 0.3], 1.0 * skl, 0.3);
    if (t >= s4 - 0.1 && t < isi) pk.position.set(campur(0, -2.6, halus(maju(t, isi - 0.5, 0.5))), 0.62 * maju(t, isi - 0.5, 0.5), 0.6);
    pk.userData.atur(t, { jalan: tiba < 1 || (lewat > 0 && lewat < 1) ? 1 : 0, ip: t < s4 ? 1 : 0, kunci: pegas(maju(t, isi - 0.2, 0.4)), lihat: [0.7, 0.2] });
    taruh(sert, campur([3.6, 2.4, 1], [0, 2.75, 0.8], halus(maju(t, s2, 0.7))), hadir(t, s2, s3 - 0.1) * 1.15);
    const kb = maju(t, s3 + 0.2, 0.9);
    taruh(kc, [0, 2.7 + Math.sin(t * 2) * 0.06, 0.8], 1.35 * hadir(t, s3 + 0.1, s4 - 0.1, 0.7)); kc.rotation.set(0, Math.sin(t * 1.8) * 0.5, -0.5 + kb * 0.35);
    taruh(terowongan, [0, 1.35, 0.3], hadir(t, isi - 0.3, s5 - 0.1, 0.6));
    const ngintip = hadir(t, intip - 0.1, s5 - 0.1, 0.7);
    taruh(peng, [0.2, campur(-1.2, 0.75, jepit(ngintip)), -1.9], ngintip > 0.01 ? 0.95 : 0); peng.userData.atur(t, { kiri: 'pinggang', kanan: 'jelas', lihat: [Math.sin(t * 2) * 0.7, -0.9], kejut: 0.5 });
    taruh(kacaP, [1.25 + Math.sin(t * 2) * 0.15, 3.35, -0.6], ngintip > 0.01 ? jepit(ngintip) * 0.95 : 0); kacaP.rotation.z = -0.15;
    const p2 = hadir(t, s5 + 0.05);
    taruh(orang, [-3.0, 0, 0.3], p2); orang.userData.atur(t, { kananK: ['jelas', 'tunjuk', maju(t, s6 - 0.2, 0.5)], bicara: O.bicara, ucap: O.ucap, lihat: [t > s6 ? 0.8 : 0.1, 0] });
    taruh(gp, [1.9, 2.7, 0.4], 2.3 * hadir(t, s5 + 0.3, s6 - 0.05)); gp.rotation.y = Math.sin(t * 1.5) * 0.35;
    taruh(palsu, [1.9, 2.75, 0], hadir(t, s6), -0.1); taruh(topeng, [4.0, 3.75, 0.4], 1.05 * hadir(t, s6 + 0.6)); topeng.rotation.set(0, Math.sin(t * 2) * 0.12, 0);
    if (!A) { taruh(pk, [0, 0, 0], 0); }
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 12.4]], [s2 + 0.8, [0, 3, 12]], [s4, [0, 3, 12]], [intip, [0, 3, 12.8]], [s5 - 0.4, [0, 3, 12.2]], [s5 + 0.3, [0, 2.9, 11.6]], [K.selesai, [0.2, 2.9, 10.8]]]), [0, 2.3, 0]);
    O.gelembung('Halo, ini siapa?', h, [0, 2.75, 0], hadir(t, s1 + 0.15, s2 - 0.05));
    O.gelembung('Saya server toko buku', s, [-0.6, 4.35, 0], hadir(t, s1 + 0.7, s2 + 0.3));
    O.huruf('HTTPS', 'S', 960, 160, hadir(t, s4 + 0.2, intip - 0.1), 'S = secure, artinya aman');
    O.gelembung('x7#kQ9$... apa ini?', peng, [2.5, 4.5, 0], hadir(t, intip + 1.1, s5 - 0.1));
    O.lencana('Jalurnya aman', 1290, 160, hadir(t, s5 + 0.9, s6 - 0.05));
  } };
}

// ---------- 5. server ----------
function bekerja(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const s = server('SERVER', '#33437a'), db = database(), pk = paket(), rr = Array.from({ length: 6 }, (_, i) => taruh(rak(), [-6.2 + i * 2.45, 0, -4.4], 1.12));
  const bk = WARNA_BUKU.map((w, i) => { const b = grup(buku(w)); const l = papan(0.7, 0.3, [[['Rp85rb', 'Rp60rb', 'Rp72rb', 'Rp99rb'][i], 0.17, '#ffffff']], { warna: '#1f9d63', tebal: 0.08, r: 0.05 }); l.position.set(0.1, -0.4, 0.16); b.add(l); return b; });
  const jawab = grup(kotak(1.5, 1.15, 1.2, '#59c98f', [0, 0.58, 0], 0.14), kotak(0.3, 1.17, 1.22, '#eafff4', [0, 0.58, 0], 0.04));
  const pj = papan(1.15, 0.36, [['JAWABAN', 0.2, '#ffffff']], { warna: '#1f7f55', tebal: 0.06 }); pj.position.set(0, 0.55, 0.63); jawab.add(pj);
  const N = 22, warna = ['#ffb648', '#7cc6f5', '#f59ab5', '#9bd98a', '#c3a6f5'];
  const antre = Array.from({ length: N }, (_, i) => paket(warna[i % 5]));
  const asap = Array.from({ length: 9 }, () => { const b = bola(0.5, bahan('#8b8f9f', { transparent: true, opacity: 0.75, flatShading: true }), [0, 0, 0], 12); return b; });
  const down = papan(3.3, 1.25, [['DOWN', 0.85, '#ffffff']], { warna: '#b3261e' }), orang = tokoh();
  scene.add(s, db, pk, ...rr, ...bk, jawab, ...antre, ...asap, down, orang);
  const s1 = K.S(1), s2 = K.S(2), ambil = K.W(2, 'mengambil'), susun = K.W(2, 'lalu'), s3 = K.S(3), s4 = K.S(4), dn = K.W(4, 'bahkan');
  return { scene, gambar(t, c, O) {
    const penuh = halus(maju(t, s3, 3)), mati = t > dn + 0.25 ? 1 : 0;
    taruh(s, [0, 0, 0], 1.12);
    s.userData.atur(t, { sibuk: t < s2 ? 0.3 : 0.9, panas: penuh, cemas: t > s3 + 1 ? 1 : 0, mati, lihat: t < s2 ? [0, 0] : t < s3 ? [Math.sin(t * 4), 0.2] : [-0.7, -0.4] });
    rr.forEach((q) => (q.visible = true));
    const a = maju(t, s2 - 0.1, 1.0);
    taruh(pk, lompat([-3.7, 0, 1.2], [-0.2, 1.4, 0.5], 1.4, halus(a)), t < s2 - 0.9 || a >= 1 ? 0 : hadir(t, s2 - 0.9) * (1 - a * 0.7), 0.4);
    pk.userData.atur(t, { ip: 1, kunci: 0, lihat: [0.7, 0.3] });
    taruh(db, [4.1, 0, 0], 1.15 * hadir(t, ambil - 0.4, s3 - 0.1), -0.33);
    bk.forEach((b, i) => { const k = maju(t, ambil + 0.5 + i * 0.42, 0.85); taruh(b, lompat([4.1, 2.6, 0.6], [0.6, 1.7, 0.9], 1.6, halus(k)), k > 0 && k < 1 ? 1.15 * Math.min(1, k * 5) * (1 - Math.max(0, k - 0.8) * 4) : 0); b.rotation.set(0, Math.sin(k * 6) * 0.5, 0.15 - k * 0.3); });
    const kj = maju(t, susun + 0.4, 0.8); taruh(jawab, lompat([0, 1.4, 0.7], [-3.2, 0, 1.3], 1.5, halus(kj)), t < s3 ? kj * 1.2 * hadir(t, susun + 0.4, s3 - 0.05) : 0, 0.3);
    antre.forEach((q, i) => {
      const baris = i % 3, kol = Math.floor(i / 3), sisi = i % 2 ? 1 : -1;
      const tuju = [sisi * (2.3 + Math.floor(kol / 1) * 0.62 + baris * 0.12), 0, 2.6 - baris * 1.15];
      const k = keluar(maju(t, s3 - 0.1 + i * 0.13, 1.0));
      taruh(q, [campur(sisi * 11, tuju[0], k), Math.abs(Math.sin(t * 6 + i * 1.3)) * 0.09 * k, tuju[2]], t > s3 - 0.1 + i * 0.13 ? 0.92 : 0, -sisi * 0.45);
      q.userData.atur(t + i * 0.37, { jalan: k < 0.98 ? 1 : 0.15, lihat: [-sisi * 0.6, 0.6], cemas: t > s4 ? 1 : 0 });
    });
    asap.forEach((b, i) => { const k = (t * 0.55 + i / 9) % 1; taruh(b, [-0.7 + acak(i) * 1.4 + Math.sin(k * 5 + i) * 0.25, 4.3 + k * 2.6, -0.3], t > s4 ? (0.35 + k * 0.9) * (1 - k) * 1.7 * maju(t, s4, 0.6) : 0); });
    taruh(down, [0, 2.4, 1.6], hadir(t, dn + 0.2, 1e9, 0.4) * 1.05); down.rotation.z = -0.09;
    taruh(orang, [-3.7, 0, 0.3], hadir(t, K.mulai, s2 - 0.9)); orang.userData.atur(t, { kananK: ['turun', 'tunjuk', maju(t, K.S(0), 0.5)], bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0.1] });
    const gc = t > s4 ? Math.sin(t * 40) * 0.015 * (1 - mati) : 0;
    kam(c, kunci(t, [[K.mulai, [0, 3.2, 13]], [s1, [-0.4, 3.1, 11.8]], [s2, [0, 3.1, 11.4]], [ambil + 0.5, [0.7, 3.2, 11.8]], [s3 - 0.1, [0.4, 3.1, 11.4]], [s3 + 1.6, [0, 4, 13.6]], [s4, [0, 3.7, 12.6]], [K.selesai, [0, 3.3, 11]]]), kunci(t, [[K.mulai, [-0.5, 2.45, 0]], [ambil + 0.5, [0.7, 2.4, 0]], [s3 + 1.5, [gc, 2.25, 0]], [K.selesai, [gc, 2.5, 0]]]));
    O.lencana('Menyala 24 jam', 1330, 200, hadir(t, K.W(1, 'menyala'), s2 - 0.2));
    O.lencana('Terlalu ramai = lemot', 960, 118, hadir(t, K.W(4, 'lemot') - 0.2, dn + 0.1));
  } };
}

// ---------- 6. rakit ----------
function rakit(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e6faec', tirai: '#74d59b', lantai: '#ccefd8' });
  const s = server('SERVER', '#33437a'), h = hp(layarBrowser, { n: 15, muat: 1 }), orang = tokoh(), j = jari();
  const N = 6, W = ['#ff8f6b', '#ffd05c', '#7cc6f5', '#c3a6f5', '#f59ab5', '#8fd18a'];
  const ptg = W.map((w, i) => { const g = grup(kotak(0.86, 0.86, 0.86, w, [0, 0, 0], 0.13)); const p = papan(0.6, 0.6, [[String(i + 1), 0.5, '#ffffff']], { warna: w, tebal: 0.04, r: 0.08 }); p.position.z = 0.43; g.add(p); return g; });
  const bhn = [['HTML', 'kerangka', '#e8743b'], ['CSS', 'tampilan', '#3f7fe0'], ['JavaScript', 'interaksi', '#e0a800']].map(([a, b, w]) => papan(2.55, 1.35, [[a, 0.44, '#ffffff'], [b, 0.27, '#ffffff']], { warna: w, tebal: 0.5, r: 0.16 }));
  // halaman sebagai balok 3D
  const alas = kotak(5.0, 4.5, 0.22, '#ffffff', [0, 0, -0.2], 0.16), abu = '#c9cfdb';
  const B = [[0, 1.75, 4.5, 0.62, '#3f6fc4'], [-1.15, 0.35, 2.1, 1.75, '#ff8f6b'], [1.15, 0.35, 2.1, 1.75, '#5fb8f0'], [-1.15, -0.85, 2.1, 0.3, TINTA], [1.15, -0.85, 2.1, 0.3, TINTA], [-1.15, -1.6, 2.1, 0.62, '#ffb648'], [1.15, -1.6, 2.1, 0.62, '#ffb648']];
  const blok = B.map(([x, y, w, hh, c]) => { const m = new THREE.MeshStandardMaterial({ color: abu, roughness: 0.6 }); const o = kotak(w, hh, 0.36, m, [x, y, 0.1], 0.1); o.userData = { m, a: new THREE.Color(abu), b: new THREE.Color(c), p: [x, y, 0.1] }; return o; });
  const lbl = (tx, w, hh, u, c = '#ffffff') => { const k = kanvas(w * 200, hh * 200, (x, a, b) => tulis(x, tx, a / 2, b / 2, u * 200, c)); return layar(w, hh, k.tex, [0, 0, 0.19]); };
  const l0 = lbl('Toko Buku', 3, 0.6, 0.38), l1 = lbl('Beli', 1.6, 0.6, 0.34, TINTA), l2 = lbl('Beli', 1.6, 0.6, 0.34, TINTA), b1 = grup(buku('#ffffff')), b2 = grup(buku('#ffe9a8'));
  blok[0].add(l0); blok[5].add(l1); blok[6].add(l2); b1.position.z = b2.position.z = 0.24; blok[1].add(b1); blok[2].add(b2);
  const page = grup(alas, ...blok);
  const konf = Array.from({ length: 60 }, (_, i) => kotak(0.13, 0.2, 0.03, W[i % 6], [0, 0, 0], 0.01));
  const keranjang = papan(1.7, 0.62, [['+1 buku', 0.34, '#ffffff']], { warna: '#1f9d63', r: 0.28 });
  scene.add(s, h, orang, j, ...ptg, ...bhn, page, ...konf, keranjang);
  const s1 = K.S(1), rapi = K.W(1, 'nanti'), s2 = K.S(2), sH = K.S(3), sC = K.S(4), sJ = K.S(5), s6 = K.S(6), jadi = K.W(6, 'dan'), tap = K.W(5, 'sentuhanmu') - 0.1;
  const urut = [2, 0, 4, 1, 5, 3];
  return { scene, gambar(t, c, O) {
    const f1 = 1 - halus(maju(t, s2 - 0.35, 0.35));
    taruh(s, [-4.3, 0, -0.4], f1 * 1.0, 0.3); s.userData.atur(t, { sibuk: 0.9, lihat: [0.8, 0] });
    taruh(h, [4.4, 2.3, -0.3], f1 * 1.02, -0.3); h.userData.layar({ n: 15, muat: 1 + (Math.floor(t * 4) % 3) });
    ptg.forEach((q, i) => {
      const u = urut.indexOf(i), mulai = K.S(0) + 0.9 + u * 0.3, k = maju(t, mulai, 1.3);
      const kacau = [-2.3 + u * 0.92, 3.4 + (u % 2 ? 0.75 : -0.45) + Math.sin(t * 2.2 + i) * 0.12, 0.6];
      const p = campur(lompat([-4.0, 2, 0.6], kacau, 0.8, halus(k)), [-2.45 + i * 0.98, 2.3, 1.0], halus(maju(t, rapi + i * 0.07, 0.7)));
      taruh(q, p, t > mulai ? 0.95 * jepit(k * 4) * f1 : 0); q.rotation.set(0, 0, Math.sin(t * 2 + i * 2) * 0.22 * (1 - maju(t, rapi, 0.7)));
    });
    // tiga bahan: tampil di tengah, lalu pindah ke kiri
    const geser = halus(maju(t, sH - 0.35, 0.6)), aktif = t > sJ ? 2 : t > sC ? 1 : 0;
    bhn.forEach((q, i) => { const p = campur([-3.1 + i * 3.1, 2.7, 0.8], [-3.7, 4.05 - i * 1.55, 0.6], geser); const n = t > sH && aktif === i && t < s6 ? 1 : 0; taruh(q, p, (t > sH ? 0.86 + n * 0.2 : 1) * hadir(t, s2 + 0.15 + i * 0.22, s6 - 0.1), 0.12 * geser); });
    const pagi = hadir(t, sH - 0.1);
    taruh(page, [1.5 + halus(maju(t, s6, 0.6)) * 0.3, 2.75, 0], pagi * 0.97, -0.1 + Math.sin(t * 0.9) * 0.04);
    const css = maju(t, sC + 0.35, 0.9);
    blok.forEach((o, i) => { const k = maju(t, sH + 0.15 + i * 0.13, 0.5), q = o.userData; const ulang = t > s6 ? Math.sin(jepit((t - s6 - i * 0.16) / 0.55) * Math.PI) : 0; o.position.set(q.p[0], q.p[1] + (1 - keluar(k)) * 2.2, q.p[2] + ulang * 0.75); o.scale.setScalar(Math.max(1e-3, keluar(k))); q.m.color.copy(q.a).lerp(q.b, halus(jepit(css * 1.8 - i * 0.12))); });
    [l0, l1, l2, b1, b2].forEach((o) => (o.visible = css > 0.6)); [b1, b2].forEach((o) => o.scale.setScalar(Math.max(1e-3, pegas(maju(t, sC + 0.9, 0.5)) * 1.5)));
    const te = Math.sin(jepit((t - tap + 0.15) / 0.4) * Math.PI);
    blok[5].position.z -= te * 0.16;
    if (t > tap) blok[5].userData.m.color.set('#59c98f');
    taruh(j, [0.55, 0.75 - 2.2 * (1 - halus(maju(t, tap - 0.8, 0.5))) - 3 * halus(maju(t, tap + 0.4, 0.4)), 0.95 - te * 0.25], t > tap - 0.9 && t < tap + 0.9 ? 1 : 0);
    taruh(keranjang, [0.4, 1.8 + maju(t, tap, 1.2) * 0.8, 1.1], hadir(t, tap + 0.05, tap + 1.4, 0.35));
    taruh(orang, [-3.1, 0, 0.3], hadir(t, s6)); orang.userData.atur(t, { kanan: t > jadi ? 'atas' : 'tunjuk', kiri: t > jadi ? 'atas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0.2], senyum: true });
    konf.forEach((q, i) => { const k = (t - jadi - 0.1 - acak(i) * 0.25); const v = 5 + acak(i + 2) * 3; taruh(q, [1.8 + (acak(i + 5) - 0.5) * 7.5 * Math.min(1, k * 1.2), 3 + v * k - 5 * k * k, 1.2 + acak(i + 8) * 1.5], k > 0 && k < 2.6 ? 1 : 0); q.rotation.set(t * 5 + i, t * 4 + i * 2, i); });
    kam(c, kunci(t, [[K.mulai, [0, 3.2, 13.4]], [s1, [0, 3.1, 12.4]], [s2, [0, 3, 11.4]], [sH, [0, 3.2, 11.8]], [s6, [0, 3.1, 11.6]], [K.selesai, [0, 3, 11]]]), [0, 2.45, 0]);
    O.lencana('Urutan acak', 960, 74, hadir(t, s1 + 0.2, rapi)); O.lencana('Dirapikan lagi', 960, 250, hadir(t, rapi + 0.3, s2 - 0.1));
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), jam = jamTangan(), r = router(), sv = server('SERVER', '#33437a'), berat = papan(2.5, 2.1, [['HALAMAN', 0.36, '#ffffff'], ['terlalu berat', 0.27, '#ffffff']], { warna: '#8f7bea', tebal: 1.1, r: 0.2 });
  const cek = centang(), pk = paket();
  const mini = [
    () => { const h = hp(layarBrowser, { n: 15, tekan: 1 }); h.scale.setScalar(0.36); h.position.y = 0.8; return grup(h); },
    () => { const s = server('DNS', '#c9721f'); s.scale.setScalar(0.4); return grup(s); },
    () => { const p = paket(); p.userData.atur(0, { ip: 1 }); p.scale.setScalar(1.02); p.rotation.y = 0.2; return grup(p); },
    () => { const g = buatGembok(); g.scale.setScalar(1.35); g.position.y = 0.62; return grup(g); },
    () => { const s = server('', '#33437a'); s.scale.setScalar(0.42); return grup(s); },
    () => { const h = hp(layarBrowser, { jenis: 'halaman' }); h.scale.setScalar(0.36); h.position.y = 0.8; return grup(h); },
  ];
  const nama = ['Ketuk', 'Tanya DNS', 'Berangkat', 'Kunci jalur', 'Server', 'Rakit'], kataK = ['Ketuk,', 'tanya', 'berangkat', 'kunci', 'server', 'lalu'];
  const W = ['#7fb0f2', '#f7c24d', '#7fd0c2', '#a68ff0', '#f58d70', '#74d59b'];
  const lapak = mini.map((f, i) => { const g = grup(kotak(1.75, 0.5, 1.4, W[i], [0, 0.25, 0], 0.12)); const m = f(); m.position.set(0, 0.52, 0); const l = papan(1.72, 0.4, [[`${i + 1}. ${nama[i]}`, 0.21, TINTA]], { tebal: 0.06, r: 0.08 }); l.position.set(0, 0.25, 0.73); g.add(m, l); return g; });
  const komen = grup(kotak(3.4, 1.9, 0.4, '#ffffff', [0, 0, 0], 0.3)); const ek = tabung(0.02, 0.36, 0.6, '#ffffff', [-0.9, -1.1, 0], 4); ek.rotation.z = Math.PI; komen.add(ek);
  [-0.9, 0, 0.9].forEach((x) => komen.add(bola(0.22, '#e8638c', [x, 0, 0.2])));
  scene.add(orang, jam, r, sv, berat, cek, pk, komen, ...lapak);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), hl = K.W(4, 'atau'), s5 = K.S(5), s6 = K.S(6), akhir = K.E(6) + 0.2;
  return { scene, gambar(t, c, O) {
    taruh(orang, [campur(campur(-4.35, -2.7, halus(maju(t, s2 - 0.2, 0.6))), -3.3, halus(maju(t, akhir, 0.7))), 0, 0.2], 1);
    const dadah = t > s6 - 0.1;
    orang.userData.atur(t, { kanan: dadah ? [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0] : t > s5 ? 'jelas' : t > s1 && t < s3 ? 'tunjuk' : 'jelas', kiri: t > s5 && !dadah ? 'jelas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: dadah || t > s5 ? [0.1, 0] : [0.7, 0], senyum: true });
    lapak.forEach((g, i) => { const a = K.W(1, kataK[i]) - 0.1; const on = t > a && (i === 5 ? t < s2 - 0.2 : t < K.W(1, kataK[i + 1]) - 0.1); taruh(g, [-1.35 + (i % 3) * 2.35, i < 3 ? 2.75 : 0.25, i < 3 ? -1.2 : 0.4], hadir(t, a, s2 - 0.1) * (1 + (on ? 0.07 : 0)), -0.08); });
    taruh(jam, [1.9, 2.55, 0], 1.4 * hadir(t, s2, s3 - 0.1)); jam.userData.jarum.rotation.z = -(t - s2) * 2.4;
    taruh(r, [2.0, 1.3, 0.2], 1.9 * hadir(t, s3 + 0.1, s4 - 0.1), -0.15); taruh(cek, [3.7, 3.4, 0.5], 1.05 * hadir(t, K.W(3, 'belum'), s4 - 0.1));
    taruh(sv, [0.9, 0, 0], 0.98 * hadir(t, s4, s5 - 0.1), 0.05); sv.userData.atur(t, { panas: 0.9, cemas: 1, sibuk: 1, lihat: [0, -0.3] });
    taruh(berat, [3.95, 1.1 + (1 - keluar(maju(t, hl, 0.35))) * 4, 0.3], hadir(t, hl, s5 - 0.1, 0.2), -0.15);
    taruh(komen, [2.0, 3.0 + Math.sin(t * 1.8) * 0.08, 0], 1.12 * hadir(t, s5, s6 - 0.05)); komen.rotation.y = -0.15;
    taruh(pk, [dadah ? -1.0 : 0, Math.abs(Math.sin(t * 4)) * 0.25, 1.3], 1.05 * hadir(t, s6), 0.1); pk.userData.atur(t, { kunci: 0, lihat: [0, 0.2] });
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3.1, 11.9]], [s2, [0, 3.1, 11.7]], [s3, [0, 3, 11.4]], [s5, [0, 3, 11.4]], [K.selesai, [0, 3, 11]]]), [0, 2.35, 0]);
    O.lencana('Biasanya beberapa detik saja', 1290, 96, hadir(t, s2 + 0.8, s3 - 0.1));
    O.lencana('Belum tentu WiFi', 1290, 160, hadir(t, K.W(3, 'belum'), s4 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 330, maju(t, akhir, 0.8), '#8c1d45');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#ffd98a', bawah: '#fff1cf', tirai: '#f7b94d', lantai: '#f9dfa8' });
  const orang = tokoh(), h = hp(layarBrowser, { n: 15, tekan: 1 }), j = jari(), pk = paket();
  taruh(orang, [-3.3, -0.25, 0.6], 1.12, 0.12);
  orang.userData.atur(0.9, { kanan: 'tunjuk', kiri: 'atas', bicara: 0.75, ucap: true, kejut: 1, lihat: [0.9, 0.1] });
  taruh(h, [4.1, 2.35, -0.2], 1.08, -0.3); h.rotation.z = -0.06;
  taruh(j, [4.15, 2.05, 0.75], 1.1);
  taruh(pk, [1.0, 0.25, 1.5], 1.35, 0.25); pk.rotation.z = -0.08;
  pk.userData.atur(0.2, { jalan: 1, ip: 1, lihat: [0.5, 0.3] });
  scene.add(orang, h, j, pk);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.2], [0, 2.5, 0]); O.judulSampul(['SATU KLIK,', 'KE MANA?'], 'HP • DNS • SERVER • LAYAR'); } };
}

export const BAB = { pembuka, ketuk, dns, jalan, https, server: bekerja, rakit, penutup };
export const WARNA_BAB = { pembuka: ['#ffcf9e', '#8a3d12'], ketuk: ['#a9cdfb', '#17417f'], dns: ['#ffe08a', '#7a4a00'], jalan: ['#a5e5dc', '#0e5a52'], https: ['#cdbcf8', '#43259b'], server: ['#ffb9a3', '#8c2a12'], rakit: ['#a4ecbf', '#14603a'], penutup: ['#ffc3d6', '#8c1d45'] };
