# Episode 34: Kenapa AI bisa membaca PDF kamu?

Video YouTube 16:9, 4 menit 2 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Contoh utamanya laporan warung kopi. Episode ini menjelaskan cara kerjanya, bukan tips meringkas PDF yang sudah ada di Shorts.

```bash
npm install
cd proyek/ai-baca-pdf
node ../buka-website/suara.mjs                       # narasi
node ../buka-website/musik.mjs                       # musik dan efek
node ../buka-website/render.mjs --cuplik 9,37,60     # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul             # sampul.jpg
node ../buka-website/render.mjs --proses 4           # ai-baca-pdf.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda di sini: `pdf` (kertas berwajah), `halaman` laporan, `tebaran` huruf, `nota` hasil scan yang bisa buram, `lembar` teks, `kamera3d`, `jendela` konteks, dan `kaca` pembesar.

Sumber faktanya ada di [`youtube.txt`](youtube.txt).
