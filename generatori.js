/* ---------- Allenamento infinito: esercizi con numeri sempre nuovi ----------
   Ogni ricetta restituisce [testo, giusta, [sbagliate probabili], spiegazione]. */
function mcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }
function frazione(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const k = mcd(n, d);
  return d / k === 1 ? String(n / k) : `{${n / k}/${d / k}}`;
}
const piu = (n) => (n < 0 ? "- " + -n : "+ " + n);
const nonZero = (min, max) => { let n = 0; while (!n) n = caso(min, max); return n; };
// "1x" si scrive "x"
const coef = (n) => (n === 1 ? "x" : n === -1 ? "-x" : n + "x");
const piuX = (n) => (n < 0 ? "- " + coef(-n) : "+ " + coef(n));

const RICETTE = {
  numeri() {
    const b = caso(2, 6), d = b + caso(1, 4), a = caso(1, b - 1), c = caso(1, d - 1);
    return [`Quanto vale {${a}/${b}} + {${c}/${d}} ?`, frazione(a * d + c * b, b * d),
      [frazione(a + c, b + d), frazione(a * c, b * d), frazione(a * d + c * b, b + d), frazione(a + c, b * d)],
      `Denominatore comune ${b * d}: {${a * d}/${b * d}} + {${c * b}/${b * d}}, poi si semplifica.`];
  },
  percentuali() {
    const p = caso(1, 9) * 5, base = caso(2, 30) * 20, fine = base * (100 - p) / 100;
    return [`Un oggetto da ${base} € è scontato del ${p}%. Quanto costa?`, fine + " €",
      [base - p + " €", base * p / 100 + " €", base * (100 + p) / 100 + " €", fine + 10 + " €"],
      `${base} · ${(100 - p) / 100} = ${fine} €.`];
  },
  assoluto() {
    const a = nonZero(-9, 9), b = caso(1, 9);
    const coppia = (u, v) => `x = ${u} e x = ${v}`;
    return [`Risolvi |x ${piu(-a)}| = ${b}`, coppia(a + b, a - b),
      [coppia(-a + b, -a - b), coppia(a + b, b - a), `solo x = ${a + b}`, "nessuna soluzione"],
      `Il contenuto vale ${b} oppure -${b}.`];
  },
  potenze() {
    const b = caso(2, 7), m = caso(3, 8), n = caso(2, 6), p = caso(1, 4), e = m + n - p;
    return [`Semplifica {${b}^{${m}} · ${b}^{${n}}/${b}^{${p}}}`, `${b}^{${e}}`,
      [`${b}^{${m * n - p}}`, `${b}^{${m + n + p}}`, `${b * b}^{${e}}`, `${b}^{${e + 1}}`],
      `Si sommano gli esponenti sopra (${m}+${n}) e si sottrae quello sotto (${p}).`];
  },
  letterale() {
    const x = nonZero(-5, 5), b = nonZero(-7, 7), c = nonZero(-9, 9), v = x * x + b * x + c;
    return [`Quanto vale x^2 ${piuX(b)} ${piu(c)} per x = ${x} ?`, v,
      [-x * x + b * x + c, x * x - b * x + c, 2 * x + b * x + c, v + 2 * c],
      `Sostituisci: (${x})^2 ${piu(b)}·(${x}) ${piu(c)} = ${v}.`];
  },
  scomposizione() {
    const m = nonZero(-8, 8); let n = nonZero(-8, 8);
    while (n === -m || n === m) n = nonZero(-8, 8);
    const f = (a, b) => `(x ${piu(a)})(x ${piu(b)})`;
    return [`Scomponi x^2 ${piuX(m + n)} ${piu(m * n)}`, f(m, n), [f(-m, -n), f(-m, n), f(m, -n), f(m + n, 1)],
      `Cerca due numeri con somma ${m + n} e prodotto ${m * n}: sono ${m} e ${n}.`];
  },
  equazioni1() {
    const a = caso(2, 9), x = nonZero(-9, 9), b = nonZero(-12, 12), c = a * x + b;
    return [`Risolvi ${a}x ${piu(b)} = ${c}`, x, [-x, frazione(c + b, a), c - b, x + 1],
      `${a}x = ${c - b}, quindi x = ${x}.`];
  },
  equazioni2() {
    const m = nonZero(-7, 7); let n = nonZero(-7, 7);
    while (n === -m || n === m) n = nonZero(-7, 7);
    const s = (a, b) => `${Math.min(a, b)} e ${Math.max(a, b)}`;
    return [`Le soluzioni di x^2 ${piuX(-(m + n))} ${piu(m * n)} = 0 sono:`, s(m, n),
      [s(-m, -n), s(-m, n), s(m, -n), "nessuna soluzione reale"],
      `Due numeri con somma ${m + n} e prodotto ${m * n}: ${m} e ${n}.`];
  },
  disequazioni() {
    const a = -caso(2, 7), x = nonZero(-8, 8), b = nonZero(-10, 10), c = a * x + b;
    return [`Risolvi ${a}x ${piu(b)} < ${c}`, `x > ${x}`, [`x < ${x}`, `x > ${-x}`, `x < ${-x}`, `x > ${x + 1}`],
      `${a}x < ${c - b}; dividendo per ${a} (negativo) il verso si ribalta.`];
  },
  sistemi() {
    const x = caso(3, 15), y = caso(1, x - 1), s = x + y, d = x - y;
    const t = (u, v) => `x = ${u}, y = ${v}`;
    return [`Risolvi il sistema: x + y = ${s} e x - y = ${d}`, t(x, y), [t(y, x), t(s, d), t(x + 1, y - 1), t(x - 1, y + 1)],
      `Sommando: 2x = ${s + d}, quindi x = ${x}; poi y = ${s} - ${x}.`];
  },
  fratte() {
    const a = nonZero(-8, 8); let b = nonZero(-8, 8);
    while (b === a || b === -a) b = nonZero(-8, 8);
    return [`Risolvi {x ${piu(-a)}/x ${piu(-b)}} = 0`, `x = ${a}`, [`x = ${b}`, `x = ${-a}`, `x = ${a} e x = ${b}`, `x = ${-b}`],
      `Si annulla il numeratore (x = ${a}); x = ${b} è vietato.`];
  },
  irrazionali() {
    const r = caso(2, 9), a = nonZero(-9, 9), x = r * r - a;
    return [`Risolvi √{x ${piu(a)}} = ${r}`, x, [r - a, r * r + a, r * r, x + r],
      `Elevo al quadrato: x ${piu(a)} = ${r * r}.`];
  },
  logaritmi() {
    const b = caso(2, 5), k = caso(2, 4), v = b ** k;
    return [`Quanto vale log_${b} ${v} ?`, k, [v / b, k + 1, v * b, frazione(1, k)], `${b}^${k} = ${v}.`];
  },
  retta() {
    const x1 = caso(-4, 3), y1 = caso(-6, 6), dx = caso(1, 4), m = nonZero(-5, 5);
    const x2 = x1 + dx, y2 = y1 + m * dx;
    return [`La pendenza della retta per (${x1}, ${y1}) e (${x2}, ${y2}) è:`, m,
      [-m, frazione(1, m), y2 - y1 === m ? m + 2 : y2 - y1, m + 1], `m = {${y2 - y1}/${dx}} = ${m}.`];
  },
  coniche() {
    const a = nonZero(-6, 6), b = nonZero(-6, 6), r = caso(2, 9);
    const t = (u, v, w) => `centro (${u}, ${v}), raggio ${w}`;
    return [`(x ${piu(-a)})^2 + (y ${piu(-b)})^2 = ${r * r} ha:`, t(a, b, r),
      [t(-a, -b, r), t(a, b, r * r), t(-a, -b, r * r), t(b, a, r + 1)], `Il centro ha i segni opposti e il raggio è √{${r * r}} = ${r}.`];
  },
  geometria() {
    const terne = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
    const t = terne[caso(0, 3)], k = caso(1, 4), a = t[0] * k, b = t[1] * k, c = t[2] * k;
    return [`Un triangolo rettangolo ha cateti ${a} e ${b}. Quanto misura l'ipotenusa?`, c,
      [a + b, c + 2, c - 1, c * c], `√{${a * a} + ${b * b}} = ${c}.`];
  },
  solidi() {
    const r = caso(2, 7), h = caso(3, 12);
    return [`Volume di un cilindro con raggio ${r} e altezza ${h}:`, `${r * r * h}π`,
      [`${2 * r * h}π`, `${r * h}π`, `${r * r * h * 2}π`, `${r * h * h}π`], `πr^2h = π · ${r * r} · ${h}.`];
  },
  funzioni() {
    const a = nonZero(-6, 6), b = nonZero(-9, 9), x = nonZero(-6, 6), v = a * x + b;
    return [`Se f(x) = ${coef(a)} ${piu(b)}, quanto vale f(${x}) ?`, v, [a * x - b, -v, a + x + b, v + a],
      `${a}·(${x}) ${piu(b)} = ${v}.`];
  }
};

function generaDomanda(argomento) {
  const tipi = Object.keys(RICETTE);
  const tipo = RICETTE[argomento] ? argomento : tipi[caso(0, tipi.length - 1)];
  const [testo, giusta, sbagliate, spiega] = RICETTE[tipo]();
  const scelte = [String(giusta)];
  sbagliate.map(String).forEach((s) => { if (scelte.length < 5 && !scelte.includes(s)) scelte.push(s); });
  // Se due risposte sbagliate coincidevano, se ne aggiunge un'altra
  let n = 1;
  while (scelte.length < 5) {
    const extra = /^-?\d+$/.test(giusta) ? String(Number(giusta) + (n % 2 ? n + 1 : -n - 1)) : ["nessuna delle altre", "tutti i valori reali", "non si può stabilire", "nessuna soluzione", "0"][n % 5];
    if (!scelte.includes(extra)) scelte.push(extra);
    n++;
  }
  return { id: "g-" + codice(testo), generata: true, materia: "matematica", argomento: tipo, testo, scelte, spiega };
}
