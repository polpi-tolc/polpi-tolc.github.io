/* ---------- Mattoni usati da tutta l'app ---------- */

// Le regole ufficiali del TOLC-E (CISIA, controllate il 17/12/2026).
// Se il CISIA cambia qualcosa, si aggiorna SOLO qui.
const ESAME = {
  controllato: "17 dicembre 2026",
  giusta: 1,
  sbagliata: -0.25,
  sezioni: [
    { id: "logica", nome: "Logica", domande: 13, minuti: 30 },
    { id: "comprensione", nome: "Comprensione verbale", domande: 10, minuti: 30 },
    { id: "matematica", nome: "Matematica", domande: 13, minuti: 30 },
    { id: "inglese", nome: "Inglese", domande: 30, minuti: 15, senzaPenalita: true }
  ],
  livelliInglese: [
    [6, "principiante (A1)"], [16, "primo livello (A2)"],
    [23, "intermedio (B1)"], [30, "B1: puoi fare direttamente l'esame"]
  ],
  sitoEsercizi: "https://www.cisiaonline.it/prepararsi/tolc-esercitazioni"
};

const MATERIE = {
  matematica: { nome: "Matematica", icona: "📐" },
  logica: { nome: "Logica", icona: "🧩" },
  comprensione: { nome: "Comprensione", icona: "📖" },
  inglese: { nome: "Inglese", icona: "🇬🇧" }
};

/* ---------- Banca delle domande ---------- */
const BANCA = [];      // tutte le domande scritte per l'app
const BRANI = {};      // i testi da leggere

// Un codice stabile ricavato dal testo: serve a ricordare gli errori
function codice(testo) {
  let h = 5381;
  for (let i = 0; i < testo.length; i++) h = ((h << 5) + h + testo.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

// Aggiunge domande. Ogni riga: [testo, [giusta, sbagliata, sbagliata, sbagliata, sbagliata], spiegazione]
// La prima risposta è sempre quella giusta: l'app le mescola quando le mostra.
function aggiungi(materia, argomento, righe, brano) {
  righe.forEach(([testo, scelte, spiega]) => {
    BANCA.push({
      id: materia[0] + "-" + codice((brano || "") + testo + scelte[0]),
      materia, argomento, testo, scelte, spiega, brano: brano || null
    });
  });
}
function aggiungiBrano(materia, id, titolo, testo, righe) {
  BRANI[id] = { titolo, testo };
  aggiungi(materia, "lettura", righe, id);
}

/* ---------- Scrittura della matematica ----------
   x^2  x^{n+1}  log_2  {a/b} (frazione)  √{x+1} (radice)  */
function fmt(testo) {
  return matematica(String(testo).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"));
}
// Come fmt, ma per testi che contengono già l'HTML (le lezioni)
function matematica(s) {
  let prima;
  do {
    prima = s;
    s = s.replace(/(^|[^_^√])\{((?:<\/?[a-z][^<>{}]*>|[^{}<>\/]|&lt;|&gt;)+)\/((?:<\/?[a-z][^<>{}]*>|[^{}<>\/]|&lt;|&gt;)+)\}/g,
      '$1<span class="fr"><span>$2</span><span>$3</span></span>');
    s = s.replace(/√\{([^{}]*)\}/g, '√<span class="rad">$1</span>');
    s = s.replace(/\^\{([^{}]*)\}/g, "<sup>$1</sup>").replace(/_\{([^{}]*)\}/g, "<sub>$1</sub>");
  } while (s !== prima);
  return s.replace(/\^(-?\d+|[a-zπ])/g, "<sup>$1</sup>").replace(/_(\d+|[a-z])/g, "<sub>$1</sub>");
}
function pulito(testo) {   // per i nomi e i testi scritti dall'utente
  return String(testo).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* ---------- Memoria sul telefono ----------
   Tutto resta nel telefono, con nomi che iniziano per "tolc:". */
const CHIAVE = "tolc:stato";
const STATO_VUOTO = () => ({
  xp: 0, giorni: {}, risposte: {}, capitoli: {}, simulazioni: [], ufficiali: [],
  piano: {}, quindici: 0, tema: "auto", usaMie: true, dataEsame: "", vibra: true, ultimaCopia: ""
});
let stato = STATO_VUOTO();
try { Object.assign(stato, JSON.parse(localStorage.getItem(CHIAVE)) || {}); } catch (e) { /* memoria illeggibile: si riparte */ }

function salva() {
  try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); }
  catch (e) { avviso("Memoria piena: fai una copia dei tuoi dati"); }
}

/* ---------- Date, giorni di fila, punti ---------- */
function giorno(d = new Date()) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function traGiorni(n) { const d = new Date(); d.setDate(d.getDate() + n); return giorno(d); }

function giorniDiFila() {
  let n = 0;
  const d = new Date();
  if (!stato.giorni[giorno(d)]) d.setDate(d.getDate() - 1); // oggi non è ancora perso
  while (stato.giorni[giorno(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function livello() {
  const n = Math.floor(Math.sqrt(stato.xp / 60)) + 1;
  const inizio = 60 * (n - 1) ** 2, fine = 60 * n ** 2;
  return { n, parte: (stato.xp - inizio) / (fine - inizio), mancano: fine - stato.xp };
}
function guadagna(punti) {
  const prima = livello().n;
  stato.xp += punti;
  salva();
  if (livello().n > prima) { avviso("🐙 Sei salito al livello " + livello().n + "!"); coriandoli(40); }
}

/* ---------- Ripasso degli errori ----------
   Una domanda sbagliata torna subito; ogni volta che la azzecchi
   si allontana: 1 giorno, 3 giorni, 7 giorni, poi è imparata. */
const ATTESE = [1, 3, 7];
function registra(d, esatta) {
  const r = stato.risposte[d.id] || { ok: 0, ko: 0 };
  r.materia = d.materia;
  r.argomento = d.argomento;
  r.ultima = Date.now();
  if (esatta) {
    r.ok++;
    if (r.ripasso !== undefined && r.scadenza <= giorno()) {
      r.ripasso++;
      if (r.ripasso > ATTESE.length) { delete r.ripasso; delete r.scadenza; delete r.copia; }
      else r.scadenza = traGiorni(ATTESE[r.ripasso - 1]);
    }
  } else {
    r.ko++;
    r.ripasso = 0;
    r.scadenza = giorno();
    if (d.generata) r.copia = d; // le domande con numeri casuali vanno conservate intere
  }
  stato.risposte[d.id] = r;
  stato.giorni[giorno()] = (stato.giorni[giorno()] || 0) + 1;
  salva();
}

/* ---------- Effetti ---------- */
function coriandoli(quanti = 60) {
  const colori = ["#5b4bdb", "#ff7d6e", "#ffb400", "#12996a", "#7cc7ff"];
  for (let i = 0; i < quanti; i++) {
    const c = document.createElement("i");
    c.className = "coriandolo";
    c.style.cssText = `left:${Math.random() * 100}vw;background:${colori[i % 5]};animation-duration:${1.6 + Math.random() * 1.8}s;animation-delay:${Math.random() * .4}s`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4000);
  }
}
function avviso(testo) {
  document.querySelectorAll(".avviso").forEach((e) => e.remove());
  const a = document.createElement("div");
  a.className = "avviso";
  a.textContent = testo;
  (document.querySelector("dialog[open]") || document.body).appendChild(a);
  setTimeout(() => a.remove(), 2600);
}

function mescola(lista) {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function caso(min, max) { return min + Math.floor(Math.random() * (max - min + 1)); }
function orario(secondi) {
  const s = Math.max(0, Math.round(secondi));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
