
function kameraOlustur(sahne, araba) {
  const kamera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.1,
    1500
  );

  let kameraModu = 1;

  const dinamikOfset = new THREE.Vector3(0, 12, 10);
  let dinamikAci = 0;

  function kameraModunuDegistir() {
    kameraModu++;

    if (kameraModu > 6) {
      kameraModu = 1;
    }
  }

  function guncelle() {
    const konum = araba.position;
    const yon = araba.rotation.y;

    const donustur = (x, y, z) => {
      const v = new THREE.Vector3(x, y, z);
      v.applyQuaternion(araba.quaternion);
      return v;
    };

    if (kameraModu === 1) {
      // Sürücü koltuğu
      kamera.position.copy(
        konum.clone().add(donustur(0, 1.55, -0.35))
      );

      kamera.lookAt(
        konum.clone().add(donustur(0, 1.4, -8))
      );
    }

    else if (kameraModu === 2) {
      // Normal dış kamera
      kamera.position.copy(
        konum.clone().add(donustur(0, 4, 9))
      );

      kamera.lookAt(
        konum.clone().add(donustur(0, 1, -2))
      );
    }

    else if (kameraModu === 3) {
      // Geri görüş kamerası
      kamera.position.copy(
        konum.clone().add(donustur(0, 2.2, -1))
      );

      kamera.lookAt(
        konum.clone().add(donustur(0, 1.2, 12))
      );
    }

    else if (kameraModu === 4) {
      // Uzak takip kamerası
      kamera.position.copy(
        konum.clone().add(donustur(0, 9, 17))
      );

      kamera.lookAt(
        konum.clone().add(donustur(0, 1, 0))
      );
    }

    else if (kameraModu === 5) {
      // Kaput ve ön cam hizası
      kamera.position.copy(
        konum.clone().add(donustur(0, 1.65, -0.8))
      );

      kamera.lookAt(
        konum.clone().add(donustur(0, 1.5, -15))
      );
    }

    else if (kameraModu === 6) {
      // Dinamik havadan takip
      dinamikAci += 0.003;

      const yukseklik = 10 + Math.sin(dinamikAci) * 2;
      const yan = Math.sin(dinamikAci) * 5;
      const arka = 12 + Math.cos(dinamikAci) * 4;

      kamera.position.copy(
        konum.clone().add(donustur(yan, yukseklik, arka))
      );

      kamera.lookAt(
        konum.clone().add(donustur(0, 0.8, 0))
      );
    }

    kamera.updateProjectionMatrix();
  }

  function boyutDegistir() {
    kamera.aspect = window.innerWidth / window.innerHeight;
    kamera.updateProjectionMatrix();
  }

  window.addEventListener("resize", boyutDegistir);

  guncelle();

  return {
    kamera,
    guncelle,
    kameraModunuDegistir,
    kameraModunuAl: () => kameraModu
  };
}
