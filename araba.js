
function arabaOlustur(sahne) {
  const araba = new THREE.Group();

  const govdeMat = new THREE.MeshStandardMaterial({
    color: 0x1565c0,
    metalness: 0.75,
    roughness: 0.25
  });

  const camMat = new THREE.MeshStandardMaterial({
    color: 0x102a43,
    metalness: 0.5,
    roughness: 0.15
  });

  const govde = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.65, 4.5),
    govdeMat
  );
  govde.position.y = 0.85;
  araba.add(govde);

  const kabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.65, 0.75, 2),
    camMat
  );
  kabin.position.set(0, 1.48, -0.25);
  araba.add(kabin);

  const tekerlekler = [];

  for (const x of [-1.05, 1.05]) {
    for (const z of [-1.45, 1.45]) {
      const teker = new THREE.Group();

      const lastik = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.3, 32),
        new THREE.MeshStandardMaterial({ color: 0x111111 })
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

  araba.position.set(0, 0, 5);
  sahne.add(araba);

  let hiz = 0;
  let direksiyon = 0;
  let vites = "P";
  let motorAcik = false;
  let gazBasili = false;
  let frenBasili = false;

  function tusBagla() {
    const gazTus = document.getElementById("gaz");
    const frenTus = document.getElementById("fren");

    if (gazTus) {
      gazTus.addEventListener("pointerdown", e => {
        e.preventDefault();
        gazBasili = true;
      });

      gazTus.addEventListener("pointerup", () => gazBasili = false);
      gazTus.addEventListener("pointercancel", () => gazBasili = false);
      gazTus.addEventListener("pointerleave", () => gazBasili = false);
    }

    if (frenTus) {
      frenTus.addEventListener("pointerdown", e => {
        e.preventDefault();
        frenBasili = true;
      });

      frenTus.addEventListener("pointerup", () => frenBasili = false);
      frenTus.addEventListener("pointercancel", () => frenBasili = false);
      frenTus.addEventListener("pointerleave", () => frenBasili = false);
    }

    const yonTuslari = document.querySelectorAll("#yon button");

    yonTuslari.forEach((tus, index) => {
      tus.addEventListener("pointerdown", e => {
        e.preventDefault();
        direksiyon = index === 0 ? -1 : 1;
      });

      tus.addEventListener("pointerup", () => direksiyon = 0);
      tus.addEventListener("pointercancel", () => direksiyon = 0);
      tus.addEventListener("pointerleave", () => direksiyon = 0);
    });

    window.addEventListener("pointerup", () => {
      gazBasili = false;
      frenBasili = false;
      direksiyon = 0;
    });

    window.addEventListener("blur", () => {
      gazBasili = false;
      frenBasili = false;
      direksiyon = 0;
    });
  }

  function yaklas(deger, hedef, miktar) {
    if (deger < hedef) return Math.min(deger + miktar, hedef);
    return Math.max(deger - miktar, hedef);
  }

  function gaz() {
    gazBasili = true;
  }

  function fren() {
    frenBasili = true;
  }

  function gazBirak() {
    gazBasili = false;
  }

  function frenBirak() {
    frenBasili = false;
  }

  function solaDon() {}
  function sagaDon() {}

  function vitesSec(yeniVites) {
    if (Math.abs(hiz) < 1) {
      vites = yeniVites;
      hiz = 0;
    }
  }

  function kontak() {
    motorAcik = !motorAcik;
    if (!motorAcik) {
      hiz = 0;
      vites = "P";
    }
  }

  function guncelle(delta = 1 / 60) {
    const dt = Math.min(delta, 0.05);

    if (frenBasili) {
      hiz = yaklas(hiz, 0, 100 * dt);
    } else if (gazBasili && motorAcik) {
      if (vites === "D" || vites === "M") {
        hiz = Math.min(hiz + 35 * dt, 220);
      } else if (vites === "R") {
        hiz = Math.max(hiz - 18 * dt, -35);
      }
    } else {
      hiz = yaklas(hiz, 0, 4 * dt);
    }

    if (vites === "P" || vites === "N" || !motorAcik) {
      hiz = yaklas(hiz, 0, 35 * dt);
    }

    const yon = hiz >= 0 ? 1 : -1;
    const hizOrani = Math.abs(hiz) / 220;

    araba.rotation.y +=
      direksiyon * hizOrani * 0.9 * dt * yon;

    const mesafe = (hiz / 3.6) * dt * 0.12;

    araba.position.x += Math.sin(araba.rotation.y) * mesafe;
    araba.position.z -= Math.cos(araba.rotation.y) * mesafe;

    for (const teker of tekerlekler) {
      teker.children[0].rotation.x += hiz * dt * 0.025;
    }

    return {
      hiz: Math.abs(hiz),
      vites,
      motorAcik
    };
  }

  tusBagla();

  return {
    araba,
    gaz,
    fren,
    gazBirak,
    frenBirak,
    solaDon,
    sagaDon,
    vitesSec,
    kontak,
    guncelle
  };
}
