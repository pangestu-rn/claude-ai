// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 98;
export const AKOR = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const i3 = [0, 1, 2];
  pop([0.35, 1.9, 2.15, S('pembuka', 2, 'alamat') - 0.1, S('pembuka', 2, 'gedung') - 0.1, S('pembuka', 2, 'satpam') - 0.1, S('pembuka', 3),
    S('jalan', 0, 'mengirim'), S('jalan', 1, 'WiFi'), S('jalan', 1, 'menara'), S('jalan', 1, 'kabel'), S('jalan', 2, 'kabel'), S('jalan', 3, 'bukan'), S('jalan', 3, 'tapi'),
    S('gedung', 1, 'ribuan'), S('gedung', 1, 'siang'), S('gedung', 1, 'malam'), S('gedung', 2, 'server'), S('gedung', 3), S('gedung', 3, 'milik'), S('gedung', 4), S('gedung', 4, 'Indonesia'), ...['Google', 'Amazon', 'Microsoft'].map((k) => S('gedung', 5, k) - 0.1), S('gedung', 6, 'belum'), S('gedung', 6, 'Penyedia'),
    S('dijaga', 1) + 0.15, S('dijaga', 2) + 0.15, S('dijaga', 2, 'baterai'), S('dijaga', 2, 'generator'), S('dijaga', 3) + 0.15, S('dijaga', 3, 'kartu'), S('dijaga', 3, 'biometrik'), S('dijaga', 5, '1,5'),
    S('salinan', 0), ...[1, 2].map((i) => S('salinan', 2, 'beberapa') + i * 0.25), S('salinan', 2, 'gedung'), S('salinan', 4), S('salinan', 4, 'hilang') + 0.35, S('salinan', 4, 'fotonya'),
    S('hati', 0, 'bukan'), S('hati', 1), S('hati', 1, 'hapus') + 0.2, ...i3.map((i) => S('hati', 2, 'pencurinya') + i * 0.2), S('hati', 3), S('hati', 3) + 0.25, S('hati', 4), S('hati', 4, 'dua'), S('hati', 5), S('hati', 5, 'hard'),
    S('penutup', 0), S('penutup', 1), S('penutup', 2), S('penutup', 2, 'tanya'), S('penutup', 2, 'sekarang'), S('penutup', 3)]);
  wus([1.0, S('jalan', 1, 'foto'), S('jalan', 2) - 0.15, S('gedung', 0), S('gedung', 2) - 0.1, S('gedung', 6) - 0.1, S('dijaga', 1, 'suhunya'), S('salinan', 2, 'gedung') - 0.25, S('hati', 1, 'ikut'), S('hati', 5, 'hard')]);
  [S('pembuka', 2), S('dijaga', 2, 'padam'), S('salinan', 0, 'rusak'), S('salinan', 3), S('hati', 1, 'ikut'), S('hati', 2), S('penutup', 0, 'bukan')].forEach(murung);
  riang(B.pembuka.kalimat[3].selesai + 0.15, [72, 76, 79, 84]);
  riang(S('dijaga', 2, 'mengambil'), [76, 79, 84]);
  riang(S('dijaga', 3, 'sidik') + 0.25, [76, 79, 84]);
  riang(S('salinan', 3, 'salinan'), [76, 79, 84]);
  riang(S('hati', 4, 'langkah') + 0.35, [76, 79, 84]);
  riang(S('hati', 5, 'rumah'), [72, 76, 79, 84]);
  riang(B.penutup.kalimat[3].selesai + 0.25, [72, 76, 79, 84]);
}
