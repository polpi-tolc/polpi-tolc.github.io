/* ---------- Teoria: matematica da zero, nell'ordine del programma ufficiale ----------
   Scrittura: x^2  {a/b} frazione  √{...} radice  */
const R = (t) => `<div class="regola">${t}</div>`;               // regola da ricordare
const E = (t) => `<div class="esempio"><b>Esempio.</b> ${t}</div>`;
const A = (t) => `<div class="attento"><b>⚠️ Errore tipico.</b> ${t}</div>`;

const CAPITOLI = [
{ id: "numeri", icona: "🔢", titolo: "Numeri e frazioni", html: `
<h3>I tipi di numeri</h3>
<ul><li><b>Naturali</b>: 0, 1, 2, 3…</li><li><b>Interi</b>: anche i negativi (…-2, -1, 0, 1…)</li>
<li><b>Razionali</b>: quelli che si scrivono come frazione ({1/2}, -3, 0,75)</li>
<li><b>Reali</b>: tutti, anche quelli che non sono frazioni (√{2}, π)</li></ul>
<h3>L'ordine delle operazioni</h3>
${R("1) parentesi → 2) potenze → 3) moltiplicazioni e divisioni → 4) somme e sottrazioni")}
${E("2 + 3 · 4^2 = 2 + 3 · 16 = 2 + 48 = 50")}
<h3>I segni</h3>
<p>Nel prodotto e nella divisione: segni uguali danno <b>+</b>, segni diversi danno <b>-</b>. Quindi (-3)·(-4) = 12 e (-3)·4 = -12.</p>
<h3>Le frazioni</h3>
<p>{3/4} vuol dire "3 parti su 4". Sotto non può mai esserci 0.</p>
<p><b>Somma e differenza:</b> serve lo stesso denominatore (il minimo comune multiplo).</p>
${E("{1/6} + {3/4} = {2/12} + {9/12} = {11/12}")}
<p><b>Prodotto:</b> sopra per sopra, sotto per sotto. <b>Divisione:</b> si moltiplica per la frazione capovolta.</p>
${E("{2/3} : {4/9} = {2/3} · {9/4} = {18/12} = {3/2}")}
${A("{1/2} + {1/3} <b>non</b> fa {2/5}. Fa {3/6} + {2/6} = {5/6}.")}
<h3>Multipli e divisori</h3>
<p>Il <b>MCD</b> è il più grande divisore comune, il <b>mcm</b> il più piccolo multiplo comune. Per 12 e 18: MCD = 6, mcm = 36. Un numero è <b>primo</b> se si divide solo per 1 e per se stesso (2, 3, 5, 7, 11…).</p>` },

{ id: "percentuali", icona: "💶", titolo: "Percentuali e proporzioni", html: `
<h3>Cos'è una percentuale</h3>
${R("p% di N = {p/100} · N. Per esempio il 30% di 80 = {30/100} · 80 = 24")}
<h3>Aumenti e sconti</h3>
<p>Il trucco è moltiplicare per un solo numero:</p>
<ul><li>aumento del 20% → moltiplica per 1,20</li><li>sconto del 20% → moltiplica per 0,80</li></ul>
${E("Uno sconto del 25% su 60 €: 60 · 0,75 = 45 €.")}
<h3>Due variazioni di fila</h3>
<p>I fattori si <b>moltiplicano</b>, le percentuali non si sommano.</p>
${A("+20% e poi -20% non torna al punto di partenza: 1,20 · 0,80 = 0,96, cioè -4%.")}
<h3>Tornare indietro</h3>
<p>Se dopo uno sconto del 20% paghi 40 €, il prezzo iniziale P rispetta 0,80 · P = 40, quindi P = 50 €.</p>
<h3>Proporzioni</h3>
<p>a : b = c : d significa {a/b} = {c/d}, e vale <b>a·d = b·c</b>.</p>
${E("3 : 5 = x : 20 → 5x = 60 → x = 12")}` },

{ id: "assoluto", icona: "📏", titolo: "Valore assoluto", html: `
<h3>L'idea</h3>
<p>|x| è la <b>distanza di x da zero</b>: non è mai negativa. |5| = 5 e |-5| = 5.</p>
${R("|x| = x se x ≥ 0 &nbsp;·&nbsp; |x| = -x se x &lt; 0")}
<p>|a - b| è la distanza fra a e b sulla retta dei numeri.</p>
<h3>Equazioni e disequazioni (k positivo)</h3>
<ul><li>|x| = k → x = k oppure x = -k</li><li>|x| &lt; k → -k &lt; x &lt; k (vicino a zero)</li><li>|x| > k → x &lt; -k oppure x > k (lontano da zero)</li></ul>
${E("|x - 3| = 2 → x - 3 = 2 oppure x - 3 = -2 → x = 5 oppure x = 1")}
${A("|x| = -4 non ha nessuna soluzione: una distanza non può essere negativa.")}
<p>Ricorda anche: √{x^2} = |x| (non semplicemente x).</p>` },

{ id: "potenze", icona: "⚡", titolo: "Potenze e radici", html: `
<h3>Potenze</h3>
<p>a^n = a moltiplicato per se stesso n volte: 2^4 = 16.</p>
${R("a^m · a^n = a^{m+n}<br>a^m : a^n = a^{m-n}<br>(a^m)^n = a^{m·n}<br>(a·b)^n = a^n · b^n<br>a^0 = 1 (con a ≠ 0)<br>a^{-n} = {1/a^n}")}
${E("2^{-3} = {1/2^3} = {1/8}")}
${A("-3^2 = -9, invece (-3)^2 = 9. E (a+b)^2 NON è a^2+b^2.")}
<h3>Radici</h3>
<p>√{a} è il numero positivo che al quadrato dà a. Con i numeri reali non esiste la radice quadrata di un negativo.</p>
${R("√{a·b} = √{a} · √{b} &nbsp;·&nbsp; √{a^2} = |a| &nbsp;·&nbsp; √{a} = a^{1/2}")}
${E("Portare fuori: √{50} = √{25·2} = 5√{2}")}
<h3>Razionalizzare</h3>
<p>Per togliere la radice da sotto: {6/√{3}} = {6√{3}/3} = 2√{3}.</p>` },

{ id: "letterale", icona: "🔤", titolo: "Calcolo letterale e polinomi", html: `
<h3>Lettere al posto dei numeri</h3>
<p>Si sommano solo i <b>termini simili</b> (stesse lettere con stessi esponenti): 3x + 5x = 8x, ma 3x + 5x^2 resta così.</p>
<h3>Moltiplicare</h3>
<p>Ogni termine per ogni termine: (x+2)(x+3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6.</p>
<h3>Prodotti notevoli (imparali a memoria)</h3>
${R("(a+b)^2 = a^2 + 2ab + b^2<br>(a-b)^2 = a^2 - 2ab + b^2<br>(a+b)(a-b) = a^2 - b^2<br>(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3")}
<h3>Divisione con resto e teorema del resto</h3>
<p>Dividendo = divisore · quoziente + resto.</p>
${R("Il resto della divisione di P(x) per (x - a) è P(a). Se P(a) = 0, allora (x - a) divide P(x).")}
${E("P(x) = x^2 - 4x + 7 diviso per (x-2): il resto è P(2) = 4 - 8 + 7 = 3.")}
<h3>Principio di identità</h3>
<p>Due polinomi sono uguali per ogni x solo se hanno gli <b>stessi coefficienti</b>: ax + b = 3x - 1 per ogni x vuol dire a = 3 e b = -1.</p>` },

{ id: "scomposizione", icona: "🧱", titolo: "Scomporre e semplificare", html: `
<h3>Scomporre = scrivere come prodotto</h3>
<ol><li><b>Raccogli</b> quello che è comune: 6x^2 + 9x = 3x(2x + 3)</li>
<li><b>Differenza di quadrati</b>: x^2 - 25 = (x-5)(x+5)</li>
<li><b>Quadrato di binomio</b>: x^2 + 6x + 9 = (x+3)^2</li>
<li><b>Trinomio</b>: x^2 + sx + p = (x+m)(x+n) con m+n = s e m·n = p</li>
<li><b>Raccoglimento a gruppi</b>: ax + ay + bx + by = (a+b)(x+y)</li></ol>
${E("x^2 - x - 6: due numeri con somma -1 e prodotto -6 sono -3 e 2 → (x-3)(x+2)")}
<h3>Frazioni con le lettere</h3>
<p>Prima scrivi le <b>condizioni di esistenza</b> (il denominatore non può essere 0), poi scomponi e semplifica i fattori uguali.</p>
${E("{x^2-4/x-2} = {(x-2)(x+2)/x-2} = x + 2, con x ≠ 2")}
${A("Si semplificano solo i <b>fattori</b>, mai gli addendi: {x+2/2} non fa x.")}` },

{ id: "equazioni1", icona: "⚖️", titolo: "Equazioni di primo grado", html: `
<h3>La bilancia</h3>
<p>Un'equazione è come una bilancia: puoi fare la stessa cosa a tutti e due i lati. Lo scopo è lasciare la x da sola.</p>
${R("Un termine che passa dall'altra parte cambia segno. Il numero che moltiplica la x passa dividendo.")}
${E("5x - 3 = 2x + 9 → 5x - 2x = 9 + 3 → 3x = 12 → x = 4")}
<p>Con le frazioni: moltiplica tutto per il mcm dei denominatori.</p>
${E("{x/2} + {x/3} = 5 → 3x + 2x = 30 → x = 6")}
<h3>Casi speciali</h3>
<ul><li>0·x = 5 → <b>impossibile</b></li><li>0·x = 0 → <b>indeterminata</b> (vale ogni x)</li></ul>
<h3>Problemi</h3>
<p>Chiama x la cosa che cerchi, traduci la frase in un'equazione, risolvi e <b>controlla</b> il risultato.</p>` },

{ id: "equazioni2", icona: "🎯", titolo: "Equazioni di secondo grado", html: `
<h3>La formula</h3>
<p>Forma: ax^2 + bx + c = 0</p>
${R("Δ = b^2 - 4ac &nbsp;·&nbsp; x = {-b ± √{Δ}/2a}")}
<ul><li>Δ > 0: due soluzioni</li><li>Δ = 0: una sola soluzione (doppia)</li><li>Δ &lt; 0: nessuna soluzione reale</li></ul>
${E("x^2 - 5x + 6 = 0 → Δ = 25 - 24 = 1 → x = {5±1/2} → x = 2 o x = 3")}
<h3>Le scorciatoie</h3>
<ul><li>x^2 - 9 = 0 → x = ±3</li><li>x^2 - 4x = 0 → x(x-4) = 0 → x = 0 o x = 4</li></ul>
<h3>Somma e prodotto delle soluzioni</h3>
${R("somma = -{b/a} &nbsp;·&nbsp; prodotto = {c/a}")}
<h3>Equazioni riducibili</h3>
<p>x^4 - 5x^2 + 4 = 0: poni t = x^2 → t = 1 o t = 4 → x = ±1, ±2.</p>
${A("In x^2 = 3x non dividere per x: perdi la soluzione x = 0.")}` },

{ id: "disequazioni", icona: "↔️", titolo: "Disequazioni", html: `
<h3>Come le equazioni, con una differenza</h3>
${R("Se moltiplichi o dividi per un numero NEGATIVO, il verso si ribalta.")}
${E("-2x &lt; 6 → x > -3")}
<h3>Secondo grado</h3>
<p>Trova le soluzioni x1 &lt; x2 dell'equazione. Se a è positivo:</p>
<ul><li>ax^2+bx+c > 0 → <b>esterni</b>: x &lt; x1 oppure x > x2</li><li>ax^2+bx+c &lt; 0 → <b>interni</b>: x1 &lt; x &lt; x2</li></ul>
${E("x^2 - 5x + 6 &lt; 0 → 2 &lt; x &lt; 3")}
<p>Se Δ &lt; 0 e a > 0, il trinomio è <b>sempre positivo</b>: "> 0" vale per ogni x, "&lt; 0" mai.</p>
<p>Un quadrato non è mai negativo: (x-1)^2 > 0 vale per tutti gli x tranne 1.</p>` },

{ id: "sistemi", icona: "🔗", titolo: "Sistemi lineari", html: `
<h3>Due equazioni, due incognite</h3>
<p>Cerchiamo la coppia (x, y) che le rende vere <b>entrambe</b>.</p>
<h3>Sostituzione</h3>
<p>Ricava una lettera da un'equazione e mettila nell'altra.</p>
${E("y = 2x e x + y = 9 → x + 2x = 9 → x = 3, y = 6")}
<h3>Somma e sottrazione</h3>
${E("x + y = 10 e x - y = 4. Sommando: 2x = 14 → x = 7, quindi y = 3")}
<h3>Quante soluzioni?</h3>
<p>Ogni equazione è una retta:</p>
<ul><li>rette che si incrociano → una soluzione</li><li>rette parallele distinte → nessuna</li><li>la stessa retta → infinite</li></ul>` },

{ id: "fratte", icona: "➗", titolo: "Equazioni e disequazioni fratte", html: `
<h3>Equazioni fratte</h3>
<ol><li>Scrivi le condizioni di esistenza (denominatori ≠ 0)</li><li>Porta allo stesso denominatore e toglilo</li><li>Risolvi e <b>scarta</b> le soluzioni vietate</li></ol>
${E("{x+1/x-2} = 4 con x ≠ 2 → x + 1 = 4x - 8 → x = 3 ✔")}
<p>Una frazione vale zero quando è zero il <b>numeratore</b> (e non il denominatore).</p>
<h3>Disequazioni fratte</h3>
<p><b>Non</b> eliminare il denominatore: studia il segno di sopra e di sotto, poi combinali.</p>
${E("{x-1/x+3} > 0: sopra positivo se x > 1, sotto positivo se x > -3. Stesso segno → x &lt; -3 oppure x > 1")}
${A("Moltiplicare per un denominatore con la x, senza sapere se è positivo o negativo, porta fuori strada.")}
<p>Vale lo stesso per i prodotti: (x-1)(x-4) &lt; 0 → segni diversi → 1 &lt; x &lt; 4.</p>` },

{ id: "irrazionali", icona: "🌱", titolo: "Equazioni e disequazioni irrazionali", html: `
<h3>La x sotto radice</h3>
<p>Si elevano al quadrato i due lati, <b>ma con delle condizioni</b>.</p>
${R("√{A} = B vale se B ≥ 0 e A = B^2")}
${E("√{x+3} = x - 3. Serve x ≥ 3. Elevo: x + 3 = x^2 - 6x + 9 → x^2 - 7x + 6 = 0 → x = 1 (scartata) o x = 6 ✔")}
<h3>Disequazioni</h3>
<ul><li>√{A} &lt; k (k > 0) → 0 ≤ A &lt; k^2</li><li>√{A} > k (k ≥ 0) → A > k^2</li><li>√{A} > numero negativo → basta A ≥ 0</li></ul>
${E("√{x-1} &lt; 3 → 0 ≤ x - 1 &lt; 9 → 1 ≤ x &lt; 10")}
${A("Una radice quadrata non è mai negativa: √{x} = -2 non ha soluzioni.")}` },

{ id: "logaritmi", icona: "📈", titolo: "Esponenziali e logaritmi", html: `
<h3>Il logaritmo è una domanda</h3>
<p>log_2 8 chiede: "a quale esponente devo elevare 2 per ottenere 8?" Risposta: 3.</p>
${R("log_a b = c &nbsp;⇔&nbsp; a^c = b (a > 0, a ≠ 1, b > 0)")}
<h3>Proprietà</h3>
${R("log(x·y) = log x + log y<br>log{x/y} = log x - log y<br>log x^n = n · log x<br>log_a 1 = 0 &nbsp;·&nbsp; log_a a = 1")}
${A("log(x + y) NON è log x + log y.")}
<h3>Equazioni esponenziali</h3>
<p>Scrivi tutto con la stessa base: 4^x = 8 → 2^{2x} = 2^3 → x = {3/2}.</p>
<h3>Disequazioni</h3>
<ul><li>base maggiore di 1: il verso <b>resta</b> (2^x > 8 → x > 3)</li><li>base fra 0 e 1: il verso <b>si ribalta</b> (({1/2})^x > {1/8} → x &lt; 3)</li></ul>
<p>Nei logaritmi ricorda sempre che l'argomento deve essere positivo.</p>` },

{ id: "retta", icona: "📉", titolo: "Piano cartesiano e retta", html: `
<h3>I punti</h3>
<p>Un punto è P(x, y): x in orizzontale, y in verticale.</p>
${R("Distanza: d = √{(x2-x1)^2 + (y2-y1)^2}<br>Punto medio: M = ( {x1+x2/2} ; {y1+y2/2} )")}
<h3>La retta</h3>
${R("y = mx + q &nbsp;·&nbsp; m = pendenza, q = dove taglia l'asse y<br>m = {y2-y1/x2-x1}")}
<ul><li>m > 0 sale, m &lt; 0 scende, m = 0 è orizzontale</li><li>x = k è verticale</li>
<li><b>Parallele</b>: stessa m</li><li><b>Perpendicolari</b>: m1 · m2 = -1</li></ul>
${E("Retta per (1, 2) con m = 3: y - 2 = 3(x - 1) → y = 3x - 1")}
<p>Un punto sta sulla retta se, sostituendo le coordinate, l'uguaglianza è vera.</p>` },

{ id: "coniche", icona: "⭕", titolo: "Parabola, circonferenza, ellisse, iperbole", html: `
<h3>Parabola</h3>
${R("y = ax^2 + bx + c &nbsp;·&nbsp; vertice: x = -{b/2a}<br>a > 0 guarda in su, a &lt; 0 in giù")}
<p>Taglia l'asse y in (0, c). Taglia l'asse x nelle soluzioni di ax^2+bx+c = 0.</p>
<h3>Circonferenza</h3>
${R("(x - a)^2 + (y - b)^2 = r^2 &nbsp; centro (a, b), raggio r")}
<p>Forma x^2 + y^2 + Dx + Ey + F = 0: centro (-{D/2}, -{E/2}).</p>
<h3>Ellisse e iperbole</h3>
${R("Ellisse: {x^2/a^2} + {y^2/b^2} = 1<br>Iperbole: {x^2/a^2} - {y^2/b^2} = 1<br>Iperbole equilatera: x·y = k")}
<p>Per riconoscerle: x^2 e y^2 con segni <b>uguali</b> → circonferenza o ellisse; segni <b>opposti</b> → iperbole; un solo quadrato → parabola.</p>` },

{ id: "geometria", icona: "📐", titolo: "Geometria piana", html: `
<h3>Angoli</h3>
<p>La somma degli angoli di un triangolo è <b>180°</b>, di un quadrilatero 360°, di un poligono con n lati (n-2)·180°.</p>
<h3>Aree e perimetri</h3>
${R("Rettangolo: b·h &nbsp;·&nbsp; Quadrato: l^2<br>Triangolo: {b·h/2} &nbsp;·&nbsp; Parallelogramma: b·h<br>Trapezio: {(B+b)·h/2} &nbsp;·&nbsp; Rombo: {D·d/2}<br>Cerchio: area πr^2, circonferenza 2πr")}
<h3>Pitagora (solo triangoli rettangoli)</h3>
${R("ipotenusa^2 = cateto^2 + cateto^2")}
<p>Terne comode: 3-4-5, 5-12-13, 8-15-17. Diagonale del quadrato: l√{2}. Altezza del triangolo equilatero: {l√{3}/2}.</p>
<h3>Figure simili</h3>
<p>Se i lati si moltiplicano per k, il perimetro si moltiplica per k e l'<b>area per k^2</b>.</p>` },

{ id: "solidi", icona: "🧊", titolo: "Solidi: superfici e volumi", html: `
<h3>Le formule che servono</h3>
${R("Cubo: V = l^3, superficie 6l^2<br>Parallelepipedo: V = a·b·c, superficie 2(ab+ac+bc)<br>Prisma e cilindro: V = area di base · altezza<br>Piramide e cono: V = {area di base · altezza/3}<br>Sfera: V = {4/3}πr^3, superficie 4πr^2<br>Cilindro, superficie laterale: 2πrh")}
<p>Diagonale del cubo: l√{3}.</p>
<h3>Scale</h3>
<p>Se tutte le misure si moltiplicano per k: aree × k^2, <b>volumi × k^3</b>.</p>
${E("Raddoppiando il lato di un cubo, il volume diventa 8 volte.")}
<p>Ricorda: 1 litro = 1 dm^3 = 1000 cm^3.</p>` },

{ id: "funzioni", icona: "🧮", titolo: "Funzioni, grafici e domini", html: `
<h3>Cos'è una funzione</h3>
<p>Una macchina: entra x, esce un solo valore f(x). Se f(x) = 2x + 1, allora f(3) = 7.</p>
<h3>Il dominio: quali x posso usare</h3>
${R("Denominatore ≠ 0<br>Sotto radice quadrata ≥ 0<br>Dentro il logaritmo > 0")}
${E("f(x) = √{x-4} ha dominio x ≥ 4")}
<h3>I grafici da riconoscere</h3>
<ul><li>y = mx + q: retta</li><li>y = x^2: parabola a U</li><li>y = x^3: passa per l'origine e cresce sempre</li>
<li>y = |x|: a forma di V</li><li>y = {1/x}: due rami (iperbole)</li><li>y = √{x}: parte da (0,0) e sale piano</li>
<li>y = 2^x: sempre positiva, passa per (0,1)</li><li>y = log x: esiste per x > 0, passa per (1,0)</li></ul>
<h3>Spostare un grafico</h3>
<p>f(x) + 2 sale di 2; f(x - 2) va <b>a destra</b> di 2; -f(x) si ribalta rispetto all'asse x.</p>
<h3>Funzione composta e inversa</h3>
<p>f(g(x)): prima applichi g, poi f. L'inversa "torna indietro": per y = 2x + 1 è x = {y-1/2}.</p>` }
];

const STRATEGIE = [
{ id: "logica", icona: "🧩", titolo: "Logica: i trucchi", html: `
<h3>"Se… allora…"</h3>
<p>"Se piove, la strada è bagnata" (se P allora Q).</p>
${R("È sicuro solo: se NON Q allora NON P (strada asciutta → non piove).")}
${A("Non è detto che se la strada è bagnata piova, né che se non piove sia asciutta.")}
<h3>Necessario e sufficiente</h3>
<ul><li>"Se P allora Q": P è <b>sufficiente</b> per Q, Q è <b>necessaria</b> per P.</li><li>"Q solo se P" = "se Q allora P".</li></ul>
<h3>Negare</h3>
<ul><li>non "tutti" → <b>almeno uno non</b></li><li>non "nessuno" → <b>almeno uno</b></li><li>non (A e B) → non A <b>oppure</b> non B</li><li>non (A o B) → non A <b>e</b> non B</li></ul>
<h3>Problemi e successioni</h3>
<p>Disegna uno schema, parti dall'informazione più precisa, prova le risposte. Nelle successioni guarda differenze, rapporti, oppure due serie intrecciate.</p>` },
{ id: "comprensione", icona: "📖", titolo: "Comprensione: come leggere", html: `
<ol><li>Leggi prima <b>la domanda</b>, poi cerca nel testo.</li>
<li>Vale solo quello che <b>c'è scritto</b>, non quello che sai tu.</li>
<li>Diffida delle parole assolute: <i>sempre, mai, tutti, soltanto</i>.</li>
<li>Se chiede "quale NON è vera", segna le vere una alla volta.</li>
<li>30 minuti per 10 domande: hai tempo, rileggi.</li></ol>` },
{ id: "inglese", icona: "🇬🇧", titolo: "Inglese: le basi", html: `
<h3>I tempi più chiesti</h3>
<ul><li><b>Present simple</b> (abitudini): she works</li><li><b>Present continuous</b> (adesso): she is working</li>
<li><b>Past simple</b> (finito, con quando): I went yesterday</li><li><b>Present perfect</b> (con since, for, ever, yet): I have lived here for two years</li></ul>
<h3>Frasi con "if"</h3>
<ul><li>If it rains, I <b>will</b> stay.</li><li>If I <b>had</b> money, I <b>would</b> travel.</li></ul>
<h3>Parole utili</h3>
<p>some (affermative) / any (negative e domande) · much (non numerabili) / many (numerabili) · since + data, for + durata.</p>
<p><b>Consiglio:</b> qui non c'è penalità, quindi <b>non lasciare mai vuoto</b>. Hai 30 secondi a domanda.</p>` }
];

const FORMULARIO = `
<h3>Algebra</h3>
${R("(a±b)^2 = a^2 ± 2ab + b^2 &nbsp;·&nbsp; a^2-b^2 = (a-b)(a+b)<br>x = {-b ± √{b^2-4ac}/2a}<br>somma = -{b/a} &nbsp;·&nbsp; prodotto = {c/a}")}
<h3>Potenze e logaritmi</h3>
${R("a^m·a^n = a^{m+n} &nbsp;·&nbsp; a^{-n} = {1/a^n} &nbsp;·&nbsp; a^{1/2} = √{a}<br>log(xy) = log x + log y &nbsp;·&nbsp; log x^n = n log x")}
<h3>Geometria analitica</h3>
${R("y = mx + q &nbsp;·&nbsp; m = {y2-y1/x2-x1} &nbsp;·&nbsp; perpendicolari: m1·m2 = -1<br>Vertice parabola: x = -{b/2a}<br>Circonferenza: (x-a)^2 + (y-b)^2 = r^2")}
<h3>Geometria</h3>
${R("Triangolo {b·h/2} · Trapezio {(B+b)·h/2} · Cerchio πr^2, 2πr<br>Cono e piramide {Base·h/3} · Sfera {4/3}πr^3, 4πr^2")}
<h3>Percentuali</h3>
${R("+p% → × (1 + {p/100}) &nbsp;·&nbsp; -p% → × (1 - {p/100})")}`;
