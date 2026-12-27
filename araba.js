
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
  let direksiyonHedef = 0;
  let vites = "P";
  let motorAcik = false;
  let gazBasili = false;
  let frenBasili = false;

  let driftAcik = false;
  let driftPuani = 0;

  let absAcik = true;
  let espAcik = true;
  let tcsAcik = true;

  function yaklas(deger, hedef, miktar) {
    if (deger < hedef) return Math.min(deger + miktar, hedef);
    return Math.max(deger - miktar, hedef);
  }

  function basiliTut(tus, bas, birak) {
    if (!tus) return;

    tus.addEventListener("pointerdown", e => {
      e.preventDefault();
      tus.setPointerCapture(e.pointerId);
      bas();
    });

    tus.addEventListener("pointerup", birak);
    tus.addEventListener("pointercancel", birak);
    tus.addEventListener("lostpointercapture", birak);
  }

  function tumKontrolleriBirak() {
    gazBasili = false;
    frenBasili = false;
    direksiyonHedef = 0;
  }

  function tusBagla() {
    basiliTut(
      document.getElementById("gaz"),
      () => gazBasili = true,
      () => gazBasili = false
    );

    basiliTut(
      document.getElementById("fren"),
      () => frenBasili = true,
      () => frenBasili = false
    );

    const direksiyonTus = document.getElementById("direksiyon");

    if (direksiyonTus) {
      let oncekiX = 0;

      direksiyonTus.addEventListener("pointerdown", e => {
        e.preventDefault();
        direksiyonTus.setPointerCapture(e.pointerId);
        oncekiX = e.clientX;
      });

      direksiyonTus.addEventListener("pointermove", e => {
        if (!direksiyonTus.hasPointerCapture(e.pointerId)) return;

        const fark = e.clientX - oncekiX;
        oncekiX = e.clientX;

        direksiyonHedef = Math.max(
          -1,
          Math.min(1, direksiyonHedef + fark / 65)
        );

        direksiyonTus.style.transform =
          "rotate(" + direksiyonHedef * 120 + "deg)";
      });

      function birak() {
        direksiyonHedef = 0;
        direksiyonTus.style.transform = "rotate(0deg)";
      }

      direksiyonTus.addEventListener("pointerup", birak);
      direksiyonTus.addEventListener("pointercancel", birak);
      direksiyonTus.addEventListener("lostpointercapture", birak);
    }

    window.addEventListener("blur", tumKontrolleriBirak);
  }

  function vitesSec(yeniVites) {
    if (!["P", "R", "N", "D", "M"].includes(yeniVites)) return;
    if (Math.abs(hiz) > 1) return;

    vites = yeniVites;
    hiz = 0;
  }

  function kontak() {
    motorAcik = !motorAcik;

    if (!motorAcik) {
      tumKontrolleriBirak();
      hiz = 0;
      vites = "P";
    }
  }

  function driftDegistir() {
    driftAcik = !driftAcik;
    return driftAcik;
  }

  function yardimciSistemAyarla(ayar, durum) {
    if (ayar === "ABS") absAcik = durum;
    if (ayar === "ESP") espAcik = durum;
    if (ayar === "TCS") tcsAcik = durum;
  }

  function guncelle(delta = 1 / 60) {
    const dt = Math.min(delta, 0.05);

    direksiyon = yaklas(
      direksiyon,
      direksiyonHedef,
      3.5 * dt
    );

    if (!motorAcik || vites === "P" || vites === "N") {
      hiz = yaklas(hiz, 0, 35 * dt);
    } else if (frenBasili) {
      hiz = yaklas(hiz, 0, (absAcik ? 85 : 95) * dt);
    } else if (gazBasili) {
      if (vites === "D" || vites === "M") {
        let ivme = 35;
        if (tcsAcik && !driftAcik) ivme *= 0.9;
        hiz = Math.min(hiz + ivme * dt, 220);
      } else if (vites === "R") {
        hiz = Math.max(hiz - 18 * dt, -35);
      }
    } else {
      hiz = yaklas(hiz, 0, 4 * dt);
    }

    let donusGucu = driftAcik ? 1.5 : 0.8;
    if (espAcik && !driftAcik) donusGucu *= 0.8;

    const yon = hiz >= 0 ? 1 : -1;
    const hizOrani = Math.min(Math.abs(hiz) / 80, 1);

    araba.rotation.y +=
      direksiyon * hizOrani * donusGucu * dt * yon;

    const mesafe = (hiz / 3.6) * dt * 0.35;

    araba.position.x += Math.sin(araba.rotation.y) * mesafe;
    araba.position.z -= Math.cos(araba.rotation.y) * mesafe;

    for (const teker of tekerlekler) {
      teker.children[0].rotation.x += hiz * dt * 0.025;
    }

    if (driftAcik && Math.abs(hiz) > 25 && Math.abs(direksiyon) > 0.3) {
      driftPuani += Math.abs(hiz) * Math.abs(direksiyon) * dt;
    }

    return {
      hiz: Math.abs(hiz),
      vites,
      motorAcik,
      devir: motorAcik ? 800 + Math.abs(hiz) * 35 : 0,
      driftAcik,
      driftPuani,
      absAcik,
      espAcik,
      tcsAcik
    };
  }

  tusBagla();

  return {
    araba,
    gaz: () => gazBasili = true,
    fren: () => frenBasili = true,
    gazBirak: () => gazBasili = false,
    frenBirak: () => frenBasili = false,
    vitesSec,
    kontak,
    driftDegistir,
    yardimciSistemAyarla,
    guncelle
  };
}
