// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 106;
export const AKOR = [[60, 64, 67, 71], [65, 69, 72, 76], [57, 60, 64, 67], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([0.1, ...n(3, (i) => 0.55 + i * 0.2), ...n(3, (i) => S('pembuka', 0, 'membagikan') + i * 0.25), S('pembuka', 1), S('pembuka', 2), ...n(3, (i) => S('pembuka', 2, 'Dan') + i * 0.15),
    S('resep', 0) + 0.4, S('resep', 0, 'Kode'), ...['melihat', 'memakai', 'mengubah', 'membagikannya'].map((q) => S('resep', 2, q) - 0.1),
    S('dipakai', 0, 'Android') - 0.1, S('dipakai', 0, 'Linux') - 0.1, ...n(9, (i) => S('dipakai', 2) + 0.3 + i * 0.15), S('dipakai', 2, 'sekitar'),
    S('awal', 0, 'menulis'), S('awal', 1), S('awal', 1, 'Katanya'), ...n(3, (i) => S('awal', 2) + 0.2 + i * 0.25), ...n(10, (i) => S('awal', 3) + 0.1 + i * 0.15), S('awal', 3, 'lebih'),
    ...n(3, (i) => S('alasan', 0) + i * 0.15), S('alasan', 0, 'Daripada'), ...n(3, (i) => S('alasan', 1) + 0.3 + i * 0.2), ...n(3, (i) => S('alasan', 2) + 1 + i * 0.6), S('alasan', 2, 'Karyamu'),
    ...n(3, (i) => S('uang', 0, 'bukan') + i * 0.4), S('uang', 1) + 1, ...n(4, (i) => S('uang', 1, 'tapi') + 1.2 + i * 0.15), S('uang', 2, 'Intel'), S('uang', 2, 'Google'), ...n(10, (i) => S('uang', 3) + 0.1 + i * 0.07), S('uang', 3, '60'),
    S('aman', 0, 'Betul'), S('aman', 1) + 0.1, S('aman', 1, 'Pelakunya') + 0.4, S('aman', 1, 'Pelakunya') + 1.2, S('aman', 2, 'login'), ...n(3, (i) => S('aman', 3, 'Tapi') + i * 0.2),
    S('aturan', 0, 'LICENSE') - 0.3, S('aturan', 1) + 0.1, S('aturan', 1, 'GPL') - 0.3, S('aturan', 2), ...n(3, (i) => S('aturan', 3, 'Memperbaiki') + i * 0.9),
    ...n(3, (i) => S('penutup', 0) + i * 0.12), ...n(4, (i) => S('penutup', 2) + 0.5 + i * 0.35)]);
  wus([S('pembuka', 0, 'membagikan') - 0.1, S('pembuka', 1), S('pembuka', 2), S('resep', 1), S('resep', 2), S('dipakai', 1), S('dipakai', 1, 'sekitar'), S('dipakai', 2), S('awal', 2), S('awal', 2, 'mengirim'), S('awal', 3), S('alasan', 0, 'lebih'), S('alasan', 1), S('alasan', 2), S('uang', 1), S('uang', 1, 'tapi'), S('uang', 2), S('uang', 3), S('aman', 1), S('aman', 1, 'pintu') + 0.2, S('aman', 2), S('aman', 2, 'Dia'), S('aman', 3), S('aturan', 0, 'Cari'), S('aturan', 1), S('aturan', 2), S('aturan', 3), S('penutup', 1), S('penutup', 2), S('penutup', 3)]);
  [S('resep', 1, 'Resepnya'), S('uang', 0, 'bukan') + 0.5, S('uang', 3, '60') + 0.3, S('aman', 0, 'Betul') + 0.2, S('aman', 1, 'pintu') + 0.6, S('aturan', 2, 'anggap')].forEach(murung);
  [S('resep', 2) + 0.2, S('dipakai', 1, 'sekitar') + 0.8, S('awal', 3, 'lebih') + 0.2, S('alasan', 0, 'lebih') + 0.3, S('alasan', 1, 'Kesalahan') + 1.5, S('aman', 2, 'terbongkar'), S('aturan', 3, 'Memperbaiki') + 2.5].forEach((t) => riang(t, [79, 84]));
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]); riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
