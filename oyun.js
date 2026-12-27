
let sahne, cizici, saat;
let arabaSistemi, kameraSistemi;
let garajSistemi, isyeriSistemi;
let oyunCalisiyor = false;

function oyunuBaslat() {
  if (oyunCalisiyor) return;

  if (
    typeof THREE === "undefined" ||
    typeof arabaOlustur !== "function" ||
    typeof kameraOlustur !== "function" ||
    typeof sehirOlustur !== "function" ||
    typeof isyeriOlustur !== "function" ||
    typeof garajOlustur !== "function"
  ) {
    alert("Bir oyun dosyası yüklenemedi!");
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

  saat = new THREE.Clock();

  sahne.add(
    new THREE.HemisphereLight(0xffffff, 0x555555, 2)
  );

  const gunes = new THREE.DirectionalLight(0xffffff, 2);
  gunes.position.set(30, 60, 20);
  sahne.add(gunes);

  sehirOlustur(sahne);
  isyeriSistemi = isyeriOlustur(sahne);
  arabaSistemi = arabaOlustur(sahne);

  kameraSistemi = kameraOlustur(
    sahne,
    arabaSistemi.araba
  );

  garajSistemi = garajOlustur(arabaSistemi);

  const menu = document.getElementById("anaMenu");
  if (menu) menu.style.display = "none";

  animasyon();
}

function animasyon() {
  if (!oyunCalisiyor) return;

  requestAnimationFrame(animasyon);

  const delta = saat.getDelta();
  const durum = arabaSistemi.guncelle(delta);

  kameraSistemi.guncelle();

  const bilgi = document.getElementById("bilgi");

  if (bilgi) {
    bilgi.textContent =
      "HIZ: " + Math.round(durum.hiz) +
      " KM/SA | VİTES: " + durum.vites +
      " | MOTOR: " + (durum.motorAcik ? "AÇIK" : "KAPALI");
  }

  cizici.render(sahne, kameraSistemi.kamera);
}

function gaz() {
  if (arabaSistemi) arabaSistemi.gaz();
}

function fren() {
  if (arabaSistemi) arabaSistemi.fren();
}

function kontak() {
  if (arabaSistemi) arabaSistemi.kontak();
}

function solaDon() {}
function sagaDon() {}

function vitesSec(vites) {
  if (arabaSistemi) arabaSistemi.vitesSec(vites);
}

function kameraDegistir() {
  if (kameraSistemi) kameraSistemi.kameraModunuDegistir();
}

function garajiAc() {
  if (!garajSistemi) {
    alert("Önce oyunu başlat!");
    return;
  }

  garajSistemi.araclariGoster();
}

function yakinIsYeriniBul() {
  if (!isyeriSistemi || !arabaSistemi) return null;

  const konum = arabaSistemi.araba.position;

  return isyeriSistemi.yakinIsYeri(konum.x, konum.z);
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
window.yakinIsYeriniBul = yakinIsYeriniBul;

window.addEventListener("resize", () => {
  if (!kameraSistemi || !cizici) return;

  kameraSistemi.kamera.aspect = innerWidth / innerHeight;
  kameraSistemi.kamera.updateProjectionMatrix();
  cizici.setSize(innerWidth, innerHeight);
});
