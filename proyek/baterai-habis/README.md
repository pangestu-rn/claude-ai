# Episode 11: Kenapa baterai HP cepat habis?

Video YouTube 16:9, 3 menit 32 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: baterai sebagai galon air, layar dan mode gelap, sinyal lemah, aplikasi di latar, daya tampung yang mengecil, dan lima cara menghemat.

```bash
npm install
cd proyek/baterai-habis
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 27,57,88   # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs --proses 4          # baterai-habis.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda baru di sini: `galon` (si baterai), `sedotan`, `siLayar`, `antena`, `app`, `lonceng`, `menara`, `matahari`, `termometer`, `mobil`, dan `tas`. Persentase pemakaian di layar HP hanya contoh.

Sumber fakta ada di [`youtube.txt`](youtube.txt). Isi episode 6 (`proyek/hp-lemot/`) tentang baterai tua dan mitos menutup aplikasi sengaja tidak diulang.
