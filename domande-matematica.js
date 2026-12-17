/* Domande di allenamento di matematica, scritte sul programma ufficiale CISIA del TOLC-E.
   NON sono domande del CISIA. La prima risposta è quella giusta (l'app le mescola). */
const M = (argomento, righe) => aggiungi("matematica", argomento, righe);

M("numeri", [
["Quanto vale 2 + 3 · 4 - 6 : 2 ?", ["11", "7", "17", "4", "14"], "Prima · e : (12 e 3), poi 2 + 12 - 3 = 11."],
["Quanto vale {1/2} + {1/3} ?", ["{5/6}", "{2/5}", "{1/5}", "{1/6}", "{2/6}"], "Denominatore comune 6: {3/6} + {2/6} = {5/6}."],
["Quanto vale {2/3} : {4/9} ?", ["{3/2}", "{8/27}", "{2/3}", "{27/8}", "{1/2}"], "Si moltiplica per l'inversa: {2/3} · {9/4} = {3/2}."],
["Qual è il minimo comune multiplo di 12 e 18?", ["36", "6", "216", "72", "30"], "12 = 2^2·3 e 18 = 2·3^2: mcm = 2^2·3^2 = 36."],
["Qual è il massimo comune divisore di 48 e 60?", ["12", "6", "24", "4", "240"], "48 = 2^4·3, 60 = 2^2·3·5: MCD = 2^2·3 = 12."],
["Quale di questi numeri è primo?", ["29", "21", "27", "33", "39"], "21 = 3·7, 27 = 3·9, 33 = 3·11, 39 = 3·13. Il 29 no."],
["Quanto vale (-2)·(-3) - (-4) ?", ["10", "2", "-10", "-2", "24"], "6 + 4 = 10: meno davanti a meno diventa più."],
["Quale numero è il più grande?", ["{4/5}", "{3/4}", "0,78", "{7/10}", "{5/7}"], "In decimali: 0,8 · 0,75 · 0,78 · 0,7 · circa 0,714."],
["Quanto vale (1 - {1/3}) · (1 - {1/4}) ?", ["{1/2}", "{5/12}", "{7/12}", "{1/12}", "{2/3}"], "{2/3} · {3/4} = {6/12} = {1/2}."],
["Quale di questi numeri NON è razionale?", ["√{2}", "√{9}", "0,333…", "-7", "{22/7}"], "√{2} non si può scrivere come frazione. √{9} = 3 e 0,333… = {1/3}."]
]);

M("percentuali", [
["Il 30% di 250 è:", ["75", "83", "30", "175", "7,5"], "{30/100} · 250 = 75."],
["Un maglione da 80 € è scontato del 15%. Quanto costa?", ["68 €", "65 €", "12 €", "72 €", "92 €"], "80 · 0,85 = 68."],
["Un prezzo aumenta del 10% e poi diminuisce del 10%. Alla fine è:", ["diminuito dell'1%", "uguale a prima", "aumentato dell'1%", "diminuito del 10%", "diminuito del 2%"], "1,10 · 0,90 = 0,99, cioè -1%."],
["Dopo uno sconto del 20% un libro costa 24 €. Quanto costava?", ["30 €", "28,80 €", "29 €", "44 €", "19,20 €"], "0,80 · P = 24 → P = 30."],
["Su 40 studenti, 14 hanno gli occhiali. Che percentuale è?", ["35%", "14%", "26%", "40%", "28%"], "{14/40} = 0,35."],
["Se 3 quaderni costano 4,50 €, quanto costano 7 quaderni?", ["10,50 €", "9 €", "31,50 €", "11 €", "8,50 €"], "Un quaderno 1,50 €, sette 10,50 €."],
["Nella proporzione 6 : x = 9 : 12, quanto vale x?", ["8", "18", "4,5", "9", "6"], "9x = 6 · 12 = 72 → x = 8."],
["Un capitale aumenta del 50% due volte di fila. In totale aumenta del:", ["125%", "100%", "150%", "50%", "225%"], "1,5 · 1,5 = 2,25, cioè +125%."],
["Il 40% di un numero è 26. Il numero è:", ["65", "10,4", "66", "104", "36,4"], "0,40 · x = 26 → x = 65."],
["Cinque operai fanno un lavoro in 12 giorni. In quanti giorni lo fanno 6 operai, allo stesso ritmo?", ["10", "14,4", "11", "9", "13"], "Il lavoro è 60 giornate-operaio: 60 : 6 = 10 giorni."]
]);

M("assoluto", [
["Quanto vale |-7| - |3| ?", ["4", "-10", "10", "-4", "21"], "7 - 3 = 4."],
["L'equazione |x - 3| = 5 ha soluzioni:", ["x = 8 e x = -2", "solo x = 8", "x = 8 e x = 2", "x = -8 e x = 2", "nessuna soluzione"], "x - 3 = 5 → 8; x - 3 = -5 → -2."],
["L'equazione |2x + 1| = -3:", ["non ha soluzioni", "ha soluzione x = -2", "ha soluzione x = 1", "ha soluzioni x = 1 e x = -2", "ha infinite soluzioni"], "Un valore assoluto non è mai negativo."],
["|x| < 4 equivale a:", ["-4 < x < 4", "x < 4", "x < -4 oppure x > 4", "0 < x < 4", "x > -4"], "Distanza da zero minore di 4."],
["|x| > 2 equivale a:", ["x < -2 oppure x > 2", "x > 2", "-2 < x < 2", "x > -2", "x < -2"], "Distanza da zero maggiore di 2: da tutte e due le parti."],
["La disequazione |x - 1| ≤ 3 è verificata per:", ["-2 ≤ x ≤ 4", "-4 ≤ x ≤ 2", "x ≤ 4", "-3 ≤ x ≤ 3", "x ≤ -2 oppure x ≥ 4"], "-3 ≤ x - 1 ≤ 3 → -2 ≤ x ≤ 4."],
["Per ogni numero reale x, √{x^2} è uguale a:", ["|x|", "x", "-x", "x^2", "±x"], "La radice è sempre positiva o nulla: per x = -3 fa 3."],
["Se x < 0, allora |x| - x vale:", ["-2x", "0", "2x", "x", "-x"], "Con x negativo |x| = -x, quindi -x - x = -2x (positivo)."],
["La distanza tra -5 e 8 sulla retta dei numeri è:", ["13", "3", "-13", "-3", "40"], "|8 - (-5)| = 13."],
["|x + 2| > -1 è verificata:", ["per ogni x reale", "per nessun x", "solo per x > -3", "solo per x > -2", "solo per x < -1"], "Un valore assoluto è ≥ 0, quindi è sempre maggiore di -1."]
]);

M("potenze", [
["Quanto vale 2^3 · 2^4 ?", ["2^7", "2^{12}", "4^7", "4^{12}", "2"], "Stessa base: si sommano gli esponenti."],
["Quanto vale (3^2)^3 ?", ["3^6", "3^5", "9^5", "3^8", "3^9"], "Potenza di potenza: si moltiplicano gli esponenti."],
["Quanto vale 5^{-2} ?", ["{1/25}", "-25", "-10", "25", "{1/10}"], "a^{-n} = {1/a^n}."],
["Quanto vale 7^0 + 0^7 ?", ["1", "0", "7", "8", "14"], "7^0 = 1 e 0^7 = 0."],
["Quanto vale -4^2 ?", ["-16", "16", "-8", "8", "-4"], "Senza parentesi il quadrato riguarda solo il 4."],
["√{72} è uguale a:", ["6√{2}", "2√{6}", "36√{2}", "8√{3}", "3√{6}"], "72 = 36 · 2."],
["√{8} + √{18} è uguale a:", ["5√{2}", "√{26}", "13√{2}", "6√{2}", "5√{4}"], "2√{2} + 3√{2} = 5√{2}."],
["{10/√{5}} è uguale a:", ["2√{5}", "√{5}", "2", "5√{2}", "{√{5}/2}"], "{10√{5}/5} = 2√{5}."],
["Quanto vale 8^{1/3} + 9^{1/2} ?", ["5", "{17/6}", "7", "6", "17"], "Radice cubica di 8 = 2, radice di 9 = 3."],
["{6^5/3^5} è uguale a:", ["32", "2", "3^5", "10", "1"], "({6/3})^5 = 2^5 = 32."],
["La metà di 2^{10} è:", ["2^9", "1^{10}", "2^5", "1^5", "2^8"], "Dividere per 2 toglie 1 all'esponente."]
]);

M("letterale", [
["(x + 3)^2 è uguale a:", ["x^2 + 6x + 9", "x^2 + 9", "x^2 + 3x + 9", "x^2 + 6x + 6", "2x + 6"], "a^2 + 2ab + b^2."],
["(2x - 1)^2 è uguale a:", ["4x^2 - 4x + 1", "4x^2 - 1", "4x^2 + 4x + 1", "2x^2 - 4x + 1", "4x^2 - 2x + 1"], "(2x)^2 - 2·2x·1 + 1."],
["(a + 4)(a - 4) è uguale a:", ["a^2 - 16", "a^2 + 16", "a^2 - 8a - 16", "a^2 - 8", "2a"], "Somma per differenza = differenza di quadrati."],
["Semplificando 3x - 2(x - 5) si ottiene:", ["x + 10", "x - 10", "x - 5", "5x - 10", "x + 5"], "Il -2 moltiplica tutta la parentesi: 3x - 2x + 10."],
["Il resto della divisione di x^3 - 2x + 5 per (x - 2) è:", ["9", "1", "5", "17", "0"], "Teorema del resto: P(2) = 8 - 4 + 5 = 9."],
["Per quale valore di k il polinomio x^2 + kx - 6 è divisibile per (x - 2)?", ["1", "-1", "5", "-5", "3"], "P(2) = 4 + 2k - 6 = 0 → k = 1."],
["Se ax + b = 5x - 2 per ogni x reale, allora a + b vale:", ["3", "7", "-10", "5", "-2"], "Principio di identità: a = 5, b = -2."],
["Se x = -2, quanto vale x^2 - 3x + 1 ?", ["11", "-1", "3", "-9", "7"], "4 + 6 + 1 = 11."],
["Il grado del prodotto (x^2 + 1)(x^3 - x) è:", ["5", "6", "3", "2", "4"], "I gradi si sommano: 2 + 3."],
["(x + 1)^3 è uguale a:", ["x^3 + 3x^2 + 3x + 1", "x^3 + 1", "x^3 + x^2 + x + 1", "x^3 + 3x + 1", "3x + 3"], "Cubo di binomio."]
]);

M("scomposizione", [
["x^2 - 49 si scompone in:", ["(x - 7)(x + 7)", "(x - 7)^2", "(x + 7)^2", "x(x - 49)", "(x - 49)(x + 1)"], "Differenza di quadrati."],
["x^2 - 5x + 6 si scompone in:", ["(x - 2)(x - 3)", "(x + 2)(x + 3)", "(x - 1)(x - 6)", "(x + 1)(x - 6)", "(x - 5)(x + 6)"], "Somma -5, prodotto 6: -2 e -3."],
["x^2 + 2x - 15 si scompone in:", ["(x + 5)(x - 3)", "(x - 5)(x + 3)", "(x + 15)(x - 1)", "(x + 5)(x + 3)", "(x - 5)(x - 3)"], "Somma 2, prodotto -15: 5 e -3."],
["6x^3 - 9x^2 è uguale a:", ["3x^2(2x - 3)", "3x(2x - 3)", "3x^2(2x - 9)", "-3x", "x^2(6x - 3)"], "Si raccoglie 3x^2."],
["Con x ≠ 3, la frazione {x^2 - 9/x - 3} è uguale a:", ["x + 3", "x - 3", "x", "x^2 - 3", "3"], "(x-3)(x+3) sopra: si semplifica (x-3)."],
["Con x ≠ ±1, {x^2 + 2x + 1/x^2 - 1} è uguale a:", ["{x + 1/x - 1}", "{x - 1/x + 1}", "-2x", "{2x + 1/-1}", "1"], "{(x+1)^2/(x-1)(x+1)}."],
["ax + ay - bx - by si scompone in:", ["(a - b)(x + y)", "(a + b)(x - y)", "(a - b)(x - y)", "(a + b)(x + y)", "ab(x + y)"], "a(x+y) - b(x+y)."],
["Con x ≠ 0 e x ≠ -2, {x^2 + 2x/x^2 + 4x + 4} è uguale a:", ["{x/x + 2}", "{1/x + 2}", "{x/2}", "{1/2}", "{x + 2/x}"], "{x(x+2)/(x+2)^2}."],
["{1/x} + {1/y}, con x e y diversi da 0, è uguale a:", ["{x + y/xy}", "{2/x + y}", "{1/x + y}", "{2/xy}", "{xy/x + y}"], "Denominatore comune xy."],
["x^4 - 16 si scompone in:", ["(x - 2)(x + 2)(x^2 + 4)", "(x - 2)^4", "(x - 4)(x + 4)", "(x - 2)^2(x + 2)^2", "(x^2 - 8)(x^2 + 8)"], "(x^2-4)(x^2+4), e x^2-4 si scompone ancora."]
]);

M("equazioni1", [
["La soluzione di 3x - 7 = 8 è:", ["5", "{1/3}", "-5", "15", "3"], "3x = 15 → x = 5."],
["La soluzione di 5x + 2 = 2x - 10 è:", ["-4", "4", "{-8/3}", "-3", "{8/7}"], "3x = -12 → x = -4."],
["La soluzione di 2(x - 3) = x + 4 è:", ["10", "7", "1", "-2", "{10/3}"], "2x - 6 = x + 4 → x = 10."],
["La soluzione di {x/3} - {x/4} = 1 è:", ["12", "1", "7", "{1/12}", "-12"], "4x - 3x = 12."],
["L'equazione 2x + 3 = 2x + 5:", ["è impossibile", "ha soluzione 0", "ha soluzione 2", "è indeterminata", "ha soluzione -2"], "Si arriva a 3 = 5, falso."],
["L'equazione 3(x + 1) = 3x + 3:", ["è vera per ogni x", "è impossibile", "ha solo x = 0", "ha solo x = 1", "ha solo x = -1"], "I due lati sono identici."],
["La somma di tre numeri interi consecutivi è 72. Il più grande è:", ["25", "24", "23", "26", "36"], "x + (x+1) + (x+2) = 72 → x = 23, il più grande 25."],
["Marco ha il doppio degli anni di Sara; insieme ne hanno 36. Quanti anni ha Sara?", ["12", "18", "24", "9", "16"], "s + 2s = 36 → s = 12."],
["Per quale k l'equazione kx - 4 = 8 ha soluzione x = 3?", ["4", "{4/3}", "-4", "12", "3"], "3k - 4 = 8 → k = 4."],
["La soluzione di {2x - 1/3} = {x + 2/2} è:", ["8", "4", "-8", "{4/3}", "1"], "2(2x-1) = 3(x+2) → 4x - 2 = 3x + 6 → x = 8."]
]);

M("equazioni2", [
["Le soluzioni di x^2 - 7x + 12 = 0 sono:", ["3 e 4", "-3 e -4", "2 e 6", "1 e 12", "-2 e -6"], "Somma 7, prodotto 12."],
["Le soluzioni di x^2 - 16 = 0 sono:", ["±4", "solo 4", "±8", "solo 16", "nessuna"], "x^2 = 16."],
["Le soluzioni di 2x^2 - 6x = 0 sono:", ["0 e 3", "solo 3", "0 e -3", "2 e 6", "0 e 6"], "2x(x - 3) = 0."],
["L'equazione x^2 + x + 1 = 0:", ["non ha soluzioni reali", "ha due soluzioni reali", "ha una soluzione doppia", "ha soluzione -1", "ha soluzioni 0 e -1"], "Δ = 1 - 4 = -3 < 0."],
["Il discriminante di 2x^2 - 3x - 2 = 0 è:", ["25", "-7", "17", "1", "9"], "Δ = 9 - 4·2·(-2) = 25."],
["Le soluzioni di 2x^2 - 3x - 2 = 0 sono:", ["2 e -{1/2}", "-2 e {1/2}", "1 e -2", "2 e {1/2}", "4 e -1"], "x = {3 ± 5/4}."],
["La somma delle soluzioni di x^2 - 9x + 5 = 0 è:", ["9", "-9", "5", "-5", "4"], "somma = -{b/a} = 9."],
["Il prodotto delle soluzioni di 3x^2 + 5x - 12 = 0 è:", ["-4", "4", "-12", "-{5/3}", "{5/3}"], "prodotto = {c/a} = -4."],
["Per quale valore di k l'equazione x^2 - 6x + k = 0 ha una sola soluzione (doppia)?", ["9", "6", "36", "-9", "3"], "Δ = 36 - 4k = 0."],
["Quante soluzioni reali ha x^4 - 5x^2 + 4 = 0 ?", ["4", "2", "1", "0", "3"], "t = x^2 vale 1 o 4, quindi x = ±1, ±2."],
["Un rettangolo ha perimetro 20 e area 24. I lati sono:", ["4 e 6", "3 e 8", "2 e 12", "5 e 5", "8 e 12"], "Somma dei lati 10, prodotto 24."]
]);

M("disequazioni", [
["La soluzione di 3x - 6 > 0 è:", ["x > 2", "x < 2", "x > -2", "x < -2", "x > 6"], "3x > 6."],
["La soluzione di -4x ≤ 12 è:", ["x ≥ -3", "x ≤ -3", "x ≤ 3", "x ≥ 3", "x ≥ -8"], "Dividendo per -4 il verso si ribalta."],
["La soluzione di x^2 - 4 < 0 è:", ["-2 < x < 2", "x < -2 oppure x > 2", "x < 2", "x < ±2", "0 < x < 2"], "Valori interni alle radici."],
["La soluzione di x^2 - 5x + 4 > 0 è:", ["x < 1 oppure x > 4", "1 < x < 4", "x > 4", "x < -4 oppure x > -1", "-4 < x < -1"], "Radici 1 e 4; > 0 significa esterni."],
["La disequazione x^2 + 4 > 0 è verificata:", ["per ogni x reale", "per nessun x", "per x > 2", "per x > -2", "per -2 < x < 2"], "Un quadrato più 4 è sempre positivo."],
["La disequazione (x - 5)^2 ≤ 0 è verificata:", ["solo per x = 5", "per nessun x", "per ogni x", "per x ≤ 5", "per -5 ≤ x ≤ 5"], "Un quadrato non è negativo: può solo valere 0."],
["La soluzione di x^2 > 3x è:", ["x < 0 oppure x > 3", "x > 3", "0 < x < 3", "x > ±√{3}", "x < 3"], "x(x - 3) > 0: esterni a 0 e 3."],
["Il più piccolo intero che soddisfa 2x + 5 > 12 è:", ["4", "3", "3,5", "5", "7"], "x > 3,5 → il primo intero è 4."],
["Il sistema x > 1 e x < 4 e x ≠ 2 ha come unica soluzione intera:", ["3", "1", "4", "2", "0"], "Interi tra 1 e 4 esclusi: 2 e 3; il 2 è vietato."],
["La soluzione di -x^2 + 9 ≥ 0 è:", ["-3 ≤ x ≤ 3", "x ≤ -3 oppure x ≥ 3", "x ≤ 3", "x ≥ 9", "nessun x"], "Cambiando segno: x^2 - 9 ≤ 0."]
]);

M("sistemi", [
["Il sistema x + y = 10, x - y = 2 ha soluzione:", ["x = 6, y = 4", "x = 4, y = 6", "x = 8, y = 2", "x = 5, y = 5", "x = 7, y = 3"], "Sommando: 2x = 12."],
["Il sistema y = 3x, x + y = 8 ha soluzione:", ["x = 2, y = 6", "x = 6, y = 2", "x = 4, y = 4", "x = 8, y = 24", "x = 1, y = 3"], "x + 3x = 8."],
["Se 2x + y = 7 e x - y = 2, allora x vale:", ["3", "1", "5", "{5/3}", "9"], "Sommando: 3x = 9."],
["Il sistema x + y = 1, x + y = 3:", ["non ha soluzioni", "ha una soluzione", "ha due soluzioni", "ha infinite soluzioni", "ha soluzione x = 1, y = 3"], "La stessa somma non può valere 1 e 3."],
["Il sistema x - 2y = 4, 2x - 4y = 8:", ["ha infinite soluzioni", "non ha soluzioni", "ha solo (4, 0)", "ha solo (0, -2)", "ha due soluzioni"], "La seconda è il doppio della prima."],
["2 caffè e 1 brioche costano 3,80 €; 1 caffè e 1 brioche costano 2,60 €. Quanto costa la brioche?", ["1,40 €", "1,20 €", "1,30 €", "1,60 €", "1,00 €"], "La differenza è un caffè: 1,20 €. Brioche 2,60 - 1,20."],
["In un cortile ci sono galline e conigli: 10 teste e 28 zampe. Quanti conigli?", ["4", "6", "5", "7", "3"], "g + c = 10, 2g + 4c = 28 → c = 4."],
["Se x + y = 7 e xy = 10, allora x^2 + y^2 vale:", ["29", "49", "39", "69", "17"], "(x+y)^2 - 2xy = 49 - 20."],
["Se 3x + 2y = 12 e x + 2y = 8, allora y vale:", ["3", "2", "4", "5", "1"], "Sottraendo: 2x = 4 → x = 2, poi 2y = 6."],
["La somma di due numeri è 30 e la differenza 8. Il più piccolo è:", ["11", "19", "22", "8", "15"], "(30 - 8) : 2 = 11."]
]);

M("fratte", [
["La soluzione di {x + 3/x - 1} = 0 è:", ["x = -3", "x = 1", "x = 3", "x = -3 e x = 1", "nessuna"], "Numeratore zero, e -3 rende il denominatore diverso da zero."],
["La condizione di esistenza di {5/x^2 - 4} è:", ["x ≠ ±2", "x ≠ 2", "x ≠ 4", "x > 2", "x ≠ 0"], "x^2 - 4 = 0 per x = 2 e x = -2."],
["La soluzione di {2/x} = {3/x + 1} è:", ["x = 2", "x = -2", "x = {1/5}", "x = 1", "x = 3"], "2(x+1) = 3x → x = 2."],
["L'equazione {x^2 - 1/x - 1} = 0 ha soluzione:", ["solo x = -1", "x = 1 e x = -1", "solo x = 1", "nessuna", "x = 0"], "x = 1 è vietato perché annulla il denominatore."],
["La disequazione {1/x} > 0 è verificata per:", ["x > 0", "x < 0", "x ≠ 0", "x > 1", "ogni x"], "Numeratore positivo: serve denominatore positivo."],
["La soluzione di {x - 2/x + 1} < 0 è:", ["-1 < x < 2", "x < -1 oppure x > 2", "x < 2", "-2 < x < 1", "x > -1"], "Segni opposti tra -1 e 2."],
["La soluzione di {x - 4/x - 1} ≥ 0 è:", ["x < 1 oppure x ≥ 4", "1 < x ≤ 4", "x ≤ 1 oppure x ≥ 4", "x ≥ 4", "1 ≤ x ≤ 4"], "Segni concordi fuori; x = 1 è escluso, x = 4 incluso."],
["La disequazione (x + 2)(x - 3) < 0 è verificata per:", ["-2 < x < 3", "x < -2 oppure x > 3", "-3 < x < 2", "x < 3", "x > -2"], "Valori interni alle radici -2 e 3."],
["La disequazione {x^2 + 1/x - 5} > 0 è verificata per:", ["x > 5", "x < 5", "ogni x ≠ 5", "x > -1", "x > 1 oppure x < -1"], "Sopra sempre positivo: serve x - 5 > 0."],
["La soluzione di {x/x - 2} = 3 è:", ["x = 3", "x = 2", "x = -3", "x = 1", "x = 6"], "x = 3x - 6 → x = 3."]
]);

M("irrazionali", [
["La soluzione di √{x} = 5 è:", ["25", "√{5}", "10", "±25", "5"], "Elevando al quadrato."],
["L'equazione √{x} = -3:", ["non ha soluzioni", "ha soluzione 9", "ha soluzione -9", "ha soluzioni ±9", "ha soluzione 3"], "Una radice quadrata non è mai negativa."],
["La soluzione di √{2x + 1} = 3 è:", ["4", "1", "5", "8", "{9/2}"], "2x + 1 = 9."],
["La soluzione di √{x + 2} = x è:", ["x = 2", "x = -1", "x = 2 e x = -1", "x = -2", "nessuna"], "x^2 - x - 2 = 0 dà 2 e -1, ma serve x ≥ 0."],
["L'equazione √{x^2 + 9} = 5 ha soluzioni:", ["±4", "solo 4", "±5", "±√{34}", "nessuna"], "x^2 = 16."],
["La disequazione √{x} < 2 è verificata per:", ["0 ≤ x < 4", "x < 4", "-2 < x < 2", "0 ≤ x < 2", "x < 2"], "Serve x ≥ 0 e poi x < 4."],
["La disequazione √{x - 3} > 1 è verificata per:", ["x > 4", "x > 3", "3 < x < 4", "x > 1", "x > -2"], "x - 3 > 1."],
["La disequazione √{x + 5} > -2 è verificata per:", ["x ≥ -5", "x > -1", "nessun x", "ogni x reale", "x > 9"], "Basta che la radice esista."],
["Per quali x esiste √{6 - 2x} ?", ["x ≤ 3", "x ≥ 3", "x < 6", "x ≤ -3", "ogni x"], "6 - 2x ≥ 0 → x ≤ 3."],
["La soluzione di √{3x - 2} = √{x + 6} è:", ["4", "2", "8", "{2/3}", "-6"], "3x - 2 = x + 6 → x = 4, ed entrambe le radici esistono."]
]);

M("logaritmi", [
["Quanto vale log_2 32 ?", ["5", "16", "4", "6", "64"], "2^5 = 32."],
["Quanto vale log_{10} 1000 ?", ["3", "100", "4", "30", "{1/3}"], "10^3 = 1000."],
["Quanto vale log_3 {1/9} ?", ["-2", "2", "{1/2}", "-{1/2}", "-3"], "3^{-2} = {1/9}."],
["Quanto vale log_5 1 + log_5 5 ?", ["1", "0", "5", "6", "2"], "0 + 1."],
["log_{10} 4 + log_{10} 25 è uguale a:", ["2", "log_{10} 29", "100", "29", "1"], "log(4·25) = log 100 = 2."],
["log_2 48 - log_2 3 è uguale a:", ["4", "log_2 45", "16", "3", "8"], "log_2 16 = 4."],
["La soluzione di 2^x = 16 è:", ["4", "8", "3", "14", "2"], "2^4 = 16."],
["La soluzione di 9^x = 27 è:", ["{3/2}", "3", "{2/3}", "18", "2"], "3^{2x} = 3^3."],
["La soluzione di 3^{x-1} = 1 è:", ["1", "0", "-1", "2", "nessuna"], "Serve esponente 0."],
["La disequazione 2^x > 8 è verificata per:", ["x > 3", "x < 3", "x > 4", "x > 6", "ogni x"], "Base maggiore di 1: il verso resta."],
["La disequazione ({1/3})^x > {1/9} è verificata per:", ["x < 2", "x > 2", "x < -2", "x > -2", "ogni x"], "Base tra 0 e 1: il verso si ribalta."],
["La soluzione di log_3 (x - 1) = 2 è:", ["10", "9", "7", "8", "4"], "x - 1 = 3^2."],
["L'equazione 2^x = -4:", ["non ha soluzioni", "ha soluzione -2", "ha soluzione 2", "ha soluzione -{1/2}", "ha soluzione {1/2}"], "Un'esponenziale è sempre positiva."]
]);

M("retta", [
["La distanza tra A(1, 2) e B(4, 6) è:", ["5", "7", "25", "√{7}", "4"], "√{3^2 + 4^2} = 5."],
["Il punto medio tra (2, -3) e (8, 5) è:", ["(5, 1)", "(3, 4)", "(10, 2)", "(6, 8)", "(5, 4)"], "Media delle x e media delle y."],
["La pendenza della retta per (1, 3) e (3, 11) è:", ["4", "{1/4}", "8", "7", "-4"], "{11 - 3/3 - 1} = 4."],
["La retta y = -2x + 5 taglia l'asse y nel punto:", ["(0, 5)", "(5, 0)", "(0, -2)", "(-2, 0)", "(0, -5)"], "Con x = 0 si ha y = 5."],
["Quale retta è parallela a y = 3x - 1 ?", ["y = 3x + 4", "y = -3x - 1", "y = {1/3}x", "y = -{1/3}x + 2", "y = x - 3"], "Parallele: stessa pendenza."],
["Quale retta è perpendicolare a y = 2x + 1 ?", ["y = -{1/2}x + 3", "y = 2x - 1", "y = -2x + 1", "y = {1/2}x + 1", "y = -x + 2"], "m1 · m2 = -1."],
["Quale punto appartiene alla retta 2x + 3y = 12 ?", ["(3, 2)", "(2, 3)", "(4, 2)", "(1, 4)", "(6, 1)"], "6 + 6 = 12."],
["La pendenza della retta 4x - 2y + 6 = 0 è:", ["2", "4", "-2", "{1/2}", "3"], "y = 2x + 3."],
["Le rette y = x + 1 e y = -x + 5 si incontrano in:", ["(2, 3)", "(3, 2)", "(2, 1)", "(1, 4)", "non si incontrano"], "x + 1 = -x + 5 → x = 2."],
["La retta orizzontale che passa per (3, -4) è:", ["y = -4", "x = 3", "y = 3", "x = -4", "y = -4x"], "Sulle orizzontali la y è costante."]
]);

M("coniche", [
["Il vertice della parabola y = x^2 - 4x + 1 è:", ["(2, -3)", "(-2, 13)", "(4, 1)", "(2, 1)", "(0, 1)"], "x = -{b/2a} = 2; y = 4 - 8 + 1 = -3."],
["La parabola y = -3x^2 + 1:", ["ha la concavità verso il basso", "ha la concavità verso l'alto", "passa per l'origine", "ha vertice (1, 0)", "è una retta"], "a è negativo."],
["Quante volte y = x^2 + 1 interseca l'asse x?", ["0", "1", "2", "3", "infinite"], "x^2 = -1 è impossibile."],
["(x - 2)^2 + (y + 3)^2 = 16 è una circonferenza con:", ["centro (2, -3) e raggio 4", "centro (-2, 3) e raggio 4", "centro (2, -3) e raggio 16", "centro (-2, 3) e raggio 16", "centro (2, 3) e raggio 8"], "Si cambiano i segni nel centro; r = √{16}."],
["Il centro di x^2 + y^2 - 6x + 4y = 0 è:", ["(3, -2)", "(-3, 2)", "(6, -4)", "(-6, 4)", "(3, 2)"], "(-{D/2}, -{E/2})."],
["L'equazione {x^2/9} + {y^2/4} = 1 rappresenta:", ["un'ellisse", "una circonferenza", "un'iperbole", "una parabola", "una retta"], "Somma di quadrati con denominatori diversi."],
["L'equazione x^2 - y^2 = 1 rappresenta:", ["un'iperbole", "un'ellisse", "una circonferenza", "una parabola", "due punti"], "Quadrati con segni opposti."],
["Quale punto sta sulla circonferenza x^2 + y^2 = 25 ?", ["(3, 4)", "(5, 5)", "(2, 3)", "(25, 0)", "(4, 4)"], "9 + 16 = 25."],
["La parabola y = x^2 - 5x + 6 interseca l'asse x nei punti di ascissa:", ["2 e 3", "-2 e -3", "1 e 6", "0 e 5", "-1 e 6"], "Soluzioni di x^2 - 5x + 6 = 0."],
["x·y = 6 rappresenta:", ["un'iperbole equilatera", "una retta", "una parabola", "un'ellisse", "una circonferenza"], "Prodotto costante: y = {6/x}."]
]);

M("geometria", [
["Due angoli di un triangolo misurano 45° e 75°. Il terzo misura:", ["60°", "45°", "90°", "240°", "50°"], "180 - 45 - 75."],
["Un triangolo rettangolo ha cateti 6 e 8. L'ipotenusa è:", ["10", "14", "100", "12", "√{14}"], "36 + 64 = 100."],
["L'area di un triangolo con base 10 e altezza 7 è:", ["35", "70", "17", "34", "140"], "{10·7/2}."],
["Un cerchio ha circonferenza 10π. La sua area è:", ["25π", "100π", "10π", "5π", "50π"], "r = 5 → area 25π."],
["La diagonale di un quadrato di lato 3 è:", ["3√{2}", "6", "9", "3√{3}", "√{6}"], "l√{2}."],
["Un trapezio ha basi 8 e 4 e altezza 5. L'area è:", ["30", "60", "160", "17", "20"], "{(8+4)·5/2}."],
["La somma degli angoli interni di un esagono è:", ["720°", "360°", "540°", "1080°", "600°"], "(6 - 2) · 180°."],
["Se il lato di un quadrato triplica, l'area diventa:", ["9 volte", "3 volte", "6 volte", "12 volte", "27 volte"], "Le aree vanno col quadrato della scala."],
["Un rettangolo ha area 48 e base 8. Il perimetro è:", ["28", "14", "56", "24", "40"], "Altezza 6: 2·(8+6)."],
["L'altezza di un triangolo equilatero di lato 4 è:", ["2√{3}", "4√{3}", "2", "√{3}", "4"], "{l√{3}/2}."],
["Un rombo ha diagonali 10 e 24. Il suo lato misura:", ["13", "17", "26", "34", "12"], "Metà diagonali 5 e 12: lato 13."]
]);

M("solidi", [
["Il volume di un cubo di lato 4 è:", ["64", "16", "96", "12", "48"], "4^3."],
["La superficie totale di un cubo di lato 3 è:", ["54", "27", "36", "18", "9"], "6 · 9."],
["Il volume di un parallelepipedo 2 × 3 × 5 è:", ["30", "10", "62", "31", "15"], "2·3·5."],
["Il volume di un cilindro con raggio 3 e altezza 10 è:", ["90π", "30π", "60π", "900π", "45π"], "πr^2h."],
["Un cono e un cilindro hanno stessa base e stessa altezza. Il volume del cono è:", ["un terzo di quello del cilindro", "la metà", "uguale", "due terzi", "un quarto"], "V cono = {Base·h/3}."],
["Il volume di una sfera di raggio 3 è:", ["36π", "12π", "27π", "108π", "18π"], "{4/3}π·27."],
["Se il raggio di una sfera raddoppia, il volume diventa:", ["8 volte", "2 volte", "4 volte", "6 volte", "16 volte"], "I volumi vanno col cubo della scala."],
["Quanti litri contiene una vasca di 50 cm × 40 cm × 30 cm?", ["60", "6", "600", "120", "6000"], "60 000 cm^3 = 60 dm^3."],
["Una piramide ha base quadrata di lato 6 e altezza 4. Il volume è:", ["48", "144", "24", "72", "96"], "{36·4/3}."],
["La diagonale di un cubo di lato 5 è:", ["5√{3}", "5√{2}", "15", "√{15}", "25"], "l√{3}."]
]);

M("funzioni", [
["Se f(x) = x^2 - 3, quanto vale f(-4)?", ["13", "-19", "19", "5", "-11"], "16 - 3."],
["Il dominio di f(x) = {1/x - 2} è:", ["x ≠ 2", "x > 2", "x ≠ 0", "x ≥ 2", "tutti i reali"], "Il denominatore non può essere zero."],
["Il dominio di f(x) = √{x + 5} è:", ["x ≥ -5", "x > -5", "x ≥ 5", "x ≠ -5", "x ≤ -5"], "Sotto radice ≥ 0."],
["Il dominio di f(x) = log(3 - x) è:", ["x < 3", "x > 3", "x ≤ 3", "x ≠ 3", "x > -3"], "3 - x > 0."],
["Se f(x) = 2x e g(x) = x + 3, allora f(g(1)) vale:", ["8", "5", "6", "7", "4"], "g(1) = 4, f(4) = 8."],
["Il grafico di y = |x| ha la forma di:", ["una V", "una U arrotondata", "una retta", "due rami separati", "una circonferenza"], "Due semirette che partono dall'origine."],
["Il grafico di y = (x - 3)^2 si ottiene da y = x^2 spostandolo di 3:", ["a destra", "a sinistra", "in alto", "in basso", "non si sposta"], "f(x - 3) va a destra."],
["Quale funzione passa per il punto (0, 1)?", ["y = 2^x", "y = log x", "y = x^2", "y = {1/x}", "y = 3x"], "2^0 = 1."],
["L'inversa di f(x) = 3x - 6 è:", ["g(x) = {x + 6/3}", "g(x) = 6 - 3x", "g(x) = {x/3} - 6", "g(x) = {1/3x - 6}", "g(x) = -3x + 6"], "y = 3x - 6 → x = {y + 6/3}."],
["Il dominio di f(x) = {√{x}/x - 1} è:", ["x ≥ 0 con x ≠ 1", "x > 1", "x ≥ 0", "x ≠ 1", "x > 0"], "Radice: x ≥ 0; denominatore: x ≠ 1."]
]);
