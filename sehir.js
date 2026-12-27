
function sehirOlustur(sahne) {
  const materyaller = {
    asfalt: new THREE.MeshStandardMaterial({ color: 0x303238 }),
    kaldirim: new THREE.MeshStandardMaterial({ color: 0x999999 }),
    cizgi: new THREE.MeshStandardMaterial({ color: 0xffffff }),
    agac: new THREE.MeshStandardMaterial({ color: 0x176b35 }),
    govde: new THREE.MeshStandardMaterial({ color: 0x654321 }),
    lamba: new THREE.MeshStandardMaterial({ color: 0x333333 }),
    isik: new THREE.MeshBasicMaterial({ color: 0xfff2bd })
  };

  // Ana yol
  const yol = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 600),
    materyaller.asfalt
  );
  yol.rotation.x = -Math.PI / 2;
  yol.position.z = -250;
  sahne.add(yol);

  // Yol çizgileri
  for (let z = 30; z > -550; z -= 12) {
    const cizgi = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.04, 5),
      materyaller.cizgi
    );
    cizgi.position.set(0, 0.04, z);
    sahne.add(cizgi);
  }

  // Kaldırımlar
  for (const x of [-10, 10]) {
    const kaldirim = new THREE.Mesh(
      new THREE.BoxGeometry(2, 0.25, 600),
      materyaller.kaldirim
    );
    kaldirim.position.set(x, 0.12, -250);
    sahne.add(kaldirim);
  }

  // Binalar
  for (let z = 20; z > -500; z -= 35) {
    for (const x of [-18, 18]) {
      const yukseklik = 9 + Math.random() * 12;
      const bina = new THREE.Mesh(
        new THREE.BoxGeometry(9, yukseklik, 12),
        new THREE.MeshStandardMaterial({
          color: [0xd8c5a8, 0xb8c4cc, 0xe0d8c9, 0xc5b4a0][Math.floor(Math.random() * 4)]
        })
      );

      bina.position.set(x, yukseklik / 2, z);
      sahne.add(bina);

      // Pencereler
      for (let kat = 1; kat < yukseklik / 3; kat++) {
        for (let pencere = -1; pencere <= 1; pencere++) {
          const cam = new THREE.Mesh(
            new THREE.BoxGeometry(1.1, 1.3, 0.08),
            new THREE.MeshStandardMaterial({
              color: 0x526d82,
              metalness: 0.3
            })
          );
          cam.position.set(
            x + pencere * 2.2,
            kat * 3,
            z - 6.05
          );
          sahne.add(cam);
        }
      }
    }
  }

  // Ağaçlar
  for (let z = 20; z > -500; z -= 20) {
    for (const x of [-12, 12]) {
      const govde = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.35, 3),
        materyaller.govde
      );
      govde.position.set(x, 1.5, z);
      sahne.add(govde);

      const yaprak = new THREE.Mesh(
        new THREE.SphereGeometry(1.7, 12, 12),
        materyaller.agac
      );
      yaprak.position.set(x, 4, z);
      sahne.add(yaprak);
    }
  }

  // Sokak lambaları
  for (let z = 20; z > -500; z -= 45) {
    for (const x of [-11, 11]) {
      const direk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.13, 6),
        materyaller.lamba
      );
      direk.position.set(x, 3, z);
      sahne.add(direk);

      const ampul = new THREE.Mesh(
        new THREE.SphereGeometry(0.25, 12, 12),
        materyaller.isik
      );
      ampul.position.set(x, 6.1, z);
      sahne.add(ampul);
    }
  }
}
