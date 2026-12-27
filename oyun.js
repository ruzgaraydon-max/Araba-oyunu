

const oyun = {
  hiz: 0,
  direksiyon: 0,
  motorAcik: false,
  vites: "P",
  konum: 0,
  acik: false
};

const ekran = document.createElement("div");

ekran.id = "surusEkrani";

ekran.innerHTML = `
<style>
#surusEkrani {
  position: fixed;
  inset: 0;
  z-index: 10;
  background: #182a38;
  color: white;
  font-family: Arial;
  display: none;
  overflow: hidden;
  text-align: center;
}

#yol {
  position: absolute;
  inset: 0;
  background: linear-gradient(#82b9d5 0%, #b6d5df 45%, #555 45%);
}

#asfalt {
  position: absolute;
  top: 45%;
  bottom: 0;
  left: 15%;
  width: 70%;
  background: #353535;
  transform: perspective(180px) rotateX(8deg);
}

#serit {
  position: absolute;
  top: 45%;
  bottom: 0;
  left: 50%;
  width: 5px;
  background: repeating-linear-gradient(
    to bottom, white 0 35px, transparent 35px 70px
  );
}

#arac {
  position: absolute;
  bottom: 12%;
  left: 50%;
  transform: translateX(-50%);
  font-size: 85px;
  transition: left .12s;
}

#gosterge {
  position: absolute;
  top: 15px;
  left: 15px;
  padding: 12px;
  border-radius: 12px;
  background: #000b;
  text-align: left;
}

#kontroller {
  position: absolute;
  bottom: 15px;
  width: 100%;
  display: flex;
  justify-content: space-around;
  align-items: end;
}

#kontroller button, #vitesler button {
  background: #e99e24;
  color: black;
  border: 0;
  border-radius: 12px;
  padding: 16px;
  font-weight: bold;
  font-size: 17px;
}

#vitesler {
  position: absolute;
  top: 15px;
  right: 15px;
  display: grid;
  grid-template-columns: repeat(2, 45px);
  gap: 5px;
}

#vitesler button {
  padding: 9px;
}

#cikis {
  position: absolute;
  top: 125px;
  right: 15px;
  background: #bd3535 !important;
  color: white !important;
}
</style>

<div id="yol">
  <div id="asfalt"></div>
  <div id="serit"></div>
  <div id="arac">🏎️</div>
</div>

<div id="gosterge">
  <div>HIZ: <span id="hiz">0</span> km/h</div>
  <div>MOTOR: <span id="motor">KAPALI</span></div>
  <div>VİTES: <span id="vites">P</span></div>
  <button onclick="kontak()">KONTAK</button>
</div>

<div id="vitesler">
  <button onclick="vitesSec('R')">R</button>
  <button onclick="vitesSec('1')">1</button>
  <button onclick="vitesSec('2')">2</button>
  <button onclick="vitesSec('3')">3</button>
  <button onclick="vitesSec('4')">4</button>
  <button onclick="vitesSec('5')">5</button>
  <button onclick="vitesSec('6')">6</button>
  <button onclick="vitesSec('N')">N</button>
  <button onclick="vitesSec('P')">P</button>
  <button onclick="vitesSec('D')">D</button>
</div>

<button id="cikis" onclick="oyundanCik()">MENÜ</button>

<div id="kontroller">
  <button id="sol">⬅️ SOL</button>
  <button id="fren">FREN</button>
  <button id="gaz">GAZ</button>
  <button id="sag">SAĞ ➡️</button>
</div>
`;

document.body.appendChild(ekran);

function oyunuBaslat() {
  ekran.style.display = "block";
  oyun.acik = true;
}

function oyundanCik() {
  ekran.style.display = "none";
  oyun.acik = false;
  oyun.hiz = 0;
  oyun.direksiyon = 0;
  guncelle();
}

function kontak() {
  oyun.motorAcik = !oyun.motorAcik;

  if (!oyun.motorAcik) {
    oyun.hiz = 0;
  }

  guncelle();
}

function vitesSec(v) {
  if (oyun.hiz > 0) return;
  oyun.vites = v;
  guncelle();
}

function guncelle() {
  document.getElementById("hiz").textContent =
    Math.round(oyun.hiz);

  document.getElementById("motor").textContent =
    oyun.motorAcik ? "ÇALIŞIYOR" : "KAPALI";

  document.getElementById("vites").textContent =
    oyun.vites;
}

function hareketEt() {
  if (!oyun.acik) return;

  const araba = document.getElementById("arac");

  oyun.hiz = Math.max(0, Math.min(180, oyun.hiz));

  if (oyun.motorAcik &&
      ["D","1","2","3","4","5","6"].includes(oyun.vites)) {
    if (gazBasili) oyun.hiz += 0.25;
    else oyun.hiz *= 0.995;
  } else if (oyun.vites === "R" && oyun.motorAcik) {
    if (gazBasili) oyun.hiz += 0.2;
    else oyun.hiz *= 0.99;
  } else {
    oyun.hiz *= 0.95;
  }

  if (frenBasili) oyun.hiz *= 0.92;

  oyun.direksiyon = Math.max(
    -35, Math.min(35, oyun.direksiyon)
  );

  araba.style.left =
    (50 + oyun.direksiyon) + "%";

  guncelle();
  requestAnimationFrame(hareketEt);
}

let gazBasili = false;
let frenBasili = false;

function tusKontrol(id, bas, birak) {
  const buton = document.getElementById(id);

  buton.addEventListener("pointerdown", e => {
    e.preventDefault();
    bas();
  });

  ["pointerup","pointerleave","pointercancel"].forEach(olay => {
    buton.addEventListener(olay, birak);
  });
}

tusKontrol("gaz",
  () => gazBasili = true,
  () => gazBasili = false
);

tusKontrol("fren",
  () => frenBasili = true,
  () => frenBasili = false
);

tusKontrol("sol",
  () => oyun.direksiyon -= 5,
  () => {}
);

tusKontrol("sag",
  () => oyun.direksiyon += 5,
  () => {}
);

window.addEventListener("keydown", e => {
  if (e.key === "ArrowUp") gazBasili = true;
  if (e.key === "ArrowDown") frenBasili = true;
  if (e.key === "ArrowLeft") oyun.direksiyon -= 3;
  if (e.key === "ArrowRight") oyun.direksiyon += 3;
});

window.addEventListener("keyup", e => {
  if (e.key === "ArrowUp") gazBasili = false;
  if (e.key === "ArrowDown") frenBasili = false;
});

const eskiBasla = window.basla;

window.basla = function() {
  if (eskiBasla) eskiBasla();
  oyunuBaslat();
  hareketEt();
};
