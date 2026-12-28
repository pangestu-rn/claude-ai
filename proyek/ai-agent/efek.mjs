// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 106;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const ketik = (a, b) => { for (let t = a, i = 0; t < b; t += 0.09 + (i * 7 % 5) * 0.012, i++) petik(t, 88 + (i * 5) % 7, 0.035, 0.06); };
  ketik(S('isi', 2) + 0.2, S('isi', 2, 'Program') - 0.3); ketik(S('putaran', 3) + 0.3, S('putaran', 3, 'menemukan') - 0.2); ketik(S('penutup', 1), S('penutup', 1, 'Kamu') - 0.2);
  pop([S('pembuka', 0, 'minta') - 0.1, S('pembuka', 1) + 0.2, S('pembuka', 1, 'kedua') - 0.15, ...['mencari', 'membandingkan', 'menyiapkan'].map((k) => S('pembuka', 1, k) + 0.6),
    S('beda', 0, 'Kamu') - 0.1, S('beda', 0, 'membalas') - 0.1, S('beda', 0, 'lalu kamu') - 0.1, S('beda', 1, 'tujuan') - 0.1, ...n(4, (i) => S('beda', 1, 'memakai') + 0.4 + i * 0.4), S('beda', 2), S('beda', 2, 'Agent'), ...n(3, (i) => S('beda', 3, 'karena') + 0.5 + i * 0.35),
    ...n(3, (i) => S('isi', 0, 'tiga') + i * 0.18), S('isi', 0, 'Pertama'), ...['pencarian', 'kalender', 'email'].map((k) => S('isi', 1, k) - 0.1), S('isi', 2, 'permintaan') - 0.2, S('isi', 2, 'menjalankan') + 0.4, S('isi', 3, 'tujuan'), S('isi', 3, 'tujuan') + 0.4, S('isi', 3, 'hasil'),
    ...['Pikirkan', 'lakukan', 'lihat'].map((k) => S('putaran', 0, k) - 0.1), S('putaran', 1, 'Oh') - 0.1, S('putaran', 2), S('putaran', 4) + 0.1, S('putaran', 4, 'atau') - 0.1,
    S('otomatis', 0) + 0.2, S('otomatis', 2, 'ditutup') - 0.2, S('otomatis', 3, 'lebih murah') - 0.1, S('otomatis', 3, 'lebih bisa') - 0.1,
    S('risiko', 0, 'kesalahan') + 0.1, S('risiko', 1) + 0.1, S('risiko', 1, 'padahal') - 0.1, S('risiko', 3, 'abaikan') - 0.3,
    S('aman', 0, 'Tugasnya'), S('aman', 0, 'Tugasnya') + 0.4, S('aman', 0, 'tidak perlu') + 0.3, S('aman', 1) + 0.1, S('aman', 2) + 0.1, S('aman', 2) + 0.35, ...n(4, (i) => S('aman', 3) + i * 0.12), S('aman', 3, 'selalu') - 0.1,
    ...['tujuan', 'memakai', 'berputar'].map((k) => S('penutup', 0, k) - 0.1), S('penutup', 1, 'Kamu') - 0.1, ...n(3, (i) => S('penutup', 2, 'tugas') + 0.3 + i * 0.5)]);
  wus([S('pembuka', 2), S('beda', 1), S('beda', 3), S('isi', 1), S('isi', 2, 'Program') - 0.2, S('isi', 3), S('putaran', 1), S('putaran', 3), S('putaran', 4), S('otomatis', 1), S('otomatis', 2), S('otomatis', 2, 'mencari') - 0.1, S('otomatis', 3), S('risiko', 1, 'menghapus') + 0.2, S('risiko', 3), S('risiko', 4), S('risiko', 4, 'data') - 0.2, S('aman', 1), S('aman', 3), S('penutup', 1), S('penutup', 3)]);
  // Roda kereta.
  for (const [a, b] of [[S('otomatis', 1), E('otomatis', 1)], [S('otomatis', 3), E('otomatis', 3)]]) for (let t = a; t < b; t += 0.62) { petik(t, 45, 0.05, 0.08); petik(t + 0.14, 45, 0.04, 0.08); }
  [S('putaran', 2, 'stoknya'), S('risiko', 0, 'kesalahan') + 0.3, S('risiko', 1, 'menghapus') + 0.9, S('risiko', 4, 'data')].forEach(murung);
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]);
  [S('putaran', 3, 'menemukan') + 0.8, S('risiko', 2) + 0.5, E('aman', 1) - 0.6, S('aman', 3, 'selalu') + 0.8].forEach((t) => riang(t, [79, 84]));
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
