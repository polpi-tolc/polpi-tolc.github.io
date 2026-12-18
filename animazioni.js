/* ---------- Movimento: pagine che scorrono, swipe col dito, finestre di conferma ----------
   Chi ha chiesto al telefono "riduci animazioni" vede tutto fermo. */
const menoMoto = window.matchMedia("(prefers-reduced-motion: reduce)");
const CURVA = "cubic-bezier(.22,.9,.3,1)";
let uscita = null;   // l'animazione con cui la pagina vecchia è uscita

function muovi(elemento, passi, durata, altro) {
  if (menoMoto.matches || !elemento) return null;
  return elemento.animate(passi, { duration: durata, easing: CURVA, ...altro });
}
function vibra(ritmo) {
  if (stato.vibra !== false && navigator.vibrate) navigator.vibrate(ritmo);
}

// Fa entrare la pagina appena scritta. verso: "destra", "sinistra", "su"
function entra(verso) {
  const m = document.getElementById("schermo");
  if (uscita) { uscita.cancel(); uscita = null; }
  m.style.transform = "";
  const da = { destra: "translateX(38%)", sinistra: "translateX(-38%)", su: "translateY(34px) scale(.98)" }[verso];
  if (da) muovi(m, [{ transform: da, opacity: 0 }, { transform: "none", opacity: 1 }], verso === "su" ? 320 : 360);
  // i riquadri arrivano uno dopo l'altro
  [...m.children].forEach((e, i) => e.style.setProperty("--i", Math.min(i, 9)));
  m.classList.remove("entra");
  void m.offsetWidth;
  m.classList.add("entra");
  clearTimeout(entra.fine);
  entra.fine = setTimeout(() => m.classList.remove("entra"), 1000);
  contaSu(m);
}

// I numeri con data-conta salgono da zero
function contaSu(dove) {
  if (menoMoto.matches) return;
  dove.querySelectorAll("[data-conta]").forEach((e) => {
    const fine = Number(e.dataset.conta), inizio = performance.now();
    if (!fine) return;
    const passo = (ora) => {
      const t = Math.min(1, Math.max(0, (ora - inizio) / 800));
      e.textContent = Math.round(fine * (1 - (1 - t) ** 3));
      if (t < 1 && e.isConnected) requestAnimationFrame(passo);
    };
    e.textContent = 0;
    requestAnimationFrame(passo);
    // se lo schermo è spento i fotogrammi si fermano: il valore giusto arriva comunque
    setTimeout(() => { if (e.isConnected) e.textContent = fine; }, 900);
  });
}

// "+10" che vola via dalla risposta
function volaPunti(elemento, testo) {
  if (menoMoto.matches || !elemento) return;
  const r = elemento.getBoundingClientRect();
  const p = document.createElement("div");
  p.className = "punti-volanti";
  p.textContent = testo;
  p.style.left = r.right - 70 + "px";
  p.style.top = r.top + "px";
  document.body.appendChild(p);
  setTimeout(() => p.remove(), 1100);
}

/* ---------- Finestra dal basso ----------
   Restituisce true o false. Sostituisce le finestre grigie del browser. */
function chiedi({ umore = "pensa", titolo, testo = "", si = "Sì", no = "No", rosso = false, scambia = false, extra = "" }) {
  // doppio tocco sullo stesso pulsante: una finestra basta
  if (document.querySelector("dialog.foglio:not(.esce)")) return Promise.resolve(false);
  return new Promise((risposta) => {
    const f = document.createElement("dialog");
    f.className = "foglio";
    const bSi = `<button class="bottone ${rosso ? "rosso pieno" : ""}" data-esito="si">${si}</button>`;
    const bNo = no ? `<button class="bottone chiaro" data-esito="no">${no}</button>` : "";
    f.innerHTML = `<div class="centro">${polpi(umore, 110)}<h1>${titolo}</h1><p>${testo}</p></div>${extra}${scambia ? bNo + bSi : bSi + bNo}`;
    let esito = false;
    f.addEventListener("click", (e) => {
      const b = e.target.closest("[data-esito]");
      if (b) { esito = b.dataset.esito === "si"; chiudi(); }
      else if (e.target === f && e.clientY < f.getBoundingClientRect().top) chiudi();   // tocco fuori dalla finestra
    });
    f.addEventListener("cancel", (e) => { e.preventDefault(); chiudi(); });
    f.addEventListener("close", () => chiudi());
    let chiusa = false;
    function chiudi() {
      if (chiusa) return;
      chiusa = true;
      f.classList.add("esce");
      setTimeout(() => { f.close(); f.remove(); risposta(esito); }, menoMoto.matches ? 0 : 200);
    }
    document.body.appendChild(f);
    f.showModal();
  });
}

/* ---------- Swipe ----------
   dove() dice cosa succede scorrendo: { avanti, indietro }. La pagina segue il dito. */
function attivaSwipe(dove) {
  const m = document.getElementById("schermo");
  let g = null, saltaTocco = false;

  m.addEventListener("pointerdown", (e) => {
    g = null;
    if (e.pointerType === "mouse" || !e.isPrimary) return;
    // i bordi servono al gesto "indietro" di Android; nei campi si deve poter scrivere
    if (e.clientX < 22 || e.clientX > innerWidth - 22) return;
    if (e.target.closest("input, select, textarea")) return;
    g = { x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, preso: false, azioni: dove() };
  });
  m.addEventListener("pointermove", (e) => {
    if (!g || !e.isPrimary) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.preso) {
      if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { g = null; return; }   // sta scorrendo in verticale
      if (Math.abs(dx) < 14 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      if (!g.azioni.avanti && !g.azioni.indietro) { g = null; return; }
      g.preso = true;
    }
    g.dx = dx;
    const libero = dx < 0 ? g.azioni.avanti : g.azioni.indietro;
    const x = libero ? dx : dx * .18;               // dove non c'è niente, fa resistenza
    if (!menoMoto.matches) m.style.transform = `translateX(${x}px)`;
    if (g.azioni.menu) pillola(-x / innerWidth);
  });
  const fine = (e) => {
    if (!g || !g.preso) { g = null; return; }
    const { dx, t, azioni } = g;
    g = null;
    saltaTocco = true;
    setTimeout(() => (saltaTocco = false), 60);
    const azione = dx < 0 ? azioni.avanti : azioni.indietro;
    const veloce = Math.abs(dx) / (performance.now() - t) > .45;
    const basta = e.type === "pointerup" && azione && (Math.abs(dx) > innerWidth * .28 || (veloce && Math.abs(dx) > 40));
    if (!basta) {
      const da = m.style.transform;
      m.style.transform = "";
      if (da) muovi(m, [{ transform: da }, { transform: "none" }], 260);
      if (azioni.menu) pillola(0);
      return;
    }
    vibra(8);
    if (menoMoto.matches) return azione();
    uscita = muovi(m, [{ transform: m.style.transform, opacity: 1 },
      { transform: `translateX(${dx < 0 ? -70 : 70}%)`, opacity: 0 }], 130, { fill: "forwards", easing: "ease-out" });
    setTimeout(azione, 120);
    // rete di sicurezza: la pagina non deve mai restare nascosta
    const questa = uscita;
    setTimeout(() => { if (uscita === questa) { questa.cancel(); uscita = null; m.style.transform = ""; } }, 700);
  };
  m.addEventListener("pointerup", fine);
  m.addEventListener("pointercancel", fine);
  // dopo uno swipe il dito non deve anche "premere" un pulsante
  document.addEventListener("click", (e) => { if (saltaTocco) { e.stopPropagation(); e.preventDefault(); } }, true);
}
