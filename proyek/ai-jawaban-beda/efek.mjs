// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 106;
export const AKOR = [[60, 64, 67, 71], [65, 69, 72, 76], [57, 60, 64, 67], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const ketik = (t, k, laju) => n(k, (i) => petik(t + i / laju, 96 + (i % 3), 0.05, 0.05));
  // Roda berputar: detik demi detik makin jarang, mengikuti gerakan yang melambat.
  const putar = (a, d) => n(22, (i) => petik(a + d * (1 - (1 - i / 22) ** (1 / 2.2)) * 0.97, 88 + (i % 2) * 3, 0.07, 0.05));
  const h = [S('roda', 1, 'Kopi') - 0.1, S('roda', 1, 'kopi lagi') - 0.1, S('roda', 1, 'teh') - 0.1], w = ['aku', 'minum'];
  pop([0.15, 0.4, S('pembuka', 0, 'Mochi') - 0.1, S('pembuka', 1), S('pembuka', 1, 'Oyen') - 0.1, S('pembuka', 1, 'Lho') - 0.1, S('pembuka', 2, 'Ada') - 0.1,
    ...n(4, (i) => S('calon', 0) + 0.25 + i * 0.55), S('calon', 0, 'menghitung') - 0.1, ...['Setiap', 'pagi', ...w, 'kopi', 'teh', 'susu', 'jamu'].map((q) => S('calon', 1, q) - 0.1), S('calon', 2, 'kopi') - 0.1, S('calon', 2, 'jamu') - 0.1, S('calon', 3, 'daftar') - 0.1, S('calon', 3, 'Lalu') - 0.1,
    S('roda', 0, 'Bayangkan') - 0.1, S('roda', 0, 'Makin') - 0.1, ...h, S('roda', 2, 'sampling') - 0.2, S('roda', 3, 'sandal') - 0.6, S('roda', 3, 'hampir') - 0.1,
    ...n(3, (i) => S('jalan', 0) + i * 0.15), S('jalan', 0, 'dibaca') - 0.2, ...['kopi', 'warung', 'begadang'].map((q) => S('jalan', 1, q) - 0.1), ...['teh', 'kebun', 'sore'].map((q) => S('jalan', 2, q) - 0.1), S('jalan', 3, 'Beloknya') - 0.1, S('jalan', 3, 'sampainya') + 0.8,
    S('suhu', 0, 'Namanya') - 0.1, ...[1, 2].flatMap((k) => n(3, (i) => S('suhu', k, 'Jawabannya') - 0.1 + i * 0.3)), S('suhu', 3), S('suhu', 3) + 1.2, S('suhu', 3, 'Programmer') - 0.1,
    ...n(3, (i) => S('nol', 0, 'Harusnya') - 0.1 + i * 0.3), S('nol', 0, 'Harusnya') + 0.9, S('nol', 1), S('nol', 1, 'seribu') - 0.1, S('nol', 2) + 0.1, S('nol', 2, 'Awalnya') - 0.1, ...n(6, (i) => S('nol', 3) + 0.1 + i * 0.08), S('nol', 3, 'Jumlahnya') - 0.1, S('nol', 4), S('nol', 4) + 0.6, S('nol', 4, 'mengubah') - 0.1,
    S('sengaja', 0) + 1.0, S('sengaja', 1), S('sengaja', 1, 'hambar') - 0.1, S('sengaja', 1, 'mengulang') - 0.1, S('sengaja', 2, 'Untuk') - 0.1, ...n(5, (i) => S('sengaja', 2, 'beberapa') - 0.7 + i * 0.28), S('sengaja', 3) + 0.9,
    S('pakai', 0), ...n(3, (i) => S('pakai', 0) + 0.6 + i * 0.45), S('pakai', 1), S('pakai', 1, 'Pilihannya') - 0.1, S('pakai', 2), ...n(3, (i) => S('pakai', 2) + 0.5 + i * 0.4), S('pakai', 2, 'diperiksa') - 0.4, S('pakai', 3), S('pakai', 3, 'juga') - 0.1,
    S('penutup', 1), S('penutup', 1, 'Untuk fakta') - 0.1, S('penutup', 2), S('penutup', 2, 'Dapat') - 0.1]);
  wus([S('pembuka', 1), S('pembuka', 2, 'Ada') - 0.2, ...['calon', 'roda', 'jalan', 'suhu', 'nol', 'sengaja', 'pakai', 'penutup'].flatMap((b) => [1, 2, 3].map((i) => S(b, i))), S('nol', 4), S('nol', 2, 'lalu')]);
  putar(S('pembuka', 2, 'Ada') + 0.3, 2.8); putar(S('roda', 1), h[0] - S('roda', 1)); putar(h[0] + 0.25, h[1] - h[0] - 0.25); putar(S('roda', 1, 'sekali') - 0.2, h[2] - S('roda', 1, 'sekali') + 0.2); putar(S('roda', 2) + 0.2, 2.6); putar(S('penutup', 0, 'mengundi') - 0.2, 2.2);
  ketik(S('sengaja', 1) + 0.3, 60, 15); ketik(S('pakai', 1) + 0.8, 40, 14);
  [S('pembuka', 1, 'Lho') + 0.1, S('roda', 3, 'hampir'), S('suhu', 2, 'gampang'), S('nol', 2) + 0.3, S('sengaja', 1, 'hambar') + 0.2, S('pakai', 2, 'Kalau') + 0.2, S('pakai', 3, 'juga') + 0.2].forEach(murung);
  [h[0], h[1]].forEach((t) => riang(t, [76, 79])); [h[2] + 0.05, S('nol', 4, 'mengubah') + 0.1, S('sengaja', 3, 'Dalam'), S('pakai', 0, 'pilih') + 0.2, S('penutup', 1) + 0.2].forEach((t) => riang(t, [79, 84]));
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]); riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
