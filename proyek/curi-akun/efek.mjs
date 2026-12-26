// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 94;
// Bagian jebakan bernada minor; mulai bab "Kunci akunmu" berganti ke akor yang lebih cerah.
export const AKOR = [[57, 60, 64, 67], [53, 57, 60, 64], [50, 53, 57, 60], [52, 56, 59, 62]];
const CERAH = [[53, 57, 60, 64], [57, 60, 64, 67], [50, 57, 60, 65], [58, 62, 65, 69]];
export const akorPada = (t, bab) => (t >= bab.find((b) => b.id === 'kunci').mulai - 0.5 ? CERAH : AKOR);
export function efek({ S, B, riang, pop, wus, petik }) {
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const i3 = [0, 1, 2], i4 = [0, 1, 2, 3];
  pop([S('pembuka', 0) - 0.1, S('pembuka', 0, 'panjang') - 0.2, ...i3.map((i) => S('pembuka', 2) + 0.2 + i * 0.25),
    S('umpan', 0, 'pesan') - 0.2, S('umpan', 1), S('umpan', 1) + 0.6, S('umpan', 2), S('umpan', 2) + 0.3, S('umpan', 3, 'membuatmu'), S('umpan', 4, 'namanya'), ...i4.map((i) => S('umpan', 5) + i * 0.14), S('umpan', 5, 'menggigit'),
    ...['Logonya', 'warnanya', 'tombolnya'].map((k) => S('palsu', 1, k) + 0.15), S('palsu', 2), S('palsu', 3), S('palsu', 4), S('palsu', 5), S('palsu', 5, 'pemilik') + 0.5, S('palsu', 6), ...i4.map((i) => S('palsu', 7, 'yang') + 0.7 + i * 0.26),
    S('otp', 0), S('otp', 1), S('otp', 1, 'kunci'), S('otp', 1, 'wajib'), S('otp', 2) + 0.8, S('otp', 4, 'mengirim') + 0.8, S('otp', 5, 'masukkan'), S('otp', 7), S('otp', 7, 'yang'),
    ...i3.map((i) => S('jebakan', 0) - 0.3 + i * 0.12), S('jebakan', 1, 'meminta') - 0.4, S('jebakan', 2), S('jebakan', 3), ...i4.map((i) => S('jebakan', 4, 'dicoba') + 0.55 + i * 0.22), S('jebakan', 5),
    S('kunci', 1), S('kunci', 1, 'jangan') + 0.1, S('kunci', 2) + 0.3, S('kunci', 3), ...i3.map((i) => S('kunci', 4, 'berbeda') - 0.3 + i * 0.25), S('kunci', 4, 'tidak') + 0.1, S('kunci', 5), S('kunci', 6), S('kunci', 6, 'di halaman'), S('kunci', 7), S('kunci', 7, 'termasuk') + 0.5,
    S('telanjur', 1), S('telanjur', 2), S('telanjur', 2, 'tidak') + 0.3, ...i3.map((i) => S('telanjur', 3) + 0.1 + i * 0.15), S('telanjur', 4, 'segera') - 0.2, S('telanjur', 4, 'lalu'), S('telanjur', 5),
    ...i3.map((i) => S('penutup', 0) + 0.3 + i * 0.25), ...['Berhenti', 'cek', 'dan'].map((k) => S('penutup', 1, k) - 0.1), S('penutup', 2), S('penutup', 4) + 0.2, S('penutup', 5)]);
  wus([S('pembuka', 1, 'bisa') - 0.25, S('pembuka', 3, 'menyerahkannya'), S('umpan', 4) - 0.3, S('umpan', 5) + 0.3, S('palsu', 0, 'membuka'), S('palsu', 7) - 0.2, S('otp', 3) + 0.5, S('otp', 3, 'langsung') + 0.2, S('otp', 4, 'mengirim'), S('otp', 6) + 1.1, S('jebakan', 0) - 0.2, S('kunci', 7, 'termasuk') - 0.6]);
  [S('pembuka', 1, 'dicuri'), S('umpan', 1, 'diblokir'), S('palsu', 4, 'palsu'), S('otp', 6, 'sudah'), S('jebakan', 4, 'bocor')].forEach(murung);
  riang(B.pembuka.kalimat[4].selesai + 0.2, [69, 72, 76, 81]);
  riang(S('umpan', 2, 'selamat'), [72, 76, 79, 84], 0.1);
  riang(S('kunci', 0, 'menutup') + 0.2, [72, 77, 81]);
  riang(S('kunci', 2) + 0.5, [77, 81]);
  riang(S('kunci', 6) + 0.4, [77, 81, 84]);
  riang(S('telanjur', 2, 'tidak') + 0.35, [77, 81]);
  riang(S('telanjur', 6), [72, 77, 81, 84]);
  riang(B.penutup.kalimat[5].selesai + 0.25, [72, 77, 81, 84]);
  for (let i = 0; i < 9; i++) petik(S('palsu', 7, 'mengetik') + i * 0.13, 96 + (i % 3), 0.03, 0.06);
  for (let i = 0; i < 6; i++) petik(S('otp', 6) + 0.15 + i * 0.13, 96 + (i % 3), 0.04, 0.06);
}
