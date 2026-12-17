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

function domandeDi(materia, argomento, n) {
  let lista = BANCA.filter((d) => d.materia === materia && (!argomento || d.argomento === argomento));
  if (stato.usaMie && !argomento) lista = lista.concat(MIE.filter((d) => d.materia === materia));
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
    ...menoViste(BANCA.filter((d) => d.materia === "matematica" && deboli.slice(0, 3).includes(d.argomento))).filter(nuovo).slice(0, 4),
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
  const domande = menoViste(BANCA.filter((d) => d.materia === "matematica" && d.argomento === id)).slice(0, 8);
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
    const giorni = Math.ceil((new Date(stato.dataEsame + "T00:00") - new Date(giorno() + "T00:00")) / 86400000);
    if (giorni >= 0) conto = `<p class="tenue">📅 ${giorni === 0 ? "È oggi: in bocca al polpo!" : "Mancano " + giorni + " giorni all'esame"}</p>`;
  }
  const compiti = g < PIANO.length ? PIANO[g].map((t, i) => {
    const [icona, nome, sotto] = infoCompito(t);
    return `<button class="carta voce ${fatto(g, i) ? "fatta" : ""}" data-compito="${g}-${i}">
      <span class="bollo">${fatto(g, i) ? "✓" : icona}</span>
      <span class="cresce"><b>${nome}</b><span class="tenue">${sotto}</span></span></button>`;
  }).join("") : `<div class="carta centro">🏆 <b>Percorso completato!</b><p class="tenue">Ora continua con simulazioni, errori e 15 minuti al giorno.</p></div>`;

  schermo().innerHTML = `
    <div class="eroe">
      <div class="fumetto"><h1>${titolo}</h1><p>${testo}</p>${conto}</div>
      ${polpi(umore, 118)}
    </div>
    <div class="numeri">
      <div class="carta"><b>🔥 ${giorniDiFila()}</b><span class="tenue">giorni di fila</span></div>
      <div class="carta"><b>⭐ ${stato.xp}</b><span class="tenue">punti</span></div>
      <div class="carta"><b>🐙 ${liv.n}</b><span class="tenue">livello</span><div class="barra"><i style="width:${liv.parte * 100}%"></i></div></div>
    </div>
    ${esame ? `<button class="bottone verde" data-fai="riprendi">▶ Riprendi la simulazione in corso</button>` : ""}
    <button class="bottone" data-fai="quindici">⏱️ 15 minuti di esercizi</button>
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
        <span class="tenue">${BANCA.filter((d) => d.materia === k).length + MIE.filter((d) => d.materia === k).length} domande</span></button>`).join("")}
      <button class="carta" data-fai="infinito"><span class="emoji">♾️</span><b>Calcoli infiniti</b><span class="tenue">numeri sempre nuovi</span></button>
      <button class="carta" data-vai="mie"><span class="emoji">➕</span><b>Le mie domande</b><span class="tenue">aggiungi le ufficiali</span></button>
    </div>
    <h2>Trucchi per le altre prove</h2>
    ${STRATEGIE.map((s) => `<button class="carta voce" data-vai="strategia/${s.id}"><span class="bollo">${s.icona}</span><span class="cresce"><b>${s.titolo}</b></span></button>`).join("")}
    <button class="carta voce" data-vai="formulario"><span class="bollo">🧾</span><span class="cresce"><b>Formulario</b><span class="tenue">tutte le formule in una pagina</span></span></button>
    <h2>Teoria di matematica, da zero</h2>
    ${capitoli}`;
}

function paginaLezione(titolo, html, pulsanti) {
  schermo().innerHTML = `
    <div class="testa-quiz"><button class="chiudi" data-vai="studia" aria-label="Indietro">←</button><h1>${titolo}</h1></div>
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
    <div class="carta riga"><span class="cresce">${s.data.split("-").reverse().join("/")} · ${s.solo ? MATERIE[s.solo].nome : "Esame completo"}</span>
    <b>${s.massimo ? numero(s.totale) + "/" + s.massimo : numero(s.sezioni.inglese.punti) + "/" + s.sezioni.inglese.su}</b></div>`).join("");
  schermo().innerHTML = `
    <h1>Esame simulato</h1>
    ${esame ? `<button class="bottone verde" data-fai="riprendi">▶ Riprendi la prova in corso</button>
      <button class="bottone rosso" data-fai="annulla">Butta via la prova in corso</button>` : `
    <div class="carta">
      <p>Come il TOLC-E vero: stesso ordine, stessi tempi, stesso punteggio.</p>
      ${ESAME.sezioni.map((s) => `<p>${MATERIE[s.id].icona} <b>${s.nome}</b>: ${s.domande} domande, ${s.minuti} min</p>`).join("")}
      <p class="tenue">Regole CISIA controllate il ${ESAME.controllato}. Le domande dell'app sono di allenamento, scritte sul programma ufficiale: non sono quelle del CISIA.</p>
      <button class="bottone" data-simula="">🎓 Inizia l'esame completo</button>
    </div>
    <h2>Solo una sezione</h2>
    <div class="griglia">${ESAME.sezioni.map((s) => `<button class="carta" data-simula="${s.id}"><span class="emoji">${MATERIE[s.id].icona}</span><b>${MATERIE[s.id].nome}</b><span class="tenue">${s.minuti} minuti</span></button>`).join("")}</div>`}
    <h2>Simulazioni ufficiali</h2>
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
      <p><b>${oggi.length ? oggi.length + " domande da ripassare adesso" : tutti.length ? "Per oggi sei a posto! Torneranno nei prossimi giorni." : "Nessun errore in sospeso."}</b></p></div>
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
    <h1>Progressi</h1>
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

    <h2>Impostazioni</h2>
    <div class="carta">
      <label>Aspetto<select id="tema">
        ${[["auto", "Come il telefono"], ["chiaro", "Chiaro"], ["scuro", "Scuro"]].map(([v, t]) => `<option value="${v}" ${stato.tema === v ? "selected" : ""}>${t}</option>`).join("")}
      </select></label>
      <label>Data dell'esame (facoltativa)<input type="date" id="data-esame" value="${stato.dataEsame}"></label>
      <button class="bottone chiaro" data-fai="copia">💾 Salva una copia dei miei dati</button>
      <label>Ripristina da una copia<input type="file" id="ripristina" accept=".json,application/json"></label>
      <button class="bottone rosso" data-fai="azzera">Azzera i progressi</button>
    </div>`;

  document.getElementById("ufficiale").onsubmit = (e) => {
    e.preventDefault();
    const u = { data: giorno() };
    ESAME.sezioni.forEach((s) => (u[s.id] = Number(e.target.elements[s.id].value)));
    stato.ufficiali.push(u);
    salva();
    avviso("Risultato segnato!");
    schermataProgressi();
  };
  document.getElementById("tema").onchange = (e) => { stato.tema = e.target.value; salva(); applicaTema(); };
  document.getElementById("data-esame").onchange = (e) => { stato.dataEsame = e.target.value; salva(); };
  document.getElementById("ripristina").onchange = (e) => ripristina(e.target.files[0]);
}

/* ---------- Copia e ripristino ---------- */
function salvaCopia() {
  const blob = new Blob([JSON.stringify({ app: "polpi-tolc", stato, mie: MIE })], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "polpi-tolc-copia-" + giorno() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
// Controlla che il file sia davvero una nostra copia prima di usarlo
async function ripristina(file) {
  if (!file) return;
  try {
    const dati = JSON.parse(await file.text());
    if (dati.app !== "polpi-tolc" || !dati.stato || !Array.isArray(dati.mie)) throw new Error("non è una copia");
    if (!confirm("Sostituire i progressi di adesso con quelli della copia?")) return;
    const sicura = (d) => /^mia-[a-z0-9]+$/.test(d.id) && MATERIE[d.materia] && Array.isArray(d.scelte) &&
      (d.foto === null || /^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/.test(d.foto));
    for (const d of dati.mie.filter(sicura)) await salvaMia(d);
    stato = Object.assign(STATO_VUOTO(), dati.stato);
    salva();
    applicaTema();
    avviso("Copia ripristinata!");
    schermataProgressi();
  } catch (e) { avviso("Questo file non è una copia di Polpi"); }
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

function mostra() {
  const [pagina, arg] = (location.hash.slice(1) || "oggi").split("/");
  if (pagina === "quiz" && quiz) return barra(null);
  fermaOrologio();
  if (pagina === "esame" && esame) { barra(null); return mostraEsame(); }
  barra(pagina);
  if (pagina === "studia") schermataStudia();
  else if (pagina === "capitolo") schermataCapitolo(arg);
  else if (pagina === "strategia") {
    const s = STRATEGIE.find((x) => x.id === arg) || STRATEGIE[0];
    paginaLezione(s.icona + " " + s.titolo, s.html);
  } else if (pagina === "formulario") paginaLezione("🧾 Formulario", FORMULARIO);
  else if (pagina === "mie") schermataMie();
  else if (pagina === "simula") schermataSimula();
  else if (pagina === "errori") schermataErrori();
  else if (pagina === "progressi") schermataProgressi();
  else schermataOggi();
  window.scrollTo(0, 0);
}

function barra(pagina) {
  const nav = document.getElementById("barra");
  document.body.classList.toggle("senza-barra", pagina === null);
  nav.hidden = pagina === null;
  if (pagina === null) return;
  const attiva = { capitolo: "studia", strategia: "studia", formulario: "studia", mie: "studia" }[pagina] || pagina;
  const n = daRipassare().length;
  const nota = MENU.some((m) => m[0] === attiva) ? attiva : "oggi";
  nav.innerHTML = MENU.map(([id, icona, nome]) =>
    `<button data-vai="${id}" class="${id === nota ? "attivo" : ""}"><span>${icona}${id === "errori" && n ? `<em>${n}</em>` : ""}</span>${nome}</button>`).join("");
}

const AZIONI = {
  quindici: quindiciMinuti, errori: allenaErrori, infinito: () => allenaInfinito(),
  controlla: () => controlla(false), nonso: () => controlla(true), avanti,
  esci: () => { if (!quiz.fatte || confirm("Vuoi uscire dall'allenamento?")) fineQuiz(); },
  rifai: () => avviaQuiz({ titolo: "Di nuovo le sbagliate", domande: quiz.sbagliate }),
  allenaMie: () => avviaQuiz({ titolo: "Le mie domande", domande: menoViste(MIE).slice(0, 20) }),
  riprendi: () => { location.hash = "#esame"; mostraEsame(); },
  via: viaSezione,
  pausa: () => { fermaOrologio(); location.hash = "#simula"; avviso("La prova è salvata, ma il tempo scorre"); },
  annulla: () => { if (confirm("Buttare via questa prova?")) { annullaEsame(); mostra(); } },
  chiudiSezione: () => { if (confirm("Chiudere la sezione? Non potrai tornare indietro.")) { chiudiSezione(false); window.scrollTo(0, 0); } },
  copia: salvaCopia,
  azzera: () => {
    if (!confirm("Cancellare punti, errori e risultati? Le domande che hai aggiunto restano.")) return;
    stato = STATO_VUOTO(); salva(); applicaTema(); schermataProgressi();
  }
};

document.addEventListener("click", async (e) => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.vai !== undefined) {
    if (location.hash === "#" + d.vai) mostra(); else location.hash = "#" + d.vai;
  } else if (d.fai) AZIONI[d.fai]();
  else if (d.scelta !== undefined) scegliRisposta(Number(d.scelta));
  else if (d.risposta !== undefined) rispondiEsame(Number(d.risposta));
  else if (d.domanda !== undefined) vaiDomanda(Number(d.domanda));
  else if (d.materia) allenaMateria(d.materia, d.materia === "comprensione" ? 5 : 10);
  else if (d.compito) apriCompito(d.compito);
  else if (d.capquiz) quizCapitolo(d.capquiz);
  else if (d.capinfinito) allenaInfinito(d.capinfinito);
  else if (d.simula !== undefined) iniziaEsame(d.simula || null);
  else if (d.cancella && confirm("Cancellare questa domanda?")) { await cancellaMia(d.cancella); schermataMie(); }
});
window.addEventListener("hashchange", mostra);

applicaTema();
caricaMie().then(mostra);
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
