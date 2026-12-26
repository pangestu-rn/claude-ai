// Membaca dan memeriksa naskah.json.
import fs from 'node:fs';
import path from 'node:path';

export const UKURAN = { '9:16': [1080, 1920], '16:9': [1920, 1080] };
export const POSE = ['diam', 'tunjuk', 'angkat', 'pusing', 'pinggang', 'jelas'];
export const TEMA = ['gunting', 'malam', 'koran'];
const WAJIB = {
  judul: ['teks'],
  angka: ['nilai', 'label'],
  banding: ['kiri', 'kanan'],
  daftar: ['judul', 'butir'],
  media: ['berkas'],
  tutup: ['teks'],
};

export function periksaNaskah(n) {
  const salah = [];
  if (!UKURAN[n.format]) salah.push(`format harus salah satu dari ${Object.keys(UKURAN).join(', ')}`);
  if (n.tema && !TEMA.includes(n.tema)) salah.push(`tema harus salah satu dari ${TEMA.join(', ')}`);
  if (!Array.isArray(n.adegan) || !n.adegan.length) return [...salah, 'adegan masih kosong'];
  n.adegan.forEach((a, i) => {
    const di = `adegan ${i + 1}`;
    if (!WAJIB[a.jenis]) return salah.push(`${di}: jenis "${a.jenis}" tidak dikenal (pilihan: ${Object.keys(WAJIB).join(', ')})`);
    for (const f of WAJIB[a.jenis]) if (a[f] === undefined || a[f] === '') salah.push(`${di} (${a.jenis}): "${f}" belum diisi`);
    if (!a.ucapan && !(a.durasi > 0)) salah.push(`${di}: isi "ucapan", atau "durasi" dalam detik untuk adegan tanpa suara`);
    if (a.pose && !POSE.includes(a.pose)) salah.push(`${di}: pose "${a.pose}" tidak dikenal (pilihan: ${POSE.join(', ')})`);
    if (a.jenis === 'angka' && typeof a.nilai !== 'number') salah.push(`${di}: "nilai" harus angka tanpa tanda kutip`);
    if (a.jenis === 'banding')
      for (const s of ['kiri', 'kanan'])
        if (a[s] && (typeof a[s].nilai !== 'number' || a[s].nilai < 0 || !a[s].judul)) salah.push(`${di}: "${s}" butuh "judul" dan "nilai" berupa angka positif`);
    if (a.jenis === 'daftar' && a.butir && (!Array.isArray(a.butir) || a.butir.length > 4 || a.butir.some((b) => !b.teks)))
      salah.push(`${di}: "butir" berisi paling banyak 4 objek yang punya "teks"`);
    const frasa = [a.saat, a.kiri?.saat, a.kanan?.saat, ...(Array.isArray(a.butir) ? a.butir.map((b) => b.saat) : [])].filter(Boolean);
    for (const f of frasa) if (!rapikan(a.ucapan ?? '').includes(rapikan(f))) salah.push(`${di}: frasa saat "${f}" tidak ada di ucapan`);
  });
  return salah;
}

export const rapikan = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}%\s]/gu, '').replace(/\s+/g, ' ').trim();

export function bacaNaskah(dir) {
  const berkas = path.join(dir, 'naskah.json');
  if (!fs.existsSync(berkas)) throw Error(`Tidak ada naskah.json di ${dir}`);
  let n;
  try {
    n = JSON.parse(fs.readFileSync(berkas, 'utf8'));
  } catch (e) {
    throw Error(`naskah.json bukan JSON yang sah: ${e.message}`);
  }
  const salah = periksaNaskah(n);
  for (const [i, a] of (n.adegan ?? []).entries())
    if (a.jenis === 'media' && a.berkas && !fs.existsSync(path.join(dir, a.berkas))) salah.push(`adegan ${i + 1}: berkas ${a.berkas} tidak ditemukan`);
  if (n.musik && !fs.existsSync(path.join(dir, n.musik))) salah.push(`musik ${n.musik} tidak ditemukan`);
  if (salah.length) throw Error(`naskah.json perlu diperbaiki:\n- ${salah.join('\n- ')}`);
  return n;
}

// Potong di tanda baca yang diikuti spasi, supaya "1.000" tetap utuh.
export const pecahKalimat = (t) => t.trim().split(/(?<=[.!?…])\s+/).filter(Boolean);

// Bagi waktu satu kalimat ke tiap kata menurut panjangnya; tanda baca memberi jeda.
export function bagiKata(kalimat, mulai, durasi) {
  const kata = kalimat.split(/\s+/).filter(Boolean);
  const bobot = kata.map((k, i) => k.replace(/[^\p{L}\p{N}]/gu, '').length + 1.5 + (i < kata.length - 1 && /[,;:]$/.test(k) ? 4 : 0));
  const total = bobot.reduce((a, b) => a + b, 0);
  let t = mulai;
  return kata.map((teks, i) => {
    const awal = t;
    t += (bobot[i] / total) * durasi;
    return { teks, mulai: +awal.toFixed(3), selesai: +t.toFixed(3) };
  });
}

// Detik saat sebuah frasa diucapkan; tanpa frasa, nilai cadangan.
export function saatFrasa(kata, frasa, cadangan) {
  if (!frasa) return cadangan;
  const cari = rapikan(frasa).split(' ');
  const teks = kata.map((k) => rapikan(k.teks));
  for (let i = 0; i + cari.length <= teks.length; i++) if (cari.every((c, j) => teks[i + j] === c)) return kata[i].mulai;
  return cadangan;
}
