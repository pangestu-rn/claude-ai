# Episode 14: Kenapa kode QR tetap terbaca walau sebagian rusak?

Video YouTube 16:9, 3 menit 2 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: tulisan jadi kotak, tiga kotak penanda, data cadangan, empat tingkat cadangan, kapan gagal, dan tips membuat kode QR sendiri.

```bash
npm install
cd proyek/qr-rusak
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 8,83,134   # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs --proses 4          # qr-rusak.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda baru di sini: `kartu` (kode QR yang bisa kena kopi, sobek, ditempeli stiker atau logo), `siKode` (tokoh kode QR), `pemindai` (HP), `ransel` cadangan, `balok` biner, `ban` berjalan, dan `kardus`.

Kode QR di `kode.js` sungguhan dan membuka https://youtube.com/@pangesturahmatn. Bila ukuran atau letak noda diubah, scan lagi cuplikannya: yang di detik 170 harus terbaca, yang di detik 134 harus gagal.

Sumber fakta ada di [`youtube.txt`](youtube.txt).
