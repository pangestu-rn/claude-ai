// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 108;
export const AKOR = [[57, 60, 64, 67], [65, 69, 72, 76], [60, 64, 67, 71], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([0.1, 0.25, ...n(3, (i) => S('pembuka', 1, 'justru') + i * 0.25), S('pembuka', 2, 'Lalu'),
    S('hitung', 0) + 0.2, ...n(12, (i) => S('hitung', 0, 'Isinya') + i * 0.1), S('hitung', 1), S('hitung', 1) + 1, ...n(4, (i) => S('hitung', 1, 'dikalikan') - 0.1 + i * 0.12), S('hitung', 2), S('hitung', 2, 'butuh'), S('hitung', 3), S('hitung', 3, 'Yang berat'),
    S('lomba', 0) + 0.3, S('lomba', 0, 'soal'), S('lomba', 1), ...n(10, (i) => S('lomba', 1, 'atau') + i * 0.12), S('lomba', 2) + 1.3, S('lomba', 3), S('lomba', 3, 'Kartu'),
    S('layar', 0), S('layar', 0, 'Karena'), S('layar', 1) + 0.2, S('layar', 1, 'Di game'), ...n(8, (i) => S('layar', 2, 'Jadi') - 0.8 + i * 0.12), S('layar', 3), S('layar', 3) + 0.3, ...['Sederhana', 'banyak', 'bisa'].map((q) => S('layar', 3, q) - 0.1),
    S('sejarah', 0), ...n(3, (i) => S('sejarah', 0, 'lomba') - 0.7 + i * 0.2), ...n(3, (i) => S('sejarah', 0, 'lomba') + 0.4 + i * 0.3), ...n(3, (i) => S('sejarah', 1, 'belajar') + i * 0.2), S('sejarah', 1, 'Alatnya'), S('sejarah', 1, 'Alatnya') + 0.3, ...n(6, (i) => S('sejarah', 2) + i * 0.3), ...n(3, (i) => S('sejarah', 3) + i * 0.25),
    ...n(8, (i) => S('beda', 0) + 0.3 + i * 0.18), ...n(16, (i) => S('beda', 0, 'Satu kartu') + 0.2 + i * 0.13), S('beda', 1), S('beda', 1, 'Satu inti'), S('beda', 2), S('beda', 2, 'dengan'), S('beda', 3),
    ...n(8, (i) => S('pusat', 0) + 0.1 + i * 0.12), S('pusat', 0, 'Meta') + 0.4, ...n(3, (i) => S('pusat', 1) + 0.1 + i * 0.15), S('pusat', 2), S('pusat', 3),
    S('perlu', 0), S('perlu', 0, 'Yang'), S('perlu', 0, 'Yang') + 1.5, S('perlu', 1), S('perlu', 1, 'Model'), S('perlu', 1, 'bisa jalan'), S('perlu', 2), S('perlu', 2, 'untuk'), S('perlu', 2, 'atau'), S('perlu', 3), S('perlu', 3, 'Google'),
    S('penutup', 0), S('penutup', 0, 'mudah'), S('penutup', 0, 'jumlahnya'), ...n(8, (i) => S('penutup', 1) + i * 0.1), ...['Game', 'edit', 'atau AI'].map((q) => S('penutup', 2, q) - 0.1)]);
  wus([S('pembuka', 1) - 0.1, S('pembuka', 2), S('hitung', 0, 'Isinya') - 0.1, S('hitung', 1), S('hitung', 2), S('hitung', 3), S('lomba', 1), S('lomba', 2), S('lomba', 3), S('layar', 1) - 0.1, S('layar', 2) - 0.1, S('layar', 3), S('sejarah', 1), S('sejarah', 2), S('sejarah', 2, 'Hasilnya') - 0.1, S('sejarah', 3), S('beda', 1), S('beda', 2), S('beda', 3), S('pusat', 1), S('pusat', 1, 'didinginkan') - 0.4, S('pusat', 2), S('pusat', 3), S('perlu', 1), S('perlu', 2), S('perlu', 3), S('penutup', 1), S('penutup', 2), S('penutup', 3)]);
  [S('hitung', 0, 'tidak') + 0.1, S('beda', 3) + 0.9].forEach(murung);
  [S('hitung', 2, 'miliaran'), S('lomba', 2) + 0.4, S('layar', 3, 'mirip'), S('sejarah', 2, 'menang') + 0.3, S('beda', 0, '21'), S('perlu', 0, 'tidak perlu'), S('penutup', 1, 'mengalahkan')].forEach((t) => riang(t, [79, 84]));
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]); riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
