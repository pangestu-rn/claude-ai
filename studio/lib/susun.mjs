// Menyusun index.html (komposisi HyperFrames) dari naskah.json dan waktu.json.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { UKURAN, saatFrasa } from './naskah.mjs';

const PALET = {
  gunting: { baju: '#ffc93c', tinta: '#13202e', kertas: '#fbf3e0', sorot: '#ffc93c', aksen: '#d9433f', latar: ['#16324f', '#1f9e8f', '#f4862f', '#f0dfb8'], lantai: ['#1f9e8f', '#16324f', '#16324f', '#f4862f'] },
  malam: { baju: '#ff5d73', tinta: '#101018', kertas: '#f2efe6', sorot: '#b8f04a', aksen: '#ff5d73', latar: ['#101018', '#232247', '#3a1d4a', '#0f3440'], lantai: ['#232247', '#101018', '#101018', '#232247'] },
  koran: { baju: '#f2c230', tinta: '#1b1a17', kertas: '#fffaf0', sorot: '#f2c230', aksen: '#c8321f', latar: ['#e8dcc3', '#c8321f', '#e8dcc3', '#24405c'], lantai: ['#1b1a17', '#1b1a17', '#c8321f', '#1b1a17'] },
};
const POSE_BAWAAN = { judul: 'jelas', angka: 'tunjuk', banding: 'pinggang', daftar: 'jelas', media: 'tunjuk', tutup: 'angkat' };

export const aman = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const js = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
const cahaya = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const kontras = (a, b) => {
  const [x, y] = [cahaya(a), cahaya(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

// Lebar kira-kira huruf Archivo Black kapital, dalam em.
const lebar = (s) => [...s.toUpperCase()].reduce((n, c) => n + (c === ' ' ? 0.27 : /[IJ.,:;!'|]/.test(c) ? 0.42 : /[MW%]/.test(c) ? 0.96 : 0.73), 0);
const ukuranPas = (baris, maks, atas) => Math.floor(Math.min(atas, ...baris.map((b) => maks / (lebar(b) + 0.66))));

export function pecahBaris(teks, maksHuruf) {
  if (Array.isArray(teks)) return teks;
  const baris = [''];
  for (const k of String(teks).split(/\s+/)) {
    const calon = `${baris.at(-1)} ${k}`.trim();
    if (calon.length > maksHuruf && baris.at(-1)) baris.push(k);
    else baris[baris.length - 1] = calon;
  }
  return baris;
}

function sobekan(W, benih, tinggi, dasar) {
  let d = `M0 ${dasar}`;
  const n = Math.round(W / 54);
  for (let i = 0; i <= n; i++) d += `L${Math.round((i * W) / n)} ${Math.round(tinggi / 2 + Math.sin(i * 12.9 * benih) * tinggi * 0.36 + Math.sin(i * 7.7) * tinggi * 0.12)}`;
  return `${d}L${W} ${dasar}Z`;
}
const tepi = (W, warna, benih, kelas) =>
  `<svg class="${kelas}" width="${W}" height="60" viewBox="0 0 ${W} 60" aria-hidden="true" data-layout-allow-overflow><path d="${sobekan(W, benih, 44, 60)}" fill="#fff"/><path transform="translate(0 17)" d="${sobekan(W, benih, 44, 43)}" fill="${warna}"/></svg>`;

export function kelompokTakarir(kata, maks = 4, maksHuruf = 40) {
  const grup = [];
  let g = [];
  for (const [i, k] of kata.entries()) {
    if (g.length && [...g, k].map((x) => x.teks).join(' ').length > maksHuruf) {
      grup.push(g);
      g = [];
    }
    g.push(k);
    if (g.length >= maks || /[.!?…,;:]$/.test(k.teks) || i === kata.length - 1) {
      grup.push(g);
      g = [];
    }
  }
  return grup;
}

export function susunHtml(n, waktu, { efek = [], tokohJs = '' } = {}) {
  const [W, H] = UKURAN[n.format];
  const tegak = H > W;
  const P = PALET[n.tema ?? 'gunting'];
  const isiLebar = tegak ? 690 : 1080;
  const pakaiTokoh = n.tokoh !== false && Boolean(tokohJs);
  const gerak = []; // baris GSAP
  const lembar = [];
  const bunyi = [];
  const pose = [];
  const efekDi = (jenis, t, vol) => efek.includes(jenis) && bunyi.push({ jenis, t: Math.max(0, +t.toFixed(3)), vol });
  const mainkan = (sel, dari, ke, t) => gerak.push(`tl.fromTo(${js(sel)},${js(dari)},${js(ke)},${+t.toFixed(3)});`);
  const tempel = (sel, t, putar = -2, suara = true) => {
    mainkan(sel, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: 'none' }, t);
    mainkan(sel, { scale: 1.35, rotation: putar * 3 }, { scale: 1, rotation: putar, duration: 0.42, ease: 'back.out(1.7)' }, t);
    if (suara) efekDi('pop', t + 0.03, 0.4);
  };

  n.adegan.forEach((a, i) => {
    const w = waktu.adegan[i];
    const id = `s${i + 1}`;
    const latar = P.latar[i % P.latar.length];
    const lantai = P.lantai[i % P.lantai.length];
    const mulai = w.mulai;
    const akhir = i === n.adegan.length - 1 ? waktu.total : w.selesai + 0.5; // tertutup lembar berikutnya
    const m0 = w.kata[0]?.mulai ?? mulai + 0.3;
    const panjang = Math.max(0.5, w.selesai - m0);
    const kapan = (frasa, bagian) => saatFrasa(w.kata, frasa, m0 + panjang * bagian);
    const tinta = kontras(latar, P.tinta) > kontras(latar, P.kertas) ? P.tinta : P.kertas;
    let isi = '';

    if (a.jenis === 'judul' || a.jenis === 'tutup') {
      const baris = pecahBaris(a.teks, tegak ? 13 : 20);
      const uk = ukuranPas(baris, isiLebar, tegak ? 170 : 170);
      const sorot = (a.sorot ?? '').toLowerCase();
      baris.forEach((b, j) => {
        const kena = sorot && b.toLowerCase().includes(sorot);
        isi += `<div class="potong${kena ? ' sorot' : ''}" id="${id}-b${j}" style="font-size:${uk}px;margin-left:${j % 2 ? 26 : 0}px">${aman(b)}</div>`;
        // Judul pembuka sudah lengkap sejak frame pertama: itu yang jadi sampul video.
        if (i === 0) mainkan(`#${id}-b${j}`, { rotation: j % 2 ? 3 : -3.5, scale: 1.04 }, { rotation: j % 2 ? 1.5 : -2, scale: 1, duration: 0.5 + j * 0.1, ease: 'expo.out' }, 0);
        else tempel(`#${id}-b${j}`, mulai + 0.3 + j * 0.16, j % 2 ? 1.5 : -2, j < 2);
      });
      if (a.ajakan) {
        isi += `<p class="ket" id="${id}-ajakan" style="color:${tinta}">${aman(a.ajakan)}</p>`;
        mainkan(`#${id}-ajakan`, { opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.3, ease: 'power2.out' }, kapan(a.saat, 0.45));
      }
    } else if (a.jenis === 'angka') {
      const des = a.desimal ?? (Number.isInteger(a.nilai) ? 0 : 1);
      const tulis = (v) => `${a.awalan ?? ''}${v.toLocaleString('id-ID', { minimumFractionDigits: des, maximumFractionDigits: des })}${a.akhiran ?? ''}`;
      const uk = ukuranPas([tulis(a.nilai)], isiLebar, tegak ? 330 : 360);
      const t = kapan(a.saat, 0.2);
      isi = `<div class="angka" id="${id}-angka" style="font-size:${uk}px;color:${tinta}">${aman(tulis(a.nilai))}</div><div class="potong kecil sorot" id="${id}-label" style="font-size:${ukuranPas([a.label], isiLebar, 74)}px">${aman(a.label)}</div>`;
      gerak.push(`hitung(${js(`#${id}-angka`)},${js({ dari: a.dari ?? 0, ke: a.nilai, awalan: a.awalan ?? '', akhiran: a.akhiran ?? '', des })},${+(t - 0.1).toFixed(3)});`);
      mainkan(`#${id}-angka`, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'expo.out' }, t - 0.1);
      tempel(`#${id}-label`, t + 0.25);
    } else if (a.jenis === 'banding') {
      const maks = Math.max(a.kiri.nilai, a.kanan.nilai) || 1;
      const penuh = tegak ? 400 : 420;
      if (a.judul) isi += `<h2 id="${id}-judul" style="color:${tinta}">${aman(a.judul)}</h2>`;
      isi += '<div class="baris-tiang">';
      [['kiri', 0.2, [P.kertas, P.latar[0], P.tinta].find((c) => kontras(latar, c) > 1.6)], ['kanan', 0.55, P.sorot]].forEach(([s, bagian, warna]) => {
        const t = kapan(a[s].saat, bagian);
        const teksNilai = a[s].tampil ?? a[s].nilai.toLocaleString('id-ID');
        isi += `<div class="tiang"><b id="${id}-${s}-n" style="color:${tinta}">${aman(teksNilai)}</b><i id="${id}-${s}" style="height:${Math.max(18, Math.round((penuh * a[s].nilai) / maks))}px;background:${warna}"></i><span style="color:${tinta}">${aman(a[s].judul)}</span></div>`;
        mainkan(`#${id}-${s}`, { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'expo.out' }, t);
        mainkan(`#${id}-${s}-n`, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' }, t + 0.35);
        efekDi('pop', t + 0.05, 0.4);
      });
      isi += '</div>';
      if (a.judul) mainkan(`#${id}-judul`, { opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.25, ease: 'power2.out' }, mulai + 0.3);
    } else if (a.jenis === 'daftar') {
      isi = `<h2 id="${id}-judul" style="color:${tinta}">${aman(a.judul)}</h2>`;
      mainkan(`#${id}-judul`, { opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.25, ease: 'power2.out' }, mulai + 0.3);
      a.butir.forEach((b, j) => {
        const t = kapan(b.saat, 0.15 + (0.75 * j) / a.butir.length);
        isi += `<div class="butir" id="${id}-i${j}"><b style="background:${P.sorot}">${j + 1}</b><span>${aman(b.teks)}</span></div>`;
        mainkan(`#${id}-i${j}`, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: 'none' }, t);
        mainkan(`#${id}-i${j}`, { x: tegak ? -160 : -240, rotation: -4 }, { x: 0, rotation: j % 2 ? 0.8 : -0.8, duration: 0.5, ease: 'expo.out' }, t);
        efekDi('pop', t + 0.05, 0.4);
      });
    } else if (a.jenis === 'media') {
      if (a.teks) {
        const baris = pecahBaris(a.teks, tegak ? 14 : 22);
        const uk = ukuranPas(baris, isiLebar, 92);
        baris.forEach((b, j) => {
          isi += `<div class="potong" id="${id}-b${j}" style="font-size:${uk}px">${aman(b)}</div>`;
          tempel(`#${id}-b${j}`, kapan(a.saat, 0.1) + j * 0.14, j % 2 ? 1.5 : -2, j === 0);
        });
      }
    }

    let media = '';
    if (a.jenis === 'media') {
      const video = /\.(mp4|webm|mov)$/i.test(a.berkas);
      const attr = `data-layout-allow-occlusion data-layout-allow-overflow class="clip penuh" id="${id}-media" data-start="${mulai}" data-duration="${+(akhir - mulai).toFixed(3)}" data-track-index="4" style="z-index:${i + 1}" src="${aman(a.berkas)}"`;
      media = video ? `<video ${attr} muted playsinline></video>` : `<img ${attr} alt="">`;
      if (!video) mainkan(`#${id}-media`, { scale: 1.12 }, { scale: 1, duration: +(akhir - mulai).toFixed(3), ease: 'none' }, mulai);
      if (i) mainkan(`#${id}-media`, { y: H + 70 }, { y: 0, duration: 0.5, ease: 'power3.inOut' }, mulai);
    }
    // Klip harus menjadi anak langsung komposisi supaya frame-nya diambil pada waktu yang benar.
    lembar.push(
      `${media}<section class="clip adegan" id="${id}" data-start="${mulai}" data-duration="${+(akhir - mulai).toFixed(3)}" data-track-index="${i % 2}" style="z-index:${i + 1}"><div class="lembar" id="${id}-lembar" style="background:${media ? 'none' : latar}">${i ? tepi(W, latar, 1 + i * 0.13, 'tepi-atas') : ''}${a.jenis === 'media' ? '' : `<div class="lantai" style="background:${lantai}">${tepi(W, lantai, 1.7 + i * 0.11, 'tepi-atas')}</div>`}<div class="isi ${a.jenis}">${isi}</div></div></section>`,
    );
    if (i) {
      mainkan(`#${id}-lembar`, { y: H + 70 }, { y: 0, duration: 0.5, ease: 'power3.inOut' }, mulai);
      efekDi('whoosh', mulai + 0.08, 0.35);
    }
    pose.push({ mulai, pose: a.pose ?? POSE_BAWAAN[a.jenis], sedih: a.sedih ? 1 : 0, sembunyi: a.tokoh === false });
  });

  const semuaKata = waktu.adegan.flatMap((w) => w.kata);
  const grup = n.takarir === false ? [] : waktu.adegan.flatMap((w) => kelompokTakarir(w.kata, tegak ? 3 : 5, tegak ? 21 : 40));
  const takarir = grup
    .map((g, i) => {
      const habis = Math.min(grup[i + 1]?.[0].mulai ?? waktu.total, g.at(-1).selesai + 0.35);
      const mulai = g[0].mulai;
      g.forEach((k, j) => {
        gerak.push(`tl.set("#t${i}-${j}",{backgroundColor:${js(P.sorot)}},${k.mulai});`);
        gerak.push(`tl.set("#t${i}-${j}",{backgroundColor:"rgba(0,0,0,0)"},${k.selesai});`);
      });
      return `<div class="clip takarir" id="t${i}" data-start="${mulai}" data-duration="${+(habis - mulai).toFixed(3)}" data-track-index="3" data-track-kind="captions"><p>${g.map((k, j) => `<span id="t${i}-${j}">${aman(k.teks)}</span>`).join(' ')}</p></div>`;
    })
    .join('\n');

  const audio = [];
  if (waktu.bersuara) audio.push(`<audio id="narasi" src="assets/suara.wav" data-start="0" data-duration="${waktu.total}" data-track-index="5" data-volume="1"></audio>`);
  if (n.musik) audio.push(`<audio id="musik" src="${aman(n.musik)}" data-start="0" data-duration="${waktu.total}" data-track-index="6" data-volume="${n.volumeMusik ?? 0.12}" data-fade-in="0.5" data-fade-out="1.5"></audio>`);
  const jalur = [];
  bunyi.sort((a, b) => a.t - b.t).forEach((b, i) => {
    const d = Math.min(b.jenis === 'pop' ? 0.12 : 0.43, waktu.total - b.t);
    if (d < 0.05) return;
    let l = jalur.findIndex((akhir) => akhir <= b.t);
    if (l < 0) l = jalur.push(0) - 1;
    jalur[l] = b.t + d;
    audio.push(`<audio id="efek${i}" src="assets/efek/${b.jenis}.ogg" data-start="${b.t}" data-duration="${+d.toFixed(3)}" data-track-index="${7 + l}" data-volume="${b.vol}"></audio>`);
  });

  const tokohX = tegak ? 560 : 1590;
  const tokohY = tegak ? H + 40 : H + 30;
  const skala = tegak ? 1.36 : 1.62;
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=${W}, height=${H}">
<title>${aman(n.judul ?? 'Video')}</title>
<script src="assets/gsap.min.js"></script>
<style>
@font-face{font-family:"Archivo Black";src:url("assets/fonts/archivo-black.woff2") format("woff2")}
@font-face{font-family:"Archivo Var";src:url("assets/fonts/archivo.woff2") format("woff2");font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;overflow:hidden;background:${P.latar[0]}}
#root{position:relative;width:${W}px;height:${H}px;overflow:hidden;font-family:"Archivo Var";color:${P.tinta}}
.adegan,.lembar,.penuh{position:absolute;inset:0;width:100%;height:100%}
.penuh{object-fit:cover}
.tepi-atas{position:absolute;left:0;top:-58px;display:block}
.lantai{position:absolute;left:0;right:0;bottom:0;height:${tegak ? 560 : 210}px}
.isi{position:absolute;left:130px;width:${isiLebar + (tegak ? 60 : 30)}px;top:${tegak ? 300 : 90}px;height:720px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:${tegak ? 14 : 16}px}
.potong{font-family:"Archivo Black";line-height:1;text-transform:uppercase;white-space:nowrap;padding:.2em .32em;background:${P.kertas};color:${P.tinta};box-shadow:5px 9px 0 rgba(0,0,0,.22)}
.potong.sorot{background:${P.sorot}}
.angka{font-family:"Archivo Black";line-height:1;white-space:nowrap;letter-spacing:-.03em;font-variant-numeric:tabular-nums;transform-origin:0 50%}
.ket{font-size:${tegak ? 48 : 46}px;font-weight:700;line-height:1.2;margin-top:24px}
h2{font-family:"Archivo Black";font-weight:400;font-size:${tegak ? 62 : 68}px;line-height:1.05;margin-bottom:22px;text-wrap:balance}
.butir{display:flex;align-items:center;gap:24px;background:${P.kertas};padding:18px 30px 18px 18px;width:100%;box-shadow:5px 9px 0 rgba(0,0,0,.22)}
.butir b{flex:none;width:72px;height:72px;border-radius:50%;display:grid;place-items:center;font:400 38px "Archivo Black"}
.butir span{font-size:${tegak ? 42 : 44}px;font-weight:750;line-height:1.12}
.baris-tiang{display:flex;align-items:flex-end;gap:${tegak ? 50 : 90}px;width:${tegak ? "640px" : "100%"}}
.tiang{flex:1;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
.tiang i{display:block;width:100%;transform-origin:50% 100%;box-shadow:5px 9px 0 rgba(0,0,0,.22)}
.tiang b{font:400 ${tegak ? 60 : 68}px/1 "Archivo Black"}
.tiang span{font-size:${tegak ? 38 : 42}px;font-weight:750;line-height:1.1;min-height:2.2em}
#tokoh{position:absolute;inset:0;z-index:50}
.takarir{position:absolute;z-index:60;left:130px;width:${tegak ? 640 : 1160}px;top:${tegak ? 1070 : 850}px;height:${tegak ? 170 : 150}px;display:flex;align-items:center}
.takarir p{white-space:nowrap;font-size:${tegak ? 46 : 50}px;font-weight:800;line-height:1.35;background:${P.kertas};color:${P.tinta};padding:12px 20px}
.takarir span{padding:2px 6px}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${waktu.total}" data-width="${W}" data-height="${H}" data-fps="30">
${lembar.join('\n')}
${pakaiTokoh ? `<svg id="tokoh" data-layout-allow-overflow width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><filter id="bayang" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="5" dy="8" stdDeviation="5" flood-opacity=".3"/></filter></defs><g id="tokoh-g" data-layout-allow-overflow></g></svg>` : ''}
${takarir}
${audio.join('\n')}
</div>
${pakaiTokoh ? '<script src="assets/tokoh.js"></script>' : ''}
<script>
const tl=gsap.timeline({paused:true});
const rupa=(v,o)=>o.awalan+v.toLocaleString("id-ID",{minimumFractionDigits:o.des,maximumFractionDigits:o.des})+o.akhiran;
function hitung(sel,o,t){const el=document.querySelector(sel),p={k:0};
 tl.fromTo(p,{k:0},{k:1,duration:1.1,ease:"expo.out",onUpdate(){el.textContent=rupa(p.k>=1?o.ke:o.dari+(o.ke-o.dari)*p.k,o)}},t)}
${gerak.join('\n')}
${pakaiTokoh ? `const KATA=${js(semuaKata.map((k) => [k.mulai, k.selesai]))},POSE_ADEGAN=${js(pose)},g=document.getElementById("tokoh-g"),T=window.Tokoh;
function gambarTokoh(t){let i=0;while(i<POSE_ADEGAN.length-1&&t>=POSE_ADEGAN[i+1].mulai+.25)i++;
 const p=POSE_ADEGAN[i],q=POSE_ADEGAN[i-1],k=q?T.ease((t-p.mulai-.25)/.45):1,ke=T.POSE[p.pose],dari=q?T.POSE[q.pose]:ke;
 const bicara=KATA.some(w=>t>=w[0]&&t<w[1]),dua=p.pose==="pusing"||p.pose==="pinggang"||p.pose==="angkat",dulu=q&&(q.pose==="pusing"||q.pose==="pinggang"||q.pose==="angkat");
 const diam=T.POSE.diam;
 g.innerHTML=p.sembunyi?"":T.tokoh({x:${tokohX},y:${tokohY},s:${skala},t,bicara,sedih:(q?q.sedih:p.sedih)*(1-k)+p.sedih*k,baju:${js(P.baju)},kanan:T.mix(dulu?dari:diam,dua?ke:diam,k),kiri:T.mix(dari,ke,k)})}
const jam={t:0};gambarTokoh(0);
tl.to(jam,{t:${waktu.total},duration:${waktu.total},ease:"none",onUpdate(){gambarTokoh(tl.time())}},0);` : `tl.to({},{duration:${waktu.total}},0);`}
window.__timelines=window.__timelines||{};
window.__timelines["main"]=tl;
</script>
</body>
</html>
`;
}

const TANDA = /\n<!-- studio:([0-9a-f]{16}) -->\n$/;
const sidik = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);

// Benar bila index.html pernah disunting setelah terakhir disusun.
export function disunting(berkas) {
  if (!fs.existsSync(berkas)) return false;
  const isi = fs.readFileSync(berkas, 'utf8');
  const m = isi.match(TANDA);
  return !m || sidik(isi.replace(TANDA, '')) !== m[1];
}

export function susun(akar, dir, n, waktu, { timpa = false } = {}) {
  const berkas = path.join(dir, 'index.html');
  if (!timpa && disunting(berkas)) throw Error('index.html sudah disunting langsung. Tambahkan --timpa kalau memang ingin menyusun ulang dari naskah dan membuang suntingan itu.');
  const aset = (p) => path.join(dir, 'assets', p);
  for (const d of ['fonts', 'efek']) fs.mkdirSync(aset(d), { recursive: true });
  const modul = (p) => path.join(akar, 'node_modules', p);
  fs.copyFileSync(modul('gsap/dist/gsap.min.js'), aset('gsap.min.js'));
  fs.copyFileSync(modul('@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2'), aset('fonts/archivo-black.woff2'));
  fs.copyFileSync(modul('@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2'), aset('fonts/archivo.woff2'));
  const efek = n.efek === false ? [] : ['whoosh', 'pop'];
  for (const e of efek) fs.copyFileSync(path.join(akar, 'studio/efek', `${e}.ogg`), aset(`efek/${e}.ogg`));
  const tokohJs = fs.readFileSync(path.join(akar, 'video/tokoh.js'), 'utf8');
  if (n.tokoh !== false) fs.writeFileSync(aset('tokoh.js'), `(()=>{${tokohJs}\nwindow.Tokoh={tokoh,POSE,mix,ease}})();\n`);
  const html = susunHtml(n, waktu, { efek, tokohJs });
  fs.writeFileSync(berkas, `${html}\n<!-- studio:${sidik(html)} -->\n`);
  return berkas;
}
