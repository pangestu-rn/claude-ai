// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 102;
export const AKOR = [[57, 60, 64, 67], [53, 57, 60, 65], [60, 64, 67, 71], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const klik = (t, k = 6) => n(k, (i) => petik(t + i * 0.09, 96 + (i % 2) * 3, 0.05, 0.12));
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([S('pembuka', 0, 'gelap') - 0.1, S('pembuka', 1, 'agen') - 0.1, ...n(4, (i) => S('pembuka', 2) + 0.1 + i * 0.13),
    S('catatan', 1, 'riwayat') - 0.2, S('catatan', 1, 'Isian') - 0.1, S('catatan', 2), S('catatan', 2, 'mengenali') - 0.1, S('catatan', 3),
    S('hapus', 0) + 0.6, ...['hilang', 'hilang, dan', 'keluar'].map((q) => S('hapus', 2, q) - 0.1), S('hapus', 3, 'Orang'),
    S('sisa', 1), S('sisa', 1, 'tetap') - 0.1, S('sisa', 2), S('sisa', 2, 'tetap') - 0.1, S('sisa', 3), S('sisa', 3, 'gambar'),
    S('luar', 0, 'Jejakmu'), S('luar', 1), S('luar', 1, 'website') - 0.3, S('luar', 2), S('luar', 3), S('luar', 3, 'isi') - 0.1, S('luar', 4), S('luar', 4, 'Alamat') - 0.1,
    S('masuk', 1), S('masuk', 1, 'tahu') - 0.2, S('masuk', 2, 'KTP') - 0.5, S('masuk', 3), S('masuk', 3, 'walaupun') - 0.1, S('masuk', 4), S('masuk', 4, 'lebih') - 0.2, S('masuk', 4, 'padahal') - 0.1,
    S('guna', 0, 'Banyak') - 0.1, S('guna', 1), S('guna', 1, 'Tutup') + 0.9, S('guna', 2), S('guna', 3), S('guna', 3) + 0.35, S('guna', 4, 'antivirus') - 0.3, S('guna', 4, 'VPN') - 0.4,
    S('penutup', 0, 'rahasia') - 0.1, S('penutup', 0, 'bukan') - 0.1, S('penutup', 1, 'bukan') - 0.1, ...n(3, (i) => S('penutup', 2) + 0.3 + i * 0.5), S('penutup', 3)]);
  wus([S('pembuka', 0, 'gelap') - 0.25, S('hapus', 1, 'ditutup') - 0.1, S('hapus', 1, 'dibuang') - 0.5, ...n(4, (i) => S('hapus', 3, 'menyapu') + i * 0.75), S('sisa', 0, 'hilang') - 0.3, S('luar', 0), S('masuk', 2), S('guna', 1, 'Tutup') + 0.4, S('guna', 4, 'antivirus') - 0.4, S('penutup', 1), S('penutup', 1) + 0.8]);
  klik(S('catatan', 0), 14); klik(S('masuk', 0, 'login') - 0.2, 10); klik(S('masuk', 3), 12);
  [S('pembuka', 2, 'benar'), S('catatan', 3, 'tahu'), S('sisa', 3, 'gambar') + 0.4, S('masuk', 2, 'KTP') - 0.1, S('guna', 4, 'antivirus') + 0.2].forEach(murung);
  riang(S('pembuka', 1, 'agen') + 0.1, [76, 81]);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  riang(S('hapus', 2, 'keluar') + 0.4, [76, 79, 84]);
  riang(S('luar', 3, 'isi') + 0.2, [79, 84]);
  riang(S('guna', 0, 'Banyak') + 0.1, [79, 84, 88]);
  riang(S('guna', 1, 'Tutup') + 1.1, [76, 79, 84]);
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
