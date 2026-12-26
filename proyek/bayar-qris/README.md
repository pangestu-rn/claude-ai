# Episode 8: Apa yang terjadi saat kamu bayar pakai QRIS?

Video YouTube 16:9, 2 menit 59 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: isi kode QR, satu standar untuk semua aplikasi, perjalanan pesan pembayaran, settlement, biaya, dan cara bayar yang aman.

```bash
npm install
cd proyek/bayar-qris
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 8,40,75    # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs                     # bayar-qris.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Tokoh baru di sini: abang bakso, si pesan (amplop), tumpukan uang, dan kantor pos (lembaga switching). Warung, nomor penjual, dan catatan antar penyedia hanya contoh. Pola kode QR digambar acak dan sengaja tidak bisa dipindai.

Sumber fakta: [Bank Indonesia, QRIS](https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/ritel/kanal-layanan/qris/default.aspx), [Bank Indonesia, bahan sosialisasi QRIS](https://www.bi.go.id/id/edukasi/Documents/Bahan-Sosialisasi-QRIS.pdf), [Bank Indonesia, MDR 0% mulai 1 Oktober 2026 dan jumlah pengguna](https://www.bi.go.id/en/publikasi/ruang-media/news-release/Pages/sp_2815926.aspx), [CNBC Indonesia, biaya tidak dibebankan ke pembeli](https://www.cnbcindonesia.com/market/20260113082606-17-701822/pakai-qris-ada-biaya-admin-ini-penjelasan-bi), [Jurnal, jadwal settlement](https://www.jurnal.id/id/blog/settlement-qris/), [Bank Indonesia, memastikan pembayaran masuk](https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/cara-memastikan-pembayaran-qris-benar-benar-masuk.aspx).
