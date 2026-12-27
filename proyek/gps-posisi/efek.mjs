// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[60, 64, 67, 71], [55, 59, 62, 67], [57, 60, 64, 67], [53, 57, 60, 64]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const bip = (t, k = 4) => n(k, (i) => petik(t + i * 0.28, 91 + (i % 2) * 5, 0.05, 0.16));
  const detak = (t, k = 6) => n(k, (i) => petik(t + i * 0.4, 84 + (i % 2) * 3, 0.06, 0.08));
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([S('pembuka', 0, 'titik') - 0.1, S('pembuka', 0, 'Itu'), S('pembuka', 1) + 0.4, ...n(8, (i) => S('satelit', 0) + 0.3 + i * 0.15), S('satelit', 0, 'Tingginya'),
    S('satelit', 1), S('satelit', 1, 'ini posisiku') - 0.1, S('satelit', 1, 'ini jam') - 0.1, S('satelit', 2) + 0.2, S('satelit', 2, 'tidak') + 0.3,
    S('jarak', 0, 'Kuncinya') - 0.1, S('jarak', 1), S('jarak', 2), S('jarak', 2, 'berangkat') - 0.1, S('jarak', 2, 'sampai') - 0.1, S('jarak', 2, 'Selisihnya'), S('jarak', 3, 'kurang'),
    S('lingkaran', 1), S('lingkaran', 1, 'tinggal') - 0.1, S('lingkaran', 1, 'tinggal') + 0.15, S('lingkaran', 2), ...n(3, (i) => S('lingkaran', 3) + i * 0.25), S('lingkaran', 3) + 1,
    S('jam', 0, 'sedangkan') - 0.1, S('jam', 1) + 0.1, S('jam', 2), S('jam', 2, 'satelit'), S('jam', 3), S('jam', 4) + 0.2,
    S('meleset', 1), S('meleset', 1, 'lima') - 0.1, S('meleset', 2), S('meleset', 3), S('meleset', 3, 'WiFi') - 0.2, S('meleset', 3, 'menara') - 0.2,
    S('tips', 0, 'Sebenarnya') - 0.1, S('tips', 1) + 0.3, ...n(3, (i) => S('tips', 3, 'aplikasi') - 0.2 + i * 0.2), S('tips', 4), S('tips', 4, 'matikan'), S('tips', 4, 'matikan') + 0.5,
    ...n(3, (i) => S('penutup', 1) + 0.45 + i * 0.9), S('penutup', 1, 'Tulis'), S('penutup', 2)]);
  wus([S('pembuka', 2) - 0.1, S('pembuka', 3) + 0.5, S('satelit', 2) - 0.1, S('jarak', 1, 'Kilatnya') - 0.05, S('jarak', 1, 'suaranya') - 0.1, S('jarak', 3) + 0.2, S('lingkaran', 0, 'segini') - 0.3, S('lingkaran', 1) + 0.5, S('lingkaran', 2) + 0.5, S('jam', 4) + 0.7, S('meleset', 0, 'loncat') - 0.1, S('meleset', 2, 'memantul') - 0.2, S('tips', 1) + 0.4]);
  bip(S('satelit', 1) + 0.5, 3); bip(S('satelit', 2) + 0.3, 5); bip(S('jarak', 2) + 0.4, 5); bip(S('jam', 2) + 0.3, 5); bip(S('meleset', 1) + 0.3); bip(S('penutup', 0, 'HP kamu'), 5);
  detak(S('jarak', 0, 'Kuncinya'), 3); detak(S('jam', 0) + 0.5, 6); detak(S('jam', 3) + 0.4, 10);
  [S('jarak', 1, 'suaranya') + 1.4, S('jam', 1, 'jaraknya'), S('jam', 4, 'meleset'), S('meleset', 0, 'loncat') + 0.2, S('meleset', 2, 'salah') - 0.2, S('meleset', 3, 'sinyalnya') + 0.3].forEach(murung);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  riang(S('jarak', 2, 'Selisihnya') + 0.9, [79, 84]);
  riang(S('lingkaran', 2, 'Ketemu') - 0.05, [76, 79, 84, 88]);
  riang(S('jam', 2, 'membetulkan') + 0.4, [76, 79, 84]);
  riang(S('tips', 0, 'Sebenarnya') - 0.1, [79, 84]);
  riang(S('tips', 2, 'unduh') + 1.5, [76, 79, 84]);
  riang(E('penutup', 2) + 0.25, [72, 76, 79, 84]);
}
