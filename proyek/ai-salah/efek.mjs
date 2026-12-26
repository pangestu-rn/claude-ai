// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 98;
export const AKOR = [[55, 59, 62, 66], [52, 55, 59, 62], [48, 55, 60, 64], [50, 54, 57, 62]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const ketik = (a, b) => { for (let t = a; t < b; t += 0.12) petik(t, 96 + (Math.round(t * 50) % 3), 0.025, 0.05); };
  pop([S('pembuka', 1, 'salah'), S('pembuka', 2) + 0.1, S('pembuka', 2, 'tidak'), S('kasus', 1), S('kasus', 1) + 0.4, ...n(6, (i) => S('kasus', 2) + 0.5 + i * 0.28), S('kasus', 3, 'apakah'), S('kasus', 3, 'AI') + 0.2, ...n(6, (i) => S('kasus', 4) + 0.55 + i * 0.22), S('kasus', 6, 'halusinasi'),
    ...n(12, (i) => S('tebak', 1) + 1.0 + i * 0.26), S('tebak', 2), S('tebak', 2, 'menebak'), S('tebak', 3, 'timur') - 0.15, S('tebak', 5, 'kata'), S('tebak', 5, 'bukan'),
    S('yakin', 0), S('yakin', 1), S('yakin', 2, 'menjawab') + 0.2, S('yakin', 3), S('yakin', 4), S('yakin', 4, 'sedangkan'), S('yakin', 5), S('yakin', 6), S('yakin', 6, 'menebak'), S('yakin', 7),
    ...n(4, (i) => S('curiga', 0) + 0.2 + i * 0.22), ...n(4, (i) => S('curiga', i + 1)),
    S('cek', 0), S('cek', 1), S('cek', 1, 'sendiri') + 0.1, S('cek', 2, 'jangan'), S('cek', 3), S('cek', 3, 'sumber'), S('cek', 4, 'kamu'), S('cek', 4, 'Dia') + 0.2, S('cek', 5), S('cek', 6), S('cek', 6, 'bilang') + 0.4, S('cek', 7),
    S('penutup', 0, 'Tentu'), ...['mencari', 'merangkum', 'membuat'].map((k) => S('penutup', 1, k)), ...n(3, (i) => S('penutup', 2, 'tetap') + i * 0.4), S('penutup', 3), S('penutup', 3, 'pintar'), S('penutup', 4), S('penutup', 5)]);
  wus([S('pembuka', 0, 'sangat') - 0.1, S('pembuka', 3) - 0.2, S('kasus', 3, 'AI'), S('kasus', 6) - 0.3, S('tebak', 2) - 0.3, S('yakin', 2, 'menjawab'), S('cek', 4, 'Dia'), S('cek', 5, 'Tempelkan'), S('penutup', 3, 'sok')]);
  [S('pembuka', 1, 'salah') + 0.1, S('kasus', 4, 'tidak'), S('kasus', 5, 'didenda') + 0.2, S('cek', 2)].forEach(murung);
  for (const t of [S('kasus', 0, 'Amerika'), S('kasus', 5, 'didenda')]) { petik(t, 43, 0.5, 0.25); petik(t, 55, 0.3, 0.15); }
  riang(B.pembuka.kalimat[3].selesai + 0.2, [67, 71, 74, 79]);
  riang(S('tebak', 3, 'timur'), [74, 79, 83]);
  riang(S('tebak', 4, 'tebakannya'), [79, 83]);
  riang(S('cek', 0) + 0.2, [71, 74, 79]);
  riang(S('cek', 3, 'situs') + 0.2, [79, 83]);
  riang(S('penutup', 0, 'Tentu') + 0.1, [74, 79, 83]);
  riang(B.penutup.kalimat[5].selesai + 0.25, [71, 74, 79, 83]);
  ketik(0.5, S('pembuka', 0, 'sangat') + 0.2); ketik(S('cek', 6, 'kalau'), B.cek.kalimat[6].selesai - 0.2); ketik(S('penutup', 4) + 0.5, B.penutup.kalimat[4].selesai - 0.3);
}
