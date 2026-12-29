# Episode 30: Kenapa AI bisa paham bahasa Indonesia?

Video YouTube 16:9, 3 menit 37 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Contoh utamanya kalimat "Bisa ular bisa mematikan".

```bash
npm install
cd proyek/ai-paham-bahasa
node ../buka-website/suara.mjs                       # narasi
node ../buka-website/musik.mjs                       # musik dan efek
node ../buka-website/render.mjs --cuplik 3,55,116    # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul             # sampul.jpg
node ../buka-website/render.mjs --proses 4           # ai-paham-bahasa.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda di sini: `ular`, `balok` dan `kalimat` (balok kata), `petaKata`, `perhatian` (garis antar kata), `batang`, `konsep` (bola yang menyala), dan `cabai`.

Sumber faktanya ada di [`youtube.txt`](youtube.txt).
