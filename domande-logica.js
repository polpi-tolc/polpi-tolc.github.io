/* Domande di allenamento di logica, nello stile del TOLC-E (non sono domande del CISIA).
   La prima risposta è quella giusta. */
const L = (argomento, righe) => aggiungi("logica", argomento, righe);

L("deduzioni", [
["\"Tutti i gatti sono felini. Fufi è un gatto.\" Si può dedurre che:", ["Fufi è un felino", "tutti i felini sono gatti", "Fufi è l'unico gatto", "ogni felino si chiama Fufi", "nessun cane è felino"], "Fufi è un gatto, e ogni gatto è un felino."],
["Se piove, Luca prende l'autobus. Oggi Luca non ha preso l'autobus. Quindi:", ["oggi non piove", "oggi piove", "Luca è andato a piedi", "Luca è rimasto a casa", "non si può concludere nulla sulla pioggia"], "Da \"se P allora Q\" segue \"se non Q allora non P\"."],
["Se studio, supero l'esame. Ho superato l'esame. Quindi:", ["non si può sapere se ho studiato", "ho studiato", "non ho studiato", "l'esame era facile", "chi non studia non supera l'esame"], "Studiare è sufficiente ma magari non necessario."],
["Nessun pesce è un mammifero. Le balene sono mammiferi. Quindi:", ["nessuna balena è un pesce", "alcune balene sono pesci", "tutti i mammiferi sono balene", "i pesci non nuotano", "alcuni mammiferi sono pesci"], "Le balene stanno nei mammiferi, che non toccano i pesci."],
["Tutti i medici sono laureati. Alcuni laureati suonano il piano. Quale conclusione è certa?", ["non si sa se qualche medico suoni il piano", "alcuni medici suonano il piano", "tutti i pianisti sono laureati", "nessun medico suona il piano", "alcuni pianisti sono medici"], "I laureati pianisti potrebbero essere tutti non medici, oppure no: non si sa."],
["Alcuni fiori sono rossi. Tutti i fiori profumano. Quindi è certo che:", ["qualcosa di rosso profuma", "tutto ciò che profuma è un fiore", "tutti i fiori sono rossi", "tutto ciò che è rosso profuma", "nessun fiore bianco profuma"], "I fiori rossi esistono e, essendo fiori, profumano."],
["Si entra al concerto solo con il biglietto. Anna è entrata. Quindi:", ["Anna aveva il biglietto", "chiunque abbia il biglietto è entrato", "Anna ha comprato due biglietti", "Anna potrebbe non avere il biglietto", "il concerto era gratuito"], "\"Solo con\" indica una condizione necessaria."],
["Ogni volta che suona la sveglia, Teo si alza. Teo oggi si è alzato. Quindi:", ["la sveglia può aver suonato oppure no", "la sveglia ha suonato", "la sveglia non ha suonato", "Teo si alza solo con la sveglia", "la sveglia è rotta"], "Teo potrebbe essersi alzato per altri motivi."],
["Chi fa sport dorme bene. Marta non dorme bene. Quindi:", ["Marta non fa sport", "Marta fa sport", "chi dorme bene fa sport", "Marta dorme di giorno", "non si può dire nulla su Marta"], "Se facesse sport dormirebbe bene."],
["Tutti i quadrati sono rettangoli. Tutti i rettangoli sono parallelogrammi. Quindi:", ["tutti i quadrati sono parallelogrammi", "tutti i parallelogrammi sono quadrati", "tutti i rettangoli sono quadrati", "nessun parallelogramma è quadrato", "alcuni quadrati non sono parallelogrammi"], "La proprietà si trasmette a catena."]
]);

L("negazioni", [
["La negazione di \"Tutti gli studenti hanno consegnato\" è:", ["Almeno uno studente non ha consegnato", "Nessuno studente ha consegnato", "Alcuni studenti hanno consegnato", "Tutti gli studenti non hanno consegnato", "Solo uno studente ha consegnato"], "Basta un caso contrario per smentire un \"tutti\"."],
["La negazione di \"Nessun cigno è nero\" è:", ["Almeno un cigno è nero", "Tutti i cigni sono neri", "Nessun cigno è bianco", "Alcuni cigni non sono neri", "Tutti i cigni sono bianchi"], "Il contrario di \"nessuno\" è \"almeno uno\"."],
["La negazione di \"Parlo inglese e francese\" è:", ["Non parlo inglese oppure non parlo francese", "Non parlo né inglese né francese", "Parlo inglese ma non francese", "Non parlo inglese e non parlo francese", "Parlo tedesco"], "non (A e B) = non A oppure non B."],
["La negazione di \"Stasera esco o studio\" è:", ["Stasera non esco e non studio", "Stasera non esco o non studio", "Stasera esco e studio", "Stasera studio ma non esco", "Stasera esco senza studiare"], "non (A o B) = non A e non B."],
["La negazione di \"Almeno un negozio è aperto\" è:", ["Tutti i negozi sono chiusi", "Almeno un negozio è chiuso", "Tutti i negozi sono aperti", "Un solo negozio è aperto", "Alcuni negozi sono chiusi"], "Per smentire \"almeno uno\" non deve essercene nessuno."],
["La negazione di \"Se ho fame, mangio\" è:", ["Ho fame e non mangio", "Se non ho fame, non mangio", "Se mangio, ho fame", "Non ho fame e mangio", "Se non mangio, non ho fame"], "Un \"se-allora\" è falso solo quando la premessa è vera e la conseguenza falsa."],
["\"Non è vero che nessuno ha telefonato\" equivale a:", ["Qualcuno ha telefonato", "Nessuno ha telefonato", "Tutti hanno telefonato", "Qualcuno non ha telefonato", "Ha telefonato una sola persona"], "Due negazioni: resta \"almeno uno\"."],
["Quale frase equivale a \"Non è escluso che venga\"?", ["È possibile che venga", "È certo che venga", "È impossibile che venga", "Non verrà", "Deve venire"], "Non escluso = possibile."],
["La negazione di \"Ogni giorno qualcuno arriva in ritardo\" è:", ["C'è almeno un giorno in cui nessuno arriva in ritardo", "Ogni giorno nessuno arriva in ritardo", "C'è un giorno in cui qualcuno arriva puntuale", "Nessuno arriva mai puntuale", "Ogni giorno tutti arrivano in ritardo"], "Si negano sia \"ogni\" sia \"qualcuno\"."],
["\"È falso che tutti i film italiani siano lunghi\" significa che:", ["c'è almeno un film italiano non lungo", "tutti i film italiani sono corti", "nessun film italiano è lungo", "i film stranieri sono lunghi", "c'è un solo film italiano corto"], "Negare \"tutti\" = almeno uno no."]
]);

L("condizioni", [
["\"Condizione necessaria per guidare è avere la patente\". Ne segue che:", ["chi guida regolarmente ha la patente", "chi ha la patente guida", "chi non guida non ha la patente", "avere la patente basta per guidare", "si può guidare senza patente"], "Necessaria = senza di essa non si può."],
["\"Essere multiplo di 4 è condizione ... per essere pari\".", ["sufficiente ma non necessaria", "necessaria ma non sufficiente", "necessaria e sufficiente", "né necessaria né sufficiente", "impossibile"], "Ogni multiplo di 4 è pari, ma 6 è pari e non è multiplo di 4."],
["\"Essere un mammifero è condizione ... per essere un cane\".", ["necessaria ma non sufficiente", "sufficiente ma non necessaria", "necessaria e sufficiente", "né necessaria né sufficiente", "superflua"], "Ogni cane è mammifero, ma non ogni mammifero è un cane."],
["\"Vengo solo se vieni tu\" equivale a:", ["Se vengo io, vieni anche tu", "Se vieni tu, vengo io", "Se non vengo io, non vieni tu", "Veniamo di sicuro", "Se vieni tu, io resto a casa"], "\"A solo se B\" significa \"se A allora B\"."],
["\"Se nevica, fa freddo\" equivale a:", ["Se non fa freddo, non nevica", "Se fa freddo, nevica", "Se non nevica, non fa freddo", "Nevica ogni volta che fa freddo", "Fa freddo solo se non nevica"], "È la contronominale."],
["Per un triangolo, avere tre lati uguali è condizione ... per avere tre angoli uguali.", ["necessaria e sufficiente", "solo necessaria", "solo sufficiente", "né necessaria né sufficiente", "contraria"], "Le due proprietà si implicano a vicenda."],
["\"Basta che tu chiami perché io risponda\". Se non ho risposto, allora:", ["tu non hai chiamato", "tu hai chiamato", "non volevo rispondere", "ho il telefono spento", "non si può dire se hai chiamato"], "Chiamare è sufficiente: se non ho risposto, non hai chiamato."],
["\"Occorre iscriversi per partecipare\". Quale frase è certamente vera?", ["Chi non si è iscritto non partecipa", "Chi si è iscritto partecipa", "Chi non partecipa non si è iscritto", "Iscriversi basta per partecipare", "Si partecipa anche senza iscrizione"], "Iscrizione necessaria, non sufficiente."]
]);

L("successioni", [
["Quale numero continua la serie 3, 6, 12, 24, … ?", ["48", "36", "30", "42", "27"], "Ogni volta si raddoppia."],
["Quale numero continua la serie 2, 5, 10, 17, 26, … ?", ["37", "35", "36", "39", "41"], "Si aggiungono 3, 5, 7, 9, 11."],
["Quale numero continua la serie 1, 1, 2, 3, 5, 8, … ?", ["13", "11", "12", "16", "10"], "Ogni numero è la somma dei due precedenti."],
["Quale numero continua la serie 81, 27, 9, 3, … ?", ["1", "0", "{1/3}", "2", "-3"], "Si divide per 3."],
["Quale numero continua la serie 5, 8, 6, 9, 7, 10, … ?", ["8", "11", "9", "13", "12"], "Si alternano +3 e -2."],
["Quale numero continua la serie 2, 10, 4, 20, 6, 30, … ?", ["8", "40", "36", "12", "10"], "Due serie intrecciate: 2, 4, 6, 8 e 10, 20, 30."],
["Quale numero continua la serie 1, 4, 9, 16, 25, … ?", ["36", "30", "34", "49", "35"], "Sono i quadrati: 6^2."],
["Quale lettera continua la serie A, C, F, J, … ?", ["O", "M", "N", "P", "L"], "Salti di 2, 3, 4, 5 posizioni nell'alfabeto inglese."],
["Quale numero manca: 4, 12, …, 108, 324 ?", ["36", "24", "48", "72", "54"], "Si moltiplica per 3."],
["Quale numero continua la serie 100, 96, 88, 76, … ?", ["60", "64", "62", "58", "68"], "Si toglie 4, 8, 12, 16."]
]);

L("problemi", [
["Anna è più alta di Bea. Carla è più bassa di Bea. Dario è più alto di Anna. Chi è il più basso?", ["Carla", "Bea", "Anna", "Dario", "non si può stabilire"], "Dario > Anna > Bea > Carla."],
["In una gara Luca arriva prima di Marco, Nina prima di Luca e Paolo dopo Marco. Chi arriva secondo?", ["Luca", "Nina", "Marco", "Paolo", "non si può stabilire"], "Ordine: Nina, Luca, Marco, Paolo."],
["Se oggi è mercoledì, che giorno sarà tra 100 giorni?", ["venerdì", "giovedì", "mercoledì", "sabato", "martedì"], "100 = 14 settimane + 2 giorni."],
["In un cassetto ci sono calzini neri e bianchi alla rinfusa. Quanti ne devo prendere al buio per avere di sicuro un paio dello stesso colore?", ["3", "2", "4", "5", "6"], "Con 3 calzini e 2 colori, due hanno lo stesso colore."],
["Un mattone pesa 1 kg più mezzo mattone. Quanto pesa un mattone?", ["2 kg", "1,5 kg", "1 kg", "3 kg", "2,5 kg"], "m = 1 + {m/2} → m = 2."],
["Una penna e una gomma costano 1,10 €. La penna costa 1 € più della gomma. Quanto costa la gomma?", ["5 centesimi", "10 centesimi", "15 centesimi", "1 centesimo", "55 centesimi"], "g + (g + 1) = 1,10 → g = 0,05."],
["5 macchine fanno 5 pezzi in 5 minuti. In quanto tempo 100 macchine fanno 100 pezzi?", ["5 minuti", "100 minuti", "20 minuti", "1 minuto", "25 minuti"], "Ogni macchina fa un pezzo in 5 minuti."],
["Ninfee in uno stagno raddoppiano ogni giorno e lo coprono tutto in 30 giorni. Quando coprono metà stagno?", ["il 29° giorno", "il 15° giorno", "il 20° giorno", "il 28° giorno", "il 16° giorno"], "Il giorno prima di coprirlo tutto."],
["Sei persone si stringono tutte la mano, una volta per coppia. Quante strette di mano?", ["15", "30", "12", "36", "18"], "{6·5/2} = 15."],
["Un padre ha 4 figli maschi e ognuno di loro ha una sorella. Quanti figli ha come minimo?", ["5", "8", "4", "6", "7"], "La stessa sorella vale per tutti."],
["Con le cifre 1, 2, 3 usate una volta ciascuna, quanti numeri di tre cifre si formano?", ["6", "3", "9", "27", "8"], "3 · 2 · 1."],
["Una lumaca sale un muro di 10 m: di giorno fa +3 m, di notte scivola di -2 m. In quale giorno arriva in cima?", ["l'8°", "il 10°", "il 9°", "il 7°", "l'11°"], "Dopo 7 giorni è a 7 m; l'ottavo giorno sale a 10."]
]);

L("verita", [
["Aldo dice: \"Bruno mente\". Bruno dice: \"Carlo mente\". Carlo dice: \"Aldo e Bruno mentono\". Uno dice sempre il vero, gli altri mentono sempre. Chi è sincero?", ["Bruno", "Aldo", "Carlo", "nessuno", "non si può stabilire"], "Se Bruno è sincero, Carlo mente (vero, perché Bruno non mente) e Aldo mente. Funziona solo così."],
["Tre scatole: una contiene il premio. Rossa: \"è qui\". Verde: \"non è qui\". Blu: \"non è nella rossa\". Solo una scritta è vera. Dov'è il premio?", ["nella verde", "nella rossa", "nella blu", "in nessuna", "non si può stabilire"], "Con il premio nella verde: rossa falsa, verde falsa, blu vera. Una sola vera."],
["Su un'isola i cavalieri dicono il vero e i furfanti mentono. A dice: \"Siamo entrambi furfanti\". Allora:", ["A è furfante e B è cavaliere", "sono entrambi furfanti", "sono entrambi cavalieri", "A è cavaliere e B furfante", "non si può stabilire"], "Un cavaliere non può dirlo. A mente, quindi non sono entrambi furfanti: B è cavaliere."],
["Tra Ugo, Ivo ed Elia uno solo ha rotto il vaso. Ugo: \"È stato Ivo\". Ivo: \"Non sono stato io\". Elia: \"Non sono stato io\". Uno solo dice la verità. Chi è stato?", ["Elia", "Ugo", "Ivo", "tutti e tre", "non si può stabilire"], "Se è Elia: Ugo falso, Ivo vero, Elia falso."],
["Una persona dice: \"Tutti mentono sempre\". Che cosa si può concludere?", ["La frase è falsa: qualcuno, almeno a volte, dice il vero", "La frase è vera", "Quella persona dice sempre il vero", "Nessuno dice mai il vero", "Le bugie non esistono"], "Se fosse vera, mentirebbe anche chi la dice, quindi sarebbe falsa: non può essere vera."]
]);

L("relazioni", [
["Libro sta a biblioteca come quadro sta a:", ["pinacoteca", "pittore", "cornice", "pennello", "tela"], "Il luogo dove si conservano."],
["Medico sta a ospedale come insegnante sta a:", ["scuola", "lezione", "studente", "lavagna", "libro"], "La persona e il suo luogo di lavoro."],
["Termometro sta a temperatura come bilancia sta a:", ["massa", "chilogrammo", "cucina", "lunghezza", "tempo"], "Strumento e grandezza misurata (non l'unità di misura)."],
["Quale parola è l'intrusa?", ["violino", "tromba", "flauto", "clarinetto", "oboe"], "Il violino è a corde, gli altri a fiato."],
["Quale numero è l'intruso?", ["27", "16", "4", "36", "64"], "Gli altri sono quadrati perfetti."],
["Il fratello del padre di mia cugina può essere:", ["mio padre", "mio fratello", "mio nipote", "mio figlio", "mio cognato"], "Il padre di mia cugina è mio zio; suo fratello può essere mio padre."],
["Se Gino è padre di Ada e Ada è madre di Leo, Gino è per Leo:", ["il nonno", "lo zio", "il padre", "il bisnonno", "il cugino"], "Padre della madre."],
["Quale coppia ha lo stesso rapporto di \"caldo - freddo\"?", ["alto - basso", "caldo - tiepido", "neve - ghiaccio", "sole - estate", "rosso - colore"], "Sono contrari."]
]);
