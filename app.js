const appElement = document.querySelector("#app");

const APP_VERSION = "3.0.0";
const STORAGE_KEY = "ucraino-progress-v2";
const EMBEDDED_COURSE = {"schemaVersion":3,"id":"ukrainian-a1","title":"Ucraino dalle fondamenta","subtitle":"Capire, usare, ricordare","language":"uk","interfaceLanguage":"it","version":"3.0.0","units":[{"id":"unit-01","number":1,"title":"Decifrare il cirillico","description":"Impara a leggere per logica, non per memoria cieca.","lessons":["alphabet-01","alphabet-02","alphabet-03","alphabet-04"]},{"id":"unit-02","number":2,"title":"Salutare e cavarsela","description":"Saluti, cortesia e primi scambi realmente utilizzabili.","lessons":["greetings-01","greetings-02","courtesy-01","dialogue-01"]},{"id":"unit-03","number":3,"title":"Presentarsi","description":"Pronomi, nome, provenienza e primo incontro completo.","lessons":["pronouns-01","name-01","origin-01","encounter-01"]},{"id":"unit-04","number":4,"title":"Numeri e vita quotidiana","description":"Prossima espansione del corso.","lessons":[]}]};
const EMBEDDED_LESSONS = {"schemaVersion":3,"version":"3.0.0","lessons":[{"id":"alphabet-01","unitId":"unit-01","order":1,"title":"Le lettere che già conosci","subtitle":"А, К, М, О e Т","icon":"А","xp":20,"requires":[],"steps":[{"type":"intro","kicker":"Lezione 1","title":"Non parti da zero","text":"L’alfabeto ucraino è cirillico, ma alcune lettere hanno forma e suono già familiari. Oggi conquistiamo А, К, М, О e Т.","exampleTitle":"Obiettivo","exampleText":"Riconoscerle dentro parole vere, non come simboli isolati.","petalyk":"guide"},{"type":"letter","kicker":"Lettera familiare","title":"А si legge A","letter":"А","text":"Qui non c’è nessuna trappola: forma e suono sono familiari.","exampleTitle":"мама","exampleText":"mama — mamma","speak":"мама","petalyk":"guide"},{"type":"quiz","kicker":"Controllo rapido","question":"Quale suono rappresenta la lettera ucraina А?","options":["A","R","V"],"correctIndex":0,"explanation":"А corrisponde al nostro suono A."},{"type":"letter","kicker":"Blocco familiare","title":"К, М, О e Т","letter":"КОМТ","text":"Anche queste mantengono valori intuitivi: K, M, O e T.","exampleTitle":"томат","exampleText":"tomat — pomodoro","speak":"томат","petalyk":"guide"},{"type":"quiz","kicker":"Leggi, non indovinare","question":"Come leggeresti «томат»?","options":["tomat","romar","vomat"],"correctIndex":0,"explanation":"Т = T, О = O, М = M, А = A. Il risultato è tomat."},{"type":"builder","kicker":"Costruzione","question":"Componi la parola «mamma».","tokens":["ма","ма"],"answer":["ма","ма"],"separator":"","explanation":"мама è costruita con due blocchi identici: ма + ма.","speak":"мама"},{"type":"summary","kicker":"Debrief","title":"Cinque lettere conquistate","text":"Le hai già viste funzionare dentro parole. È così che devono restare in testa.","items":["А = A","К = K","М = M","О = O","Т = T"],"petalyk":"happy"}]},{"id":"alphabet-02","unitId":"unit-01","order":2,"title":"Le lettere-trappola","subtitle":"В, Н, Р e С","icon":"В","xp":25,"requires":["alphabet-01"],"steps":[{"type":"intro","kicker":"Lezione 2","title":"Adesso arrivano gli inganni","text":"Queste lettere sembrano latine, ma producono un suono diverso da quello che l’occhio italiano si aspetta.","exampleTitle":"Regola operativa","exampleText":"Guarda la forma, poi costringiti a pronunciare il valore ucraino.","petalyk":"guide"},{"type":"letter","kicker":"Prima trappola","title":"В si legge V","letter":"В","text":"La forma ricorda una B latina, ma il suono è V.","exampleTitle":"вата","exampleText":"vata — ovatta","speak":"вата","petalyk":"guide"},{"type":"quiz","kicker":"Occhio alla forma","question":"Quale suono produce В?","options":["B","V","F"],"correctIndex":1,"explanation":"В ucraina corrisponde al suono V."},{"type":"letter","kicker":"Tre trappole insieme","title":"Н, Р e С","letter":"НРС","text":"Н vale N, Р vale R, С vale S. L’aspetto è familiare; il valore va ricalibrato.","exampleTitle":"сон","exampleText":"son — sonno / sogno","speak":"сон","petalyk":"guide"},{"type":"quiz","kicker":"Decodifica","question":"Come leggeresti «сон»?","options":["son","coh","sop"],"correctIndex":0,"explanation":"С = S, О = O, Н = N: son."},{"type":"builder","kicker":"Costruzione","question":"Componi «рана» — ferita.","tokens":["ра","на"],"answer":["ра","на"],"separator":"","explanation":"Р vale R e Н vale N. ра + на forma рана.","speak":"рана"},{"type":"quiz","kicker":"Colpo finale","question":"Quale associazione è corretta?","options":["Р = P","Н = H","С = S"],"correctIndex":2,"explanation":"С si legge S. Р vale R e Н vale N."},{"type":"summary","kicker":"Debrief","title":"Quattro trappole disinnescate","text":"Ora l’occhio può smettere di comandare. Sei tu a decidere il suono.","items":["В = V","Н = N","Р = R","С = S"],"petalyk":"happy"}]},{"id":"alphabet-03","unitId":"unit-01","order":3,"title":"Nuove lettere utili","subtitle":"Б, Д, Л, П, У, Ф ed Е","icon":"Б","xp":30,"requires":["alphabet-02"],"steps":[{"type":"intro","kicker":"Lezione 3","title":"Allarghiamo il campo","text":"Queste lettere ci permettono di leggere parole brevi e frequenti senza completare ancora tutto l’alfabeto.","exampleTitle":"Pacchetto","exampleText":"Б B · Д D · Л L · П P · У U · Ф F · Е E","petalyk":"guide"},{"type":"letter","kicker":"Coppia forte","title":"Б e П","letter":"БП","text":"Б vale B. П vale P. La differenza è netta e stabile.","exampleTitle":"банк · план","exampleText":"bank — banca · plan — piano","speak":"банк. план.","petalyk":"guide"},{"type":"quiz","kicker":"Riconoscimento","question":"Quale lettera ucraina rappresenta P?","options":["Б","П","Р"],"correctIndex":1,"explanation":"П vale P. Р, che sembra una P latina, vale invece R."},{"type":"letter","kicker":"Altre cinque","title":"Д, Л, У, Ф ed Е","letter":"ДЛУФЕ","text":"I valori di base sono D, L, U, F ed E. Alcuni suoni cambieranno leggermente nel parlato, ma per ora la mappa è sufficiente.","exampleTitle":"фото","exampleText":"foto — fotografia","speak":"фото","petalyk":"guide"},{"type":"quiz","kicker":"Lettura","question":"Come leggeresti «фото»?","options":["voto","foto","poto"],"correctIndex":1,"explanation":"Ф vale F; О e Т sono già note. Quindi foto."},{"type":"typing","kicker":"Scrittura attiva","question":"Scrivi in cirillico «tut» — qui.","acceptedAnswers":["тут"],"explanation":"La parola è тут: Т + У + Т.","placeholder":"Es. тут","speak":"тут"},{"type":"summary","kicker":"Debrief","title":"Il repertorio cresce","text":"Ora puoi affrontare molte più parole senza procedere lettera per lettera come un automa.","items":["Б = B","Д = D","Л = L","П = P","У = U","Ф = F","Е = E"],"petalyk":"happy"}]},{"id":"alphabet-04","unitId":"unit-01","order":4,"title":"La famiglia della I","subtitle":"І, И, Ї e Й","icon":"Ї","xp":35,"requires":["alphabet-03"],"steps":[{"type":"intro","kicker":"Lezione 4","title":"Quattro segni, quattro lavori","text":"І, И, Ї e Й non sono varianti decorative. Cambiano davvero il modo in cui una parola suona.","exampleTitle":"Mappa iniziale","exampleText":"І = i · И = vocale più corta e centrale · Ї = yi · Й = semivocale y","petalyk":"guide"},{"type":"letter","kicker":"Suono chiaro","title":"І si legge I","letter":"І","text":"È la I più diretta e riconoscibile.","exampleTitle":"кіт","exampleText":"kit — gatto","speak":"кіт","petalyk":"guide"},{"type":"letter","kicker":"Suono particolare","title":"И non è І","letter":"И","text":"И è una vocale più corta e centrale. Nelle traslitterazioni viene spesso resa con y; non coincide perfettamente con una vocale italiana.","exampleTitle":"мир","exampleText":"myr — pace","speak":"мир","petalyk":"sage"},{"type":"quiz","kicker":"Distinzione","question":"Quale lettera trovi nella parola «кіт»?","options":["И","І","Ї"],"correctIndex":1,"explanation":"кіт contiene І, la I chiara."},{"type":"letter","kicker":"Segni in movimento","title":"Ї e Й","letter":"ЇЙ","text":"Ї inizia con un suono simile a yi. Й è una semivocale, vicina alla y inglese di yes.","exampleTitle":"її · йод","exampleText":"yiyi — di lei · yod — iodio","speak":"її. йод.","petalyk":"guide"},{"type":"quiz","kicker":"Lettura rapida","question":"Quale parola significa «sì»?","options":["так","ні","тут"],"correctIndex":0,"explanation":"так significa sì. ні significa no; тут significa qui."},{"type":"builder","kicker":"Costruzione","question":"Componi «no» in ucraino.","tokens":["н","і"],"answer":["н","і"],"separator":"","explanation":"Н vale N e І vale I: ні.","speak":"ні"},{"type":"summary","kicker":"Unità completata","title":"Ora stai davvero leggendo","text":"Non conosci ancora ogni lettera, ma hai già una rete sufficiente per decodificare parole e affrontare frasi brevi.","items":["так = sì","ні = no","тут = qui","кіт = gatto","фото = fotografia"],"petalyk":"happy"}]},{"id":"greetings-01","unitId":"unit-02","order":1,"title":"Salutare bene","subtitle":"Привіт e Добрий день","icon":"П","xp":30,"requires":["alphabet-04"],"steps":[{"type":"intro","kicker":"Lezione 5","title":"Due saluti, due distanze","text":"Non serve imparare dieci formule. Ti bastano un saluto informale e uno neutro o formale.","exampleTitle":"Scelta","exampleText":"Привіт con amici. Добрий день con sconosciuti, clienti o situazioni neutrali.","petalyk":"guide"},{"type":"phrase","kicker":"Informale","title":"Привіт!","phrase":"Привіт","transliteration":"pryvit","meaning":"Ciao","text":"Usalo con amici, coetanei e persone con cui hai confidenza.","speak":"Привіт","petalyk":"guide"},{"type":"phrase","kicker":"Neutro e cortese","title":"Добрий день!","phrase":"Добрий день","transliteration":"dobryi den","meaning":"Buongiorno / salve","text":"È una scelta sicura con uno sconosciuto o in un contesto professionale.","speak":"Добрий день","petalyk":"guide"},{"type":"quiz","kicker":"Contesto","question":"Entri in un negozio e non conosci la persona al banco. Cosa dici?","options":["Привіт!","Добрий день!","Бувай!"],"correctIndex":1,"explanation":"Добрий день è il saluto più sicuro e cortese in questa situazione."},{"type":"typing","kicker":"Scrittura attiva","question":"Scrivi il saluto informale «ciao».","acceptedAnswers":["привіт"],"explanation":"La forma è Привіт.","placeholder":"Привіт","speak":"Привіт"},{"type":"dialogue","kicker":"Micro-dialogo","title":"Primo contatto","lines":[{"speaker":"A","text":"Добрий день!"},{"speaker":"B","text":"Добрий день!"}],"text":"In un incontro neutro, rispondere ripetendo il saluto è perfettamente naturale.","petalyk":"guide","speak":"Добрий день! Добрий день!"},{"type":"summary","kicker":"Debrief","title":"Sai aprire una conversazione","text":"La scelta dipende dal rapporto, non da una traduzione meccanica.","items":["Привіт = informale","Добрий день = neutro o formale"],"petalyk":"happy"}]},{"id":"greetings-02","unitId":"unit-02","order":2,"title":"Mattina, sera e congedo","subtitle":"Saluti nel tempo","icon":"Д","xp":30,"requires":["greetings-01"],"steps":[{"type":"intro","kicker":"Lezione 6","title":"Il momento cambia la formula","text":"Aggiungiamo mattina, sera e due modi di congedarsi.","exampleTitle":"Quattro strumenti","exampleText":"Доброго ранку · Добрий вечір · До побачення · Бувай","petalyk":"guide"},{"type":"phrase","kicker":"Mattina","title":"Доброго ранку!","phrase":"Доброго ранку","transliteration":"dobroho ranku","meaning":"Buongiorno, al mattino","text":"È la formula specifica per il mattino.","speak":"Доброго ранку","petalyk":"guide"},{"type":"phrase","kicker":"Sera","title":"Добрий вечір!","phrase":"Добрий вечір","transliteration":"dobryi vechir","meaning":"Buonasera","text":"Usalo quando incontri qualcuno la sera.","speak":"Добрий вечір","petalyk":"guide"},{"type":"phrase","kicker":"Congedo cortese","title":"До побачення!","phrase":"До побачення","transliteration":"do pobachennia","meaning":"Arrivederci","text":"È adatto a situazioni neutrali o formali.","speak":"До побачення","petalyk":"guide"},{"type":"quiz","kicker":"Scelta","question":"Quale formula useresti per congedarti da un cliente?","options":["Бувай!","До побачення!","Привіт!"],"correctIndex":1,"explanation":"До побачення è il congedo cortese. Бувай è più informale."},{"type":"builder","kicker":"Ordine delle parole","question":"Costruisci «buonasera».","tokens":["вечір","Добрий"],"answer":["Добрий","вечір"],"separator":" ","explanation":"L’aggettivo precede il nome: Добрий вечір.","speak":"Добрий вечір"},{"type":"phrase","kicker":"Congedo informale","title":"Бувай!","phrase":"Бувай","transliteration":"buvai","meaning":"Ciao / stammi bene","text":"Usalo con una persona con cui hai confidenza.","speak":"Бувай","petalyk":"guide"},{"type":"summary","kicker":"Debrief","title":"Sai entrare e uscire","text":"Un saluto ben scelto stabilisce subito la distanza corretta.","items":["Доброго ранку = buongiorno al mattino","Добрий вечір = buonasera","До побачення = arrivederci","Бувай = ciao informale"],"petalyk":"happy"}]},{"id":"courtesy-01","unitId":"unit-02","order":3,"title":"Cortesia essenziale","subtitle":"Grazie, prego e scusi","icon":"Дя","xp":35,"requires":["greetings-02"],"steps":[{"type":"intro","kicker":"Lezione 7","title":"Poche parole, molto controllo","text":"Queste formule ti permettono di gestire uno scambio anche quando il resto della frase ti sfugge.","exampleTitle":"Kit minimo","exampleText":"Дякую · Будь ласка · Вибачте · Так · Ні","petalyk":"guide"},{"type":"phrase","kicker":"Ringraziare","title":"Дякую!","phrase":"Дякую","transliteration":"diakuiu","meaning":"Grazie","text":"Va bene in contesti informali e formali.","speak":"Дякую","petalyk":"guide"},{"type":"phrase","kicker":"Due funzioni","title":"Будь ласка","phrase":"Будь ласка","transliteration":"bud laska","meaning":"Per favore / prego","text":"Può introdurre una richiesta oppure rispondere a un ringraziamento.","speak":"Будь ласка","petalyk":"guide"},{"type":"quiz","kicker":"Funzione","question":"Quale espressione può significare sia «per favore» sia «prego»?","options":["Дякую","Будь ласка","Вибачте"],"correctIndex":1,"explanation":"Будь ласка copre entrambe le funzioni, in base al contesto."},{"type":"phrase","kicker":"Richiamare l’attenzione","title":"Вибачте","phrase":"Вибачте","transliteration":"vybachte","meaning":"Scusi / mi dispiace","text":"È una forma cortese utile per chiedere attenzione o scusarsi.","speak":"Вибачте","petalyk":"guide"},{"type":"builder","kicker":"Risposta naturale","question":"Dopo «Дякую», componi «prego».","tokens":["ласка","Будь"],"answer":["Будь","ласка"],"separator":" ","explanation":"La risposta completa è Будь ласка.","speak":"Будь ласка"},{"type":"quiz","kicker":"Sì o no","question":"Quale parola significa «no»?","options":["Так","Ні","Тут"],"correctIndex":1,"explanation":"Ні significa no. Так significa sì."},{"type":"summary","kicker":"Debrief","title":"Hai un kit di sopravvivenza","text":"Con queste formule puoi essere cortese anche con un vocabolario ancora piccolo.","items":["Дякую = grazie","Будь ласка = per favore / prego","Вибачте = scusi","Так = sì","Ні = no"],"petalyk":"happy"}]},{"id":"dialogue-01","unitId":"unit-02","order":4,"title":"Primo scambio completo","subtitle":"Mettere insieme i saluti","icon":"☰","xp":40,"requires":["courtesy-01"],"steps":[{"type":"intro","kicker":"Lezione 8","title":"Adesso le formule devono collaborare","text":"Non studiamo nuove parole. Usiamo quelle note dentro una sequenza credibile.","exampleTitle":"Scenario","exampleText":"Entri, saluti, ricevi qualcosa, ringrazi e ti congedi.","petalyk":"guide"},{"type":"dialogue","kicker":"Scenario","title":"In un piccolo negozio","lines":[{"speaker":"Tu","text":"Добрий день!"},{"speaker":"Negoziante","text":"Добрий день!"},{"speaker":"Tu","text":"Дякую."},{"speaker":"Negoziante","text":"Будь ласка."}],"text":"La conversazione è breve, ma ogni formula ha una funzione precisa.","petalyk":"guide","speak":"Добрий день. Добрий день. Дякую. Будь ласка."},{"type":"quiz","kicker":"Sequenza","question":"Il negoziante ti consegna ciò che hai chiesto. Cosa dici?","options":["Дякую","Привіт","Ні"],"correctIndex":0,"explanation":"Дякую è la risposta naturale quando ricevi qualcosa."},{"type":"builder","kicker":"Congedo","question":"Componi il congedo cortese.","tokens":["побачення","До"],"answer":["До","побачення"],"separator":" ","explanation":"La formula è До побачення.","speak":"До побачення"},{"type":"quiz","kicker":"Registro","question":"Quale sequenza è più adatta con uno sconosciuto?","options":["Привіт → Бувай","Добрий день → До побачення","Бувай → Привіт"],"correctIndex":1,"explanation":"Добрий день e До побачення mantengono un registro neutro e cortese."},{"type":"typing","kicker":"Chiusura","question":"Scrivi «grazie» in ucraino.","acceptedAnswers":["дякую"],"explanation":"La forma è Дякую.","placeholder":"Дякую","speak":"Дякую"},{"type":"summary","kicker":"Unità completata","title":"Ora sai gestire un incontro breve","text":"Non hai recitato una lista: hai attraversato una situazione dall’inizio alla fine.","items":["Saluto","Cortesia","Ringraziamento","Congedo"],"petalyk":"happy"}]},{"id":"pronouns-01","unitId":"unit-03","order":1,"title":"Chi sta parlando?","subtitle":"I pronomi personali","icon":"Я","xp":35,"requires":["dialogue-01"],"steps":[{"type":"intro","kicker":"Lezione 9","title":"Sette forme per orientarti","text":"I pronomi ti dicono chi compie l’azione. Per ora ci basta riconoscerli nella forma base.","exampleTitle":"Mappa","exampleText":"я · ти · він · вона · ми · ви · вони","petalyk":"guide"},{"type":"phrase","kicker":"Singolare","title":"я · ти","phrase":"я · ти","transliteration":"ya · ty","meaning":"io · tu","text":"ти è informale e singolare.","speak":"я · ти","petalyk":"guide"},{"type":"phrase","kicker":"Terza persona","title":"він · вона","phrase":"він · вона","transliteration":"vin · vona","meaning":"lui · lei","text":"він indica lui; вона indica lei.","speak":"він · вона","petalyk":"guide"},{"type":"phrase","kicker":"Plurale e cortesia","title":"ми · ви · вони","phrase":"ми · ви · вони","transliteration":"my · vy · vony","meaning":"noi · voi/Lei · loro","text":"ви vale voi, ma serve anche per rivolgersi cortesemente a una sola persona.","speak":"ми · ви · вони","petalyk":"guide"},{"type":"quiz","kicker":"Riconoscimento","question":"Quale pronome significa «noi»?","options":["ви","ми","вони"],"correctIndex":1,"explanation":"ми significa noi."},{"type":"quiz","kicker":"Registro","question":"Quale pronome useresti con una persona sconosciuta per mantenere cortesia?","options":["ти","ви","він"],"correctIndex":1,"explanation":"ви è la forma cortese; ти è informale."},{"type":"typing","kicker":"Scrittura attiva","question":"Scrivi «io» in ucraino.","acceptedAnswers":["я"],"explanation":"Il pronome è я.","placeholder":"я","speak":"я"},{"type":"summary","kicker":"Debrief","title":"Sai identificare le persone","text":"Non devi ancora declinare i pronomi. Prima li rendiamo immediatamente riconoscibili.","items":["я = io","ти = tu informale","він = lui","вона = lei","ми = noi","ви = voi / Lei cortese","вони = loro"],"petalyk":"happy"}]},{"id":"name-01","unitId":"unit-03","order":2,"title":"Dire il proprio nome","subtitle":"Мене звати…","icon":"Ме","xp":40,"requires":["pronouns-01"],"steps":[{"type":"intro","kicker":"Lezione 10","title":"Il tuo primo dato personale","text":"Per presentarti useremo una costruzione fissa e molto utile.","exampleTitle":"Struttura","exampleText":"Мене звати + nome","petalyk":"guide"},{"type":"phrase","kicker":"Presentazione","title":"Мене звати Клементе.","phrase":"Мене звати Клементе","transliteration":"mene zvaty Klemente","meaning":"Mi chiamo Clemente","text":"Letteralmente la costruzione è diversa dall’italiano, ma conviene impararla come blocco unico.","speak":"Мене звати Клементе","petalyk":"guide"},{"type":"phrase","kicker":"Domanda informale","title":"Як тебе звати?","phrase":"Як тебе звати","transliteration":"yak tebe zvaty","meaning":"Come ti chiami?","text":"Usala con una persona a cui dai del tu.","speak":"Як тебе звати","petalyk":"guide"},{"type":"phrase","kicker":"Domanda cortese","title":"Як вас звати?","phrase":"Як вас звати","transliteration":"yak vas zvaty","meaning":"Come si chiama? / Come vi chiamate?","text":"вас mantiene il registro cortese o plurale.","speak":"Як вас звати","petalyk":"guide"},{"type":"quiz","kicker":"Contesto","question":"Quale domanda useresti con uno sconosciuto?","options":["Як тебе звати?","Як вас звати?","Мене звати?"],"correctIndex":1,"explanation":"Як вас звати? usa la forma cortese."},{"type":"builder","kicker":"Presentazione","question":"Componi «Mi chiamo Clemente».","tokens":["Клементе","Мене","звати"],"answer":["Мене","звати","Клементе"],"separator":" ","explanation":"La struttura è Мене звати + nome.","speak":"Мене звати Клементе"},{"type":"typing","kicker":"Blocco utile","question":"Completa: Мене ___ Клементе.","acceptedAnswers":["звати"],"explanation":"La parola mancante è звати.","placeholder":"звати","speak":"звати"},{"type":"summary","kicker":"Debrief","title":"Ora puoi chiedere e dire un nome","text":"Hai due domande diverse per controllare il registro della conversazione.","items":["Мене звати… = mi chiamo…","Як тебе звати? = informale","Як вас звати? = cortese o plurale"],"petalyk":"happy"}]},{"id":"origin-01","unitId":"unit-03","order":3,"title":"Dire da dove vieni","subtitle":"Я з Італії","icon":"Іт","xp":45,"requires":["name-01"],"steps":[{"type":"intro","kicker":"Lezione 11","title":"Provenienza senza sovraccarico","text":"Impariamo una frase completa. La forma del nome del Paese cambia dopo з, ma per ora trattiamo l’espressione come un blocco.","exampleTitle":"Struttura","exampleText":"Я з + Paese nella forma richiesta","petalyk":"guide"},{"type":"phrase","kicker":"Provenienza","title":"Я з Італії.","phrase":"Я з Італії","transliteration":"ya z Italiyi","meaning":"Vengo dall’Italia / Sono italiano per provenienza","text":"Questa frase indica da dove vieni.","speak":"Я з Італії","petalyk":"guide"},{"type":"phrase","kicker":"Domanda informale","title":"Звідки ти?","phrase":"Звідки ти","transliteration":"zvidky ty","meaning":"Da dove vieni?","text":"È la domanda informale.","speak":"Звідки ти","petalyk":"guide"},{"type":"phrase","kicker":"Domanda cortese","title":"Звідки ви?","phrase":"Звідки ви","transliteration":"zvidky vy","meaning":"Da dove viene? / Da dove venite?","text":"Usa ви per cortesia o plurale.","speak":"Звідки ви","petalyk":"guide"},{"type":"builder","kicker":"Costruzione","question":"Componi «Vengo dall’Italia».","tokens":["Італії","Я","з"],"answer":["Я","з","Італії"],"separator":" ","explanation":"L’ordine base è Я з Італії.","speak":"Я з Італії"},{"type":"intro","kicker":"Grammatica utile","title":"Il verbo essere spesso scompare","text":"Nel presente, nelle frasi semplici di identità o descrizione, l’ucraino normalmente non usa un equivalente esplicito di «sono/è».","exampleTitle":"Esempio","exampleText":"Я студент. = Io sono studente.","petalyk":"sage"},{"type":"quiz","kicker":"Ragionamento","question":"Come diresti «Lei è una dottoressa» nella struttura base?","options":["Вона є лікарка.","Вона лікарка.","Вона з лікарка."],"correctIndex":1,"explanation":"Nella semplice identificazione al presente, la copula è normalmente omessa: Вона лікарка."},{"type":"summary","kicker":"Debrief","title":"Sai aggiungere provenienza e identità","text":"Hai imparato due strutture che non seguono parola per parola l’italiano.","items":["Я з Італії = vengo dall’Italia","Звідки ти? = informale","Звідки ви? = cortese","Я студент = io sono studente"],"petalyk":"happy"}]},{"id":"encounter-01","unitId":"unit-03","order":4,"title":"Primo incontro","subtitle":"Dialogo finale","icon":"★","xp":55,"requires":["origin-01"],"steps":[{"type":"intro","kicker":"Lezione 12","title":"Adesso niente stampelle","text":"Combiniamo saluto, nome, provenienza, registro e congedo. Questa è la prima vera scena del corso.","exampleTitle":"Missione","exampleText":"Presentarti a una persona sconosciuta senza tradurre meccanicamente ogni parola.","petalyk":"guide"},{"type":"dialogue","kicker":"Scenario","title":"Incontro a Kyiv","lines":[{"speaker":"A","text":"Добрий день!"},{"speaker":"B","text":"Добрий день!"},{"speaker":"A","text":"Як вас звати?"},{"speaker":"B","text":"Мене звати Клементе."},{"speaker":"A","text":"Звідки ви?"},{"speaker":"B","text":"Я з Італії."}],"text":"Il registro resta cortese per tutto lo scambio.","petalyk":"guide","speak":"Добрий день. Як вас звати? Мене звати Клементе. Звідки ви? Я з Італії."},{"type":"quiz","kicker":"Registro","question":"Quale domanda mantiene il tono cortese del dialogo?","options":["Як тебе звати?","Як вас звати?","Привіт?"],"correctIndex":1,"explanation":"Як вас звати? usa la forma cortese."},{"type":"builder","kicker":"Nome","question":"Componi la tua presentazione.","tokens":["звати","Мене","Клементе"],"answer":["Мене","звати","Клементе"],"separator":" ","explanation":"La struttura resta Мене звати + nome.","speak":"Мене звати Клементе"},{"type":"builder","kicker":"Provenienza","question":"Componi «Vengo dall’Italia».","tokens":["з","Італії","Я"],"answer":["Я","з","Італії"],"separator":" ","explanation":"La frase corretta è Я з Італії.","speak":"Я з Італії"},{"type":"quiz","kicker":"Grammatica","question":"Quale frase significa «Io sono studente»?","options":["Я є студент.","Я студент.","Мене студент."],"correctIndex":1,"explanation":"Nella semplice identità al presente, il verbo essere è normalmente omesso."},{"type":"typing","kicker":"Chiusura cortese","question":"Scrivi «arrivederci».","acceptedAnswers":["до побачення"],"explanation":"La formula è До побачення.","placeholder":"До побачення","speak":"До побачення"},{"type":"summary","kicker":"Percorso completato","title":"Hai sostenuto il primo incontro","text":"Questa non è una fine. È il punto in cui le frasi iniziano a diventare strumenti, non semplici risposte da quiz.","items":["Saluto cortese","Nome","Provenienza","Identità","Congedo"],"petalyk":"happy"}]}]};

const defaultProgress = {
  xp: 0,
  streak: 0,
  completedLessons: [],
  attempts: {},
  mistakes: {},
  lastStudyDate: null
};

const state = {
  course: null,
  lessons: [],
  progress: loadProgress(),
  currentLesson: null,
  currentStepIndex: 0,
  answers: [],
  selectedAnswer: null,
  checkedAnswer: false,
  builderSelection: [],
  inputAnswer: "",
  mode: "lesson"
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      ...defaultProgress,
      ...(saved || {}),
      completedLessons: Array.isArray(saved?.completedLessons)
        ? saved.completedLessons
        : [],
      attempts: saved?.attempts && typeof saved.attempts === "object"
        ? saved.attempts
        : {},
      mistakes: saved?.mistakes && typeof saved.mistakes === "object"
        ? saved.mistakes
        : {}
    };
  } catch {
    return { ...defaultProgress };
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
}

async function loadData() {
  try {
    const version = encodeURIComponent(APP_VERSION);
    const [courseResponse, lessonsResponse] = await Promise.all([
      fetch(`./data/course.json?v=${version}`, { cache: "no-store" }),
      fetch(`./data/lessons.json?v=${version}`, { cache: "no-store" })
    ]);

    if (!courseResponse.ok || !lessonsResponse.ok) {
      throw new Error("File dati non disponibili.");
    }

    const courseData = await courseResponse.json();
    const lessonsData = await lessonsResponse.json();

    const courseIsCompatible =
      courseData.schemaVersion === 3 &&
      Array.isArray(courseData.units) &&
      courseData.units.every((unit) => Array.isArray(unit.lessons));

    const lessonsAreCompatible =
      lessonsData.schemaVersion === 3 &&
      Array.isArray(lessonsData.lessons);

    if (!courseIsCompatible || !lessonsAreCompatible) {
      throw new Error("Versione dati non compatibile.");
    }

    state.course = courseData;
    state.lessons = lessonsData.lessons;
  } catch (error) {
    console.warn("Uso dei dati interni di sicurezza:", error);
    state.course = EMBEDDED_COURSE;
    state.lessons = EMBEDDED_LESSONS.lessons;
  }

  renderHome();
}

function petalyk(type = "guide", size = "md", extraClass = "") {
  return `
    <span class="petalyk-wrap ${size} ${extraClass}" aria-hidden="true">
      <span class="petalyk ${type}">
        <i class="petal p1"></i><i class="petal p2"></i>
        <i class="petal p3"></i><i class="petal p4"></i>
        <i class="petal p5"></i><i class="petal p6"></i>
        <i class="petal p7"></i><i class="petal p8"></i>
        <i class="petalyk-core">
          <b class="eye left"></b>
          <b class="eye right"></b>
          <b class="mouth"></b>
        </i>
        <i class="leg left"></i>
        <i class="leg right"></i>
      </span>
    </span>
  `;
}

function isLessonUnlocked(lesson) {
  const requirements = Array.isArray(lesson.requires) ? lesson.requires : [];
  return requirements.every((id) =>
    state.progress.completedLessons.includes(id)
  );
}

function isUnitComplete(unit) {
  if (!unit.lessons.length) return false;
  return unit.lessons.every((id) =>
    state.progress.completedLessons.includes(id)
  );
}

function isUnitLocked(unit) {
  if (!unit.lessons.length) return true;
  const firstLesson = state.lessons.find((lesson) => lesson.id === unit.lessons[0]);
  return !firstLesson || !isLessonUnlocked(firstLesson);
}

function renderHome() {
  const completedCount = state.lessons.filter((lesson) =>
    state.progress.completedLessons.includes(lesson.id)
  ).length;
  const totalLessons = state.lessons.length;
  const completionPercentage = totalLessons
    ? Math.round((completedCount / totalLessons) * 100)
    : 0;
  const mistakeCount = Object.keys(state.progress.mistakes).length;

  appElement.innerHTML = `
    <main class="screen">
      <header class="home-header">
        <div class="brand">
          <span class="brand-kicker">Українська</span>
          <h1>${escapeHtml(state.course.title)}</h1>
        </div>

        <div class="stats" aria-label="Statistiche">
          <div class="stat-pill">
            <strong>${state.progress.xp}</strong>
            <span>XP</span>
          </div>
          <div class="stat-pill">
            <strong>${state.progress.streak}</strong>
            <span>Serie</span>
          </div>
        </div>
      </header>

      <section class="hero">
        <div class="hero-copy">
          <span class="section-kicker">Corso A1 · V3</span>
          <h2>Impara capendo. Non a pappagallo.</h2>
          <p>
            Dodici lezioni, spiegazioni chiare e un percorso che si apre
            soltanto quando il precedente regge.
          </p>
        </div>

        <div class="hero-petalyk">${petalyk("guide", "lg")}</div>

        <div class="progress-wrap">
          <div class="progress-meta">
            <span>${completedCount} di ${totalLessons} lezioni</span>
            <strong>${completionPercentage}%</strong>
          </div>
          <div class="progress-track" aria-label="Progresso ${completionPercentage}%">
            <div class="progress-fill" style="width: ${completionPercentage}%"></div>
          </div>
        </div>
      </section>

      ${mistakeCount ? `
        <button class="review-card" id="startReview" type="button">
          ${petalyk("sage", "sm")}
          <span style="flex:1">
            <strong>Ripasso mirato</strong>
            <span>${mistakeCount} ${mistakeCount === 1 ? "errore attivo" : "errori attivi"} da ripulire.</span>
          </span>
          <b class="review-count">${mistakeCount}</b>
        </button>
      ` : ""}

      <div class="section-title">
        <div>
          <span class="section-kicker">Percorso</span>
          <h2>Le tue unità</h2>
        </div>
      </div>

      <section aria-label="Unità del corso">
        ${state.course.units.map(renderUnitCard).join("")}
      </section>
    </main>
  `;

  document.querySelectorAll("[data-lesson-id]").forEach((button) => {
    button.addEventListener("click", () => startLesson(button.dataset.lessonId));
  });

  document.querySelector("#startReview")?.addEventListener("click", startReview);
}

function renderUnitCard(unit) {
  const unitLessons = unit.lessons
    .map((lessonId) => state.lessons.find((lesson) => lesson.id === lessonId))
    .filter(Boolean);
  const locked = isUnitLocked(unit);
  const complete = isUnitComplete(unit);

  return `
    <article class="unit-card ${locked ? "locked" : ""} ${complete ? "complete" : ""}">
      <div class="unit-head">
        <div class="unit-number">${
          complete ? "✓" : locked ? "🔒" : unit.number
        }</div>
        <div class="unit-copy">
          <span class="card-kicker">Unità ${unit.number}</span>
          <h3>${escapeHtml(unit.title)}</h3>
          <p>${escapeHtml(unit.description)}</p>
        </div>
        ${locked ? petalyk("bud", "sm") : ""}
      </div>

      <div class="lesson-list">
        ${
          unitLessons.length
            ? unitLessons.map(renderLessonRow).join("")
            : `
              <button class="lesson-row" type="button" disabled>
                <span class="lesson-icon">—</span>
                <span class="lesson-name">
                  <strong>In preparazione</strong>
                  <span>Questa unità arriverà in una versione futura.</span>
                </span>
                ${petalyk("bud", "sm")}
              </button>
            `
        }
      </div>
    </article>
  `;
}

function renderLessonRow(lesson) {
  const completed = state.progress.completedLessons.includes(lesson.id);
  const unlocked = isLessonUnlocked(lesson);

  return `
    <button
      class="lesson-row ${completed ? "completed" : ""}"
      type="button"
      ${unlocked ? `data-lesson-id="${lesson.id}"` : "disabled"}
    >
      <span class="lesson-icon">${completed ? "✓" : escapeHtml(lesson.icon)}</span>
      <span class="lesson-name">
        <strong>${escapeHtml(lesson.title)}</strong>
        <span>${escapeHtml(lesson.subtitle)} · ${lesson.xp} XP</span>
      </span>
      <span class="lesson-arrow">${unlocked ? "›" : "🔒"}</span>
    </button>
  `;
}

function resetStepState() {
  state.selectedAnswer = null;
  state.checkedAnswer = false;
  state.builderSelection = [];
  state.inputAnswer = "";
}

function startLesson(lessonId) {
  const lesson = state.lessons.find((item) => item.id === lessonId);
  if (!lesson || !isLessonUnlocked(lesson)) return;

  state.mode = "lesson";
  state.currentLesson = lesson;
  state.currentStepIndex = 0;
  state.answers = [];
  resetStepState();
  renderLesson();
}

function startReview() {
  const reviewSteps = [];

  Object.values(state.progress.mistakes).forEach((mistake) => {
    const lesson = state.lessons.find((item) => item.id === mistake.lessonId);
    const step = lesson?.steps?.[mistake.stepIndex];

    if (lesson && step && ["quiz", "builder", "typing"].includes(step.type)) {
      reviewSteps.push({
        ...step,
        kicker: `Ripasso · ${lesson.title}`,
        reviewSource: {
          lessonId: lesson.id,
          stepIndex: mistake.stepIndex
        }
      });
    }
  });

  if (!reviewSteps.length) {
    renderHome();
    return;
  }

  reviewSteps.push({
    type: "summary",
    kicker: "Ripasso completato",
    title: "Hai ripulito il campo",
    text: "Le risposte corrette vengono rimosse dalla lista degli errori. Quelle ancora fragili resteranno disponibili.",
    items: ["Gli errori servono a guidare il ripasso", "Nessuna penalità", "Ripeti finché il ragionamento regge"],
    petalyk: "happy"
  });

  state.mode = "review";
  state.currentLesson = {
    id: "review",
    title: "Ripasso mirato",
    xp: 0,
    steps: reviewSteps
  };
  state.currentStepIndex = 0;
  state.answers = [];
  resetStepState();
  renderLesson();
}

function renderLesson() {
  const lesson = state.currentLesson;
  const step = lesson.steps[state.currentStepIndex];
  const progress = Math.round(
    ((state.currentStepIndex + 1) / lesson.steps.length) * 100
  );

  appElement.innerHTML = `
    <main class="screen">
      <header class="lesson-header">
        <button class="back-button" id="exitLesson" type="button" aria-label="Esci dalla lezione">←</button>

        <div class="lesson-header-copy">
          <strong>${escapeHtml(lesson.title)}</strong>
          <span>Passaggio ${state.currentStepIndex + 1} di ${lesson.steps.length}</span>
        </div>

        <div class="lesson-progress">
          <div class="progress-track" aria-label="Lezione ${progress}%">
            <div class="progress-fill" style="width: ${progress}%"></div>
          </div>
        </div>
      </header>

      <section class="lesson-stage">
        <article class="lesson-card">
          ${renderStep(step)}
        </article>

        <div class="lesson-actions">
          ${renderLessonActions(step)}
        </div>
      </section>
    </main>
  `;

  bindLessonEvents(step);
}

function renderStepPetalyk(step, fallback = "guide") {
  const type = step.petalyk || fallback;
  return `<span class="step-petalyk">${petalyk(type, "md")}</span>`;
}

function renderStep(step) {
  switch (step.type) {
    case "intro":
      return `
        ${renderStepPetalyk(step)}
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2>${escapeHtml(step.title)}</h2>
        <p>${escapeHtml(step.text)}</p>
        <div class="example-box">
          <strong>${escapeHtml(step.exampleTitle)}</strong>
          <span>${escapeHtml(step.exampleText)}</span>
        </div>
      `;

    case "letter":
      return `
        ${renderStepPetalyk(step)}
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2>${escapeHtml(step.title)}</h2>
        <div class="big-letter">${escapeHtml(step.letter)}</div>
        <p>${escapeHtml(step.text)}</p>
        <div class="example-box">
          <strong>${escapeHtml(step.exampleTitle)}</strong>
          <span>${escapeHtml(step.exampleText)}</span>
        </div>
        <button class="pronounce-button" id="pronounceButton" type="button">
          🔊 Ascolta
        </button>
      `;

    case "phrase":
      return `
        ${renderStepPetalyk(step)}
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2>${escapeHtml(step.title)}</h2>
        <div class="phrase-box">
          <strong class="phrase-main">${escapeHtml(step.phrase)}</strong>
          <span class="phrase-translit">${escapeHtml(step.transliteration)}</span>
          <span class="phrase-meaning">${escapeHtml(step.meaning)}</span>
        </div>
        <p>${escapeHtml(step.text)}</p>
        <button class="pronounce-button" id="pronounceButton" type="button">
          🔊 Ascolta
        </button>
      `;

    case "dialogue":
      return `
        ${renderStepPetalyk(step)}
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2>${escapeHtml(step.title)}</h2>
        <div class="dialogue">
          ${step.lines.map((line) => `
            <div class="dialogue-line">
              <small>${escapeHtml(line.speaker)}</small>
              <strong>${escapeHtml(line.text)}</strong>
            </div>
          `).join("")}
        </div>
        <p>${escapeHtml(step.text)}</p>
        ${step.speak ? `
          <button class="pronounce-button" id="pronounceButton" type="button">
            🔊 Ascolta il dialogo
          </button>
        ` : ""}
      `;

    case "quiz":
      return `
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2 class="question">${escapeHtml(step.question)}</h2>

        <div class="options">
          ${step.options.map((option, index) => {
            const classes = ["option"];
            if (state.selectedAnswer === index) classes.push("selected");

            if (state.checkedAnswer) {
              if (index === step.correctIndex) classes.push("correct");
              else if (index === state.selectedAnswer) classes.push("wrong");
            }

            return `
              <button
                class="${classes.join(" ")}"
                type="button"
                data-answer-index="${index}"
                ${state.checkedAnswer ? "disabled" : ""}
              >
                ${escapeHtml(option)}
              </button>
            `;
          }).join("")}
        </div>
        ${renderFeedback(step)}
      `;

    case "builder":
      return `
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2 class="question">${escapeHtml(step.question)}</h2>

        <div class="builder-answer">
          ${state.builderSelection.length
            ? state.builderSelection.map((index, position) => `
                <button class="token answer-token" type="button" data-remove-token="${position}">
                  ${escapeHtml(step.tokens[index])}
                </button>
              `).join("")
            : `<span class="builder-placeholder">Tocca i blocchi nell’ordine corretto.</span>`
          }
        </div>

        <div class="token-bank">
          ${step.tokens.map((token, index) => `
            <button
              class="token ${state.builderSelection.includes(index) ? "used" : ""}"
              type="button"
              data-token-index="${index}"
              ${state.checkedAnswer ? "disabled" : ""}
            >
              ${escapeHtml(token)}
            </button>
          `).join("")}
        </div>
        ${renderFeedback(step)}
      `;

    case "typing":
      return `
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2 class="question">${escapeHtml(step.question)}</h2>

        <input
          class="typing-input"
          id="typingInput"
          type="text"
          inputmode="text"
          autocomplete="off"
          autocapitalize="sentences"
          spellcheck="false"
          placeholder="${escapeHtml(step.placeholder || "Scrivi la risposta")}"
          value="${escapeHtml(state.inputAnswer)}"
          ${state.checkedAnswer ? "disabled" : ""}
        >
        ${renderFeedback(step)}
      `;

    case "summary":
      return `
        ${renderStepPetalyk(step, "happy")}
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2>${escapeHtml(step.title)}</h2>
        <p>${escapeHtml(step.text)}</p>
        <div class="example-box">
          ${step.items.map((item) => `<strong>${escapeHtml(item)}</strong>`).join("")}
        </div>
      `;

    default:
      return "<p>Contenuto non riconosciuto.</p>";
  }
}

function renderFeedback(step) {
  if (!state.checkedAnswer) return "";

  const correct = getCurrentAnswerCorrect(step);
  return `
    <div class="feedback ${correct ? "good" : "bad"}">
      ${petalyk(correct ? "happy" : "sage", "sm")}
      <div class="feedback-copy">
        <strong>${correct ? "Corretto." : "Non ancora."}</strong>
        ${escapeHtml(step.explanation)}
      </div>
    </div>
  `;
}

function renderLessonActions(step) {
  const exercise = ["quiz", "builder", "typing"].includes(step.type);

  if (exercise && !state.checkedAnswer) {
    let disabled = false;
    if (step.type === "quiz") disabled = state.selectedAnswer === null;
    if (step.type === "builder") disabled = state.builderSelection.length === 0;
    if (step.type === "typing") disabled = !state.inputAnswer.trim();

    return `
      <button
        class="primary-button"
        id="checkAnswer"
        type="button"
        ${disabled ? "disabled" : ""}
      >
        Controlla risposta
      </button>
    `;
  }

  const isLastStep =
    state.currentStepIndex === state.currentLesson.steps.length - 1;

  return `
    <button class="primary-button" id="nextStep" type="button">
      ${isLastStep ? (state.mode === "review" ? "Termina ripasso" : "Completa lezione") : "Continua"}
    </button>
  `;
}

function bindLessonEvents(step) {
  document.querySelector("#exitLesson")?.addEventListener("click", renderHome);

  document.querySelector("#pronounceButton")?.addEventListener("click", () => {
    speakUkrainian(step.speak);
  });

  document.querySelectorAll("[data-answer-index]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedAnswer = Number(button.dataset.answerIndex);
      renderLesson();
    });
  });

  document.querySelectorAll("[data-token-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const tokenIndex = Number(button.dataset.tokenIndex);
      if (!state.builderSelection.includes(tokenIndex)) {
        state.builderSelection.push(tokenIndex);
        renderLesson();
      }
    });
  });

  document.querySelectorAll("[data-remove-token]").forEach((button) => {
    button.addEventListener("click", () => {
      state.builderSelection.splice(Number(button.dataset.removeToken), 1);
      renderLesson();
    });
  });

  const input = document.querySelector("#typingInput");
  input?.addEventListener("input", (event) => {
    state.inputAnswer = event.target.value;
    const checkButton = document.querySelector("#checkAnswer");
    if (checkButton) checkButton.disabled = !state.inputAnswer.trim();
  });

  document.querySelector("#checkAnswer")?.addEventListener("click", () => {
    checkCurrentAnswer(step);
  });

  document.querySelector("#nextStep")?.addEventListener("click", goToNextStep);
}

function checkCurrentAnswer(step) {
  state.checkedAnswer = true;
  const correct = getCurrentAnswerCorrect(step);

  state.answers.push({
    stepIndex: state.currentStepIndex,
    correct
  });

  const source = step.reviewSource || {
    lessonId: state.currentLesson.id,
    stepIndex: state.currentStepIndex
  };

  const mistakeKey = `${source.lessonId}:${source.stepIndex}`;

  if (correct) {
    delete state.progress.mistakes[mistakeKey];
  } else {
    state.progress.mistakes[mistakeKey] = {
      lessonId: source.lessonId,
      stepIndex: source.stepIndex,
      count: (state.progress.mistakes[mistakeKey]?.count || 0) + 1,
      updatedAt: new Date().toISOString()
    };
  }

  saveProgress();
  renderLesson();
}

function getCurrentAnswerCorrect(step) {
  if (step.type === "quiz") {
    return state.selectedAnswer === step.correctIndex;
  }

  if (step.type === "builder") {
    const separator = step.separator ?? " ";
    const built = state.builderSelection
      .map((index) => step.tokens[index])
      .join(separator);
    const answer = step.answer.join(separator);
    return normalizeAnswer(built) === normalizeAnswer(answer);
  }

  if (step.type === "typing") {
    const typed = normalizeAnswer(state.inputAnswer);
    return step.acceptedAnswers.some(
      (answer) => normalizeAnswer(answer) === typed
    );
  }

  return true;
}

function normalizeAnswer(value) {
  return String(value)
    .normalize("NFC")
    .trim()
    .toLocaleLowerCase("uk-UA")
    .replace(/[’`]/g, "'")
    .replace(/[.!?]+$/g, "")
    .replace(/\s+/g, " ");
}

function goToNextStep() {
  const isLastStep =
    state.currentStepIndex === state.currentLesson.steps.length - 1;

  if (isLastStep) {
    completeLesson();
    return;
  }

  state.currentStepIndex += 1;
  resetStepState();
  renderLesson();
}

function completeLesson() {
  if (state.mode === "review") {
    renderReviewResult();
    return;
  }

  const lesson = state.currentLesson;
  const correctAnswers = state.answers.filter((answer) => answer.correct).length;
  const quizCount = state.answers.length;
  const score = quizCount
    ? Math.round((correctAnswers / quizCount) * 100)
    : 100;

  const alreadyCompleted =
    state.progress.completedLessons.includes(lesson.id);

  if (!alreadyCompleted) {
    state.progress.completedLessons.push(lesson.id);
    state.progress.xp += lesson.xp;
  }

  state.progress.attempts[lesson.id] =
    (state.progress.attempts[lesson.id] || 0) + 1;

  updateStreak();
  saveProgress();

  appElement.innerHTML = `
    <main class="screen">
      <section class="lesson-stage">
        <article class="lesson-card result-card">
          <span class="card-kicker">Lezione completata</span>

          <div class="result-squad">
            ${petalyk("happy", "lg")}
            ${petalyk("guide", "md")}
            ${petalyk("happy", "lg")}
          </div>

          <h2>${score === 100 ? "Pulito." : "Missione compiuta."}</h2>
          <p>
            Hai terminato «${escapeHtml(lesson.title)}».
            Gli errori restano disponibili nel ripasso mirato finché non li correggi.
          </p>

          <ul>
            <li><span>Risposte corrette</span><strong>${correctAnswers}/${quizCount}</strong></li>
            <li><span>Punteggio</span><strong>${score}%</strong></li>
            <li><span>Esperienza ottenuta</span><strong>${alreadyCompleted ? 0 : lesson.xp} XP</strong></li>
          </ul>

          <button class="primary-button" id="returnHome" type="button">
            Torna al percorso
          </button>
          <button class="secondary-button" id="repeatLesson" type="button">
            Ripeti la lezione
          </button>
        </article>
      </section>
    </main>
  `;

  document.querySelector("#returnHome").addEventListener("click", renderHome);
  document.querySelector("#repeatLesson").addEventListener("click", () => startLesson(lesson.id));
}

function renderReviewResult() {
  const correctAnswers = state.answers.filter((answer) => answer.correct).length;
  const total = state.answers.length;
  const remaining = Object.keys(state.progress.mistakes).length;

  appElement.innerHTML = `
    <main class="screen">
      <section class="lesson-stage">
        <article class="lesson-card result-card">
          <span class="card-kicker">Ripasso concluso</span>
          <div class="result-squad">${petalyk(remaining ? "sage" : "happy", "lg")}</div>
          <h2>${remaining ? "Campo più pulito." : "Nessun errore rimasto."}</h2>
          <p>
            Hai corretto ${correctAnswers} risposte su ${total}.
            ${remaining ? `Restano ${remaining} punti da rinforzare.` : "Il registro degli errori è vuoto."}
          </p>
          <button class="primary-button" id="returnHome" type="button">
            Torna al percorso
          </button>
        </article>
      </section>
    </main>
  `;

  document.querySelector("#returnHome").addEventListener("click", renderHome);
}

function updateStreak() {
  const today = localDateKey(new Date());
  const previous = state.progress.lastStudyDate
    ? localDateKey(new Date(state.progress.lastStudyDate))
    : null;

  if (previous === today) {
    state.progress.streak = Math.max(1, state.progress.streak);
    state.progress.lastStudyDate = new Date().toISOString();
    return;
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  state.progress.streak =
    previous === localDateKey(yesterday)
      ? Math.max(1, state.progress.streak + 1)
      : 1;

  state.progress.lastStudyDate = new Date().toISOString();
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function speakUkrainian(text) {
  if (!("speechSynthesis" in window) || !text) {
    alert("La sintesi vocale non è disponibile su questo dispositivo.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "uk-UA";
  utterance.rate = 0.78;

  const voices = window.speechSynthesis.getVoices();
  const ukrainianVoice = voices.find((voice) =>
    voice.lang.toLowerCase().startsWith("uk")
  );

  if (ukrainianVoice) utterance.voice = ukrainianVoice;
  window.speechSynthesis.speak(utterance);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register(`./service-worker.js?v=${APP_VERSION}`)
      .catch((error) => console.error("Service worker:", error));
  });
}

loadData();
