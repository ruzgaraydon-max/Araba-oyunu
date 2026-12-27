
function kameraOlustur(sahne, araba) {
  const kamera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

  let kameraModu = "DIS";

  function kameraModunuDegistir() {
    kameraModu = kameraModu === "DIS" ? "IC" : "DIS";
  }

  function guncelle() {
    if (kameraModu === "DIS") {
      const arkaKonum = new THREE.Vector3(0, 4, 9);
      arkaKonum.applyQuaternion(araba.quaternion);
      kamera.position.copy(araba.position).add(arkaKonum);

      const hedef = araba.position.clone();
      hedef.y += 1;
      kamera.lookAt(hedef);
    } else {
      const icKonum = new THREE.Vector3(0, 1.55, -0.35);
      icKonum.applyQuaternion(araba.quaternion);
      kamera.position.copy(araba.position).add(icKonum);

      const hedef = new THREE.Vector3(0, 1.4, -8);
      hedef.applyQuaternion(araba.quaternion);
      kamera.lookAt(araba.position.clone().add(hedef));
    }
  }

  function boyutDegistir() {
    kamera.aspect = window.innerWidth / window.innerHeight;
    kamera.updateProjectionMatrix();
  }

  window.addEventListener("resize", boyutDegistir);

  return {
    kamera,
    guncelle,
    kameraModunuDegistir
  };
}
