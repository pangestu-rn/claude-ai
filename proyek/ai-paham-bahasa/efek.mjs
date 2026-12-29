// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 103;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [65, 69, 72, 76], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([...n(4, (i) => 0.1 + i * 0.28), S('pembuka', 0, 'Dua') - 0.1, S('pembuka', 0, 'Dua') + 0.25, S('pembuka', 1),
    ...n(8, (i) => S('baca', 1) + 0.1 + i * 0.15), S('baca', 1, 'Sebagian'), ...n(3, (i) => S('baca', 2, 'Aku') - 0.1 + i * 0.28), S('baca', 2, 'goreng') - 0.15, S('baca', 3, 'belajar') - 0.1, S('baca', 3, 'mengajar') - 0.1, S('baca', 3, 'pelajaran') - 0.1,
    ...n(5, (i) => S('peta', 0, 'deretan') - 0.2 + i * 0.12), S('peta', 1) + 0.3, ...n(8, (i) => S('peta', 2) + 0.25 + i * 0.25),
    S('arti', 0) + 0.1, S('arti', 1) + 0.2, S('arti', 1, 'racun') - 0.1, S('arti', 1, 'Ada berenang') - 0.2, S('arti', 1, 'mampu') - 0.1, S('arti', 3) + 0.9, S('arti', 3, 'satu') - 0.3,
    ...n(3, (i) => S('bersama', 1, 'Karena') + 0.3 + i * 0.25), S('bersama', 2, 'Mereka') + 0.6, S('bersama', 2, 'Prancis') - 0.1, S('bersama', 2, 'Mandarin') - 0.1, ...n(3, (i) => S('bersama', 3, 'Baru') + 0.2 + i * 0.25), S('bersama', 4, 'bisa') - 0.1,
    ...n(5, (i) => S('daerah', 0) + 0.3 + i * 0.22), S('daerah', 2, 'ngoko') - 0.1, S('daerah', 2, 'krama') - 0.2, S('daerah', 3) + 0.3,
    S('paham', 0, 'Para') + 0.1, S('paham', 0, 'Para') + 0.6, ...n(3, (i) => S('paham', 1) + 0.4 + i * 0.3), S('paham', 2, 'Bagus') - 0.1, S('paham', 2, 'telat') - 0.1,
    S('tips', 0, 'Untuk') - 0.1, S('tips', 0, 'suasananya') - 0.1, S('tips', 1) + 0.1, S('tips', 1, 'santai') - 0.1, ...n(3, (i) => S('tips', 2) + 0.8 + i * 0.77), S('tips', 3, 'ikut') + 0.4,
    ...n(4, (i) => S('penutup', 0) + 0.2 + i * 0.12), ...n(3, (i) => S('penutup', 2) + 0.4 + i * 0.6)]);
  wus([S('pembuka', 1, 'Padahal') - 0.1, S('pembuka', 2), S('baca', 1), S('baca', 2), S('baca', 3), S('peta', 0, 'Kata'), S('peta', 1), S('peta', 2, 'Kucing'), S('peta', 3, 'Susunannya') - 0.2, S('arti', 1), S('arti', 2), S('arti', 2, 'Tiap'), S('arti', 3), S('bersama', 1), S('bersama', 1, 'Karena'), S('bersama', 2), S('bersama', 3) - 0.2, S('bersama', 4), S('bersama', 4) + 0.8, S('daerah', 1), S('daerah', 1, 'Hasil'), S('daerah', 2), S('daerah', 3), S('daerah', 3, 'calon') - 0.2, S('paham', 1), S('paham', 2), S('tips', 1), S('tips', 2), S('tips', 3), S('penutup', 1), S('penutup', 2), S('penutup', 3)]);
  [S('pembuka', 1, 'tidak'), S('baca', 0) + 0.5, S('arti', 3, 'satu'), S('daerah', 2, 'krama') + 0.7, S('daerah', 3, 'calon') + 0.3, S('paham', 1, 'tapi'), S('penutup', 1) + 0.6].forEach(murung);
  [S('baca', 2, 'goreng'), S('peta', 3, 'Susunannya') + 1.4, S('arti', 1, 'mampu') + 0.3, S('bersama', 3, 'bagian') + 0.4, S('paham', 2, 'telat') + 0.9, S('tips', 1, 'santai') + 1].forEach((t) => riang(t, [79, 84]));
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]); riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
