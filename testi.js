/* =====================================================================
   INSÉMA — TUTTI I TESTI DEL SITO
   =====================================================================

   Questo è l'unico file da toccare per cambiare i testi.
   Cambia solo quello che sta tra le virgolette "..." o tra gli
   apici inversi `...` (quelli dei testi lunghi).

   FORMATTAZIONE
     **grassetto**            → grassetto
     *corsivo*                → corsivo
     ==parola==               → parola in rosa
     [testo](pagina.html)     → link
     riga vuota nei testi `...` → nuovo paragrafo

   ATTENZIONE
   - Dentro "..." non usare le virgolette dritte ": usa « » oppure ' '.
   - Non cancellare virgole, parentesi { } [ ] a fine riga.
   - Se dopo una modifica la pagina resta bianca, quasi sempre manca
     una virgola o una virgoletta di chiusura.

   FRASI IN DIALETTO: sono segnate con "dialetto". Fatele controllare
   a qualcuno che parla comasco prima di pubblicare!

   DOPO OGNI MODIFICA, prima di pubblicare, lanciate:
     node strumenti/prepara-pagine.js
   Copia i testi dentro le pagine HTML, così li leggono anche Google e
   le AI (ChatGPT, Claude, Perplexity…). Chi visita il sito vede i testi
   nuovi anche senza, ma i motori di ricerca no.
   ===================================================================== */

window.TESTI = {

  /* ------------------------------------------------------------------ */
  /* DATI GENERALI (menu, contatti, footer)                              */
  /* ------------------------------------------------------------------ */
  sito: {
    nome: "inséma",
    descrizione: "inséma: per una Como che cresce, senza lasciare indietro nessuno. Verso le elezioni comunali di maggio 2027.",
    email: "info@insemacomo.it",
    instagram: "https://www.instagram.com/insema_como/",
    instagramNome: "@insema_como",

    // Se create un modulo su Formspree (formspree.io) incollate qui il link,
    // es. "https://formspree.io/f/abcdefg". Se resta vuoto, il modulo
    // "Aiutaci" apre una mail già scritta verso l'indirizzo qui sopra.
    moduloEndpoint: "",

    // GOOGLE FORM collegato al modulo «Diventa uno dei 100».
    // Le risposte arrivano nel Google Form (e nel suo Foglio Google).
    // ATTENZIONE: se cambiate domande o opzioni nel Google Form, i codici
    // "entry.…" e i testi delle opzioni qui e in aiutaci.modulo devono
    // restare IDENTICI a quelli del Form, altrimenti la risposta si perde.
    googleForm: {
      id: "1FAIpQLSd6VHLFVD1uKX4RG5EZM5__KqEbWXgp0ICdydTYcFML3_R7hA",
      campi: {
        nome: "entry.655481339",
        telefono: "entry.1542789564",
        email: "entry.1906687804",
        quartiere: "entry.2854663",
        esserci: "entry.1649077035",
        fonte: "entry.2120908882",
        gruppi: "entry.361267388",
        quando: "entry.357270019",
        messaggio: "entry.460660161",
        ponte: "entry.2050639174",
        privacy: "entry.629200317",
      },
    },

    // Link alla pagina per le donazioni. Se vuoto, il bottone non compare.
    linkDonazioni: "",

    // FONT DEI TITOLI. Il brandbook usa Poleno, che è un font Adobe.
    // Se avete un abbonamento Adobe Creative Cloud: fonts.adobe.com →
    // «Web project» con Poleno Bold, aggiungete il dominio del sito e
    // incollate qui l'ID del progetto (es. "abc1def"). Vuoto = font simile gratuito.
    adobeFontsKit: "",

    menu: [
      { testo: "Chi siamo", link: "chi-siamo.html" },
      { testo: "Manifesto", link: "manifesto.html" },
      { testo: "Programma", link: "programma.html" },
      { testo: "Il piano", link: "piano.html" },
      { testo: "Eventi", link: "foto.html" },
    ],
    bottoneMenu: { testo: "Unisciti ai 100", link: "aiutaci.html#modulo" },

    // Le parole che scorrono nella fascia colorata
    fascia: ["inséma", "Ghe la fèm", "Una cà per tücc", "Nissün resta indree", "Andèm", "Sem chì"],

    footer: {
      motto: "Una Como che cresce senza lasciare indietro nessuno.",
      // link in più nel fondo pagina, dopo le voci del menu
      altriLink: [{ testo: "Stampa", link: "stampa.html" }],
      titoloDizionario: "Piccolo dizionario comasco",
      // dialetto → italiano
      dizionario: [
        ["inséma", "insieme"],
        ["alura", "allora"],
        ["ghe la fèm", "ce la facciamo"],
        ["sem chì", "siamo qui"],
        ["una cà per tücc", "una casa per tutti"],
        ["nissün resta indree", "nessuno resta indietro"],
        ["andèm", "andiamo"],
        ["tüchetin", "pezzettino"],
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  /* I 100 PIONIERI (compare in home, chi siamo e aiutaci)             */
  /* ------------------------------------------------------------------ */
  fondatori: {
    obiettivo: 100,

    // >>> AGGIORNATE QUESTO NUMERO A MANO ogni volta che entra qualcuno <<<
    attuali: 24,

    scadenza: "2026-12-31",          // formato anno-mese-giorno
    scadenzaTesto: "entro il 31 dicembre",

    sopratitolo: "Per una Como che cresce, senza lasciare indietro nessuno",
    titolo: "Diventa uno dei 100 pionieri di inséma.",
    domanda: "",
    testo: "Non vogliamo decidere il futuro di Como, vogliamo costruirlo insieme. Agiamo, convinciamo chi ci sta attorno e riappropriamoci della nostra città.",
    bottone: { testo: "Sì, ci sto", link: "aiutaci.html#modulo" },
    bottone2: { testo: "Prima voglio capire", link: "manifesto.html" }, // era programma.html

    contatore: "pionieri su",       // es. «5 pionieri su 100»
    giorni: "giorni alla fine dell'anno",
    postoLibero: "Questo posto può essere tuo",

    // Proposta: decidetela insieme e modificatela qui
    chiediamo: {
      titolo: "Cosa puoi fare",
      punti: [
        "Diffondi il nostro [manifesto](manifesto.html).",
        "Partecipa all'assemblea dei pionieri di dicembre portando con te almeno un'altra persona.",
        "Metti a punto con noi il programma e la lista.",
        "Mettiti in gioco, candidandoti o dando una mano dove preferisci.",
        "Il tuo nome nel ponte dei 100, se vuoi.",
      ],
    },
    // Secondo riquadro: se il titolo è vuoto non compare
    // e resta un solo elenco «Cosa puoi fare».
    ottieni: {
      titolo: "",
      punti: [],
    },

    muro: {
      titolo: "Il ponte dei 100",
      nota: "Ogni cerchio è una persona. Quelli vuoti aspettano qualcuno.",
      // Chi entra e accetta di comparire: aggiungete qui nome e iniziale
      // del cognome (come promette l'informativa privacy) e alzate «attuali».
      // (i promotori di «Chi siamo» sono già contati)
      nomi: [
        "Luca M.",
        "Martino O.",
        "Stefano M.",
        "Alessandra B.",
        "Filippo T.",
        "Clelia M.",
        "Jonathan S.",
        "Emanuele C.",
        "Marta B.",
        "Mauro O.",
        "Laura P.",
      ],
    },

    condividi: {
      titolo: "Ora porta qualcuno con te",
      testo: "Se ognuno porta un'altra persona, a 100 ci arriviamo in un attimo.",
      messaggio: "Sono entrato/a in inséma: cercano 100 persone per fondare un movimento per Como entro fine anno. Ci stai anche tu? ",
      bottone: "Mandalo su WhatsApp",
    },

    barraMobile: "Diventa uno dei 100 →",
  },

  /* ------------------------------------------------------------------ */
  /* I 1.000 ESPLORATORI (contatore in home e in chi siamo)             */
  /* ------------------------------------------------------------------ */
  esploratori: {
    obiettivo: 1000,

    // >>> AGGIORNATE QUESTO NUMERO A MANO <<<
    attuali: 73,

    sopratitolo: "Tappa 2 del piano",
    titolo: "1.000 esploratori",
    testo: "Sono già **{n}**. Ognuno ha una missione: coinvolgere 15 persone attorno a sé che oggi non voterebbero inséma.",
    contatore: "esploratori su",
    link: { testo: "Scopri la missione →", link: "piano.html#missione" },
  },

  /* ------------------------------------------------------------------ */
  /* HOME                                                               */
  /* ------------------------------------------------------------------ */
  home: {
    titoloPagina: "inséma · Per una Como che cresce senza lasciare indietro nessuno",
    descrizione: "inséma è il movimento civico di Como verso le elezioni comunali di maggio 2027: una città che cresce senza lasciare indietro nessuno. Candidato sindaco Alessandro Cecconi.",

    hero: {
      sopratitolo: "Como · elezioni comunali di maggio 2027",
      titolo: "Per una Como che cresce*",
      sottotitolo: "*senza lasciare indietro nessuno",
      testo: "Siamo comaschi che hanno smesso di aspettare. Partiamo dai dati, ascoltiamo le persone e costruiamo proposte di buon senso. ==inséma==.",
      bottone1: { testo: "Unisciti a noi", link: "aiutaci.html" },
      bottone2: { testo: "Leggi il manifesto", link: "manifesto.html" }, // era «Leggi il programma»
    },

    // fascia che rimanda alla pagina «Il nostro piano»
    piano: {
      sopratitolo: "Il nostro piano",
      titolo: "100 → 1.000 → 15.000",
      testo: "100 pionieri, 1.000 esploratori, 15.000 voti. E una missione per te: trova 15 persone residenti a Como e coinvolgile.",
      link: { testo: "Scopri il piano →", link: "piano.html" },
    },

    comoOggi: {
      dialetto: { frase: "Alura…", traduzione: "allora…" },
      titolo: "Come sta Como?",
      numeri: [
        { valore: "3.320 €", testo: "al metro quadro per comprare casa: Como è la seconda città più cara in Lombardia, dopo Milano.", fonte: "Immobiliare.it, settembre 2026" },
        { valore: "−35%", testo: "il reddito di chi lavora nel turismo rispetto alla media.", fonte: "Istat, Conto satellite del turismo 2023" },
        { valore: "39 milioni", testo: "di avanzo libero nel bilancio del Comune. Soldi che ci sono, ma non vengono investiti per la città.", fonte: "Comune di Como, rendiconto 2025" },
        { valore: "44 anni", testo: "e l'area Ticosa aspetta ancora di tornare a vivere.", fonte: "" },
      ],
      link: null, // era «Da qui parte il nostro programma →»: torna quando il programma è pubblicato
    },

    valori: {
      sopratitolo: "Ok, ma che cos'è inséma?",
      titolo: "I nostri valori",
      // le parole grandi vengono dal Manifesto
      link: { testo: "Leggi il manifesto →", link: "manifesto.html" },
    },

    programma: {
      titolo: "Cosa vogliamo fare",
      testo: "",
      // le schede vengono dal Programma (vedi più sotto) e portano al capitolo
      link: { testo: "Leggi il programma →", link: "programma.html" },
    },

    // fascia «Le ultime foto» (le copertine vengono dalla pagina Foto)
    ultimeFoto: {
      titolo: "Le ultime foto",
      link: { testo: "Vai agli eventi →", link: "foto.html" },
    },

    // fascia corta verso la pagina Stampa
    stampa: {
      sopratitolo: "Dicono di noi",
      testate: ["La Provincia", "ComoZero", "Comonews", "CiaoComo", "QuiComo", "Espansione TV", "Radio Popolare", "Il Settimanale", "Ecoinformazioni"],
      link: { testo: "Vai alla pagina Stampa →", link: "stampa.html" },
    },

    perche: {
      titolo: "Perché possiamo farcela",
      punti: [
        "Portiamo avanti temi che poche forze politiche in città affrontano davvero.",
        "Le nostre proposte non sono radicali, sono soluzioni di buon senso.",
        "Vinceremo perché siamo capaci di far meglio degli altri.",
      ],
    },

    chiusura: {
      titolo: "Siamo audaci.<br>Non stupidi.",
      testo: "Per vincere ci servi tu. Nessun obbligo: ogni aiuto conta.",
      azioni: [
        { titolo: "Diventa uno dei 100", testo: "Fonda inséma con noi, entro il 31 dicembre.", link: "aiutaci.html#modulo", bottone: "Ci sto" },
        { titolo: "Raccontaci la tua Como", testo: "Un problema nel tuo quartiere, un'idea, una storia di resistenza quotidiana.", link: "aiutaci.html#modulo", bottone: "Scrivici" },
        { titolo: "Passaparola", testo: "Seguici e condividi i nostri contenuti con chi conosci.", link: "https://www.instagram.com/insema_como/", bottone: "@insema_como" },
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  /* CHI SIAMO                                                          */
  /* ------------------------------------------------------------------ */
  chiSiamo: {
    titoloPagina: "Chi siamo · inséma",
    descrizione: "Chi c'è dietro inséma, movimento civico di Como: una comunità di comaschi verso le comunali 2027. Alessandro Cecconi sarà il candidato sindaco.",

    hero: {
      titolo: "Ci sono delle persone vere.",
      titolo2: "C'è una comunità reale dietro e tu puoi esserne protagonista.",
      bottone: { testo: "Unisciti a noi", link: "aiutaci.html" },
    },

    // Al posto dei nomi: la squadra sarà presentata più avanti
    squadra: {
      dialetto: { frase: "Sem chì", traduzione: "siamo qui" },
      titolo: "La squadra",
      testo: "La presenteremo presto. Per ora possiamo dirti una cosa: **Alessandro Cecconi** sarà il nostro candidato sindaco.",
      link: { testo: "Leggi la storia di Alessandro →", link: "alessandro.html" },
      // scheda di Alessandro sotto il testo
      scheda: { nome: "Alessandro Cecconi", ruolo: "Candidato sindaco", leggi: "Leggi la sua storia →", link: "alessandro.html" },
    },

    // I promotori: non compaiono più come schede, ma restano contati
    // e con il loro nome nel ponte dei 100.
    persone: {
      dialetto: { frase: "Sem chì", traduzione: "siamo qui" },
      nota: "",
      // Per aggiungere una foto: mettete il file nella cartella img/persone/
      // e scrivete il percorso, es. foto: "img/persone/ilaria.jpg"
      lista: [
        {
          // nel ponte dei 100 nome e iniziale del cognome, come per tutti;
          // il nome completo per Google lo prende da bio.sopratitolo qui sotto
          nome: "Alessandro C.", foto: "", frase: "",
          // BIOGRAFIA: per dare una pagina a un'altra persona, copiate questo
          // blocco «bio», create una pagina come alessandro.html con il suo id
          // (data-persona="…") e aggiungete il link in «squadra».
          id: "alessandro",
          bio: {
            titoloPagina: "Alessandro Cecconi · inséma",
            descrizione: "Alessandro Cecconi, 32 anni, nato a Cantù, ricercatore in filosofia: la sua storia e perché si candida a sindaco di Como con inséma.",
            sopratitolo: "Alessandro Cecconi",
            titolo: "Ciao, sono Alessandro.",
            // Foto: mettete il file in img/persone/ e scrivete qui il percorso,
            // es. "img/persone/alessandro-cecconi-candidato-sindaco-como.jpg"
            // TODO Isacco: ritratto scelto in prova (fil_4649); alternative: fil_4645, fil_4608
            foto: "assets/foto/alessandro-cecconi-candidato-sindaco-como.webp",
            fotoAlt: "Alessandro Cecconi",
            testo: `Ciao, sono Alessandro Cecconi. Sono nato a Cantù nel 1994, ho passato infanzia e adolescenza tra Como e la sua provincia. La domenica andavamo spesso a passeggiare per la città murata, quando non restavo a casa a fare le torte con mia nonna Velia. Il liceo ho voluto farlo in città: ricordo ancora il primo giorno, le ore di ginnastica alla palestra Negretti, le assemblee d'istituto al Cinema Gloria, i viaggi in autobus.

Poi, come tante ragazze e tanti ragazzi, me ne sono andato. E, come succede a qualcuno, sono anche tornato. Quasi per caso, a dire il vero.

Como è una delle poche città in cui mi sento davvero a casa, perché ogni angolo mi ricorda qualcosa di quando ero ragazzo. È un po' paradossale essere qui oggi a candidarmi a sindaco, io che ho sempre pensato che da Como me ne sarei andato per sempre. Mi sbagliavo.

Da dodici anni la mia vita è l’università: ho cominciato da studente e sono diventato ricercatore in filosofia. Ho studiato e lavorato tra Venezia, Lugano e Ginevra, presentato le mie ricerche a conferenze internazionali in tutta Europa e pubblicato su riviste molto autorevoli del settore.

Non voglio annoiarvi oltre con il mio lavoro, quindi ve lo dico in breve: affronto problemi complessi, li smonto pezzo per pezzo e poi li rimetto insieme per capire come risolverli. Oggi ho deciso di mettere queste competenze al servizio della mia città.

La politica mi ha sempre appassionato. Quando ero piccolo, mia madre si arrabbiava perché dopo cena volevo restare a tavola con i grandi, quando la conversazione finiva su quello che aveva fatto questo o quel governo. Ma non di sola politica vive una persona. Amo lo sport, che pratico con alterne fortune, e mi piace leggere, scrivere e cucinare. Ho una passione per i cani da caccia, colpa degli springer spaniel con cui sono cresciuto: prima Spencer (come Bud Spencer), poi Pat. Due cani dolcissimi. Posso discutere di quasi tutto per ore, sono un fanatico della scienza.

Se avete domande o curiosità, scrivetemi: trovate i contatti qui sotto.`,
            inBreve: {
              titolo: "In breve",
              punti: [
                "Nato a Cantù, 32 anni",
                "Ricercatore in filosofia all'Università della Svizzera italiana, Lugano (dal 2026)",
                "Dottorato in filosofia all'Università di Ginevra (2021–2026)",
                "Laurea magistrale all'USI di Lugano (summa cum laude), triennale a Ca' Foscari Venezia",
                "Pubblicazioni su *Philosophical Quarterly* e *Topoi*",
                "Parla italiano, inglese e francese",
              ],
            },
            bottone: { testo: "Scrivimi", link: "mailto:info@insemacomo.it" },
            indietro: { testo: "← Chi siamo", link: "chi-siamo.html" },
          },
        },
        { nome: "Camilla P.", foto: "", frase: "" },
        { nome: "Chiara G.", foto: "", frase: "" },
        { nome: "Claudia B.", foto: "", frase: "" },
        { nome: "Ilaria G.", foto: "", frase: "" },
        { nome: "Michele M.", foto: "", frase: "" },
      ],
      tu: { nome: "Tu?", frase: "Il tuo posto da protagonista.", link: "aiutaci.html" },
    },

    storia: {
      titolo: "La nostra storia",
      testo: `inséma è nata il 16 ottobre 2026, con un post su Instagram. Volevamo parlare di Como in un modo diverso: partendo dai numeri e andando per strada, al mercato e nei quartieri a chiedere alle persone come vivono la città.

Tornando a Como dopo anni passati altrove, l'abbiamo trovata cambiata. Una città dove sembrava che la politica si fosse arresa, e con lei tanti cittadini, spettatori di un destino votato sempre più al turismo.

Noi non ci rassegniamo. Un mese dopo il primo post ci siamo trovati per la prima riunione, e da lì non ci siamo più fermati.`,
    },

    nome: {
      titolo: "Perché «inséma»?",
      testo: "In dialetto comasco vuol dire ==insieme==. E dice molto del tono che abbiamo scelto: positivo, fresco, accogliente, perfino giocoso. Perché le città si governano per chi le abita. Non *contro* qualcuno.",
    },

    obiettivi: {
      titolo: "Cosa vogliamo",
      breve: {
        titolo: "Subito",
        testo: "Vincere le elezioni comunali di maggio 2027. È il modo per poter cambiare la città. E crediamo di poterlo fare.",
      },
      lungo: {
        titolo: "Per sempre",
        testo: "Una Como dove le persone stanno bene. Anzi, meglio. Una città in cui nessuno viene lasciato indietro.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* MANIFESTO                                                          */
  /* ------------------------------------------------------------------ */
  manifesto: {
    titoloPagina: "Manifesto · inséma",
    descrizione: "Il manifesto di inséma: cinque parole per dire chi siamo e come vogliamo governare Como, a partire dalle persone che ci vivono.",

    hero: {
      sopratitolo: "Ok, ma che cos'è inséma?",
      titolo: "Manifesto",
      testo: "Cinque parole per dire chi siamo e come vogliamo governare Como.",
    },

    // Blocco dopo le cinque parole (le nostre parole d'ordine)
    cresce: {
      titolo: "Una Como che cresce<span class=\"slogan-2\">*senza lasciare indietro nessuno</span>",
      testo: `Comunità non è solo una parola, è un intreccio di persone, relazioni e storie. Una comunità si prende cura di chi ne fa parte e non lascia nessuno fuori. Questo è quello che vogliamo per la Como di domani.

Una città che genera sviluppo, che attrae investimenti, e che, allo stesso tempo, distribuisce il benessere che genera. Una città in cui solo pochi godono della ricchezza e del benessere non è solo una città ingiusta, è anche una città più pericolosa, più sporca, con scuole e altri servizi essenziali più scadenti.`,
    },

    valori: [
      {
        titolo: "Comunità",
        testo: "Una città non è la somma delle sue case e dei suoi alberghi: sono le persone che ci vivono. Se si tolgono le persone che ci abitano, le città smettono di esistere. Vogliamo ricucire i legami tra quartieri, generazioni e storie diverse.",
      },
      {
        titolo: "Trasparenza",
        testo: "Ogni euro pubblico deve essere chiaro a tutti: quanto costa, da dove arriva, a cosa serve. Vale per il Comune e vale per noi: ogni donazione che riceviamo sarà pubblica.",
      },
      {
        titolo: "Ascolto",
        testo: "Prima di parlare, ascoltiamo. Andiamo per strada, al mercato e nei quartieri, perché il programma lo scrivono anche le persone che incontriamo. Il fallimento sarebbe ascoltare solo noi stessi.",
      },
      {
        titolo: "Sostenibilità",
        testo: "Crescere sì, ma senza consumare il lago, il territorio e il futuro di chi verrà dopo di noi. Energia pulita, spazi recuperati, conti in ordine.",
      },
      {
        titolo: "Concretezza",
        testo: "Niente slogan vuoti: proposte di buon senso, con costi, tempi e coperture. Senza una base solida, proposte e critiche restano solo belle parole.",
      },
    ],

    // Dopo le cinque parole, prima di «Come parliamo» (non è una sesta parola)
    partecipazione: {
      titolo: "La politica con la «P» maiuscola",
      testo: "La democrazia per noi significa responsabilità, e chi viene eletto «vince» la responsabilità di governare a nome e beneficio di tutti i cittadini, non solo di chi ha votato per lei o per lui. Crediamo che il futuro di Como debba essere costruito attraverso il coinvolgimento delle persone che la abitano. Si può e si deve generare cambiamento in città — dalle grandi aree dismesse, al sistema economico, alla mobilità — attraverso un processo inclusivo e partecipativo di tutte le realtà che compongono il tessuto urbano. Un'amministrazione può e deve ascoltare, proporre, discutere e concertare, ma per cambiare, lo diciamo spesso perché ci crediamo, serve una comunità attiva e consapevole.",
    },

    stile: {
      titolo: "Come parliamo",
      testo: "La politica a Como ha bisogno anche di un modo diverso di comunicare.",
      punti: [
        { titolo: "Diverso", testo: "Non facciamo leva sulla rabbia o sull'indignazione, ma sul bisogno delle persone di stare meglio." },
        { titolo: "Accogliente", testo: "Vogliamo che le persone si sentano davvero comprese e libere di esprimersi." },
        { titolo: "Coinvolgente", testo: "Non cerchiamo spettatori ma partecipanti." },
        { titolo: "Trasversale", testo: "Parliamo a tutte e a tutti, non solo a chi la pensa già come noi." },
      ],
    },

    chiusura: {
      titolo: "Una Como per chi la vive",
      titolo2: "con chi la vive",
      // Bozza: da confermare con il team
      testo: "Como è di chi ci abita, ci lavora, ci studia e la attraversa ogni giorno. Per questo le decisioni non si prendono in una stanza chiusa: si costruiscono inséma, quartiere per quartiere, con le persone che la città la vivono davvero.",
    },
  },

  /* ------------------------------------------------------------------ */
  /* PROGRAMMA                                                          */
  /* ------------------------------------------------------------------ */
  programma: {
    titoloPagina: "Programma · inséma",
    descrizione: "Il programma di inséma per Como: casa, servizi pubblici, lavoro e sviluppo economico. Proposte con numeri, fonti e coperture, e un quinto pilastro che decidi tu.",

    // false = il programma non si vede: la pagina Programma mostra
    // «Uscirà a breve» e in home non ci sono le schede.
    pubblicato: true,
    prossimamente: {
      sopratitolo: "Il programma",
      titolo: "Uscirà a breve.",
      testo: "A dicembre facciamo il primo evento dal vivo: ognuno costruisce il suo programma per Como, poi ne discutiamo inséma.",
      bottone: { testo: "Voglio esserci", link: "aiutaci.html#modulo" },
    },

    hero: {
      sopratitolo: "Il programma",
      titolo: "Una Como che cresce<span class=\"slogan-2\">*senza lasciare indietro nessuno</span>",
      testo: `La Como che abbiamo in mente e che vogliamo costruire tutte e tutti insieme è una città pronta alle sfide del futuro, in grado di trasformare le difficoltà in opportunità. Una città in cui il benessere è condiviso e le decisioni sono partecipate. Una città stimolante. Dove c'è spazio per il verde e per il lavoro. Una città in cui le persone vogliono vivere.

Lo sappiamo: non sarà facile. Como, oggi, è lontana dall'essere questa città. D'altronde, è proprio per questo che abbiamo deciso di metterci in gioco, tutte e tutti inséma.

Sappiamo che sarà un percorso lungo e tortuoso, che dovrà durare anni. Siamo anche convinti, però, che dovrà iniziare affrontando questi quattro punti nevralgici: la casa, i servizi pubblici, il lavoro e lo sviluppo economico.`,
    },

    // Testi fissi dei capitoli
    etichette: {
      indice: "Vai al capitolo",
      numeri: "I numeri",
      proposte: "Cosa proponiamo",
      finanziamo: "Come lo finanziamo",
      leggi: "Leggi il programma →",
    },

    /* ---- I CAPITOLI ------------------------------------------------
       id = ancora nella pagina (programma.html#casa)
       colore: crema | rosa | bianco | giallo | blu
       numeri: si cambiano solo con un dato nuovo e la sua fonte
    ------------------------------------------------------------------ */
    temi: [

      /* ============ 01 CASA ============ */
      {
        id: "casa",
        numero: "01",
        colore: "crema",
        titolo: "La casa",
        slogan: "Una città in cui abitare è un lusso non ha futuro.",
        testo: "Abitare a Como deve tornare ad essere una possibilità per tutte e tutti e non un lusso per pochi. Per questo dobbiamo cambiare il modello dell'abitare nella nostra città. La nostra proposta è che il Comune e l'edilizia pubblica assumano un ruolo centrale, guardando a un modello (quello viennese) che tiene dentro anche il ceto medio, insieme alle fasce più fragili.",
        numeri: [
          { valore: "3.320 €/mq", testo: "per comprare casa e 15 €/mq al mese di affitto: Como è la seconda città più cara in Lombardia dopo Milano.", fonte: "Immobiliare.it, settembre 2026" },
          { valore: "22.455 €", testo: "il reddito mediano all'anno: un affitto da 70 mq si mangia oltre metà dello stipendio.", fonte: "MEF, 2024" },
          // TODO Isacco: anno della Delibera di Giunta n. 262 (nel documento il testo è troncato: «262/20…»)
          { valore: "254 su 777", testo: "gli alloggi comunali sfitti per mancata manutenzione.", fonte: "Delibera di Giunta n. 262" },
        ],
        proposte: [
          { testo: "**Primi 100 giorni**: censimento, avviso di manifestazione d'interesse, prima manutenzione degli sfitti di proprietà comunale." },
          { testo: "**Modello Vienna**: casa pubblica aperta anche al ceto medio, cooperative a scopo di lucro limitato invece che developer. Tra il 2008 e il 2018 hanno costruito 35.000 alloggi contro 4.500 dei privati, con costi di costruzione −20%.", fonte: "Marquardt & Glaser, «How Much State and How Much Market? Comparing Social Housing in Berlin and Vienna», German Politics, 2023" },
          { testo: "**Fondi di garanzia** comunali per affitti e giovani, più supporto a chi già lavora sulla crisi abitativa (Scalabrini, Caritas). L'accesso ai fondi avrà un ordine di priorità, basato su reddito, situazione familiare e figli a carico." },
        ],
        finanziamo: "Investimenti una tantum, non nuove tasse, dall'avanzo di bilancio comunale (stima inséma su bilancio comunale).",
      },

      /* ============ 02 SERVIZI ============ */
      {
        id: "servizi",
        numero: "02",
        colore: "rosa",
        titolo: "Servizi pubblici",
        slogan: "Una città che non lascia indietro nessuno investe nei servizi.",
        testo: "I servizi pubblici sono lo strumento con cui un comune ridistribuisce ricchezza e si prende cura di chi è più fragile: nidi, assistenza di quartiere, mezzi, sport, spazi di aggregazione. Sono anni che Como li lascia indietro: vogliamo invertire la rotta, partendo da chi ne ha più bisogno ma aprendo anche a chi oggi non è coperto.",
        numeri: [],
        proposte: [
          { testo: "**Nidi**: retta ridotta fino alla gratuità per i redditi più bassi." },
          { testo: "In collaborazione con le associazioni, creazione della figura dell'**educatore e dell'assistente di quartiere**, che offrono servizi di assistenza per famiglie e per persone fragili, centri nelle ex case di circoscrizione." },
          { testo: "**Mezzi pubblici**: due anni di mezzi pubblici gratuiti per i residenti under 30 e over 65." },
          { testo: "**Riapriamo** piscina di via del Dos, piscina e palazzetto di Muggiò." },
          { testo: "**Fermiamo la demolizione della bocciofila**: diventa centro di aggregazione intergenerazionale." },
          { testo: "**Manutenzione con tempi certi**: fissare un termine dalla segnalazione per la riparazione di strade carrabili, pedonali e dei marciapiedi." },
          { testo: "**Piazze per tutte e tutti**: un tetto alla superficie concessa ai dehors e sedute pubbliche gratuite in ogni piazza." },
          { testo: "**Panchine, ombra e luce** lungo i percorsi a piedi, prima nei quartieri con più anziani e bambini, e, attraverso il coordinamento con gli istituti scolastici, cortili delle scuole aperti alle famiglie fuori dall'orario scolastico." },
          { testo: "**Orti urbani**: il regolamento comunale c'è dal 2017, il bando no. Censiamo le aree comunali coltivabili, partendo da quelle dove gli orti c'erano già, e apriamo il primo bando entro il primo anno, con lotti riservati a over 65 (prima di tutto a chi li coltivava già), famiglie, scuole e associazioni di quartiere, come già fanno Mariano Comense e Varese." },
        ],
        finanziamo: "I nidi hanno un costo netto pressoché zero per il Comune; gli assistenti di quartiere con fondi sociali statali ricorrenti (Fondo Povertà, Fondo Politiche Sociali), ricalibrazione della spesa corrente e collaborazioni con il terzo settore, non con l'avanzo, perché è personale stabile; i mezzi pubblici con un bonus una tantum pari al valore di due anni di mezzi pubblici, stimato in 4,5-5 mln € complessivi sulla base del costo reale per convenzione con l'Agenzia TPL/ASF; le piscine con l'avanzo e un mutuo con l'Istituto per il Credito Sportivo; gli orti con un piccolo investimento iniziale dall'avanzo (recinzioni, allacci idrici, ricovero attrezzi) e un canone annuo a carico degli assegnatari. Un cofinanziamento regionale (bando Orti di Lombardia) è possibile ma non ancora confermato per il 2027, perché l'edizione di quell'anno non è ancora stata pubblicata (stima inséma su bilancio comunale).",
      },

      /* ============ 03 LAVORO ============ */
      {
        id: "lavoro",
        numero: "03",
        colore: "bianco",
        titolo: "Il lavoro",
        slogan: "Il turismo cresce, i salari no. Aumentiamo le tutele.",
        testo: "Il turismo sta cambiando anche il mondo del lavoro a Como, e non, per forza, è un male: dà, infatti, lavoro a molte persone della nostra città. Il problema sono le condizioni in cui viene offerto. Una giunta comunale non può riscrivere i contratti nazionali da sola, ma può sedersi al tavolo con imprese e sindacati e usare la leva degli appalti pubblici per alzare l'asticella, a Como come altrove.",
        numeri: [
          { valore: "Quasi 12%", testo: "degli occupati comaschi lavora nel turismo (11,9%, dato 2024).", fonte: "CCIAA Como-Lecco" },
          { valore: "−35%", testo: "chi lavora nel turismo, in Italia, guadagna in media il 35% in meno rispetto alla media di tutte le retribuzioni.", fonte: "Istat, Conto satellite del turismo, 2023" },
        ],
        proposte: [
          { testo: "**Tavolo permanente** con sindacati e imprese per un contratto territoriale sulle condizioni di lavoro nel settore." },
          { testo: "**Fondo di garanzia per i lavoratori stagionali**, co-finanziato da imprese e lavoratori, da costruire tramite un accordo sindacale territoriale con l'Ente Bilaterale del Turismo." },
          { testo: "**Salario minimo comunale negli appalti pubblici**, come Firenze, Genova, Napoli." },
          { testo: "**Tavolo permanente con le rappresentanze sindacali dei lavoratori frontalieri**, per monitorare condizioni contrattuali e tutele di chi risiede a Como e presta attività lavorativa in Svizzera." },
        ],
        finanziamo: "Il tavolo e il salario minimo non richiedono nuova spesa significativa; le misure sul turismo con l'imposta di soggiorno.",
      },

      /* ============ 04 SVILUPPO ============ */
      {
        id: "sviluppo",
        numero: "04",
        colore: "giallo",
        titolo: "Sviluppo economico",
        slogan: "Meno dipendenza dal turismo, più lavoro di qualità.",
        testo: "Como non può continuare a puntare tutto sul turismo, un settore che paga poco e lega la città all'andamento dei flussi turistici. Vogliamo diversificare l'economia su due fronti concreti (ricerca applicata e transizione energetica) costruendo con chi già lavora sul territorio, e ha esperienza nel settore, senza partire da zero.",
        numeri: [
          { valore: "104,1", testo: "l'indice di produzione dell'industria comasca nel 2025, contro il 120,8 della Lombardia: la produzione è calata dell'1% (Lombardia +1,2%). Nel I semestre 2026 il distacco resta ampio: 106,3 contro 127,2.", fonte: "CCIAA Como-Lecco, Analisi congiunturale 2025" },
          { valore: "+6,4%", testo: "il volume d'affari dei servizi comaschi nel 2025, contro il +2,7% della Lombardia.", fonte: "CCIAA Como-Lecco, Analisi congiunturale 2025" },
          { valore: "+4,0%", testo: "il commercio nel II trimestre 2026, contro il +2,4% della Lombardia. I servizi fanno segnare un +3,3%, con un 4,9% di aumento occupazionale: entrambi sopra la media lombarda.", fonte: "CCIAA Como-Lecco, Analisi congiunturale II trim. 2026" },
        ],
        numeriNota: "Il baricentro dell'economia comasca si sta spostando dall'industria verso il terziario.",
        proposte: [
          { testo: "**Hub con università** su agritech e riciclo tessile, coinvolgendo realtà già presenti sul territorio (apertura 2030-2031)." },
          { testo: "**Comunità energetica cittadina**: 3 MW entro fine mandato, 5 MW entro il 2035, per arrivare a circa 4.000 famiglie. Como è oggi l'unico grande comune della provincia fuori da una comunità energetica (non fa parte della CER EPC-Energie Provincia Como, che riunisce Provincia e una quarantina di comuni più piccoli). Beneficio stimato: 80-150 €/anno per nucleo famigliare per chi aderisce senza pannelli, quota d'ingresso gratuita fino a 15.000 € di ISEE." },
          { testo: "**Gruppo d'acquisto comunale/di comunità per luce e gas**, negoziato anche con Acinque (il Comune ne possiede il 9,6%): risparmio stimato 50-150 €/anno, da sommare al beneficio della comunità energetica." },
        ],
        finanziamo: "L'hub con fondi europei e regionali (FESR, Interreg Italia-Svizzera, Horizon Europe, LIFE) più una piccola quota comunale dall'avanzo; la comunità energetica con un investimento iniziale dall'avanzo per i tetti pubblici, poi in autofinanziamento con i ricavi; il gruppo d'acquisto non ha costi per il Comune, gestito dentro l'unità di missione (stima inséma su bilancio comunale).",
      },
    ],

    quintoPilastro: {
      titolo: "Il quinto pilastro lo decidi tu.",
      sottotitolo: "Scrivici, o compila il form.",
      testo: "A dicembre facciamo il primo evento dal vivo: ognuno costruisce il suo programma per Como, poi ne discutiamo inséma.",
      bottoni: [
        { testo: "Scrivici", link: "mailto:info@insemacomo.it" },
        { testo: "Compila il form", link: "aiutaci.html#modulo" },
      ],
    },

    disclaimer: "Questa è solo una bozza, in continua fase di aggiornamento. Lo sappiamo, non c'è tutto. Anzi, c'è molto che resta fuori. Le aree dismesse, la sicurezza, la mobilità. Ma il fatto che non sia qui non vuol dire che non ci interessi. Abbiamo molto da dire e da proporre anche su questi temi. Se vuoi saperne di più scrivici e se vuoi contribuire al nostro lavoro compila il form.",
  },

  /* ------------------------------------------------------------------ */
  /* IL NOSTRO PIANO                                                    */
  /* ------------------------------------------------------------------ */
  piano: {
    titoloPagina: "Il nostro piano · inséma",
    descrizione: "Il piano di inséma per le comunali di Como 2027: 100 pionieri, 1.000 esploratori, 15.000 voti. Come si arriva alla città partendo dalla comunità.",

    hero: {
      sopratitolo: "Il nostro piano · Missione Como 2027",
      titolo: "Basta una persona per iniziare.",
      titolo2: "Serve una comunità per cambiare una città.",
      testo: "**100 pionieri, 1.000 esploratori, 15.000 voti**: ecco come si arriva alla città partendo dalla comunità.",
      bottone: { testo: "Accetta la missione", link: "#missione" },
      bottone2: { testo: "Come funziona", link: "#percorso" },
    },

    // Il «biglietto» della missione, subito sotto l'apertura
    invito: {
      etichetta: "La tua missione",
      titolo: "Coinvolgere 15 persone residenti a Como.",
      testo: "Quindici persone che conosci e che oggi non voterebbero inséma. Il tuo compito è coinvolgerle, una alla volta, da qui a maggio 2027.",
      dettagli: [
        ["Pioniere", "tu"],
        ["Obiettivo", "15 persone"],
        ["Scadenza", "maggio 2027"],
      ],
      bottone: "Accetto la missione",
      accettata: "Missione accettata ✓",
    },

    percorso: {
      dialetto: { frase: "Andèm!", traduzione: "andiamo!" },
      titolo: "Tre tappe per arrivare sulla Luna (e alla città!)",
      tappe: [
        {
          fase: "Il lancio",
          numero: "100",
          nome: "Pionieri",
          quando: "Entro il 31 dicembre 2026",
          testo: "I pionieri del movimento. Scrivono il programma, scelgono la lista e accendono i motori. Ognuno porta con sé **10 esploratori**.",
        },
        {
          fase: "L'orbita",
          numero: "1.000",
          nome: "Esploratori",
          quando: "Entro marzo 2027",
          testo: "Ognuno ha una missione sola: coinvolgere **15 persone** attorno a sé che oggi non voterebbero inséma.",
        },
        {
          fase: "L'allunaggio",
          numero: "15.000",
          nome: "Voti",
          quando: "Maggio 2027",
          testo: "Il giorno delle elezioni. Quanto basta per cambiare Como.",
        },
      ],
      siamoQui: "Siamo qui",
    },

    conti: {
      titolo: "La matematica è semplice",
      righe: [
        ["100", "pionieri", "× 10"],
        ["1.000", "esploratori", "× 15"],
        ["15.000", "voti", ""],
      ],
    },

    // Numeri del 2022 (da verificare su elezionistorico.interno.gov.it)
    perche: {
      titolo: "Perché proprio 15.000?",
      testo: `Perché a Como si vince con molti meno voti di quanto si pensi.

Nel 2022 al primo turno ha votato **meno di un comasco su due**. Al ballottaggio il sindaco è stato eletto con **circa 13.000 voti**.

La maggioranza della città non sceglie nessuno. È lì che possiamo fare la differenza: non dobbiamo strappare voti agli altri, dobbiamo convincere chi sino ad oggi non è andato al seggio.`,
      numeri: [
        { valore: "45%", testo: "l'affluenza al primo turno del 2022: più della metà dei comaschi non ha votato.", fonte: "Elezioni comunali di Como, giugno 2022" },
        { valore: "~13.000", testo: "i voti con cui è stato eletto il sindaco al ballottaggio.", fonte: "Stima sui risultati del ballottaggio 2022" },
      ],
    },

    missione: {
      sopratitolo: "La missione, se vuoi esplorare con noi",
      titolo: "Trova le tue 15 persone. Poi convincile.",
      testo: "Non i tuoi amici che sono già d'accordo: con loro è facile, ma restiamo nella nostra bolla. Rivolgiti a chi vota con rassegnazione e dice «tanto sono tutti uguali».",
      istruzioni: "**Pensa a 15 nomi adesso.** Poi tocca una persona ogni volta che ne coinvolgi una. La lista resta solo sul tuo telefono.",
      contatore: "coinvolte su 15",
      completata: "Missione compiuta. Un passo importante per noi e un grande passo per Como. ✦",
      azzera: "Ricomincia",
      chi: {
        titolo: "A chi pensare",
        lista: [
          "Chi non vota più da anni",
          "Il collega che dice «tanto sono tutti uguali»",
          "La zia che vota lo stesso partito da sempre",
          "Il vicino che si lamenta del bus",
          "L'amica che paga mezzo stipendio di affitto",
          "Chi lavora nel turismo e d'inverno non lavora",
          "Il nonno che si ricorda com'era Como",
          "Lo studente che pensa di andarsene",
        ],
      },
      come: {
        titolo: "Come si fa",
        passi: [
          { titolo: "Ascolta", testo: "Prima di parlare, chiedi: cosa non va a Como, per te?" },
          { titolo: "Parla di cose vere", testo: "Casa, bus, lavoro, soldi del Comune. Parti dai numeri, non dagli slogan." /* era: «Usa il [programma](programma.html), non gli slogan.» */ },
          { titolo: "Coinvolgila", testo: "Invitala a un evento, a un incontro di quartiere, a un caffè con noi." },
        ],
        regola: "Una regola: mai litigare. Le città non si governano contro ma per le persone, senza lasciarne indietro nessuna.",
      },
      condividi: "Sono un pioniere di inséma: la mia missione è coinvolgere 15 persone a cambiare Como. Tu sei una di queste. ",
      bottoneCondividi: "Manda il piano su WhatsApp",
    },

    chiusura: {
      titolo: "Ogni missione parte da un pioniere.",
      testo: "La nostra missione parte con 100 persone a bordo e c'è ancora un posto per te.",
      bottone: { testo: "Diventa uno dei 100", link: "aiutaci.html#modulo" },
    },
  },

  /* ------------------------------------------------------------------ */
  /* FOTO (pagina foto.html) · le foto e gli eventi arrivano da /admin  */
  /* ------------------------------------------------------------------ */
  foto: {
    titoloPagina: "Eventi · inséma",
    descrizione: "Gli eventi di inséma: i prossimi appuntamenti e le foto di quello che abbiamo fatto a Como, dalla presentazione agli incontri nei quartieri.",
    hero: {
      sopratitolo: "Cosa facciamo",
      titolo: "Como, inséma.",
      testo: "Riunioni, banchetti, incontri nei quartieri: la nostra strada verso maggio 2027, una tappa alla volta.",
    },
    eventi: {
      titolo: "Prossimi eventi",
      vuoto: "Nuovi appuntamenti in arrivo. Seguici su Instagram per non perderli.",
      bottone: "Iscriviti",
      info: "Scopri di più",
    },
    timeline: {
      titolo: "Cosa abbiamo fatto",
      vuoto: "Le prime foto arrivano presto.",
      fotoDi: "Foto di",
    },
    chiusura: {
      titolo: "La prossima foto può essere con te.",
      bottone: { testo: "Diventa uno dei 100", link: "aiutaci.html#modulo" },
    },
  },

  /* ------------------------------------------------------------------ */
  /* STAMPA (pagina stampa.html) · articoli e comunicati da /admin      */
  /* ------------------------------------------------------------------ */
  stampa: {
    titoloPagina: "Stampa · inséma",
    descrizione: "inséma sui giornali, in tv e alla radio: gli articoli su di noi, i nostri comunicati, i contatti e i materiali per la stampa.",
    hero: {
      sopratitolo: "Stampa",
      titolo: "Ne parlano a Como.",
      testo: "In pochi giorni inséma è finita sui giornali, in tv e alla radio. Qui trovi gli articoli, i nostri comunicati e i materiali per chi scrive di noi.",
    },
    articoli: {
      titolo: "Dicono di noi",
      vuoto: "Ancora nessun articolo.",
      mostraTutti: "Mostra tutti",
      visibili: 6,          // quanti articoli si vedono prima di «Mostra tutti»
      etichette: { abbonati: "Per abbonati", video: "Video", audio: "Audio", carta: "Su carta" },
      link: { articolo: "Leggi l'articolo →", abbonati: "Leggi l'articolo →", video: "Guarda →", audio: "Ascolta →", carta: "Vedi la pagina →" },
    },
    comunicati: { titolo: "I nostri comunicati", apri: "Apri →", vuoto: "Ancora nessun comunicato." },
    // l'indirizzo email si cambia dall'admin (Stampa → Contatto stampa)
    contatto: { titolo: "A chi scrivere", testo: "Per interviste, dati e materiali scrivici: rispondiamo in giornata." },
    kit: { titolo: "Materiali", testo: "Le foto sono di Filippo Taddei: citatelo quando le usate." },
  },

  /* ------------------------------------------------------------------ */
  /* PRIVACY (pagina privacy.html, linkata dal modulo e dal footer)     */
  /* ------------------------------------------------------------------ */
  privacy: {
    titoloPagina: "Privacy · inséma",
    descrizione: "Informativa privacy di inséma: come trattiamo i dati di chi compila il modulo e di chi visita il sito insemacomo.it.",
    titolo: "Informativa privacy",
    aggiornata: "Aggiornata il 1° dicembre 2026",
    intro: "Qui spieghiamo in modo semplice come trattiamo i dati di chi compila il modulo «Diventa uno dei 100» e di chi visita questo sito, come chiede il Regolamento europeo sulla protezione dei dati (GDPR, articoli 13 e 9).",
    sezioni: [
      { titolo: "Chi è la titolare", testo: "La titolare del trattamento è **Ilaria Grignoli**, per il comitato promotore di inséma, movimento civico di Como. Per qualsiasi domanda sui tuoi dati scrivi a [info@insemacomo.it](mailto:info@insemacomo.it)." },
      { titolo: "Quali dati raccogliamo", testo: "Quelli che scrivi nel modulo: nome e cognome, telefono, email (facoltativa), quartiere o paese, come vuoi esserci, chi ti ha parlato di inséma, i gruppi che ti interessano, quando possiamo sentirti, quello che ci racconti e se vuoi comparire nel ponte dei 100." },
      { titolo: "Un dato delicato", testo: "Compilare il modulo dice che ti interessa un movimento politico. Per la legge è un dato «particolare», perché rivela un'opinione politica (art. 9 GDPR). Per questo lo trattiamo solo con il tuo **consenso esplicito**, che dai spuntando la casella del modulo." },
      { titolo: "Perché li usiamo", testo: "Per ricontattarti (su WhatsApp, al telefono o per email), conoscerci, invitarti agli incontri, organizzare i gruppi di lavoro e tenerti aggiornat* sulle attività di inséma.\n\nSe scegli «Sì» alla domanda sul ponte dei 100, pubblichiamo sul sito solo il tuo nome e l'iniziale del cognome.\n\nNon vendiamo né cediamo i tuoi dati, non li usiamo per pubblicità e non facciamo profilazione." },
      { titolo: "Su quale base", testo: "Il tuo consenso (art. 6.1.a e art. 9.2.a GDPR). Il consenso per il ponte dei 100 è separato: puoi entrare in inséma senza comparire sul sito." },
      { titolo: "Chi li vede", testo: "Solo le persone che coordinano inséma (i promotori e chi coordina i gruppi di lavoro), e solo per quello che serve a ricontattarti e organizzare le attività. Non li condividono fuori dal movimento." },
      { titolo: "Dove sono conservati", testo: "Le risposte del modulo arrivano a Google Moduli e Fogli Google (Google Ireland Limited), che li conserva per nostro conto. Google può trasferire dati negli Stati Uniti con le garanzie previste dal GDPR (Data Privacy Framework UE-USA e clausole contrattuali tipo). Quando ti scriviamo su WhatsApp vale anche l'informativa di WhatsApp." },
      { titolo: "Per quanto tempo", testo: "Fino al 31 dicembre 2027, poi li cancelliamo. Prima, se ce lo chiedi o se ritiri il consenso." },
      { titolo: "Devi per forza darceli?", testo: "No. Ma senza nome, telefono e quartiere non possiamo ricontattarti. L'email e le altre risposte sono facoltative. Il modulo è riservato a chi ha almeno 18 anni." },
      { titolo: "I tuoi diritti", testo: "Puoi chiederci in ogni momento di vedere i tuoi dati, correggerli, cancellarli, limitarne l'uso, riceverli in un formato leggibile o opporti al loro uso. Puoi ritirare il consenso quando vuoi: vale da quel momento in poi. Basta scrivere a [info@insemacomo.it](mailto:info@insemacomo.it).\n\nSe pensi che non abbiamo rispettato le regole, puoi fare reclamo al [Garante per la protezione dei dati personali](https://www.garanteprivacy.it)." },
      { titolo: "Il sito e i cookie", testo: "Questo sito non usa cookie, né strumenti di statistica o di pubblicità. Alcune funzioni (come la missione delle 15 persone) salvano piccole informazioni solo nel tuo browser: non ci vengono mai inviate e puoi cancellarle quando vuoi dalle impostazioni del browser.\n\nI caratteri tipografici sono ospitati sul sito stesso. Il sito è pubblicato con GitHub Pages (GitHub Inc.), che per motivi di sicurezza registra l'indirizzo IP di chi visita. I link verso Instagram e WhatsApp portano a servizi con regole proprie." },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* AIUTACI                                                            */
  /* ------------------------------------------------------------------ */
  aiutaci: {
    titoloPagina: "Aiutaci · inséma",
    descrizione: "Diventa uno dei 100 pionieri di inséma a Como: volantinaggio, eventi, comunicazione, idee. Partecipare è volontario e ogni aiuto conta.",

    hero: {
      sopratitolo: "Siamo audaci, non stupidi.",
      titolo: "Cerchiamo 100 pionieri. Ci servi tu.",
      testo: "Sappiamo che da soli non ce la facciamo. Nessun obbligo: partecipare è totalmente volontario e ogni aiuto conta. Anche solo venire alle riunioni è preziosissimo.",
    },

    gruppi: {
      titolo: "Scegli dove dare una mano",
      testo: "Tre gruppi, sette aree di lavoro. Tocca quelle che ti interessano: le aggiungiamo al modulo qui sotto.",
      lista: [
        { nome: "Strada", testo: "Volantinaggio, attacchinaggio, banchetti in piazza." },
        { nome: "Eventi", testo: "Organizzare gli incontri dal vivo." },
        { nome: "Territorio", testo: "Contatti con le associazioni, mappatura di spazi e problemi nei quartieri." },
        { nome: "Social", testo: "Video e contenuti per i social." },
        { nome: "Strategia", testo: "Piano editoriale, linea comunicativa, rapporti con la stampa." },
        { nome: "Programma", testo: "Scrivere il programma e preparare le nostre iniziative." },
        { nome: "Fondi", testo: "Raccolta fondi. Perché siamo poveri. E indipendenti." },
      ],
    },

    appuntamenti: {
      titolo: "Prossimi passi",
      lista: [
        { quando: "Metà dicembre", cosa: "Primo evento dal vivo: costruisci il tuo programma per Como, poi ne discutiamo inséma." },
        { quando: "Fine dicembre", cosa: "Almeno due o tre incontri nei quartieri." },
        { quando: "Inizio 2027", cosa: "Chiudiamo la lista e il programma." },
        { quando: "Maggio 2027", cosa: "Si vota. Ghe la fèm." },
      ],
    },

    modulo: {
      titolo: "Diventa uno dei 100",
      sottotitolo: "Ci vogliono due minuti. Poi ti scriviamo su WhatsApp per conoscerci.",
      nome: "Nome e cognome *",
      email: "Email",
      telefono: "Telefono / WhatsApp *",
      quartiere: "Quartiere o paese *",
      fonte: "Chi ti ha parlato di inséma?",
      messaggio: "Raccontaci qualcosa: un'idea, un problema del tuo quartiere, una storia…",
      // I testi delle opzioni qui sotto devono essere IDENTICI al Google Form
      esserci: {
        domanda: "Come vuoi esserci? *",
        opzioni: [
          "Ci sto: voglio essere uno dei 100 fondatori",
          "Tienimi dentro: per ora voglio solo restare aggiornato/a",
        ],
        // Come le opzioni si leggono sul sito (stesso ordine). Se una riga è
        // vuota si usa il testo del Form qui sopra, che resta quello inviato.
        etichette: [
          "Ci sto: voglio essere uno dei 100 pionieri",
          "",
        ],
      },
      gruppi: "Dove ti piacerebbe dare una mano?",
      // opzioni del Google Form per i gruppi (devono iniziare con il nome del gruppo)
      gruppiForm: [
        "Strada: volantinaggio, banchetti in piazza",
        "Eventi: organizzare gli incontri dal vivo",
        "Territorio: associazioni, problemi e spazi dei quartieri",
        "Social: video e contenuti",
        "Strategia: comunicazione e rapporti con la stampa",
        "Programma: scrivere le proposte",
        "Fondi: raccolta fondi",
      ],
      quando: {
        domanda: "Quando ti possiamo sentire più facilmente?",
        opzioni: ["Mattina", "Pausa pranzo", "Pomeriggio", "Sera", "Weekend"],
      },
      ponte: {
        domanda: "Vuoi che il tuo nome compaia sul sito? *",
        opzioni: ["Sì", "No, preferisco di no"],
      },
      // Testo della casella del consenso sul sito
      privacy: "Ho almeno 18 anni, ho letto l'[informativa privacy](privacy.html) e acconsento esplicitamente al trattamento dei miei dati, compresi quelli che rivelano il mio interesse per un movimento politico, per essere ricontattat* da inséma.",
      // Testo dell'opzione «Privacy» nel Google Form: deve essere IDENTICO a quello del Form.
      // Quando cambiate il testo nel Form, copiatelo anche qui.
      privacyForm: "Ho almeno 18 anni, ho letto l'informativa privacy (insemacomo.it/privacy.html) e acconsento esplicitamente al trattamento dei miei dati, compresi quelli che rivelano il mio interesse per un movimento politico, per essere ricontattat* da inséma.",
      bottone: "Invia",
      invio: "Invio in corso…",
      grazie: "Ci sei! Presto ti scriviamo su WhatsApp. Benvenuto/a in inséma. ✦",
      linkGoogle: "Problemi con il modulo? [Compilalo su Google Form](https://docs.google.com/forms/d/e/1FAIpQLSd6VHLFVD1uKX4RG5EZM5__KqEbWXgp0ICdydTYcFML3_R7hA/viewform)",
      grazieMail: "Si sta aprendo la tua app di posta con il messaggio già scritto: premi «Invia» e ci siamo.",
      errore: "Qualcosa non ha funzionato. Scrivici a",
    },

    fondi: {
      titolo: "Sostienici",
      testo: "Non abbiamo grandi finanziamenti, ogni euro conta.",
      bottone: "Dona",
      senzaLink: "Le donazioni apriranno presto. Se vuoi contribuire già ora, scrivici.",
    },
  },
};
