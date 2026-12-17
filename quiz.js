/* ---------- Allenamento: una domanda alla volta, con spiegazione ---------- */
const LETTERE = ["A", "B", "C", "D", "E"];
const schermo = () => document.getElementById("schermo");
let quiz = null;
let orologioAttivo = null;

function fermaOrologio() { clearInterval(orologioAttivo); orologioAttivo = null; }

// Prepara una domanda per essere mostrata: mescola le risposte e ricorda qual è la giusta
function prepara(d) {
  if (d.mia) return { d, scelte: d.scelte, giusta: d.giusta };   // quelle caricate restano nell'ordine originale
  const ordine = mescola([0, 1, 2, 3, 4].slice(0, d.scelte.length));
  return { d, scelte: ordine.map((i) => d.scelte[i]), giusta: ordine.indexOf(0) };
}

// La parte alta di una domanda (brano, foto, testo): la usa anche la simulazione
function corpoDomanda(d) {
  let h = `<span class="etichetta">${MATERIE[d.materia].icona} ${MATERIE[d.materia].nome}</span>`;
  if (d.pacchetto) h += `<span class="etichetta ufficiale">✔ vera CISIA</span><p class="tenue" style="margin:0 0 6px">${pulito(d.nomeProva)}, n. ${d.numero % 100}</p>`;
  else if (d.mia) h += d.ufficiale
    ? `<span class="etichetta ufficiale">✔ ufficiale CISIA</span>`
    : `<span class="etichetta ufficiale">aggiunta da te</span>`;
  const brano = d.testoBrano || (d.brano && BRANI[d.brano]);
  if (brano) h += `<div class="carta brano"><b>${pulito(brano.titolo)}</b>\n${pulito(brano.testo)}</div>`;
  if (d.foto) h += `<img class="foto" src="${d.foto}" alt="Domanda da te aggiunta">`;
  if (d.testo) h += `<p class="domanda">${scritto(d, d.testo)}</p>`;
  if (d.figura) h += `<img class="foto figura" src="${d.figura}" alt="Figura della domanda">`;
  return h;
}
// Le domande scritte a mano si mostrano come sono; le altre usano la scrittura matematica
function scritto(d, t) { return d.mia && !d.pacchetto ? pulito(t || "") : fmt(t || ""); }
function testoScelta(d, t) { return d.foto ? "Risposta " + t : scritto(d, t); }

/* Avvia un allenamento.
   opzioni: titolo, domande (lista), altre() per averne di nuove, minuti, alTermine() */
function avviaQuiz(opzioni) {
  if (!opzioni.domande.length) return avviso("Qui non ci sono ancora domande");
  fermaOrologio();
  quiz = { ...opzioni, coda: opzioni.domande.slice(), n: 0, giuste: 0, fatte: 0, sbagliate: [], punti: 0, fila: 0, parte: 0 };
  if (quiz.minuti) quiz.fine = Date.now() + quiz.minuti * 60000;
  location.hash = "#quiz";
  mostraDomanda();
  if (quiz.minuti) orologioAttivo = setInterval(aggiornaOrologioQuiz, 500);
}

function aggiornaOrologioQuiz() {
  const e = document.getElementById("orologio");
  if (!e || !quiz) return;
  const resto = (quiz.fine - Date.now()) / 1000;
  e.textContent = orario(resto);
  e.classList.toggle("poco", resto < 60);
  if (resto <= 0) { fermaOrologio(); quiz.scaduto = true; e.textContent = "Ultima!"; }
}

function mostraDomanda() {
  if (quiz.n >= quiz.coda.length && quiz.altre && !quiz.scaduto) quiz.coda.push(...quiz.altre());
  if (quiz.n >= quiz.coda.length || (quiz.scaduto && !quiz.inSospeso)) return fineQuiz();

  const p = prepara(quiz.coda[quiz.n]);
  quiz.attuale = p;
  quiz.scelta = null;
  quiz.inSospeso = true;
  const prima = quiz.parte;
  quiz.parte = Math.min(100, 100 * (quiz.minuti ? 1 - (quiz.fine - Date.now()) / (quiz.minuti * 60000) : quiz.n / quiz.coda.length));

  schermo().innerHTML = `
    <div class="testa-quiz">
      <button class="chiudi" data-fai="esci" aria-label="Esci">✕</button>
      <div class="barra"><i style="--da:${prima}%;width:${quiz.parte}%"></i></div>
      ${quiz.minuti ? `<span class="orologio" id="orologio">${orario((quiz.fine - Date.now()) / 1000)}</span>`
        : `<span class="tenue">${quiz.n + 1}/${quiz.coda.length}</span>`}
    </div>
    ${corpoDomanda(p.d)}
    <div id="scelte">${p.scelte.map((t, i) =>
      `<button class="scelta" data-scelta="${i}"><i>${LETTERE[i]}</i><span>${testoScelta(p.d, t)}</span></button>`).join("")}</div>
    <div id="sotto">
      <button class="bottone" data-fai="controlla" disabled>Controlla</button>
      <button class="bottone chiaro" data-fai="nonso">Non lo so</button>
    </div>`;
  window.scrollTo(0, 0);
  entra(quiz.n ? "destra" : "su");
}

function scegliRisposta(i) {
  if (!quiz.inSospeso) return;
  quiz.scelta = i;
  vibra(6);
  document.querySelectorAll(".scelta").forEach((b, n) => b.classList.toggle("presa", n === i));
  schermo().querySelector('[data-fai="controlla"]').disabled = false;
}

const BRAVO = ["Grande!", "Esatto!", "Fortissimo!", "Centro pieno!", "Così si fa!"];
const DAI = ["Ci sta, ora la impari.", "Quasi! Guarda come si fa.", "Sbagliare serve: leggi qui.", "Nessun problema, tornerà nel ripasso."];

function controlla(nonSo) {
  if (!quiz.inSospeso) return;
  quiz.inSospeso = false;
  const p = quiz.attuale;
  const esatta = !nonSo && quiz.scelta === p.giusta;
  registra(p.d, esatta);
  quiz.fatte++;
  quiz.fila = esatta ? quiz.fila + 1 : 0;
  vibra(esatta ? 18 : [30, 60, 30]);
  if (esatta) volaPunti(document.querySelectorAll(".scelta")[p.giusta], "+10");
  if (esatta) { quiz.giuste++; guadagna(10); quiz.punti += 10; }
  else { quiz.sbagliate.push(p.d); guadagna(2); quiz.punti += 2; }

  document.querySelectorAll(".scelta").forEach((b, i) => {
    b.disabled = true;
    b.classList.remove("presa");
    if (i === p.giusta) b.classList.add("giusta");
    else if (i === quiz.scelta && !nonSo) b.classList.add("sbagliata");
  });
  const frasi = esatta ? BRAVO : DAI;
  document.getElementById("sotto").innerHTML = `
    <div class="esito ${esatta ? "bene" : "male"}">
      ${polpi(esatta ? "festa" : "oh", 70)}
      <div><b>${frasi[caso(0, frasi.length - 1)]}${quiz.fila >= 3 ? " 🔥 " + quiz.fila + " di fila" : ""}</b>
        <p>La risposta giusta è la <b>${LETTERE[p.giusta]}</b>.</p>
        <p>${scritto(p.d, p.d.spiega)}</p></div>
    </div>
    <button class="bottone ${esatta ? "verde" : ""}" data-fai="avanti">Continua</button>`;
  document.getElementById("sotto").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function avanti() {
  // se il pulsante non c'è più (swipe e tocco insieme) non si salta una domanda
  if (!quiz || !document.querySelector('[data-fai="avanti"]')) return;
  quiz.n++;
  mostraDomanda();
}

function fineQuiz() {
  if (!quiz) return;
  fermaOrologio();
  const q = quiz;
  const perc = q.fatte ? Math.round(q.giuste / q.fatte * 100) : 0;
  // conta per stelle e percorso solo se lo hai fatto davvero, non uscendo dopo una risposta
  const completo = q.minuti ? q.scaduto || q.fatte >= 10 : q.fatte >= q.coda.length;
  if (completo && q.alTermine) q.alTermine(perc);
  else if (q.fatte && q.alTermine && !q.minuti) avviso("Fallo tutto per spuntarlo nel percorso");
  if (perc >= 70) coriandoli();
  const [umore, frase] = !q.fatte ? ["ciao", "Alla prossima!"]
    : perc >= 80 ? ["festa", "Sei una macchina!"]
    : perc >= 50 ? ["forza", "Bel lavoro, avanti così!"]
    : ["pensa", "Ripassiamo insieme e andrà meglio."];
  schermo().innerHTML = `
    <div class="centro">
      ${polpi(umore, 170)}
      <h1>${frase}</h1>
      <p class="tenue">${pulito(q.titolo)}</p>
    </div>
    <div class="numeri">
      <div class="carta"><b><span data-conta="${q.giuste}">${q.giuste}</span>/${q.fatte}</b><span class="tenue">giuste</span></div>
      <div class="carta"><b><span data-conta="${perc}">${perc}</span>%</b><span class="tenue">precisione</span></div>
      <div class="carta"><b>+<span data-conta="${q.punti}">${q.punti}</span></b><span class="tenue">punti</span></div>
    </div>
    ${q.sbagliate.length ? `<button class="bottone chiaro" data-fai="rifai">Rifai subito ${q.sbagliate.length === 1 ? "quella sbagliata" : "le " + q.sbagliate.length + " sbagliate"}</button>` : ""}
    <button class="bottone" data-vai="oggi">Torna a Oggi</button>`;
  window.scrollTo(0, 0);
  entra("su");
}
