// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 106;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [65, 69, 72, 76], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([0.1, ...['kontak', 'saldo', 'riwayat'].map((q) => S('pembuka', 0, q)), S('pembuka', 1),
    S('tabel', 0) - 0.9, ...['tertata', 'mudah', 'diubah'].map((q) => S('tabel', 0, q) - 0.1), S('tabel', 1), S('tabel', 1, 'Satu baris'), S('tabel', 1, 'satu kolom'), ...['tabel pembeli', 'tabel barang', 'tabel pesanan'].map((q) => S('tabel', 2, q) - 0.1), S('tabel', 3), S('tabel', 3) + 0.5,
    S('excel', 0, 'boleh'), ...n(9, (i) => S('excel', 1) + i * 0.14), S('excel', 2), S('excel', 2) + 0.25, S('excel', 2, 'Database') + 0.3, S('excel', 2, 'Database') + 0.5, S('excel', 3), S('excel', 3, 'angka') - 0.1, S('excel', 3, 'tulisan') - 0.1,
    ...n(3, (i) => S('hubung', 0) + 0.5 + i * 0.5), S('hubung', 1) + 0.1, S('hubung', 1, 'Di tabel'), ...n(3, (i) => S('hubung', 1, 'Di tabel') + 0.8 + i * 0.2), S('hubung', 2, 'diganti'), S('hubung', 3), S('hubung', 3, 'tahun'), S('hubung', 3, 'Sampai'),
    S('sql', 0, 'Yang'), ...['Ambil', 'dari', 'yang'].map((q) => S('sql', 1, q) - 0.1), S('sql', 2), S('sql', 2, 'Cara'), S('sql', 3), ...n(3, (i) => S('sql', 3) + 0.6 + i * 0.6), S('sql', 3, 'Tapi') + 0.3,
    S('indeks', 0, 'satu nama'), S('indeks', 1, 'Makanya'), ...n(12, (i) => S('indeks', 2) + 0.8 + i * 0.42), S('indeks', 3), S('indeks', 3) + 0.2, S('indeks', 3, 'data baru'), S('indeks', 3, 'indeksnya'),
    S('transaksi', 0), S('transaksi', 0, 'Saldomu') + 0.3, S('transaksi', 1, 'Dua'), S('transaksi', 1, 'namanya'), S('transaksi', 2), S('transaksi', 2, 'atau'), S('transaksi', 2, 'Tidak'), S('transaksi', 3),
    S('hape', 0), S('hape', 0, 'Di HP'), S('hape', 0, 'namanya') - 0.2, ...n(14, (i) => S('hape', 1) + 0.2 + i * 0.13), S('hape', 2), S('hape', 2, 'Aksesnya'), S('hape', 2, 'salinannya'), S('hape', 2, 'salinannya') + 0.25, S('hape', 3), S('hape', 3, 'tapi'),
    S('penutup', 0) - 1.2, ...['Tertata', 'cepat', 'dan ada'].map((q) => S('penutup', 0, q) - 0.1), ...n(3, (i) => S('penutup', 2, 'tabel') - 0.1 + i * 0.3)]);
  wus([S('pembuka', 2) - 0.2, S('tabel', 1), S('tabel', 2), S('tabel', 3), S('tabel', 3, 'Aplikasi'), S('tabel', 3, 'si penjaga'), S('excel', 1), S('excel', 2), S('excel', 2, 'Database') + 1.0, S('excel', 3), S('hubung', 1), S('hubung', 3), S('sql', 1), S('sql', 2), S('sql', 3), S('indeks', 1), S('indeks', 2), S('indeks', 3), S('transaksi', 1, 'Dua') - 0.2, S('transaksi', 2), S('transaksi', 3) + 0.3, S('hape', 1), S('hape', 2), S('hape', 3), S('penutup', 1), S('penutup', 2), S('penutup', 3)]);
  [S('pembuka', 0, 'Aplikasinya') + 0.4, S('hubung', 0, 'tiga kali juga'), S('transaksi', 0, 'tiba-tiba') + 0.1, S('excel', 3, 'ditolak')].forEach(murung);
  [S('excel', 2, 'tidak terjual'), S('hubung', 2, 'diganti') + 0.4, S('sql', 1, 'ribu') + 0.2, S('indeks', 2, 'ketemu') + 0.1, S('transaksi', 3, 'kembali'), S('hape', 3, 'tapi') + 0.7, S('penutup', 1, 'Datanya')].forEach((t) => riang(t, [79, 84]));
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]); riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
