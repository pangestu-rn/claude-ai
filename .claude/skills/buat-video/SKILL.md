---
name: buat-video
description: Membuat video MP4 dari ide, naskah, atau topik dengan studio di repo ini (narasi bahasa Indonesia, takarir, animasi, efek suara). Pakai setiap kali diminta membuat, mengubah, atau merender video, reel, short, atau animasi.
---

# Buat video

Semua perintah dijalankan dari akar repo: `npm run studio -- <perintah>`.

## Sekali di awal

Jika `node_modules` atau `.claude/skills/hyperframes` belum ada: `npm install`, lalu `npm run studio -- siap`. Skill yang baru dipasang mungkin belum muncul di daftar skill sesi ini; baca langsung `.claude/skills/<nama>/SKILL.md`.

## Pilih jalur

| Permintaan | Jalur |
|---|---|
| Penjelasan, tips, cerita data, konten harian | **Jalur cepat** di bawah |
| Gaya khusus, demo produk, 3D, peta, simulasi | **Jalur bebas**: tulis komposisi sendiri mengikuti `/hyperframes` |
| Penjelasan panjang 16:9 dengan tokoh 3D pastel (YouTube) | alat dan perlengkapannya di `proyek/buka-website/` (baca README di sana); contoh episode yang memakainya ulang: `proyek/curi-akun/` |
| Mengedit rekaman orang berbicara | `npm run studio -- skill editing`, lalu skill yang cocok |
| Meniru atau membedah video lain | `npm run studio -- skill editing`, lalu `/analyze` atau `/reverse-any-video` |
| Gaya kurzgesagt, vox, stick figure, map route | `npm run studio -- skill gaya`, lalu skill bernama sama |
| Animasi 2D gunting kertas yang digambar tangan | mesin lama di `video/` |

`npm run studio -- skill` menampilkan semua paket. Pasang hanya paket yang dipakai.

## Jalur cepat

1. **Naskah.** Tentukan satu gagasan untuk satu video. Tulis hook dengan `/viral-hooks`, alurnya dengan `/storytelling`, lalu buang kalimat yang terasa buatan mesin dengan `/humanizer`. Bahasa lisan, kalimat pendek, 80 sampai 110 kata untuk sekitar 45 detik. Tulis angka dalam ucapan sebagai kata ("sepuluh persen"). Jangan mengarang data; contoh hitungan harus disebut contoh.
2. **Proyek.** `npm run studio -- baru <nama> 9:16` (atau `16:9`), lalu isi `proyek/<nama>/naskah.json`.
3. **Susun.** `npm run studio -- buat <nama>` membuat suara, menyusun `index.html`, memeriksa, dan mengambil cuplikan.
4. **Lihat.** Buka `proyek/<nama>/cuplikan/contact-sheet.jpg`. Periksa teks terpotong, tabrakan, dan apakah tiap adegan terbaca tanpa suara. Perbaiki naskah, ulangi langkah 3. Peringatan `nested_structure_needs_subcomposition` hanya soal tampilan editor dan boleh diabaikan; `outside_safe_zone` harus diperbaiki.
5. **Render.** `npm run studio -- render <nama>`; hasilnya `proyek/<nama>/<nama>.mp4`. Pakai `--draf` untuk percobaan. Pastikan durasi dan suaranya ada dengan `ffprobe` sebelum menyerahkannya.

## naskah.json

Di tingkat atas: `judul`, `format` (`9:16`, `16:9`), `tema` (`gunting`, `malam`, `koran`), `suara`, `adegan`. Opsional: `musik` (berkas di folder proyek) dan `volumeMusik`, serta `tokoh`, `takarir`, `efek` yang bisa dimatikan dengan `false`.

Setiap adegan punya `jenis` dan `ucapan` (atau `durasi` dalam detik bila tanpa suara). Opsional: `pose` (`diam`, `tunjuk`, `angkat`, `pusing`, `pinggang`, `jelas`), `sedih`, `tokoh: false`.

| jenis | Isi |
|---|---|
| `judul` | `teks` (string atau daftar baris), `sorot` |
| `angka` | `nilai`, `label`; opsional `awalan`, `akhiran`, `dari`, `desimal`, `saat` |
| `banding` | `kiri` dan `kanan`: `judul`, `nilai`, opsional `tampil`, `saat`; opsional `judul` |
| `daftar` | `judul`, `butir` (paling banyak 4): `teks`, `saat` |
| `media` | `berkas` (gambar atau klip di folder proyek), opsional `teks`, `saat` |
| `tutup` | `teks`, `sorot`, `ajakan`, `saat` |

`saat` adalah potongan persis dari `ucapan`; elemen muncul ketika frasa itu diucapkan. Contoh lengkap: `studio/naskah-contoh.json`.

## Suara

- `"suara": { "mesin": "lokal" }`: gratis, offline, bahasa Indonesia. Waktu tiap kata adalah perkiraan di dalam kalimat yang durasinya terukur.
- `"suara": { "mesin": "elevenlabs", "id": "<id suara>" }`: butuh `ELEVENLABS_API_KEY` dan memakai kuota berbayar. Pakai hanya bila diminta. Waktu tiap kata tepat.

Suara dibuat ulang hanya bila ucapan berubah.

## Batas

- `susun` menolak menimpa `index.html` yang sudah disunting langsung. `--timpa` membuang suntingan itu, jadi tanyakan dulu.
- Repo ini publik: jangan commit rekaman suara pribadi, MP4, kunci API, atau skill pihak ketiga. `.gitignore` sudah mengaturnya.
- Skill pihak ketiga kadang meminta mengirim catatan pemakaian. Di repo ini telemetri dimatikan, jadi lewati langkah itu.
- Layanan berbayar (HeyGen, ElevenLabs, model video generatif) hanya dipakai atas permintaan.
