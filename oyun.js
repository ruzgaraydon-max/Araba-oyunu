
const sahne = new THREE.Scene();
sahne.background = new THREE.Color(0x87ceeb);
sahne.fog = new THREE.Fog(0x87ceeb, 30, 180);

const kamera = new THREE.PerspectiveCamera(
  70, window.innerWidth / window.innerHeight, 0.1, 500
);

const cizici = new THREE.WebGLRenderer({ antialias: true });
cizici.setSize(window.innerWidth, window.innerHeight);
cizici.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
document.body.appendChild(cizici.domElement);

sahne.add(new THREE.HemisphereLight(0xffffff, 0x555555, 2));

const isik = new THREE.DirectionalLight(0xffffff, 2);
isik.position.set(20, 40, 20);
sahne.add(isik);

// Zemin
const zemin = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 400),
  new THREE.MeshStandardMaterial({ color: 0x397d35 })
);
zemin.rotation.x = -Math.PI / 2;
zemin.position.z = -120;
sahne.add(zemin);

// Yol
const yol = new THREE.Mesh(
  new THREE.PlaneGeometry(12, 400),
  new THREE.MeshStandardMaterial({ color: 0x303030 })
);
yol.rotation.x = -Math.PI / 2;
yol.position.set(0, 0.02, -120);
sahne.add(yol);

// Yol çizgileri
for (let z = 20; z > -350; z -= 12) {
  const cizgi = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.04, 5),
    new THREE.MeshStandardMaterial({ color: 0xffffff })
  );
  cizgi.position.set(0, 0.05, z);
  sahne.add(cizgi);
}

// Basit 3D araba
const araba = new THREE.Group();

const govde = new THREE.Mesh(
  new THREE.BoxGeometry(2, 0.7, 4),
  new THREE.MeshStandardMaterial({ color: 0xff2222, metalness: 0.5, roughness: 0.3 })
);
govde.position.y = 0.8;
araba.add(govde);

const kabin = new THREE.Mesh(
  new THREE.BoxGeometry(1.6, 0.65, 1.8),
  new THREE.MeshStandardMaterial({ color: 0x182c3c, metalness: 0.4 })
);
kabin.position.set(0, 1.45, -0.2);
araba.add(kabin);

for (const x of [-1, 1]) {
  for (const z of [-1.3, 1.3]) {
    const teker = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 0.4, 0.25, 20),
      new THREE.MeshStandardMaterial({ color: 0x111111 })
    );
    teker.rotation.z = Math.PI / 2;
    teker.position.set(x, 0.45, z);
    araba.add(teker);
  }
}

araba.position.set(0, 0, 5);
sahne.add(araba);

// Ağaçlar
for (let z = 20; z > -350; z -= 18) {
  for (const x of [-11, 11]) {
    const agac = new THREE.Group();

    const govdeAgac = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.35, 3),
      new THREE.MeshStandardMaterial({ color: 0x754321 })
    );
    govdeAgac.position.y = 1.5;
    agac.add(govdeAgac);

    const yaprak = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0x176b2b })
    );
    yaprak.position.y = 3.5;
    agac.add(yaprak);

    agac.position.set(x, 0, z);
    sahne.add(agac);
  }
}

kamera.position.set(0, 5, 12);
kamera.lookAt(0, 1, -5);

let hiz = 0;
let yon = 0;
let motor = false;
let vites = "P";

function gaz() {
  if (motor && (vites === "D" || ["1","2","3","4","5","6"].includes(vites))) {
    hiz = Math.min(hiz + 5, 180);
  }
}

function fren() {
  hiz = Math.max(0, hiz - 10);
}

function kontak() {
  motor = !motor;
  if (!motor) hiz = 0;
  bilgi();
}

function vitesSec(v) {
  if (hiz === 0) vites = v;
  bilgi();
}

function solaDon() {
  yon = Math.max(-5, yon - 0.5);
}

function sagaDon() {
  yon = Math.min(5, yon + 0.5);
}

function bilgi() {
  const panel = document.getElementById("bilgi");
  if (panel) panel.textContent =
    "Hız: " + Math.round(hiz) + " | Vites: " + vites +
    " | Motor: " + (motor ? "Açık" : "Kapalı");
}

function animasyon() {
  requestAnimationFrame(animasyon);

  if (hiz > 0) {
    araba.position.z -= hiz * 0.002;
    if (araba.position.z < -5) araba.position.z = 5;
  }

  araba.position.x += (yon - araba.position.x) * 0.04;

  kamera.position.x += (araba.position.x * 0.5 - kamera.position.x) * 0.05;
  kamera.lookAt(araba.position.x, 1, -5);

  cizici.render(sahne, kamera);
}

window.addEventListener("resize", () => {
  kamera.aspect = window.innerWidth / window.innerHeight;
  kamera.updateProjectionMatrix();
  cizici.setSize(window.innerWidth, window.innerHeight);
});

window.gaz = gaz;
window.fren = fren;
window.kontak = kontak;
window.vitesSec = vitesSec;
window.solaDon = solaDon;
window.sagaDon = sagaDon;

animasyon();
