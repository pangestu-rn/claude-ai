// Enam bab "WiFi penuh, tapi internet lemot. Kenapa?". Setiap bab: { scene, gambar(t, kamera, O) }.
import {
  TINTA, bahan, bola, campur, centang, cincin, grup, hadir, halus, hp, jamTangan, jepit, keluar, kotak, kotakBulat, kunci,
  lompat, maju, paket, panggung, papan, pipa, server, silang, tabung, taruh, tokoh, tulis,
} from '../buka-website/panggung.js';

const MERAH = '#b3261e', HIJAU = '#1f7f55', BIRU = '#3f6fc4', TERANG = '#2fbf7f', PUDAR = '#c5cde0';
const kam = (c, p, l) => { c.position.set(...p); c.lookAt(...l); };
const goyang = (t, i = 0, k = 0.06) => Math.sin(t * 1.8 + i * 1.7) * k;

// ---------- layar HP ----------
function ikonWifi(x, a, b, r, n, warna) {
  x.lineCap = 'round'; x.lineWidth = r * 0.2;
  for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(a, b, r * (0.42 + i * 0.32), -Math.PI * 0.75, -Math.PI * 0.25); x.strokeStyle = i < n ? warna : PUDAR; x.stroke(); }
  x.beginPath(); x.arc(a, b - r * 0.04, r * 0.14, 0, 7); x.fillStyle = warna; x.fill();
}
function layarHp(x, w, h, s) {
  const dasar = (q) => { x.fillStyle = q; x.fillRect(0, 0, w, h); };
  const status = (q = TINTA) => { tulis(x, '19.30', 46, 100, 36, q, 'left'); ikonWifi(x, w - 74, 116, 40, 3, q === TINTA ? HIJAU : '#5fe3a1'); };
  if (s.jenis === 'video') {
    dasar('#1b2440'); status('#ffffff');
    kotakBulat(x, 24, 330, w - 48, 420, 30, s.lancar ? '#8fd0ff' : '#33437a');
    if (s.lancar) {
      x.save(); x.beginPath(); x.roundRect(24, 330, w - 48, 420, 30); x.clip();
      x.fillStyle = '#ffd45e'; x.beginPath(); x.arc(450, 430, 52, 0, 7); x.fill();
      x.fillStyle = '#59c98f'; x.beginPath(); x.arc(170, 830, 240, 0, 7); x.arc(470, 860, 220, 0, 7); x.fill(); x.restore();
    } else {
      x.beginPath(); x.arc(w / 2, 540, 88, s.putar, s.putar + 4.4); x.lineWidth = 26; x.lineCap = 'round'; x.strokeStyle = '#ffffff'; x.stroke();
      tulis(x, 'Memuat...', w / 2, 690, 44, '#ffffff', 'center', 800);
    }
    kotakBulat(x, 24, 790, w - 48, 16, 8, '#46506e'); kotakBulat(x, 24, 790, (w - 48) * (s.lancar ?? 0.12), 16, 8, '#ff5a4d');
    for (const [y, k] of [[860, 0.8], [920, 0.5]]) kotakBulat(x, 24, y, (w - 48) * k, 34, 17, '#46506e');
  } else if (s.jenis === 'tes') {
    dasar('#eef3fb'); status();
    tulis(x, 'Tes kecepatan', w / 2, 240, 60, TINTA);
    x.lineWidth = 46; x.lineCap = 'butt';
    ['#e2574c', '#ffd05c', TERANG].forEach((q, i) => { x.beginPath(); x.arc(w / 2, 600, 200, Math.PI * (1 + i / 3), Math.PI * (1 + (i + 1) / 3) - 0.03); x.strokeStyle = q; x.stroke(); });
    const a = Math.PI * (1 + jepit(s.n / 60)); x.beginPath(); x.moveTo(w / 2, 600); x.lineTo(w / 2 + Math.cos(a) * 160, 600 + Math.sin(a) * 160); x.lineWidth = 18; x.lineCap = 'round'; x.strokeStyle = TINTA; x.stroke();
    x.beginPath(); x.arc(w / 2, 600, 24, 0, 7); x.fillStyle = TINTA; x.fill();
    tulis(x, String(s.n), w / 2, 770, 170, TINTA); tulis(x, 'Mbps', w / 2, 880, 52, '#5b6785', 'center', 800);
    kotakBulat(x, 80, 980, w - 160, 112, 56, s.jadi ? '#1f9d63' : BIRU); tulis(x, s.jadi ? 'Selesai' : 'Mengukur...', w / 2, 1039, 48, '#ffffff');
  } else if (s.jenis === 'unduh') {
    dasar('#fff6ea'); status(); tulis(x, 'Unduhan', w / 2, 230, 64, TINTA);
    [['Game baru', 0.36], ['Film HD', 0.58], ['Update HP', 0.22]].forEach(([q, k], i) => {
      const y = 320 + i * 250, j = s.jeda > i; kotakBulat(x, 34, y, w - 68, 214, 32, '#ffffff'); tulis(x, q, 72, y + 62, 48, TINTA, 'left');
      kotakBulat(x, 72, y + 112, w - 144, 22, 11, '#e3e8f3'); kotakBulat(x, 72, y + 112, (w - 144) * (k + (j ? 0 : s.p * 0.1)), 22, 11, j ? '#8a96b8' : '#d9772b');
      tulis(x, j ? 'Dijeda' : 'Mengunduh', 72, y + 172, 36, j ? HIJAU : '#b45309', 'left', 800);
    });
  } else if (s.jenis === 'wifi') {
    dasar('#eef3fb'); status(); tulis(x, 'Pilih WiFi', w / 2, 240, 64, TINTA);
    [['Rumah', '2,4 GHz'], ['Rumah-5GHz', '5 GHz']].forEach(([a, b], i) => {
      const y = 350 + i * 300, p = s.pilih === i; kotakBulat(x, 34, y, w - 68, 256, 36, p ? '#d5f3e2' : '#ffffff');
      ikonWifi(x, 130, y + 150, 74, 3, p ? HIJAU : BIRU); tulis(x, a, 222, y + 84, 56, TINTA, 'left', 900, 320); tulis(x, b, 222, y + 152, 46, '#5b6785', 'left', 800);
      if (p) tulis(x, 'Tersambung', 222, y + 212, 36, HIJAU, 'left', 800);
    });
  } else if (s.jenis === 'chat') {
    dasar('#e9eef8'); kotakBulat(x, 0, 0, w, 178, 0, '#33437a'); tulis(x, 'Penyedia internet', 40, 122, 44, '#ffffff', 'left');
    if (s.n > 0) { kotakBulat(x, 90, 220, w - 120, 420, 34, '#cdeedd'); ['Halo, internet saya', 'lambat. Ini hasil', 'tes dekat router:'].forEach((b, i) => tulis(x, b, 124, 276 + i * 58, 42, TINTA, 'left', 800, w - 180)); kotakBulat(x, 124, 446, w - 188, 160, 24, '#ffffff'); tulis(x, '12 Mbps', w / 2 + 30, 528, 80, MERAH); }
    if (s.n > 1) { kotakBulat(x, 30, 680, w - 120, 190, 34, '#ffffff'); ['Baik, kami cek', 'jaringannya, ya.'].forEach((b, i) => tulis(x, b, 66, 740 + i * 62, 46, TINTA, 'left', 800)); }
  }
}
const video = (t, lancar) => (lancar === undefined ? { jenis: 'video', putar: +(t * 5 % 6.283).toFixed(2) } : { jenis: 'video', lancar: +lancar.toFixed(3) });

// ---------- properti ----------
/** Tanda WiFi 3D. atur(jumlah batang, warna) */
function sinyal() {
  const g = grup(), B = Math.PI * 0.5, bt = [bola(0.2, TERANG, [0, 0.1, 0])];
  for (let i = 0; i < 3; i++) { const c = cincin(0.62 + i * 0.5, 0.15, TERANG, [0, 0, 0], B); c.rotation.z = Math.PI / 2 - B / 2; bt.push(c); }
  // ujung bulat supaya batang tidak terpotong datar
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const r = 0.62 + i * 0.5; bt[i + 1].add(bola(0.15, TERANG, [Math.cos(s > 0 ? B : 0) * r, Math.sin(s > 0 ? B : 0) * r, 0], 14)); }
  g.add(...bt);
  g.userData.atur = (n, warna = TERANG) => bt.forEach((b, i) => b.traverse((o) => { o.material = bahan(i <= n ? warna : '#dfe5f2'); }));
  return g;
}
/** Gelombang yang menyebar dari satu titik; arah = sudut pusatnya. */
function gelombang(warna, arah = Math.PI / 2, jumlah = 3) {
  const B = Math.PI * 0.42, c = Array.from({ length: jumlah }, () => { const a = cincin(1, 0.055, warna, [0, 0, 0], B); a.rotation.z = arah - B / 2; a.castShadow = false; return a; });
  const g = grup(...c);
  g.userData.atur = (t, jauh = 1.6, warna2) => c.forEach((a, i) => { const k = (t * 0.7 + i / jumlah) % 1; a.scale.setScalar(0.25 + k * jauh); a.visible = k < 0.93; if (warna2) a.material = bahan(warna2); });
  return g;
}
function spido() {
  const d = tabung(1.3, 1.3, 0.2, '#ffffff', [0, 0, 0], 48); d.rotation.x = Math.PI / 2;
  const g = grup(d, cincin(1.3, 0.12, '#2a3963', [0, 0, 0]));
  ['#2fbf7f', '#ffd05c', '#e2574c'].forEach((w, i) => { const a = cincin(0.92, 0.12, w, [0, -0.12, 0.12], Math.PI / 3 - 0.06); a.rotation.z = (i * Math.PI) / 3 + 0.03; g.add(a); });
  const j = grup(kotak(0.11, 0.85, 0.08, TINTA, [0, 0.36, 0], 0.04), bola(0.15, TINTA, [0, 0, 0], 16)); j.position.set(0, -0.12, 0.26); g.add(j);
  const p = papan(1.0, 0.36, [['Mbps', 0.24, '#5b6785']], { tebal: 0.04 }); p.position.set(0, -0.66, 0.12); g.add(p);
  g.userData.atur = (k) => { j.rotation.z = campur(1.35, -1.35, jepit(k)); };
  return g;
}
/** Router bertokoh: mata, antena, dan lampu. */
function ruter() {
  const g = grup(kotak(2.3, 1.0, 1.1, '#ffffff', [0, 0.6, 0], 0.22), kotak(2.0, 0.14, 0.9, '#33437a', [0, 0.1, 0], 0.05));
  for (const x of [-0.8, 0.8]) { const a = grup(kotak(0.13, 1.25, 0.13, '#2a3963', [0, 0.6, 0], 0.05), bola(0.12, '#2a3963', [0, 1.22, 0], 14)); a.position.set(x, 1.0, -0.2); a.rotation.z = -x * 0.22; g.add(a); }
  const mata = [-0.36, 0.36].map((x) => { const m = grup(bola(0.13, '#20222b', [0, 0, 0], 16), bola(0.045, '#ffffff', [-0.04, 0.05, 0.1], 8)); m.scale.z = 0.4; m.position.set(x, 0.76, 0.56); g.add(m); return m; });
  const mulut = cincin(0.12, 0.03, '#20222b', [0, 0.66, 0.56], Math.PI); g.add(mulut);
  const led = [0, 1, 2, 3].map((i) => { const l = kotak(0.17, 0.09, 0.04, TERANG, [-0.39 + i * 0.26, 0.3, 0.55], 0.02); g.add(l); return l; });
  g.userData.atur = (t, { cemas = 0, mati = 0, lihat = 0 } = {}) => {
    mata.forEach((m, i) => { m.scale.y = mati || (t + 1.3) % 3.1 < 0.12 ? 0.12 : 1; m.position.x = (i ? 0.36 : -0.36) + lihat * 0.1; });
    mulut.rotation.z = cemas ? 0 : Math.PI; mulut.position.set(lihat * 0.1, cemas ? 0.5 : 0.62, 0.56); mulut.visible = !mati;
    led.forEach((l, i) => { l.material = bahan(mati ? '#8a96b8' : cemas && i === 3 ? '#e2574c' : Math.sin(t * 9 + i * 2) > -0.6 ? TERANG : '#a9e5c8'); });
  };
  g.userData.atur(0);
  return g;
}
const label = (teks, w, warna, u = 0.3, tinta = '#ffffff') => papan(w, u * 1.75, [[teks, u, tinta]], { warna, tebal: 0.12 });
function mobil(w) {
  const g = grup(kotak(1.0, 0.34, 0.56, w, [0, 0.32, 0], 0.12), kotak(0.56, 0.32, 0.48, '#dff1ff', [-0.04, 0.6, 0], 0.1), kotak(0.5, 0.07, 0.5, w, [-0.04, 0.77, 0], 0.03));
  for (const x of [-0.3, 0.3]) for (const z of [-0.27, 0.27]) { const r = tabung(0.15, 0.15, 0.1, '#20222b', [x, 0.16, z], 18); r.rotation.x = Math.PI / 2; g.add(r); }
  return g;
}
function rumah(w, atap) {
  const a = tabung(0.02, 1.32, 0.95, atap, [0, 1.95, 0], 4); a.rotation.y = Math.PI / 4;
  return grup(kotak(1.7, 1.5, 1.5, w, [0, 0.75, 0], 0.08), a, kotak(0.42, 0.78, 0.06, '#8a5a2b', [-0.38, 0.4, 0.76], 0.04), kotak(0.46, 0.46, 0.06, '#fff3b8', [0.38, 0.85, 0.76], 0.04));
}
const orangLain = (jaket, rambut, rambut2, panjang) => tokoh({ jaket, rambut, rambut2, panjang, kacamata: false, kumis: false, celana: '#4a5270' });
const penyedia = () => server('PENYEDIA', '#33437a');

/** Dua jalur: HP, router, dan penyedia internet, dengan paket yang berjalan di atas kabel. */
const HPX = -2.75, RX = 0.15, PX = 4.45, KY = 1.05;
function duaJalur(scene) {
  const h = hp(layarHp, video(0)), r = ruter(), p = penyedia(), g = gelombang(TERANG, Math.PI);
  const kabel = pipa([[RX + 1.0, 0.6, 0], [RX + 1.45, KY - 0.12, 0.1], [2.4, KY - 0.16, 0.1], [PX - 1.2, KY - 0.12, 0.1], [PX - 0.6, 0.8, 0]], 0.09, bahan('#2a3963'));
  const pk = Array.from({ length: 4 }, (_, i) => paket(['#ffb648', '#7cc6f5', '#f59ab5', '#8fd18a'][i]));
  const kecil = Array.from({ length: 3 }, (_, i) => paket(['#ffb648', '#7cc6f5', '#f59ab5'][i]));
  const l1 = label('Jalur 1: WiFi', 2.35, HIJAU, 0.3), l2 = label('Jalur 2: kabel', 2.35, BIRU, 0.3);
  const alas = [kotak(1.6, 0.5, 1.2, '#ffffff', [0, 0.25, 0], 0.12)];
  const tumpu = grup(...alas);
  scene.add(h, r, p, g, kabel, l1, l2, tumpu, ...pk, ...kecil);
  return (t, { ada1 = 1, ada2 = 1, macet = 0, adaHp = 1, layar, sorot1 = 0, sorot2 = 0 }) => {
    const lebih = macet > 0.5;
    taruh(tumpu, [HPX, 0, 0], adaHp); taruh(h, [HPX, 1.72 + goyang(t, 0, 0.03), 0.1], 0.58 * adaHp, 0.08); h.userData.layar(layar);
    taruh(r, [RX, 0, 0], 1); r.userData.atur(t, { cemas: lebih, lihat: lebih ? 0.8 : 0 });
    taruh(g, [RX - 1.2, 1.7, 0.1], ada1); g.userData.atur(t, 1.15);
    taruh(p, [PX, 0, -0.4], 0.8 * ada2, -0.2); p.userData.atur(t, { sibuk: lebih ? 1 : 0.4, panas: macet, lihat: [-0.7, 0], cemas: macet });
    kabel.visible = ada2 > 0.5; kabel.material = bahan(lebih ? '#d8453a' : '#2a3963');
    pk.forEach((o, i) => {
      const jalan = 3.3 - ((t * 0.75 + i * 0.55) % 2.2), berhenti = 1.55 + i * 0.52, x = campur(jalan, berhenti, macet), tepi = jepit(Math.min(x - 1.1, 3.35 - x) / 0.2);
      taruh(o, [x, KY - 0.04, 0.1], 0.5 * ada2 * campur(tepi, 1, macet), 0); o.userData.atur(t + i, { jalan: 1 - macet, lihat: [-0.6, 0], cemas: macet });
      o.position.x += macet * Math.sin(t * 22 + i) * 0.015;
    });
    kecil.forEach((o, i) => { const k = (t * 0.5 + i / 3) % 1; taruh(o, lompat([RX - 1.0, 1.5, 0.5], [HPX + 0.4, 1.7, 0.5], 0.35, k), 0.3 * ada1 * (1 - macet) * jepit(Math.min(k, 1 - k) * 8)); });
    taruh(l1, [-1.05, 3.15, 0.3], ada1 * (0.85 + 0.15 * sorot1)); taruh(l2, [2.15, 2.3, 0.4], ada2 * (0.85 + 0.15 * sorot2));
  };
}

// ---------- 0. pembuka ----------
function pembuka(K) {
  const scene = panggung({ atas: '#a9e0f5', bawah: '#e6f7fd', tirai: '#80c9e8', lantai: '#cbeaf6' });
  const orang = tokoh(), h = hp(layarHp, video(0)), w = sinyal(), sp = spido(), beda = grup(kotak(0.9, 0.18, 0.18, TINTA, [0, 0.2, 0], 0.06), kotak(0.9, 0.18, 0.18, TINTA, [0, -0.2, 0], 0.06), kotak(0.16, 1.15, 0.16, '#e2574c', [0, 0, 0.06], 0.05)); beda.children[2].rotation.z = -0.5;
  const lw = label('Sinyal', 1.7, HIJAU, 0.34), ls = label('Kecepatan', 2.2, MERAH, 0.34);
  scene.add(orang, h, w, sp, beda, lw, ls);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), judul = K.E(3) + 0.1;
  return { scene, gambar(t, c, O) {
    taruh(orang, [campur(-3.0, -3.55, halus(maju(t, judul, 0.7))), 0, 0.3], 1);
    orang.userData.atur(t, { kiri: t > s1 && t < s2 ? 'atas' : 'turun', kanan: t < s1 ? 'tunjuk' : t < s2 ? 'atas' : t < s3 ? 'jelas' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [t > judul ? 0.2 : 0.7, 0], kejut: hadir(t, s1 - 0.1, s2), senyum: t > s3 });
    taruh(h, [0.75, 2.55 + goyang(t), 0], 1.12 * hadir(t, 0.05, s2 - 0.05), -0.08); h.userData.layar(video(t));
    const pj = halus(maju(t, s2 - 0.15, 0.5));
    taruh(w, [campur(3.9, 0.15, pj), 2.55 + goyang(t, 1), 0.2], campur(1.0, 0.92, pj) * hadir(t, 0.3, s3 - 0.1)); w.userData.atur(t < s2 ? Math.min(3, Math.floor((t - 0.5) * 6)) : 3); w.rotation.y = Math.sin(t * 1.4) * 0.15;
    taruh(lw, [0.15, 1.75, 0.3], hadir(t, s2 + 0.2, s3 - 0.1));
    taruh(beda, [2.05, 3.0, 0.3], 0.85 * hadir(t, K.W(2, 'tidak') - 0.1, s3 - 0.1));
    taruh(sp, [4.1, 3.1 + goyang(t, 2), 0.2], 0.88 * hadir(t, K.W(2, 'mengukur') - 0.1, s3 - 0.1), -0.1); sp.userData.atur(0.12 + Math.sin(t * 7) * 0.03);
    taruh(ls, [4.1, 1.55, 0.3], hadir(t, K.W(2, 'kecepatan') - 0.1, s3 - 0.1));
    kam(c, kunci(t, [[0, [0, 3.1, 12.8]], [s1 - 0.1, [0.1, 3, 11.9]], [s1 + 0.25, [0.1, 3, 11.2]], [s2, [0.2, 3, 11.8]], [judul, [0, 3.1, 11.8]], [judul + 3.5, [0, 3.1, 11.4]]]), [0, 2.45, 0]);
    O.gelembung('Kok lemot?', orang, [0, 4.75, 0], hadir(t, s1, s2 - 0.1), '#ffd45e');
    if (t > s3) O.judulBesar(['WiFi penuh,', 'internet', 'lemot?'], 'CARI TAHU MACETNYA DI MANA', 1210, 380, maju(t, s3 + 0.3, 0.9), '#0f4f6e');
  } };
}

// ---------- 1. dua jalur ----------
function jalur(K) {
  const scene = panggung({ atas: '#cdbcf8', bawah: '#efe8fe', tirai: '#a68ff0', lantai: '#dfd4fa' });
  const atur = duaJalur(scene), orang = tokoh(), w = sinyal();
  scene.add(orang, w);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), udara = K.W(1, 'lewat'), kabel = K.W(2, 'biasanya'), mc = K.W(4, 'jalur');
  return { scene, gambar(t, c, O) {
    const macet = halus(maju(t, mc, 0.5));
    atur(t, { adaHp: hadir(t, s0 - 0.2), ada1: hadir(t, K.W(1, 'dari')), ada2: hadir(t, K.W(2, 'dari')), macet, sorot1: hadir(t, s1, s2) + hadir(t, s3, s4), sorot2: hadir(t, s2, s3) + hadir(t, s4), layar: t > mc + 0.3 ? video(t) : video(t, jepit((t - s0) / 30) + 0.1) });
    taruh(orang, [-4.75, 0, 0.3], 0.82, 0.25);
    orang.userData.atur(t, { kanan: t > s3 && t < s4 ? 'jelas' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.8, 0], senyum: t < mc, kejut: macet * 0.8 });
    taruh(w, [HPX, 3.6 + goyang(t, 1), 0.4], 0.62 * hadir(t, K.W(3, 'tanda') - 0.1)); w.userData.atur(t < s4 ? Math.min(3, Math.floor((t - K.W(3, 'tanda')) * 4)) : 3);
    kam(c, kunci(t, [[K.mulai, [0, 3.1, 13.2]], [s1, [0, 3, 12.5]], [s1 + 0.7, [-0.8, 3, 11.4]], [s2, [-0.8, 3, 11.4]], [s2 + 0.7, [0.25, 3, 12.1]], [s3, [0.2, 3, 12.1]], [s3 + 0.7, [-0.7, 3, 11.4]], [s4, [-0.6, 3, 11.4]], [s4 + 0.8, [0, 3, 12.4]], [K.selesai, [0, 3, 12]]]),
      kunci(t, [[s1, [0, 2.35, 0]], [s1 + 0.7, [-0.8, 2.35, 0]], [s2, [-0.8, 2.35, 0]], [s2 + 0.7, [0.25, 2.35, 0]], [s3, [0.2, 2.35, 0]], [s3 + 0.7, [-0.7, 2.35, 0]], [s4, [-0.6, 2.35, 0]], [s4 + 0.8, [0, 2.35, 0]]]));
    O.lencana('Lewat udara', 960, 190, hadir(t, udara, s2 - 0.2)); O.lencana('Lewat kabel', 1130, 190, hadir(t, kabel, s3 - 0.2));
    O.lencana('Cuma mengukur jalur 1', 1200, 190, hadir(t, K.W(3, 'cuma'), s4 - 0.2));
    O.lencana('Sinyal penuh, internet macet', 1160, 190, hadir(t, K.W(4, 'tandanya')));
  } };
}

// ---------- 2. biang macet ----------
function macet(K) {
  const scene = panggung({ atas: '#ffb9a3', bawah: '#ffe9df', tirai: '#f58d70', lantai: '#f9d5c6' });
  const orang = tokoh(), W = ['#7cc6f5', '#c3a6f5', '#ffb648'], NM = ['Nonton', 'Main game', 'Unduh file'], POR = [0.27, 0.13, 0.6], KK = ['nonton', 'main', 'mengunduh'];
  const org = [orangLain('#e8638c', '#6b4a3a', '#8a6350', true), orangLain('#a78bf0', '#2b3046', '#394060'), orangLain('#d9772b', '#4a332a', '#74503f')];
  const nama = NM.map((q, i) => label(q, 1.95, W[i], 0.29, TINTA)), LB = 7.2;
  const rangka = kotak(LB + 0.24, 0.92, 0.3, '#ffffff', [0, 0, 0], 0.14), isi = POR.map((_, i) => kotak(1, 0.68, 0.3, W[i], [0, 0, 0.08], 0.05)), jt = label('Jatah internet serumah', 3.7, TINTA, 0.3);
  const tanya = [0, 1, 2].map((i) => papan(1.35, 1.35, [['?', 0.9, ['#c2410c', BIRU, HIJAU][i]]], {}));
  const RW = [['#fff3cf', '#5fb8f0'], ['#e4f3d8', '#e2574c'], ['#ffe0ea', '#a78bf0'], ['#dff1ff', '#59c98f']], rm = RW.map((q) => rumah(...q)), gl = rm.map(() => gelombang('#e2574c')), kamu = label('Rumahmu', 1.6, TINTA, 0.28);
  const p = penyedia(), r = ruter(), x3 = silang(), kabel = pipa([[-0.1, 0.6, 0], [0.8, 0.35, 0.3], [1.7, 0.5, 0.2], [2.8, 0.8, -0.1]], 0.1, bahan('#2a3963'));
  scene.add(orang, ...org, ...nama, rangka, ...isi, jt, ...tanya, ...rm, ...gl, kamu, p, r, x3, kabel);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), gilir = K.W(4, 'harus');
  return { scene, gambar(t, c, O) {
    const kanan = t < s3 - 0.2 || t > s5 - 0.2;
    taruh(orang, [t < s1 - 0.15 ? -3.2 : -4.55, 0, 0.3], (t < s1 - 0.15 ? 1 : 0.85) * (kanan ? (t > s5 - 0.2 ? hadir(t, s5 - 0.1) : 1 - halus(maju(t, s3 - 0.4, 0.2))) : 0), 0.2);
    orang.userData.atur(t, { kanan: t < s1 ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, t < s1 ? 0.4 : 0] });
    tanya.forEach((o, i) => { taruh(o, [-0.4 + i * 2.0, 2.7 + Math.sin(t * 3 + i) * 0.15, 0], hadir(t, s0 - 0.2 + i * 0.15, s1 - 0.1)); o.rotation.z = Math.sin(t * 2 + i) * 0.08; });
    // jatah internet dibagi bertiga
    const a = hadir(t, s1, s3 - 0.15); let kiri = 0;
    taruh(rangka, [0.75, 4.25, 0], a); taruh(jt, [0.75, 5.05, 0], hadir(t, K.W(2, 'padahal') - 0.1, s3 - 0.15));
    org.forEach((o, i) => {
      const m = K.W(2, KK[i]) - 0.1, X = -1.95 + i * 2.75; taruh(o, [X, 0, 0], 0.86 * hadir(t, s1 + 0.15 + i * 0.12, s3 - 0.15)); o.userData.atur(t, { kiri: 'depan', kanan: 'depan', lihat: [0, t > K.W(2, 'padahal') ? 0.9 : -0.7], senyum: true, kejut: hadir(t, K.W(2, 'padahal'), s3) * 0.6 });
      taruh(nama[i], [X, 0.95, 1.15], hadir(t, m, s3 - 0.15));
      const l = Math.max(0.001, POR[i] * LB * keluar(maju(t, m, 0.7))) * (a > 0.9 ? 1 : 0); isi[i].position.set(0.75 - LB / 2 + kiri + l / 2, 4.25, 0.08); isi[i].scale.set(Math.max(0.001, l - 0.05), 1, 1); isi[i].visible = l > 0.06 && t > s1 && t < s3 - 0.15; kiri += l;
    });
    // tetangga memakai saluran yang sama secara bergantian
    const g = Math.floor((t - gilir) / 0.55) % 4;
    rm.forEach((o, i) => {
      const X = -4.05 + i * 2.7, n = hadir(t, s3 - 0.1 + i * 0.12, s5 - 0.25); taruh(o, [X, 0, -0.5], 1.12 * n, (1.5 - i) * 0.08);
      const aktif = t < gilir || g === i; taruh(gl[i], [X, 2.7, 0.1], n * (aktif ? 1 : 0)); gl[i].userData.atur(t + i * 0.2, t < gilir ? 1.75 : 1.2, t < gilir ? '#e2574c' : TERANG);
    });
    taruh(kamu, [-1.3, 1.5, 0.75], hadir(t, s3 + 0.4, s5 - 0.25));
    // gangguan penyedia
    const d = hadir(t, s5 - 0.1); taruh(r, [-1.1, 0, 0], 0.95 * d); r.userData.atur(t, { cemas: 1, lihat: 0.9 });
    taruh(p, [3.9, 0, -0.3], 1.05 * d, -0.2); p.userData.atur(t, { sibuk: 0.2, panas: 1, cemas: 1, mati: Math.sin(t * 12) > 0 ? 1 : 0, lihat: [-0.6, 0] });
    kabel.visible = d > 0.5; taruh(x3, [1.35, 1.0, 0.7], 0.95 * hadir(t, K.W(5, 'gangguan')));
    kam(c, kunci(t, [[K.mulai, [0, 3, 12.8]], [s1, [0, 3, 11.8]], [s1 + 0.6, [0, 3.1, 12.4]], [s3, [0, 3.1, 11.9]], [s4, [0, 3.2, 12.6]], [s5, [0, 3.1, 12]], [K.selesai, [0, 3, 11.8]]]), [0, 2.45, 0]);
    O.lencana('Saluran udaranya sama', 960, 190, hadir(t, K.W(4, 'saluran'), gilir - 0.05)); O.lencana('Harus bergantian', 960, 190, hadir(t, gilir + 0.05, s5 - 0.3));
    O.lencana('Gangguan penyedia', 960, 190, hadir(t, K.W(5, 'gangguan')));
  } };
}

// ---------- 3. tiga solusi ----------
function solusi(K) {
  const scene = panggung({ atas: '#a4ecbf', bawah: '#e4faec', tirai: '#74d49a', lantai: '#c9f0d8' });
  const orang = tokoh(), r = ruter(), h = hp(layarHp, { jenis: 'tes', n: 0 }), W = ['#ff9f8f', '#ffd05c', '#7cc6f5'];
  const no = W.map((w, i) => papan(1.6, 1.8, [[String(i + 1), 1.15]], { warna: w, tebal: 0.4 }));
  const pB = kotak(1.5, 1, 1.1, TERANG, [0, 0, 0], 0.1), hB = kotak(1.5, 1, 1.1, '#e2574c', [0, 0, 0], 0.1), pL = papan(2.1, 0.95, [['Paketmu', 0.26, '#5b6785'], ['50 Mbps', 0.4, HIJAU]], {}), hL = papan(2.1, 0.95, [['Hasil tes', 0.26, '#5b6785'], ['12 Mbps', 0.4, MERAH]], {});
  const tv = grup(kotak(2.0, 1.25, 0.14, '#1b2440', [0, 0.95, 0], 0.08), kotak(1.8, 1.05, 0.04, '#7cc6f5', [0, 0.95, 0.07], 0.04), kotak(0.7, 0.26, 0.4, '#1b2440', [0, 0.14, 0], 0.06)), lap = grup(kotak(1.7, 1.1, 0.1, '#2a3963', [0, 0.72, 0], 0.07), kotak(1.5, 0.92, 0.04, '#ffd8a8', [0, 0.72, 0.05], 0.04), kotak(1.8, 0.1, 0.95, '#dfe5f2', [0, 0.08, 0.45], 0.04)), no2 = [silang(), silang()];
  // dua jalan: 2,4 GHz panjang dan padat, 5 GHz lengang tetapi pendek
  const jalan = ['#6b7590', '#33437a'].map((w) => kotak(1, 0.22, 1.15, w, [0, 0, 0], 0.08)), garis = [0, 1].map(() => Array.from({ length: 11 }, () => kotak(0.34, 0.03, 0.07, '#ffffff', [0, 0, 0], 0.01)));
  const MW = ['#ff8f6b', '#ffd05c', '#a78bf0', '#f59ab5', '#59c98f', '#5fb8f0', '#e2574c'], padat = MW.map((w) => mobil(w)), cepat = ['#ffd05c', '#ff8f6b', '#59c98f'].map((w) => mobil(w));
  const l24 = papan(1.7, 0.72, [['2,4 GHz', 0.4, '#ffffff']], { warna: '#5b6785' }), l5 = papan(1.7, 0.72, [['5 GHz', 0.4, '#ffffff']], { warna: HIJAU }), ya = centang();
  scene.add(orang, r, h, ...no, pB, hB, pL, hL, tv, lap, ...no2, ...jalan, ...garis.flat(), ...padat, ...cepat, l24, l5, ya);
  const s0 = K.S(0), s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), s5 = K.S(5), s6 = K.S(6), pj = K.W(6, 'jangkauannya'), pt = K.W(3, 'putuskan');
  return { scene, gambar(t, c, O) {
    const diJalan = t > s5 - 0.2;
    taruh(orang, [t < s1 - 0.15 ? -3.3 : -3.75, 0, 0.3], (1 - halus(maju(t, s5 - 0.4, 0.25))) * 0.98, 0.15);
    orang.userData.atur(t, { kanan: t > s2 && t < s3 ? 'jelas' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.7, 0], senyum: true });
    no.forEach((o, i) => { taruh(o, [-0.5 + i * 2.15, 2.4 + Math.sin(t * 3 + i) * 0.1, 0], hadir(t, s0 - 0.1 + i * 0.2, s1 - 0.1)); o.rotation.y = Math.sin(t * 1.6 + i) * 0.25; });
    // layar HP dipakai bergantian untuk ketiga solusi
    const n = Math.round(kunci(t, [[s1 + 0.4, 0], [s1 + 1.0, 21], [s1 + 1.5, 9], [s1 + 2.1, 12]]));
    const mulai = t < s2 - 0.1 ? [s1, s2 - 0.05, -0.55] : t < s4 - 0.1 ? [s3, s4 - 0.05, -0.55] : [s4, s5 - 0.15, -0.4];
    taruh(h, [mulai[2], 2.5 + goyang(t), 0.2], 1.08 * hadir(t, mulai[0], mulai[1]), 0.06);
    h.userData.layar(t < s3 - 0.2 ? { jenis: 'tes', n, jadi: t > s1 + 2.0 ? 1 : 0 } : t < s4 - 0.1 ? { jenis: 'unduh', p: +jepit((t - s3) / 4).toFixed(2), jeda: Math.max(0, Math.floor((t - K.W(3, 'jeda')) / 0.35)) } : { jenis: 'wifi', pilih: t > K.W(4, 'WiFi') + 0.4 ? 1 : 0 });
    taruh(r, [3.2, 0.0, 0], 1.15 * hadir(t, s1 + 0.1, s2 - 0.05) + 1.05 * hadir(t, s4 + 0.1, s5 - 0.15), -0.2); r.userData.atur(t, { lihat: -0.7 });
    // perbandingan paket dan hasil
    const b = hadir(t, s2, s3 - 0.1), tp = 2.5 * keluar(maju(t, s2 + 0.1, 0.8)), th = 0.6 * keluar(maju(t, s2 + 0.3, 0.6));
    for (const [o, X, q] of [[pB, 2.9, tp], [hB, 0.1, th]]) { taruh(o, [X, q / 2, 0], b); o.scale.y = Math.max(0.001, q * b); }
    taruh(pL, [2.9, tp + 0.7, 0.1], hadir(t, K.W(2, 'paket'), s3 - 0.1)); taruh(hL, [0.1, th + 0.7, 0.1], hadir(t, K.W(2, 'hasilnya'), s3 - 0.1));
    // perangkat yang diputus
    taruh(tv, [3.0, 2.55, -0.3], hadir(t, pt - 0.2, s4 - 0.05), -0.12); taruh(lap, [3.1, 0.3, 0.3], hadir(t, pt, s4 - 0.05), -0.12);
    no2.forEach((o, i) => taruh(o, [3.05, i ? 1.0 : 3.5, 0.9], 0.75 * hadir(t, K.W(3, 'tidak') + i * 0.25, s4 - 0.05)));
    // jalan
    const pendek = halus(maju(t, pj, 0.7)), PJ = [9.0, campur(9.0, 4.4, pendek)], Y = [3.05, 1.0], K0 = -4.5;
    jalan.forEach((o, i) => {
      const v = hadir(t, s5 - 0.15 + i * 0.12); taruh(o, [K0 + PJ[i] / 2, Y[i], 0], v); o.scale.x = PJ[i] * v;
      garis[i].forEach((q, j) => { const X = K0 + 0.5 + j * 0.82; taruh(q, [X, Y[i] + 0.115, 0.05], X < K0 + PJ[i] - 0.3 ? v : 0); });
    });
    padat.forEach((o, i) => taruh(o, [K0 + 0.75 + i * 1.24 + Math.max(0, Math.sin(t * 2.2 - i * 0.7)) * 0.08, Y[0] + 0.11, 0.05], 1.02 * hadir(t, s5 + i * 0.05)));
    cepat.forEach((o, i) => { const k = (t * 0.75 + i / 3) % 1; taruh(o, [K0 + 0.4 + k * (PJ[1] - 0.8), Y[1] + 0.11, 0.05], diJalan ? 1.02 * jepit(Math.min(k, 1 - k) * 12) : 0); });
    taruh(l24, [-3.7, Y[0] - 0.42, 0.75], hadir(t, s5)); taruh(l5, [-3.7, Y[1] - 0.42, 0.75], hadir(t, s5 + 0.1));
    taruh(ya, [campur(5.0, K0 + 5.1, pendek), Y[1] + 0.45, 0.2], 0.75 * hadir(t, K.W(5, 'cepat')));
    kam(c, kunci(t, [[K.mulai, [0, 3, 12.8]], [s1, [0, 3, 11.8]], [s2, [0.1, 3, 11.4]], [s3, [0.1, 3, 11.7]], [s4, [0.1, 3, 11.4]], [s5 - 0.2, [0.1, 3, 11.6]], [s5 + 0.3, [0, 3.6, 12.6]], [K.selesai, [0, 3.6, 12]]]), [0, 2.45, 0]);
    O.lencana('1. Tes di dekat router', 1400, 170, hadir(t, s1 + 0.2, s2 - 0.1)); O.lencana('Angka ini hanya contoh', 1130, 190, hadir(t, s2 + 0.5, s3 - 0.1));
    O.lencana('2. Kurangi pemakaian', 1400, 160, hadir(t, s3 + 0.2, s4 - 0.1)); O.lencana('3. Pakai WiFi 5 GHz', 1400, 170, hadir(t, s4 + 0.2, s5 - 0.2));
    O.lencana('Lebih cepat, lebih sepi', 960, 190, hadir(t, s5 + 0.3, s6 - 0.1)); O.lencana('Jangkauan 5 GHz lebih pendek', 960, 190, hadir(t, pj));
  } };
}

// ---------- 4. masih lemot ----------
function masih(K) {
  const scene = panggung({ atas: '#ffe08a', bawah: '#fff3cf', tirai: '#f7c24d', lantai: '#f7e3ae' });
  const lama = grup(), satu = grup(), tiga = grup(); scene.add(satu, lama, tiga);
  const atur = duaJalur(lama), orang = tokoh(), r = ruter(), jam = jamTangan(), h = hp(layarHp, { jenis: 'chat', n: 0 }), cs = orangLain('#59c98f', '#2b3046', '#394060', true);
  cs.userData.kepala.add(cincin(1.08, 0.09, '#2a3963', [0, 1.0, 0.1], Math.PI), bola(0.24, '#2a3963', [-1.08, 0.85, 0.1], 16), bola(0.24, '#2a3963', [1.08, 0.85, 0.1], 16), kotak(0.55, 0.07, 0.07, '#2a3963', [0.78, 0.36, 0.78], 0.02));
  const stop = grup(kotak(1.3, 1.3, 0.22, '#ffffff', [0, 0, 0], 0.18), bola(0.12, '#5b6785', [-0.24, 0, 0.1], 14), bola(0.12, '#5b6785', [0.24, 0, 0.1], 14));
  const colok = grup(kotak(0.62, 0.5, 0.5, '#2a3963', [0.1, 0, 0], 0.1), kotak(0.34, 0.09, 0.09, '#cfd6e4', [-0.35, 0, 0.13], 0.02), kotak(0.34, 0.09, 0.09, '#cfd6e4', [-0.35, 0, -0.13], 0.02));
  const ruas = Array.from({ length: 16 }, () => bola(0.075, '#2a3963', [0, 0, 0], 10));
  satu.add(r, jam, stop, colok, ...ruas); tiga.add(h, cs); scene.add(orang);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), tunggu = K.W(1, 'tunggu'), nyala = K.W(1, 'nyalakan') + 0.1, mc = K.W(2, 'kemungkinan');
  return { scene, gambar(t, c, O) {
    satu.visible = t < s2 - 0.1; lama.visible = !satu.visible && t < s3 - 0.1; tiga.visible = t >= s3 - 0.1;
    taruh(orang, [lama.visible ? -4.75 : -3.7, 0, 0.3], lama.visible ? 0.82 : 0.96, 0.2);
    orang.userData.atur(t, { kanan: t > tunggu && t < nyala ? 'pikir' : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: [0.8, 0], senyum: true });
    if (satu.visible) {
      const lepas = keluar(maju(t, s1 + 0.1, 0.4)) * (1 - halus(maju(t, nyala - 0.35, 0.35))), mati = t > s1 + 0.25 && t < nyala + 0.05;
      taruh(r, [-0.2, 0, 0.2], 1.25 + 0.12 * hadir(t, nyala, nyala + 0.7)); r.userData.atur(t, { mati, cemas: t < s1, lihat: 0 });
      taruh(stop, [3.1, 1.2, -0.3], 1); stop.rotation.y = 0.5;
      const cx = 3.45 + lepas * 0.95, cy = 1.2 - lepas * 0.35; taruh(colok, [cx, cy, 0.35], 1, -0.2);
      ruas.forEach((o, i) => { const k = i / 15; taruh(o, [campur(1.2, cx + 0.45, k), campur(0.35, cy, k) - Math.sin(k * Math.PI) * 0.28, campur(0.5, 0.7, k)], 1); });
      taruh(jam, [3.3, 3.35, 0], 0.88 * hadir(t, tunggu - 0.1, nyala - 0.1), -0.1); jam.userData.jarum.rotation.z = -Math.PI * 2 * halus(maju(t, tunggu, nyala - tunggu - 0.2));
    }
    if (lama.visible) atur(t, { macet: 1, ada1: 1, sorot2: hadir(t, mc), layar: { jenis: 'tes', n: 12, jadi: 1 } });
    if (tiga.visible) { taruh(h, [-0.2, 2.5 + goyang(t), 0.2], 1.08 * hadir(t, s3 - 0.1), 0.05); h.userData.layar({ jenis: 'chat', n: t > K.W(3, 'hubungi') + 0.9 ? 2 : t > s3 + 0.4 ? 1 : 0 }); taruh(cs, [3.6, 0, 0], 0.9 * hadir(t, K.W(3, 'hubungi') - 0.1), -0.25); cs.userData.atur(t, { kiri: 'jelas', kanan: 'turun', lihat: [-0.7, 0], senyum: true }); }
    kam(c, kunci(t, [[K.mulai, [0, 3, 12.6]], [s1, [0, 3, 11.8]], [s2 - 0.1, [0, 3, 11.2]], [s2 + 0.1, [0, 3, 12.6]], [mc, [0, 3, 12.4]], [mc + 0.7, [0.25, 3, 12]], [s3 - 0.15, [0.25, 3, 12]], [s3, [0, 3, 11.8]], [K.selesai, [0, 3, 11.2]]]), kunci(t, [[mc, [0, 2.4, 0]], [mc + 0.7, [0.25, 2.4, 0]], [s3 - 0.15, [0.25, 2.4, 0]], [s3, [0, 2.4, 0]]]));
    O.lencana('Tunggu sekitar 1 menit', 930, 190, hadir(t, tunggu, nyala - 0.1)); O.lencana('Nyalakan lagi', 1130, 190, hadir(t, nyala, s2 - 0.1));
    O.lencana('Macetnya di jalur 2', 1000, 190, hadir(t, K.W(2, 'masalahnya'), s3 - 0.2), 'kemungkinan besar');
    O.lencana('Kirim hasil tesnya', 1400, 150, hadir(t, s3 + 0.3));
  } };
}

// ---------- 5. penutup ----------
function penutup(K) {
  const scene = panggung({ atas: '#ffc3d6', bawah: '#ffeef3', tirai: '#f493b3', lantai: '#fbdbe5' });
  const orang = tokoh(), w = sinyal(), sp = spido(), teman = orangLain('#d9772b', '#2b3046', '#394060'), r = ruter();
  const lapak = [['Sinyal', '#8fd18a'], ['Kecepatan', '#ffd05c']].map(([q, W]) => grup(kotak(2.7, 0.7, 1.4, W, [0, 0.35, 0], 0.12), taruh(papan(2.4, 0.54, [[q, 0.34]], { tebal: 0.06, r: 0.08 }), [0, 0.35, 0.73])));
  scene.add(orang, w, sp, teman, r, ...lapak);
  const s1 = K.S(1), s2 = K.S(2), s3 = K.S(3), s4 = K.S(4), akhir = K.E(4) + 0.2;
  return { scene, gambar(t, c, O) {
    const dadah = t > s4 - 0.1;
    taruh(orang, [campur(-3.8, -3.3, halus(maju(t, akhir, 0.7))), 0, 0.2], 1);
    orang.userData.atur(t, { kanan: dadah ? [0.2, 2.45 + Math.sin(t * 9) * 0.25, 0.35, 0] : 'tunjuk', bicara: O.bicara, ucap: O.ucap, lihat: dadah ? [0.1, 0] : [0.7, 0], senyum: true });
    lapak.forEach((o, i) => taruh(o, [0.2 + i * 3.4, 0, 0], hadir(t, K.S(0) - 0.2 + i * 0.2, s3 - 0.1), -0.06));
    taruh(w, [0.2, 1.35 + goyang(t), 0], (1.05 + 0.13 * hadir(t, s1, s1 + 1.2)) * hadir(t, K.S(0), s3 - 0.1)); w.userData.atur(3);
    taruh(sp, [3.6, 2.25 + goyang(t, 1), 0], (1.0 + 0.13 * hadir(t, s2, s2 + 1.2)) * hadir(t, K.S(0) + 0.2, s3 - 0.1), -0.1); sp.userData.atur(t > s2 ? 0.1 + Math.sin(t * 9) * 0.04 : 0.5 + Math.sin(t * 1.5) * 0.35);
    taruh(teman, [3.9, 0, -0.1], 0.98 * hadir(t, s3 - 0.05, s4 - 0.05), -0.3); teman.userData.atur(t, { kiri: 'tunjuk', kanan: 'pinggang', lihat: [-0.8, -0.3], bicara: 0.4 + 0.4 * Math.sin(t * 13), ucap: true, kejut: 0.4 });
    taruh(r, [0.55, 0, 0.3], 1.0 * hadir(t, s3 + 0.1, s4 - 0.05) + (1.1 - 0.28 * halus(maju(t, akhir - 0.3, 0.4))) * hadir(t, s4 + 0.05)); if (dadah) r.position.set(1.7, Math.abs(Math.sin(t * 4)) * 0.22, 0.8); r.userData.atur(t, { cemas: !dadah, lihat: dadah ? 0 : 0.7 });
    kam(c, kunci(t, [[K.mulai, [0, 3, 13]], [s1, [0, 3, 12]], [s3, [0, 3, 11.8]], [s4, [0, 3, 11.8]], [K.selesai, [0, 3, 11]]]), [0, 2.4, 0]);
    O.lencana('HP tersambung kuat ke router', 1130, 190, hadir(t, s1 + 0.3, s2 - 0.1)); O.lencana('Belum tentu kencang', 1130, 190, hadir(t, s2 + 0.1, s3 - 0.1));
    O.gelembung('Dasar WiFi!', teman, [0, 4.75, 0], hadir(t, K.W(3, 'selalu') - 0.1, s4 - 0.1), '#ffb7ad'); O.gelembung('Bukan salahku...', r, [0, 2.5, 0], hadir(t, K.W(3, 'menyalahkan') + 0.3, s4 - 0.1));
    if (t > akhir) O.judulBesar(['Sampai ketemu', 'lagi!'], 'Pangestu Rahmat N • @pangesturahmatn', 1240, 330, maju(t, akhir, 0.8), '#8c1d45');
  } };
}

// ---------- gambar sampul YouTube ----------
export function sampul() {
  const scene = panggung({ atas: '#8fd8f5', bawah: '#e3f6fd', tirai: '#62bfe6', lantai: '#bfe6f5' });
  const orang = tokoh(), h = hp(layarHp, video(0.4)), w = sinyal();
  taruh(orang, [-3.7, -0.6, 0.4], 1.1, 0.2); orang.userData.atur(0.9, { kanan: 'atas', kiri: 'atas', bicara: 0.8, ucap: true, kejut: 1, lihat: [0.9, 0] });
  taruh(h, [0.75, 1.2, 0.2], 0.62, 0.05); h.rotation.z = 0.08;
  taruh(w, [3.55, 0.5, 0.6], 1.15, -0.12); w.userData.atur(3);
  scene.add(orang, h, w);
  return { scene, gambar(c, O) { kam(c, [0, 2.9, 11.4], [0, 2.75, 0]); O.judulSampul(['WIFI PENUH', 'KOK LEMOT?'], 'INI BIANG KEROKNYA'); } };
}

export const BAB = { pembuka, jalur, macet, solusi, masih, penutup };
export const WARNA_BAB = { pembuka: ['#a9e0f5', '#0f4f6e'], jalur: ['#cdbcf8', '#43259b'], macet: ['#ffb9a3', '#8c2a12'], solusi: ['#a4ecbf', '#14603a'], masih: ['#ffe08a', '#7a4a00'], penutup: ['#ffc3d6', '#8c1d45'] };
