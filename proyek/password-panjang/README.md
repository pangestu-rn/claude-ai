# Episode 9: Kenapa password panjang lebih kuat dari password rumit?

Video YouTube 16:9, 3 menit 23 detik, dengan tokoh 3D yang sama seperti episode sebelumnya. Isinya: cara komputer menebak password, gembok beroda sebagai gambaran jumlah kemungkinan, rumit lawan panjang, trik yang sudah dihafal penebak, pedoman baru NIST, dan cara membuat password dari enam kata acak.

```bash
npm install
cd proyek/password-panjang
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 8,40,75    # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs                     # password-panjang.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Benda baru di sini: `gembok` (jumlah roda bebas), `ulat` (kata-kata acak), `robot` (mesin penebak), dan `dadu`. Data bocor, daftar kata, dan password di layar hanya contoh.

Hitungan lama menebak, dengan 138.675 tebakan per detik (uji Hive Systems 2026: 16 RTX 5090, bcrypt faktor 10):

| Password acak | Kemungkinan | Waktu |
|---|---|---|
| 8 huruf kecil | 26^8 | sekitar 17 hari ("dua minggu" di sumber) |
| 8 karakter campuran (70 jenis) | 70^8 | sekitar 132 tahun |
| 16 huruf kecil | 26^16 | sekitar 10 miliar tahun (hitungan sendiri) |

Sumber fakta: [Hive Systems](https://www.hivesystems.com/password), [detikInet tentang daftar NordPass](https://inet.detik.com/security/d-8270135/20-password-paling-banyak-digunakan-di-indonesia-jutaan-orang-memakainya), [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b/authenticators), [EFF, enam kata dengan dadu](https://www.eff.org/dice).
