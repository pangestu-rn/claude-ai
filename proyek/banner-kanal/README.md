# Banner kanal YouTube

`node render.mjs` menghasilkan `banner.jpg` (2560 × 1440). Jalankan `npm install` di akar repo lebih dulu.

`node render.mjs --profil` menghasilkan foto profil `profil.png` (1024 × 1024), aman dipotong lingkaran.

Tokoh dan properti diambil dari `../buka-website/panggung.js`; susunan dan tulisan ada di `banner.js`. Pita tengah 2560 × 423 tampil di komputer dan 1544 × 423 di HP, jadi wajah dan tulisan harus tetap di sana. Batas resmi: 6 MB, area aman 1235 × 338 pada ukuran 2048 × 1152 ([bantuan YouTube](https://support.google.com/youtube/answer/10456525)).
