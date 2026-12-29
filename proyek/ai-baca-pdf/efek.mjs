// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 106;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [65, 69, 72, 76], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  pop([0.1, S('pembuka', 0, '80') - 0.1, S('pembuka', 0, 'menjawab') - 0.2, ...n(6, (i) => S('pembuka', 1) + i * 0.1), S('pembuka', 2),
    S('isi', 0, 'layar'), S('isi', 0, 'layar') + 0.3, S('isi', 0, 'juga') - 0.1, S('isi', 0, 'tahun') - 0.1, S('isi', 1, 'Huruf K') - 0.1, S('isi', 1, 'huruf O') - 0.1, ...['mana judul', 'mana paragraf', 'mana tabel'].map((q) => S('isi', 2, q) - 0.1), S('isi', 3), S('isi', 3, 'Buat komputer') - 0.1,
    ...n(8, (i) => S('rangkai', 0, 'mengambil') + 0.6 + i * 0.22), S('rangkai', 1) + 0.3, S('rangkai', 1) + 0.7, S('rangkai', 1, 'Kata yang'), S('rangkai', 2, 'menyambung') - 0.2, S('rangkai', 3), S('rangkai', 3, 'terbaca') - 0.1,
    S('foto', 0), S('foto', 0, 'Tiap'), S('foto', 0, 'dijadikan') + 0.3, S('foto', 1), S('foto', 1, 'teks') - 0.1, S('foto', 1, 'gambar') - 0.1, S('foto', 2), S('foto', 2, 'Dari gambar') - 0.1, S('foto', 3), S('foto', 3, 'cuma'),
    S('pindai', 0), S('pindai', 0, 'Itu') - 0.1, ...n(4, (i) => S('pindai', 1) + 0.4 + i * 0.4), S('pindai', 1, 'Kalau') - 0.1, S('pindai', 2, 'OCR') - 0.1, S('pindai', 2, 'AI yang') - 0.1, S('pindai', 3, 'angka 8') - 0.1, S('pindai', 3, 'terbaca') - 0.1,
    ...n(9, (i) => S('panjang', 0, 'lalu') + 0.3 + i * 0.14), S('panjang', 1) + 0.3, S('panjang', 1, '1.500') - 0.2, S('panjang', 1, 'Gambarnya') - 0.1, ...n(8, (i) => S('panjang', 2) + i * 0.06), S('panjang', 2, 'Saat'), ...n(3, (i) => S('panjang', 2, 'diambil') + i * 0.15), S('panjang', 3), S('panjang', 3, 'Kalau'), S('panjang', 3, 'hasilnya'), S('panjang', 3, 'hasilnya') + 0.5,
    S('sembunyi', 0), S('sembunyi', 0, 'putih'), S('sembunyi', 1), S('sembunyi', 1, 'tapi'), S('sembunyi', 2), S('sembunyi', 2, 'Misalnya') + 0.6, S('sembunyi', 3), S('sembunyi', 3, 'Penangkalnya'), S('sembunyi', 3, 'Jadi'), S('sembunyi', 3, 'jangan') - 0.1,
    ...n(4, (i) => S('tips', i)), S('tips', 0, 'Misalnya'), S('tips', 1, 'nomor'), S('tips', 1, 'cocokkan'), ...n(3, (i) => S('tips', 2, 'kirim') + i * 0.12), ...n(3, (i) => S('tips', 3, 'ditutup') - 0.1 + i * 0.15), S('tips', 3, 'teksnya') + 0.3,
    ...['huruf', 'halaman', 'lalu AI'].map((q) => S('penutup', 0, q) - 0.1), ...n(6, (i) => S('penutup', 1, 'Padahal') + 0.5 + i * 0.12), ...n(3, (i) => S('penutup', 2, 'paling') - 0.1 + i * 0.3)]);
  wus([0.9, S('pembuka', 1, 'biasanya') + 0.3, S('pembuka', 2) - 0.2, ...['isi', 'rangkai', 'foto', 'pindai', 'panjang', 'sembunyi', 'tips', 'penutup'].flatMap((b) => [1, 2, 3].map((i) => S(b, i))), S('rangkai', 0, 'mengambil'), S('rangkai', 3, 'Geser'), S('panjang', 0, 'lalu'), S('panjang', 2, 'memotong'), S('tips', 2, 'kirim'), S('tips', 3, 'teksnya')]);
  [S('pembuka', 1, 'biasanya') + 0.4, S('rangkai', 2, 'Salah') + 0.5, S('rangkai', 3, 'terbaca') + 0.2, S('foto', 3, 'Di situ') + 0.4, S('pindai', 3, 'terbaca') + 0.2, S('panjang', 3, 'meleset'), S('sembunyi', 3) + 0.2].forEach(murung);
  [S('rangkai', 1, 'jadi') + 0.2, S('foto', 1, 'gambar') + 0.4, S('pindai', 2, 'gambar') + 0.4, S('panjang', 2, 'diambil') + 0.6, S('sembunyi', 3, 'jangan') + 0.3, S('tips', 1, 'cocokkan') + 0.5, S('penutup', 1, 'puzzle')].forEach((t) => riang(t, [79, 84]));
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]); riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
