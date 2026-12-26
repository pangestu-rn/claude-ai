# Episode 3: Kenapa AI bisa salah tapi terdengar yakin?

Video YouTube 16:9, sekitar 3 menit 13 detik, dengan tokoh 3D yang sama seperti [episode 1](../buka-website/) dan [episode 2](../curi-akun/), ditambah tokoh baru: robot AI berkacamata hitam. Isinya halusinasi AI: kasus nyata, sebabnya, jawaban yang perlu dicurigai, dan cara mengecek.

```bash
npm install
cd proyek/ai-salah
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 8,40,120   # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs                     # ai-salah.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Robot, kucing, dan layar obrolan ada di `adegan.js` folder ini.

Sumber fakta:

- Kasus pengacara: [putusan Mata v. Avianca](https://law.justia.com/cases/federal/district-courts/new-york/nysdce/1:2022cv01461/575368/54), 2023. Enam putusan karangan ChatGPT, denda US$5.000 ditanggung bersama oleh dua pengacara dan kantornya.
- Alasan AI menebak: OpenAI, [Why language models hallucinate](https://openai.com/index/why-language-models-hallucinate/), 2025.

Persentase tebakan kata, jam tutup museum, "Prof. Tempo Lawas", dan `jurnal-waktu.contoh` hanya contoh.
