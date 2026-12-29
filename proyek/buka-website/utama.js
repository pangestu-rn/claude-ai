// Menggabungkan panggung 3D dengan tulisan 2D. window.gambar(detik) selalu menghasilkan gambar yang sama.
import { FONT, THREE, TINTA, halus, hadir, jepit, keluar, kotakBulat, labelNama, maju, pegas, tulis } from './panggung.js';
import { BAB, WARNA_BAB, sampul } from 'adegan-episode';

const L = 1920, T = 1080;
let URUT; // bab bernomor: semua selain pembuka dan penutup
let ren, x, waktu, kuat, bab, kamera;

function pengatur(b) {
  const cari = (i, frasa) => {
    const k = b.kalimat[i], pos = k.teks.toLowerCase().indexOf(frasa.toLowerCase());
    if (pos < 0) throw Error(`"${frasa}" tidak ada di "${k.teks}"`);
    return k.kata[k.teks.slice(0, pos).split(/\s+/).length - 1].mulai;
  };
  return { mulai: b.mulai, selesai: b.selesai, S: (i) => b.kalimat[i].mulai, E: (i) => b.kalimat[i].selesai, W: cari };
}

const lebar = (t, u, w = 900) => ((x.font = `${w} ${u}px ${FONT}`), x.measureText(t).width);
function skala(cx, cy, s, f) { if (s <= 0.01) return; x.save(); x.translate(cx, cy); x.scale(s, s); f(); x.restore(); }
function bayangan(f) { x.save(); x.shadowColor = 'rgba(30,30,60,.22)'; x.shadowBlur = 22; x.shadowOffsetY = 8; f(); x.restore(); }

const alat = {
  bicara: 0, ucap: false, warna: TINTA,
  lencana(teks, cx, cy, s, kecil) {
    skala(cx, cy, s, () => {
      const w = Math.max(lebar(teks, 46), kecil ? lebar(kecil, 26, 700) : 0) + 84, h = kecil ? 122 : 88;
      kotakBulat(x, -w / 2, -h / 2 + 8, w, h, 22, this.warna);
      kotakBulat(x, -w / 2, -h / 2, w, h, 22, TINTA);
      tulis(x, teks, 0, kecil ? -15 : 2, 46, '#ffffff');
      if (kecil) tulis(x, kecil, 0, 32, 26, '#c5cde0', 'center', 700);
    });
  },
  gelembung(teks, benda, geser, s, warna = '#ffffff') {
    const v = new THREE.Vector3(...geser);
    benda.updateWorldMatrix(true, false);
    v.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0, 0).multiply(new THREE.Matrix4().compose(benda.getWorldPosition(new THREE.Vector3()), new THREE.Quaternion(), benda.getWorldScale(new THREE.Vector3()))));
    this.titik(teks, v.toArray(), s, warna);
  },
  titik(teks, p, s, warna = '#ffffff') {
    if (s <= 0.01) return;
    kamera.updateMatrixWorld();
    const v = new THREE.Vector3(...p).project(kamera);
    const w = lebar(teks, 40) + 64;
    const px = ((v.x + 1) / 2) * L, py = Math.max(236, ((1 - v.y) / 2) * T);
    const cx = jepit(px, w / 2 + 40, L - w / 2 - 40);
    skala(cx, py, s, () => {
      bayangan(() => { x.fillStyle = warna; x.beginPath(); x.roundRect(-w / 2, -88, w, 76, 30); x.moveTo(px - cx - 16, -16); x.lineTo(px - cx, 8); x.lineTo(px - cx + 18, -16); x.fill(); });
      tulis(x, teks, 0, -48, 40, TINTA);
    });
  },
  huruf(teks, sorot, cx, cy, s, bawah) {
    skala(cx, cy, s, () => {
      const u = 150, tot = lebar(teks, u);
      let a = -tot / 2;
      for (const h of teks) { const w = lebar(h, u); if (h === sorot) (a += 22), kotakBulat(x, a - 10, -76, w + 20, 146, 24, '#6b3fe0'); tulis(x, h, a, 4, u, h === sorot ? '#ffffff' : this.warna, 'left'); a += w; }
      const w = lebar(bawah, 36) + 60;
      kotakBulat(x, -w / 2, 92, w, 66, 18, TINTA); tulis(x, bawah, 0, 126, 36, '#ffffff');
    });
  },
  angka(nilai, ket, sumber, cx, cy, s) {
    skala(cx, cy, s, () => {
      tulis(x, nilai, 0, 7, 210, 'rgba(255,255,255,.7)'); tulis(x, nilai, 0, 0, 210, this.warna); tulis(x, ket, 0, 150, 50, TINTA);
      const w = lebar(sumber, 28, 700) + 48;
      kotakBulat(x, -w / 2, 204, w, 56, 16, 'rgba(255,255,255,.7)'); tulis(x, sumber, 0, 233, 28, '#3b4766', 'center', 700);
    });
  },
  judulSampul(baris, bawah) {
    baris.forEach((b, i) => {
      x.font = `900 178px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
      x.strokeStyle = '#ffffff'; x.lineWidth = 30; x.strokeText(b, 1010, 140 + i * 172);
      tulis(x, b, 1010, 140 + i * 172, 178, i ? '#c2410c' : TINTA);
    });
    const w = lebar(bawah, 50) + 80;
    kotakBulat(x, 1010 - w / 2, 412, w, 96, 20, '#c2410c'); kotakBulat(x, 1010 - w / 2, 404, w, 92, 20, TINTA); tulis(x, bawah, 1010, 452, 50, '#ffffff');
  },
  judulBesar(baris, bawah, cx, cy, k, warna) {
    const u = 132;
    baris.forEach((b, i) => {
      const s = pegas(jepit(k * 2 - i * 0.28));
      skala(cx, cy + (i - (baris.length - 1) / 2) * 136, s, () => { tulis(x, b, 0, 7, u, 'rgba(255,255,255,.65)'); tulis(x, b, 0, 0, u, warna); });
    });
    skala(cx, cy + (baris.length / 2) * 136 + 62, pegas(jepit(k * 2 - 0.95)), () => {
      const w = lebar(bawah, 44) + 76;
      kotakBulat(x, -w / 2, -38, w, 88, 18, warna); kotakBulat(x, -w / 2, -44, w, 84, 18, TINTA); tulis(x, bawah, 0, 0, 44, '#ffffff');
    });
  },
};

// Takarir: kalimat dipecah menjadi frasa pendek, kata yang sedang diucapkan disorot.
function frasa(k) {
  const out = [];
  let g = [];
  k.kata.forEach((w, i) => {
    g.push(w);
    const sisa = k.kata.length - i - 1;
    if (/[.?!]$/.test(w.teks) || (g.length >= 3 && /[,:.?!]$/.test(w.teks) && sisa !== 1) || (g.length >= 6 && sisa >= 3) || sisa === 0) { out.push(g); g = []; }
  });
  if (out.length > 1 && out.at(-1).length < 2) out.splice(-2, 2, [...out.at(-2), ...out.at(-1)]);
  return out;
}
function takarir(t, b) {
  const i = b.kalimat.findIndex((q, n) => t >= q.mulai - 0.05 && t < Math.min(q.selesai + 0.28, b.kalimat[n + 1]?.mulai - 0.05 || 1e9));
  if (i < 0) return;
  const k = b.kalimat[i], f = (k.frasa ??= frasa(k));
  const n = Math.max(0, f.findLastIndex((g) => t >= g[0].mulai - 0.03)), g = f[n];
  const u = 50, spasi = 15, w = g.map((q) => lebar(q.teks, u, 800)), tot = w.reduce((a, c) => a + c + spasi, -spasi);
  const masuk = 0.94 + 0.06 * keluar(maju(t, g[0].mulai - 0.05, 0.18));
  skala(L / 2, 976, masuk, () => {
    bayangan(() => kotakBulat(x, -tot / 2 - 40, -48, tot + 80, 96, 28, 'rgba(255,255,255,.95)'));
    let a = -tot / 2;
    const aktif = g.findLastIndex((q) => t >= q.mulai - 0.03);
    g.forEach((q, j) => { if (j === aktif) kotakBulat(x, a - 9, -34, w[j] + 18, 68, 14, '#ffd45e'); tulis(x, q.teks, a, 2, u, TINTA, 'left', 800); a += w[j] + spasi; });
  });
}
function peta(t, b) {
  const n = URUT.indexOf(b.id);
  if (n < 0) return;
  const s = halus(maju(t, b.mulai + 1.55, 0.4));
  x.save(); x.globalAlpha = s;
  const nama = `${n + 1}. ${b.judul}`, w = lebar(nama, 32) + 48;
  let a = 48;
  kotakBulat(x, 34, 34, w + 34 * (URUT.length - 1) + 40, 80, 40, 'rgba(255,255,255,.4)');
  URUT.forEach((_, i) => {
    if (i === n) { kotakBulat(x, a, 44, w, 60, 30, TINTA); tulis(x, nama, a + w / 2, 75, 32, '#ffffff'); a += w + 12; }
    else { x.beginPath(); x.arc(a + 11, 74, 11, 0, 7); x.fillStyle = i < n ? alat.warna : 'rgba(16,26,51,.22)'; x.fill(); a += 34; }
  });
  x.restore();
}
function kartuBab(t, b) {
  const n = URUT.indexOf(b.id);
  if (n < 0 || t > b.mulai + 1.75) return;
  const k = t - b.mulai, pergi = halus(maju(t, b.mulai + 1.4, 0.3));
  x.save(); x.globalAlpha = 1 - pergi; x.fillStyle = WARNA_BAB[b.id][0]; x.globalAlpha *= 0.86; x.fillRect(0, 0, L, T); x.restore();
  x.save(); x.globalAlpha = 1 - pergi;
  skala(L / 2, 400, pegas(maju(k, 0.18, 0.45)), () => { x.beginPath(); x.arc(0, 6, 106, 0, 7); x.fillStyle = alat.warna; x.fill(); x.beginPath(); x.arc(0, 0, 104, 0, 7); x.fillStyle = TINTA; x.fill(); tulis(x, String(n + 1), 0, 6, 132, '#ffffff'); });
  skala(L / 2, 640, pegas(maju(k, 0.32, 0.45)) * Math.min(1, 1720 / lebar(b.judul, 170)), () => { tulis(x, b.judul, 0, 8, 170, 'rgba(255,255,255,.7)'); tulis(x, b.judul, 0, 0, 170, alat.warna); });
  x.restore();
}

window.siap = async () => {
  await Promise.all([800, 900, 700].map((w) => document.fonts.load(`${w} 40px ${FONT}`)));
  [waktu, kuat] = await Promise.all(['/waktu.json', '/assets/kuat.json'].map((u) => fetch(u).then((r) => r.json())));
  URUT = waktu.bab.slice(1, -1).map((b) => b.id);
  ren = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  ren.setSize(L, T, false);
  ren.shadowMap.enabled = true;
  ren.shadowMap.type = THREE.PCFShadowMap;
  kamera = new THREE.PerspectiveCamera(31, L / T, 0.1, 90);
  const c = document.createElement('canvas');
  c.width = L; c.height = T;
  document.body.append(c);
  x = c.getContext('2d');
  window.kanvas = c;
  bab = {};
  return waktu.total;
};
window.gambar = (t) => {
  const b = waktu.bab.findLast((q) => t >= q.mulai - 1e-6);
  const d = (bab[b.id] ??= BAB[b.id](pengatur(b)));
  alat.bicara = kuat[Math.min(kuat.length - 1, Math.round(t * 30))];
  alat.ucap = b.kalimat.some((k) => t >= k.mulai - 0.05 && t <= k.selesai);
  alat.warna = WARNA_BAB[b.id][1];
  // Kamera dan benda diatur dulu; tulisan digambar setelah gambar 3D, jadi pemanggilannya ditunda.
  const tunda = [];
  const O = new Proxy(alat, { get: (o, k) => (typeof o[k] === 'function' ? (...a) => tunda.push([k, a]) : o[k]) });
  d.gambar(t, kamera, O);
  ren.render(d.scene, kamera);
  x.drawImage(ren.domElement, 0, 0);
  tunda.forEach(([k, a]) => alat[k](...a));
  kartuBab(t, b); peta(t, b); takarir(t, b);
  // sapuan lingkaran di awal bab
  const i = waktu.bab.indexOf(b);
  const sisa = b.selesai - t, lanjut = waktu.bab[i + 1];
  if (lanjut && sisa < 0.4) { x.beginPath(); x.arc(L / 2, T / 2, 1130 * halus(1 - sisa / 0.4), 0, 7); x.fillStyle = WARNA_BAB[lanjut.id][0]; x.fill(); }
  labelNama(x, L);
  if (!lanjut && sisa < 0.8) { x.fillStyle = `rgba(255,238,243,${1 - sisa / 0.8})`; x.fillRect(0, 0, L, T); }
};
window.jpeg = (t, q) => { window.gambar(t); return window.kanvas.toDataURL('image/jpeg', q); };
window.sampul = () => { const s = sampul(); let isi; s.gambar(kamera, { judulSampul: (...a) => (isi = a) }); ren.render(s.scene, kamera); x.drawImage(ren.domElement, 0, 0); alat.judulSampul(...isi); return window.kanvas.toDataURL('image/jpeg', 0.93); };
