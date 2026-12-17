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
    t.oncomplete = () => ok(richiesta && richiesta.result);
    t.onerror = t.onabort = () => no(t.error);
  });
}
async function caricaMie() {
  try {
    archivio = await apriArchivio();
    MIE = await operazione("readonly", (s) => s.getAll());
  } catch (e) { MIE = []; }
}
// Salva tutto insieme: o entrano tutte, o nessuna
async function salvaMie(lista) {
  await operazione("readwrite", (s) => { lista.forEach((d) => s.put(d)); });
  const nuove = new Set(lista.map((d) => d.id));
  MIE = MIE.filter((x) => !nuove.has(x.id)).concat(lista);
}
async function cancellaMie(lista) {
  await operazione("readwrite", (s) => { lista.forEach((id) => s.delete(id)); });
  const via = new Set(lista);
  MIE = MIE.filter((x) => !via.has(x.id));
  lista.forEach((id) => delete stato.risposte[id]);
  salva();
}
async function svuotaMie() {
  await operazione("readwrite", (s) => s.clear());
  MIE = [];
}

/* ---------- Controllo dei file caricati ----------
   Prende solo i campi che conosciamo: un file sbagliato non può rompere l'app. */
const IMMAGINE = /^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/;
const testoOk = (t, max) => typeof t === "string" && t.length <= max;
function controllaMia(d) {
  if (!d || !/^(mia|pk)-[a-z0-9-]{1,60}$/.test(d.id) || !Object.hasOwn(MATERIE, d.materia)) return null;
  if (!Array.isArray(d.scelte) || d.scelte.length !== 5 || !d.scelte.every((s) => testoOk(s, 2000))) return null;
  if (!Number.isInteger(d.giusta) || d.giusta < 0 || d.giusta > 4) return null;
  if (!testoOk(d.testo || "", 8000) || !testoOk(d.spiega || "", 8000)) return null;
  if ((d.foto && !IMMAGINE.test(d.foto)) || (d.figura && !IMMAGINE.test(d.figura))) return null;
  const pulita = {
    id: d.id, mia: true, materia: d.materia, argomento: testoOk(d.argomento, 40) ? d.argomento : "mie",
    testo: d.testo || "", scelte: d.scelte.slice(), giusta: d.giusta, spiega: d.spiega || "",
    foto: d.foto || null, ufficiale: !!d.ufficiale
  };
  if (!d.pacchetto) pulita.fissa = true;
  else {
    if (!/^[a-z0-9]{1,20}$/.test(d.prova)) return null;
    Object.assign(pulita, { pacchetto: true, prova: d.prova, nomeProva: String(d.nomeProva).slice(0, 80), numero: Number(d.numero) || 0 });
    if (d.figura) pulita.figura = d.figura;
    if (d.testoBrano && testoOk(d.testoBrano.titolo, 300) && testoOk(d.testoBrano.testo, 30000)) {
      pulita.brano = String(d.brano).slice(0, 80);
      pulita.testoBrano = { titolo: d.testoBrano.titolo, testo: d.testoBrano.testo };
    }
  }
  return pulita;
}

// Un pacchetto contiene una o più prove intere: lo trasforma in domande normali
function leggiPacchetto(dati) {
  const lista = [];
  dati.prove.forEach((p) => {
    if (!/^[a-z0-9]{1,20}$/.test(p.codice)) throw new Error("prova senza codice");
    p.domande.forEach(([numero, materia, argomento, testo, scelte, lettera, spiega, brano, figura]) => {
      const d = controllaMia({
        id: `pk-${p.codice}-${numero}`, pacchetto: true, ufficiale: true, prova: p.codice, nomeProva: p.nome, numero,
        materia, argomento, testo, scelte, giusta: LETTERE.indexOf(lettera), spiega, figura,
        brano: brano ? `pk-${p.codice}-${brano}` : null, testoBrano: brano ? p.brani[brano] : null
      });
      if (!d || (brano && !d.testoBrano)) throw new Error("domanda " + numero + " non valida");
      lista.push(d);
    });
  });
  if (!lista.length) throw new Error("vuoto");
  return lista;
}

// Le prove intere caricate, per rifarle come esame: [{ codice, nome, domande }]
function proveCaricate() {
  const prove = {};
  MIE.filter((d) => d.pacchetto).forEach((d) => {
    const p = prove[d.prova] = prove[d.prova] || { codice: d.prova, nome: d.nomeProva, domande: [] };
    p.domande.push(d);
  });
  return Object.values(prove).sort((a, b) => a.nome.localeCompare(b.nome))
    .map((p) => ({ ...p, domande: p.domande.sort((a, b) => a.numero - b.numero) }));
}

// Accetta sia un pacchetto di domande sia una copia dei dati: capisce da solo quale dei due è
async function apriFile(file) {
  if (!file) return;
  let dati;
  try { dati = JSON.parse(await file.text()); } catch (e) { dati = null; }
  if (dati && dati.tipo === "polpi-pacchetto" && Array.isArray(dati.prove)) return importaPacchetto(dati);
  if (dati && dati.app === "polpi-tolc") return ripristinaCopia(dati);
  return chiedi({ umore: "oh", titolo: "Questo file non va bene", testo: "Scegli il file delle domande oppure una copia salvata da Polpi (finiscono in .json).", si: "Ho capito", no: "" });
}
async function importaPacchetto(dati) {
  let lista;
  try {
    lista = leggiPacchetto(dati);
    await salvaMie(lista);
  } catch (e) {
    return chiedi({ umore: "oh", titolo: "Non ci sono riuscito", testo: "Il file sembra rovinato oppure il telefono ha la memoria piena. Non ho cambiato nulla.", si: "Ho capito", no: "" });
  }
  coriandoli(80);
  await chiedi({ umore: "festa", titolo: lista.length + " domande vere caricate!", testo: "Le trovi negli allenamenti e, come prove intere, nella pagina Simula.", si: "Evviva", no: "" });
  mostra();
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

const TIPI_FILE = ".json,application/json,text/plain,application/octet-stream";

function schermataMie() {
  const aMano = MIE.filter((d) => !d.pacchetto);
  const prove = proveCaricate();
  const elenco = aMano.slice().reverse().map((d) => `
    <div class="carta riga">
      <div class="cresce">
        <span class="etichetta">${MATERIE[d.materia].nome}</span>${d.ufficiale ? '<span class="etichetta ufficiale">ufficiale</span>' : ""}
        <p>${d.foto ? "📷 Domanda con foto" : pulito(d.testo.slice(0, 90))}</p>
      </div>
      <button class="chiudi" data-cancella="${d.id}" aria-label="Cancella">🗑️</button>
    </div>`).join("");

  schermo().innerHTML = `
    <div class="testa-quiz"><button class="chiudi" data-fai="indietro" aria-label="Indietro">←</button><h1>Le mie domande</h1></div>
    <div class="carta">
      <h3 style="margin-top:0">📦 Carica il file delle domande vere</h3>
      <p>Scegli <b>domande-vere-polpi.json</b> dal telefono. Restano solo qui: non finiscono su internet.</p>
      <label class="bottone file">Scegli il file<input type="file" id="pacchetto" accept="${TIPI_FILE}"></label>
    </div>
    ${prove.map((p) => `
      <div class="carta riga">
        <span class="cresce"><b>✔ ${pulito(p.nome)}</b><br><span class="tenue">${p.domande.length} domande</span></span>
        <button class="chiudi" data-togli="${p.codice}" aria-label="Togli questa prova">🗑️</button>
      </div>`).join("")}
    ${MIE.length ? `
      <button class="bottone" data-fai="allenaMie">Allenati su queste (${MIE.length})</button>
      <label class="carta"><input type="checkbox" id="usa-mie" ${stato.usaMie ? "checked" : ""}>Usa prima queste domande nelle simulazioni</label>` : ""}

    <details class="carta">
      <summary>➕ Aggiungi una domanda a mano</summary>
      <form id="nuova">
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
    </details>
    <p class="centro"><a href="${ESAME.sitoEsercizi}" target="_blank" rel="noopener">Dove trovo altre prove ufficiali? (registrazione gratuita)</a></p>
    ${aMano.length ? "<h2>Aggiunte a mano</h2>" + elenco : ""}`;

  document.getElementById("pacchetto").onchange = (e) => { const f = e.target.files[0]; e.target.value = ""; apriFile(f); };
  const usa = document.getElementById("usa-mie");
  if (usa) usa.onchange = (e) => { stato.usaMie = e.target.checked; salva(); };
  document.getElementById("nuova").onsubmit = async (e) => {
    e.preventDefault();
    const m = e.target.elements;
    const file = m.foto.files[0];
    const testo = m.testo.value.trim();
    const scelte = LETTERE.map((l) => m["r" + l].value.trim());
    if (m.giusta.value === "") return avviso("Scegli la risposta giusta");
    if (!file && (!testo || scelte.some((s) => !s))) return avviso("Metti una foto, oppure testo e 5 risposte");
    try {
      await salvaMie([{
        id: "mia-" + Date.now().toString(36), mia: true, fissa: true, materia: m.materia.value,
        argomento: "mie", testo, scelte: file ? LETTERE.slice() : scelte,
        foto: file ? await riduciFoto(file) : null, giusta: Number(m.giusta.value),
        spiega: m.spiega.value.trim(), ufficiale: m.ufficiale.checked
      }]);
      avviso("Domanda salvata!");
      schermataMie();
      window.scrollTo(0, 0);
    } catch (err) { avviso("Non riesco a salvarla, riprova con un'altra immagine"); }
  };
}
