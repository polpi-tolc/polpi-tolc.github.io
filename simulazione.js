/* ---------- Simulazione d'esame: stessi tempi, ordine e punteggio del TOLC-E ----------
   Viene salvata a ogni tocco: se chiudi l'app, l'orologio continua come all'esame. */
const CHIAVE_ESAME = "tolc:esame";
let esame = null;
try { esame = JSON.parse(localStorage.getItem(CHIAVE_ESAME)); } catch (e) { esame = null; }

function salvaEsame() {
  try {
    if (esame) localStorage.setItem(CHIAVE_ESAME, JSON.stringify(esame));
    else localStorage.removeItem(CHIAVE_ESAME);
  } catch (e) { /* memoria piena: la prova continua lo stesso */ }
}

// Prima le domande mai viste, poi quelle viste da più tempo
function menoViste(lista) {
  return mescola(lista).sort((a, b) =>
    ((stato.risposte[a.id] || {}).ultima || 0) - ((stato.risposte[b.id] || {}).ultima || 0));
}

// Prende n domande alternando gli argomenti, così la prova è varia
function varie(lista, n) {
  const gruppi = {};
  menoViste(lista).forEach((d) => (gruppi[d.argomento] = gruppi[d.argomento] || []).push(d));
  const ordine = mescola(Object.keys(gruppi));
  const scelte = [];
  while (scelte.length < n && ordine.some((k) => gruppi[k].length)) {
    ordine.forEach((k) => { if (scelte.length < n && gruppi[k].length) scelte.push(gruppi[k].shift()); });
  }
  return scelte;
}

// Sceglie brani interi (domande con lo stesso testo restano vicine)
function braniInteri(lista, n) {
  const perBrano = {};
  lista.filter((d) => d.brano).forEach((d) => (perBrano[d.brano] = perBrano[d.brano] || []).push(d));
  const visto = (g) => Math.max(...g.map((d) => (stato.risposte[d.id] || {}).ultima || 0));
  const scelte = [];
  mescola(Object.values(perBrano)).sort((a, b) => visto(a) - visto(b)).forEach((g) => {
    if (scelte.length < n) scelte.push(...g.slice(0, n - scelte.length));
  });
  return scelte;
}

function domandePerSezione(sez) {
  // Se hai aggiunto domande tue (e l'opzione è accesa) entrano per prime
  const tue = stato.usaMie ? MIE.filter((d) => d.materia === sez.id) : [];
  let mie = varie(tue.filter((d) => d.ufficiale && !d.brano), sez.domande);
  mie = mie.concat(braniInteri(tue, sez.domande - mie.length));
  mie = mie.concat(varie(tue.filter((d) => !d.ufficiale && !d.brano), sez.domande - mie.length));
  const mancano = sez.domande - mie.length;
  const tutte = BANCA.filter((d) => d.materia === sez.id);
  let app;
  if (sez.id === "comprensione") app = braniInteri(tutte, mancano);
  else if (sez.id === "inglese") {
    const letture = braniInteri(tutte, Math.min(10, mancano));
    app = varie(tutte.filter((d) => !d.brano), mancano - letture.length).concat(letture);
  } else app = varie(tutte, mancano);
  return mie.concat(app);
}

// prova: una prova ufficiale intera (da proveCaricate), altrimenti domande miste
function iniziaEsame(soloSezione, prova) {
  const sezioni = ESAME.sezioni.filter((s) => !soloSezione || s.id === soloSezione).map((s) => {
    const intere = prova && s.id !== "inglese" ? prova.domande.filter((d) => d.materia === s.id) : [];
    const domande = (intere.length ? intere : domandePerSezione(s)).map((d) => {
      const p = prepara(d);
      // della foto si salva solo il riferimento, per non riempire la memoria
      return { id: d.id, scelte: p.scelte, giusta: p.giusta, data: null, d: d.mia ? null : d };
    });
    return { id: s.id, domande };
  });
  if (sezioni.some((s) => !s.domande.length)) return avviso("Non ci sono abbastanza domande");
  esame = { sezioni, sez: 0, q: 0, scadenza: 0, solo: soloSezione || null, nome: prova ? prova.nome : "", inizio: Date.now() };
  salvaEsame();
  vai("esame");
}

const regolaDi = (id) => ESAME.sezioni.find((s) => s.id === id);
const domandaDi = (voce) => voce.d || MIE.find((d) => d.id === voce.id) || { id: voce.id, materia: "logica", testo: "Domanda non più disponibile", scelte: voce.scelte };

function mostraEsame(verso) {
  fermaOrologio();
  if (!esame) { location.hash = "#simula"; return; }
  const s = esame.sezioni[esame.sez];
  const regola = regolaDi(s.id);

  // Schermata di passaggio prima di ogni sezione
  if (!esame.scadenza) {
    schermo().innerHTML = `
      <div class="centro">${polpi("forza", 140)}
        <p class="tenue">Sezione ${esame.sez + 1} di ${esame.sezioni.length}</p>
        <h1>${regola.nome}</h1>
      </div>
      <div class="carta">
        <p>📝 <b>${s.domande.length} domande</b> &nbsp; ⏱️ <b>${regola.minuti} minuti</b></p>
        <p>${regola.senzaPenalita ? "Nessuna penalità: rispondi a tutto!" : "Giusta +1 · vuota 0 · sbagliata −0,25"}</p>
        <p class="tenue">Come all'esame vero: finita la sezione non potrai più tornarci. Tieni pronti carta e penna, niente calcolatrice.</p>
      </div>
      <button class="bottone" data-fai="via">Via!</button>
      <button class="bottone chiaro" data-fai="annulla">Annulla la prova</button>`;
    window.scrollTo(0, 0);
    return entra(verso || "su");
  }
  if (Date.now() >= esame.scadenza) return chiudiSezione(true);

  const voce = s.domande[esame.q];
  const d = domandaDi(voce);
  schermo().innerHTML = `
    <div class="testa-quiz">
      <button class="chiudi" data-fai="pausa" aria-label="Esci">✕</button>
      <b class="cresce" style="flex:1">${regola.nome}</b>
      <span class="orologio" id="orologio">${orario((esame.scadenza - Date.now()) / 1000)}</span>
    </div>
    <p class="tenue">Domanda ${esame.q + 1} di ${s.domande.length}</p>
    ${corpoDomanda(d)}
    ${voce.scelte.map((t, i) =>
      `<button class="scelta ${voce.data === i ? "presa" : ""}" data-risposta="${i}"><i>${LETTERE[i]}</i><span>${testoScelta(d, t)}</span></button>`).join("")}
    <p class="tenue centro">Tocca di nuovo la risposta per lasciarla vuota</p>
    <div class="riga">
      <button class="bottone chiaro" data-domanda="${esame.q - 1}" ${esame.q ? "" : "disabled"}>← Prima</button>
      <button class="bottone chiaro" data-domanda="${esame.q + 1}" ${esame.q < s.domande.length - 1 ? "" : "disabled"}>Dopo →</button>
    </div>
    <div class="pallini">${s.domande.map((v, i) =>
      `<button data-domanda="${i}" class="${v.data !== null ? "data" : ""} ${i === esame.q ? "qui" : ""}">${i + 1}</button>`).join("")}</div>
    <button class="bottone" data-fai="chiudiSezione">Chiudi la sezione</button>`;
  entra(verso);

  orologioAttivo = setInterval(() => {
    const e = document.getElementById("orologio");
    if (!e || !esame) return fermaOrologio();
    const resto = (esame.scadenza - Date.now()) / 1000;
    e.textContent = orario(resto);
    e.classList.toggle("poco", resto < 120);
    if (resto <= 0) chiudiSezione(true);
  }, 500);
}

function viaSezione() {
  const regola = regolaDi(esame.sezioni[esame.sez].id);
  esame.scadenza = Date.now() + regola.minuti * 60000;
  esame.q = 0;
  salvaEsame();
  mostraEsame();
  window.scrollTo(0, 0);
}
function rispondiEsame(i) {
  if (Date.now() >= esame.scadenza) return chiudiSezione(true);
  const v = esame.sezioni[esame.sez].domande[esame.q];
  v.data = v.data === i ? null : i;
  salvaEsame();
  vibra(6);
  // si aggiornano solo i colori: la pagina resta ferma
  document.querySelectorAll(".scelta").forEach((b, n) => b.classList.toggle("presa", v.data === n));
  document.querySelectorAll(".pallini button")[esame.q].classList.toggle("data", v.data !== null);
}
function vaiDomanda(i) {
  if (!esame || !esame.scadenza) return;   // nel frattempo il tempo è scaduto
  const verso = i > esame.q ? "destra" : i < esame.q ? "sinistra" : "";
  esame.q = i;
  salvaEsame();
  mostraEsame(verso);
  window.scrollTo(0, 0);
}

function chiudiSezione(scaduto) {
  if (!esame || !esame.scadenza) return;
  fermaOrologio();
  if (scaduto) avviso("Tempo scaduto!");
  esame.scadenza = 0;
  esame.sez++;
  if (esame.sez < esame.sezioni.length) { salvaEsame(); mostraEsame(); }
  else fineEsame();
}

function annullaEsame() { fermaOrologio(); esame = null; salvaEsame(); vai("simula"); }

function fineEsame() {
  const risultato = { data: giorno(), solo: esame.solo, nome: esame.nome || "", sezioni: {} };
  let totale = 0, massimo = 0;
  const correzione = [];
  esame.sezioni.forEach((s) => {
    const regola = regolaDi(s.id);
    let ok = 0, ko = 0, vuote = 0;
    s.domande.forEach((v) => {
      const d = domandaDi(v);
      if (v.data === null) { vuote++; }
      else if (v.data === v.giusta) { ok++; }
      else { ko++; }
      // vuote e sbagliate vanno nel ripasso
      registra(d, v.data === v.giusta);
      if (v.data !== v.giusta) correzione.push({ v, d });
    });
    const punti = ok * ESAME.giusta + (regola.senzaPenalita ? 0 : ko * ESAME.sbagliata);
    risultato.sezioni[s.id] = { ok, ko, vuote, punti, su: s.domande.length };
    if (s.id !== "inglese") { totale += punti; massimo += s.domande.length; }
  });
  risultato.totale = totale;
  risultato.massimo = massimo;
  stato.simulazioni.push(risultato);
  guadagna(esame.solo ? 25 : 100);
  if (!esame.solo) segnaPiano("sim");
  esame = null;
  salvaEsame();
  mostraRisultato(risultato, correzione);
}

const numero = (n) => String(Math.round(n * 100) / 100).replace(".", ",");

function livelloInglese(punti) {
  return (ESAME.livelliInglese.find(([max]) => punti <= max) || ESAME.livelliInglese[3])[1];
}

function mostraRisultato(r, correzione) {
  const quota = r.massimo ? r.totale / r.massimo : (r.sezioni.inglese.punti / r.sezioni.inglese.su);
  if (quota >= 0.6) coriandoli(120);
  const righe = Object.entries(r.sezioni).map(([id, s]) => `
    <div class="carta">
      <div class="riga"><b class="cresce">${MATERIE[id].icona} ${regolaDi(id).nome}</b><b>${numero(s.punti)} / ${s.su}</b></div>
      <div class="barra"><i style="width:${Math.max(0, s.punti / s.su * 100)}%"></i></div>
      <p class="tenue">${s.ok} giuste · ${s.ko} sbagliate · ${s.vuote} vuote</p>
      ${id === "inglese" && s.su === 30 ? `<p class="tenue">Livello indicato: <b>${livelloInglese(s.punti)}</b></p>` : ""}
    </div>`).join("");
  schermo().innerHTML = `
    <div class="centro">${polpi(quota >= 0.6 ? "festa" : quota >= 0.35 ? "forza" : "pensa", 160)}
      <h1>${r.massimo ? numero(r.totale) + " punti su " + r.massimo : "Prova di inglese finita"}</h1>
      <p class="tenue">${r.massimo ? "L'inglese non conta nel totale. La soglia per passare la decide ogni università." : ""}</p>
    </div>
    ${righe}
    ${correzione.length ? "<h2>Correzione (vuote e sbagliate)</h2>" : ""}
    ${correzione.map(({ v, d }) => `
      <div class="carta">
        ${corpoDomanda(d)}
        <p class="tenue">La tua: ${v.data === null ? "vuota" : LETTERE[v.data] + ") " + testoScelta(d, v.scelte[v.data])}</p>
        <p><b>Giusta: ${LETTERE[v.giusta]}) ${testoScelta(d, v.scelte[v.giusta])}</b></p>
        <p>${scritto(d, d.spiega)}</p>
      </div>`).join("")}
    <button class="bottone" data-vai="oggi">Torna a Oggi</button>`;
  window.scrollTo(0, 0);
  entra("su");
}
