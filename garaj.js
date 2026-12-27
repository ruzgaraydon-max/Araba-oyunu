
function garajOlustur(arac) {
  const garaj = {
    para: 50000,

    araclar: [
      {
        isim: "Toyota Supra MK4",
        fiyat: 0,
        satinAlindi: true,
        motor: "2JZ-GTE"
      },
      {
        isim: "BMW M3 Competition",
        fiyat: 150000,
        satinAlindi: false,
        motor: "S58"
      },
      {
        isim: "Nissan Skyline R34",
        fiyat: 120000,
        satinAlindi: false,
        motor: "RB26DETT"
      }
    ],

    modifiyeler: {
      turbo: 0,
      ecu: 0,
      motor: 0,
      jant: 0,
      suspansiyon: 0
    }
  };

  function araclariGoster() {
    console.clear();
    console.log("🚗 GARAJ");
    console.log("Bakiye:", garaj.para, "TL");

    garaj.araclar.forEach((a, i) => {
      console.log(
        i + 1,
        a.isim,
        a.satinAlindi ? "SAHİP" : a.fiyat + " TL"
      );
    });
  }

  function aracSatınAl(index) {
    const a = garaj.araclar[index];

    if (!a) return "Araç bulunamadı!";
    if (a.satinAlindi) return "Bu araç zaten sende!";
    if (garaj.para < a.fiyat) return "Yeterli paran yok!";

    garaj.para -= a.fiyat;
    a.satinAlindi = true;

    return a.isim + " satın alındı!";
  }

  function modifiyeEt(tur, fiyat) {
    if (!(tur in garaj.modifiyeler)) {
      return "Modifiye bulunamadı!";
    }

    if (garaj.para < fiyat) {
      return "Yeterli paran yok!";
    }

    garaj.para -= fiyat;
    garaj.modifiyeler[tur]++;

    return tur + " yükseltildi!";
  }

  function odulVer(miktar) {
    if (miktar > 0) {
      garaj.para += miktar;
    }
  }

  function bilgileriAl() {
    return {
      para: garaj.para,
      araclar: garaj.araclar,
      modifiyeler: garaj.modifiyeler
    };
  }

  araclariGoster();

  return {
    aracSatınAl,
    modifiyeEt,
    odulVer,
    bilgileriAl,
    araclariGoster
  };
}
