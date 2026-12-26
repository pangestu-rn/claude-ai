// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[57, 60, 64, 67], [53, 57, 60, 64], [60, 64, 67, 71], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const n = (k) => Array.from({ length: k }, (_, i) => i);
  const E = (b, i) => B[b].kalimat[i].selesai;
  pop([0.1, ...n(5).map((i) => 0.75 + i * 0.22), ...['media', 'berita', 'game'].map((q) => S('pembuka', 1, q) - 0.15), S('pembuka', 2, 'menguping') - 0.5, S('pembuka', 2) + 0.3, S('pembuka', 2) + 0.55, ...n(8).map((i) => S('pembuka', 3) + 0.1 + i * 0.1),
    S('nguping', 0, 'mendengarkan') - 0.5, S('nguping', 0) + 0.5, ...n(8).map((i) => S('nguping', 1) + 0.1 + i * 0.08), S('nguping', 2), S('nguping', 2, 'tidak') - 0.1, S('nguping', 3) + 0.2, S('nguping', 4, 'lebih'), ...n(6).map((i) => S('nguping', 4, 'membaca') - 1 + i * 0.13),
    ...n(10).map((i) => S('jejak', 0) + 0.3 + i * 0.2), S('jejak', 1, 'kata') - 0.1, S('jejak', 1, 'video') - 0.1, S('jejak', 1, 'barang') - 0.1, S('jejak', 2, 'Umur') + 0.05, S('jejak', 2, 'lokasimu') - 0.1, S('jejak', 3, 'menebak'), S('jejak', 4), S('jejak', 4, 'suka'), S('jejak', 4, 'mungkin'),
    ...n(3).map((i) => S('pelacak', 1) + 0.1 + i * 0.25), ...n(3).map((i) => S('pelacak', 1, 'pelacak') - 0.3 + i * 0.22), S('pelacak', 2), S('pelacak', 2, 'kode'), ...['akunmu', 'cookie', 'nomor'].map((q) => S('pelacak', 3, q) - 0.15), S('pelacak', 4), S('pelacak', 4, 'tetap') - 0.2,
    S('lelang', 0, 'lelang') - 0.2, ...n(3).map((i) => S('lelang', 1) - 0.05 + i * 0.12), ...n(3).map((i) => S('lelang', 1) + 0.7 + i * 0.25), S('lelang', 2, 'bayarnya') - 0.1, ...n(3).map((i) => S('lelang', 2, 'Iklan yang') + 0.1 + i * 0.15), S('lelang', 3) + 0.35,
    S('pas', 0) + 0.2, S('pas', 0, 'iklannya'), S('pas', 1), S('pas', 1, 'mencarinya'), S('pas', 2, 'minat'), S('pas', 2, 'lokasimu'), ...n(12).map((i) => S('pas', 3) + i * 0.13),
    ...n(4).map((i) => S('solusi', 0) + 0.1 + i * 0.2), ...n(5).map((i) => S('solusi', i + 1)), S('solusi', 1, 'matikan') + 0.4, S('solusi', 2, 'Di iPhone'), S('solusi', 2, 'larang') + 0.35, S('solusi', 3, 'matikan') + 0.4, S('solusi', 4, 'mikrofon') + 0.1, S('solusi', 4, 'lokasi') + 0.1,
    S('penutup', 0, 'tidak'), S('penutup', 1), S('penutup', 1) + 0.2, S('penutup', 2), S('penutup', 3), S('penutup', 3) + 0.15]);
  wus([S('pembuka', 1), S('pembuka', 3) + 1.0, S('nguping', 4) + 0.1, ...n(5).map((i) => S('jejak', 3) + 0.5 + i * 0.25), S('pelacak', 0, 'mengikuti') - 0.1, S('pelacak', 2, 'melapor') - 0.3, S('pelacak', 4) + 0.9, S('lelang', 3) + 0.1, S('pas', 3, 'Kita'), S('solusi', 2, 'hapus') + 0.4, S('solusi', 3, 'matikan') + 0.7, S('penutup', 1)]);
  [S('pembuka', 2, 'menguping'), S('pelacak', 2, 'melapor') + 0.5, S('solusi', 2, 'larang') + 0.6].forEach(murung);
  riang(E('pembuka', 3) + 0.15, [72, 76, 79, 84]);
  riang(S('nguping', 2, 'tidak') + 0.1, [76, 79, 84]);
  riang(S('lelang', 2, 'diutamakan'), [76, 79, 84]);
  riang(S('solusi', 1, 'matikan') + 0.7, [76, 79, 84]);
  riang(S('solusi', 3, 'matikan') + 1.6, [76, 79, 84]);
  riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
