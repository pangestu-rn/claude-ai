// Narasi (Supertonic 3, berjalan lokal) per kalimat.
// Hasil: assets/narasi.wav, assets/kuat.json, waktu.json
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sherpa from 'sherpa-onnx-node';

const DIR = process.cwd(); // folder episode; alat ini dipakai bersama oleh semua episode
const ALAT = path.dirname(fileURLToPath(import.meta.url));
if (!fs.existsSync(path.join(DIR, 'naskah.json'))) throw Error('Jalankan dari folder episode yang berisi naskah.json.');
const RAK = path.resolve(ALAT, '../../.model');
const MODEL = {
  nama: 'sherpa-onnx-supertonic-3-tts-int8-2026-05-11',
  sha256: '82fa96f91c4ef8abaae3a14a3f4153facf88bed821d1f7331cec2700f432c427',
};
const LAJU = 44100;

function siapkanModel() {
  const d = path.join(RAK, MODEL.nama);
  if (fs.existsSync(path.join(d, 'voice.bin'))) return d;
  fs.mkdirSync(RAK, { recursive: true });
  const arsip = path.join(RAK, 'supertonic.tar.bz2');
  console.log('Mengunduh model suara Supertonic 3 (sekitar 100 MB, sekali saja)...');
  execFileSync('curl', ['-fsSL', '--retry', '3', '-o', arsip, `https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/${MODEL.nama}.tar.bz2`], { stdio: 'inherit' });
  const sidik = createHash('sha256').update(fs.readFileSync(arsip)).digest('hex');
  if (sidik !== MODEL.sha256) {
    fs.rmSync(arsip);
    throw Error('Model suara yang diunduh tidak cocok dengan sidik yang dikunci.');
  }
  execFileSync('tar', ['-xjf', 'supertonic.tar.bz2'], { cwd: RAK });
  fs.rmSync(arsip);
  return d;
}

const n = JSON.parse(fs.readFileSync(path.join(DIR, 'naskah.json'), 'utf8'));
const kunciEja = Object.keys(n.eja).sort((a, b) => b.length - a.length);
const polaEja = new RegExp(kunciEja.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
const eja = (t) => t.replace(polaEja, (k) => n.eja[k]);

let tts;
function mesin() {
  if (tts) return tts;
  const d = siapkanModel();
  const b = (f) => path.join(d, f);
  return (tts = new sherpa.OfflineTts({
    model: {
      supertonic: {
        durationPredictor: b('duration_predictor.int8.onnx'), textEncoder: b('text_encoder.int8.onnx'),
        vectorEstimator: b('vector_estimator.int8.onnx'), vocoder: b('vocoder.int8.onnx'),
        ttsJson: b('tts.json'), unicodeIndexer: b('unicode_indexer.bin'), voiceStyle: b('voice.bin'),
      },
      numThreads: 4,
    },
  }));
}

const CACHE = path.join(DIR, 'assets/kalimat');
fs.mkdirSync(CACHE, { recursive: true });
function ucapkan(teks) {
  const t = eja(teks);
  const f = path.join(CACHE, createHash('sha256').update(JSON.stringify([t, n.suara])).digest('hex').slice(0, 16) + '.f32');
  if (!fs.existsSync(f)) {
    const a = mesin().generate({ text: t, generationConfig: new sherpa.GenerationConfig({ sid: n.suara.sid, speed: n.suara.kecepatan, numSteps: n.suara.langkah, extra: { lang: 'id' } }) });
    if (a.sampleRate !== LAJU) throw Error(`Laju sampel tak terduga: ${a.sampleRate}`);
    let i = 0;
    let j = a.samples.length - 1;
    while (i < j && Math.abs(a.samples[i]) < 0.012) i++;
    while (j > i && Math.abs(a.samples[j]) < 0.008) j--;
    const s = a.samples.slice(Math.max(0, i - 900), Math.min(a.samples.length, j + 3500));
    for (let k = 0; k < 400; k++) { s[k] *= k / 400; s[s.length - 1 - k] *= k / 400; }
    fs.writeFileSync(f, Buffer.from(s.buffer, s.byteOffset, s.byteLength));
  }
  const b = fs.readFileSync(f);
  return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
}

// Waktu kata diperkirakan dari panjang ejaannya, di dalam kalimat yang durasinya terukur.
function bagiKata(teks, mulai, durasi) {
  const kata = teks.split(/\s+/);
  const bobot = kata.map((k) => eja(k).length + 1.5 + (/[,:;]$/.test(k) ? 4 : /[.?!]$/.test(k) ? 5 : 0));
  const total = bobot.reduce((a, b) => a + b, 0);
  let t = mulai;
  return kata.map((k, i) => {
    const m = t;
    t += (bobot[i] / total) * durasi;
    return { teks: k, mulai: +m.toFixed(3) };
  });
}

const potongan = [];
const bab = [];
let t = 0;
for (const [i, b] of n.bab.entries()) {
  const mulai = t;
  t += b.id === 'pembuka' ? 0.35 : 1.5; // ruang untuk kartu judul bab
  const kalimat = b.kalimat.map((teks, j) => {
    const s = ucapkan(teks);
    const k = { teks, mulai: +t.toFixed(3), selesai: +(t + s.length / LAJU).toFixed(3), kata: bagiKata(teks, t, s.length / LAJU) };
    potongan.push([Math.round(t * LAJU), s]);
    t = k.selesai + (b.jeda?.[j] ?? 0.32);
    return k;
  });
  t += b.id === 'pembuka' ? 3.4 : i === n.bab.length - 1 ? 5.5 : 0.7;
  bab.push({ id: b.id, judul: b.judul ?? '', mulai: +mulai.toFixed(3), selesai: +t.toFixed(3), kalimat });
}
const total = Math.ceil(t * 30) / 30;
bab.at(-1).selesai = total;
const pcm = new Float32Array(Math.round(total * LAJU));
for (const [o, s] of potongan) pcm.set(s, o);
fs.writeFileSync(path.join(DIR, 'waktu.json'), JSON.stringify({ total, bab }, null, 1) + '\n');
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'f32le', '-ar', String(LAJU), '-ac', '1', '-i', 'pipe:0', '-af', 'highpass=f=70,loudnorm=I=-16:TP=-2:LRA=9', '-ar', String(LAJU), path.join(DIR, 'assets/narasi.wav')], { input: Buffer.from(pcm.buffer) });
// Kekuatan suara per bingkai (30 per detik) untuk gerak mulut tokoh.
const kuat = Array.from({ length: Math.round(total * 30) }, (_, i) => {
  const a = Math.max(0, Math.round((i / 30 - 0.03) * LAJU)), z = Math.min(pcm.length, a + Math.round(LAJU * 0.06));
  let e = 0;
  for (let k = a; k < z; k++) e += pcm[k] ** 2;
  return Math.sqrt(e / Math.max(1, z - a));
});
const puncak = [...kuat].sort((a, b) => a - b)[Math.floor(kuat.length * 0.95)];
fs.writeFileSync(path.join(DIR, 'assets/kuat.json'), JSON.stringify(kuat.map((k) => +Math.min(1, (k / puncak) ** 0.8).toFixed(2))));
console.log(`Narasi ${total.toFixed(1)} detik`);
for (const b of bab) console.log(b.id.padEnd(8), b.mulai.toFixed(1), (b.selesai - b.mulai).toFixed(1));
