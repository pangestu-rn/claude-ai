#!/usr/bin/env node
// node render.mjs          -> banner.jpg (2560 x 1440, siap unggah ke YouTube)
// node render.mjs --profil -> profil.png (1024 x 1024)
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import puppeteer from 'puppeteer-core';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const chrome = process.env.CHROME ?? ['/opt/pw-browsers/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((f) => fs.existsSync(f));
if (!chrome) throw Error('Chrome tidak ditemukan. Isi variabel CHROME dengan lokasinya.');
const js = (await build({ entryPoints: [path.join(DIR, 'banner.js')], bundle: true, write: false, format: 'iife' })).outputFiles[0].text;
const font = path.join(path.dirname(createRequire(import.meta.url).resolve('@fontsource/figtree/package.json')), 'files');
const css = [800, 900].map((w) => `@font-face{font-family:Figtree;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(font, `figtree-latin-${w}-normal.woff2`), 'base64')})}`).join('');
const b = await puppeteer.launch({ executablePath: chrome, headless: true, protocolTimeout: 600000, args: ['--no-sandbox', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--force-color-profile=srgb'] });
try {
  const p = await b.newPage();
  p.on('pageerror', (e) => console.error('halaman:', e.message));
  await p.setContent(`<!doctype html><meta charset=utf8><style>${css}</style><body>`);
  await p.addScriptTag({ content: js });
  const jenis = process.argv.includes('--profil') ? 'profil' : 'banner';
  fs.writeFileSync(path.join(DIR, jenis === 'profil' ? 'profil.png' : 'banner.jpg'), Buffer.from((await p.evaluate((j) => window[j](), jenis)).split(',')[1], 'base64'));
} finally { await b.close(); }
