// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 106;
export const AKOR = [[57, 60, 64, 69], [53, 57, 60, 65], [60, 64, 67, 71], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const lompat = (t, k = 6, j = 0.2) => n(k, (i) => petik(t + i * j, 79 + ((i * 5) % 12), 0.055, 0.14));
  const kresek = (t, k = 5) => n(k, (i) => petik(t + i * 0.45, 46 + (i % 2) * 3, 0.13, 0.08));
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([S('pembuka', 0, 'suaranya') + 0.2, S('pembuka', 1) + 0.2, S('pembuka', 2), S('pembuka', 3), S('potongan', 0, 'tidak') - 0.1, S('potongan', 1), ...n(5, (i) => S('potongan', 1, 'potongan') - 0.2 + i * 0.1), S('potongan', 2), ...n(6, (i) => S('potongan', 2) + 0.2 + i * 0.4),
    S('jalan', 0, 'ramai') - 0.4, S('jalan', 1, 'mouse') - 0.1, S('jalan', 1, 'perangkat') - 0.1, S('jalan', 2), S('lompat', 1, '79') - 0.1, S('lompat', 1, '1.600') - 0.2, S('lompat', 2), S('lompat', 2, 'dihindari') - 0.6, S('lompat', 3, 'perangkatnya') - 0.2, S('lompat', 3, 'perangkatnya') + 0.1,
    S('tubuh', 0, 'Badan') - 0.15, S('tubuh', 1, 'menghalangi') - 0.2, S('tubuh', 2, 'memantul') - 0.3, S('tubuh', 3, 'putus') - 0.2, S('habis', 1, 'telat') - 0.1, S('habis', 2, 'berhenti'), S('tips', 0, 'sisi') - 0.3, S('tips', 1), S('tips', 2), S('tips', 3), S('tips', 3, 'pilih') + 0.3,
    ...n(3, (i) => S('penutup', 1) + 0.45 + i * 0.7), S('penutup', 1, 'Tulis'), S('penutup', 2)]);
  wus([S('potongan', 1, 'mengirimnya') - 0.2, S('potongan', 3) + 0.3, S('potongan', 3, 'HP'), S('jalan', 1), S('jalan', 3) + 0.2, S('tubuh', 2), S('tubuh', 3) + 0.1, S('habis', 1), S('tips', 0, 'sisi') - 0.2, S('tips', 1) + 0.5, S('tips', 2, 'pindahkan') + 0.5, S('tips', 2, 'pindahkan') + 0.85]);
  kresek(S('pembuka', 0, 'suaranya')); kresek(S('habis', 1) + 0.5, 6);
  lompat(S('lompat', 0) + 0.2, 5, 0.59); lompat(S('lompat', 1, '1.600') - 0.2, 14, 0.1); lompat(S('lompat', 2), 6, 0.42);
  petik(S('jalan', 3, 'bertabrakan') + 0.5, 36, 0.4, 0.4); petik(S('jalan', 3, 'bertabrakan') + 0.53, 43, 0.25, 0.3);
  [S('potongan', 3) + 1.1, S('jalan', 3, 'bertabrakan') + 0.8, S('lompat', 3, 'tinggal') - 0.1, S('tubuh', 1, 'menghalangi'), S('tubuh', 3, 'putus'), S('habis', 2, 'berhenti') - 0.1].forEach(murung);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  riang(S('potongan', 3, 'HP') + 1.4, [79, 84]);
  riang(S('lompat', 2, 'dihindari'), [79, 84]);
  riang(S('tubuh', 2, 'sampai') - 0.1, [76, 79, 84]);
  riang(S('habis', 3) + 0.7, [72, 76, 79, 84]);
  [S('tips', 0, 'sisi') + 0.7, S('tips', 1) + 2.7, S('tips', 2, 'pindahkan') + 2.1, S('tips', 3, 'pilih') + 0.5].forEach((t) => riang(t, [79, 84]));
  riang(E('penutup', 2) + 0.25, [72, 76, 79, 84]);
}
