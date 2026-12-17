/* Inglese: domande di allenamento scritte per l'app (non sono del CISIA).
   La prima risposta è quella giusta. */
const EN = (argomento, righe) => aggiungi("inglese", argomento, righe);
const BE = (id, titolo, testo, righe) => aggiungiBrano("inglese", id, titolo, testo, righe);

EN("tempi", [
["She …… to school every day.", ["goes", "go", "going", "is go", "gone"], "Abitudine → present simple, terza persona con -es."],
["Look! It …… .", ["is raining", "rains", "rain", "rained", "has rain"], "Sta succedendo ora → present continuous."],
["I …… to London last year.", ["went", "go", "have gone", "was go", "going"], "\"last year\" → past simple."],
["We …… here since 2020.", ["have lived", "live", "are living since", "lived", "living"], "\"since\" → present perfect."],
["…… you ever eaten sushi?", ["Have", "Did", "Do", "Are", "Were"], "\"ever\" + participio → present perfect."],
["While I …… dinner, the phone rang.", ["was cooking", "cooked", "cook", "have cooked", "am cooking"], "Azione in corso interrotta → past continuous."],
["I think it …… sunny tomorrow.", ["will be", "is being", "was", "has been", "be"], "Previsione → will."],
["When I arrived, the film …… already …… .", ["had / started", "has / started", "was / start", "did / start", "have / started"], "Azione precedente a un'altra passata → past perfect."],
["He doesn't …… coffee.", ["like", "likes", "liking", "liked", "to like"], "Dopo doesn't il verbo è base."],
["What …… you doing at 8 p.m. yesterday?", ["were", "are", "did", "was", "have"], "Past continuous con you → were."],
["They …… their homework yet.", ["haven't finished", "didn't finished", "don't finished", "aren't finish", "hasn't finished"], "\"yet\" → present perfect negativo."],
["Water …… at 100 degrees Celsius.", ["boils", "is boiling", "boil", "boiled", "will boiling"], "Verità generale → present simple."]
]);

EN("condizionali", [
["If it rains, we …… at home.", ["will stay", "would stay", "stayed", "stay would", "had stayed"], "Primo condizionale: if + present, will."],
["If I …… rich, I would travel the world.", ["were", "am", "will be", "would be", "have been"], "Secondo condizionale: if + past."],
["If she had studied, she …… the exam.", ["would have passed", "will pass", "passed", "would pass had", "has passed"], "Terzo condizionale."],
["You will miss the bus …… you hurry up.", ["unless", "if", "because", "although", "since"], "unless = se non."],
["I'll call you when I …… home.", ["get", "will get", "would get", "got", "getting"], "Dopo when non si usa will."]
]);

EN("modali", [
["You …… smoke here: it's forbidden.", ["mustn't", "don't have to", "needn't", "might not", "couldn't have"], "mustn't = divieto."],
["It's Sunday: I …… get up early.", ["don't have to", "mustn't", "can't", "shouldn't to", "haven't"], "don't have to = non è necessario."],
["You look tired. You …… go to bed.", ["should", "may to", "would", "can't", "ought"], "Consiglio."],
["…… you help me, please?", ["Could", "Must", "Should", "May not", "Need"], "Richiesta gentile."],
["When I was five, I …… swim.", ["couldn't", "can't", "mustn't", "don't can", "may not to"], "Passato di can."],
["She isn't answering. She …… be asleep.", ["might", "should to", "would to", "can to", "has"], "Possibilità."]
]);

EN("parole", [
["There isn't …… milk in the fridge.", ["any", "some", "many", "a", "few"], "Frase negativa → any."],
["How …… money do you need?", ["much", "many", "long", "often", "few"], "money è non numerabile."],
["How …… books have you read?", ["many", "much", "long", "far", "lot"], "books è numerabile."],
["I have lived in Rome …… three years.", ["for", "since", "from", "during", "ago"], "for + durata."],
["My birthday is …… May.", ["in", "on", "at", "to", "by"], "Con i mesi: in."],
["The meeting is …… Monday.", ["on", "in", "at", "to", "for"], "Con i giorni: on."],
["She is good …… maths.", ["at", "in to", "on", "for", "with to"], "good at."],
["I'm interested …… history.", ["in", "on", "at", "of", "for"], "interested in."],
["It depends …… the weather.", ["on", "from", "of", "by", "at"], "depend on."],
["Listen …… me.", ["to", "at", "on", "for", "—"], "listen to."],
["This is the …… film I have ever seen.", ["worst", "worse", "most bad", "baddest", "more bad"], "Superlativo di bad."],
["My car is …… than yours.", ["more expensive", "expensiver", "most expensive", "as expensive", "much expensive"], "Comparativo di aggettivo lungo."],
["She is as tall …… her brother.", ["as", "than", "like", "so", "that"], "as … as."],
["The man …… lives next door is a doctor.", ["who", "which", "whose", "whom is", "where"], "Persona soggetto → who."],
["That's the house …… I was born.", ["where", "which", "who", "whose", "when"], "Luogo → where."],
["…… it was cold, he didn't wear a coat.", ["Although", "Because", "Despite", "So", "Unless"], "Although + frase."],
["He is very …… : he never tells lies.", ["honest", "lazy", "shy", "rude", "greedy"], "honest = onesto."],
["Can I …… your pen for a minute?", ["borrow", "lend", "rent to", "give", "loan to me"], "borrow = prendere in prestito."],
["The opposite of \"cheap\" is:", ["expensive", "small", "rich", "heavy", "dear friend"], "cheap = economico."],
["I enjoy …… books.", ["reading", "to read", "read", "reads", "to reading"], "enjoy + -ing."],
["I want …… a doctor.", ["to be", "being", "be", "been", "that I am"], "want + to."],
["She asked me where I …… .", ["lived", "do live", "did I live", "am live", "living"], "Discorso indiretto: ordine normale."],
["This bridge …… in 1900.", ["was built", "built", "is building", "has built", "was build"], "Passivo al passato."],
["English …… all over the world.", ["is spoken", "speaks", "is speaking", "spoke", "is speak"], "Passivo presente."],
["Actually, I'm not hungry. \"Actually\" means:", ["in realtà", "attualmente", "certamente mai", "di recente", "all'improvviso"], "Falso amico: actually = in realtà."],
["\"Library\" means:", ["biblioteca", "libreria (negozio)", "libretto", "ufficio", "laboratorio"], "Il negozio è bookshop."],
["I'm looking forward to …… you.", ["seeing", "see", "saw", "seen", "be seen by"], "look forward to + -ing."],
["Would you like …… tea?", ["some", "any of", "a", "many", "few"], "Nelle offerte si usa some."]
]);

BE("park", "A new park",
"Last spring the city opened a new park where an old car factory used to be. At first many residents were doubtful: they thought the area was too far from the centre and that nobody would go there. A year later, however, the park is crowded almost every weekend. Families come for the playground, students sit on the grass with their books and a small market is held on Saturdays. The only complaint is about transport: there is just one bus, and it stops running at eight in the evening.",
[
["What was there before the park?", ["A car factory", "A market", "A school", "A bus station", "A playground"], "\"where an old car factory used to be\"."],
["At first, many residents:", ["had doubts about it", "were very excited", "wanted a factory", "visited it every day", "asked for a market"], "doubtful = dubbiosi."],
["The market takes place:", ["on Saturdays", "every day", "on Sundays", "in spring only", "in the evening"], "Penultima frase."],
["What is the problem?", ["Public transport", "The playground", "Too many books", "The grass", "The price"], "Un solo autobus."],
["The bus:", ["does not run late in the evening", "runs all night", "starts at eight", "stops in the factory", "is free"], "Smette alle 20."]
]);

BE("job", "A first job",
"Sara started her first job in a bookshop three months ago. She had expected to spend her days reading, but she soon found out that the work is quite different: she unpacks boxes, organises the shelves and answers a lot of questions. Some customers remember only the colour of a cover and hope she can find the book. She admits that she was nervous at the beginning, but her colleagues helped her a lot. Now she would like to organise a reading club for teenagers, although her manager has not decided yet.",
[
["How long has Sara worked at the bookshop?", ["For three months", "For three years", "Since last week", "For a year", "Since she was a teenager"], "\"three months ago\"."],
["The job turned out to be:", ["different from what she expected", "exactly as she imagined", "mostly reading", "very boring for everyone", "done at home"], "\"quite different\"."],
["Some customers:", ["only remember what the cover looks like", "never ask questions", "read in the shop all day", "unpack boxes", "want to work there"], "Ricordano solo il colore."],
["At the beginning Sara felt:", ["nervous", "angry", "bored", "proud", "relaxed"], "Lo ammette lei."],
["The reading club:", ["is still only an idea", "has already started", "was refused", "is for adults only", "is run by a colleague"], "Il responsabile non ha deciso."]
]);

BE("sleep", "Phones and sleep",
"Many people take their phones to bed. They check messages \"just for a minute\" and an hour later they are still scrolling. Doctors say that the problem is not only the light of the screen: news, games and chats keep the brain active when it should be slowing down. Some simple habits can help. You can leave the phone in another room, use an ordinary alarm clock and read a few pages of a book instead. The first nights may feel strange, but most people who try it say they fall asleep sooner.",
[
["The text is mainly about:", ["how phones can disturb sleep", "how to buy an alarm clock", "why books are expensive", "the best mobile games", "doctors' working hours"], "Tema generale."],
["According to doctors, the problem is:", ["not just the screen light", "only the screen light", "the alarm clock", "reading books", "sleeping too early"], "\"not only\"."],
["Which habit is suggested?", ["Leaving the phone in another room", "Buying a bigger screen", "Playing a quiet game", "Reading messages in bed", "Turning the light on"], "Testo."],
["At first the new habits:", ["may seem unusual", "are very easy", "never work", "make people ill", "are expensive"], "\"may feel strange\"."],
["\"Fall asleep sooner\" means:", ["start sleeping earlier", "wake up earlier", "sleep less", "dream more", "go out soon"], "sooner = prima."]
]);

BE("travel", "Travelling by train",
"Tom used to fly whenever he had to visit his parents, who live about five hundred kilometres away. Last year he decided to take the train instead. The journey takes two hours longer than the flight itself, but the station is ten minutes from his flat, while the airport is more than an hour away. He can work on the way, and he does not have to queue for security checks. Tickets are cheap if he books early; if he waits until the last moment, they can cost twice as much.",
[
["Why did Tom travel?", ["To visit his parents", "For a holiday abroad", "To go to university", "To work at the airport", "To buy a flat"], "Prima frase."],
["Compared with the flight itself, the train journey is:", ["two hours longer", "two hours shorter", "the same", "ten minutes longer", "an hour shorter"], "Testo."],
["Which place is closer to his home?", ["The station", "The airport", "His parents' house", "His office", "The security check"], "Dieci minuti."],
["On the train Tom can:", ["work", "cook", "drive", "queue", "fly"], "\"He can work on the way\"."],
["Last-minute tickets:", ["may be twice as expensive", "are cheaper", "are free", "are never available", "cost the same"], "Ultima frase."]
]);

BE("garden", "The community garden",
"Behind a block of flats in Manchester there is a small garden that anyone in the street can use. It began when an elderly neighbour asked for help with her roses. Soon other people arrived with seeds and tools. Today they grow tomatoes, beans and herbs, and share what they collect. Nobody is paid, and there is no leader: decisions are made during a short meeting on the first Sunday of the month. Children seem to enjoy it most, especially when it is time to water the plants.",
[
["How did the garden begin?", ["A neighbour needed help with her flowers", "The council built it", "A shop sold seeds", "Children asked for it", "A leader organised it"], "Seconda frase."],
["What do they do with the vegetables?", ["They share them", "They sell them", "They throw them away", "They give them to a shop", "They keep them all for the old lady"], "Testo."],
["Who makes decisions?", ["The people, at a monthly meeting", "A paid manager", "The elderly neighbour alone", "The children", "The city"], "Nessun capo."],
["When is the meeting?", ["On the first Sunday of the month", "Every Sunday", "Every Saturday", "Once a year", "On Monday evenings"], "Testo."],
["\"Elderly\" means:", ["old", "young", "new", "busy", "angry"], "elderly = anziano."]
]);

BE("sport", "Running together",
"Every Tuesday evening a group of runners meets outside the public library. Some of them are training for a marathon, others have never run more than two kilometres. The rule is simple: nobody is left behind. Faster runners go ahead and then turn back to join the slower ones. Mark, who started the group, says he wanted something free and friendly. He used to give up running every winter, but now he goes even when it is raining, because he knows that someone is waiting for him.",
[
["Where does the group meet?", ["Outside the library", "In a gym", "At the stadium", "In a park café", "At Mark's house"], "Prima frase."],
["The runners are:", ["at very different levels", "all professionals", "all beginners", "all students", "all training for a marathon"], "Testo."],
["What happens to slower runners?", ["Faster ones come back to them", "They are left behind", "They must stop", "They pay more", "They run on another day"], "\"turn back\"."],
["How much does it cost?", ["Nothing", "A monthly fee", "Two pounds", "It depends on the distance", "The text says it is expensive"], "\"free\"."],
["Why does Mark now run in winter?", ["Because others expect him", "Because it never rains", "Because he is paid", "Because a doctor told him", "Because the library is warm"], "Ultima frase."]
]);
