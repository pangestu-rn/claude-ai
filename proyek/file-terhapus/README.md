# Episode 10: Kenapa file yang sudah dihapus masih bisa kembali?

Video YouTube 16:9, 3 menit 20 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: tempat sampah, penyimpanan sebagai perpustakaan dengan kartu katalog, cara kerja software pemulih, file yang tertimpa, TRIM di SSD, enkripsi di HP, dan persiapan sebelum menjual perangkat.

```bash
npm install
cd proyek/file-terhapus
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 12,58,88   # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs --proses 4          # file-terhapus.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda baru di sini: `berkas` (si file foto), `rakBuku`, `katalog`, `tong`, `detektif`, `ssd` (petugas kebersihan), `laptop`, dan `flashdisk`. Nama file di layar hanya contoh.

Sumber fakta ada di [`youtube.txt`](youtube.txt). Google Foto menyimpan foto di Sampah selama 30 hari menurut halaman bantuannya (sebelumnya 60 hari).
