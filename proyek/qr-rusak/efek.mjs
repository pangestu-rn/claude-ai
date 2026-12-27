// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 106;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const klik = (t, k = 6) => n(k, (i) => petik(t + i * 0.09, 96 + (i % 2) * 3, 0.05, 0.12));
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([S('pembuka', 0, 'kopi') - 0.1, S('pembuka', 0, 'stiker') - 0.1, S('pembuka', 1), S('pembuka', 2) + 0.3,
    S('isi', 0, 'tulisan') - 0.1, S('isi', 1) + 0.6, S('isi', 1, 'kotak putih') - 0.1, S('isi', 2), ...n(8, (i) => S('isi', 2, 'delapan') - 0.15 + i * 0.09), S('isi', 3, 'jadilah'),
    S('sudut', 0, 'tiga'), S('sudut', 1), S('sudut', 1, 'kamera'), S('sudut', 3), S('sudut', 3, '1994') - 0.1,
    S('cadangan', 0, 'data') + 0.15, ...['empat', 'tujuh', 'dan dua', 'jumlahnya'].map((q) => S('cadangan', 1, q) - 0.1), S('cadangan', 2), S('cadangan', 3) + 0.6, S('cadangan', 4),
    ...n(4, (i) => S('tingkat', 0) + i * 0.2), S('tingkat', 1, 'Yang paling tinggi'), S('tingkat', 2), S('tingkat', 2) + 0.5, S('tingkat', 3), S('tingkat', 3, 'logo') - 0.1,
    S('gagal', 0) + 0.35, ...n(7, (i) => S('gagal', 1) + 0.3 + i * 0.28), S('gagal', 2) + 0.4, S('gagal', 3, 'stiker'),
    S('tips', 1), S('tips', 1, 'logo') - 0.1, S('tips', 1, 'ditempel'), S('tips', 2), S('tips', 2) + 0.6, S('tips', 2, 'kotaknya'), S('tips', 3), S('tips', 4), ...n(6, (i) => S('tips', 4, 'dicetak') - 0.05 + i * 0.09),
    S('penutup', 1), S('penutup', 1, 'Coba'), S('penutup', 2)]);
  wus([S('pembuka', 0, 'sobek') - 0.15, S('isi', 0, 'digambar') - 0.2, S('sudut', 2) + 0.3, S('sudut', 2, 'terbalik') - 0.4, S('cadangan', 0, 'data') - 0.2, S('cadangan', 2, 'ketumpahan') - 0.2, S('cadangan', 4, 'dihitung') - 0.2, S('gagal', 3, 'stiker') + 0.1, S('penutup', 0, 'yang hilang')]);
  klik(S('isi', 0, 'digambar'), 14); klik(S('isi', 2, 'Digambar'), 8); klik(S('isi', 3), 18); klik(S('sudut', 1), 10); klik(S('gagal', 3, 'stiker') + 0.7, 8);
  [S('pembuka', 0, 'kopi') + 0.15, S('cadangan', 2, 'ketumpahan') + 0.2, S('gagal', 1, 'datanya'), S('gagal', 3, 'bingung') - 0.2].forEach(murung);
  riang(S('pembuka', 1, 'masih') - 0.1, [79, 84, 88]);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  riang(S('sudut', 2) + 1.1, [79, 84]);
  riang(S('sudut', 2, 'terbalik') + 0.65, [79, 84, 88]);
  riang(S('cadangan', 3, 'tujuh'), [76, 79, 84, 88]);
  riang(S('cadangan', 4, 'dihitung') + 0.9, [76, 79, 84]);
  riang(S('gagal', 2, 'masih') - 0.1, [79, 84]);
  riang(S('tips', 4, 'scan') + 0.4, [76, 79, 84]);
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
