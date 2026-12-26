// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 98;
export const AKOR = [[53, 57, 60, 64], [57, 60, 64, 67], [50, 57, 60, 65], [58, 62, 65, 69]];
export function efek({ S, B, riang, pop, wus, petik }) {
  pop([S('pembuka', 0, 'ketuk'), S('pembuka', 0, 'halamannya'), S('ketuk', 2, 'diketuk'), S('ketuk', 2, 'diketuk') + 0.55, S('ketuk', 4) + 0.35, S('ketuk', 4) + 0.57, S('ketuk', 4) + 0.79, S('dns', 0) - 0.2, S('dns', 1, 'alamat'), S('dns', 2), S('dns', 3), S('dns', 4), S('dns', 5), S('jalan', 1, 'melompat'), S('https', 1) + 0.15, S('https', 1) + 0.7, S('https', 2), S('https', 5) + 0.3, S('https', 6), S('server', 2), ...[0, 1, 2, 3].map((i) => S('server', 2, 'mengambil') + 0.5 + i * 0.42), ...[0, 1, 2, 3, 4, 5].map((i) => S('rakit', 0) + 0.9 + i * 0.3), ...[0, 1, 2].map((i) => S('rakit', 2) + 0.15 + i * 0.22), S('rakit', 5, 'sentuhanmu') - 0.1,
    ...['Ketuk,', 'tanya', 'berangkat', 'kunci', 'server', 'lalu'].map((k) => S('penutup', 1, k) - 0.1), S('penutup', 4), S('penutup', 4, 'atau') + 0.3, S('penutup', 5)]);
  wus([S('pembuka', 2) - 0.15, S('pembuka', 3) - 0.4, S('jalan', 3) + 0.5, S('jalan', 4), S('penutup', 2) - 0.2]);
  riang(S('pembuka', 3) + (B.pembuka.kalimat[3].selesai - S('pembuka', 3)) + 0.2, [72, 76, 79, 84]);
  riang(S('dns', 6, '203.0.113.10') + 0.8, [77, 81, 84]);
  riang(S('https', 4, 'isi') - 0.2, [74, 81]);
  riang(S('jalan', 4, 'satelit') + 0.35, [77, 81]);
  riang(S('rakit', 6, 'dan'), [72, 77, 81, 84, 89]);
  riang(B.penutup.kalimat[6].selesai + 0.25, [72, 77, 81, 84]);
  [60, 56, 51].forEach((m, i) => petik(S('server', 4, 'bahkan') + 0.2 + i * 0.2, m, 0.22, 0.7));
  for (let i = 0; i < 15; i++) petik(S('ketuk', 1, 'alamatnya') + (i / 15) * 1.7, 96 + (i % 3), 0.03, 0.06);
}
