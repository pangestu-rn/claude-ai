// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[53, 57, 60, 65], [60, 64, 67, 71], [57, 60, 64, 67], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const klik = (t, k = 6) => n(k, (i) => petik(t + i * 0.09, 96 + (i % 2) * 3, 0.05, 0.12));
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([S('pembuka', 0, 'tajam') - 0.1, S('pembuka', 1) + 0.4, S('pembuka', 1, 'buram') + 0.1, S('pembuka', 3),
    S('titik', 0, 'piksel') - 0.3, S('titik', 1), S('titik', 1, '12 juta') - 0.3, S('titik', 2), S('titik', 2, 'Kalau') - 0.1, S('titik', 3),
    S('kurir', 1, 'tidak') - 0.1, S('kurir', 2), S('kurir', 3), S('kurir', 3, 'dua') - 0.1, S('kurir', 3, 'dua') + 0.25,
    S('kecil', 0, '1600') - 0.6, S('kecil', 0, '1600') - 0.2, S('kecil', 1), S('kecil', 1, 'sisa') - 0.1, S('kecil', 2), S('kecil', 2, 'digabung') + 0.5, S('kecil', 3),
    S('peras', 0, 'dibagi') - 0.3, S('peras', 1), S('peras', 1, 'warna') - 0.4, S('peras', 2), S('peras', 3), S('peras', 3, 'pinggiran') - 0.1,
    S('ulang', 0, 'tidak') - 0.1, S('ulang', 1), ...n(4, (i) => S('ulang', 2) + 0.2 + i * 1.05), S('ulang', 3), S('ulang', 3, 'minta') + 0.6,
    S('tajam', 0, 'HD') + 0.1, S('tajam', 1), S('tajam', 1) + 0.3, S('tajam', 2), S('tajam', 2, 'penyimpanan') - 0.1, S('tajam', 2, 'kualitas') - 0.1, S('tajam', 2, 'Pilih') + 0.1, S('tajam', 3), S('tajam', 3, 'dokumen') - 0.1, S('tajam', 4),
    S('penutup', 1), S('penutup', 1, 'Untuk foto penting') - 0.1, S('penutup', 2) + 0.2, S('penutup', 2) + 0.8, S('penutup', 3)]);
  wus([S('pembuka', 1, 'di-zoom') - 0.3, S('titik', 0, 'titik-titik') - 0.3, S('kurir', 1), S('kurir', 1, 'Foto') - 0.2, S('kurir', 2, 'kirimnya') - 0.1, S('kecil', 0, 'dikecilkan') - 0.1, S('kecil', 2, 'digabung') - 0.1, S('kecil', 3, 'di-zoom') - 0.2,
    S('peras', 0, 'diperas') + 0.1, S('peras', 2, 'dibuang') - 0.6, S('peras', 3, 'kotaknya') - 0.4, S('ulang', 1, 'dikirim') - 0.2, S('ulang', 1, 'diperas') - 0.1, S('ulang', 3, 'minta') - 0.2, S('tajam', 3, 'File-nya'), S('tajam', 4, 'lokasi') - 0.3, S('penutup', 0, 'dikecilkan') - 0.1, S('penutup', 0, 'diperas') - 0.1, S('penutup', 0, 'supaya')]);
  klik(S('titik', 0, 'titik-titik'), 16); klik(S('peras', 2, 'dibuang') - 0.3, 16); klik(S('ulang', 1, 'di-screenshot') + 0.2, 2);
  [S('pembuka', 1, 'buram') + 0.2, S('kurir', 1, 'tidak') + 0.1, S('kecil', 3, 'detailnya'), S('ulang', 0, 'tidak') + 0.2, S('tajam', 4, 'lokasi') + 0.4].forEach(murung);
  riang(S('pembuka', 0, 'tajam'), [79, 84]);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  riang(S('kurir', 2, 'ringan') + 0.2, [79, 84]);
  riang(S('ulang', 3, 'minta') + 0.9, [76, 79, 84]);
  riang(S('tajam', 0, 'HD') + 0.3, [79, 84, 88]);
  riang(S('tajam', 3, 'File-nya') + 0.9, [72, 76, 79, 84]);
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
