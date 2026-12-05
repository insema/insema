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
    ],
    bottoneMenu: { testo: "Unisciti ai 100", link: "aiutaci.html#modulo" },

    // Le parole che scorrono nella fascia colorata
    fascia: ["inséma", "Ghe la fèm", "Una cà per tücc", "Nissün resta indree", "Andèm", "Sem chì"],

    footer: {
      motto: "Una Como che cresce senza lasciare indietro nessuno.",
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
    attuali: 17,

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
        "Luca Morici",
        "Martino Oricchio",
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
    attuali: 55,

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
      testo: "Quattro aree per il futuro di Como, più una regola: ogni euro pubblico deve essere chiaro a tutti.",
      // le schede vengono dal Programma (vedi più sotto)
      link: { testo: "Tutto il programma →", link: "programma.html" },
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
    },

    // I promotori: non compaiono più come schede, ma restano contati
    // e con il loro nome nel ponte dei 100.
    persone: {
      dialetto: { frase: "Sem chì", traduzione: "siamo qui" },
      nota: "",
      // Per aggiungere una foto: mettete il file nella cartella img/persone/
      // e scrivete il percorso, es. foto: "img/persone/ilaria.jpg"
      lista: [
        { nome: "Alessandro Cecconi", foto: "", frase: "" },
        { nome: "Camilla Pizzi", foto: "", frase: "" },
        { nome: "Chiara Guggiari", foto: "", frase: "" },
        { nome: "Claudia Bertolini", foto: "", frase: "" },
        { nome: "Ilaria Grignoli", foto: "", frase: "" },
        { nome: "Michele Mandaglio", foto: "", frase: "" },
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
    },
  },

  /* ------------------------------------------------------------------ */
  /* PROGRAMMA                                                          */
  /* ------------------------------------------------------------------ */
  programma: {
    titoloPagina: "Programma · inséma",
    descrizione: "Il programma di inséma per Como: casa, servizi, lavoro, sviluppo e conti chiari. Proposte di buon senso da costruire inséma.",

    // false = il programma non si vede: la pagina Programma e le pagine dei
    // capitoli mostrano «Uscirà a breve», e in home non ci sono le schede.
    // Quando è pronto, scrivete true. I testi qui sotto restano dove sono.
    pubblicato: false,
    prossimamente: {
      sopratitolo: "Il programma",
      titolo: "Uscirà a breve.",
      testo: "A dicembre facciamo il primo evento dal vivo: ognuno costruisce il suo programma per Como, poi ne discutiamo inséma.",
      bottone: { testo: "Voglio esserci", link: "aiutaci.html#modulo" },
    },

    hero: {
      sopratitolo: "Il programma",
      titolo: "Per una Como che cresce*",
      sottotitolo: "*senza lasciare indietro nessuno",
      testo: "Non partiamo da zero: un pezzo di programma esiste già. Sono proposte di base, da sviluppare, discutere e completare ==inséma==.",
    },

    racconto: {
      dialetto: { frase: "Alura…", traduzione: "allora…" },
      titolo: "Partiamo da qui",
      testo: `Como è una città bellissima che sta diventando difficile da vivere. Comprare o affittare casa costa come in poche altre città della Lombardia. Il turismo cresce, ma il lavoro che crea è spesso stagionale e pagato poco. Intanto ci sono aree abbandonate da decenni e soldi in bilancio che restano fermi.

Chi ha tra i 25 e i 40 anni spesso se ne va, chi resta fa fatica. Sembra quasi che Como abbia saltato una generazione.

Noi pensiamo che si possa fare diversamente. Con proposte che non sono radicali, ma di buon senso: case che le persone possano permettersi, servizi che aiutano davvero, un lavoro che permetta di vivere qui tutto l'anno, una crescita che non lasci indietro nessuno.`,
    },

    titoloCapitoli: "Cinque capitoli",

    nota: "Il programma è in costruzione. I numeri che trovi descrivono i problemi di oggi; le soluzioni le stiamo ancora scrivendo e verificando, anche con te.",

    cta: {
      titolo: "Scrivilo con noi",
      testo: "A dicembre facciamo il primo evento dal vivo: ognuno costruisce il suo programma per Como, poi ne discutiamo inséma.",
      bottone: { testo: "Voglio esserci", link: "aiutaci.html#modulo" },
    },

    // Testi fissi delle pagine dei singoli temi
    etichette: {
      problema: "Il problema",
      proposte: "Cosa vogliamo fare",
      diciLaTua: "Ti manca qualcosa? Hai un'idea migliore?",
      diciLaTuaTesto: "Il programma lo scriviamo inséma. Raccontaci cosa ne pensi.",
      diciLaTuaBottone: "Dicci la tua",
      tornaAlProgramma: "← Tutto il programma",
      prossimo: "Prossimo capitolo",
    },

    /* ---- I CAPITOLI ------------------------------------------------
       colore: crema | rosa | bianco | giallo | blu
       Regola: numeri solo per descrivere i problemi, non le soluzioni.
    ------------------------------------------------------------------ */
    temi: [

      /* ============ 01 CASA ============ */
      {
        id: "casa",
        illustrazione: "img/ill/cittaq-vino.webp",
        pagina: "programma-casa.html",
        numero: "01",
        colore: "crema",
        titolo: "Casa",
        slogan: "Case che puoi permetterti",
        claim: "Restare a Como deve essere possibile.",
        dialetto: { frase: "Una cà per tücc", traduzione: "una casa per tutti" },
        anteprima: "Case pubbliche, aiuti per affitto e acquisto, regole più giuste per gli affitti brevi.",

        problema: {
          testo: `Chi fa un lavoro normale non riesce più a comprare casa in città, e trovarne una in affitto è sempre più difficile. Gli appartamenti diventano alloggi per turisti, e chi è nato qui è costretto ad andarsene.

Lo sentiamo in ogni intervista: Como costa sempre di più e spinge fuori i suoi residenti storici. Ma se si tolgono le persone che ci abitano, le città smettono di esistere.`,
          numeri: [
            { valore: "3.320 €", testo: "al metro quadro: il prezzo medio richiesto per comprare casa. Solo Milano è più cara in Lombardia.", fonte: "Immobiliare.it, settembre 2026" },
            { valore: "+26%", testo: "rispetto alla media dei capoluoghi lombardi.", fonte: "Immobiliare.it, settembre 2026" },
            { valore: "400 € → 1.000 €", testo: "lo stesso appartamento in via Garibaldi: prima 400 € al mese in affitto, oggi 1.000 € a settimana su Airbnb.", fonte: "Testimonianza raccolta da inséma" },
          ],
          grafico: {
            tipo: "classifica",
            titolo: "Quanto costa comprare casa?",
            unita: "€/m², prezzi medi richiesti nei capoluoghi",
            evidenzia: "Como",
            media: { valore: 2627, etichetta: "media 2.627" },
            dati: [
              ["Milano", 5665], ["Como", 3320], ["Monza", 3288], ["Bergamo", 2924],
              ["Lecco", 2624], ["Pavia", 2544], ["Brescia", 2356], ["Lodi", 2168],
              ["Varese", 1947], ["Mantova", 1683], ["Cremona", 1572], ["Sondrio", 1434],
            ],
            fonte: "Fonte: Immobiliare.it, prezzi medi richiesti nei comuni capoluogo, settembre 2026.",
          },
        },

        proposte: [
          { titolo: "Rimettere in uso le case comunali vuote", testo: "Ci sono alloggi del Comune sfitti. Li sistemiamo e li riassegniamo a chi ne ha bisogno." },
          { titolo: "Nuove case a prezzi accessibili", testo: "Il Comune recupera e acquista alloggi da affittare a canoni sostenibili, un pezzo alla volta." },
          { titolo: "Un fondo per le giovani famiglie", testo: "Un aiuto concreto per chi vuole comprare o affittare casa e costruirsi una vita a Como." },
          { titolo: "Il Comune fa da garante", testo: "Garanzie sugli affitti, così chi ha una casa la affitta con più tranquillità a chi vive e lavora qui." },
          { titolo: "Tasse più giuste sulla casa", testo: "Chi tiene le case vuote paga di più, chi affitta a canone concordato paga di meno. E gli affitti brevi contribuiscono come le altre attività." },
          { titolo: "Case per chi lavora nel turismo", testo: "Foresterie per i lavoratori stagionali, dentro il piano casa." },
        ],
      },

      /* ============ 02 SERVIZI ============ */
      {
        id: "servizi",
        illustrazione: "img/ill/persone-blu.webp",
        pagina: "programma-servizi.html",
        numero: "02",
        colore: "rosa",
        titolo: "Servizi",
        slogan: "Bus e nido gratis",
        claim: "Una città che si prende cura di te.",
        dialetto: { frase: "Nissün resta indree", traduzione: "nessuno resta indietro" },
        anteprima: "Mezzi pubblici gratis, nido gratis per tutti, aiuto vicino per chi si prende cura di qualcuno.",

        problema: {
          testo: `Muoversi in città senza auto è sempre più complicato. Avere un figlio piccolo costa tantissimo, e chi si prende cura di un genitore anziano spesso è lasciato solo, tra costi alti e lavoro in nero.

Sono i servizi a fare la differenza tra una città dove si sopravvive e una dove si vive bene.`,
          numeri: [
            { valore: "313-341 €", testo: "quanto costa oggi un abbonamento annuale ai bus urbani di Como.", fonte: "ASF, Carta della mobilità 2026" },
            { valore: "1.200 €", testo: "al mese, più i contributi: quanto può costare una badante a una famiglia.", fonte: "Il Resto del Carlino / Confabitare" },
          ],
        },

        proposte: [
          { titolo: "Mezzi pubblici gratis", testo: "Bus gratis per i giovani e per chi lavora con un reddito basso. Partiamo con una sperimentazione, come ha fatto Brescia per i ragazzi." },
          { titolo: "Nido gratis per tutte le famiglie", testo: "Nei nidi comunali, senza pesare di più sul bilancio, usando bene il bonus nido nazionale." },
          { titolo: "Più diritti per chi lavora nei nidi", testo: "Nei nidi in convenzione: contratto nazionale e una paga dignitosa." },
          { titolo: "La badante di condominio", testo: "Una persona formata e in regola segue più famiglie dello stesso palazzo: costa molto meno, e nessuno resta solo. Funziona già a Bologna e Milano." },
          { titolo: "Tate di quartiere", testo: "Baby sitter di prossimità, formate e in regola, per le sere e le emergenze." },
          { titolo: "Sport per tutti", testo: "Riaprire la piscina di Muggiò e completare il centro sportivo di via del Dos." },
          { titolo: "Un centro per tutte le età", testo: "La ex bocciofila diventa un centro interculturale e intergenerazionale. I campi da bocce restano." },
        ],
      },

      /* ============ 03 LAVORO ============ */
      {
        id: "lavoro",
        illustrazione: "img/ill/merca-blu.webp",
        pagina: "programma-lavoro.html",
        numero: "03",
        colore: "bianco",
        titolo: "Lavoro",
        slogan: "Una paga giusta",
        claim: "Chi lavora per Como deve poterci vivere tutto l'anno.",
        dialetto: { frase: "Laurà tütt l'ann", traduzione: "lavorare tutto l'anno" },
        anteprima: "Salario minimo comunale, un tavolo per il turismo, più tutele per gli stagionali.",

        problema: {
          testo: `Como punta su un turismo extra lusso. Il turismo è importante, ma il lavoro che crea è spesso stagionale e pagato meno della media. Chi serve ai tavoli d'estate rischia di non potersi permettere di vivere nella città in cui lavora.

Una città che vive di una sola cosa è una città fragile.`,
          numeri: [
            { valore: "−35%", testo: "il reddito medio di chi lavora nel turismo rispetto alla media italiana.", fonte: "Istat, Conto satellite del turismo 2023" },
            { valore: "−30%", testo: "la produzione per addetto nel turismo rispetto alla media.", fonte: "Istat, Conto satellite del turismo 2023" },
          ],
          grafico: {
            tipo: "confronto",
            titolo: "Bene, no? Insomma.",
            gruppi: [
              { titolo: "Reddito medio annuo", a: ["turismo", 17709, "17.709 €"], b: ["media", 27200, "circa 27.200 €"], nota: "il 35% in meno" },
              { titolo: "Produzione per addetto", a: ["turismo", 99015, "99.015 €"], b: ["media", 141839, "141.839 €"], nota: "il 30% in meno" },
            ],
            fonte: "Dati Italia. Fonte: Istat, CST 2023. La media del reddito è una stima inséma a partire dal −35% indicato da Istat.",
          },
        },

        proposte: [
          { titolo: "Salario minimo comunale", testo: "Negli appalti del Comune nessuno sotto una paga oraria minima, come già fanno Firenze, Genova e Napoli." },
          { titolo: "Un tavolo per il turismo", testo: "Sindacati, imprese, ente bilaterale e comuni del lago allo stesso tavolo, per un contratto integrativo territoriale." },
          { titolo: "Un paracadute per gli stagionali", testo: "Un fondo che allunga la disoccupazione dei lavoratori stagionali, come in Trentino, pagato da imprese e lavoratori." },
          { titolo: "Da stagionale ad annuale", testo: "Sgravi per chi trasforma i contratti stagionali in contratti tutto l'anno." },
          { titolo: "Stagioni più lunghe", testo: "Eventi d'inverno per dare lavoro anche fuori dall'estate." },
        ],
      },

      /* ============ 04 SVILUPPO ============ */
      {
        id: "sviluppo",
        illustrazione: "img/ill/persone-oceano.webp",
        pagina: "programma-sviluppo.html",
        numero: "04",
        colore: "giallo",
        titolo: "Sviluppo",
        slogan: "Energia e spazi per tutti",
        claim: "Crescere non vuol dire solo più turisti.",
        dialetto: { frase: "Andèm!", traduzione: "andiamo!" },
        anteprima: "Comunità energetiche di quartiere, aree abbandonate restituite alla città, lavoro qualificato.",

        problema: {
          testo: `Como ha spazi enormi fermi da decenni, mentre le bollette pesano sempre di più sulle famiglie. E quasi tutto il futuro della città sembra affidato al turismo.

Crescere vuol dire anche energia pulita e più economica, spazi restituiti ai quartieri, nuovo lavoro qualificato insieme a università e imprese del territorio.`,
          numeri: [
            { valore: "1.300 €", testo: "all'anno: quanto spende di gas una famiglia tipo.", fonte: "ARERA, aprile 2026" },
            { valore: "44 anni", testo: "che l'area Ticosa aspetta di essere rigenerata.", fonte: "" },
            { valore: "2 aste", testo: "andate deserte per vendere il Politeama.", fonte: "La Provincia di Como, 2026" },
          ],
        },

        proposte: [
          { titolo: "Como Energia di Quartiere", testo: "Una comunità energetica per tutta la città: pannelli su scuole, impianti sportivi, parcheggi e condomini, e bollette più leggere per chi aderisce. Una testa, un voto. Più vantaggi a chi ha di meno." },
          { titolo: "Luce e gas comprati insieme", testo: "Un gruppo d'acquisto per pagare meno l'energia." },
          { titolo: "Uno sportello per i condomini", testo: "Progetti, pratiche e incentivi per isolare le case e cambiare le caldaie, in un posto solo." },
          { titolo: "Calore di quartiere", testo: "Chiediamo di estendere il teleriscaldamento ai quartieri, con una tariffa sociale." },
          { titolo: "Ticosa", testo: "Rivedere il piano attuale: più verde e più servizi per la città." },
          { titolo: "Politeama", testo: "Fermare la vendita e farne un teatro e uno spazio culturale, con un azionariato popolare come a Prato." },
          { titolo: "Parco della Valle Cosia", testo: "Un parco che unisce Camerlata, Albate e Muggiò, progettato con università e quartieri." },
          { titolo: "Un hub per l'innovazione", testo: "Agricoltura high tech e riciclo in un'area dismessa, con università, ComoNExT e fondi europei." },
          { titolo: "Aree ferme, usi temporanei", testo: "Nelle aree private abbandonate, subito sport, spazi per i giovani e mercati." },
        ],
      },

      /* ============ 05 CONTI E TRASPARENZA ============ */
      {
        id: "conti",
        illustrazione: "img/ill/media-perla.webp",
        pagina: "programma-conti.html",
        numero: "05",
        colore: "blu",
        titolo: "Conti chiari",
        slogan: "Una politica che dà e che risponde",
        claim: "Chi governa la città dà per primo.",
        dialetto: { frase: "I danée de tücc", traduzione: "i soldi di tutti" },
        anteprima: "Come si paga tutto questo, chi paga, e come ve lo raccontiamo.",

        problema: {
          testo: `Como ha risorse, ma non le usa. Mancano un'idea di città e la capacità di trasformare i soldi in progetti. E la politica, spesso, parla più di quanto ascolti.

Per noi ogni proposta deve dire quanto costa, da dove arrivano i soldi e quando parte. E chi governa deve rendere conto, davvero.`,
          numeri: [
            { valore: "39,1 milioni", testo: "di avanzo libero nel bilancio del Comune: soldi disponibili che non vengono spesi.", fonte: "Comune di Como, rendiconto 2025" },
          ],
        },

        proposte: [
          { titolo: "Usare bene i soldi che ci sono", testo: "L'avanzo del Comune investito in casa, servizi ed energia, con un piano chiaro su cinque anni." },
          { titolo: "Un ufficio per i fondi europei", testo: "Per portare a Como bandi europei e regionali, insieme a Politecnico e Insubria." },
          { titolo: "I turisti contribuiscono di più", testo: "L'imposta di soggiorno finanzia turismo, cultura, pulizia e servizi." },
          { titolo: "Pagare tutti per pagare meno", testo: "Più lotta all'evasione di IMU e TARI e una revisione attenta della spesa." },
          { titolo: "Chi governa dà per primo", testo: "Un taglio progressivo alle indennità della Giunta: chi prende di più, dà di più. Quello che si risparmia va al welfare di quartiere." },
          { titolo: "Riunioni pubbliche nei quartieri", testo: "Partendo da quelli dove si vota meno: lo stato dei progetti, i soldi spesi, poi la parola a chi c'è. Risposta scritta a ogni domanda." },
          { titolo: "Un patto di integrità", testo: "Niente donazioni da grandi gruppi, alberghi, immobiliari, costruttori o da chi lavora con il Comune. Ogni donazione pubblicata online. Nessun incarico nelle società del Comune, durante e dopo il mandato." },
          { titolo: "Se i soldi sono meno", testo: "Abbiamo già deciso cosa difendiamo per primo: casa, lavoro e welfare di quartiere." },
        ],
      },
    ],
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
    titoloPagina: "Foto · inséma",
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
    hero: {
      sopratitolo: "Area stampa",
      titolo: "Dicono di noi.",
      testo: "Articoli, comunicati e materiali per chi racconta inséma.",
    },
    articoli: { titolo: "Dicono di noi", leggi: "Leggi l'articolo →", vuoto: "Ancora nessun articolo." },
    comunicati: { titolo: "I nostri comunicati", apri: "Apri →", vuoto: "Ancora nessun comunicato." },
    contatto: { titolo: "Contatti per la stampa", testo: "Per interviste, informazioni e materiali scrivici." },
    kit: { titolo: "Kit stampa", testo: "Logo, presentazioni e foto da usare liberamente, citando inséma." },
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
      sottotitolo: "Ci vogliono due minuti. Entro 48 ore ti scriviamo su WhatsApp per conoscerci.",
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
      grazie: "Ci sei! Entro 48 ore ti scriviamo su WhatsApp. Benvenuto/a in inséma. ✦",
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
