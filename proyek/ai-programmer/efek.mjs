// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const ketik = (a, b) => { for (let t = a, i = 0; t < b; t += 0.09 + (i * 7 % 5) * 0.012, i++) petik(t, 88 + (i * 5) % 7, 0.035, 0.06); };
  ketik(0.3, S('pembuka', 0, 'lalu')); ketik(S('sejarah', 0), E('sejarah', 0) - 0.2); ketik(S('mulai', 1), S('mulai', 1, 'pastikan') - 0.2);
  pop([S('pembuka', 0, 'percuma') - 0.2, S('pembuka', 1, 'jawabannya') - 0.1, S('pembuka', 1, 'jawabannya') + 0.25, S('pembuka', 2) + 0.1,
    S('sejarah', 1, 'seribu') + 0.2, S('sejarah', 1, 'bisa') + 0.3, ...n(4, (i) => S('sejarah', 2, 'Tidak') + 0.1 + i * 0.3), S('sejarah', 3, 'petunjuk') - 0.1, S('sejarah', 3, 'bukan') - 0.1,
    S('lowongan', 3, 'tidak habis') - 0.1, S('lowongan', 3, 'belum') - 0.1, S('pintu', 1, 'senior') - 0.1, S('pintu', 3, 'perekrutan') - 0.1, S('pintu', 3, 'bukan') - 0.1, S('pintu', 3, 'peneliti') - 0.1,
    ...n(4, (i) => B.tugas.mulai + 1.5 + i * 0.12), ...['memahami', 'memilih', 'bertanggung'].map((k) => S('tugas', 2, k) - 0.1), S('tugas', 3, 'pekerjaan') - 0.1, S('tugas', 3, 'Tapi') - 0.1,
    S('fakta', 1, 'Lowongan') + 0.6, S('fakta', 1, 'jumlah') + 0.6, S('fakta', 2, '2035') + 0.6, S('fakta', 2, 'Seperti') - 0.2, S('fakta', 3, 'Kondisi') - 0.1, S('fakta', 4, 'pasti habis') - 0.2, S('fakta', 4, 'pasti aman') - 0.2, S('fakta', 4, 'tanya') - 0.1,
    S('mulai', 0, 'Tanpa') - 0.1, ...n(4, (i) => S('mulai', 1, 'pastikan') + 0.12 + i * 0.55), ...n(3, (i) => S('mulai', 2, 'Misalnya') + 0.5 + i * 0.6), ...['keuangan', 'kesehatan', 'pendidikan'].map((k) => S('mulai', 3, k) - 0.1),
    S('penutup', 0, 'Sebagian') - 0.1, S('penutup', 0, 'Semua') - 0.1, S('penutup', 1, 'bekal') - 0.1, ...n(3, (i) => S('penutup', 2, 'programmer') + 0.2 + i * 0.4)]);
  wus([S('pembuka', 0, 'temanmu') - 0.4, S('pembuka', 1), S('sejarah', 1), S('sejarah', 1, 'bisa') - 0.1, S('sejarah', 3), S('lowongan', 0, 'naik') - 0.1, S('lowongan', 2), S('lowongan', 3), S('pintu', 1), S('pintu', 1, '71') - 0.1, S('pintu', 2), S('pintu', 3), S('tugas', 1), S('tugas', 1, 'diserahkan') - 0.3, S('tugas', 3), S('fakta', 3), S('fakta', 4), S('mulai', 1), S('mulai', 2), S('mulai', 3), S('penutup', 1), S('penutup', 2), S('penutup', 3)]);
  [S('pembuka', 0, 'diganti') + 0.3, S('lowongan', 1, 'turun'), S('lowongan', 2, 'masih'), S('pintu', 0) + 1.0, S('pintu', 2, 'tertinggal'), S('mulai', 0, 'Tanpa') + 1.2].forEach(murung);
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]);
  [S('sejarah', 1, '47') + 0.2, S('lowongan', 0, 'naik') + 0.9, E('tugas', 2) - 0.3, E('mulai', 1) - 0.2, E('mulai', 2) - 0.3, E('penutup', 1) - 0.4].forEach((t) => riang(t, [79, 84]));
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
