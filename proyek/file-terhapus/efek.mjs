// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 102;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 65], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const klik = (t, k = 6) => n(k, (i) => petik(t + i * 0.09, 96 + (i % 2) * 3, 0.05, 0.12));
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([S('pembuka', 0, 'dikosongkan') + 0.1, S('pembuka', 2) + 0.1, S('pembuka', 2) + 0.35, S('pembuka', 3) + 0.4,
    S('sampah', 1) + 0.1, S('sampah', 2, 'iPhone') - 0.3, S('sampah', 2, 'Google') - 0.1, S('sampah', 2, '30 hari') - 0.2, S('sampah', 3, 'dikosongkan') + 0.7,
    S('daftar', 0, 'File-nya') - 0.1, S('daftar', 1), S('daftar', 2, 'membakar') - 0.3, S('daftar', 2, 'membakar') + 0.1, S('daftar', 3, 'raknya') - 0.1, S('daftar', 4) + 0.3, S('daftar', 5),
    S('pulih', 0) + 0.1, S('pulih', 1), S('pulih', 1, 'atau') - 0.1, S('pulih', 2), S('pulih', 2, 'selalu') - 0.1, S('pulih', 3, 'cocok') - 0.1,
    S('timpa', 1) + 0.3, S('timpa', 2), S('timpa', 2, 'Kalau baru') - 0.1, S('timpa', 3), S('timpa', 3, 'langsung') - 0.1, S('timpa', 4) + 0.1, S('timpa', 4, 'Nanti') + 0.6,
    S('ssd', 0, 'SSD') - 0.2, S('ssd', 1), S('ssd', 3) + 0.2, S('ssd', 3) + 0.8, S('ssd', 4), S('ssd', 4, 'mengunci') - 0.1,
    S('jual', 0, 'harddisk') - 0.2, ...n(12, (i) => S('jual', 1) + 0.1 + i * 0.07), S('jual', 1, '159') - 0.1, S('jual', 2, '42') - 0.1, S('jual', 3), ...['pilih', 'hapus semuanya', 'pembersihan'].map((q) => S('jual', 3, q) + 0.3), S('jual', 4), ...['cadangkan', 'keluar', 'reset'].map((q) => S('jual', 4, q) + 0.3),
    S('penutup', 2), S('penutup', 2, 'Simpan') - 0.1, S('penutup', 2, 'Simpan') + 0.25, S('penutup', 2, 'Simpan') + 0.6, S('penutup', 3)]);
  wus([S('pembuka', 0, 'dihapus') - 0.2, S('pembuka', 1, 'muncul') - 0.2, S('pembuka', 3), S('sampah', 0, 'pindah') - 0.3, S('sampah', 1, 'dikembalikan') - 0.3, S('sampah', 3, 'dikosongkan') - 0.2,
    S('daftar', 3, 'dicoret') - 0.1, S('pulih', 3, 'disalin') - 0.2, S('timpa', 1, 'file baru') - 0.2, S('timpa', 4, 'Nanti') - 0.2, S('ssd', 1, 'memberi') - 0.1, S('ssd', 2, 'membersihkan') - 0.2, S('penutup', 0, 'mencoret') - 0.1]);
  klik(S('pembuka', 0, 'dikosongkan') - 0.2, 8); klik(S('pulih', 1, 'atau'), 18); klik(S('timpa', 0) + 0.2, 20);
  [S('pembuka', 0, 'dikosongkan') + 0.6, S('timpa', 1, 'file baru') + 0.6, S('timpa', 4, 'Nanti') + 0.5, S('jual', 2, '42') + 0.1].forEach(murung);
  riang(S('pembuka', 1, 'muncul') + 0.5, [76, 79, 84]);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  riang(S('sampah', 1, 'dikembalikan') + 0.4, [79, 84]);
  riang(S('daftar', 5, 'secepat') + 0.1, [79, 84]);
  riang(S('pulih', 3, 'disalin') + 0.7, [72, 76, 79, 84]);
  riang(S('ssd', 2, 'membersihkan') + 0.4, [79, 84, 88]);
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
