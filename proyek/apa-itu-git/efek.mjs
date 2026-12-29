// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [65, 69, 72, 76], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const ketik = (t, k, laju) => n(k, (i) => petik(t + i / laju, 96 + (i % 3), 0.05, 0.05));
  const jepret = (t) => { petik(t, 100, 0.16, 0.06); petik(t + 0.09, 93, 0.16, 0.06); };
  pop([0.1, S('pembuka', 0, 'salah') + 0.4, S('pembuka', 1, 'mengetik') - 0.3, S('pembuka', 1, 'lalu') + 0.1, S('pembuka', 2),
    S('final', 0) + 0.15, ...['Skripsi final revisi', 'Skripsi final banget'].map((q) => S('final', 0, q) - 0.15), ...n(5, (i) => S('final', 1) + 0.35 + i * 0.25), S('final', 1, 'mana') - 0.1, S('final', 1, 'apa bedanya') - 0.1, ...n(5, (i) => S('final', 2) + i * 0.14), ...n(3, (i) => S('final', 2, 'yang mengubah') - 0.1 + i * 0.18), S('final', 3), S('final', 3, '2005') - 0.1, S('final', 3, 'membuat') - 0.1, S('final', 3, 'Sekitar') - 0.1,
    ...n(3, (i) => B.foto.mulai + 1.6 + i * 0.12), ...['siapa', 'kapan', 'pesan'].map((q) => S('foto', 1, q) - 0.1), S('foto', 2), S('foto', 2) + 0.3, ...n(2, (i) => S('foto', 2, 'cukup') - 0.1 + i * 0.2), ...n(5, (i) => S('foto', 3) + 0.15 + i * 0.25),
    S('sidik', 0, 'kode') - 0.1, ...n(3, (i) => S('sidik', 1) + i * 0.25), ...n(2, (i) => S('sidik', 1, 'tersambung') - 0.1 + i * 0.25), S('sidik', 2, 'kodenya') - 0.1, S('sidik', 2, 'rantainya'), S('sidik', 3), S('sidik', 3, 'ketahuan') - 0.1,
    S('balik', 0, 'nol') - 0.1, S('balik', 0, 'nol') + 0.4, S('balik', 1, 'Perintah') - 0.1, S('balik', 2, 'Pakai') - 0.1, S('balik', 2, 'membuat') - 0.1, S('balik', 2, 'kebalikan') - 0.1, S('balik', 3, 'Tetap') - 0.1,
    S('cabang', 0) + 0.1, S('cabang', 0, 'Buat') - 0.1, S('cabang', 0, 'Namanya') - 0.1, S('cabang', 1, 'sementara') - 0.4, S('cabang', 2), S('cabang', 2, 'tinggalkan') - 0.1, S('cabang', 2, 'tidak') - 0.1, S('cabang', 3, 'Namanya') - 0.1, S('cabang', 3, 'Kalau dua') - 0.1, S('cabang', 3, 'minta') - 0.1,
    S('biang', 0, 'hari') - 0.1, S('biang', 0, 'padahal') - 0.1, S('biang', 1), S('biang', 1, 'Mana') - 0.1, S('biang', 2, 'tengah') - 0.1, S('biang', 2, 'Rusak') - 0.1, S('biang', 2, 'atau') - 0.1, ...n(9, (i) => S('biang', 3) + 0.1 + (i * (S('biang', 3, 'sepuluh') + 0.1 - S('biang', 3))) / 9),
    S('batas', 0), S('batas', 0, 'Perubahan') - 0.1, S('batas', 1), S('batas', 1, 'kirim') - 0.4, S('batas', 2), S('batas', 2, 'alatnya') - 0.1, S('batas', 2, 'GitHub salah') - 0.1, S('batas', 3), S('batas', 3, 'Dihapus') - 0.1, S('batas', 3, 'masih') - 0.1,
    S('penutup', 0, 'salah') - 0.1, S('penutup', 0, 'jalan') - 0.1, ...['kecil', 'sering', 'pesan', 'Kamu'].map((q) => S('penutup', 1, q) - 0.1), ...n(3, (i) => S('penutup', 2) + 0.2 + i * 0.3)]);
  wus([S('pembuka', 1), S('pembuka', 2) - 0.2, ...['final', 'foto', 'sidik', 'balik', 'cabang', 'biang', 'batas', 'penutup'].flatMap((b) => [1, 2, 3].map((i) => S(b, i))), S('foto', 0, 'dipotret') + 0.2, S('cabang', 3, 'gabungkan'), S('biang', 2, 'Separuhnya') + 0.2, S('batas', 0, 'hilang'), S('batas', 1, 'kirim')]);
  jepret(S('pembuka', 2, 'Git') + 0.35); jepret(S('foto', 0, 'dipotret') + 0.1);
  ketik(S('pembuka', 1, 'mengetik') - 0.05, 10, 13); ketik(S('balik', 1, 'Perintah') + 0.15, 16, 16); ketik(S('balik', 2, 'Pakai') + 0.15, 17, 13);
  [S('pembuka', 0, 'salah') + 0.5, S('final', 1, 'apa bedanya') + 0.3, S('sidik', 2, 'rantainya') + 0.2, S('balik', 0, 'nol') + 0.2, S('cabang', 2, 'tinggalkan'), S('biang', 0, 'rusak') + 0.2, S('batas', 0, 'hilang') + 0.2, S('batas', 1, 'Kalau') + 0.5, S('batas', 3, 'masih') + 0.2].forEach(murung);
  [S('pembuka', 1, 'lalu') + 0.2, S('sidik', 3, 'ketahuan') + 0.2, S('balik', 1, 'mengembalikan') + 0.3, S('balik', 3, 'sudah') + 0.1, S('cabang', 3, 'gabungkan') + 0.9, S('biang', 3, 'sepuluh') + 0.3, S('penutup', 0, 'jalan') + 0.3].forEach((t) => riang(t, [79, 84]));
  riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]); riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
