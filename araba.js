
function arabaOlustur(sahne) {
  const araba = new THREE.Group();

  const govdeMalzeme = new THREE.MeshStandardMaterial({
    color: 0x1565c0,
    metalness: 0.8,
    roughness: 0.22
  });

  const camMalzeme = new THREE.MeshStandardMaterial({
    color: 0x102a43,
    metalness: 0.5,
    roughness: 0.15
  });

  // Ana gövde
  const govde = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.65, 4.5),
    govdeMalzeme
  );
  govde.position.y = 0.85;
  araba.add(govde);

  // Kabin
  const kabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.65, 0.75, 2),
    camMalzeme
  );
  kabin.position.set(0, 1.48, -0.25);
  araba.add(kabin);

  // Tekerlekler
  const tekerlekler = [];

  for (const x of [-1.05, 1.05]) {
    for (const z of [-1.45, 1.45]) {
      const teker = new THREE.Group();

      const lastik = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.3, 32),
        new THREE.MeshStandardMaterial({
          color: 0x111111,
          roughness: 0.9
        })
      );

      lastik.rotation.z = Math.PI / 2;
      teker.add(lastik);

      const jant = new THREE.Mesh(
        new THREE.CylinderGeometry(0.23, 0.23, 0.32, 24),
        new THREE.MeshStandardMaterial({
          color: 0xb8c5d6,
          metalness: 0.9,
          roughness: 0.2
        })
      );

      jant.rotation.z = Math.PI / 2;
      teker.add(jant);

      teker.position.set(x, 0.45, z);
      araba.add(teker);
      tekerlekler.push(teker);
    }
  }

  // Ön farlar
  for (const x of [-0.7, 0.7]) {
    const far = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.18, 0.08),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    far.position.set(x, 0.95, -2.27);
    araba.add(far);
  }

  araba.position.set(0, 0, 5);
  sahne.add(araba);

  let hiz = 0;
  let direksiyon = 0;
  let vites = "P";
  let motorAcik = false;

  function gaz() {
    if (!motorAcik) return;
    if (vites !== "D" && vites !== "M") return;
    hiz = Math.min(hiz + 2, 180);
  }

  function fren() {
    hiz = Math.max(hiz - 5, 0);
  }

  function solaDon() {
    direksiyon = Math.max(direksiyon - 0.1, -0.6);
  }

  function sagaDon() {
    direksiyon = Math.min(direksiyon + 0.1, 0.6);
  }

  function vitesSec(yeniVites) {
    if (hiz === 0) vites = yeniVites;
  }

  function kontak() {
    motorAcik = !motorAcik;
    if (!motorAcik) hiz = 0;
  }

  function guncelle() {
    araba.rotation.y += direksiyon * hiz * 0.0001;

    for (const teker of tekerlekler) {
      teker.rotation.x += hiz * 0.0005;
    }

    return {
      hiz,
      vites,
      motorAcik
    };
  }

  return {
    araba,
    gaz,
    fren,
    solaDon,
    sagaDon,
    vitesSec,
    kontak,
    guncelle
  };
}
