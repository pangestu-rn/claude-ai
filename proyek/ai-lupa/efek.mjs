// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 102;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [62, 65, 69, 72], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([0.1, 0.4, S('pembuka', 1, 'menyarankan') - 0.1, S('kosong', 0) + 0.3, S('kosong', 0) + 1.0, ...n(3, (i) => S('kosong', 1) + 0.2 + i * 0.25), S('kosong', 2, 'aplikasinya'),
    S('ulang', 0) + 0.1, ...n(2, (i) => S('ulang', 0, 'menyertakan') - 0.1 + i * 0.3), S('ulang', 1) + 0.1, S('ulang', 1, 'kedua') - 0.1, S('ulang', 1, 'ketiga') - 0.1, S('ulang', 1, 'Baru') + 0.3, ...n(11, (i) => S('ulang', 3) + 0.3 + i * 0.3),
    S('jendela', 0, 'Namanya') - 0.1, S('jendela', 1, 'potongan') - 0.2, S('jendela', 2, '500') - 0.6, S('jendela', 2, 'Ada juga') - 0.1, ...n(4, (i) => S('jendela', 3, 'apalagi') + 0.2 + i * 0.35),
    ...n(3, (i) => S('penuh', 2) + 0.5 + i * 0.6), ...n(3, (i) => S('penuh', 3, 'pesta') - 0.3 + i * 0.12),
    ...n(7, (i) => S('tengah', 2) + 0.1 + i * 0.13), S('memori', 0) + 0.6, ...n(3, (i) => S('memori', 1) + 0.4 + i * 0.5), S('memori', 2, 'contekan') - 0.5, S('memori', 3, 'hapus') - 0.1,
    S('tips', 0, 'ingat') - 0.2, S('tips', 1, 'Menu') + 0.8, S('tips', 1, 'Menu') + 1.0, S('tips', 2, 'minta') - 0.1, S('tips', 2, 'periksa') - 0.1, S('tips', 3, 'tetap') - 0.1, ...n(3, (i) => S('penutup', 2) + 0.5 + i * 0.7)]);
  wus([S('pembuka', 1), S('pembuka', 2), S('kosong', 1), S('ulang', 1) - 0.6, S('ulang', 2), S('ulang', 3), S('jendela', 1), S('jendela', 2), S('jendela', 3), S('penuh', 0, 'Ada yang'), S('penuh', 1) + 0.1, S('penuh', 1, 'alergimu'), S('penuh', 2), S('penuh', 3), S('tengah', 1), S('tengah', 2), S('tengah', 3), S('memori', 1), S('memori', 1, 'menyelipkannya') - 0.1, S('memori', 2), S('memori', 3), S('tips', 1), S('tips', 1, 'Menu'), S('tips', 2), S('tips', 2, 'bawa'), S('tips', 3), S('penutup', 1), S('penutup', 2), S('penutup', 3)]);
  [S('pembuka', 1, 'Lho'), S('kosong', 1, 'Kosong') - 0.1, S('jendela', 3, 'apalagi') + 1.5, S('penuh', 1, 'alergimu'), S('penuh', 3, 'lupa'), S('tengah', 2, 'Yang di tengah')].forEach(murung);
  [S('kosong', 2, 'aplikasinya') + 0.3, S('ulang', 1, 'Baru') + 0.5, S('memori', 2, 'contekan'), S('tips', 2, 'periksa')].forEach((t) => riang(t, [79, 84]));
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]); riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
