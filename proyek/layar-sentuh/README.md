# Episode 20: Kenapa layar HP tahu kalau disentuh jari?

Video YouTube 16:9, 2 menit 51 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: jaring penghantar di bawah kaca, muatan yang tersedot ke jari, cara chip mencari titik sentuhan, sarung tangan, air hujan, dan tips.

```bash
npm install
cd proyek/layar-sentuh
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 7,51,124   # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs --proses 4          # layar-sentuh.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda baru di sini: `penyentuh` (jari, sarung tangan, pulpen, sosis, sendok), `muatan` (bola listrik), `jaring` (papan 6 x 4 persilangan), `chip`, `tetes`, `garam`, `kain`, dan `hpKita`.

Sumber fakta ada di [`youtube.txt`](youtube.txt).
