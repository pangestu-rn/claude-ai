#!/usr/bin/env node
// node render.mjs                     -> <nama folder>.mp4 (butuh assets/suara.wav dari suara.mjs dan musik.mjs)
// node render.mjs --cuplik 3,20.5,40  -> cuplikan/<detik>.jpg
// node render.mjs --sampul            -> sampul.jpg (gambar sampul YouTube)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import puppeteer from 'puppeteer-core';

const DIR = process.cwd(); // folder episode; alat ini dipakai bersama oleh semua episode
const ALAT = path.dirname(fileURLToPath(import.meta.url));
if (!fs.existsSync(path.join(DIR, 'naskah.json'))) throw Error('Jalankan dari folder episode yang berisi naskah.json.');
const HASIL = `${path.basename(DIR)}.mp4`;
const FPS = 30;
const arg = (n) => { const i = process.argv.indexOf(n); return i < 0 ? null : process.argv[i + 1]; };
const chrome = process.env.CHROME ?? ['/opt/pw-browsers/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((f) => fs.existsSync(f));
if (!chrome) throw Error('Chrome tidak ditemukan. Isi variabel CHROME dengan lokasinya.');

const js = (await build({ entryPoints: [path.join(ALAT, 'utama.js')], bundle: true, alias: { 'adegan-episode': path.join(DIR, 'adegan.js') }, write: false, format: 'iife', minify: true })).outputFiles[0].text;
const fontDir = path.join(path.dirname(createRequire(import.meta.url).resolve('@fontsource/figtree/package.json')), 'files');
const css = [700, 800, 900].map((w) => `@font-face{font-family:Figtree;font-weight:${w};src:url(/font/figtree-latin-${w}-normal.woff2)}`).join('');
const srv = http.createServer((q, r) => {
  if (q.url === '/') return r.setHeader('content-type', 'text/html'), r.end(`<!doctype html><meta charset=utf8><style>body{margin:0}${css}</style><body><script src=/a.js></script>`);
  if (q.url === '/favicon.ico') return (r.statusCode = 204), r.end();
  if (q.url === '/a.js') return r.setHeader('content-type', 'text/javascript; charset=utf-8'), r.end(js);
  const f = q.url.startsWith('/font/') ? path.join(fontDir, path.basename(q.url)) : { '/waktu.json': path.join(DIR, 'waktu.json'), '/assets/kuat.json': path.join(DIR, 'assets/kuat.json') }[q.url];
  if (!f || !fs.existsSync(f)) return (r.statusCode = 404), r.end();
  r.end(fs.readFileSync(f));
}).listen(0, '127.0.0.1');
await new Promise((r) => srv.once('listening', r));
const alamat = `http://127.0.0.1:${srv.address().port}/`;

async function buka() {
  const b = await puppeteer.launch({ executablePath: chrome, headless: true, protocolTimeout: 600000, args: ['--no-sandbox', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--force-color-profile=srgb'] });
  const p = await b.newPage();
  p.on('pageerror', (e) => console.error('halaman:', e.message));
  p.on('console', (m) => m.type() === 'error' && console.error('halaman:', m.text()));
  await p.goto(alamat);
  const total = await p.evaluate(() => window.siap());
  return { b, p, total, foto: async (t, q) => Buffer.from((await p.evaluate((a, k) => window.jpeg(a, k), t, q)).slice(23), 'base64') };
}

const cuplik = arg('--cuplik');
if (process.argv.includes('--sampul')) {
  const { b, p } = await buka();
  fs.writeFileSync(path.join(DIR, 'sampul.jpg'), Buffer.from((await p.evaluate(() => window.sampul())).slice(23), 'base64'));
  await b.close();
} else if (cuplik) {
  const { b, foto } = await buka();
  const out = path.join(DIR, 'cuplikan');
  fs.mkdirSync(out, { recursive: true });
  for (const t of cuplik.split(',').map(Number)) {
    const a = Date.now();
    fs.writeFileSync(path.join(out, `${t.toFixed(2).padStart(6, '0')}.jpg`), await foto(t, 0.9));
    console.log(t, Date.now() - a, 'ms');
  }
  await b.close();
} else {
  // Beberapa browser mengerjakan potongan 5 detik secara paralel; potongan yang sudah ada dilewati.
  const kerja = Number(arg('--proses') ?? 3), SEG = 150;
  const tmp = path.join(DIR, 'renders');
  fs.mkdirSync(tmp, { recursive: true });
  const total = Math.round(JSON.parse(fs.readFileSync(path.join(DIR, 'waktu.json'), 'utf8')).total * FPS);
  const seg = Array.from({ length: Math.ceil(total / SEG) }, (_, i) => i);
  const nama = (i) => path.join(tmp, `${String(i).padStart(3, '0')}.mp4`);
  const antre = seg.filter((i) => !fs.existsSync(nama(i)));
  const awal = Date.now();
  let beres = 0;
  await Promise.all(Array.from({ length: Math.min(kerja, antre.length) }, async () => {
    const { b, foto } = await buka();
    for (let i; (i = antre.shift()) !== undefined; ) {
      const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'fast', '-crf', '17', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-f', 'mp4', nama(i) + '.tmp'], { stdio: ['pipe', 'inherit', 'inherit'] });
      const tutup = new Promise((r, x) => ff.on('close', (k) => (k ? x(Error(`ffmpeg ${k}`)) : r())));
      for (let f = i * SEG; f < Math.min(total, (i + 1) * SEG); f++) if (!ff.stdin.write(await foto(f / FPS, 0.95))) await new Promise((r) => ff.stdin.once('drain', r));
      ff.stdin.end();
      await tutup;
      fs.renameSync(nama(i) + '.tmp', nama(i));
      console.log(`${++beres} potongan, ${((Date.now() - awal) / 1000).toFixed(0)} detik`);
    }
    await b.close();
  }));
  fs.writeFileSync(path.join(tmp, 'daftar.txt'), seg.map((i) => `file '${nama(i).replaceAll('\\', '/')}'`).join('\n'));
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'daftar.txt'), '-i', path.join(DIR, 'assets/suara.wav'), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-shortest', path.join(DIR, HASIL)], { stdio: 'inherit' });
  await new Promise((r, x) => ff.on('close', (k) => (k ? x(Error(`ffmpeg ${k}`)) : r())));
  console.log(`Selesai: ${HASIL}`);
}
srv.close();
