# Episode 32: Kenapa AI butuh kartu grafis?

Video YouTube 16:9, 3 menit 49 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Perumpamaan utamanya satu profesor (CPU) lawan seribu anak SD (GPU) mengerjakan sepuluh ribu soal perkalian.

```bash
npm install
cd proyek/ai-kartu-grafis
node ../buka-website/suara.mjs                       # narasi
node ../buka-website/musik.mjs                       # musik dan efek
node ../buka-website/render.mjs --cuplik 6,49,117    # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul             # sampul.jpg
node ../buka-website/render.mjs --proses 4           # ai-kartu-grafis.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda di sini: `gpu` berwajah dengan kipas berputar, `keping` CPU/TPU, `profesor`, `rombongan` anak SD, `papanTulis`, `monitor` dengan titik yang bisa diperbesar, `inti` (satu titik per inti), dan `foto` latihan.

Sumber faktanya ada di [`youtube.txt`](youtube.txt).
