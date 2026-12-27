
const oyun = {
  araba: {
    model: "Toyota Supra MK4",
    motor: "2JZ-GTE",
    cekis: "Arkadan çekiş",
    vites: "Manuel",
    hiz: 0,
    motorCalisiyor: false
  },

  para: 0,
  bulunanKutular: 0,
  trafik: "Orta",
  yayalar: "Orta",
  grafik: "Yüksek"
};

function motoruCalistir() {
  oyun.araba.motorCalisiyor = true;
  console.log("Motor çalışıyor!");
}

function motoruDurdur() {
  oyun.araba.motorCalisiyor = false;
  oyun.araba.hiz = 0;
  console.log("Motor kapatıldı.");
}

function vitesDegistir(vites) {
  const izinliVitesler = ["P", "R", "N", "D", "1", "2", "3", "4", "5", "6"];

  if (izinliVitesler.includes(vites)) {
    console.log("Seçilen vites:", vites);
    return vites;
  }

  console.log("Geçersiz vites!");
  return null;
}

function kutuBul() {
  oyun.bulunanKutular++;

  const oduller = [
    "Para",
    "Özel jant",
    "Turbo",
    "Performans motoru",
    "BMW M3 Competition"
  ];

  const odul = oduller[
    Math.min(oyun.bulunanKutular - 1, oduller.length - 1)
  ];

  console.log("Kutu bulundu! Ödül:", odul);
  return odul;
}
