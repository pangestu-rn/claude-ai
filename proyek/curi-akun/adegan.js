// Delapan bab "Bagaimana hacker mencuri akun tanpa menebak password?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  TINTA, acak, bahan, bola, buatGembok, campur, centang, cincin, grup, hadir, halus, hp, jamTangan, jepit, keluar, kotak, kotakBulat, kunci, kunciEmas,
  lompat, maju, panggung, papan, pegas, server, silang, tabung, taruh, tokoh, tulis,
} from '../buka-website/panggung.js';

const ASLI = 'tokobuku.contoh';
const AWALAN = 'tokobuku.', PEMILIK = 'hadiah-promo', PALSU = `${AWALAN}${PEMILIK}.contoh`;
const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4';
const kam = (c, p, l) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.06) => Math.sin(t * 1.8 + i * 1.7) * k;

// ---------- layar HP ----------
function layarHp(x, w, h, s) {
  const dasar = (w1) => { x.fillStyle = w1; x.fillRect(0, 0, w, h); };
  const tombol = (teks, y, warna, tinggi = 112) => { kotakBulat(x, 70, y, w - 140, tinggi, tinggi / 2, warna); tulis(x, teks, w / 2, y + tinggi / 2 + 3, 48, '#ffffff'); };
  if (s.jenis === 'chat') {
    dasar('#e9eef8');
    kotakBulat(x, 0, 0, w, 178, 0, '#33437a'); tulis(x, s.dari ?? 'Nomor tak dikenal', 40, 122, 42, '#ffffff', 'left');
    let y = 220;
    for (const [baris, warna, link] of s.pesan) {
      const tg = 60 + baris.length * 66 + (link ? 104 : 0);
      kotakBulat(x, 30, y, w - 74, tg, 34, '#ffffff'); kotakBulat(x, 30, y, 14, tg, 7, warna);
      baris.forEach((b, i) => tulis(x, b, 70, y + 62 + i * 66, i ? 44 : 50, i ? TINTA : warna, 'left', 900, w - 150));
      if (link) { kotakBulat(x, 68, y + tg - 112, w - 150, 82, 41, warna); tulis(x, link, w / 2 - 6, y + tg - 69, 38, '#ffffff', 'center', 900, w - 190); }
      y += tg + 32;
    }
  } else if (s.jenis === 'login') {
    dasar('#eef3fb');
    kotakBulat(x, 26, 84, w - 52, 74, 37, s.warnaAlamat ?? '#ffffff');
    if (s.alamat) tulis(x, s.alamat, w / 2, 123, 40, s.warnaAlamat ? '#ffffff' : TINTA, 'center', 800, w - 100);
    kotakBulat(x, w / 2 - 82, 230, 164, 164, 42, BIRU); kotakBulat(x, w / 2 - 44, 268, 88, 88, 10, '#ffffff'); kotakBulat(x, w / 2 - 4, 268, 8, 88, 0, BIRU);
    tulis(x, 'Toko Buku', w / 2, 458, 62, TINTA);
    if (s.kode === undefined) {
      kotakBulat(x, 50, 540, w - 100, 104, 26, '#ffffff'); tulis(x, 'nama@email.contoh', 84, 594, 38, '#5b6785', 'left', 800);
      kotakBulat(x, 50, 672, w - 100, 104, 26, '#ffffff');
      if (s.n) for (let i = 0; i < s.n; i++) { x.beginPath(); x.arc(100 + i * 38, 724, 12, 0, 7); x.fillStyle = TINTA; x.fill(); } else tulis(x, 'Password', 84, 726, 38, '#a4aec4', 'left', 800);
    } else {
      tulis(x, 'Masukkan kode OTP', w / 2, 574, 46, TINTA);
      for (let i = 0; i < 6; i++) { kotakBulat(x, 44 + i * 87, 640, 76, 110, 18, '#ffffff'); if (i < s.kode) tulis(x, '482913'[i], 82 + i * 87, 698, 62, TINTA); }
    }
    tombol('Masuk', 846, s.tekan ? '#1f9d63' : BIRU);
  } else if (s.jenis === 'sms') {
    dasar('#dbe6fa');
    tulis(x, '09.41', w / 2, 230, 120, TINTA);
    if (s.ada) { kotakBulat(x, 30, 370, w - 60, 330, 40, '#ffffff'); tulis(x, 'SMS baru', 72, 426, 38, '#5b6785', 'left', 800); tulis(x, 'Kode OTP kamu', 72, 496, 46, TINTA, 'left'); tulis(x, '482 913', w / 2, 610, 110, BIRU); }
  } else if (s.jenis === 'rumah') {
    dasar('#dff3e6');
    const W = ['#ff8f6b', '#5fb8f0', '#ffd05c', '#8fd18a', '#a78bf0', '#f59ab5'];
    for (let i = 0; i < 9; i++) kotakBulat(x, 54 + (i % 3) * 174, 230 + Math.floor(i / 3) * 220, 144, 144, 38, i === 4 ? BIRU : W[i % 6]);
    kotakBulat(x, 262, 484, 76, 76, 8, '#ffffff'); kotakBulat(x, 297, 484, 6, 76, 0, BIRU);
    tulis(x, 'Toko Buku', w / 2, 622, 34, TINTA);
  } else if (s.jenis === 'ganti') {
    dasar('#fff6ea');
    tulis(x, 'Ganti password', w / 2, 190, 62, TINTA);
    ['Password lama', 'Password baru', 'Ulangi'].forEach((q, i) => { kotakBulat(x, 44, 290 + i * 172, w - 88, 138, 28, '#ffffff'); tulis(x, q, 78, 328 + i * 172, 32, '#7a86a3', 'left', 800); for (let j = 0; j < jepit(s.n - i * 10, 0, 10); j++) { x.beginPath(); x.arc(94 + j * 40, 386 + i * 172, 12, 0, 7); x.fillStyle = TINTA; x.fill(); } });
    tombol(s.jadi ? 'Tersimpan' : 'Simpan', 850, s.jadi ? '#1f9d63' : '#d9772b');
  } else if (s.jenis === 'perangkat') {
    dasar('#eef3fb');
    tulis(x, 'Perangkat', w / 2, 180, 62, TINTA);
    [['HP saya', 'sedang dipakai'], ['Laptop rumah', 'kemarin'], ['Tak dikenal', 'baru saja']].forEach(([a, b], i) => {
      const jahat = i === 2; if (jahat && s.keluar) return;
      kotakBulat(x, 34, 270 + i * 222, w - 68, jahat ? 330 : 194, 32, jahat ? '#fbdcd8' : '#ffffff');
      tulis(x, a, 74, 334 + i * 222, 50, jahat ? MERAH : TINTA, 'left'); tulis(x, b, 74, 400 + i * 222, 38, '#5b6785', 'left', 800);
      if (jahat) { kotakBulat(x, 72, 872, w - 144, 90, 45, s.tekan ? '#7d1812' : MERAH); tulis(x, 'Keluarkan', w / 2, 920, 42, '#ffffff'); }
    });
    if (s.keluar) { kotakBulat(x, 34, 726, w - 68, 160, 32, '#d5f3e2'); tulis(x, 'Sudah dikeluarkan', w / 2, 808, 48, HIJAU); }
  } else if (s.jenis === 'telepon') {
    dasar('#33437a');
    tulis(x, 'Panggilan masuk', w / 2, 210, 44, '#c5cde0', 'center', 800);
    tulis(x, '“Petugas Bank”', w / 2, 300, 66, '#ffffff', 'center', 900, w - 60);
    x.beginPath(); x.arc(w / 2, 560, 150, 0, 7); x.fillStyle = '#ffffff'; x.fill(); tulis(x, '?', w / 2, 574, 230, MERAH);
    for (const [a, q] of [[160, '#e2574c'], [440, '#2fbf7f']]) { x.beginPath(); x.arc(a, 980, 78, 0, 7); x.fillStyle = q; x.fill(); }
  }
}
const chat = (...pesan) => ({ jenis: 'chat', pesan });
const PANIK = [['Peringatan!', 'Akun kamu akan', 'DIBLOKIR dalam', '10 menit.'], MERAH, 'Login sekarang'];
const SENANG = [['Selamat!', 'Kamu menang', 'hadiah HP baru.'], HIJAU, 'Ambil hadiah'];

// ---------- tokoh dan properti ----------
function pencuri() {
  const g = tokoh({ jaket: '#46506e', rambut: '#2b3046', rambut2: '#394060', kacamata: false, kumis: false, celana: '#2b3046' });
  g.userData.kepala.add(kotak(1.94, 0.52, 0.06, '#20263c', [0, 0.92, 0.734], 0.02), kotak(2.08, 0.62, 1.7, '#7a2f3b', [0, 1.72, 0], 0.18), kotak(1.7, 0.42, 1.4, '#93404c', [0, 2.12, 0], 0.18), bola(0.24, '#f0d9d0', [0, 2.42, 0], 14));
  return g;
}
const orangLain = (jaket, rambut, rambut2, panjang) => tokoh({ jaket, rambut, rambut2, panjang, kacamata: false, kumis: false, celana: '#4a5270' });
const amplop = (w = '#ffffff', segel = '#e2574c') => {
  const g = grup(kotak(1.3, 0.86, 0.12, w, [0, 0, 0], 0.06), bola(0.13, segel, [0, -0.02, 0.07], 14));
  for (const s of [-1, 1]) { const a = kotak(0.76, 0.05, 0.03, '#c5cde0', [s * 0.32, 0.17, 0.065], 0.01); a.rotation.z = s * 0.55; g.add(a); }
  return g;
};
function kail(panjang = 7) {
  const m = bahan('#8a96b8', { metalness: 0.3, roughness: 0.35 });
  const u = cincin(0.24, 0.06, m, [-0.24, 0, 0], Math.PI * 1.1); u.rotation.z = Math.PI * 0.95;
  return grup(kotak(0.025, panjang, 0.025, '#5b6785', [0, panjang / 2 + 0.7, 0], 0.005), kotak(0.11, 0.8, 0.11, m, [0, 0.38, 0], 0.04), u);
}
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
const kartuKode = () => papan(1.9, 0.86, [['Kode OTP', 0.18, '#5b6785'], ['482 913', 0.36, BIRU]], { tebal: 0.12 });
const kartuSandi = () => papan(1.9, 0.86, [['Password', 0.18, '#5b6785'], ['••••••••', 0.36, '#c2410c']], { tebal: 0.12 });
const hadiah = () => grup(kotak(1.3, 1.0, 1.3, '#f59ab5', [0, 0.5, 0], 0.08), kotak(1.44, 0.28, 1.44, '#e8638c', [0, 1.08, 0], 0.07), kotak(0.26, 1.26, 1.48, '#fff0cf', [0, 0.62, 0], 0.03), cincin(0.22, 0.08, '#fff0cf', [-0.22, 1.4, 0]), cincin(0.22, 0.08, '#fff0cf', [0.22, 1.4, 0]));
function brankas() {
  const g = grup(kotak(2.7, 2.7, 1.5, '#4a5bc4', [0, 1.5, 0], 0.2), kotak(2.2, 2.2, 0.14, '#7a8cf0', [0, 1.5, 0.74], 0.14), kotak(0.5, 0.24, 0.6, '#2f3b86', [-0.85, 0.12, 0], 0.06), kotak(0.5, 0.24, 0.6, '#2f3b86', [0.85, 0.12, 0], 0.06));
  const roda = grup(cincin(0.4, 0.09, '#ffffff', [0, 0, 0]), kotak(0.95, 0.1, 0.1, '#ffffff', [0, 0, 0], 0.03), kotak(0.1, 0.95, 0.1, '#ffffff', [0, 0, 0], 0.03)); roda.position.set(0, 1.32, 0.9);
  const p = label('Pengelola password', 2.5, '#2f3b86', 0.24); p.position.set(0, 2.3, 0.86);
  g.add(roda, p); g.userData.roda = roda;
  return g;
}
const kunciWarna = (w) => grup(cincin(0.3, 0.1, w, [0, 0.42, 0]), kotak(0.16, 1.0, 0.16, w, [0, -0.3, 0], 0.05), kotak(0.32, 0.13, 0.14, w, [0.16, -0.5, 0], 0.03), kotak(0.24, 0.13, 0.14, w, [0.13, -0.74, 0], 0.03));
function sidikJari() {
  const g = grup(kotak(1.8, 1.8, 0.24, '#ffffff', [0, 0, 0], 0.3));
  const jejak = grup(); jejak.scale.set(0.9, 1.18, 1); jejak.position.set(0, 0.02, 0.14);
  for (let i = 0; i < 4; i++) { const b = 1.62 - i * 0.12, c = cincin(0.13 + i * 0.16, 0.042, '#1f9d63', [0, 0, 0], Math.PI * b); c.rotation.z = -Math.PI * ((b - 1) / 2 + (i % 2 ? 0.16 : -0.16)); jejak.add(c); }
  g.add(jejak, taruh(label('Passkey', 1.3, '#1f7f55', 0.24), [0, -1.0, 0.12]));
  return g;
}

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#bccbfb', bawah: '#e9effe', tirai: '#93a8f3', lantai: '#d5def9' });
  const orang = tokoh(), mal = pencuri(), g = buatGembok(), sandi = papan(3.7, 0.9, [['K0pi!Hujan_Senja27', 0.36, '#c2410c']], { tebal: 0.14 }), ke = kunciEmas();
  const tebak = ['123456', 'qwerty', 'tgl lahir'].map((q) => papan(1.75, 0.72, [[q, 0.34]], { tebal: 0.12 })), no = tebak.map(() => silang());
  scene.add(orang, mal, g, sandi, ke, ...tebak, ...no);
  const curi = K.W(1, 'bisa'), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), beri = K.W(3, 'menyerahkannya'), judul = K.E(4) + 0.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [campur(-2.9, -3.45, halus(maju(t, judul, 0.7))), 0, 0.3], 1);
    const serah = maju(t, beri, 0.9);
    orang.userData.atur(t, { kananK: t < s1 ? ['jelas', 'tunjuk', maju(t, 0.4, 0.5)] : t > judul ? ['turun', 'tunjuk', maju(t, judul, 0.5)] : ['tunjuk', 'depan', maju(t, s3, 0.4) * (1 - maju(t, beri + 1, 0.5))], bicara: O.bicara, ucap: O.ucap, lihat: [t > s4 ? 0.1 : 0.7, 0], kejut: hadir(t, curi, s2) * 0.9, senyum: t < s1 });
    taruh(g, [0.9, 2.0 + goyang(t), 0], 2.2 * hadir(t, 0.05, s2 - 0.1)); g.rotation.y = Math.sin(t * 1.2) * 0.2;
    const bk = keluar(maju(t, curi, 0.3)); g.children[1].position.set(-0.12 * bk, 0.26 + 0.12 * bk, 0); g.children[1].rotation.z = 0.5 * bk;
    taruh(sandi, [0.9, 4.3 + goyang(t, 1), 0.2], hadir(t, K.W(0, 'panjang') - 0.2, s2 - 0.1));
    const masuk = keluar(maju(t, curi - 0.25, 0.8));
    taruh(mal, [campur(8, 4.2, masuk) - 1.0 * halus(maju(t, s2 - 0.2, 0.7)) + 7 * halus(maju(t, s4, 0.7)), 0, -0.3], 1, -0.3);
    mal.userData.atur(t, { jalan: masuk < 0.95 || (t > s4 && t < s4 + 0.8) ? 1 : 0, kiri: t > s3 ? 'depan' : t > s2 ? 'pinggang' : 'jelas', kanan: t > s2 && t < s3 ? 'jelas' : 'turun', lihat: [-0.8, 0], senyum: true });
    tebak.forEach((q, i) => { const p = [0.0, 4.15 - i * 1.15 + goyang(t, i), 0.2]; taruh(q, p, 0.95 * hadir(t, s2 + 0.2 + i * 0.25, s3 - 0.1)); taruh(no[i], [p[0] + 0.98, p[1], 0.5], 0.62 * hadir(t, K.W(2, 'tidak') + i * 0.18, s3 - 0.1)); });
    taruh(ke, lompat([-1.7, 2.0, 1.2], [2.1, 1.75, 1.2], 1.5, halus(serah)), 0.95 * hadir(t, s3 + 0.1, s4 + 0.1)); ke.rotation.z = -serah * Math.PI * 2;
    kam(c, kunci(t, [[0, [0, 3.2, 12.8]], [s1, [0.2, 3.1, 11.8]], [s2, [0.3, 3.1, 12]], [s3, [0, 3, 11.4]], [s4, [0, 3, 11]], [judul, [0, 3.1, 12]], [judul + 3.5, [0, 3.1, 11.6]]]), [0, 2.5, 0]);
    if (t > judul) O.judulBesar(['Akun dicuri', 'tanpa tebak', 'password?'], 'BEGINI CARA KERJANYA', 1230, 400, maju(t, judul, 0.9), '#2b3c9b');
  } };
}

// ---------- 1. umpan ----------
function umpan(K) {
  const scene = panggung({ atas: '#a3dcf2', bawah: '#e3f5fc', tirai: '#7cc4e6', lantai: '#c9e8f5' });
  const orang = tokoh(), h = hp(layarHp, chat()), jam = jamTangan(), hd = hadiah(), mal = pencuri(), am = amplop();
  const tongkat = grup(kotak(0.12, 3.6, 0.12, '#a9795a', [0, 1.8, 0], 0.04), kotak(0.2, 0.8, 0.2, '#5b3d28', [0, 0.2, 0], 0.06));
  const N = 7, mini = Array.from({ length: N }, () => hp((x, w, hh, s) => { x.fillStyle = s ? '#ffd5cf' : '#cfe9ff'; x.fillRect(0, 0, w, hh); for (const a of [180, 420]) { x.beginPath(); x.arc(a, 480, 62, 0, 7); x.fillStyle = '#20222b'; x.fill(); } x.beginPath(); x.arc(300, s ? 760 : 610, 70, s ? Math.PI + 0.3 : 0.3, s ? -0.3 : Math.PI - 0.3); x.lineWidth = 24; x.lineCap = 'round'; x.strokeStyle = '#20222b'; x.stroke(); }, 0));
  const kk = mini.map((_, i) => { const g = grup(kail(), taruh(amplop('#ffffff', ['#e2574c', '#1f9d63'][i % 2]), [-0.28, -0.52, 0.05], 0.85)); return g; }), kb = kail(4);
  const bait = amplop(); kb.add(taruh(bait, [-0.28, -0.75, 0.05], 1.5));
  scene.add(orang, h, jam, hd, mal, am, tongkat, kb, ...mini, ...kk);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), gigit = K.W(5, 'menggigit') - 0.1;
  return { scene, gambar(t, c, O) {
    const pergi = halus(maju(t, s5 - 0.35, 0.5)), tepi = halus(maju(t, s4 - 0.3, 0.6));
    taruh(orang, [-2.9 - 8 * pergi, 0, 0.2], 1, 0.1);
    orang.userData.atur(t, { kiri: t > s1 && t < s2 ? 'atas' : 'turun', kanan: t > s1 && t < s2 ? 'atas' : t > s2 && t < s3 ? 'jelas' : t > s3 ? 'jelas' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.8, t > s4 ? 0.4 : 0.1], kejut: hadir(t, s1, s2), senyum: true });
    const getar = t > s1 && t < s1 + 0.7 ? Math.sin(t * 60) * 0.05 : 0;
    taruh(h, [1.5 + getar, 2.65 + goyang(t), 0], 1.16 * hadir(t, K.mulai, s4 - 0.15), -0.1);
    h.userData.layar(t < s1 ? (t > K.W(0, 'pesan') - 0.2 ? chat([['Pesan baru', '...'], BIRU]) : chat()) : t < s2 ? chat(PANIK) : t < s3 ? chat(SENANG) : chat(PANIK, SENANG));
    taruh(am, lompat([7, 4.6, 1], [1.5, 2.9, 0.9], 0.6, halus(maju(t, K.S(0) - 0.1, 0.9))), t < K.S(0) + 0.8 && t > K.S(0) - 0.1 ? 1.1 : 0); am.rotation.z = Math.sin(t * 6) * 0.15;
    const jm = (hadir(t, s1 + 0.6, s2 - 0.1) || 0) + hadir(t, s3 + 0.3, s4 - 0.2);
    taruh(jam, [4.15, 2.5, 0], 0.86 * jm, -0.2); jam.userData.jarum.rotation.z = -(t - s1) * (t > s3 ? 11 : 4);
    taruh(hd, [4.2, 1.4 + Math.abs(Math.sin(t * 4)) * 0.25, 0.2], 1.15 * hadir(t, s2 + 0.3, s3), -0.3);
    taruh(mal, [3.7 + 8 * pergi, 0, -0.2], tepi > 0.02 ? 1 : 0, -0.35); mal.position.x += (1 - tepi) * 6;
    mal.userData.atur(t, { kiri: 'depan', kanan: 'turun', lihat: [-0.8, 0.2], senyum: true });
    taruh(tongkat, [mal.position.x - 0.95, 1.6, 1.1], tepi > 0.02 ? 1 : 0); tongkat.rotation.z = 0.62 + Math.sin(t * 2.2) * 0.03;
    const uj = 3.6; taruh(kb, [tongkat.position.x - Math.sin(tongkat.rotation.z) * uj, 2.2 + goyang(t, 0, 0.1), 1.1], tepi > 0.02 && pergi < 0.9 ? 1 : 0); kb.children[0].scale.y = 0.56; kb.children[0].position.y = 0.76 + 1.12; kb.rotation.z = Math.sin(t * 2) * 0.05;
    // lautan HP: satu yang menggigit
    mini.forEach((m, i) => {
      const kena = i === 4, ax = -4.5 + i * 1.5, loncat = kena ? keluar(maju(t, gigit, 0.3)) : 0, tarik = kena ? halus(maju(t, gigit + 0.45, 0.5)) : 0;
      taruh(m, [ax, 1.15 + goyang(t, i, 0.1) + loncat * 0.75 + tarik * 0.45, 0.3], 0.5 * hadir(t, s5 - 0.1 + i * 0.07), Math.sin(t * 1.3 + i) * 0.15); m.rotation.z = kena ? loncat * Math.sin(t * 16) * 0.12 : Math.sin(t * 2 + i) * 0.05;
      m.userData.layar(kena && t > gigit ? 1 : 0);
      taruh(kk[i], [ax + 0.25, campur(8, 3.75, keluar(maju(t, s5 + 0.35 + i * 0.12, 0.8))) + goyang(t, i + 3, 0.09) + tarik * 0.4, 0.5], t > s5 ? 0.95 : 0);
    });
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13]], [s1, [0, 3, 11.8]], [s1 + 0.5, [0.2, 3, 11]], [s3, [0.2, 3, 11.2]], [s4, [0.2, 3, 12]], [s5, [0, 3, 12]], [K.selesai, [0.2, 3, 11.2]]]), [0, 2.4, 0]);
    O.lencana('Ayo, cepat!', 1640, 262, hadir(t, K.W(3, 'membuatmu'), s4 - 0.2));
    O.lencana('Phishing', 800, 140, hadir(t, K.W(4, 'namanya'), s5 - 0.2), 'dari kata fishing: memancing');
    O.gelembung('Kena satu!', mini[4], [0, 2.6, 0], hadir(t, gigit + 0.5), '#ffb7ad');
  } };
}

// ---------- 2. halaman palsu ----------
function palsu(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const a = hp(layarHp, chat(PANIK)), b = hp(layarHp, chat(PANIK)), orang = tokoh(), mal = pencuri();
  const cek = [0, 1, 2].map(() => centang());
  const la = label('ASLI', 1.6, HIJAU, 0.36), lb = label('PALSU', 1.8, MERAH, 0.36);
  const pa = papan(4.3, 0.86, [[ASLI, 0.42, HIJAU]], {}), pb = papan(5.1, 0.86, [[PALSU, 0.42, MERAH]], {});
  const p1 = papan(2.45, 1.15, [['tokobuku.', 0.5, '#6b7590']], { warna: '#fffaf0' }), p2 = papan(4.6, 1.15, [['hadiah-promo.contoh', 0.5, '#ffffff']], { warna: MERAH });
  const gb = buatGembok('#59c98f'), karung = grup(bola(0.95, '#c98f62', [0, 0.8, 0]), tabung(0.32, 0.5, 0.5, '#c98f62', [0, 1.65, 0]), cincin(0.36, 0.09, '#7a4a2b', [0, 1.55, 0])); karung.children[2].rotation.x = Math.PI / 2;
  const huruf = Array.from({ length: 9 }, () => bola(0.17, '#c2410c', [0, 0, 0], 14));
  scene.add(a, b, orang, mal, ...cek, la, lb, pa, pb, p1, p2, gb, karung, ...huruf);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), s6 = K.S(6), s7 = K.S(7), buka = K.W(0, 'membuka'), mil = K.W(5, 'pemilik');
  return { scene, gambar(t, c, O) {
    const pisah = halus(maju(t, s1 - 0.3, 0.6)), kiri = t > s7 - 0.3;
    const dua = 1 - halus(maju(t, s5 - 0.35, 0.3));
    const alamat = t > s2 - 0.1;
    // a = asli (kiri), b = palsu (kanan)
    taruh(a, [-2.3 * pisah, 2.55 + goyang(t), 0], 1.08 * pisah * dua, 0.1); a.userData.layar({ jenis: 'login', alamat: alamat ? ASLI : '', ...(t > s3 ? { warnaAlamat: HIJAU } : {}) });
    const n = Math.floor(kunci(t, [[K.W(7, 'mengetik'), 0], [K.W(7, 'di sini') + 0.3, 9]], (k) => k));
    if (!kiri) taruh(b, [2.3 * pisah, 2.55 + goyang(t, 1), 0], 1.08 * dua * hadir(t, K.mulai), -0.1 * pisah);
    else taruh(b, [-1.1, 2.6, 0], 1.12 * hadir(t, s7 - 0.25), 0.12);
    b.userData.layar(t < buka ? { ...chat(PANIK) } : { jenis: 'login', alamat: alamat ? PALSU : '', ...(t > s4 ? { warnaAlamat: MERAH } : {}), ...(kiri ? { n, tekan: t > K.W(7, 'yang') } : {}) });
    ['Logonya', 'warnanya', 'tombolnya'].forEach((q, i) => taruh(cek[i], [0, 3.75 - i * 1.3, 0.5], 0.72 * hadir(t, K.W(1, q) + 0.15, s2 - 0.1)));
    const kA = hadir(t, s3, s5 - 0.2), kB = hadir(t, s4, s5 - 0.2);
    taruh(la, [-2.1, 2.15, 1.25], 0.9 * kA); taruh(lb, [2.15, 2.15, 1.25], 0.9 * kB);
    taruh(pa, [-2.55, 3.05, 1.2], 0.92 * kA, 0.04); taruh(pb, [2.6, 3.05, 1.2], 0.92 * kB, -0.04);
    // membaca alamat dari belakang
    const di5 = hadir(t, s5 - 0.1, s6 - 0.1), pj = halus(maju(t, mil - 0.1, 0.5));
    taruh(p1, [-1.35 - pj * 0.35, 3.7 + pj * 0.1, 0.5], di5 * (1 - pj * 0.12)); taruh(p2, [2.25, 3.7, 0.5 + pj * 0.4], di5 * (1 + pj * 0.06));
    const di6 = hadir(t, s6, s7 - 0.2);
    taruh(orang, [t < s6 - 0.15 ? -4.25 : -3.5, 0, 0.8], 0.86 * Math.max(t > s5 - 0.2 && t < s6 ? hadir(t, s5) : 0, t >= s6 ? 1 - halus(maju(t, s7 - 0.4, 0.3)) : 0), 0.15);
    orang.userData.atur(t, { kanan: t < s6 ? 'atas' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, t < s6 ? 0.6 : 0] });
    taruh(gb, [1.5, 2.6 + goyang(t), 0.3], 2.1 * di6); gb.rotation.y = Math.sin(t * 1.5) * 0.3;
    const di7 = keluar(maju(t, s7 - 0.2, 0.7));
    taruh(mal, [campur(9, 4.0, di7), 0, -0.4], t > s7 - 0.3 ? 1 : 0, -0.35); mal.userData.atur(t, { kiri: 'jelas', kanan: 'turun', lihat: [-0.7, -0.2], senyum: true });
    taruh(karung, [campur(9, 2.35, di7), 0, 0.9], t > s7 - 0.3 ? 1 + 0.05 * Math.sin(t * 12) * hadir(t, K.W(7, 'yang'), K.E(7)) : 0);
    huruf.forEach((o, i) => { const k = maju(t, K.W(7, 'yang') + i * 0.13, 0.9); taruh(o, lompat([-1.8 + i * 0.16, 2.3, 0.6], [2.35, 1.8, 0.9], 1.6, halus(k)), k > 0 && k < 1 ? 1 : 0); });
    kam(c, kunci(t, [[K.mulai, [0, 3, 12.6]], [buka, [0, 3, 10.6]], [s1, [0, 3, 12]], [s2, [0, 3, 11.8]], [s2 + 0.8, [0, 3.7, 10.2]], [s3 - 0.1, [0, 3.7, 10.2]], [s3 + 0.5, [0, 3.2, 12.6]], [s5, [0, 3.1, 12.4]], [s6, [0, 3, 11.6]], [K.selesai, [0.4, 3, 11.4]]]), kunci(t, [[s2, [0, 2.45, 0]], [s2 + 0.8, [0, 3.6, 0]], [s3 - 0.1, [0, 3.6, 0]], [s3 + 0.5, [0, 2.6, 0]], [s6, [0, 2.4, 0]]]));
    O.lencana('Pemilik aslinya: hadiah-promo', 1280, 640, hadir(t, mil + 0.5, s6 - 0.2));
    O.lencana('HTTPS = jalurnya aman', 1210, 200, hadir(t, s6 + 0.4, s7 - 0.3), 'bukan jaminan pemiliknya jujur');
    O.gelembung('Terima kasih, ya!', mal, [0, 5.0, 0], hadir(t, K.W(7, 'adalah')), '#ffb7ad');
  } };
}

// ---------- 3. otp ----------
function otp(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const orang = tokoh(), mal = pencuri(), h = hp(layarHp, { jenis: 'sms' }), f = hp(layarHp, { jenis: 'login' }), sv = server('SITUS ASLI', '#33437a');
  const g1 = grup(buatGembok(), taruh(label('Password', 1.35, '#c2410c', 0.24), [0, -0.62, 0.1])), g2 = grup(buatGembok('#7cc6f5'), taruh(label('Kode OTP', 1.35, BIRU, 0.24), [0, -0.62, 0.1])), ya = centang();
  const sandi = kartuSandi(), kode = kartuKode(), kode2 = kartuKode(), ok = centang('#e2574c');
  const pK = papan(3.4, 1.5, [['Kodenya', 0.3, '#5b6785'], ['ASLI', 0.62, HIJAU]], {}), pT = papan(3.4, 1.5, [['Tempat mengetiknya', 0.3, '#5b6785'], ['PALSU', 0.62, MERAH]], {});
  scene.add(orang, mal, h, f, sv, g1, g2, ya, sandi, kode, kode2, ok, pK, pT);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), s6 = K.S(6), s7 = K.S(7), pakai = K.W(3, 'langsung'), kirim = K.W(4, 'mengirim') - 0.1, masuk = K.W(6, 'dia');
  return { scene, gambar(t, c, O) {
    // tiga pos: kamu, halaman palsu bersama pencuri, website asli
    const alur = halus(maju(t, s3 - 0.35, 0.6)), habis = halus(maju(t, s7 - 0.35, 0.3));
    taruh(orang, [campur(campur(-2.9, -4.7, alur), -3.2, habis), 0, 0.3], campur(1, campur(0.82, 0.95, habis), alur), 0.2);
    orang.userData.atur(t, { kanan: t < s1 ? 'pikir' : t > s7 || t < s3 - 0.3 ? 'jelas' : 'tunjuk', kiri: t > s7 ? 'jelas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, t < s1 ? 0.5 : 0], senyum: true });
    taruh(h, [t < s3 ? 1.6 : -2.9, t < s3 ? 2.6 : 1.35, 0.4], t < s3 - 0.1 ? 1.12 * hadir(t, K.mulai, s1 - 0.1) : 0.5 * alur * (1 - habis), t < s3 ? -0.15 : 0.2);
    h.userData.layar({ jenis: 'sms', ada: t < s3 || t > kirim + 0.9 ? 1 : 0 });
    const g = hadir(t, s1, s3 - 0.25);
    taruh(g1, [-0.25, 2.6 + goyang(t), 0.2], 1.7 * g); taruh(g2, [2.45 - halus(maju(t, s2, 0.5)) * 0.25, 2.6 + goyang(t, 1), 0.2], 1.7 * hadir(t, K.W(1, 'kunci'), s3 - 0.25));
    taruh(ya, [3.75, 3.5, 0.6], 0.8 * hadir(t, K.W(1, 'wajib'), s2 - 0.05));
    const dtg = keluar(maju(t, s2 + 0.1, 0.8));
    const di3 = t > s3 - 0.35;
    taruh(mal, di3 ? [campur(4.5, 1.4, alur), 0, -1.2] : [campur(9, 4.5, dtg), 0, 0.6], (di3 ? campur(0.95, 0.9, alur) : 0.95) * (t > s2 ? 1 : 0) * (1 - habis), di3 ? 0 : -0.5);
    const sorak = t > masuk + 0.4 ? 1 : 0; mal.position.y = sorak * Math.abs(Math.sin(t * 6)) * 0.3;
    mal.userData.atur(t, { kiri: di3 ? (sorak ? 'atas' : 'pinggang') : 'depan', kanan: sorak ? 'atas' : t > pakai && t < s4 ? 'tunjuk' : 'turun', lihat: di3 ? [t > pakai && t < s5 ? 0.8 : -0.6, 0] : [-0.8, 0], senyum: true });
    taruh(f, [-0.65, 1.95, 0.2], 0.82 * alur * (1 - habis), 0.05);
    const kk = Math.floor(kunci(t, [[s6 + 0.1, 0], [s6 + 0.9, 6]], (k) => k)), ns = Math.floor(kunci(t, [[s3 + 0.1, 0], [s3 + 1.2, 9]], (k) => k));
    f.userData.layar({ jenis: 'login', alamat: PALSU, warnaAlamat: MERAH, ...(t < s5 ? { n: ns, tekan: t > s3 + 1.3 } : { kode: kk, tekan: kk > 5 }) });
    taruh(sv, [4.3, 0, -0.3], 0.92 * alur * (1 - habis), -0.25); sv.userData.atur(t, { sibuk: t > pakai ? 0.9 : 0.3, lihat: [-0.7, 0] });
    const k1 = maju(t, s3 + 0.5, 0.9), k2 = maju(t, pakai + 0.2, 1.1);
    taruh(sandi, k2 > 0 ? lompat([-0.2, 3.6, 1], [4.0, 2.3, 0.9], 0.9, halus(k2)) : lompat([-3.9, 2.2, 1.2], [-0.2, 3.6, 1], 0.7, halus(k1)), t > s3 + 0.4 && t < s4 + 0.1 ? 0.8 * hadir(t, s3 + 0.4, pakai + 1.6) : 0);
    const kt = maju(t, kirim, 1.2);
    taruh(kode, lompat([4.0, 2.6, 0.9], [-2.9, 2.3, 1.0], 2.0, halus(kt)), t > kirim && t < s5 ? 0.8 * hadir(t, kirim - 0.1, kirim + 1.7) : 0);
    const q1 = maju(t, s6 + 0.15, 0.8), q2 = maju(t, s6 + 1.15, 0.9);
    taruh(kode2, q2 > 0 ? lompat([-0.2, 3.6, 1], [4.0, 2.3, 0.9], 0.9, halus(q2)) : lompat([-2.9, 2.0, 1.2], [-0.2, 3.6, 1], 0.7, halus(q1)), 0.8 * hadir(t, s6 + 0.05, s6 + 2.2));
    taruh(ok, [4.3, 4.35, 0.6], 0.85 * hadir(t, masuk + 0.3, s7 - 0.2));
    taruh(pK, [1.7, 4.0 + goyang(t), 0.3], hadir(t, s7 - 0.05), -0.08); taruh(pT, [1.7, 2.1 + goyang(t, 1), 0.3], hadir(t, K.W(7, 'yang')), -0.08);
    kam(c, kunci(t, [[K.mulai, [0, 3, 12.8]], [s1, [0, 3, 11.6]], [s3 - 0.3, [0, 3, 11.8]], [s3 + 0.5, [0, 3.1, 12.7]], [s7 - 0.3, [0, 3.1, 12.3]], [s7 + 0.4, [0, 3, 11.6]], [K.selesai, [0, 3, 11]]]), [0, 2.4, 0]);
    O.lencana('Tetap nyalakan OTP', 1330, 190, hadir(t, K.W(1, 'tetap'), s2 - 0.1));
    O.gelembung('Minta kodenya, dong!', mal, [0, 5.0, 0], hadir(t, s2 + 0.8, s3 - 0.4), '#ffb7ad');
    O.gelembung('Masukkan kodenya!', f, [0, 2.75, 0], hadir(t, K.W(5, 'masukkan'), s6 + 0.1), '#ffb7ad');
    O.lencana('Pencuri berhasil masuk', 1090, 160, hadir(t, masuk + 0.5, s7 - 0.3));
  } };
}

// ---------- 4. jebakan lain ----------
function jebakan(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const W = ['#7cc6f5', '#ffd05c', '#c3a6f5'], lubang = W.map((w, i) => grup(kotak(2.3, 3.5, 0.3, w, [0, 1.75, 0], 0.14), kotak(1.7, 2.9, 0.1, '#33304a', [0, 1.5, 0.14], 0.1), taruh(label(`Jalan ${i + 1}`, 1.9, TINTA, 0.32), [0, 3.75, 0.2])));
  const mal = pencuri(), orang = tokoh(), h = hp(layarHp, { jenis: 'telepon' }), h2 = hp(layarHp, chat());
  const kado = grup(papan(2.6, 1.9, [['Undangan', 0.42, '#c2410c'], ['Pernikahan', 0.34], ['Undangan.apk', 0.24, '#5b6785']], { tebal: 0.14 }), taruh(label('.APK', 1.2, MERAH, 0.32), [1.15, -0.85, 0.2]));
  const kutu = grup(bola(0.62, '#7a2f3b', [0, 0.5, 0]), bola(0.38, '#46506e', [0, 0.55, 0.5]));
  for (const s of [-1, 1]) { kutu.add(bola(0.12, '#ffffff', [s * 0.16, 0.65, 0.82], 12), bola(0.06, '#20222b', [s * 0.16, 0.65, 0.92], 8)); for (let i = 0; i < 3; i++) { const k = kotak(0.6, 0.09, 0.09, '#33304a', [s * 0.75, 0.3, -0.3 + i * 0.32], 0.03); k.rotation.z = -s * 0.5; kutu.add(k); } }
  const sms = Array.from({ length: 4 }, () => papan(1.0, 0.6, [['SMS', 0.3, BIRU]], { tebal: 0.08 }));
  const sv = server('SITUS A', '#33437a'), ember = Array.from({ length: 4 }, () => kunciWarna('#f2b632'));
  const pintu = ['Email', 'Medsos', 'Belanja', 'Bank'].map((q, i) => { const g = grup(kotak(1.55, 2.5, 0.2, '#fffaf0', [0, 1.25, 0], 0.1)); const d = grup(kotak(1.25, 2.1, 0.14, ['#5fb8f0', '#a78bf0', '#59c98f', '#ff8f6b'][i], [0.625, 1.05, 0.12], 0.08), bola(0.08, '#fff3cf', [1.08, 1.05, 0.24], 10)); d.position.set(-0.625, 0.06, 0.04); g.add(kotak(1.2, 2.05, 0.05, '#33304a', [0, 1.1, 0.09], 0.05), d, taruh(label(q, 1.5, TINTA, 0.26), [0, 2.72, 0.1])); g.userData.d = d; return g; });
  const besar = kunciEmas();
  scene.add(...lubang, mal, orang, h, h2, kado, kutu, ...sms, sv, ...ember, ...pintu, besar);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), minta = K.W(1, 'meminta'), coba = K.W(4, 'dicoba');
  return { scene, gambar(t, c, O) {
    lubang.forEach((g, i) => taruh(g, [-3.9 + i * 2.8, 0, -1.2], hadir(t, K.mulai + 0.1 + i * 0.12, s1 - 0.15)));
    const di1 = t > s1 - 0.15 && t < s2 - 0.15, di4 = t > s4 - 0.2;
    taruh(mal, t < s1 - 0.15 ? [campur(9, 4.4, keluar(maju(t, K.S(0) - 0.2, 1.3))), 0, 0.4] : di1 ? [4.0, 0, 0] : [4.7, 0, -1.4], t < s1 - 0.15 ? 0.9 : di1 ? hadir(t, s1, s2 - 0.2) : t > s3 && t < s4 - 0.1 ? hadir(t, s3 + 0.5, s4 - 0.2) : 0, -0.3);
    mal.userData.atur(t, { jalan: t < K.S(0) + 1.2 ? 1 : 0, kiri: di1 ? 'pikir' : 'atas', kanan: di1 ? 'turun' : 'atas', bicara: di1 ? 0.3 + 0.3 * Math.sin(t * 13) : 0, ucap: di1, lihat: [-0.8, 0], senyum: true });
    taruh(orang, [-3.5, 0, 0.3], hadir(t, s1, s2 - 0.2) + hadir(t, s5 - 0.1), 0.15);
    orang.userData.atur(t, { kanan: t > s5 ? 'jelas' : 'pikir', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], kejut: di1 && t > minta ? 0.6 : 0 });
    taruh(h, [0.1, 2.5 + (di1 ? Math.sin(t * 45) * 0.02 * (Math.sin(t * 5) > 0 ? 1 : 0) : 0), 0], 1.02 * hadir(t, s1, s2 - 0.2), 0);
    // APK
    const buka = keluar(maju(t, s3, 0.6)), a = hadir(t, s2, s4 - 0.25);
    taruh(h2, [-1.9, 2.55 + goyang(t), 0], 1.1 * a, 0.14); h2.userData.layar({ jenis: 'chat', dari: 'Nomor tak dikenal', pesan: [[['Undangan.apk', 'Mohon dibuka ya,', 'kami tunggu!'], '#c2410c', t > s3 ? 'Terpasang' : 'Pasang']] });
    taruh(kado, [campur(2.0, 1.7, buka), campur(2.8, 3.95, buka) + goyang(t, 2), 0.2], a * campur(1.1, 0.8, buka), -0.1);
    taruh(kutu, [1.7, 1.0 + Math.abs(Math.sin(t * 5)) * 0.12, 0.8], 1.3 * hadir(t, s3 + 0.15, s4 - 0.25), -0.35);
    sms.forEach((q, i) => { const k = ((t - K.W(3, 'membaca')) * 0.8 + 4 - i * 0.25) % 1, on = t > K.W(3, 'membaca') + i * 0.3 && t < s4 - 0.3; taruh(q, lompat([-1.7, 2.7, 0.7], [1.6, 1.8, 1.4], 1.1, k), on ? 0.9 * Math.min(1, k * 6, (1 - k) * 6) : 0); });
    // password bocor
    const di4s = hadir(t, s4, s5 - 0.2);
    taruh(sv, [-3.9, 0, 0], 0.98 * di4s, 0.25); sv.userData.atur(t, { panas: 0.7 * maju(t, K.W(4, 'bocor'), 0.6), cemas: 1, sibuk: 1, lihat: [0.6, -0.3] });
    pintu.forEach((g, i) => { const p = t < s5 - 0.2 ? [-0.9 + i * 1.75, 0.35, -0.3] : [-0.5 + i * 1.65, 0.35, -0.4]; taruh(g, p, 0.98 * hadir(t, s4 + 0.2 + i * 0.1)); g.userData.d.rotation.y = -1.25 * keluar(maju(t, coba + 0.55 + i * 0.22, 0.4)); });
    ember.forEach((q, i) => { const k = maju(t, coba - 0.2 + i * 0.22, 0.75); const awal = [-2.2, 2.0 + goyang(t, i), 1.0]; taruh(q, k > 0 ? lompat(awal, [-0.9 + i * 1.75, 1.6, 0.6], 1.3, halus(k)) : awal, di4 && k < 1 ? 1.0 * hadir(t, K.W(4, 'bocor')) : 0); q.rotation.z = -k * 6.28; });
    taruh(besar, [2.0, 4.35 + goyang(t), 0.6], 1.35 * hadir(t, s5)); besar.rotation.y = Math.sin(t * 2) * 0.3;
    kam(c, kunci(t, [[K.mulai, [0, 3, 12.8]], [s1, [0, 3, 12]], [s2, [0, 3, 11.8]], [s3, [0, 3, 11.4]], [s4, [0, 3, 12.2]], [s5, [0, 3.1, 12.2]], [K.selesai, [0, 3.1, 11.6]]]), [0, 2.4, 0]);
    O.gelembung('Saya dari bank. Sebutkan kodenya!', mal, [0, 5.0, 0], hadir(t, minta - 0.4, s2 - 0.3), '#ffb7ad');
    O.lencana('Bocor!', 470, 190, hadir(t, K.W(4, 'bocor'), s5 - 0.3));
  } };
}

// ---------- 5. kunci akunmu ----------
function kunciAkun(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d59b', lantai: '#cdf0da' });
  const orang = tokoh(), h = hp(layarHp, chat(PANIK)), no = silang(), ya = centang(), g = buatGembok(), br = brankas();
  const W = ['#e2574c', '#f2b632', '#3f8fe0'], kn = W.map(kunciWarna), nm = ['Email', 'Medsos', 'Bank'].map((q, i) => label(q, 1.25, W[i], 0.25));
  const aA = papan(3.5, 0.8, [[ASLI, 0.38, HIJAU]], {}), aP = papan(4.1, 0.8, [[PALSU, 0.36, MERAH]], {}), y2 = centang(), n2 = silang();
  const sj = sidikJari(), pt = orangLain('#2f5d8a', '#3b2a22', '#5a4236'), kode = kartuKode(), n3 = silang();
  pt.userData.kepala.add(kotak(2.06, 0.4, 1.66, '#1f4468', [0, 1.95, 0], 0.12), kotak(1.7, 0.1, 0.6, '#16324d', [0, 1.78, 0.95], 0.04), kotak(0.34, 0.26, 0.06, '#ffcf3f', [0, 1.98, 0.84], 0.04));
  scene.add(orang, h, no, ya, g, br, ...kn, ...nm, aA, aP, y2, n2, sj, pt, kode, n3);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), s6 = K.S(6), s7 = K.S(7), salah = K.W(4, 'tidak'), psl = K.W(6, 'di halaman'), ketik = K.W(2, 'atau');
  return { scene, gambar(t, c, O) {
    taruh(orang, [-3.6, 0, 0.3], 1, 0.12);
    const tolak = t > s7 + 0.5;
    orang.userData.atur(t, { kanan: tolak ? 'depan' : t < s1 ? 'jelas' : 'tunjuk', kiri: t < s1 ? 'jelas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [t < s1 ? 0 : 0.7, 0], senyum: true });
    taruh(g, [1.6, 2.4 + goyang(t), 0], 2.3 * hadir(t, K.S(0), s1 - 0.1)); const tutup = 1 - keluar(maju(t, K.W(0, 'menutup'), 0.35)); g.children[1].position.y = 0.26 + 0.22 * tutup; g.children[1].rotation.y = -0.7 * tutup;
    taruh(h, [1.3, 2.35 + goyang(t), 0], 1.02 * hadir(t, s1, s3 - 0.1), -0.1);
    const ks = Math.floor(kunci(t, [[ketik, 0], [ketik + 1.0, ASLI.length]], (k) => k));
    h.userData.layar(t < s2 ? chat(PANIK) : t < ketik ? { jenis: 'rumah' } : { jenis: 'login', alamat: ASLI.slice(0, ks) });
    taruh(no, [2.6, 1.5, 0.7], 1.3 * hadir(t, K.W(1, 'jangan') + 0.1, s2 - 0.05)); taruh(ya, [2.9, 3.8, 0.6], 0.95 * hadir(t, s2 + 0.3, s3 - 0.1));
    // pengelola password
    const di = hadir(t, s3, s5 - 0.1), gsr = halus(maju(t, K.W(4, 'berbeda') - 1.0, 0.5));
    taruh(br, [campur(1.5, 0.2, gsr) + (t > salah + 0.9 && t < salah + 2 ? Math.sin(t * 22) * 0.06 : 0), 0.15, -0.2], campur(1.12, 0.9, gsr) * di, -0.1); br.userData.roda.rotation.z = -halus(maju(t, s3 + 0.5, 1.2)) * 5;
    kn.forEach((q, i) => { const a = K.W(4, 'berbeda') - 0.5 + i * 0.25, p = lompat([0.2, 1.7, 1], [2.25 + i * 1.3, 3.1 + goyang(t, i), 0.7], 0.6, halus(maju(t, a, 0.7))); taruh(q, p, 0.85 * hadir(t, a, salah - 0.1)); taruh(nm[i], [p[0], p[1] - 1.05, 0.9], 0.85 * hadir(t, a + 0.35, salah - 0.1)); });
    const dA = hadir(t, s6 - 0.05), dP = hadir(t, psl - 0.05), salahA = hadir(t, salah + 0.1, s5 - 0.1);
    if (t < s5) { taruh(aP, [3.3, 3.5, 0.6], 0.98 * salahA, -0.08); taruh(n2, [3.3, 2.1, 0.8], 1.05 * hadir(t, K.W(4, 'alamat') - 0.1, s5 - 0.1)); }
    else { taruh(aP, [3.0, 1.5, 0.4], dP, -0.08); taruh(n2, [0.45, 1.5, 0.6], 0.72 * dP); }
    const kec = halus(maju(t, s6 - 0.3, 0.5));
    taruh(sj, [campur(1.6, 1.5, kec), campur(2.75, 4.12, kec) + goyang(t), 0.3], campur(1.6, 0.68, kec) * hadir(t, s5, s7 - 0.1), Math.sin(t * 1.4) * 0.2);
    if (t < s7 - 0.1) { taruh(aA, [3.0, 2.8, 0.4], dA, -0.08); taruh(y2, [0.45, 2.8, 0.6], 0.72 * hadir(t, s6 + 0.4)); } else [aA, aP, y2, n2].forEach((q) => taruh(q, [0, 0, 0], 0));
    // petugas gadungan
    taruh(pt, [campur(9, 3.7, keluar(maju(t, K.W(7, 'termasuk') - 0.6, 0.8))), 0, 0], t > s7 ? 1 : 0, -0.3); pt.userData.atur(t, { kiri: 'depan', lihat: [-0.8, 0], bicara: 0.25 + 0.25 * Math.sin(t * 12), ucap: t > K.W(7, 'termasuk') });
    taruh(kode, [0, 3.7 + goyang(t), 0.5], 1.45 * hadir(t, s7)); taruh(n3, [1.3, 3.2 + goyang(t), 0.9], 0.85 * hadir(t, K.W(7, 'jangan') + 0.5));
    kam(c, kunci(t, [[K.mulai, [0, 3, 12.8]], [s1, [0, 3, 11.8]], [s3, [0, 3, 11.6]], [salah, [0.1, 3, 12]], [s5, [0, 3, 11.8]], [s7, [0, 3, 12]], [K.selesai, [0, 3, 11.4]]]), [0, 2.4, 0]);
    const nomor = [[s1, s3, 'Jangan login dari link'], [s3, s5, 'Pakai pengelola password'], [s5, s7, 'Nyalakan passkey'], [s7, 1e9, 'Jangan bagikan OTP']];
    nomor.forEach(([a, b, q], i) => O.lencana(`${i + 1}. ${q}`, 960, 78, hadir(t, a, b - 0.1)));
    O.gelembung('Sebutkan kodenya!', pt, [0, 4.9, 0], hadir(t, K.W(7, 'termasuk') + 0.5), '#ffb7ad');
  } };
}

// ---------- 6. kalau telanjur ----------
function telanjur(K) {
  const scene = panggung({ atas: '#ffd0a0', bawah: '#fff0dd', tirai: '#f9ae66', lantai: '#f8dfc2' });
  const orang = tokoh(), h = hp(layarHp, { jenis: 'ganti', n: 0 }), jam = jamTangan();
  const kel = [orangLain('#8f7bea', '#5b3d28', '#7a5638', true), orangLain('#59c98f', '#2f2a2a', '#4a4242'), orangLain('#f59ab5', '#8a5a2b', '#a87440', true)];
  const bank = grup(kotak(4, 0.35, 2, '#fffaf0', [0, 0.17, 0], 0.05), kotak(3.4, 2.0, 1.2, '#ffe6c9', [0, 1.35, -0.2], 0.05), kotak(4, 0.4, 2, '#fffaf0', [0, 2.5, 0], 0.06), taruh(tabung(0.3, 2.35, 1.0, '#e79a3c', [0, 0, 0], 4), [0, 3.15, 0]), taruh(label('BANK', 1.7, '#3f6fc4', 0.34), [0, 2.52, 1.4]));
  for (let i = 0; i < 4; i++) bank.add(tabung(0.2, 0.2, 2.0, '#ffffff', [-1.5 + i, 1.35, 0.75], 16));
  bank.children[3].rotation.y = Math.PI / 4; bank.children[3].scale.set(1, 1, 0.55);
  const lapor = papan(4.6, 1.9, [['Lapor ke IASC (OJK)', 0.32, '#5b6785'], ['iasc.ojk.go.id', 0.6, '#c2410c'], ['Kontak OJK: 157', 0.32]], {});
  scene.add(orang, h, jam, ...kel, bank, lapor);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), s6 = K.S(6), lap = K.W(4, 'lalu');
  return { scene, gambar(t, c, O) {
    const pindah = halus(maju(t, s5 - 0.3, 0.6)), kmb = halus(maju(t, s6 - 0.2, 0.5));
    taruh(orang, [campur(-3.4, -1.7, kmb), 0, 0.4], 1, 0.12);
    orang.userData.atur(t, { kanan: t < s1 ? 'jelas' : t > s6 ? 'atas' : t > s3 && t < s4 ? 'pikir' : 'tunjuk', kiri: t < s1 ? 'jelas' : t > s6 ? 'atas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: [t < s1 || t > s6 ? 0.1 : 0.7, 0], senyum: t > s1 });
    taruh(jam, [1.7, 2.8, 0], 1.45 * hadir(t, K.W(0, 'jangan') + 0.4, s1 - 0.1), -0.1); jam.userData.jarum.rotation.z = -t * 3;
    taruh(h, [1.5, 2.6 + goyang(t), 0], 1.14 * hadir(t, s1, s3 - 0.1), -0.1);
    const tk = K.W(2, 'tidak');
    h.userData.layar(t < s2 ? { jenis: 'ganti', n: Math.floor(kunci(t, [[s1 + 0.2, 0], [K.E(1) - 0.4, 30]], (k) => k)), jadi: t > K.E(1) - 0.2 ? 1 : 0 } : { jenis: 'perangkat', tekan: t > tk - 0.2 ? 1 : 0, keluar: t > tk + 0.3 ? 1 : 0 });
    kel.forEach((o, i) => { const a = hadir(t, s3 + 0.1 + i * 0.15, s4 - 0.15), b = hadir(t, s6 + i * 0.12); taruh(o, t < s5 ? [0.1 + i * 2.15, 0, 0] : [[-4.2, 1.0, 3.6][i], 0, [-0.4, -0.4, 0.2][i]], 0.8 * (a + b), t < s5 ? -0.2 : 0); o.userData.atur(t + i, { kiri: t > s6 ? 'atas' : 'turun', kanan: t > s6 ? 'atas' : 'turun', lihat: t < s5 ? [-0.7, 0] : [0, 0], kejut: a * 0.6, senyum: t > s6 }); });
    taruh(bank, [1.6, 0, -0.6], 1.12 * hadir(t, K.W(4, 'segera') - 0.2, lap - 0.1), -0.12);
    taruh(lapor, [1.6, 3.0 + goyang(t), 0], 1.05 * hadir(t, lap, s5 - 0.1), -0.08);
    kam(c, kunci(t, [[K.mulai, [0, 3, 12.8]], [s1, [0, 3, 11.6]], [s3, [0, 3, 12.2]], [s4, [0, 3, 12]], [s5, [0, 3, 11.8]], [s6, [0, 3, 12.2]], [K.selesai, [0, 3, 11.4]]]), [0, 2.4, 0]);
    O.gelembung('Akunku dicuri. Abaikan pesan aneh, ya!', orang, [0.6, 4.95, 0], hadir(t, s3 + 0.4, s4 - 0.2));
    if (t > s5 - 0.05 && t < s6) {
      const k = keluar(maju(t, s5 + 0.2, 3)), n = Math.round(780706 * k).toLocaleString('id-ID');
      O.angka(n, 'laporan penipuan masuk ke IASC', 'Sejak Nov 2024 sampai 30 Nov 2026. Sumber: IASC, dikutip Kontan', 1290, 430, hadir(t, s5, s6 - 0.1));
    }
  } };
}

// ---------- 7. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), mal = pencuri(), jam = jamTangan(), ibu = orangLain('#a78bf0', '#6b4a3a', '#8a6350', true);
  const stop = grup(tabung(0.62, 0.62, 0.16, '#e2574c', [0, 0, 0], 8), kotak(0.16, 0.6, 0.1, '#ffffff', [-0.17, 0, 0.12], 0.04), kotak(0.16, 0.6, 0.1, '#ffffff', [0.17, 0, 0.12], 0.04)); stop.children[0].rotation.x = Math.PI / 2;
  const kaca = grup(cincin(0.48, 0.1, '#2a3963', [0, 0.1, 0]), kotak(0.17, 0.7, 0.17, '#8a5a2b', [0.52, -0.5, 0], 0.06), papan(0.86, 0.26, [['.contoh', 0.2, HIJAU]], { tebal: 0.05, warna: '#ffffff' })); kaca.children[1].rotation.z = 0.8; kaca.children[2].position.set(0, 0.1, 0);
  const isi = [stop, kaca, buatGembok()], W = ['#ff9f8f', '#ffd05c', '#8fd18a'], NM = ['Berhenti dulu', 'Cek alamatnya', 'Jaga kodenya'];
  const lapak = isi.map((m, i) => { const g = grup(kotak(2.25, 0.62, 1.4, W[i], [0, 0.31, 0], 0.12)); m.position.set(0, 1.55, 0); m.scale.setScalar(1.3); const l = papan(2.2, 0.5, [[NM[i], 0.27, TINTA]], { tebal: 0.06, r: 0.08 }); l.position.set(0, 0.31, 0.73); g.add(m, l); return g; });
  const laptop = grup(kotak(2.6, 1.7, 0.12, '#2a3963', [0, 1.0, 0], 0.08), kotak(2.35, 1.45, 0.04, '#24314f', [0, 1.0, 0.06], 0.05), kotak(2.7, 0.12, 1.4, '#dfe5f2', [0, 0.1, 0.7], 0.05), taruh(papan(2.2, 1.3, [['01101001', 0.32, '#7fe0b4'], ['akses ditolak', 0.26, '#ff9f8f']], { warna: '#24314f', tebal: 0.03 }), [0, 1.0, 0.09]));
  const h = hp(layarHp, { jenis: 'chat', dari: 'Keluarga', pesan: [[['Tonton ini dulu', 'sebelum klik', 'link aneh, ya!'], '#c2185b', 'Putar video']] });
  const aman = buatGembok('#59c98f');
  scene.add(orang, mal, jam, ibu, ...lapak, laptop, h, aman);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), akhir = K.E(5) + 0.2;
  return { scene, gambar(t, c, O) {
    const dadah = t > s5 - 0.1;
    taruh(orang, [campur(-3.9, -3.3, halus(maju(t, akhir, 0.7))), 0, 0.2], 1);
    orang.userData.atur(t, { kanan: dadah ? [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0] : t > s2 ? 'jelas' : 'tunjuk', kiri: t > s2 && !dadah ? 'jelas' : 'turun', bicara: O.bicara, ucap: O.ucap, lihat: dadah ? [0.1, 0] : [0.7, 0], senyum: true });
    ['Berhenti', 'cek', 'dan'].forEach((q, i) => { const a = K.W(1, q) - 0.1; taruh(lapak[i], [-0.85 + i * 2.35, 1.0, 0], hadir(t, K.S(0) + 0.3 + i * 0.25, s2 - 0.1) * (0.9 + 0.09 * hadir(t, a, a + 1.1)), -0.08); isi[i].rotation.y = Math.sin(t * 2 + i) * 0.25; });
    const m = hadir(t, s2, s4 - 0.1);
    taruh(mal, [2.0, 0, -0.4], m, -0.15); mal.userData.atur(t, { kiri: t < s3 ? 'depan' : 'turun', kanan: t < s3 ? 'depan' : 'tunjuk', lihat: [t < s3 ? 0 : 0.7, t < s3 ? -0.9 : 0], senyum: t > s3, kejut: t < s3 ? 0.5 : 0 });
    taruh(laptop, [2.0, 0.55, 1.1], 0.9 * hadir(t, s2 + 0.2, s3 - 0.05), -0.15);
    taruh(jam, [4.4, 2.6, 0], 1.0 * hadir(t, K.W(3, 'membuat') - 0.2, s4 - 0.1), -0.2); jam.userData.jarum.rotation.z = -t * 10;
    taruh(ibu, [3.9, 0, 0], 0.95 * hadir(t, s4 + 0.1, s5 - 0.05), -0.25); ibu.userData.atur(t, { kiri: 'jelas', lihat: [-0.7, 0], senyum: true });
    taruh(h, [0.6, 2.5 + goyang(t), 0], 1.0 * hadir(t, s4 + 0.2, s5 - 0.05), 0.05);
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12]], [s2, [0, 3, 11.8]], [s4, [0, 3, 11.8]], [K.selesai, [0, 3, 11]]]), [0, 2.4, 0]);
    taruh(aman, [1.6, 0.75 + Math.abs(Math.sin(t * 4)) * 0.22, 0.8], 1.5 * hadir(t, s5)); aman.rotation.y = Math.sin(t * 2) * 0.3;
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 330, maju(t, akhir, 0.8), '#8c1d45');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#c3b4fb', bawah: '#efe9ff', tirai: '#9b86ee', lantai: '#d9cdfa' });
  const orang = tokoh(), mal = pencuri(), ke = kunciEmas(), h = hp(layarHp, { jenis: 'login', alamat: '', n: 9 });
  taruh(orang, [-3.7, -0.6, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'pikir', kiri: 'atas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(mal, [3.6, -0.6, 0.6], 1.14, -0.25); mal.userData.atur(0.9, { kiri: 'atas', kanan: 'pinggang', lihat: [-0.8, 0], senyum: true });
  taruh(h, [0.0, 1.3, 0.2], 0.56, 0.05); h.rotation.z = 0.08;
  taruh(ke, [1.5, 2.1, 1.6], 1.1); ke.rotation.z = 0.5;
  scene.add(orang, mal, ke, h);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['AKUNMU DICURI', 'TANPA DITEBAK'], 'PHISHING • OTP • APK'); } };
}

export const BAB = { pembuka, umpan, palsu, otp, jebakan, kunci: kunciAkun, telanjur, penutup };
export const WARNA_BAB = { pembuka: ['#bccbfb', '#2b3c9b'], umpan: ['#a3dcf2', '#0f4f6e'], palsu: ['#ffe08a', '#7a4a00'], otp: ['#cdbcf8', '#43259b'], jebakan: ['#ffb9a3', '#8c2a12'], kunci: ['#a4ecbf', '#14603a'], telanjur: ['#ffd0a0', '#8a3d12'], penutup: ['#ffc3d6', '#8c1d45'] };
