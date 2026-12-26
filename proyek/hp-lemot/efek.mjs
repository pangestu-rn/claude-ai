// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 102;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const i3 = [0, 1, 2];
  pop([0.15, 0.55, 1.3, 2.05, S('pembuka', 1), S('pembuka', 1) + 0.6, S('pembuka', 2, 'Kok') - 0.3, S('pembuka', 2, 'Kok') - 0.1, B.pembuka.kalimat[3].selesai + 0.9,
    S('isi', 0, 'pekerja') - 0.5, S('isi', 1, 'prosesor'), S('isi', 2, 'meja') - 0.3, S('isi', 2, 'RAM'), ...i3.map((i) => S('isi', 2, 'Aplikasi') + i * 0.3 + 0.4), S('isi', 3, 'lemari') - 0.3, S('isi', 3, 'memori'), S('isi', 4), S('isi', 4, 'baterai'), ...[0, 1, 2, 3].map((i) => S('isi', 5, 'lemot') + i * 0.22),
    S('lemari', 0) + 0.4, S('lemari', 1, 'data') - 0.6, S('lemari', 1) + 1.4, ...[0, 1, 2, 3].map((i) => S('lemari', 2, 'beres-beres') + i * 0.18), S('lemari', 2, 'Itu') - 0.4, S('lemari', 3), S('lemari', 3, 'bermasalah') - 0.3, S('lemari', 3, 'kurang'),
    S('berat', 0) + 0.4, ...[0, 1, 2, 3].map((i) => S('berat', 1, 'fitur baru') - 0.1 + i * 0.4), S('berat', 2, 'prosesor'), S('berat', 2, 'RAM'), ...Array.from({ length: 9 }, (_, i) => S('berat', 3) + 0.4 + i * 0.32),
    S('baterai', 0) + 0.4, S('baterai', 0, 'menua') - 0.4, S('baterai', 2), S('baterai', 3) + 0.1, S('baterai', 3, 'memperlambat'), S('baterai', 4), S('baterai', 4, 'melambat') - 0.2,
    S('mitos', 0, 'menutup'), S('mitos', 1, 'tidak'), ...i3.map((i) => S('mitos', 2, 'mengambilnya') + 1.35 + i * 0.75), S('mitos', 2, 'Malah'), S('mitos', 3), S('mitos', 3, 'macet') - 0.4,
    ...[0, 1, 2, 3].map((i) => S('solusi', 0) + 0.1 + i * 0.22), S('solusi', 1), S('solusi', 2), S('solusi', 3), S('solusi', 3, 'nyalakan'), S('solusi', 4), S('solusi', 5), ...i3.map((i) => S('solusi', 5) + 1.5 + i * 0.45), S('solusi', 5, 'reset'),
    S('penutup', 0), S('penutup', 1), S('penutup', 1, 'pekerjaannya'), S('penutup', 1, 'baterainya'), S('penutup', 2), S('penutup', 3), S('penutup', 3) + 0.15, S('penutup', 3) + 0.3]);
  wus([S('pembuka', 1, 'menunggu'), S('pembuka', 3) + 1.2, S('isi', 2) - 0.2, S('isi', 3) - 0.4, S('lemari', 2, 'menyimpan') + 0.9, S('berat', 0) + 0.6, S('baterai', 1, 'susah') - 0.1, S('mitos', 2, 'tutup'), S('mitos', 3, 'macet') + 0.75,
    ...i3.map((i) => S('solusi', 1, 'kosongkan') + 0.4 + i * 0.84), ...[0, 1].map((i) => S('solusi', 2) + 0.4 + i * 0.84), S('solusi', 4, 'ganti')]);
  [S('pembuka', 1, 'harus'), S('lemari', 1) + 1.4, S('baterai', 0, 'menua'), S('baterai', 2, 'mati'), S('mitos', 2, 'Malah'), S('penutup', 1)].forEach(murung);
  riang(B.pembuka.kalimat[3].selesai + 0.15, [72, 76, 79, 84]);
  riang(S('lemari', 2, 'menyimpan') + 1.5, [76, 79, 84]);
  riang(S('mitos', 1, 'mengatur'), [76, 79, 84]);
  riang(S('solusi', 3, 'nyalakan') - 0.4, [76, 79, 84]);
  riang(S('solusi', 4, 'ganti') + 0.8, [76, 79, 84]);
  riang(B.penutup.kalimat[3].selesai + 0.25, [72, 76, 79, 84]);
}
