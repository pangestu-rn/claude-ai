// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[60, 64, 67, 71], [55, 59, 62, 67], [57, 60, 64, 67], [53, 57, 60, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const klik = (t, k = 6) => n(k, (i) => petik(t + i * 0.09, 96 + (i % 2) * 3, 0.05, 0.12)); // roda gembok berputar
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const KATA = ['kucing', 'payung', 'roket', 'bakso', 'sepeda', 'awan'];
  pop([...['huruf besar', 'angka', 'simbol'].map((q) => S('pembuka', 0, q) - 0.1), S('pembuka', 1), S('pembuka', 2), S('pembuka', 2) + 0.4,
    S('mesin', 0, 'bukan') + 0.1, S('mesin', 0, 'tapi') - 0.1, S('mesin', 1, 'tersamar') - 0.2, S('mesin', 2) + 0.2, S('mesin', 3) + 0.3, S('mesin', 3, 'Tebakannya'),
    S('roda', 0) + 0.6, S('roda', 1), S('roda', 1, 'Tiga') - 0.1, S('roda', 2) + 0.3, S('roda', 2, 'mengalikan') + 0.3, S('roda', 3),
    S('adu', 0, 'Semua'), S('adu', 1), S('adu', 2), S('adu', 2, 'sekitar') - 0.1, S('adu', 4), ...n(6, (i) => S('adu', 4, 'Panjang') - 0.1 + i * 0.38),
    S('pola', 1, 'diganti simbol'), S('pola', 1, 'diganti nol'), S('pola', 1, '123') - 0.1, ...n(3, (i) => S('pola', 2) + 0.8 + i * 0.4), S('pola', 3), S('pola', 3, 'tercatat') - 0.3,
    S('belum', 2), ...['Lirik', 'nama', 'tanggal'].map((q) => S('belum', 3, q) - 0.1), ...['panjang', 'acak', 'beda'].map((q) => S('belum', 4, q) - 0.1),
    S('aturan', 1, 'minimal') - 0.1, S('aturan', 2), S('aturan', 2, 'dihapus') - 0.1, S('aturan', 2, 'Begitu') - 0.1, S('aturan', 2, 'Begitu') + 0.6, S('aturan', 3),
    S('buat', 0), ...KATA.map((q) => S('buat', 1, q) - 0.1), S('buat', 2, 'Tapi'), ...n(5, (i) => S('buat', 3, 'Pakai') + 0.25 + i * 0.12), S('buat', 4), ...n(3, (i) => S('buat', 4) + 1.2 + i * 0.45),
    S('penutup', 0), ...n(5, (i) => S('penutup', 0, 'penuh') - 0.2 + i * 0.08), S('penutup', 1), S('penutup', 2), S('penutup', 2, 'verifikasi') + 0.1, S('penutup', 3)]);
  wus([S('mesin', 1) + 0.4, S('mesin', 2, 'membawa') - 0.2, S('adu', 3), S('buat', 2) + 0.1, S('buat', 3, 'Pakai') - 0.1]);
  [S('roda', 0) + 0.8, S('roda', 1) + 0.1, S('roda', 2) + 0.4, S('roda', 3) + 0.1, S('adu', 1) + 0.2, S('adu', 2) + 0.2, S('adu', 3) + 0.2, S('penutup', 1) + 0.2].forEach((t) => klik(t, 9));
  [S('pembuka', 1, 'pasaran'), S('adu', 1, 'dua') - 0.1, S('belum', 1, 'gampang'), S('belum', 2, 'masuk')].forEach(murung);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  riang(S('adu', 3, 'sekitar') - 0.05, [72, 76, 79, 84, 88]);
  riang(S('aturan', 1, 'minimal') + 0.4, [79, 84]);
  riang(S('aturan', 3, 'tambahkan') + 0.2, [79, 84]);
  riang(S('buat', 2) + 0.9, [76, 79, 84]);
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
