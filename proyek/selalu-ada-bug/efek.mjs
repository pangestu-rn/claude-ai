// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 106;
export const AKOR = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const klik = (t) => [84, 72].forEach((m, i) => petik(t + i * 0.09, m, 0.2, 0.18));
  // Tombol yang ditekan berulang, lalu sakelar.
  [...n(4, (i) => S('serangga', 0, 'tombol') + i * 0.55), S('kombinasi', 1, 'nyala'), S('kombinasi', 1, 'mati'), S('rilis', 4, 'update') + 0.3].forEach(klik);
  pop([0.7, ...n(2, (i) => S('pembuka', 0, 'perbaikan') + i * 0.3), ...n(3, (i) => S('pembuka', 1) + 0.2 + i * 0.25), ...n(4, (i) => S('pembuka', 1, 'Bulan') + 0.1 + i * 0.22), S('pembuka', 2),
    S('serangga', 0) + 0.3, S('serangga', 1), S('serangga', 3), S('serangga', 3, 'Thomas') - 0.2,
    S('patuh', 0) + 0.3, S('patuh', 1, 'Beli'), ...n(6, (i) => S('patuh', 2) + 0.7 + i * 0.28), S('patuh', 2, 'telurnya'), S('patuh', 3, 'Perintahnya') + 0.4, S('patuh', 3, 'Perintahnya') + 0.7, S('patuh', 3, 'Banyak'),
    ...n(3, (i) => S('kombinasi', 0) + 0.2 + i * 0.25), S('kombinasi', 1, 'seribu'), ...n(4, (i) => S('kombinasi', 2, 'Padahal') + 0.1 + i * 0.22), ...n(3, (i) => S('kombinasi', 3, 'tapi') + 0.2 + i * 0.25),
    ...n(5, (i) => S('sambung', 0) - 0.6 + i * 0.12), S('sambung', 1, 'memperbaiki') + 0.5, S('sambung', 2) + 0.1, S('sambung', 2, 'tempat'), S('sambung', 2, 'tempat') + 0.3,
    S('mars', 1), S('mars', 1, 'Tim lain'), S('mars', 3, 'tidak'),
    S('rilis', 0) + 0.3, S('rilis', 1), ...n(4, (i) => S('rilis', 1, 'Jadi') + 0.15 + i * 0.12), S('rilis', 2, 'perbaiki'), S('rilis', 2, 'antre') - 0.3, ...['langkahnya', 'tangkapan', 'versi'].map((k) => S('rilis', 3, k) - 0.3),
    ...['perintahnya', 'kemungkinannya', 'semuanya'].map((k) => S('penutup', 0, k)), ...n(3, (i) => S('penutup', 2) + 0.3 + i * 0.6), S('penutup', 3)]);
  wus([S('serangga', 1, 'serangga sungguhan'), S('serangga', 2, 'menempelnya') - 0.4, S('patuh', 2), S('kombinasi', 1, 'Sepuluh'), S('kombinasi', 3), S('sambung', 1, 'Eh'), S('sambung', 1, 'Eh') + 0.5, S('mars', 0, 'Tahun'), S('mars', 2) + 0.2, S('rilis', 2) - 0.4, S('rilis', 4, 'sudah'), S('penutup', 1, 'tapi')]);
  [S('serangga', 0, 'tapi'), S('patuh', 3, 'Perintahnya'), S('sambung', 1, 'bayar'), S('mars', 1, 'Angkanya'), S('mars', 2, 'lalu hilang') + 0.2, S('mars', 3, 'kesalahan')].forEach(murung);
  // Kepak sayap ngengat dan angka yang naik cepat.
  n(8, (i) => petik(S('serangga', 1, 'serangga sungguhan') + i * 0.1, i % 2 ? 91 : 88, 0.05, 0.08));
  n(9, (i) => petik(S('kombinasi', 2, 'Lebih') + i * 0.08, 72 + i * 2, 0.09, 0.15));
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]);
  [S('serangga', 2, 'buku'), S('kombinasi', 3, 'adanya') + 0.6, S('rilis', 4, 'sudah') + 1, S('penutup', 1, 'memperbaikinya') + 0.2].forEach((t) => riang(t, [79, 84]));
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
