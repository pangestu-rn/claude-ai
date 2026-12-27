// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 102;
export const AKOR = [[57, 60, 64, 69], [53, 57, 60, 65], [60, 64, 67, 72], [55, 59, 62, 67]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([S('pembuka', 0, 'pakai') + 0.3, S('pembuka', 1) + 0.1, ...n(4, (i) => S('pembuka', 1, 'Diam') + i * 0.45), S('pembuka', 2), S('pembuka', 2, 'Kok') - 0.1, ...n(6, (i) => S('pembuka', 3) + 0.5 + i * 0.16),
    S('jaring', 0) + 0.9, S('jaring', 0, 'jaring'), S('jaring', 0) + 1.3, S('jaring', 1, 'bening') - 0.1, S('jaring', 2), S('jaring', 2, 'ada jalur tegak') - 0.1, ...n(9, (i) => S('jaring', 2, 'tersimpan') - 0.2 + i * 0.09), S('jaring', 3, 'tidak') - 0.1,
    S('jari', 0, 'air') - 0.1, S('jari', 0, 'garam') - 0.1, S('jari', 0, 'jadi') - 0.1, S('jari', 1) + 0.9, ...n(4, (i) => S('jari', 1, 'sebagian') + i * 0.3), S('jari', 2, 'Nah') - 0.1, S('jari', 3, 'menekan'), S('jari', 3, 'Menempel') + 0.6,
    S('titik', 0) + 0.2, S('titik', 1) + 0.6, S('titik', 1, 'baris') - 0.1, S('titik', 1, 'kolom') - 0.1, ...n(8, (i) => S('titik', 2, 'Umumnya') + 0.4 + i * 0.1), S('titik', 3) + 0.3, S('titik', 3) + 0.6, S('titik', 3, 'Makanya') - 0.1,
    S('sarung', 0) + 0.9, S('sarung', 1), S('sarung', 1, 'layar') - 0.1, S('sarung', 2) + 0.7, S('sarung', 3) + 0.8, S('sarung', 3, 'ujungnya'), S('sarung', 3, 'Makanya') - 0.1,
    ...n(4, (i) => S('air', 0) + 1.35 + i * 0.35), S('air', 1, 'muatan'), S('air', 2, 'Ini') - 0.1, S('air', 2, 'atau') - 0.1, S('air', 3) + 0.9, ...n(3, (i) => S('air', 3, 'atau') + 0.4 + i * 0.8),
    S('tips', 0, 'Keringkan'), S('tips', 1), S('tips', 1, 'nyalakan') + 0.1, S('tips', 2) + 0.7,
    S('penutup', 0, 'Yang') + 0.1, S('penutup', 1, 'Sosis') - 0.1, S('penutup', 1, 'sendok') - 0.1, S('penutup', 1, 'hidung') - 0.1, S('penutup', 2)]);
  wus([S('pembuka', 2) - 0.1, S('pembuka', 3), S('jaring', 0) + 0.4, S('jaring', 1) + 0.2, S('jaring', 3) + 0.5, S('jari', 1), S('jari', 3), S('titik', 1), S('titik', 3, 'memperbesar'), S('sarung', 0) + 0.2, S('sarung', 2), S('sarung', 3), S('air', 0) + 0.2, S('air', 3), S('tips', 0, 'lap'), S('penutup', 2)]);
  [S('pembuka', 1, 'Diam') + 0.2, S('sarung', 1, 'hampir'), S('sarung', 2, 'Listriknya'), S('air', 2), S('air', 3) + 1.3].forEach(murung);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  [S('pembuka', 0, 'Langsung') + 0.1, S('jaring', 3, 'tidak'), S('jari', 3, 'Menempel') + 0.8, S('titik', 1, 'Berarti'), S('titik', 3, 'memperbesar') + 0.6, S('sarung', 3, 'Makanya'), S('tips', 0, 'Keringkan') + 1.1, S('tips', 1, 'nyalakan') + 0.4, E('tips', 2) + 0.1, S('penutup', 0, 'Yang') + 0.2].forEach((t) => riang(t, [79, 84]));
  riang(E('penutup', 2) + 0.25, [72, 76, 79, 84]);
}
