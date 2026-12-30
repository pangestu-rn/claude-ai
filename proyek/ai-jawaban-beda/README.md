# Episode 36: Kenapa AI bisa menjawab beda untuk pertanyaan yang sama?

Video YouTube 16:9, 3 menit 54 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Fokusnya cara AI memilih kata berikutnya dengan peluang. AI yang keliru sudah dibahas di episode 3, jadi tidak diulang di sini.

```bash
npm install
cd proyek/ai-jawaban-beda
node ../buka-website/suara.mjs                       # narasi
node ../buka-website/musik.mjs                       # musik dan efek
node ../buka-website/render.mjs --cuplik 9,36,58     # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul             # sampul.jpg
node ../buka-website/render.mjs --proses 4           # ai-jawaban-beda.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda di sini: `roda` undian berwajah (lebar potongan dihitung dari peluang dan suhu), diagram `peluang`, `kucing`, `termometer`, `jalur` bercabang, dan `ketikan`.

Sumber faktanya ada di [`youtube.txt`](youtube.txt).
