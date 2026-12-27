// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const ketik = (t, k = 8, j = 0.16) => n(k, (i) => petik(t + i * j, 82 + ((i * 5) % 9), 0.05, 0.08));
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([0.9, 1.8, S('pembuka', 1, 'tiang') - 0.1, S('pembuka', 2), S('pembuka', 2) + 1.7, ...n(3, (i) => S('pembuka', 3) + i * 0.2),
    S('penjaga', 0, 'manusia') - 0.1, S('penjaga', 0, 'program') - 0.1, ...n(6, (i) => S('penjaga', 1) + i * 0.16), ...n(9, (i) => S('penjaga', 2) + 0.5 + i * 0.24), ...n(4, (i) => S('penjaga', 2, 'membanjiri') - 0.1 + i * 0.25), S('penjaga', 3),
    S('huruf', 1) + 0.7, ...n(3, (i) => S('huruf', 1, 'Komputer') + 0.2 + i * 0.2), ...n(4, (i) => S('huruf', 2) + 0.4 + i * 0.3), S('huruf', 3) + 1.0,
    S('koran', 0) + 0.2, S('koran', 0, 'Layanannya') + 0.3, S('koran', 1) + 0.4, S('koran', 1, 'Kata pertama') + 0.3, S('koran', 1, 'Itulah') - 0.1, S('koran', 2) + 0.2, S('koran', 2, 'Jawaban') - 0.1, S('koran', 3),
    ...n(4, (i) => S('lampu', 0, 'Banyak') - 0.1 + i * 0.65), ...['lampu merah', 'zebra', 'bus', 'sepeda'].map((f) => S('lampu', 1, f) - 0.15), ...n(3, (i) => S('lampu', 2) + 0.6 + i * 0.55), S('lampu', 3, 'Google') + 0.2, S('lampu', 3, 'untuk memperbaiki') - 0.2,
    ...n(3, (i) => S('gerak', 0, 'Tahun') - 0.1 + i * 0.5), S('gerak', 1), ...n(3, (i) => S('gerak', 2) + 0.2 + i * 0.2), S('gerak', 3), S('gerak', 3, 'Kalau meragukan') + 0.4,
    S('palsu', 0) + 1.7, ...['Windows', 'R,', 'menempelkan', 'Enter'].map((f) => S('palsu', 1, f) - 0.1), S('palsu', 2), S('palsu', 3), S('palsu', 3, 'tutup') + 0.4,
    S('penutup', 0, 'ujian') - 0.1, S('penutup', 0, 'pelajaran') - 0.1, ...n(3, (i) => S('penutup', 1) + 0.3 + i * 0.4), S('penutup', 2)]);
  wus([S('pembuka', 2) + 0.4, S('penjaga', 3) + 0.9, S('huruf', 1) - 0.2, S('huruf', 2), S('koran', 2), S('koran', 3) + 0.5, S('lampu', 0) + 0.2, S('lampu', 3), S('gerak', 1, 'mencentang') - 0.2, S('palsu', 2, 'Itu bisa'), S('palsu', 3, 'tutup') - 0.9]);
  ketik(S('penjaga', 1) + 1.2, 14); ketik(S('huruf', 2) + 1.7, 6); ketik(S('koran', 3) + 1, 18, 0.2);
  [S('penjaga', 3, 'susah') + 0.1, S('huruf', 1, 'Komputer') + 0.9, S('huruf', 3) + 1.1, S('palsu', 0) + 1.8, S('palsu', 2) + 0.1, S('palsu', 2, 'Itu bisa') + 0.3].forEach(murung);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  riang(S('huruf', 2, '99,8%'), [76, 79, 84]);
  riang(S('gerak', 0, 'lolos'), [76, 79, 84]);
  [S('penjaga', 3) + 2.4, S('huruf', 1) + 1.0, S('koran', 1, 'Kata pertama') + 1.0, S('koran', 2, 'Jawaban') + 0.5, S('lampu', 2, 'Ini'), S('lampu', 3, 'untuk memperbaiki') + 0.5, S('gerak', 3) + 0.6, S('palsu', 3, 'tutup') + 0.9].forEach((t) => riang(t, [79, 84]));
  riang(E('penutup', 2) + 0.25, [72, 76, 79, 84]);
}
