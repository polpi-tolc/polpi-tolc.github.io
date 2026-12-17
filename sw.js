/* Fa funzionare l'app senza internet.
   Prima prova a scaricare la versione nuova; se non c'è rete usa la copia salvata. */
const COPIA = "tolc-v2";
const FILE = [
  "./", "index.html", "style.css", "manifest.json", "icona-192.png", "icona-512.png",
  "mascotte.js", "base.js", "animazioni.js", "teoria.js", "domande-matematica.js", "domande-logica.js",
  "domande-comprensione.js", "domande-inglese.js", "generatori.js", "quiz.js",
  "simulazione.js", "mie-domande.js", "app.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(COPIA).then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  // Cancella solo le vecchie copie di QUESTA app (quelle che iniziano con "tolc-")
  e.waitUntil(caches.keys()
    .then((nomi) => Promise.all(nomi.filter((n) => n.startsWith("tolc-") && n !== COPIA).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const richiesta = e.request;
  if (richiesta.method !== "GET" || !richiesta.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(richiesta, { cache: "no-cache" })
      .then((risposta) => {
        if (risposta.ok) {
          const doppione = risposta.clone();
          caches.open(COPIA).then((c) => c.put(richiesta, doppione));
        }
        return risposta;
      })
      .catch(() => caches.match(richiesta, { ignoreSearch: true }))
  );
});
