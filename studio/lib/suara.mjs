// Narasi per adegan: suara lokal (offline, gratis) atau ElevenLabs. Hasil: assets/suara.wav + waktu.json.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { bagiKata, pecahKalimat } from './naskah.mjs';

const LAJU = 44100;
const MODEL = {
  nama: 'vits-piper-id_ID-news_tts-medium',
  sha256: '634b0169fe41c368e9fafe128f30647f9e0301e852ce503cd78146db524f1f12',
};
const URL_MODEL = `https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/${MODEL.nama}.tar.bz2`;

export function siapkanModel(akar, log = console.log) {
  const rak = path.join(akar, '.model');
  const dir = path.join(rak, MODEL.nama);
  if (fs.existsSync(path.join(dir, 'tokens.txt'))) return dir;
  fs.mkdirSync(rak, { recursive: true });
  const arsip = path.join(rak, 'model.tar.bz2');
  log('Mengunduh model suara bahasa Indonesia (sekitar 67 MB, sekali saja)...');
  execFileSync('curl', ['-fsSL', '--retry', '3', '-o', arsip, URL_MODEL], { stdio: 'inherit' });
  const sidik = createHash('sha256').update(fs.readFileSync(arsip)).digest('hex');
  if (sidik !== MODEL.sha256) {
    fs.rmSync(arsip);
    throw Error('Model suara yang diunduh tidak cocok dengan sidik yang dikunci, jadi tidak dipakai.');
  }
  execFileSync('tar', ['-xjf', 'model.tar.bz2'], { cwd: rak, stdio: 'inherit' });
  fs.rmSync(arsip);
  return dir;
}

const kePcm = (masukan, opsi = []) => {
  const b = execFileSync('ffmpeg', ['-v', 'error', ...opsi, '-i', 'pipe:0', '-ac', '1', '-ar', String(LAJU), '-f', 's16le', 'pipe:1'], { input: masukan, maxBuffer: 1 << 30 });
  return new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};

async function mesinLokal(akar, suara) {
  const { default: sherpa } = await import('sherpa-onnx-node');
  const d = siapkanModel(akar);
  const tts = new sherpa.OfflineTts({
    model: {
      vits: { model: path.join(d, 'id_ID-news_tts-medium.onnx'), tokens: path.join(d, 'tokens.txt'), dataDir: path.join(d, 'espeak-ng-data') },
      numThreads: 2,
      provider: 'cpu',
    },
    maxNumSentences: 1,
  });
  return (ucapan) => {
    const bagian = [];
    const kata = [];
    let t = 0;
    for (const kalimat of pecahKalimat(ucapan)) {
      const a = tts.generate({ text: kalimat, sid: 0, speed: suara.kecepatan ?? 1 });
      const f32 = Buffer.from(a.samples.buffer, a.samples.byteOffset, a.samples.byteLength);
      const pcm = kePcm(f32, ['-f', 'f32le', '-ar', String(a.sampleRate), '-ac', '1']);
      const jeda = new Int16Array(Math.round(LAJU * 0.22));
      kata.push(...bagiKata(kalimat, t, pcm.length / LAJU));
      bagian.push(pcm, jeda);
      t += (pcm.length + jeda.length) / LAJU;
    }
    return { pcm: gabung(bagian), kata };
  };
}

export function kataDariHuruf({ characters: h, character_start_times_seconds: a, character_end_times_seconds: z }) {
  const kata = [];
  let k = null;
  h.forEach((c, i) => {
    if (/\s/.test(c)) return void (k = null);
    if (!k) kata.push((k = { teks: '', mulai: a[i], selesai: z[i] }));
    k.teks += c;
    k.selesai = z[i];
  });
  return kata;
}

function mesinElevenLabs(suara) {
  const id = suara.id ?? process.env.ELEVENLABS_VOICE_ID;
  if (!id) throw Error('ElevenLabs butuh id suara: isi "suara.id" di naskah.json atau variabel ELEVENLABS_VOICE_ID.');
  const asal = process.env.ELEVENLABS_BASE_URL ?? 'https://api.elevenlabs.io';
  const kunci = process.env.ELEVENLABS_API_KEY;
  return (ucapan) => {
    const isi = JSON.stringify({ text: ucapan, model_id: suara.model ?? 'eleven_multilingual_v2' });
    // Kunci dikirim lewat stdin agar tidak terlihat di daftar proses.
    // Tanpa kunci, permintaan tetap dikirim: sebagian lingkungan menyisipkannya lewat proxy.
    const konfig = ['header = "Content-Type: application/json"', kunci && `header = "xi-api-key: ${kunci}"`, `data = ${JSON.stringify(isi)}`].filter(Boolean).join('\n');
    let r;
    try {
      r = JSON.parse(execFileSync('curl', ['-sS', '--fail-with-body', '-m', '120', '-K', '-', `${asal}/v1/text-to-speech/${encodeURIComponent(id)}/with-timestamps?output_format=mp3_44100_128`], { input: konfig, maxBuffer: 1 << 30, encoding: 'utf8' }));
    } catch (e) {
      throw Error(`ElevenLabs gagal: ${String(e.stdout || e.stderr || e.message).slice(0, 300)}`);
    }
    return { pcm: kePcm(Buffer.from(r.audio_base64, 'base64')), kata: kataDariHuruf(r.alignment) };
  };
}

function gabung(bagian) {
  const hasil = new Int16Array(bagian.reduce((n, b) => n + b.length, 0));
  let o = 0;
  for (const b of bagian) {
    hasil.set(b, o);
    o += b.length;
  }
  return hasil;
}

export async function buatSuara(akar, dir, n, log = console.log) {
  const suara = n.suara ?? {};
  const mesin = suara.mesin ?? 'lokal';
  if (!['lokal', 'elevenlabs'].includes(mesin)) throw Error(`suara.mesin "${mesin}" tidak dikenal (pilihan: lokal, elevenlabs)`);
  const perlu = n.adegan.some((a) => a.ucapan);
  const ucapkan = !perlu ? null : mesin === 'lokal' ? await mesinLokal(akar, suara) : mesinElevenLabs(suara);
  const bagian = [];
  const adegan = [];
  let sampel = 0;
  const tambah = (pcm) => {
    bagian.push(pcm);
    sampel += pcm.length;
  };
  for (const [i, a] of n.adegan.entries()) {
    const mulai = sampel / LAJU;
    let kata = [];
    if (a.ucapan) {
      tambah(new Int16Array(Math.round(LAJU * 0.3))); // ruang untuk transisi masuk
      const o = sampel / LAJU;
      const h = await ucapkan(a.ucapan);
      kata = h.kata.map((k) => ({ teks: k.teks, mulai: +(k.mulai + o).toFixed(3), selesai: +(k.selesai + o).toFixed(3) }));
      tambah(h.pcm);
    }
    const ekor = i === n.adegan.length - 1 ? 1.6 : 0.15;
    const kurang = Math.max(a.durasi ?? 0, sampel / LAJU - mulai + ekor) - (sampel / LAJU - mulai);
    tambah(new Int16Array(Math.round(LAJU * Math.max(0, kurang))));
    adegan.push({ mulai: +mulai.toFixed(3), selesai: +(sampel / LAJU).toFixed(3), kata });
    log(`adegan ${i + 1}: ${(sampel / LAJU - mulai).toFixed(1)} detik`);
  }
  const aset = path.join(dir, 'assets');
  fs.mkdirSync(aset, { recursive: true });
  const pcm = gabung(bagian);
  const berkas = path.join(aset, 'suara.wav');
  if (perlu)
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 's16le', '-ar', String(LAJU), '-ac', '1', '-i', 'pipe:0', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', String(LAJU), berkas], { input: Buffer.from(pcm.buffer) });
  else fs.rmSync(berkas, { force: true });
  const waktu = { sidik: sidikUcapan(n), mesin, bersuara: perlu, total: +(sampel / LAJU).toFixed(3), adegan };
  fs.writeFileSync(path.join(dir, 'waktu.json'), JSON.stringify(waktu, null, 1) + '\n');
  return waktu;
}

export const sidikUcapan = (n) =>
  createHash('sha256').update(JSON.stringify([n.suara ?? {}, n.adegan.map((a) => [a.ucapan ?? '', a.durasi ?? 0])])).digest('hex').slice(0, 16);
