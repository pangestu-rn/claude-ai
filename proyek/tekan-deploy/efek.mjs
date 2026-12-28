// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[57, 60, 64, 69], [53, 57, 60, 65], [60, 64, 67, 72], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const klik = (t) => [84, 72].forEach((m, i) => petik(t + i * 0.09, m, 0.2, 0.18));
  [S('pembuka', 0, 'Deploy') + 0.05, S('gagal', 1, 'rollback') + 0.1, S('penutup', 1, 'Jumat') + 0.4].forEach(klik);
  pop([...n(4, (i) => S('pembuka', 1, 'ikut') + i * 0.24), S('pembuka', 2, 'di balik'),
    S('apa', 1, 'mode gelap'), S('apa', 2), ...n(4, (i) => S('apa', 2, 'dipakai') + i * 0.15), S('apa', 3) + 0.5,
    ...n(6, (i) => S('bungkus', 1) + 1.7 + i * 0.95), S('bungkus', 3, 'nomor'),
    ...['Bisa masuk', 'Bisa bayar', 'Tombolnya'].map((k) => S('ujian', 1, k)),
    S('gladi', 0, 'staging') - 0.2, S('gladi', 1), S('gladi', 2) + 0.1,
    S('lepas', 1, 'lima'), S('lepas', 2, 'separuh') - 0.1, S('lepas', 2, 'semuanya') - 0.1, S('lepas', 4), S('lepas', 4) + 0.2,
    S('gagal', 1) + 0.1, S('gagal', 2, 'Tahun'), ...n(8, (i) => S('gagal', 3, 'mengirim') + i * 0.17), S('gagal', 4, 'Jangan') - 0.1, S('gagal', 4, 'Jumat') - 0.3,
    ...['Dibungkus', 'diuji', 'dicoba', 'dilepas', 'dipantau'].map((k) => S('penutup', 0, k)), S('penutup', 1, 'hari'), S('penutup', 2)]);
  wus([S('pembuka', 3), S('apa', 2, 'memasang'), S('apa', 3, 'sekarang'), S('bungkus', 1) - 0.3, S('bungkus', 2, 'satu paket'), S('ujian', 0) + 0.2, S('ujian', 2, 'Kodenya'), S('gladi', 0), S('gladi', 1, 'Pengguna') - 0.2, S('lepas', 0, 'masuk'), S('lepas', 1) - 0.1, S('lepas', 3), S('gagal', 1) - 0.2, S('gagal', 3, 'mengirim'), S('gagal', 4, 'akhir') + 0.4, S('penutup', 1)]);
  [S('ujian', 2, 'gagal'), S('ujian', 3, 'daripada'), S('gladi', 1, 'Pengguna') + 0.7, S('lepas', 3, 'bahaya'), S('gagal', 0, 'error naik') + 0.7, S('gagal', 3, 'Ruginya'), S('gagal', 4, 'Kalau') + 0.3].forEach(murung);
  // Kicau kenari.
  n(5, (i) => petik(S('lepas', 3) + 0.9 + i * 0.13, [96, 100, 96, 103, 100][i], 0.1, 0.15));
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  [S('apa', 2, 'semua orang'), S('bungkus', 2, 'siap jalan'), S('ujian', 3, 'bagus'), S('gladi', 2, 'Mirip'), S('lepas', 2, 'semuanya') + 0.5, S('gagal', 1, 'versi lama')].forEach((t) => riang(t, [79, 84]));
  riang(E('penutup', 2) + 0.25, [72, 76, 79, 84]);
}
