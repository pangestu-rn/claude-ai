// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 106;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const tring = (t) => [84, 88, 91].forEach((m, i) => petik(t + i * 0.09, m, 0.16, 0.8)); // bunyi HP penjual
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([S('pembuka', 0, 'scan') - 0.25, S('pembuka', 2), S('pembuka', 2, 'aplikasi si') - 0.1, S('pembuka', 2, 'berbeda') - 0.1,
    ...['nama', 'kotanya', 'nomor'].map((q) => S('isi', 1, q) - 0.15), S('isi', 2), S('isi', 2, 'Kode'), S('isi', 3), ...n(6, (i) => S('isi', 3, 'mengetik') + i * 0.17), S('isi', 3, 'Kalau muncul'),
    ...n(5, (i) => S('satu', 0) + 0.5 + i * 0.4), ...n(4, (i) => S('satu', 2) + 0.1 + i * 0.25), ...n(7, (i) => S('satu', 3) + 0.1 + i * 0.1),
    ...n(6, (i) => S('pesan', 0, 'memasukkan') + 0.18 + i * 0.18), S('pesan', 0, 'menekan') + 0.3, S('pesan', 1, 'Apakah PIN'), S('pesan', 1, 'Apakah saldonya'), S('pesan', 2), S('pesan', 3), S('pesan', 5), S('pesan', 5) + 0.3,
    ...n(3, (i) => S('uang', 1) + 0.9 + i * 0.65), S('uang', 2) + 0.55, S('uang', 3) + 0.2, S('uang', 3, 'belakangan') - 0.6, S('uang', 3, 'hari') - 0.2, S('uang', 3, 'besoknya') - 0.2,
    S('biaya', 1), S('biaya', 1, 'potongan') + 0.6, S('biaya', 2), S('biaya', 3) + 0.3, S('biaya', 3) + 0.5,
    S('aman', 1), S('aman', 2, 'berhenti'), S('aman', 2, 'tanya'), S('aman', 3), S('aman', 3, 'jangan') + 0.2,
    S('penutup', 0, 'alamat'), S('penutup', 1) + 0.9, S('penutup', 1, 'uangnya') + 1.2, S('penutup', 2), S('penutup', 2, 'nama') + 0.15, S('penutup', 2, 'jumlahnya') + 0.15, S('penutup', 3), S('penutup', 3) + 0.15]);
  wus([S('pembuka', 3) + 0.3, S('isi', 1), ...n(5, (i) => S('satu', 1, 'menetapkan') - 0.2 + i * 0.12), S('pesan', 2, 'mengirim') - 0.3, S('pesan', 3, 'lembaga') - 0.1, S('pesan', 4) + 0.2, S('pesan', 5) + 0.9, S('uang', 0) + 0.3, S('uang', 2, 'dilunasi'), S('biaya', 1, 'potongan') - 0.3, S('aman', 0, 'ditimpa') - 0.3, S('penutup', 1)]);
  [S('pembuka', 1) + 0.05, S('pesan', 4, 'HP') - 0.25, S('aman', 3, 'Tunggu')].forEach(tring);
  [S('aman', 0, 'ditimpa') + 0.4, S('aman', 2) + 0.1].forEach(murung);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  riang(S('satu', 1, 'menetapkan') + 0.7, [76, 79, 84]);
  riang(S('pesan', 1, 'Apakah PIN') + 0.75, [79, 84]);
  riang(S('pesan', 1, 'Apakah saldonya') + 0.75, [79, 84]);
  riang(S('biaya', 0, 'tidak'), [76, 79, 84]);
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
