# Episode 1: Apa yang terjadi saat kamu membuka website?

Video YouTube 16:9, sekitar 3 menit 16 detik, dengan tokoh 3D pastel. Semua gambar dibuat dari kode dengan Three.js.

```bash
npm install
cd proyek/buka-website
node suara.mjs                      # narasi: assets/narasi.wav, waktu.json
node musik.mjs                      # musik dan efek: assets/suara.wav
node render.mjs --cuplik 8,40,120   # lihat beberapa detik dulu
node render.mjs                     # buka-website.mp4
```

Butuh Chrome dan FFmpeg. Bila Chrome tidak ditemukan, isi variabel `CHROME` dengan lokasinya. Potongan render disimpan di `renders/`; hapus folder itu setelah mengubah adegan supaya semuanya dirender ulang.

| Berkas | Isi |
|---|---|
| `naskah.json` | Ucapan per bab dan ejaan khusus untuk pengucapan |
| `efek.mjs` | Tempo, akor, dan saat efek suara |
| `panggung.js` | Tokoh, paket, server, HP, lampu, dan alat waktu; bisa dipakai untuk episode berikutnya |
| `adegan.js` | Delapan bab, digerakkan oleh kata yang diucapkan |
| `utama.js` | Takarir, judul, dan penanda langkah |

Semua skrip bekerja pada folder tempat ia dijalankan, jadi episode lain cukup punya `naskah.json`, `adegan.js`, dan `efek.mjs` sendiri, lalu memanggil `node ../buka-website/suara.mjs` dan seterusnya.

Suara memakai [Supertonic 3](https://github.com/supertone-inc/supertonic): kode MIT, model OpenRAIL-M. Musik disintesis di `musik.mjs`; `pop.ogg` dan `whoosh.ogg` CC0. `tokobuku.contoh` dan alamat `203.0.113.10` hanya contoh (blok IP itu memang disediakan untuk dokumentasi, RFC 5737).
