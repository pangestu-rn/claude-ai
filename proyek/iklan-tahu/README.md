# Episode 7: Kenapa iklan bisa tahu yang kamu cari?

Video YouTube 16:9, 3 menit, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: dugaan HP menguping dan hasil pengujiannya, jejak digital, kode pelacak, lelang iklan, kenapa iklan terasa pas, dan cara membatasinya.

```bash
npm install
cd proyek/iklan-tahu
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 8,40,75    # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs                     # iklan-tahu.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Folder ini hanya berisi naskah, adegan, dan waktu efek suara episode ini. Tokoh baru di sini: si sepatu (iklan yang mengikuti), si pelacak, dan HP bertelinga. ID iklan, profil, dan produk di layar hanya contoh.

Sumber fakta: [Northeastern University, pengujian lebih dari 17.000 aplikasi](https://news.northeastern.edu/?p=84687), [Google, cara kerja iklan yang dipersonalisasi](https://support.google.com/My-Ad-Center-Help/answer/12155656?hl=id), [Google, lelang iklan](https://support.google.com/google-ads/answer/6366577), [EFF, mematikan ID iklan di Android dan iPhone](https://eff.org/deeplinks/2022/05/how-disable-ad-id-tracking-ios-and-android-and-why-you-should-do-it-now), [Meta, aktivitas dari bisnis lain](https://about.fb.com/news/2026/06/better-personalization-and-changes-to-controls-for-your-activity-from-other-businesses/).
