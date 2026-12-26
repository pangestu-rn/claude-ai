# Episode 12: Kenapa foto jadi buram saat dikirim lewat WhatsApp?

Video YouTube 16:9, 2 menit 59 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: piksel, kenapa foto harus ringan, pengecilan ukuran, kompresi JPG, kerusakan karena dikirim berulang, serta cara mengirim lewat HD atau dokumen.

```bash
npm install
cd proyek/foto-buram
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 8,46,102   # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs --proses 4          # foto-buram.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda baru di sini: `foto` (si foto), `kurir`, `mesin` peras, `timbangan`, `dinding` piksel, `map` dokumen, dan `pin` lokasi. Foto warung digambar dari kode, dan kerusakannya dihitung dengan kompresi JPEG sungguhan (`jpeg` di `adegan.js`), dengan mutu yang sengaja dibuat lebih rendah supaya terlihat.

Sumber fakta ada di [`youtube.txt`](youtube.txt). WhatsApp tidak mengumumkan ukuran pastinya; angka 1600 x 1200 berasal dari pengujian media.
