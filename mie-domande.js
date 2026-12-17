/* ---------- Le mie domande: quelle ufficiali (o di libri) che aggiungi tu ----------
   Restano SOLO in questo telefono: non vengono mai caricate su internet.
   Le foto occupano spazio, per questo usano l'archivio "tolc" del telefono. */
let MIE = [];
let archivio = null;

function apriArchivio() {
  return new Promise((ok, no) => {
    const r = indexedDB.open("tolc", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("mie", { keyPath: "id" });
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
}
function operazione(modo, azione) {
  return new Promise((ok, no) => {
    const t = archivio.transaction("mie", modo);
    const richiesta = azione(t.objectStore("mie"));
    t.oncomplete = () => ok(richiesta.result);
    t.onerror = () => no(t.error);
  });
}
async function caricaMie() {
  try {
    archivio = await apriArchivio();
    MIE = await operazione("readonly", (s) => s.getAll());
  } catch (e) { MIE = []; }
}
async function salvaMia(d) {
  await operazione("readwrite", (s) => s.put(d));
  MIE = MIE.filter((x) => x.id !== d.id).concat(d);
}
async function cancellaMia(id) {
  await operazione("readwrite", (s) => s.delete(id));
  MIE = MIE.filter((x) => x.id !== id);
  delete stato.risposte[id];
  salva();
}

// Rimpicciolisce la foto per non riempire il telefono
function riduciFoto(file) {
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scala = Math.min(1, 1300 / Math.max(img.width, img.height));
      const tela = document.createElement("canvas");
      tela.width = Math.round(img.width * scala);
      tela.height = Math.round(img.height * scala);
      const c = tela.getContext("2d");
      c.fillStyle = "#fff";
      c.fillRect(0, 0, tela.width, tela.height);
      c.drawImage(img, 0, 0, tela.width, tela.height);
      URL.revokeObjectURL(url);
      ok(tela.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error("immagine non leggibile")); };
    img.src = url;
  });
}

function schermataMie() {
  const elenco = MIE.slice().reverse().map((d) => `
    <div class="carta riga">
      <div class="cresce">
        <span class="etichetta">${MATERIE[d.materia].nome}</span>${d.ufficiale ? '<span class="etichetta ufficiale">ufficiale</span>' : ""}
        <p>${d.foto ? "📷 Domanda con foto" : pulito(d.testo.slice(0, 90))}</p>
      </div>
      <button class="chiudi" data-cancella="${d.id}" aria-label="Cancella">🗑️</button>
    </div>`).join("");

  schermo().innerHTML = `
    <div class="testa-quiz"><button class="chiudi" data-vai="studia" aria-label="Indietro">←</button><h1>Le mie domande</h1></div>
    <div class="carta">
      <p>Aggiungi qui le domande <b>ufficiali CISIA</b> o quelle dei tuoi libri. Restano solo in questo telefono.</p>
      <p><a href="${ESAME.sitoEsercizi}" target="_blank" rel="noopener">Dove trovo quelle ufficiali? (registrazione gratuita)</a></p>
      <label><input type="checkbox" id="usa-mie" ${stato.usaMie ? "checked" : ""}>Nelle simulazioni usa prima le mie</label>
    </div>
    ${MIE.length ? `<button class="bottone" data-fai="allenaMie">Allenati sulle mie (${MIE.length})</button>` : ""}

    <h2>Aggiungi una domanda</h2>
    <form class="carta" id="nuova">
      <label>Materia
        <select name="materia">${Object.entries(MATERIE).map(([k, m]) => `<option value="${k}">${m.nome}</option>`).join("")}</select>
      </label>
      <label>Foto o screenshot (domanda con le risposte A–E)
        <input type="file" name="foto" accept="image/*">
      </label>
      <p class="tenue">Con la foto non serve scrivere altro. Altrimenti compila i campi qui sotto.</p>
      <label>Testo della domanda<textarea name="testo" rows="3"></textarea></label>
      ${LETTERE.map((l) => `<label>Risposta ${l}<input name="r${l}" autocomplete="off"></label>`).join("")}
      <label>Qual è quella giusta?
        <select name="giusta"><option value="">— scegli —</option>${LETTERE.map((l, i) => `<option value="${i}">${l}</option>`).join("")}</select>
      </label>
      <label>Spiegazione (se vuoi)<textarea name="spiega" rows="2"></textarea></label>
      <label><input type="checkbox" name="ufficiale">È una domanda ufficiale CISIA</label>
      <button class="bottone" type="submit">Salva la domanda</button>
    </form>
    ${MIE.length ? "<h2>Salvate</h2>" + elenco : ""}`;

  document.getElementById("usa-mie").onchange = (e) => { stato.usaMie = e.target.checked; salva(); };
  document.getElementById("nuova").onsubmit = async (e) => {
    e.preventDefault();
    const m = e.target.elements;
    const file = m.foto.files[0];
    const testo = m.testo.value.trim();
    const scelte = LETTERE.map((l) => m["r" + l].value.trim());
    if (m.giusta.value === "") return avviso("Scegli la risposta giusta");
    if (!file && (!testo || scelte.some((s) => !s))) return avviso("Metti una foto, oppure testo e 5 risposte");
    try {
      await salvaMia({
        id: "mia-" + Date.now().toString(36), mia: true, fissa: true, materia: m.materia.value,
        argomento: "mie", testo, scelte: file ? LETTERE.slice() : scelte,
        foto: file ? await riduciFoto(file) : null, giusta: Number(m.giusta.value),
        spiega: m.spiega.value.trim(), ufficiale: m.ufficiale.checked
      });
      avviso("Domanda salvata!");
      schermataMie();
      window.scrollTo(0, 0);
    } catch (err) { avviso("Non riesco a salvarla, riprova con un'altra immagine"); }
  };
}
