
let sahne, cizici, arabaSistemi, kameraSistemi, garajSistemi;
let oyunCalisiyor = false;

function oyunuBaslat() {
  if (oyunCalisiyor) return;

  if (
    typeof THREE === "undefined" ||
    typeof arabaOlustur !== "function" ||
    typeof kameraOlustur !== "function" ||
    typeof sehirOlustur !== "function" ||
    typeof garajOlustur !== "function"
  ) {
    alert("Oyun dosyalarından biri yüklenemedi!");
    return;
  }

  oyunCalisiyor = true;

  sahne = new THREE.Scene();
  sahne.background = new THREE.Color(0x91c8ed);
  sahne.fog = new THREE.Fog(0x91c8ed, 80, 450);

  cizici = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance"
  });

  cizici.setSize(innerWidth, innerHeight);
  cizici.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  document.body.appendChild(cizici.domElement);

  sahne.add(new THREE.HemisphereLight(0xffffff, 0x555555, 2));

  const gunes = new THREE.DirectionalLight(0xffffff, 2);
  gunes.position.set(30, 60, 20);
  sahne.add(gunes);

  // Şehir
  sehirOlustur(sahne);

  // Araba
  arabaSistemi = arabaOlustur(sahne);

  // Kamera
  kameraSistemi = kameraOlustur(
    sahne,
    arabaSistemi.araba
  );

  // Garaj
  garajSistemi = garajOlustur(arabaSistemi);

  const eskiMenu = document.getElementById("anaMenu");
  if (eskiMenu) eskiMenu.style.display = "none";

  const bilgi = document.getElementById("bilgi");
  if (bilgi) bilgi.textContent = "HIZ: 0 | VİTES: P";

  animasyon();
}

function animasyon() {
  if (!oyunCalisiyor) return;

  requestAnimationFrame(animasyon);

  const durum = arabaSistemi.guncelle();

  // Aracın hareketi
  if (durum.hiz > 0) {
    arabaSistemi.araba.position.z -= durum.hiz * 0.0008;
  }

  kameraSistemi.guncelle();

  const bilgi = document.getElementById("bilgi");

  if (bilgi) {
    bilgi.textContent =
      "HIZ: " + Math.round(durum.hiz) +
      " | VİTES: " + durum.vites +
      " | MOTOR: " + (durum.motorAcik ? "AÇIK" : "KAPALI");
  }

  cizici.render(sahne, kameraSistemi.kamera);
}

// Kontroller
function gaz() {
  if (arabaSistemi) arabaSistemi.gaz();
}

function fren() {
  if (arabaSistemi) arabaSistemi.fren();
}

function kontak() {
  if (arabaSistemi) arabaSistemi.kontak();
}

function solaDon() {
  if (arabaSistemi) arabaSistemi.solaDon();
}

function sagaDon() {
  if (arabaSistemi) arabaSistemi.sagaDon();
}

function vitesSec(vites) {
  if (arabaSistemi) arabaSistemi.vitesSec(vites);
}

function kameraDegistir() {
  if (kameraSistemi) {
    kameraSistemi.kameraModunuDegistir();
  }
}

function garajiAc() {
  if (garajSistemi) {
    garajSistemi.araclariGoster();
  }
}

window.oyunuBaslat = oyunuBaslat;
window.gaz = gaz;
window.fren = fren;
window.kontak = kontak;
window.solaDon = solaDon;
window.sagaDon = sagaDon;
window.vitesSec = vitesSec;
window.kameraDegistir = kameraDegistir;
window.garajiAc = garajiAc;

window.addEventListener("resize", () => {
  if (!kameraSistemi || !cizici) return;

  kameraSistemi.kamera.aspect =
    innerWidth / innerHeight;

  kameraSistemi.kamera.updateProjectionMatrix();
  cizici.setSize(innerWidth, innerHeight);
});
