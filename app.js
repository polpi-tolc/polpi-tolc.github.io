/* ---------- Le schermate principali e i tocchi ---------- */

const CAP = Object.fromEntries(CAPITOLI.map((c) => [c.id, c]));

/* Il percorso "lock in": 21 giorni. Si avanza quando finisci, non col calendario. */
const c = (id) => ({ tipo: "cap", id });
const q = (materia, n) => ({ tipo: "quiz", materia, n });
const er = { tipo: "errori" }, sim = { tipo: "sim" }, inf = { tipo: "infinito" };
const PIANO = [
  [c("numeri"), q("logica", 6)],
  [c("percentuali"), q("inglese", 8), er],
  [c("assoluto"), c("potenze"), q("logica", 6)],
  [c("letterale"), q("comprensione", 5), er],
  [c("scomposizione"), q("inglese", 8)],
  [c("equazioni1"), q("logica", 8), er],
  [c("equazioni2"), inf, er],
  [c("disequazioni"), q("comprensione", 5), q("inglese", 8)],
  [c("sistemi"), q("logica", 8), er],
  [c("fratte"), inf],
  [sim, er],
  [c("irrazionali"), q("inglese", 8), er],
  [c("logaritmi"), q("logica", 8)],
  [c("retta"), q("comprensione", 5), er],
  [c("coniche"), q("inglese", 10)],
  [c("geometria"), q("logica", 8), er],
  [c("solidi"), inf],
  [c("funzioni"), q("comprensione", 5), er],
  [sim],
  [er, inf, q("logica", 10)],
  [sim, er]
];

function fatto(g, i) { return !!stato.piano[g + "-" + i]; }
function giornoPiano() {
  const n = PIANO.findIndex((compiti, g) => compiti.some((_, i) => !fatto(g, i)));
  return n < 0 ? PIANO.length : n;
}
// Spunta nel percorso il compito di oggi di quel tipo
function segnaPiano(tipo, chiave) {
  const g = giornoPiano();
  if (g >= PIANO.length) return;
  PIANO[g].forEach((t, i) => {
    if (t.tipo === tipo && (!chiave || t.id === chiave || t.materia === chiave)) stato.piano[g + "-" + i] = true;
  });
  salva();
}

/* ---------- Scelta delle domande per allenarsi ---------- */
function daRipassare() {
  const oggi = giorno();
  return Object.entries(stato.risposte)
    .filter(([, r]) => r.ripasso !== undefined && r.scadenza <= oggi)
    .map(([id, r]) => r.copia || BANCA.find((d) => d.id === id) || MIE.find((d) => d.id === id))
    .filter(Boolean);
}

// Tutte le domande disponibili: quelle dell'app più quelle caricate
const tutteLeDomande = () => BANCA.concat(MIE);

function domandeDi(materia, argomento, n) {
  const lista = tutteLeDomande().filter((d) => d.materia === materia && (!argomento || d.argomento === argomento));
  if (materia === "comprensione") return braniInteri(lista, n);
  return menoViste(lista.filter((d) => !d.brano)).slice(0, n);
}

// Argomenti di matematica dal più debole al più forte
function forzaArgomento(materia, argomento) {
  let ok = 0, tutte = 0;
  Object.values(stato.risposte).forEach((r) => {
    if (r.materia === materia && (!argomento || r.argomento === argomento)) { ok += r.ok; tutte += r.ok + r.ko; }
  });
  return { tutte, perc: tutte ? Math.round(ok / tutte * 100) : null };
}

function mazzoQuindici(giaDati) {
  const nuovo = (d) => !giaDati.has(d.id);
  const studiati = CAPITOLI.filter((x) => stato.capitoli[x.id]).map((x) => x.id);
  const argomenti = studiati.length ? studiati : CAPITOLI.slice(0, 3).map((x) => x.id);
  const deboli = mescola(argomenti).sort((a, b) =>
    (forzaArgomento("matematica", a).perc ?? 50) - (forzaArgomento("matematica", b).perc ?? 50));
  const mazzo = [
    ...daRipassare().filter(nuovo).slice(0, 3),
    ...menoViste(tutteLeDomande().filter((d) => d.materia === "matematica" && deboli.slice(0, 3).includes(d.argomento))).filter(nuovo).slice(0, 4),
    generaDomanda(deboli[0]),
    ...domandeDi("logica", null, 40).filter(nuovo).slice(0, 2),
    ...domandeDi("inglese", null, 40).filter(nuovo).slice(0, 2)
  ].filter(Boolean);
  const unici = [...new Map(mazzo.map((d) => [d.id, d])).values()];
  unici.forEach((d) => giaDati.add(d.id));
  return mescola(unici);
}

function quindiciMinuti() {
  const giaDati = new Set();
  avviaQuiz({
    titolo: "15 minuti di esercizi", minuti: 15,
    domande: mazzoQuindici(giaDati), altre: () => mazzoQuindici(giaDati),
    alTermine: () => { stato.quindici++; salva(); }
  });
}
function allenaErrori() {
  avviaQuiz({ titolo: "Ripasso errori", domande: mescola(daRipassare()).slice(0, 20), alTermine: () => segnaPiano("errori") });
}
function allenaInfinito(argomento) {
  const serie = () => Array.from({ length: 10 }, () => generaDomanda(argomento)).filter(Boolean);
  avviaQuiz({ titolo: "Allenamento infinito", domande: serie(), alTermine: () => segnaPiano("infinito") });
}
function allenaMateria(materia, n) {
  const domande = domandeDi(materia, null, n);
  avviaQuiz({ titolo: MATERIE[materia].nome, domande, alTermine: () => segnaPiano("quiz", materia) });
}
function quizCapitolo(id) {
  const domande = domandeDi("matematica", id, 8);
  avviaQuiz({
    titolo: CAP[id].titolo, domande,
    alTermine: (perc) => {
      const x = stato.capitoli[id] || { migliore: 0 };
      x.migliore = Math.max(x.migliore, perc);
      stato.capitoli[id] = x;
      if (perc >= 50) segnaPiano("cap", id);
      else setTimeout(() => avviso("Per spuntare il capitolo serve almeno il 50%: riprova!"), 100);
      salva();
    }
  });
}

/* ---------- Oggi ---------- */
function infoCompito(t) {
  if (t.tipo === "cap") return [CAP[t.id].icona, CAP[t.id].titolo, "Lezione + mini quiz"];
  if (t.tipo === "quiz") return [MATERIE[t.materia].icona, MATERIE[t.materia].nome, t.n + " domande"];
  if (t.tipo === "errori") return ["🔁", "Ripasso errori", daRipassare().length + " da rivedere"];
  if (t.tipo === "sim") return ["🎓", "Esame simulato", "105 minuti, tutto intero"];
  return ["♾️", "Calcoli a raffica", "10 domande con numeri sempre nuovi"];
}

function saluto() {
  const ultimi = Object.keys(stato.giorni).sort();
  const ultimo = ultimi[ultimi.length - 1];
  if (!ultimo) return ["ciao", "Ciao! Sono Polpi.", "Ho 8 braccia e un obiettivo: farti passare il TOLC-E. Partiamo da zero, insieme."];
  if (ultimo === giorno()) {
    return stato.giorni[ultimo] >= 20 ? ["festa", "Che giornata!", "Obiettivo di oggi superato. Fiero di te."]
      : ["forza", "Bene così!", "Mancano " + (20 - stato.giorni[ultimo]) + " risposte all'obiettivo di oggi."];
  }
  if (ultimo < traGiorni(-2)) return ["dorme", "Yawn… bentornato!", "Mi ero addormentato. Bastano 15 minuti per ripartire."];
  return ["ciao", "Eccoti!", "Oggi teniamo viva la serie?"];
}

function schermataOggi() {
  const [umore, titolo, testo] = saluto();
  const liv = livello();
  const g = giornoPiano();
  let conto = "";
  if (stato.dataEsame) {
    const giorni = Math.round((new Date(stato.dataEsame + "T00:00") - new Date(giorno() + "T00:00")) / 86400000);
    if (giorni >= 0) conto = `<p class="tenue">📅 ${giorni === 0 ? "È oggi: in bocca al polpo!" : giorni === 1 ? "Manca 1 giorno all'esame" : "Mancano " + giorni + " giorni all'esame"}</p>`;
  }
  const compiti = g < PIANO.length ? PIANO[g].map((t, i) => {
    const [icona, nome, sotto] = infoCompito(t);
    return `<button class="carta voce ${fatto(g, i) ? "fatta" : ""}" data-compito="${g}-${i}">
      <span class="bollo">${fatto(g, i) ? "✓" : icona}</span>
      <span class="cresce"><b>${nome}</b><span class="tenue">${sotto}</span></span></button>`;
  }).join("") : `<div class="carta centro">🏆 <b>Percorso completato!</b><p class="tenue">Ora continua con simulazioni, errori e 15 minuti al giorno.</p></div>`;

  // dopo un po' di lavoro ricorda di mettere al sicuro i dati
  const daSalvare = Object.keys(stato.risposte).length >= 20 && stato.ultimaCopia < traGiorni(-14);

  schermo().innerHTML = `
    ${testata("Polpi TOLC-E")}
    <div class="eroe">
      <div class="fumetto"><h1>${titolo}</h1><p>${testo}</p>${conto}</div>
      ${polpi(umore, 118)}
    </div>
    <div class="numeri">
      <div class="carta"><b>🔥 <span data-conta="${giorniDiFila()}">${giorniDiFila()}</span></b><span class="tenue">giorni di fila</span></div>
      <div class="carta"><b>⭐ <span data-conta="${stato.xp}">${stato.xp}</span></b><span class="tenue">punti</span></div>
      <div class="carta"><b>🐙 ${liv.n}</b><span class="tenue">livello</span><div class="barra"><i style="width:${liv.parte * 100}%"></i></div></div>
    </div>
    ${esame ? `<button class="bottone verde" data-fai="riprendi">▶ Riprendi la simulazione in corso</button>` : ""}
    <button class="bottone" data-fai="quindici">⏱️ 15 minuti di esercizi</button>
    ${daSalvare ? `<button class="carta voce" data-vai="impostazioni" style="margin-top:12px"><span class="bollo">💾</span><span class="cresce"><b>Metti al sicuro i tuoi progressi</b><span class="tenue">Salva una copia: basta un tocco</span></span></button>` : ""}
    <h2>Percorso lock in ${g < PIANO.length ? "· giorno " + (g + 1) + " di " + PIANO.length : ""}</h2>
    <div class="barra" style="margin-bottom:12px"><i style="width:${g / PIANO.length * 100}%"></i></div>
    ${compiti}`;
}

function apriCompito(chiave) {
  const [g, i] = chiave.split("-").map(Number);
  const t = PIANO[g][i];
  if (t.tipo === "cap") location.hash = "#capitolo/" + t.id;
  else if (t.tipo === "quiz") allenaMateria(t.materia, t.n);
  else if (t.tipo === "errori") {
    if (daRipassare().length) allenaErrori();
    else { stato.piano[chiave] = true; salva(); avviso("Nessun errore da ripassare: spuntato!"); schermataOggi(); }
  } else if (t.tipo === "sim") location.hash = "#simula";
  else allenaInfinito();
}

/* ---------- Studia ---------- */
function schermataStudia() {
  const capitoli = CAPITOLI.map((x, i) => {
    const s = stato.capitoli[x.id];
    const f = forzaArgomento("matematica", x.id);
    const stelle = !s ? "da iniziare" : s.migliore >= 85 ? "⭐⭐⭐" : s.migliore >= 65 ? "⭐⭐" : s.migliore >= 50 ? "⭐" : "da ripassare";
    return `<button class="carta voce ${s && s.migliore >= 65 ? "fatta" : ""}" data-vai="capitolo/${x.id}">
      <span class="bollo">${x.icona}</span>
      <span class="cresce"><b>${i + 1}. ${x.titolo}</b><span class="tenue">${stelle}${f.perc !== null ? " · " + f.perc + "% giuste" : ""}</span></span></button>`;
  }).join("");

  schermo().innerHTML = `
    <h1>Studia</h1>
    <h2>Allenati per materia</h2>
    <div class="griglia">
      ${Object.entries(MATERIE).map(([k, m]) => `
        <button class="carta" data-materia="${k}"><span class="emoji">${m.icona}</span><b>${m.nome}</b>
        <span class="tenue">${tutteLeDomande().filter((d) => d.materia === k).length} domande</span></button>`).join("")}
      <button class="carta" data-fai="infinito"><span class="emoji">♾️</span><b>Calcoli infiniti</b><span class="tenue">numeri sempre nuovi</span></button>
      <button class="carta" data-vai="mie"><span class="emoji">📦</span><b>Le mie domande</b><span class="tenue">carica quelle vere</span></button>
    </div>
    <h2>Trucchi per le altre prove</h2>
    ${STRATEGIE.map((s) => `<button class="carta voce" data-vai="strategia/${s.id}"><span class="bollo">${s.icona}</span><span class="cresce"><b>${s.titolo}</b></span></button>`).join("")}
    <button class="carta voce" data-vai="formulario"><span class="bollo">🧾</span><span class="cresce"><b>Formulario</b><span class="tenue">tutte le formule in una pagina</span></span></button>
    <h2>Teoria di matematica, da zero</h2>
    ${capitoli}`;
}

function paginaLezione(titolo, html, pulsanti) {
  schermo().innerHTML = `
    <div class="testa-quiz"><button class="chiudi" data-fai="indietro" aria-label="Indietro">←</button><h1>${titolo}</h1></div>
    <div class="carta lezione">${matematica(html)}</div>${pulsanti || ""}`;
}
function schermataCapitolo(id) {
  const x = CAP[id];
  if (!x) return schermataStudia();
  paginaLezione(x.icona + " " + x.titolo, x.html, `
    <button class="bottone" data-capquiz="${id}">Ho capito: mini quiz</button>
    <button class="bottone chiaro" data-capinfinito="${id}">♾️ Altri esercizi su questo</button>`);
}

/* ---------- Simula ---------- */
function schermataSimula() {
  const storia = stato.simulazioni.slice().reverse().slice(0, 8).map((s) => `
    <div class="carta riga"><span class="cresce">${s.data.split("-").reverse().join("/")} · ${s.solo ? MATERIE[s.solo].nome : pulito(s.nome || "Esame completo")}</span>
    <b>${s.massimo ? numero(s.totale) + "/" + s.massimo : numero(s.sezioni.inglese.punti) + "/" + s.sezioni.inglese.su}</b></div>`).join("");
  const prove = proveCaricate().filter((p) => p.domande.length >= 36);
  schermo().innerHTML = `
    <h1>Esame simulato</h1>
    ${esame ? `<button class="bottone verde" data-fai="riprendi">▶ Riprendi la prova in corso</button>
      <button class="bottone rosso" data-fai="annulla">Butta via la prova in corso</button>` : `
    <div class="carta">
      <p>Come il TOLC-E vero: stesso ordine, stessi tempi, stesso punteggio.</p>
      ${ESAME.sezioni.map((s) => `<p>${MATERIE[s.id].icona} <b>${s.nome}</b>: ${s.domande} domande, ${s.minuti} min</p>`).join("")}
      <p class="tenue">Regole CISIA controllate il ${ESAME.controllato}. ${prove.length && stato.usaMie ? "Entrano per prime le domande vere che hai caricato." : "Le domande dell'app sono di allenamento, scritte sul programma ufficiale: non sono quelle del CISIA."}</p>
      <button class="bottone" data-simula="">🎓 Inizia l'esame completo</button>
    </div>
    <h2>Prove vere del CISIA</h2>
    ${prove.length ? prove.map((p) => `<button class="carta voce" data-prova="${p.codice}"><span class="bollo">📜</span><span class="cresce"><b>${pulito(p.nome)}</b><span class="tenue">le sue ${p.domande.filter((d) => d.materia !== "inglese").length} domande + inglese</span></span></button>`).join("")
      : `<button class="carta voce" data-vai="mie"><span class="bollo">📦</span><span class="cresce"><b>Carica le domande vere</b><span class="tenue">poi puoi rifare qui le prove intere</span></span></button>`}
    <h2>Solo una sezione</h2>
    <div class="griglia">${ESAME.sezioni.map((s) => `<button class="carta" data-simula="${s.id}"><span class="emoji">${MATERIE[s.id].icona}</span><b>${MATERIE[s.id].nome}</b><span class="tenue">${s.minuti} minuti</span></button>`).join("")}</div>`}
    <h2>Simulazioni sul sito CISIA</h2>
    <div class="carta"><p>Il CISIA ha simulazioni gratuite con le sue domande (serve registrarsi). Falle ogni tanto e segna il risultato in <b>Progressi</b>.</p>
      <a class="bottone chiaro" href="${ESAME.sitoEsercizi}" target="_blank" rel="noopener">Apri il sito CISIA ↗</a></div>
    ${storia ? "<h2>Le tue ultime prove</h2>" + storia : ""}`;
}

/* ---------- Errori ---------- */
function schermataErrori() {
  const oggi = daRipassare();
  const tutti = Object.values(stato.risposte).filter((r) => r.ripasso !== undefined);
  const perMateria = Object.entries(MATERIE).map(([k, m]) => {
    const n = tutti.filter((r) => r.materia === k).length;
    return n ? `<div class="carta riga"><span class="cresce">${m.icona} ${m.nome}</span><b>${n}</b></div>` : "";
  }).join("");
  schermo().innerHTML = `
    <h1>Ripasso errori</h1>
    <div class="centro">${polpi(oggi.length ? "forza" : tutti.length ? "ciao" : "festa", 140)}
      <p><b>${oggi.length ? (oggi.length === 1 ? "1 domanda" : oggi.length + " domande") + " da ripassare adesso" : tutti.length ? "Per oggi sei a posto! Torneranno nei prossimi giorni." : "Nessun errore in sospeso."}</b></p></div>
    ${oggi.length ? `<button class="bottone" data-fai="errori">🔁 Ripassa ora</button>` : ""}
    ${perMateria ? "<h2>In lavorazione</h2>" + perMateria : ""}
    <div class="carta"><p class="tenue">Come funziona: la domanda che sbagli torna subito. Se poi la azzecchi, ricompare dopo 1 giorno, poi dopo 3 e dopo 7. Superati tutti, è imparata.</p></div>`;
}

/* ---------- Progressi ---------- */
function medaglie() {
  const risposte = Object.values(stato.risposte).reduce((n, r) => n + r.ok, 0);
  const complete = stato.simulazioni.filter((s) => !s.solo);
  return [
    ["🌱", "Primo passo", risposte >= 1], ["💯", "100 giuste", risposte >= 100], ["🚀", "500 giuste", risposte >= 500],
    ["🔥", "3 giorni di fila", giorniDiFila() >= 3], ["🌋", "7 giorni di fila", giorniDiFila() >= 7], ["⏱️", "10 volte 15 minuti", stato.quindici >= 10],
    ["📚", "5 capitoli", Object.values(stato.capitoli).filter((x) => x.migliore >= 65).length >= 5],
    ["🧠", "Tutta la teoria", Object.values(stato.capitoli).filter((x) => x.migliore >= 65).length >= CAPITOLI.length],
    ["🎓", "Primo esame", complete.length >= 1], ["🏅", "18 punti", complete.some((s) => s.totale >= 18)],
    ["👑", "27 punti", complete.some((s) => s.totale >= 27)], ["🐙", "Livello 10", livello().n >= 10]
  ];
}

function schermataProgressi() {
  const complete = stato.simulazioni.filter((s) => !s.solo).slice(-8);
  const argomenti = CAPITOLI.map((x) => ({ x, f: forzaArgomento("matematica", x.id) })).filter((a) => a.f.tutte)
    .sort((a, b) => a.f.perc - b.f.perc);
  const riga = (nome, f) => `<p>${nome} <span class="tenue">${f.perc === null ? "ancora niente" : f.perc + "% su " + f.tutte}</span></p>
    <div class="barra"><i style="width:${f.perc || 0}%"></i></div>`;

  schermo().innerHTML = `
    ${testata("Progressi")}
    <h2>Per materia</h2>
    <div class="carta">${Object.entries(MATERIE).map(([k, m]) => riga(m.icona + " " + m.nome, forzaArgomento(k))).join("")}</div>
    ${argomenti.length ? `<h2>Matematica: dal più debole</h2><div class="carta">${argomenti.map((a) => riga(a.x.titolo, a.f)).join("")}</div>` : ""}
    ${complete.length ? `<h2>Esami completi (su 36)</h2><div class="carta" style="padding-top:30px"><div class="colonne">${complete.map((s) =>
      `<div style="height:${Math.max(0, s.totale / 36 * 100)}%"><span>${numero(s.totale)}</span></div>`).join("")}</div></div>` : ""}
    <h2>Medaglie</h2>
    <div class="medaglie">${medaglie().map(([i, nome, ok]) => `<div class="${ok ? "" : "spenta"}"><b>${i}</b>${nome}</div>`).join("")}</div>

    <h2>Simulazioni ufficiali CISIA</h2>
    <form class="carta" id="ufficiale">
      ${ESAME.sezioni.map((s) => `<label>${s.nome} (punti su ${s.domande})<input name="${s.id}" type="number" inputmode="decimal" step="0.25" min="${s.senzaPenalita ? 0 : -s.domande / 4}" max="${s.domande}" required></label>`).join("")}
      <button class="bottone" type="submit">Segna il risultato</button>
    </form>
    ${stato.ufficiali.slice().reverse().map((u) => `<div class="carta riga"><span class="cresce">${u.data.split("-").reverse().join("/")}<br><span class="tenue">Log ${numero(u.logica)} · Comp ${numero(u.comprensione)} · Mat ${numero(u.matematica)} · Ing ${numero(u.inglese)}</span></span><b>${numero(u.logica + u.comprensione + u.matematica)}/36</b></div>`).join("")}

    <button class="carta voce" data-vai="impostazioni"><span class="bollo">⚙️</span><span class="cresce"><b>Impostazioni e salvataggio dati</b><span class="tenue">copia, ripristino, aspetto</span></span></button>`;

  document.getElementById("ufficiale").onsubmit = (e) => {
    e.preventDefault();
    const u = { data: giorno() };
    ESAME.sezioni.forEach((s) => (u[s.id] = Number(e.target.elements[s.id].value)));
    stato.ufficiali.push(u);
    salva();
    avviso("Risultato segnato!");
    schermataProgressi();
  };
}

/* ---------- Impostazioni ---------- */
const testata = (titolo) => `<div class="riga testata"><h1 class="cresce">${titolo}</h1>
  <button class="ingranaggio" data-vai="impostazioni" aria-label="Impostazioni">⚙️</button></div>`;

function schermataImpostazioni() {
  const quando = !stato.ultimaCopia ? "Non hai ancora salvato nessuna copia."
    : "Ultima copia: " + (stato.ultimaCopia === giorno() ? "oggi ✅" : stato.ultimaCopia.split("-").reverse().join("/"));
  schermo().innerHTML = `
    <div class="testa-quiz"><button class="chiudi" data-fai="indietro" aria-label="Indietro">←</button><h1>Impostazioni</h1></div>
    <h2>💾 I tuoi dati</h2>
    <div class="carta">
      <p>Punti, errori e domande vivono solo in questo telefono. <b>Se cancelli i dati di Chrome spariscono</b>: con una copia li riprendi in un attimo.</p>
      <p class="tenue">${quando}</p>
      <button class="bottone" data-fai="copia">⬇️ Salva una copia</button>
      <label class="bottone chiaro file">⬆️ Riprendi da una copia<input type="file" id="ripristina" accept="${TIPI_FILE}"></label>
      <p class="tenue">La copia finisce nella cartella Download. Per stare tranquillo, mettila anche su Google Drive.</p>
    </div>
    <h2>🎨 Aspetto</h2>
    <div class="carta">
      <label style="margin-top:0">Colori<select id="tema">
        ${[["auto", "Come il telefono"], ["chiaro", "Chiaro"], ["scuro", "Scuro"]].map(([v, t]) => `<option value="${v}" ${stato.tema === v ? "selected" : ""}>${t}</option>`).join("")}
      </select></label>
      <label><input type="checkbox" id="vibra" ${stato.vibra ? "checked" : ""}>Piccole vibrazioni quando rispondi</label>
      <label>Data dell'esame (facoltativa)<input type="date" id="data-esame" value="${stato.dataEsame}"></label>
    </div>
    <h2>🧨 Ricominciare da capo</h2>
    <div class="carta">
      <p class="tenue">Cancella tutto da questo telefono. Te lo chiedo due volte, quindi non può succedere per sbaglio.</p>
      <button class="bottone rosso" data-fai="ripristinaTutto">Ripristina tutto</button>
    </div>`;
  document.getElementById("tema").onchange = (e) => { stato.tema = e.target.value; salva(); applicaTema(); };
  document.getElementById("vibra").onchange = (e) => { stato.vibra = e.target.checked; salva(); vibra(20); };
  document.getElementById("data-esame").onchange = (e) => { stato.dataEsame = e.target.value; salva(); };
  document.getElementById("ripristina").onchange = (e) => { const f = e.target.files[0]; e.target.value = ""; apriFile(f); };
}

/* ---------- Copia, ripristino, ricominciare ---------- */
function salvaCopia() {
  stato.ultimaCopia = giorno();
  salva();
  const blob = new Blob([JSON.stringify({ app: "polpi-tolc", stato, mie: MIE })], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "polpi-tolc-copia-" + giorno() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  avviso("Copia salvata nei Download");
  if (location.hash === "#impostazioni" && !document.querySelector("dialog[open]")) schermataImpostazioni();
}

// Tiene solo i campi che conosciamo e del tipo giusto
function controllaStato(s) {
  const nuovo = STATO_VUOTO();
  Object.keys(nuovo).forEach((k) => {
    if (s[k] !== null && typeof s[k] === typeof nuovo[k] && Array.isArray(s[k]) === Array.isArray(nuovo[k])) nuovo[k] = s[k];
  });
  const data = /^\d{4}-\d\d-\d\d$/;
  nuovo.risposte = Object.fromEntries(Object.entries(nuovo.risposte).filter(([, r]) => r && Object.hasOwn(MATERIE, r.materia)));
  const prova = (p) => p && data.test(p.data);
  nuovo.simulazioni = nuovo.simulazioni.filter((p) => prova(p) && p.sezioni && Number.isFinite(p.totale) && Number.isFinite(p.massimo));
  nuovo.ufficiali = nuovo.ufficiali.filter(prova);
  if (!data.test(nuovo.dataEsame)) nuovo.dataEsame = "";
  if (!data.test(nuovo.ultimaCopia)) nuovo.ultimaCopia = "";
  return nuovo;
}
async function ripristinaCopia(dati) {
  if (!dati.stato || typeof dati.stato !== "object" || !Array.isArray(dati.mie)) {
    return chiedi({ umore: "oh", titolo: "Questa copia è rovinata", testo: "Prova con un'altra. Non ho cambiato nulla.", si: "Ho capito", no: "" });
  }
  const nuovo = controllaStato(dati.stato);
  const domande = dati.mie.map(controllaMia).filter(Boolean);
  const si = await chiedi({
    titolo: "Riprendo questa copia?",
    testo: `Contiene <b>${Math.round(nuovo.xp) || 0} punti</b>, ${Object.keys(nuovo.risposte).length} domande già fatte e ${domande.length} caricate da te. Prende il posto dei progressi di adesso.`,
    si: "Sì, riprendi", no: "Annulla"
  });
  if (!si) return;
  try { if (domande.length) await salvaMie(domande); }
  catch (e) { return chiedi({ umore: "oh", titolo: "Memoria piena", testo: "Libera un po' di spazio e riprova. Non ho cambiato nulla.", si: "Ho capito", no: "" }); }
  stato = nuovo;
  salva();
  applicaTema();
  coriandoli(80);
  avviso("Bentornato! Tutto ripreso");
  vai("oggi");
}

async function ripristinaTutto() {
  const primo = await chiedi({
    umore: "oh", titolo: "Vuoi ripristinare tutto?", rosso: true, si: "Sì", no: "No, torna indietro",
    testo: `Spariscono punti, errori, risultati${MIE.length ? " e le " + MIE.length + " domande caricate" : ""}.`,
    extra: `<button class="bottone chiaro" data-fai="copia">💾 Prima salva una copia</button>`
  });
  if (!primo) return;
  // i pulsanti sono scambiati: due tocchi veloci nello stesso punto non cancellano nulla
  const secondo = await chiedi({
    umore: "oh", titolo: "Sei sicuro?", rosso: true, scambia: true, si: "Sì, cancella tutto", no: "No, ci ripenso",
    testo: "Da qui non si torna indietro, a meno che tu non abbia una copia."
  });
  if (!secondo) return;
  try { await svuotaMie(); }
  catch (e) { return avviso("Non ci sono riuscito, riprova"); }
  esame = null;
  salvaEsame();
  quiz = null;
  stato = STATO_VUOTO();
  salva();
  applicaTema();
  avviso("Fatto: si riparte da zero!");
  vai("oggi");
}
/* ---------- Tema, menu e navigazione ---------- */
const scuro = window.matchMedia("(prefers-color-scheme: dark)");
function applicaTema() {
  const t = stato.tema === "auto" ? (scuro.matches ? "scuro" : "chiaro") : stato.tema;
  document.documentElement.dataset.tema = t;
  document.querySelector('meta[name="theme-color"]').content = t === "scuro" ? "#121024" : "#f3f2fd";
}
scuro.addEventListener("change", applicaTema);

const MENU = [["oggi", "🏠", "Oggi"], ["studia", "📚", "Studia"], ["simula", "🎓", "Simula"], ["errori", "🔁", "Errori"], ["progressi", "📈", "Progressi"]];
// Le pagine interne e la pagina del menu da cui dipendono
const DENTRO = { capitolo: "studia", strategia: "studia", formulario: "studia", mie: "studia", impostazioni: "oggi" };
// La freccia indietro riporta alla pagina del menu da cui si è arrivati
const padre = (pagina) => ultimaDelMenu || DENTRO[pagina];
let paginaPrima = null;     // da dove arrivo: serve per scegliere il verso dell'animazione
let ultimaDelMenu = null;   // l'ultima pagina del menu visitata

const paginaOra = () => (location.hash.slice(1) || "oggi").split("/")[0];
function vai(pagina) {
  if (location.hash === "#" + pagina) mostra(); else location.hash = "#" + pagina;
}
function indietro() { vai(padre(paginaOra()) || "oggi"); }

function versoPer(pagina) {
  const prima = paginaPrima;
  paginaPrima = pagina;
  if (prima === null || prima === pagina) return "";
  if (pagina in DENTRO) return "destra";
  if (prima in DENTRO) return "sinistra";
  const posto = (p) => MENU.findIndex((m) => m[0] === p);
  if (posto(prima) < 0 || posto(pagina) < 0) return "su";
  return posto(pagina) > posto(prima) ? "destra" : "sinistra";
}

function mostra() {
  const arg = location.hash.split("/")[1];
  let pagina = paginaOra();
  if (pagina === "quiz" && quiz) { paginaPrima = "quiz"; return barra(null); }
  fermaOrologio();
  quiz = null;   // uscendo, anche col tasto indietro del telefono, l'allenamento finisce
  // indirizzo sconosciuto, oppure quiz o esame già finito: si va a Oggi
  if (!MENU.some((m) => m[0] === pagina) && !(pagina in DENTRO) && !(pagina === "esame" && esame)) {
    history.replaceState(null, "", "#oggi");
    pagina = "oggi";
  }
  const verso = versoPer(pagina);
  if (pagina === "esame" && esame) { barra(null); return mostraEsame("su"); }
  if (MENU.some((m) => m[0] === pagina)) ultimaDelMenu = pagina;
  barra(pagina);
  if (pagina === "studia") schermataStudia();
  else if (pagina === "capitolo") schermataCapitolo(arg);
  else if (pagina === "strategia") {
    const s = STRATEGIE.find((x) => x.id === arg) || STRATEGIE[0];
    paginaLezione(s.icona + " " + s.titolo, s.html);
  } else if (pagina === "formulario") paginaLezione("🧾 Formulario", FORMULARIO);
  else if (pagina === "mie") schermataMie();
  else if (pagina === "impostazioni") schermataImpostazioni();
  else if (pagina === "simula") schermataSimula();
  else if (pagina === "errori") schermataErrori();
  else if (pagina === "progressi") schermataProgressi();
  else schermataOggi();
  window.scrollTo(0, 0);
  entra(verso);
}

/* Il menu resta sempre lo stesso: cambia solo la pagina accesa, così la pillola può scivolare */
let postoMenu = 0;
function barra(pagina) {
  const nav = document.getElementById("barra");
  document.body.classList.toggle("senza-barra", pagina === null);
  nav.inert = pagina === null;
  if (pagina === null) return;
  if (!nav.firstChild) {
    nav.innerHTML = `<div class="binario"><i class="pillola"></i>${MENU.map(([id, icona, nome]) =>
      `<button data-vai="${id}"><span>${icona}<em hidden></em></span>${nome}</button>`).join("")}</div>`;
  }
  const attiva = pagina in DENTRO ? padre(pagina) : pagina;
  postoMenu = Math.max(0, MENU.findIndex((m) => m[0] === attiva));
  nav.querySelectorAll("button").forEach((b, i) => b.classList.toggle("attivo", i === postoMenu));
  const n = daRipassare().length, pallino = nav.querySelectorAll("em")[3];
  pallino.textContent = n;
  pallino.hidden = !n;
  pillola(0);
}
// Sposta la pillola: con un numero diverso da zero segue il dito
function pillola(spostamento) {
  const b = document.querySelector(".binario");
  b.classList.toggle("trascina", spostamento !== 0);
  b.style.setProperty("--posto", Math.min(4, Math.max(0, postoMenu + spostamento)));
}

// Cosa succede scorrendo col dito, a seconda di dove ci si trova
function azioniSwipe() {
  const pagina = paginaOra();
  if (pagina === "quiz") return { avanti: quiz && document.querySelector('[data-fai="avanti"]') ? avanti : null };
  if (pagina === "esame") {
    if (!esame || !esame.scadenza) return {};
    const { q } = esame, n = esame.sezioni[esame.sez].domande.length;
    return { avanti: q < n - 1 ? () => vaiDomanda(q + 1) : null, indietro: q ? () => vaiDomanda(q - 1) : null };
  }
  if (pagina in DENTRO) return { indietro };
  const i = Math.max(0, MENU.findIndex((m) => m[0] === pagina));
  return {
    menu: true,
    avanti: i < MENU.length - 1 ? () => vai(MENU[i + 1][0]) : null,
    indietro: i ? () => vai(MENU[i - 1][0]) : null
  };
}

const AZIONI = {
  quindici: quindiciMinuti, errori: allenaErrori, infinito: () => allenaInfinito(),
  controlla: () => controlla(false), nonso: () => controlla(true), avanti, indietro,
  esci: async () => {
    if (!quiz.fatte || await chiedi({ titolo: "Ti fermi qui?", testo: "Quello che hai fatto resta salvato.", si: "Sì, esci", no: "Continuo" })) fineQuiz();
  },
  rifai: () => avviaQuiz({ titolo: "Di nuovo le sbagliate", domande: quiz.sbagliate }),
  allenaMie: () => avviaQuiz({ titolo: "Le mie domande", domande: varie(MIE.filter((d) => !d.brano), 15).concat(braniInteri(MIE, 5)) }),
  riprendi: () => vai("esame"),
  via: viaSezione,
  pausa: () => { vai("simula"); avviso("La prova è salvata, ma il tempo scorre"); },
  annulla: async () => {
    if (await chiedi({ umore: "oh", titolo: "Butto via questa prova?", testo: "Le risposte date finora si perdono.", rosso: true, si: "Sì, buttala", no: "No, la tengo" })) annullaEsame();
  },
  chiudiSezione: async () => {
    if (!await chiedi({ titolo: "Chiudi la sezione?", testo: "Come all'esame vero, non potrai tornare indietro.", si: "Sì, chiudi", no: "Ricontrollo" })) return;
    chiudiSezione(false);
    window.scrollTo(0, 0);
  },
  copia: salvaCopia, ripristinaTutto
};

async function cancellaDomanda(id) {
  if (!await chiedi({ titolo: "Cancello questa domanda?", rosso: true, si: "Sì, cancella", no: "No" })) return;
  await cancellaMie([id]);
  schermataMie();
}
async function togliProva(codice) {
  const p = proveCaricate().find((x) => x.codice === codice);
  if (!await chiedi({ titolo: "Tolgo questa prova?", testo: pulito(p.nome) + ": potrai ricaricarla dal file.", rosso: true, si: "Sì, togli", no: "No" })) return;
  await cancellaMie(p.domande.map((d) => d.id));
  schermataMie();
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.vai !== undefined) vai(d.vai);
  else if (d.fai) AZIONI[d.fai]();
  else if (d.scelta !== undefined) scegliRisposta(Number(d.scelta));
  else if (d.risposta !== undefined) rispondiEsame(Number(d.risposta));
  else if (d.domanda !== undefined) vaiDomanda(Number(d.domanda));
  else if (d.materia) allenaMateria(d.materia, d.materia === "comprensione" ? 5 : 10);
  else if (d.compito) apriCompito(d.compito);
  else if (d.capquiz) quizCapitolo(d.capquiz);
  else if (d.capinfinito) allenaInfinito(d.capinfinito);
  else if (d.prova) iniziaEsame(null, proveCaricate().find((p) => p.codice === d.prova));
  else if (d.simula !== undefined) iniziaEsame(d.simula || null);
  else if (d.cancella) cancellaDomanda(d.cancella);
  else if (d.togli) togliProva(d.togli);
});
window.addEventListener("hashchange", mostra);

applicaTema();
attivaSwipe(azioniSwipe);
caricaMie().then(mostra);
// Chiede al telefono di non cancellare i dati da solo quando manca spazio
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});