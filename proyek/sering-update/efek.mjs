// Tempo, akor, dan saat efek suara untuk episode ini (dibaca musik.mjs).
export const TEMPO = 104;
export const AKOR = [[57, 60, 64, 67], [53, 57, 60, 64], [60, 64, 67, 71], [55, 59, 62, 65]];
export function efek({ S, B, riang, pop, wus, petik }) {
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));
  const E = (b, i) => B[b].kalimat[i].selesai;
  const murung = (t) => [60, 56, 51].forEach((m, i) => petik(t + i * 0.16, m, 0.18, 0.6));
  const langkah = (t, k) => n(k, (i) => petik(t + i * 0.14, 48 + (i % 2) * 3, 0.08, 0.06));
  const tetes = (t, k) => n(k, (i) => petik(t + i * 0.26, 91 - (i % 2) * 4, 0.07, 0.08));
  pop([0.2, S('pembuka', 0, 'Perasaan') - 0.1, S('pembuka', 1, 'Nanti') - 0.1, S('pembuka', 2), S('pembuka', 2) + 0.7, S('pembuka', 2, 'Dan') - 0.1,
    S('isi', 0, 'Update') - 0.1, S('isi', 1), S('isi', 1, 'jendela') - 0.1, S('isi', 1, 'cat') - 0.1, S('isi', 2), S('isi', 2, 'dibetulkan') - 0.1, S('isi', 3), S('isi', 3, 'pintu') + 0.4, E('isi', 3) + 0.1,
    S('sering', 0, 'Karena') - 0.7, S('sering', 0, 'Karena') - 0.1, S('sering', 1), S('sering', 1, 'Server') - 0.1, S('sering', 1, 'Celah') - 0.1, ...n(4, (i) => S('sering', 2) + i * 0.22), S('sering', 2, 'penyebabnya') - 0.1, S('sering', 3), S('sering', 3, 'bagian') - 0.1, S('sering', 3, 'bukan') - 0.1,
    S('bocor', 0) + 0.3, S('bocor', 0, 'Begitu') - 0.1, S('bocor', 1), S('bocor', 1) + 0.35, S('bocor', 2), S('bocor', 3), S('bocor', 3) + 0.9, S('bocor', 3, 'Rumah yang belum') - 0.1,
    S('balapan', 0, 'atau') - 0.1, S('balapan', 1), S('balapan', 2, 'lebih') - 0.1, S('balapan', 3, '12') - 0.1, S('balapan', 3, '12') + 0.9, S('balapan', 3, 'Jadi') - 0.1,
    S('wannacry', 0, 'Maret') - 0.1, S('wannacry', 0, 'tambalan') - 0.1, S('wannacry', 1), S('wannacry', 1, 'WannaCry') - 0.1, ...n(12, (i) => S('wannacry', 2) + 0.3 + i * 0.16), S('wannacry', 3), S('wannacry', 3, 'membatalkan') - 0.1, S('wannacry', 4), S('wannacry', 4) + 0.2, S('wannacry', 4, 'tambalannya') - 0.1, S('wannacry', 4, 'dua') - 0.1,
    S('tunda', 0, 'Kadang') - 0.1, S('tunda', 1), S('tunda', 1, 'menunggu') - 0.1, S('tunda', 2), S('tunda', 2, 'menyebut') - 0.1, S('tunda', 2, 'jangan') - 0.1, S('tunda', 3), ...n(5, (i) => S('tunda', 3, 'cadangkan') - 0.1 + i * 0.47),
    ...n(4, (i) => S('cara', i)), S('cara', 0, 'nyalakan') + 0.1, S('cara', 0, 'di-cas') - 0.1, S('cara', 0, 'WiFi') - 0.2, ...['Sistem', 'browser', 'aplikasi'].map((q) => S('cara', 1, q) - 0.1), S('cara', 2, 'Pop-up') - 0.1, S('cara', 2, 'jebakan') - 0.2, S('cara', 3, 'jangan') - 0.5, S('cara', 3, 'jangan') + 0.4,
    S('penutup', 0, 'tukang') + 0.9, S('penutup', 1), ...n(5, (i) => S('penutup', 2) + 0.35 * (i + 1)), S('penutup', 2, 'Ada') - 0.1]);
  wus([S('pembuka', 1), S('pembuka', 2), ...['isi', 'sering', 'bocor', 'balapan', 'wannacry', 'tunda', 'cara', 'penutup'].flatMap((b) => [1, 2, 3].map((i) => S(b, i))), S('wannacry', 4), S('wannacry', 1, 'muncul') - 0.1]);
  tetes(S('isi', 2, 'keran'), 5); langkah(S('isi', 0, 'Update') - 0.1, 6); langkah(S('bocor', 0, 'maling') - 0.1, 5); langkah(S('bocor', 3, 'titik') - 0.1, 6); langkah(S('balapan', 0) + 0.2, 42); langkah(S('penutup', 0, 'tukang') - 0.1, 6); langkah(S('penutup', 1, 'pintu') - 0.1, 6);
  [S('pembuka', 0, 'Perasaan') + 0.1, S('isi', 3, 'pintu') + 0.2, S('sering', 1, 'Celah') + 0.1, S('bocor', 0, 'maling') + 0.6, S('bocor', 3, 'titik') + 0.8, S('wannacry', 1, 'mengunci'), S('wannacry', 3, 'membatalkan') + 0.2, S('tunda', 0, 'Kadang') + 0.2, S('cara', 2, 'jebakan'), S('penutup', 1, 'pintu') + 0.8].forEach(murung);
  [S('isi', 2, 'dibetulkan'), S('isi', 1, 'cat'), S('bocor', 3) + 1.1, S('tunda', 2, 'jangan') + 0.4, S('cara', 0, 'nyalakan') + 0.3, S('penutup', 0, 'tukang') + 1.1].forEach((t) => riang(t, [79, 84]));
  riang(E('isi', 3) + 0.2, [76, 79, 84]); riang(E('pembuka', 2) + 0.15, [72, 76, 79, 84]); riang(E('penutup', 3) + 0.25, [72, 76, 79, 84]);
}
