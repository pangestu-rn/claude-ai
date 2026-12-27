# Episode 15: Kenapa GPS bisa tahu posisi kamu?

Video YouTube 16:9, 3 menit 9 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: satelit hanya mengumumkan posisi dan jam, waktu jadi jarak, tiga lingkaran, satelit keempat dan koreksi jam, kenapa titik biru meleset, dan GPS tanpa internet.

```bash
npm install
cd proyek/gps-posisi
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 26,85,134  # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs --proses 4          # gps-posisi.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda baru di sini: `satelit` (bermata, bisa memegang `teropong`), `sinyal` (gelombang yang berjalan di jalur), `ponsel` (peta, bertelinga, unduhan, izin lokasi), `papanPeta` (tiga lingkaran), `lantaiPeta`, `bumi`, `gedung`, `pin`, dan `menara`.

Titik temu ketiga lingkaran dihitung dari letak satelitnya (`PUSAT`, `TUJU`), jadi letaknya bisa digeser tanpa membuat lingkarannya meleset.

Sumber fakta ada di [`youtube.txt`](youtube.txt).
