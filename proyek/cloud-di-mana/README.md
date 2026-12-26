# Episode 5: Cloud itu sebenarnya di mana?

Video YouTube 16:9, sekitar 2 menit 44 detik, dengan tokoh 3D yang sama seperti [episode 1](../buka-website/) dan [episode 2](../curi-akun/). Isinya: perjalanan satu foto dari HP ke data center, apa yang menjaga gedungnya, kenapa ada beberapa salinan, dan dua cara menjaga fotomu.

```bash
npm install
cd proyek/cloud-di-mana
node ../buka-website/suara.mjs                      # narasi
node ../buka-website/musik.mjs                      # musik dan efek
node ../buka-website/render.mjs --cuplik 8,40,75    # lihat beberapa detik dulu
node ../buka-website/render.mjs --sampul            # sampul.jpg
node ../buka-website/render.mjs                     # cloud-di-mana.mp4
```

Alat dan perlengkapan 3D dipakai bersama dari `../buka-website/`. Folder ini hanya berisi naskah, adegan, dan waktu efek suara episode ini.

Sumber fakta: [ITU, kabel bawah laut](https://www.itu.int/en/mediacentre/backgrounders/Pages/submarine-cable-resilience.aspx), [IEA, listrik data center](https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai), [Google, keamanan dan salinan data](https://workspace.google.com/intl/vi/learn-more/security/security-whitepaper/page-4), [Google Foto, menghapus foto](https://support.google.com/photos/answer/6128858), pusat cloud di Indonesia: [Google](https://cloud.google.com/blog/products/infrastructure/new-google-cloud-region-in-jakarta-now-open), [Amazon](https://www.theregister.com/2021/12/14/aws_flicks_the_switch_on/), [Microsoft](https://news.microsoft.com/id-id/2025/05/27/microsoft-opens-indonesia-central/).
