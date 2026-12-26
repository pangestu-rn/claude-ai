// Musik latar dan efek suara yang disintesis sendiri (bebas hak cipta), dicampur dengan narasi.
// Hasil: assets/suara.wav
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const EFEK = path.resolve(DIR, '../../studio/efek');
const LAJU = 44100;
const { total, bab } = JSON.parse(fs.readFileSync(path.join(DIR, 'waktu.json'), 'utf8'));
const N = Math.round(total * LAJU);
const baca = (f) => { const b = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', String(LAJU), '-f', 'f32le', '-'], { maxBuffer: 1 << 30 }); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const nada = (m) => 440 * 2 ** ((m - 69) / 12);
const musik = [new Float32Array(N), new Float32Array(N)];
const efek = new Float32Array(N);
let benih = 7;
const derau = () => ((benih = (benih * 16807) % 2147483647) / 1073741823.5 - 1);

/** Nada petik ala marimba: nada dasar dan harmonik yang cepat hilang. */
function petik(ch, t, m, keras, lama = 0.9, pan = 0) {
  const f = nada(m), a = Math.round(t * LAJU), n = Math.round(lama * 3 * LAJU);
  for (let i = 0; i < n && a + i < N; i++) {
    const s = i / LAJU, e = Math.min(1, s / 0.004) * Math.exp(-s / (lama * 0.42));
    const v = keras * e * (Math.sin(2 * Math.PI * f * s) + 0.28 * Math.exp(-s * 9) * Math.sin(2 * Math.PI * f * 3.93 * s) + 0.12 * Math.sin(4 * Math.PI * f * s));
    if (ch) { ch[0][a + i] += v * (1 - pan * 0.5); ch[1][a + i] += v * (1 + pan * 0.5); } else efek[a + i] += v;
  }
}
function alas(t, nadaNada, lama, keras) {
  const a = Math.round(t * LAJU), n = Math.round((lama + 0.6) * LAJU);
  for (const [j, m] of nadaNada.entries()) {
    const f = nada(m);
    for (let i = 0; i < n && a + i < N; i++) {
      const s = i / LAJU, e = Math.min(1, s / 0.5) * Math.min(1, (lama + 0.6 - s) / 0.6);
      musik[0][a + i] += keras * e * (Math.sin(2 * Math.PI * f * 0.998 * s + j) + 0.25 * Math.sin(4 * Math.PI * f * s));
      musik[1][a + i] += keras * e * (Math.sin(2 * Math.PI * f * 1.002 * s + j) + 0.25 * Math.sin(4 * Math.PI * f * s));
    }
  }
}
const KET = 60 / 98, BAR = KET * 4;
const AKOR = [[53, 57, 60, 64], [57, 60, 64, 67], [50, 57, 60, 65], [58, 62, 65, 69]];
const POLA = [0, 2, 1, 3, 2, 1, 3, 2];
for (let b = 0; b * BAR < total - 1; b++) {
  const t = b * BAR, ak = AKOR[b % 4], isi = Math.floor(b / 4) % 4;
  alas(t, ak, BAR, 0.035);
  for (const [k, g] of [[0, 1], [1.5, 0.6], [2.5, 0.8]]) petik(musik, t + k * KET, ak[0] - 12, 0.2 * g, 0.7);
  POLA.forEach((p, i) => { if (isi === 3 && i % 2) return; petik(musik, t + (i * KET) / 2 + (i % 2 ? 0.018 : 0), ak[p] + 12, i % 4 ? 0.065 : 0.095, 0.55, i % 2 ? 0.6 : -0.6); });
  if (isi > 0) for (let i = 0; i < 8; i++) { const a = Math.round((t + (i * KET) / 2) * LAJU); let l = 0; for (let j = 0; j < 2600 && a + j < N; j++) { const d = derau(), v = (d - l) * Math.exp(-j / (i % 2 ? 700 : 350)) * 0.013; l = d; musik[0][a + j] += v; musik[1][a + j] += v; } }
}

// efek
const pop = baca(path.join(EFEK, 'pop.ogg')), wus = baca(path.join(EFEK, 'whoosh.ogg'));
const tempel = (s, t, k) => { const a = Math.round(t * LAJU); for (let i = 0; i < s.length && a + i < N; i++) if (a + i >= 0) efek[a + i] += s[i] * k; };
const puncak = (s) => s.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
const POP = 0.22 / puncak(pop), WUS = 0.2 / puncak(wus);
const B = Object.fromEntries(bab.map((b) => [b.id, b]));
const S = (id, i, frasa) => { const k = B[id].kalimat[i]; if (!frasa) return k.mulai; const p = k.teks.toLowerCase().indexOf(frasa.toLowerCase()); if (p < 0) throw Error(`${id} ${i} ${frasa}`); return k.kata[k.teks.slice(0, p).split(/\s+/).length - 1].mulai; };
bab.slice(1).forEach((b) => { tempel(wus, b.mulai - 0.42, WUS); tempel(pop, b.mulai + 0.2, POP); });
[S('pembuka', 0, 'ketuk'), S('pembuka', 0, 'halamannya'), S('ketuk', 2, 'diketuk'), S('ketuk', 2, 'diketuk') + 0.55, S('ketuk', 4) + 0.35, S('ketuk', 4) + 0.57, S('ketuk', 4) + 0.79, S('dns', 0) - 0.2, S('dns', 1, 'alamat'), S('dns', 2), S('dns', 3), S('dns', 4), S('dns', 5), S('jalan', 1, 'melompat'), S('https', 1) + 0.15, S('https', 1) + 0.7, S('https', 2), S('https', 5) + 0.3, S('https', 6), S('server', 2), ...[0, 1, 2, 3].map((i) => S('server', 2, 'mengambil') + 0.5 + i * 0.42), ...[0, 1, 2, 3, 4, 5].map((i) => S('rakit', 0) + 0.9 + i * 0.3), ...[0, 1, 2].map((i) => S('rakit', 2) + 0.15 + i * 0.22), S('rakit', 5, 'sentuhanmu') - 0.1,
  ...['Ketuk,', 'tanya', 'berangkat', 'kunci', 'server', 'lalu'].map((k) => S('penutup', 1, k) - 0.1), S('penutup', 4), S('penutup', 4, 'atau') + 0.3, S('penutup', 5)].forEach((t) => tempel(pop, t, POP));
[S('pembuka', 2) - 0.15, S('pembuka', 3) - 0.4, S('jalan', 3) + 0.5, S('jalan', 4), S('penutup', 2) - 0.2].forEach((t) => tempel(wus, t, WUS * 0.6));
const riang = (t, n, k = 0.13) => n.forEach((m, i) => petik(null, t + i * 0.085, m, k, 0.7));
riang(S('pembuka', 3) + (B.pembuka.kalimat[3].selesai - S('pembuka', 3)) + 0.2, [72, 76, 79, 84]);
riang(S('dns', 6, '203.0.113.10') + 0.8, [77, 81, 84]);
riang(S('https', 4, 'isi') - 0.2, [74, 81]);
riang(S('jalan', 4, 'satelit') + 0.35, [77, 81]);
riang(S('rakit', 6, 'dan'), [72, 77, 81, 84, 89]);
riang(B.penutup.kalimat[6].selesai + 0.25, [72, 77, 81, 84]);
[60, 56, 51].forEach((m, i) => petik(null, S('server', 4, 'bahkan') + 0.2 + i * 0.2, m, 0.22, 0.7));
for (let i = 0; i < 15; i++) petik(null, S('ketuk', 1, 'alamatnya') + (i / 15) * 1.7, 96 + (i % 3), 0.03, 0.06);

// Musik mengecil saat ada narasi.
const bicara = bab.flatMap((b) => b.kalimat).map((k) => [k.mulai - 0.15, k.selesai + 0.15]);
let g = 1, j = 0;
const narasi = baca(path.join(DIR, 'assets/narasi.wav'));
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) {
  const t = i / LAJU;
  while (j < bicara.length && t > bicara[j][1]) j++;
  g += ((j < bicara.length && t >= bicara[j][0] ? 0.42 : 1) - g) * 0.00006;
  const tepi = Math.min(1, t / 0.4) * Math.min(1, (total - t) / 2.2), n = narasi[i] ?? 0;
  for (const c of [0, 1]) out[i * 2 + c] = n + (musik[c][i] * g * 0.5 + efek[i] * 0.75) * tepi;
}
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'f32le', '-ar', String(LAJU), '-ac', '2', '-i', 'pipe:0', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', path.join(DIR, 'assets/suara.wav')], { input: Buffer.from(out.buffer) });
console.log('Dibuat: assets/suara.wav');
