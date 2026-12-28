// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 100;
export const AKOR = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  // Deru kereta: nada rendah berulang yang berhenti saat ANC menyala.
  const nyala = S('pembuka', 1, 'nyalakan') + 0.15;
  for (let t = 0.6; t < nyala + 0.4; t += 0.14) petik(t, 33 + (Math.round(t / 0.14) % 2), 0.16, 0.4);
  pop([nyala, S('pembuka', 2, 'Suaranya') - 0.1, S('pembuka', 3, 'dilawan') - 0.2,
    S('gelombang', 0, 'udara') - 0.2, S('gelombang', 1) + 0.5, S('gelombang', 1, 'Saat turun') + 0.2, S('gelombang', 3, 'makin keras') - 0.1,
    S('lawan', 0, 'kedua') - 0.1, S('lawan', 1), ...['Satu', 'ditambah', 'minus', 'sama', 'nol'].map((k) => S('lawan', 3, k) - 0.1),
    S('dalam', 0) + 0.6, S('dalam', 1), S('dalam', 2, 'bersama') - 0.1, S('dalam', 3), S('dalam', 3, 'Telat') - 0.1,
    S('lolos', 1), S('lolos', 2, 'jatuh') + 0.1, S('lolos', 3) + 0.1,
    S('beda', 0) + 0.5, S('beda', 1) + 0.2, S('beda', 2) + 0.2, S('beda', 3) + 0.4, S('beda', 3, 'pilih') + 0.1,
    S('tips', 0, 'pas') - 0.1, S('tips', 0, 'Kalau') - 0.1, S('tips', 2, 'matikan') + 0.2, S('tips', 3, 'mode') + 0.3,
    ...n(3, (i) => S('penutup', 1, 'suara apa') + 0.3 + i * 0.55), S('penutup', 2)]);
  wus([S('pembuka', 1, 'Sst') - 0.15, S('pembuka', 3), S('gelombang', 0) + 0.3, S('gelombang', 3, 'Kalau'), S('lawan', 0) + 0.4, S('lawan', 2, 'bertemu') - 0.4, S('dalam', 0) + 0.4, S('dalam', 2) + 0.1, S('lolos', 1) + 0.2, S('lolos', 3, 'Karet yang') + 0.1, S('beda', 1), S('beda', 2), S('tips', 1, 'dengan') - 0.2, S('tips', 1, 'dengan') + 0.6, S('tips', 2) + 0.2, S('tips', 3), S('penutup', 0, 'Suaranya dilawan'), S('penutup', 2)]);
  [S('dalam', 3, 'Telat'), S('lolos', 1, 'lebih'), S('lolos', 2, 'sering'), S('tips', 0, 'Kalau') + 0.3].forEach(murung);
  // Piring pecah dan klakson.
  [96, 91, 99, 94, 101].forEach((m, i) => petik(S('lolos', 2, 'jatuh') + 0.1 + i * 0.05, m, 0.12, 0.25));
  [0, 0.28].forEach((d) => [67, 71].forEach((m) => petik(S('tips', 2, 'Kamu') + 0.2 + d, m, 0.16, 0.3)));
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  [S('pembuka', 1, 'Sst') + 0.4, S('gelombang', 3, 'Berarti'), S('lawan', 2, 'Hasilnya'), S('lawan', 3, 'nol'), S('dalam', 2, 'Bisingnya') + 0.3, S('lolos', 0, 'Jadi') + 0.3, S('lolos', 3, 'Karet yang') + 0.7, S('beda', 1, 'Jadi') + 0.4, S('beda', 2, 'dibersihkan') + 0.6, S('beda', 3, 'pilih') + 0.2, S('tips', 0, 'pas'), S('tips', 1, 'dengan') + 1.7, S('tips', 3, 'diteruskan'), S('penutup', 0, 'terbalik') + 0.4].forEach((t) => riang(t, [79, 84]));
  riang(E('penutup', 2) + 0.25, [72, 76, 79, 84]);
}
