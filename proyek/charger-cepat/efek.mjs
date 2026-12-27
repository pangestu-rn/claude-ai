// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[62, 66, 69, 74], [57, 61, 64, 69], [59, 62, 66, 71], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([S('pembuka', 0) + 1.4, S('pembuka', 1), S('pembuka', 2),
    ...['volt', 'ampere', 'watt'].map((q) => S('bus', 0, q) - 0.1), ...n(9, (i) => S('bus', 1) + 0.2 + i * 0.077), S('bus', 2, '10 watt') - 0.1, S('bus', 2, 'Langsung') - 0.1, S('bus', 3),
    S('kenalan', 0, 'mengobrol') - 0.4, S('kenalan', 0, 'mengobrol') + 0.3, S('kenalan', 1), S('kenalan', 1, 'HP lalu') + 0.2, S('kenalan', 2), S('kenalan', 2, 'mereka') + 0.4, S('kenalan', 3), S('kenalan', 3, 'HP cuma') + 0.2,
    S('pecah', 1), S('pecah', 2, 'dipecah'), S('pecah', 3) + 0.1, S('pecah', 3) + 0.35,
    ...n(10, (i) => S('kursi', 0, 'Saat') + 0.3 + i * 0.31), S('kursi', 1) + 1.4, S('kursi', 1) + 2, S('kursi', 2), S('kursi', 2, '20 menit') - 0.1, S('kursi', 2, '40 watt') - 0.2, S('kursi', 3) + 0.3,
    S('panas', 1, 'HP langsung') + 0.1, S('panas', 2), S('panas', 2) + 0.4, S('panas', 3), S('panas', 3) + 0.3,
    S('tips', 0, 'Cek') + 0.3, S('tips', 0, 'Cek') + 1.5, S('tips', 1), S('tips', 1, 'Kabel rusak') - 0.1, S('tips', 2), S('tips', 2, 'taruh') - 0.1, S('tips', 3),
    S('penutup', 0, 'Busnya') - 0.1, S('penutup', 0, 'obrolannya') - 0.1, S('penutup', 0, 'dan') - 0.1, S('penutup', 1), S('penutup', 1, 'Tulis') - 0.1, S('penutup', 2)]);
  wus([S('pembuka', 1) - 0.2, S('pembuka', 3), S('bus', 0, 'Bayangkan'), S('bus', 2) + 0.1, S('bus', 2, 'Charger 9'), S('kenalan', 3) - 0.1, S('kenalan', 3, 'HP cuma') + 0.6, S('pecah', 0) - 0.4, S('pecah', 2) + 0.1, S('panas', 1, 'HP langsung') - 0.1]);
  [S('pembuka', 0) + 0.3, S('kenalan', 2) + 0.9, S('pecah', 0, 'terlalu'), S('panas', 0) + 2, S('panas', 3, 'karena') + 0.6, S('tips', 1, 'Kabel rusak') + 0.6, S('tips', 2) + 0.8].forEach(murung);
  riang(E('pembuka', 3) + 0.15, [74, 78, 81, 86]);
  [E('pembuka', 2) - 0.3, S('bus', 2, 'Langsung') + 0.2, S('kenalan', 1, 'HP lalu') + 0.6, S('pecah', 2, 'dipecah') + 0.4, S('kursi', 2, '20 menit') + 0.3, S('tips', 1) + 0.7, S('tips', 2, 'taruh') + 0.8, S('tips', 3, '80 persen') + 0.4].forEach((t) => riang(t, [81, 86]));
  riang(E('penutup', 2) + 0.25, [74, 78, 81, 86]);
}
