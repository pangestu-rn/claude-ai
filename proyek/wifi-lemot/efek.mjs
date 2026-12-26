// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 102;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const i3 = [0, 1, 2], i4 = [0, 1, 2, 3];
  pop([0.35, S('pembuka', 1) - 0.1, S('pembuka', 2) + 0.2, S('pembuka', 2, 'tidak') - 0.1, S('pembuka', 2, 'kecepatan') - 0.1,
    S('jalur', 1, 'dari'), S('jalur', 1, 'lewat'), S('jalur', 2, 'dari'), S('jalur', 2, 'biasanya'), ...i4.map((i) => S('jalur', 3, 'tanda') + i * 0.25), S('jalur', 4, 'tandanya'),
    ...i3.map((i) => S('macet', 0) - 0.2 + i * 0.15), ...['nonton', 'main', 'mengunduh', 'padahal'].map((k) => S('macet', 2, k) - 0.1), ...i4.map((i) => S('macet', 3) + i * 0.12), S('macet', 4, 'saluran'), ...i4.map((i) => S('macet', 4, 'harus') + 0.05 + i * 0.55),
    ...i3.map((i) => S('solusi', 0) - 0.1 + i * 0.2), S('solusi', 1), S('solusi', 2, 'hasilnya'), S('solusi', 2, 'paket'), S('solusi', 3), ...i3.map((i) => S('solusi', 3, 'jeda') + 0.35 + i * 0.35), S('solusi', 3, 'tidak'), S('solusi', 3, 'tidak') + 0.25, S('solusi', 4), S('solusi', 4, 'WiFi') + 0.4, S('solusi', 5, 'cepat'),
    S('masih', 1) + 0.15, S('masih', 1, 'tunggu'), S('masih', 2, 'masalahnya'), S('masih', 3), S('masih', 3) + 0.4, S('masih', 3, 'hubungi') + 0.9,
    S('penutup', 0), S('penutup', 0) + 0.2, S('penutup', 1) + 0.3, S('penutup', 2) + 0.1, S('penutup', 3), S('penutup', 3, 'menyalahkan') + 0.3, S('penutup', 4)]);
  wus([S('pembuka', 2) - 0.15, S('pembuka', 3) + 0.2, S('macet', 1), S('macet', 5) - 0.2, S('solusi', 5) - 0.2, S('solusi', 6, 'jangkauannya'), S('masih', 2) - 0.2]);
  [S('pembuka', 1), S('jalur', 4, 'jalur'), S('macet', 5, 'gangguan'), S('masih', 1) + 0.25].forEach(murung);
  for (let i = 0; i < 8; i++) petik(S('masih', 1, 'tunggu') + i * 0.17, 91 + (i % 2) * 5, 0.05, 0.08);
  riang(B.pembuka.kalimat[3].mulai + 0.4, [72, 76, 79, 84]);
  riang(S('solusi', 4, 'WiFi') + 0.4, [76, 79, 84]);
  riang(S('solusi', 5, 'cepat'), [76, 79, 84]);
  riang(S('masih', 1, 'nyalakan') + 0.1, [72, 76, 79, 84]);
  riang(B.penutup.kalimat[4].selesai + 0.25, [72, 76, 79, 84]);
}
