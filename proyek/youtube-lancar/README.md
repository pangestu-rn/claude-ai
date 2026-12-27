# Episode 18: Kenapa video YouTube bisa lancar walau internet pelan?

Video YouTube 16:9, 2 menit 59 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: video yang dipotong kecil, buffer sebagai tabungan, kualitas yang berganti, kompresi antargambar, server di jaringan penyedia internet, dan tips.

```bash
npm install
cd proyek/youtube-lancar
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 6,48,122   # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs --proses 4          # youtube-lancar.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda baru di sini: `siput` (internet pelan), `potongan` (pita film berwajah), `hpVideo` (HP mendatar yang memutar film contoh), `celengan` (buffer), `pengukur`, `lembar` (gambar satu per satu), `gudang`, dan `menuHp`.

Sumber fakta ada di [`youtube.txt`](youtube.txt).
