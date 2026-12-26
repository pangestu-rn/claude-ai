// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[60, 64, 67, 71], [53, 57, 60, 64], [57, 60, 64, 67], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const klik = (t, k = 6) => n(k, (i) => petik(t + i * 0.09, 96 + (i % 2) * 3, 0.05, 0.12));
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const teguk = (t, k = 4) => n(k, (i) => petik(t + i * 0.2, 62 + (i % 2) * 5, 0.09, 0.14)); // bunyi minum
  const dering = (t) => n(6, (i) => petik(t + i * 0.1, i % 2 ? 91 : 88, 0.09, 0.25));
  pop([0.4, 0.6, S('pembuka', 0, 'tinggal') + 0.2, ...n(3, (i) => S('pembuka', 2) + 0.1 + i * 0.18), S('pembuka', 3) + 0.1,
    S('galon', 0, 'galon air') - 0.3, ...['layar', 'antena', 'aplikasi'].map((q) => S('galon', 1, q) - 0.2), S('galon', 3) + 0.2,
    S('layar', 1), S('layar', 1, 'mode') - 0.1, S('layar', 1, 'Belum') - 0.1, S('layar', 2), S('layar', 2, 'hitam') - 0.1, S('layar', 3), S('layar', 3, '3 sampai') - 0.3, S('layar', 4) + 0.3, S('layar', 5),
    S('sinyal', 0, 'sinyal'), S('sinyal', 1), S('sinyal', 2, 'Antena') - 0.1, S('sinyal', 3) + 0.3, S('sinyal', 3) + 0.7, S('sinyal', 3, '52') - 0.3, S('sinyal', 4), S('sinyal', 5), S('sinyal', 5, 'nyalakan') + 0.4,
    ...n(3, (i) => S('latar', 0, 'tetap') - 0.1 + i * 0.25), ...['melacak', 'memutar', 'mengambil'].map((q) => S('latar', 1, q) - 0.3), S('latar', 2), S('latar', 3), S('latar', 3, 'pilih') + 0.1, S('latar', 3, 'pilih') + 0.65, S('latar', 4, 'paling') - 0.1,
    S('kecil', 2), S('kecil', 2, '80') - 0.6, S('kecil', 3) + 0.1, S('kecil', 3, 'totalnya') - 0.6, S('kecil', 3, 'totalnya') + 0.5, S('kecil', 4), S('kecil', 4, 'suhu') - 0.5, S('kecil', 5), S('kecil', 5) + 1.2,
    ...n(5, (i) => B.hemat.mulai + 1.5 + i * 0.12), ...n(5, (i) => S('hemat', i + 1)),
    S('penutup', 0, 'atau') - 0.1, S('penutup', 1), S('penutup', 2), S('penutup', 2, 'Tulis') - 0.1, S('penutup', 3)]);
  wus([S('pembuka', 0, 'Baru') - 0.2, S('pembuka', 3), S('galon', 1, 'Masing-masing') - 0.1, S('layar', 0, 'Makin') - 0.1, S('layar', 5, 'turunkan') - 0.1, S('sinyal', 2) - 0.1, S('kecil', 0, 'mengecil') - 0.5, S('kecil', 4, 'suhu') - 0.1, ...n(4, (i) => S('hemat', i + 2) - 0.1)]);
  klik(S('pembuka', 0, 'Baru'), 14);
  teguk(S('galon', 1, 'Masing-masing') + 0.7, 3); teguk(S('galon', 2) + 0.4, 10); teguk(S('layar', 0, 'Makin') + 0.5, 8); teguk(S('sinyal', 4) + 0.6, 8); teguk(S('latar', 1, 'mengambil') + 0.5, 5);
  dering(S('latar', 2, 'Setiap') - 0.1); dering(S('latar', 2, 'Setiap') + 1.2);
  [S('pembuka', 0, 'tinggal') + 0.4, S('kecil', 0, 'mengecil') + 0.1, S('kecil', 4, 'merusak')].forEach(murung);
  [[1, 'turunkan', 0.5], [2, 'lebih', 0.7], [3, 'WiFi', 0.7], [4, 'batasi', 0.9], [5, 'nyalakan', 0.8]].forEach(([i, q, d]) => riang(S('hemat', i, q) + d, [79, 84]));
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  riang(S('sinyal', 5, 'nyalakan') + 0.5, [79, 84]);
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
