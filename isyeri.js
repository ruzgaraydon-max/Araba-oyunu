
function isyeriOlustur(sahne) {
  const isyerleri = [];

  const materyaller = {
    duvar: new THREE.MeshStandardMaterial({
      color: 0xd5d0c5,
      roughness: 0.9
    }),
    cam: new THREE.MeshStandardMaterial({
      color: 0x6cabc9,
      metalness: 0.4,
      roughness: 0.2
    }),
    zemin: new THREE.MeshStandardMaterial({
      color: 0x777777
    }),
    tabela: new THREE.MeshStandardMaterial({
      color: 0x123b68
    }),
    kirmizi: new THREE.MeshStandardMaterial({
      color: 0xc62828
    }),
    beyaz: new THREE.MeshStandardMaterial({
      color: 0xffffff
    })
  };

  function kutu(en, boy, derinlik, x, y, z, malzeme) {
    const nesne = new THREE.Mesh(
      new THREE.BoxGeometry(en, boy, derinlik),
      malzeme
    );

    nesne.position.set(x, y, z);
    sahne.add(nesne);

    return nesne;
  }

  function yazi(text, x, y, z) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#102b45";
    ctx.fillRect(0, 0, 512, 128);

    ctx.fillStyle = "white";
    ctx.font = "bold 55px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 64);

    const texture = new THREE.CanvasTexture(canvas);

    const pano = new THREE.Mesh(
      new THREE.PlaneGeometry(7, 1.7),
      new THREE.MeshBasicMaterial({ map: texture })
    );

    pano.position.set(x, y, z);
    sahne.add(pano);
  }

  function binaOlustur(isim, x, z, renk) {
    const bina = new THREE.Group();

    const govde = new THREE.Mesh(
      new THREE.BoxGeometry(12, 7, 9),
      new THREE.MeshStandardMaterial({ color: renk })
    );

    govde.position.y = 3.5;
    bina.add(govde);

    const cam = new THREE.Mesh(
      new THREE.BoxGeometry(7, 3, 0.15),
      materyaller.cam
    );

    cam.position.set(0, 2.8, 4.58);
    bina.add(cam);

    const kapi = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 2.7, 0.2),
      materyaller.kirmizi
    );

    kapi.position.set(0, 1.35, 4.65);
    bina.add(kapi);

    bina.position.set(x, 0, z);
    sahne.add(bina);

    const tabela = kutu(
      8, 1.5, 0.25,
      x, 6.2, z + 4.7,
      materyaller.tabela
    );

    isyerleri.push({
      isim,
      konum: { x, z },
      bina
    });

    yazi(isim.toUpperCase(), x, 6.2, z + 4.86);

    return bina;
  }

  // ŞEHİRDEKİ İŞ YERLERİ

  binaOlustur("OTO GALERİ", -25, -35, 0xc5cbd1);
  binaOlustur("BENZİN", 25, -90, 0xe0d0bd);
  binaOlustur("MARKET", -25, -145, 0xd7d0bd);
  binaOlustur("OTO SERVİS", 25, -200, 0xb9c8d5);
  binaOlustur("KAFE", -25, -255, 0xd6c3a8);

  // BENZİNLİK POMPALARI

  for (const x of [20, 25, 30]) {
    kutu(1.8, 3, 1.5, x, 1.5, -85, materyaller.kirmizi);

    kutu(1.2, 0.6, 0.15, x, 2, -84.2, materyaller.beyaz);
  }

  // GALERİ İÇİN SERGİ ALANI

  kutu(
    18, 0.2, 12,
    -25, 0.1, -35,
    materyaller.zemin
  );

  // İÇ MEKÂN ZEMİNLERİ

  for (const yer of isyerleri) {
    kutu(
      11.5, 0.15, 8.5,
      yer.konum.x, 0.08, yer.konum.z,
      materyaller.zemin
    );
  }

  function isyerleriniAl() {
    return isyerleri;
  }

  function yakinIsYeri(x, z) {
    return isyerleri.find(yer => {
      const dx = yer.konum.x - x;
      const dz = yer.konum.z - z;

      return Math.sqrt(dx * dx + dz * dz) < 8;
    }) || null;
  }

  return {
    isyerleriniAl,
    yakinIsYeri
  };
}
