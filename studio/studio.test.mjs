import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { bagiKata, pecahKalimat, periksaNaskah, saatFrasa } from './lib/naskah.mjs';
import { bacaSumber, namaSkill, pilihSkill } from './lib/skill.mjs';
import { kataDariHuruf } from './lib/suara.mjs';
import { disunting, kelompokTakarir, kontras, susun, susunHtml } from './lib/susun.mjs';

const AKAR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contoh = () => JSON.parse(fs.readFileSync(path.join(AKAR, 'studio/naskah-contoh.json'), 'utf8'));
function waktuPalsu(n) {
  let t = 0;
  const adegan = n.adegan.map((a) => {
    const mulai = t;
    const kata = bagiKata(a.ucapan ?? '', t + 0.3, 4);
    t += 5;
    return { mulai, selesai: t, kata };
  });
  return { total: t, bersuara: true, adegan };
}

test('naskah contoh sah', () => assert.deepEqual(periksaNaskah(contoh()), []));

test('kesalahan naskah disebut per adegan', () => {
  const n = contoh();
  n.adegan[2].nilai = '10';
  n.adegan[4].butir[0].saat = 'tidak pernah diucapkan';
  n.adegan.push({ jenis: 'entah' });
  const s = periksaNaskah(n).join('\n');
  assert.match(s, /adegan 3: "nilai" harus angka/);
  assert.match(s, /adegan 5: frasa saat/);
  assert.match(s, /adegan 7: jenis "entah"/);
});

test('kalimat dipotong tanpa merusak angka', () =>
  assert.deepEqual(pecahKalimat('Harganya Rp1.500.000 saja. Mahal? Tidak!'), ['Harganya Rp1.500.000 saja.', 'Mahal?', 'Tidak!']));

test('waktu kata berurutan dan habis tepat di akhir kalimat', () => {
  const k = bagiKata('Satu, dua tiga.', 1, 2);
  assert.equal(k[0].mulai, 1);
  assert.equal(k.at(-1).selesai, 3);
  assert.equal(k[1].mulai, k[0].selesai);
  assert.equal(saatFrasa(k, 'dua tiga', 9), k[1].mulai);
  assert.equal(saatFrasa(k, 'empat', 9), 9);
});

test('huruf ElevenLabs menjadi kata', () =>
  assert.deepEqual(kataDariHuruf({ characters: [...'ya ok'], character_start_times_seconds: [0, 1, 2, 3, 4], character_end_times_seconds: [1, 2, 3, 4, 5] }), [
    { teks: 'ya', mulai: 0, selesai: 2 },
    { teks: 'ok', mulai: 3, selesai: 5 },
  ]));

test('takarir tidak melebihi batas huruf dan tidak kehilangan kata', () => {
  const kata = 'mempertanggungjawabkan keberlangsungan perusahaan itu'.split(' ').map((teks) => ({ teks }));
  const g = kelompokTakarir(kata, 3, 21);
  assert.equal(g.flat().length, 4);
  assert.ok(g.every((x) => x.length === 1 || x.map((k) => k.teks).join(' ').length <= 21));
});

test('teks naskah tidak bisa menyisipkan HTML atau skrip', () => {
  const n = contoh();
  n.adegan[0].teks = ['<img src=x onerror=alert(1)>'];
  n.adegan[2].akhiran = '</script><script>alert(1)</script>';
  const h = susunHtml(n, waktuPalsu(n), { tokohJs: 'x' });
  assert.ok(!h.includes('<img src=x'));
  assert.ok(!h.includes('<script>alert'));
});

test('kontras mengikuti WCAG', () => assert.equal(Math.round(kontras('#000000', '#ffffff')), 21));

test('index.html yang disunting tidak ditimpa', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'studio-'));
  const n = contoh();
  const f = susun(AKAR, dir, n, waktuPalsu(n));
  assert.equal(disunting(f), false);
  susun(AKAR, dir, n, waktuPalsu(n));
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('langsung', 'LANGSUNG'));
  assert.throws(() => susun(AKAR, dir, n, waktuPalsu(n)), /--timpa/);
  susun(AKAR, dir, n, waktuPalsu(n), { timpa: true });
  assert.equal(disunting(f), false);
});

test('nama skill unik, commit terkunci, paket dikenal', () => {
  const d = bacaSumber(AKAR);
  const semua = pilihSkill(d, ['semua']).flatMap((s) => s.skill);
  assert.equal(new Set(semua.map(namaSkill)).size, semua.length);
  assert.ok(semua.every((k) => k.paket in d.paket));
  assert.ok(d.sumber.every((s) => /^[0-9a-f]{40}$/.test(s.commit)));
  assert.throws(() => pilihSkill(d, ['salah']), /tidak dikenal/);
});

test('ElevenLabs: kunci terkirim, waktu kata digeser ke adegannya', async () => {
  let kunci;
  const huruf = [...'Halo dunia'];
  const nada = await new Promise((ok, no) => execFile('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'sine=d=1', '-f', 'mp3', 'pipe:1'], { encoding: 'buffer' }, (e, o) => (e ? no(e) : ok(o))));
  const server = createServer((q, r) => {
    kunci = q.headers['xi-api-key'];
    r.end(JSON.stringify({ audio_base64: nada.toString('base64'), alignment: { characters: huruf, character_start_times_seconds: huruf.map((_, i) => i / 10), character_end_times_seconds: huruf.map((_, i) => (i + 1) / 10) } }));
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'studio-'));
  const n = { suara: { mesin: 'elevenlabs', id: 'uji' }, adegan: [{ jenis: 'judul', teks: 'x', ucapan: 'Halo dunia' }] };
  const kode = `import{buatSuara}from ${JSON.stringify(path.join(AKAR, 'studio/lib/suara.mjs'))};await buatSuara('.',${JSON.stringify(dir)},${JSON.stringify(n)})`;
  // Proses terpisah: curl berjalan sinkron, sedangkan server uji ada di proses ini.
  await new Promise((ok, no) => execFile(process.execPath, ['--input-type=module', '-e', kode], { env: { ...process.env, NO_PROXY: '127.0.0.1', ELEVENLABS_API_KEY: 'rahasia', ELEVENLABS_BASE_URL: `http://127.0.0.1:${server.address().port}` } }, (e, o, s) => (e ? no(Error(s)) : ok())));
  server.close();
  const w = JSON.parse(fs.readFileSync(path.join(dir, 'waktu.json'), 'utf8'));
  assert.equal(kunci, 'rahasia');
  assert.deepEqual(w.adegan[0].kata, [{ teks: 'Halo', mulai: 0.3, selesai: 0.7 }, { teks: 'dunia', mulai: 0.8, selesai: 1.3 }]);
  assert.ok(fs.statSync(path.join(dir, 'assets/suara.wav')).size > 1000);
});
