#!/usr/bin/env node
// Studio video: naskah.json -> suara -> index.html -> MP4.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { UKURAN, bacaNaskah } from './lib/naskah.mjs';
import { bacaSumber, namaSkill, pasangSkill } from './lib/skill.mjs';
import { buatSuara, siapkanModel, sidikUcapan } from './lib/suara.mjs';
import { susun } from './lib/susun.mjs';

const AKAR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BANTUAN = `Studio video

  npm run studio -- siap [paket...]        pasang skill dan model suara, lalu periksa komputer
  npm run studio -- skill [paket...]       pasang skill saja; tanpa paket: tampilkan daftarnya
  npm run studio -- baru <nama> [9:16]     buat proyek/<nama> dengan naskah contoh (9:16 atau 16:9)
  npm run studio -- buat <nama>            suara + susun + periksa + lihat, tanpa render
  npm run studio -- suara <nama>           buat ulang narasi
  npm run studio -- susun <nama> [--timpa] buat index.html dari naskah
  npm run studio -- periksa <nama>         cek tata letak, kontras, dan area aman
  npm run studio -- lihat <nama> [detik,…] ambil gambar cuplikan ke proyek/<nama>/cuplikan
  npm run studio -- pratinjau <nama>       buka editor pratinjau di browser
  npm run studio -- render <nama> [--draf] hasilkan proyek/<nama>/<nama>.mp4
`;

const lingkungan = { ...process.env, DO_NOT_TRACK: '1', HYPERFRAMES_NO_TELEMETRY: '1' };
const jalankan = (perintah, argumen, opsi = {}) => {
  const r = spawnSync(perintah, argumen, { stdio: 'inherit', env: lingkungan, ...opsi });
  if (r.error) throw r.error;
  return r.status;
};
const hf = (dir, ...a) => jalankan(process.execPath, [path.join(AKAR, 'node_modules/hyperframes/bin/hyperframes.mjs'), ...a], { cwd: dir });

function proyek(nama) {
  if (!nama) throw Error('Sebutkan nama proyeknya.');
  if (!/^[a-z0-9][a-z0-9-]*$/.test(nama)) throw Error('Nama proyek hanya boleh huruf kecil, angka, dan tanda hubung.');
  return path.join(AKAR, 'proyek', nama);
}
function waktuProyek(dir, n) {
  const f = path.join(dir, 'waktu.json');
  const w = fs.existsSync(f) && JSON.parse(fs.readFileSync(f, 'utf8'));
  if (!w || w.sidik !== sidikUcapan(n) || (w.bersuara && !fs.existsSync(path.join(dir, 'assets/suara.wav')))) return null;
  return w;
}
const pastikanSuara = async (dir, n) => waktuProyek(dir, n) ?? buatSuara(AKAR, dir, n);

const perintah = {
  siap(paket) {
    pasangSkill(AKAR, paket.length ? paket : ['inti']);
    siapkanModel(AKAR);
    return hf(AKAR, 'doctor');
  },
  skill(paket) {
    if (paket.length) return void pasangSkill(AKAR, paket);
    const d = bacaSumber(AKAR);
    for (const [p, ket] of Object.entries(d.paket)) {
      const isi = d.sumber.flatMap((s) => s.skill.filter((k) => k.paket === p).map(namaSkill));
      console.log(`\n${p}: ${ket}\n  ${isi.join(', ')}`);
    }
  },
  baru([nama, format = '9:16']) {
    const dir = proyek(nama);
    if (!UKURAN[format]) throw Error(`Format harus salah satu dari ${Object.keys(UKURAN).join(', ')}`);
    if (fs.existsSync(dir)) throw Error(`proyek/${nama} sudah ada.`);
    const n = JSON.parse(fs.readFileSync(path.join(AKAR, 'studio/naskah-contoh.json'), 'utf8'));
    fs.mkdirSync(path.join(dir, 'assets'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'naskah.json'), JSON.stringify({ ...n, format }, null, 2) + '\n');
    console.log(`Dibuat: proyek/${nama}/naskah.json`);
  },
  async suara([nama]) {
    const dir = proyek(nama);
    await buatSuara(AKAR, dir, bacaNaskah(dir));
  },
  async susun([nama], bendera) {
    const dir = proyek(nama);
    const n = bacaNaskah(dir);
    susun(AKAR, dir, n, await pastikanSuara(dir, n), { timpa: bendera.has('--timpa') });
    console.log(`Dibuat: proyek/${nama}/index.html`);
  },
  periksa: ([nama]) => hf(proyek(nama), 'check'),
  lihat([nama, detik]) {
    const dir = proyek(nama);
    let saat = detik;
    if (!saat) {
      const w = JSON.parse(fs.readFileSync(path.join(dir, 'waktu.json'), 'utf8'));
      saat = [0, ...w.adegan.map((a) => +(a.mulai + (a.selesai - a.mulai) * 0.85).toFixed(2))].join(',');
    }
    return hf(dir, 'snapshot', '--at', saat, '--output', 'cuplikan');
  },
  async buat(argumen, bendera) {
    await perintah.susun(argumen, bendera);
    const hasil = perintah.periksa(argumen); // cuplikan tetap diambil agar masalahnya bisa dilihat
    return perintah.lihat([argumen[0]]) || hasil;
  },
  pratinjau: ([nama]) => hf(proyek(nama), 'preview'),
  render([nama], bendera) {
    const dir = proyek(nama);
    const n = bacaNaskah(dir);
    if (!fs.existsSync(path.join(dir, 'index.html'))) throw Error(`Jalankan dulu: npm run studio -- buat ${nama}`);
    if (!waktuProyek(dir, n)) throw Error(`Ucapan di naskah berubah sejak suara terakhir dibuat. Jalankan dulu: npm run studio -- buat ${nama}`);
    return hf(dir, 'render', '--quality', bendera.has('--draf') ? 'draft' : 'looks', '-o', `${nama}.mp4`);
  },
};

const semua = process.argv.slice(2);
const bendera = new Set(semua.filter((a) => a.startsWith('--')));
const [nama, ...argumen] = semua.filter((a) => !a.startsWith('--'));
if (!nama || !Object.hasOwn(perintah, nama)) {
  console.log(BANTUAN);
  process.exit(nama ? 1 : 0);
}
try {
  process.exitCode = (await perintah[nama](argumen, bendera)) ?? 0;
} catch (e) {
  console.error(`Gagal: ${e.message}`);
  process.exitCode = 1;
}
