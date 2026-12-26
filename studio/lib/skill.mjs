// Memasang skill pihak ketiga dari sumber-skill.json pada commit yang dikunci.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export const bacaSumber = (akar) =>
  JSON.parse(fs.readFileSync(path.join(akar, 'studio/sumber-skill.json'), 'utf8'));

export function pilihSkill(data, paket) {
  const asing = paket.filter((p) => p !== 'semua' && !(p in data.paket));
  if (asing.length) throw Error(`Paket tidak dikenal: ${asing.join(', ')}. Pilihan: ${Object.keys(data.paket).join(', ')}, semua`);
  const semua = paket.includes('semua');
  return data.sumber
    .map((s) => ({ ...s, skill: s.skill.filter((k) => semua || paket.includes(k.paket)) }))
    .filter((s) => s.skill.length);
}

export const namaSkill = (k) => k.sebagai ?? path.posix.basename(k.dari);

const git = (cwd, ...a) => execFileSync('git', a, { cwd, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' }).trim();

function ambil(sumber, tujuan) {
  if (fs.existsSync(path.join(tujuan, '.git'))) {
    try {
      if (git(tujuan, 'rev-parse', 'HEAD') === sumber.commit) return false;
    } catch { /* unduhan sebelumnya terputus: lanjutkan di bawah */ }
  } else {
    fs.mkdirSync(tujuan, { recursive: true });
    git(tujuan, 'init', '-q');
    git(tujuan, 'remote', 'add', 'origin', `https://github.com/${sumber.repo}.git`);
  }
  git(tujuan, 'sparse-checkout', 'set', ...sumber.ambil);
  git(tujuan, 'fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', sumber.commit);
  git(tujuan, 'checkout', '-q', sumber.commit);
  return true;
}

export function pasangSkill(akar, paket, log = console.log) {
  const rakSkill = path.join(akar, '.claude/skills');
  fs.mkdirSync(rakSkill, { recursive: true });
  const gagal = [];
  for (const s of pilihSkill(bacaSumber(akar), paket)) {
    const klon = path.join(akar, '.sumber', s.repo.replace('/', '__'));
    try {
      log(`${ambil(s, klon) ? 'diunduh' : 'sudah ada'}  ${s.repo} (${s.lisensi})`);
    } catch (e) {
      gagal.push(s.repo);
      log(`GAGAL     ${s.repo}: ${String(e.stderr || e.message).trim().split('\n').at(-1)}`);
      continue;
    }
    for (const k of s.skill) {
      const asal = path.join(klon, k.dari);
      const tautan = path.join(rakSkill, namaSkill(k));
      const info = fs.lstatSync(tautan, { throwIfNoEntry: false });
      if (info && !info.isSymbolicLink()) {
        log(`          lewati ${namaSkill(k)}: sudah ada folder dengan nama itu`);
        continue;
      }
      if (info) fs.unlinkSync(tautan);
      // Windows memakai junction, yang butuh alamat lengkap dan tidak butuh hak admin.
      if (process.platform === 'win32') fs.symlinkSync(asal, tautan, 'junction');
      else fs.symlinkSync(path.relative(rakSkill, asal), tautan);
      log(`          /${namaSkill(k)}`);
    }
  }
  if (gagal.length) throw Error(`Tidak terpasang: ${gagal.join(', ')}. Jalankan lagi perintah yang sama untuk mencoba ulang.`);
}
