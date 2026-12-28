# Episode 28: Kenapa AI bisa lupa isi obrolan?

Video YouTube 16:9, 3 menit 24 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Satu contoh dipakai dari awal sampai akhir: kamu bilang alergi kacang, lalu AI menyarankan gado-gado saus kacang.

```bash
npm install
cd proyek/ai-lupa
node ../buka-website/suara.mjs                       # narasi
node ../buka-website/musik.mjs                       # musik dan efek
node ../buka-website/render.mjs --cuplik 15,53,95    # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul             # sampul.jpg
node ../buka-website/render.mjs --proses 4           # ai-lupa.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda di sini: robot `ai` (bisa tidur), `kacang`, `gado`, `pesan` dan `obrolan` (gelembung 3D), `jendela` (jendela konteks), `tumpuk` (kertas), `lembar` (catatan), `potong` (token), `lengkung` (grafik ilustrasi), `bukuBesar`, dan `balon`.

Sumber faktanya ada di [`youtube.txt`](youtube.txt).
