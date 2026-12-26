// Banner kanal YouTube 2560 x 1440. Komputer hanya menampilkan pita tengah 2560 x 423, HP 1544 x 423.
import { FONT, THREE, TINTA, bola, buatGembok, grup, hp, kotak, kotakBulat, paket, panggung, papan, server, tabung, tanaman, taruh, tokoh, tulis } from '../buka-website/panggung.js';

const L = 2560, T = 1440, SKALA = 141, TENGAH_Y = 3.17; // piksel per satuan dunia, tinggi dunia di tengah gambar
const X = (px) => (px - L / 2) / SKALA;
const JINGGA = '#c43e0b';

function awan(p, s) {
  const g = grup(bola(0.6, '#ffffff', [0, 0, 0]), bola(0.45, '#ffffff', [-0.65, -0.12, 0]), bola(0.5, '#ffffff', [0.65, -0.08, 0]), bola(0.34, '#ffffff', [1.15, -0.2, 0]));
  g.traverse((o) => (o.castShadow = o.receiveShadow = false));
  return taruh(g, p, s);
}

function robot() {
  const mata = [-0.34, 0.34].map((x) => { const m = kotak(0.2, 0.3, 0.05, '#7ff0d0', [x, 0.06, 0.63], 0.09); m.material = new THREE.MeshBasicMaterial({ color: '#7ff0d0' }); return m; });
  const senyum = kotak(0.3, 0.07, 0.05, '#7ff0d0', [0, -0.24, 0.63], 0.03);
  senyum.material = mata[0].material;
  const kepala = grup(kotak(1.7, 1.3, 1.1, '#ffffff', [0, 0, 0], 0.3), kotak(1.36, 0.9, 0.12, '#1d2a4d', [0, 0, 0.54], 0.24), ...mata, senyum,
    tabung(0.05, 0.05, 0.4, '#8a96b8', [0, 0.8, 0], 12), bola(0.15, '#ff8a5c', [0, 1.05, 0]), kotak(0.2, 0.5, 0.5, '#8f7cf0', [-0.92, 0, 0], 0.09), kotak(0.2, 0.5, 0.5, '#8f7cf0', [0.92, 0, 0], 0.09));
  kepala.position.y = 2.15;
  const dada = papan(0.8, 0.52, [['AI', 0.36, '#ffffff']], { warna: '#7b66e8', tebal: 0.1 });
  dada.position.set(0, 0.95, 0.42);
  return grup(kepala, kotak(1.25, 1.15, 0.8, '#ffffff', [0, 0.85, 0], 0.26), dada, kotak(0.3, 0.75, 0.35, '#8f7cf0', [-0.8, 0.9, 0], 0.13), kotak(0.3, 0.75, 0.35, '#8f7cf0', [0.8, 0.9, 0], 0.13), kotak(0.36, 0.34, 0.45, '#8f7cf0', [-0.3, 0.17, 0], 0.1), kotak(0.36, 0.34, 0.45, '#8f7cf0', [0.3, 0.17, 0], 0.1));
}

function layarObrolan(x, w, h) {
  x.fillStyle = '#eef3fb'; x.fillRect(0, 0, w, h);
  tulis(x, 'Tanya AI', w / 2, 150, 76, TINTA);
  kotakBulat(x, 150, 240, 410, 210, 46, '#3f6fc4');
  tulis(x, 'Server', 355, 305, 74, '#ffffff'); tulis(x, 'itu apa?', 355, 388, 74, '#ffffff');
  kotakBulat(x, 40, 500, 440, 330, 46, '#ffffff');
  [320, 350, 230].forEach((l, i) => kotakBulat(x, 86, 560 + i * 80, l, 40, 20, '#b9c6e2'));
  kotakBulat(x, 40, 1030, w - 80, 120, 60, '#ffffff');
}

function adegan() {
  const s = panggung({ atas: '#bfe0ff', bawah: '#ffe3cf', tirai: '#bfe0ff', lantai: '#ffe9d8', ruang: false });
  s.background = s.fog = null;
  const l = s.userData.utama;
  l.position.set(-6, 11, 10);
  l.shadow.mapSize.set(4096, 4096);
  Object.assign(l.shadow.camera, { left: -13, right: 13, top: 10, bottom: -8, far: 40 });
  const lantai = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), new THREE.ShadowMaterial({ color: '#8a5a4a', opacity: 0.2 }));
  lantai.rotation.x = -Math.PI / 2;
  lantai.receiveShadow = true;

  const orang = taruh(tokoh(), [X(752), 0, 0.4], 1, 0.14);
  orang.userData.atur(0.9, { kiri: 'atas', kanan: 'pinggang', bicara: 0.8, ucap: true, kejut: -0.6, lihat: [0.5, 0.05] });
  const sv = taruh(server('SERVER'), [X(190), 0, -0.4], 0.97, 0.22);
  sv.userData.atur(1, { sibuk: 0.6, lihat: [0.4, 0] });
  const gembok = taruh(buatGembok(), [X(437), 3.6, 0.2], 0.95, -0.25);
  gembok.rotation.z = 0.14;
  const h = taruh(hp(layarObrolan), [X(2165), 3.12, 0], 0.62, -0.2);
  h.rotation.z = 0.07;
  const r = taruh(robot(), [X(2405), 1.45, 0.2], 0.84, -0.25);
  const alas = kotak(1.7, 1.45, 1.5, '#ffb48c', [X(2405), 0.725, 0.2], 0.16);
  const pk = taruh(paket(), [X(1330), 0, 1.2], 1, 0.3);
  pk.userData.atur(0.2, { jalan: 1, lihat: [0.5, 0.2] });
  s.add(lantai, orang, sv, gembok, h, r, alas, pk, taruh(tanaman(), [X(1880), 0, -0.6], 0.5), taruh(tanaman(), [X(1060), 0, -1], 0.48, 1),
    awan([X(330), 6.9, -2], 1.1), awan([X(1240), 7.3, -3], 0.8), awan([X(2130), 6.7, -2], 1.2));
  return s;
}

function latar(x) {
  const g = x.createLinearGradient(0, 0, L * 0.75, T);
  g.addColorStop(0, '#a9d5ff'); g.addColorStop(0.5, '#eef3fb'); g.addColorStop(1, '#ffd3b5');
  x.fillStyle = g; x.fillRect(0, 0, L, T);
}

function judul(x) {
  const cx = 1468, y = 668, u = 130;
  x.font = `900 ${u}px ${FONT}`;
  const a = 'BELAJAR ', b = 'IT & AI', wa = x.measureText(a).width, kiri = cx - (wa + x.measureText(b).width) / 2;
  x.textAlign = 'left'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 30; x.strokeStyle = '#ffffff';
  x.strokeText(a + b, kiri, y);
  x.fillStyle = TINTA; x.fillText(a, kiri, y);
  x.fillStyle = JINGGA; x.fillText(b, kiri + wa, y);
  x.font = `900 66px ${FONT}`;
  const teks = 'VERSI PALING GAMPANG', w = x.measureText(teks).width + 88;
  kotakBulat(x, cx - w / 2, 770 + 9, w, 112, 26, JINGGA);
  kotakBulat(x, cx - w / 2, 770, w, 112, 26, TINTA);
  tulis(x, teks, cx, 829, 66, '#ffffff');
}

/** Foto profil: wajah dari dekat, aman dipotong lingkaran. */
window.profil = async () => {
  const U = 1024, s = panggung({ atas: '#8fc7ff', bawah: '#8fc7ff', tirai: '#8fc7ff', lantai: '#ffe9d8', ruang: false });
  s.fog = null;
  const orang = tokoh();
  orang.userData.atur(0.9, { senyum: true, lihat: [0, 0], toleh: -0.16, kejut: -0.3 });
  s.add(orang);
  const ren = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  ren.setSize(U * 2, U * 2, false);
  ren.shadowMap.enabled = true;
  ren.shadowMap.type = THREE.PCFShadowMap;
  const kamera = new THREE.PerspectiveCamera(20, 1, 1, 100);
  kamera.position.set(0, 3.25, 10.2);
  kamera.lookAt(0, 3.02, 0);
  ren.render(s, kamera);
  const c = document.createElement('canvas');
  c.width = c.height = U;
  const x = c.getContext('2d');
  x.imageSmoothingQuality = 'high';
  x.drawImage(ren.domElement, 0, 0, U, U);
  return c.toDataURL('image/png');
};

window.banner = async () => {
  await Promise.all([800, 900].map((w) => document.fonts.load(`${w} 40px ${FONT}`)));
  const ren = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  ren.setSize(L * 2, T * 2, false);
  ren.shadowMap.enabled = true;
  ren.shadowMap.type = THREE.PCFShadowMap;
  const fov = 20, kamera = new THREE.PerspectiveCamera(fov, L / T, 1, 100);
  kamera.position.set(0, TENGAH_Y + 1.6, T / SKALA / 2 / Math.tan((fov * Math.PI) / 360));
  kamera.lookAt(0, TENGAH_Y, 0);
  ren.render(adegan(), kamera);
  const c = document.createElement('canvas');
  c.width = L; c.height = T;
  const x = c.getContext('2d');
  x.imageSmoothingQuality = 'high';
  latar(x);
  x.drawImage(ren.domElement, 0, 0, L, T);
  judul(x);
  return c.toDataURL('image/jpeg', 0.95);
};
