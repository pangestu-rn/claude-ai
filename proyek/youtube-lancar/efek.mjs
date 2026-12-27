// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 100;
export const AKOR = [[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([S('pembuka', 1) + 0.1, S('pembuka', 2), ...n(5, (i) => S('pembuka', 3) + 0.5 + i * 0.2),
    S('potong', 0, 'Kalau') - 0.1, ...n(5, (i) => S('potong', 1, 'dipotong') + i * 0.12), S('potong', 1, 'Satu') - 0.1, S('potong', 2), ...n(3, (i) => S('potong', 3) + i * 2),
    S('tabung', 0), S('tabung', 0) + 0.4, ...n(5, (i) => S('tabung', 0) + 2 + i * 0.67), S('tabung', 1, 'Namanya') - 0.1, S('tabung', 1, 'garis') + 0.3, S('tabung', 2) + 0.3,
    ...n(3, (i) => S('ukuran', 0) + 0.5 + i * 0.7), S('ukuran', 1), S('ukuran', 1, '5 Mbps') - 0.1, S('ukuran', 1, 'Yang 360p') - 0.1, S('ukuran', 1, '0,7') - 0.1, S('ukuran', 2), S('ukuran', 3),
    ...n(5, (i) => S('berubah', 0) + 0.3 + i * 0.3), ...n(16, (i) => S('berubah', 1) + 0.25 + i * 0.16), S('berubah', 2) + 0.3, ...n(5, (i) => S('berubah', 2, 'Selebihnya') - 0.1 + i * 0.28), S('berubah', 3),
    S('gudang', 0, 'Video') - 0.1, S('gudang', 1) + 0.4, S('gudang', 1) + 1, ...n(4, (i) => S('gudang', 2) + 0.9 + i * 0.35), S('gudang', 2, 'ramai') - 0.1,
    S('tips', 0), S('tips', 1, 'otomatis') - 0.1, S('tips', 2, 'hemat') - 0.1, S('tips', 3), ...n(5, (i) => S('tips', 3) + 0.7 + i * 0.4),
    S('penutup', 1, 'Gambar') - 0.1, S('penutup', 1, 'atau') - 0.1, S('penutup', 1, 'Tulis') - 0.1, S('penutup', 2)]);
  wus([S('pembuka', 3) + 0.2, S('potong', 1, 'dipotong') - 0.1, S('potong', 2) - 0.1, S('tabung', 1, 'garis') - 0.2, S('tabung', 2) - 0.3, S('ukuran', 1) + 0.2, S('ukuran', 3) - 0.1, S('berubah', 3), S('gudang', 0) + 0.1, S('gudang', 3), S('tips', 3)]);
  [S('potong', 0, 'Kalau') + 1, S('tabung', 3, 'habis') + 0.1, S('ukuran', 2, 'melambat'), S('berubah', 1) + 2.6].forEach(murung);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  [S('potong', 3) + 0.6, S('tabung', 2, 'memakai'), S('ukuran', 3, 'Lebih'), S('berubah', 3, 'Rumah') + 0.3, S('gudang', 3) + 0.9, S('tips', 1, 'otomatis') + 0.4, S('tips', 2, 'hemat') + 0.4, S('penutup', 0, 'Videonya')].forEach((t) => riang(t, [79, 84]));
  riang(E('penutup', 2) + 0.25, [72, 76, 79, 84]);
}
