
const oyun = {
  hiz: 0,
  direksiyon: 0,
  motorAcik: false,
  vites: "P",
  konum: 0,
  acik: false
};

const ekran = document.getElementById("surusEkrani");

function guncelle() {
  const hiz = document.getElementById("hiz");
  const araba = document.getElementById("araba");
  const durum = document.getElementById("motorDurum");
  const vites = document.getElementById("vitesDurum");

  if (hiz) hiz.textContent = Math.round(oyun.hiz);
  if (durum) durum.textContent = oyun.motorAcik ? "Motor açık" : "Motor kapalı";
  if (vites) vites.textContent = oyun.vites;
  if (araba) araba.style.transform =
    `translateX(${oyun.direksiyon}px)`;
}

function oyunuBaslat() {
  const menu = document.getElementById("anaMenu");
  if (menu) menu.style.display = "none";

  if (ekran) ekran.style.display = "block";
  oyun.acik = true;
}

function oyundanCik() {
  if (ekran) ekran.style.display = "none";
  oyun.acik = false;
  oyun.hiz = 0;
  oyun.vites = "P";
  guncelle();
}

function kontak() {
  oyun.motorAcik = !oyun.motorAcik;
  if (!oyun.motorAcik) oyun.hiz = 0;
  guncelle();
}

function vitesSec(v) {
  if (oyun.hiz > 0) return;
  oyun.vites = v;
  guncelle();
}

function gaz() {
  if (!oyun.motorAcik) {
    alert("Önce kontağı aç!");
    return;
  }

  if (oyun.vites !== "D" && !["1","2","3","4","5","6"].includes(oyun.vites)) {
    alert("İleri gitmek için D veya 1-6 vitesini seç!");
    return;
  }

  oyun.hiz = Math.min(oyun.hiz + 10, 240);
  oyun.konum += oyun.hiz;
  guncelle();
}

function fren() {
  oyun.hiz = Math.max(0, oyun.hiz - 20);
  guncelle();
}

function solaDon() {
  oyun.direksiyon = Math.max(-100, oyun.direksiyon - 15);
  guncelle();
}

function sagaDon() {
  oyun.direksiyon = Math.min(100, oyun.direksiyon + 15);
  guncelle();
}

window.oyunuBaslat = oyunuBaslat;
window.oyundanCik = oyundanCik;
window.kontak = kontak;
window.vitesSec = vitesSec;
window.gaz = gaz;
window.fren = fren;
window.solaDon = solaDon;
window.sagaDon = sagaDon;

guncelle();
