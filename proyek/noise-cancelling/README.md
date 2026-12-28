# Episode 21: Kenapa noise cancelling bisa bikin suara hilang?

Video YouTube 16:9, 2 menit 51 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: suara sebagai gelombang, gelombang lawan yang terbalik, isi earphone, suara yang masih lolos, beda ANC dan ENC, dan tips.

```bash
npm install
cd proyek/noise-cancelling
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 5,53,74    # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs --proses 4          # noise-cancelling.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda baru di sini: `gelombang` (selang bergelombang berwajah), `kuping` (earphone), `telinga`, `mikrofon`, `speaker`, `kereta`, `pesawat`, `piring`, `mobil`, `karet`, `dus`, dan `sakelar`.

Sumber fakta ada di [`youtube.txt`](youtube.txt).
