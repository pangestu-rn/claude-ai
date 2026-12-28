// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 106;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const ketik = (a, b) => { for (let t = a, i = 0; t < b; t += 0.09 + (i * 7 % 5) * 0.012, i++) petik(t, 88 + (i * 5) % 7, 0.035, 0.06); };
  ketik(0.3, S('pembuka', 0, 'enam')); ketik(S('kode', 0), S('kode', 0) + 4.8); ketik(S('periksa', 2, 'tambah') - 0.1, S('periksa', 2, 'tambah') + 0.9);
  pop([S('pembuka', 0, 'enam') - 0.15, S('pembuka', 1), S('pembuka', 1, 'wajar') - 0.1,
    ...['Kemarin', 'Hari ini', 'Ada'].map((k) => S('pagi', 2, k) - 0.05), ...n(4, (i) => S('pagi', 3, 'semua') - 0.1 + i * 0.22),
    S('detektif', 1, 'sekali') - 0.1, S('detektif', 1, 'dua kali') + 0.1, S('detektif', 1, 'dua kali') + 0.5, ...n(3, (i) => S('detektif', 2, 'masih') + 0.2 + i * 0.45), S('detektif', 3, 'kode') - 0.4,
    S('kode', 0, 'dikunci') - 0.1, S('kode', 1, 'tidak') - 0.1, ...n(3, (i) => S('kode', 3, 'membaca') - 0.1 + i * 0.4),
    ...['ada rapat', 'chat', 'tanya'].map((k) => S('gangguan', 0, k) - 0.1), S('gangguan', 3, 'jam') - 0.2,
    S('periksa', 1), S('periksa', 3, 'bukan'), S('periksa', 3, 'Justru') + 0.1, S('hitung', 0, 'Satu pesanan') - 0.1, ...n(2, (i) => S('hitung', 4, 'Di kantor') - 0.1 + i * 0.2),
    ...['penasaran', 'berani', 'sabar'].map((k) => S('cocok', 1, k) - 0.2), ...n(3, (i) => S('cocok', 2, 'Bahasa') - 0.1 + i * 0.35),
    ...['membaca', 'mencoba', 'bertanya', 'diperiksa'].map((k) => S('penutup', 0, k) - 0.1), S('penutup', 1, 'bukan') - 0.1, S('penutup', 1, 'masalah') - 0.1, ...['detektif', 'menulis', 'rapat'].map((k) => S('penutup', 2, k) - 0.1)]);
  wus([S('pembuka', 2), S('pagi', 1), E('pagi', 1) - 0.7, S('pagi', 2), S('detektif', 1), S('detektif', 2), S('detektif', 3), S('kode', 1) + 0.2, S('kode', 1, 'datang') - 0.2, S('kode', 2), S('kode', 2, 'Di survei') - 0.1, S('kode', 3), S('gangguan', 1), S('gangguan', 2), S('gangguan', 2, 'Kesenggol') + 0.1, S('gangguan', 3), S('periksa', 3), S('hitung', 1), S('hitung', 3) + 0.4, S('hitung', 4), S('cocok', 1), S('cocok', 2), S('penutup', 1), S('penutup', 2), S('penutup', 3)]);
  [S('pagi', 1, 'gawat'), S('detektif', 1, 'tagihannya'), S('gangguan', 2, 'Kesenggol') + 0.3, S('periksa', 2)].forEach(murung);
  petik(S('gangguan', 0, 'chat') - 0.1, 91, 0.16, 0.5); petik(S('gangguan', 0, 'chat') + 0.05, 95, 0.16, 0.6);
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]);
  [S('detektif', 3), E('kode', 3) - 0.6, S('periksa', 2, 'disetujui') - 0.1, S('hitung', 0, 'Satu pesanan') + 0.5, S('cocok', 2), S('penutup', 1, 'masalah') + 0.4].forEach((t) => riang(t, [79, 84]));
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
