// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[60, 64, 67, 71], [65, 69, 72, 76], [57, 60, 64, 67], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([0.1, 0.9, S('pembuka', 1, 'satelit') + 0.4, S('pembuka', 1, 'mengukur') + 0.7, S('pembuka', 2) + 0.1, S('pembuka', 2, 'Bukan') - 0.1,
    S('loket', 0, 'application') - 0.1, S('loket', 0, 'programming') - 0.1, S('loket', 0, 'interface') - 0.1, S('loket', 2, 'tombol') - 0.1, S('loket', 2, 'Sesama') + 0.6, S('loket', 3, 'Apa') + 0.5, S('loket', 3, 'bagaimana') + 0.5,
    S('minta', 0, 'terbuka') - 0.1, S('minta', 1, 'Tolong') - 0.1, ...n(5, (i) => S('minta', 2, 'tapi') + 0.2 + i * 0.38), S('minta', 3, 'suhu') - 0.1, S('minta', 3, 'hujan') - 0.1,
    S('dalam', 0) + 0.6, S('dalam', 1, 'mengganti') + 0.6, S('dalam', 1, 'Selama') + 0.2, ...n(3, (i) => S('dalam', 2) + 0.25 + i * 0.25), ...n(4, (i) => S('dalam', 3) + 0.45 + i * 0.4),
    S('mana', 0) + 0.2, S('mana', 0, 'API') - 0.1, S('mana', 1) + 0.1, S('mana', 1, 'API') - 0.1, S('mana', 1, 'Cek') - 0.1, S('mana', 1, 'Biasanya') - 0.1,
    S('kunci', 0) + 0.5, S('kunci', 0, 'API key') - 0.1, S('kunci', 1, 'siapa') - 0.1, S('kunci', 1, 'seberapa') - 0.1, S('kunci', 1, 'berapa tagihannya') - 0.1, ...n(8, (i) => S('kunci', 3, 'tagihannya') + 0.1 + i * 0.17),
    S('rusak', 1, '200') - 0.1, S('rusak', 1, '404') - 0.1, S('rusak', 2, '429') - 0.1, S('rusak', 2, '500') - 0.1, ...n(10, (i) => S('coba', 1, 'situs') + i * 0.3), S('coba', 2, 'suhu') - 0.2, S('coba', 3, 'cantumkan') - 0.1,
    ...n(4, (i) => S('penutup', 1) + 0.1 + i * 0.3)]);
  wus([S('pembuka', 1), S('pembuka', 2) - 0.1, S('loket', 1), S('loket', 1, 'meminta') - 0.2, S('loket', 2), S('loket', 3), S('minta', 1) - 0.1, S('minta', 1, 'Tolong') + 1.6, S('minta', 2), S('minta', 3), S('dalam', 1, 'mengganti') + 0.2, S('dalam', 2), S('dalam', 3), S('mana', 2), S('mana', 2, 'dikirim') - 0.2, S('mana', 2, 'milik') - 0.2, S('kunci', 0, 'API key') + 0.6, S('kunci', 1), S('kunci', 2), S('kunci', 3), S('kunci', 3, 'orang') + 0.1, S('rusak', 0) + 0.3, S('rusak', 1), S('rusak', 3), S('coba', 1), S('coba', 2), S('coba', 3), S('penutup', 0, 'menjawab') - 0.3, S('penutup', 1), S('penutup', 3)]);
  [S('pembuka', 1, 'Lalu'), S('pembuka', 2, 'Bukan') + 0.5, S('kunci', 2, '60') + 0.9, S('kunci', 3, 'orang') + 0.4, S('rusak', 0, 'aplikasi') - 0.2, S('rusak', 2, '500') + 0.3].forEach(murung);
  [S('loket', 1, 'meminta') + 0.9, S('minta', 3, 'Aplikasinya'), S('dalam', 1, 'aplikasi tetap'), S('kunci', 0, 'API key') + 1.5, S('rusak', 3, 'menampilkan') + 0.4, S('coba', 0, 'tanpa')].forEach((t) => riang(t, [79, 84]));
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]); riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
