// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[57, 60, 64, 69], [53, 57, 60, 65], [60, 64, 67, 72], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  // Ketukan papan ketik saat kode ditulis.
  const ketik = (a, b) => { for (let t = a, i = 0; t < b; t += 0.09 + (i * 7 % 5) * 0.012, i++) petik(t, 88 + (i * 5) % 7, 0.035, 0.06); };
  ketik(S('pembuka', 0, 'Beberapa') - 0.1, E('pembuka', 0) - 0.2); ketik(S('agen', 0), S('agen', 0, 'menjalankan') - 0.1); ketik(S('agen', 3, 'memperbaiki') - 0.1, S('agen', 3, 'Nah') - 0.6); ketik(S('penutup', 1), S('penutup', 2) - 0.6);
  pop([S('pembuka', 0, 'buatkan') - 0.1, S('pembuka', 1, 'kuliah') + 0.25, S('pembuka', 1, 'begadang') + 0.25, S('pembuka', 2),
    S('belajar', 2, 'Kurung') - 0.1, S('belajar', 2, 'Kurung') + 0.15, S('belajar', 2, 'ditutup') - 0.2, S('belajar', 2, 'Setelah') + 0.05, S('belajar', 2, 'syarat') - 0.2, S('belajar', 3, 'tidak') - 0.1, ...n(4, (i) => S('belajar', 3, 'Dia menyusun') - 0.1 + i * 0.22),
    S('token', 0, 'tidak') - 0.1, S('token', 1, 'satu'), S('token', 1, 'token'), S('token', 1, 'Lalu') + 0.1, S('token', 2, 'lalu') - 0.1, S('token', 2, 'diskon') - 0.15,
    S('konteks', 1, 'permintaan') + 0.5, S('konteks', 1, 'file yang') + 0.5, S('konteks', 1, 'file lain') + 0.5, S('konteks', 2, 'konteks') - 0.1, S('konteks', 3, 'tidak ikut') - 0.1,
    S('agen', 1), S('agen', 2, 'hasilnya') - 0.1, ...['Rencanakan', 'kerjakan', 'periksa', 'ulangi'].map((k) => S('agen', 4, k) - 0.1),
    S('batas', 0, 'Tunggu') - 0.1, S('batas', 1), S('batas', 2), S('batas', 2) + 0.3, S('batas', 2, 'karena') - 0.1, S('batas', 3, '45 persen') - 0.2,
    ...['masukan', 'hasil', 'batasannya'].map((k) => S('tips', 0, k) - 0.1), ...n(4, (i) => S('tips', 1) + 0.1 + i * 0.4), S('tips', 2), S('tips', 2) + 0.3, S('tips', 2, 'termasuk'), S('tips', 2, 'termasuk') + 0.3, S('tips', 3, 'dijelaskan') - 0.2,
    ...n(4, (i) => S('penutup', 0, 'sepotong') - 0.1 + i * 0.28), ...n(3, (i) => S('penutup', 2, 'aplikasi') + 0.3 + i * 0.55)]);
  wus([S('pembuka', 1), S('belajar', 0) - 0.2, ...n(5, (i) => S('belajar', 1) + 0.2 + i * 0.64), S('belajar', 3), S('token', 0) - 0.2, S('token', 3), S('konteks', 1), S('konteks', 3, 'File'), S('agen', 4), S('batas', 1, 'membayar') - 0.2, S('batas', 3), S('tips', 1), S('tips', 3), S('penutup', 1), S('penutup', 3)]);
  // Uang yang terbang ke pembeli.
  n(8, (i) => petik(S('batas', 1, 'membayar') - 0.1 + i * 0.2, 91 + (i % 3) * 3, 0.07, 0.25));
  [S('konteks', 0) + 0.4, S('konteks', 3, 'tidak ikut'), S('agen', 2, 'hasilnya'), S('batas', 1, 'Harganya'), S('batas', 3, '45 persen')].forEach(murung);
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]);
  [E('pembuka', 0) - 0.3, S('belajar', 3, 'Dia menyusun') + 1.1, S('token', 2, 'diskon'), S('agen', 3, 'Nah'), S('tips', 1) + 1.9, S('tips', 2, 'termasuk') + 0.7, S('penutup', 0, 'memeriksa') + 0.3].forEach((t) => riang(t, [79, 84]));
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
