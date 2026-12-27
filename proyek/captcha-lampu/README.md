# Episode 17: Kenapa CAPTCHA menyuruh kita memilih gambar lampu merah?

Video YouTube 16:9, 3 menit 13 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: guna CAPTCHA, huruf penyok, dua kata reCAPTCHA dan koran lama, foto jalanan, penilaian gerak mouse dan cookie, dan CAPTCHA palsu.

```bash
npm install
cd proyek/captcha-lampu
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 4,62,111   # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs --proses 4          # captcha-lampu.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda baru di sini: `siLampu` (lampu lalu lintas berwajah, juga versi penipu), `bot`, `kisi` (papan ujian 3 x 3), `cetak` (foto jalanan), `kertas` (kata penyok), `koran`, `monitor`, `mobil`, dan `peta`.

Sumber fakta ada di [`youtube.txt`](youtube.txt).
