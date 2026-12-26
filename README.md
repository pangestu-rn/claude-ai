# Studio video AI

Tulis idenya, Claude mengubahnya menjadi video MP4: naskah, narasi bahasa Indonesia, takarir per kata, animasi, dan efek suara. Semuanya dirender di komputer sendiri tanpa kunci API.

## Mulai

Butuh Node.js 22.19 atau lebih baru, FFmpeg, dan Git. Di Windows, `curl` dan `tar` sudah bawaan.

```bash
npm install
npm run studio -- siap
```

Lalu buka folder ini di Claude Code dan minta, misalnya:

> /buat-video tips menabung untuk karyawan baru, 45 detik, format 9:16

## Tanpa Claude

```bash
npm run studio -- baru video-saya 9:16     # membuat proyek/video-saya/naskah.json
npm run studio -- buat video-saya          # suara, susunan, pemeriksaan, cuplikan
npm run studio -- render video-saya        # proyek/video-saya/video-saya.mp4
```

Isi `naskah.json` dijelaskan di [skill buat-video](.claude/skills/buat-video/SKILL.md). `npm run studio` tanpa argumen menampilkan semua perintah.

## Yang dipakai

| Bagian | Pustaka | Lisensi |
|---|---|---|
| Render HTML ke video | [HyperFrames](https://github.com/heygen-com/hyperframes) | Apache 2.0 |
| Animasi | [GSAP](https://gsap.com/standard-license) | Gratis, lisensi standar GSAP |
| Suara lokal | [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) dengan suara Piper `id_ID-news_tts` | Apache 2.0; lisensi suaranya lihat di bawah |
| Suara premium (opsional) | ElevenLabs | Berbayar |

Kartu model yang disertakan dalam paket suara Piper ternyata milik suara lain, sehingga lisensi data suaranya belum bisa dipastikan. Periksa dulu sebelum memakainya untuk iklan atau proyek komersial.

## Skill

`npm run studio -- skill` menampilkan paket yang tersedia, dan `npm run studio -- skill gaya` memasang salah satunya. Daftar sumber, commit, lisensi, dan alasan repo yang tidak dipakai ada di [`studio/sumber-skill.json`](studio/sumber-skill.json).

Remotion tersedia sebagai pilihan lewat paket `remotion`. Perusahaan mungkin perlu [lisensi berbayar Remotion](https://www.remotion.dev/license).
