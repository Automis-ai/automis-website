// Domande del modulo di avvio (/it/avvio). Ricavate dal flusso reale dell'assistente
// social (commenti + messaggi privati): ogni opzione `default: true` e' quella che
// gira nella demo, cosi' il cliente cambia solo cio' che non gli torna.
// Tipi: single (una scelta), multi (piu' scelte), text, textarea.
// `other`: campo libero sotto la domanda (true = "Note o eccezioni", stringa = placeholder).
// `showIf`: { id, in: [...] } mostra la domanda solo se la risposta a `id` e' tra quelle.

export const SECTIONS = [
  {
    id: "canali",
    title: "Dove lavora l'assistente",
    questions: [
      {
        id: "canali",
        type: "multi",
        label: "Su quali canali deve rispondere?",
        options: [
          { value: "fb_commenti", label: "Commenti su Facebook", default: true },
          { value: "ig_commenti", label: "Commenti su Instagram", default: true },
          { value: "fb_privati", label: "Messaggi privati su Facebook (Messenger)", default: true },
          { value: "ig_privati", label: "Messaggi privati su Instagram", default: true },
        ],
      },
      {
        id: "dove",
        type: "single",
        label: "Su quali contenuti?",
        options: [
          { value: "tutto", label: "Tutti i post e tutte le inserzioni", default: true },
          { value: "solo_ads", label: "Solo le inserzioni" },
          { value: "alcuni", label: "Solo alcuni post o inserzioni" },
        ],
        other: "Se solo alcuni: incollate i link",
      },
      {
        id: "ads_regole",
        type: "single",
        label: "Inserzioni e post normali: stesse regole?",
        help: "Possiamo dare regole diverse ai commenti sotto le inserzioni (testi, messaggio privato sì o no, cosa nascondere).",
        options: [
          { value: "uguali", label: "Stesse regole per tutto", default: true },
          { value: "diverse", label: "Regole diverse per le inserzioni (ne parliamo nella call di avvio)" },
        ],
        other: "Cosa vorreste diverso sulle inserzioni?",
      },
      {
        id: "partenza",
        type: "single",
        label: "Come partiamo?",
        options: [
          { value: "supervisionata", label: "Prima settimana controllata: rivediamo noi le risposte, poi in automatico", default: true },
          { value: "automatica", label: "In automatico da subito" },
        ],
      },
      {
        id: "velocita",
        type: "single",
        label: "Quanto presto deve rispondere?",
        options: [
          { value: "secondi", label: "Dopo pochi secondi", default: true },
          { value: "minuti", label: "Dopo 2-3 minuti, per sembrare più naturale" },
        ],
      },
      {
        id: "quando",
        type: "single",
        label: "In quali orari risponde?",
        options: [
          { value: "sempre", label: "Sempre, 24 ore su 24, anche nei weekend", default: true },
          { value: "ufficio", label: "Solo in orario di ufficio" },
          { value: "fuori_avviso", label: "Fuori orario solo un messaggio: \"vi rispondiamo appena riapriamo\"" },
        ],
      },
    ],
  },

  {
    id: "commenti",
    title: "Commenti pubblici",
    intro: "Per ogni tipo di commento scegliete cosa fa l'assistente.",
    questions: [
      {
        id: "c_interesse",
        type: "single",
        label: "Domande e interesse (costi, sedi, \"come funziona\", \"INFO\")",
        options: [
          { value: "pubblica_privato", label: "Risposta pubblica + messaggio privato", default: true },
          { value: "solo_privato", label: "Solo messaggio privato" },
          { value: "solo_pubblica", label: "Solo risposta pubblica" },
          { value: "ignora", label: "Nessuna risposta" },
        ],
      },
      {
        id: "c_testi",
        type: "single",
        label: "Chi scrive le risposte pubbliche?",
        options: [
          { value: "ia_riserva", label: "L'IA, nel vostro stile, con testi fissi di riserva se esce dalle regole", default: true },
          { value: "fissi", label: "Solo testi fissi approvati da voi" },
        ],
        other: "Testi fissi che usate già (facoltativo)",
      },
      {
        id: "c_tema",
        type: "single",
        label: "Commento con solo il nome di un servizio o di un tema",
        options: [
          { value: "interesse", label: "È interesse: risposta + messaggio privato", default: true },
          { value: "ignora", label: "Nessuna risposta" },
        ],
      },
      {
        id: "c_caso",
        type: "single",
        label: "Domande sul caso personale (\"posso farlo?\", \"mi spetta?\", \"con i miei anni...\")",
        options: [
          { value: "neutra", label: "Nessun parere: risposta neutra + messaggio privato, risponde il vostro esperto", default: true },
          { value: "ignora", label: "Nessuna risposta" },
        ],
      },
      {
        id: "c_sfiducia",
        type: "single",
        label: "Sfiducia (\"le regole cambiano sempre\", \"tanto è inutile\")",
        options: [
          { value: "rispondi", label: "Risposta calma + messaggio privato", default: true },
          { value: "ignora", label: "Nessuna risposta" },
        ],
      },
      {
        id: "c_fuori",
        type: "single",
        label: "Temi che non trattate",
        options: [
          { value: "ignora", label: "Nessuna risposta", default: true },
          { value: "non_trattiamo", label: "Risposta gentile: \"non ce ne occupiamo\"" },
          { value: "privato", label: "Portarli comunque in privato" },
        ],
        other: "Elencate i temi che non trattate",
      },
      {
        id: "c_insulti",
        type: "single",
        label: "Insulti e parolacce",
        options: [
          { value: "ignora", label: "Nessuna risposta, il commento resta visibile", default: true },
          { value: "nascondi", label: "Nascondere il commento" },
          { value: "nascondi_avvisa", label: "Nascondere e avvisare il team" },
        ],
        other: "Parole da considerare insulti nel vostro settore (facoltativo)",
      },
      {
        id: "c_insulto_domanda",
        type: "single",
        label: "Insulto con dentro una domanda vera (\"siete dei ladri, ma quanto costa?\")",
        options: [
          { value: "domanda_avvisa", label: "Rispondere solo alla domanda e avvisare il team", default: true },
          { value: "ignora", label: "Nessuna risposta" },
          { value: "nascondi", label: "Nascondere il commento" },
        ],
      },
      {
        id: "c_negativi",
        type: "single",
        label: "Esperienze negative e recensioni scritte nei commenti",
        options: [
          { value: "silenzio_avvisa", label: "Nessuna risposta pubblica, email di avviso al team", default: true },
          { value: "calma_privato", label: "Risposta pubblica calma + invito in privato + avviso al team" },
          { value: "privato", label: "Solo un messaggio privato di ascolto + avviso al team" },
          { value: "nascondi", label: "Nascondere il commento + avviso al team" },
        ],
      },
      {
        id: "c_sarcasmo",
        type: "single",
        label: "Sarcasmo e provocazioni",
        options: [
          { value: "ignora", label: "Nessuna risposta", default: true },
          { value: "calma", label: "Una risposta calma" },
          { value: "avvisa", label: "Nessuna risposta, ma avviso al team" },
        ],
      },
      {
        id: "c_cortesia",
        type: "single",
        label: "Complimenti, saluti, emoji, amici taggati",
        options: [
          { value: "ignora", label: "Nessuna risposta", default: true },
          { value: "grazie", label: "Un breve grazie" },
        ],
      },
      {
        id: "c_gia_scritto",
        type: "single",
        label: "\"Vi ho già scritto in privato\" / \"a che punto è la mia pratica?\"",
        options: [
          { value: "breve_avvisa", label: "Breve risposta \"ti rispondiamo in privato\" + avviso al team", default: true },
          { value: "avvisa", label: "Solo avviso al team" },
          { value: "ignora", label: "Nessuna risposta" },
        ],
      },
      {
        id: "c_richiamo",
        type: "single",
        label: "\"Nessuno mi ha richiamato\"",
        options: [
          { value: "tempi_avvisa", label: "Risposta con i tempi di ricontatto + avviso al team", default: true },
          { value: "avvisa", label: "Solo avviso al team" },
          { value: "ignora", label: "Nessuna risposta" },
        ],
      },
      {
        id: "c_gia_in_chat",
        type: "single",
        label: "Chi commenta di nuovo mentre è già in chat con l'assistente",
        options: [
          { value: "rimanda", label: "\"Ti abbiamo già scritto in privato, controlla i messaggi\", senza un nuovo messaggio", default: true },
          { value: "ignora", label: "Nessuna risposta" },
        ],
      },
      {
        id: "c_recensioni",
        type: "single",
        label: "Domande sull'affidabilità (\"siete seri?\", \"recensioni?\")",
        options: [
          { value: "cita", label: "Citare la vostra valutazione (indicate quale qui sotto)", default: true },
          { value: "no_numeri", label: "Rispondere senza citare numeri" },
        ],
        other: "Valutazione e link da citare (es. 4,6 su Trustpilot)",
      },
    ],
  },

  {
    id: "contenuti",
    title: "Cosa può dire",
    intro: "L'assistente dice solo quello che ci date voi. Dove sul sito e sui social ci sono versioni diverse, ci serve quella giusta.",
    questions: [
      {
        id: "k_servizi",
        type: "textarea",
        label: "I vostri servizi, in poche righe (o il link alla pagina che li descrive)",
      },
      {
        id: "k_prezzi",
        type: "single",
        label: "Cosa dice sui prezzi?",
        options: [
          { value: "mai_cifre", label: "Mai cifre: \"ogni situazione è diversa, vi facciamo un preventivo personalizzato\"", default: true },
          { value: "da", label: "Un prezzo di partenza (scrivetelo qui sotto)" },
          { value: "chiamata", label: "Rimanda sempre alla chiamata con l'esperto" },
        ],
        other: "Prezzo di partenza o frase esatta da usare",
      },
      {
        id: "k_gratis",
        type: "single",
        label: "Il primo contatto con voi (chiamata o colloquio) è gratuito?",
        options: [
          { value: "si", label: "Sì, gratuito e senza impegno" },
          { value: "no", label: "No, è a pagamento" },
          { value: "dipende", label: "Dipende (spiegate qui sotto)" },
        ],
        other: true,
      },
      {
        id: "k_sedi",
        type: "textarea",
        label: "Sedi e uffici da citare",
        placeholder: "Indirizzi, se ricevete di persona, se seguite anche a distanza (telefono, videochiamata)",
      },
      {
        id: "k_tempi",
        type: "text",
        label: "Entro quanto ricontattate chi lascia i dati?",
        placeholder: "Es. entro 48 ore lavorative",
      },
      {
        id: "k_numeri",
        type: "textarea",
        label: "Numeri che possiamo citare (clienti seguiti, anni di attività, valutazioni)",
        help: "Usiamo solo questi. Se preferite che non citi numeri, lasciate vuoto.",
      },
      {
        id: "k_faq",
        type: "textarea",
        rows: 6,
        label: "Le domande che vi fanno più spesso, e come rispondete",
      },
      {
        id: "k_vietati",
        type: "textarea",
        label: "Cosa non deve mai dire o promettere",
        help: "Già escluso di base: pareri sul caso personale, importi, date e requisiti, promesse di risultati, richiesta di documenti o codici, altre aziende.",
        placeholder: "Aggiungete quello che vale per voi",
      },
      {
        id: "k_documenti",
        type: "textarea",
        label: "Documenti utili (listino, FAQ interne, script del vostro team)",
        placeholder: "Incollate i link (Google Drive, Dropbox...) o scriveteci che li mandate via email",
      },
    ],
  },

  {
    id: "tono",
    title: "Tono e identità",
    questions: [
      {
        id: "t_nome",
        type: "single",
        label: "Come si presenta l'assistente?",
        options: [
          { value: "assistente", label: "\"L'assistente virtuale di [nome azienda]\", senza nome proprio", default: true },
          { value: "nome", label: "Con un nome proprio (scrivetelo qui sotto)" },
        ],
        other: "Nome dell'assistente",
      },
      {
        id: "t_tu",
        type: "single",
        label: "Dà del tu o del lei?",
        options: [
          { value: "tu", label: "Tu", default: true },
          { value: "lei", label: "Lei" },
        ],
      },
      {
        id: "t_voce",
        type: "single",
        label: "Parla come \"noi\" o come \"io\"?",
        options: [
          { value: "misto", label: "\"Noi\" in pubblico (la squadra), \"io\" in privato (l'assistente)", default: true },
          { value: "noi", label: "Sempre \"noi\"" },
          { value: "io", label: "Sempre \"io\"" },
        ],
      },
      {
        id: "t_professionisti",
        type: "text",
        label: "Come chiamate i vostri professionisti?",
        placeholder: "Es. esperti, consulenti, avvocati, la squadra di...",
      },
      {
        id: "t_emoji",
        type: "single",
        label: "Emoji e punti esclamativi",
        options: [
          { value: "poche", label: "Al massimo un'emoji e due punti esclamativi, solo dove servono", default: true },
          { value: "nessuna", label: "Niente emoji" },
          { value: "libere", label: "Più calde e colorate" },
        ],
      },
      {
        id: "t_lunghezza",
        type: "single",
        label: "Lunghezza delle risposte",
        options: [
          { value: "brevi", label: "Brevi: 1-2 frasi in pubblico, 2-4 in privato", default: true },
          { value: "dettagliate", label: "Più dettagliate" },
        ],
      },
      {
        id: "t_link_bio",
        type: "single",
        label: "\"Clicca il link in bio\"",
        options: [
          { value: "no", label: "Non usarlo: l'assistente scrive \"ti abbiamo scritto in privato\" e raccoglie lì i contatti", default: true },
          { value: "si", label: "Usarlo anche" },
        ],
      },
      {
        id: "t_frasi",
        type: "textarea",
        label: "Parole o frasi che usate sempre, o che non volete mai",
      },
    ],
  },

  {
    id: "privati",
    title: "Messaggi privati",
    questions: [
      {
        id: "m_primo",
        type: "single",
        label: "Dopo un commento, chi scrive per primo in privato?",
        help: "Su Instagram, chi non segue la vostra pagina riceve il messaggio nelle Richieste.",
        options: [
          { value: "assistente", label: "L'assistente scrive per primo", default: true },
          { value: "invito", label: "L'assistente invita a scrivere, ma non scrive per primo" },
        ],
      },
      {
        id: "m_struttura",
        type: "single",
        label: "Il primo messaggio privato",
        options: [
          { value: "diretto", label: "Una frase legata al commento + richiesta di telefono ed email in un solo messaggio", default: true, note: "È la struttura che con un nostro cliente porta dal 40% al 60% delle persone a lasciare i contatti." },
          { value: "domande", label: "Prima qualche domanda (scrivete quali qui sotto), poi i contatti" },
          { value: "modulo", label: "Solo il link al vostro modulo" },
        ],
        other: "Domande da fare o link al vostro modulo",
      },
      {
        id: "m_ia",
        type: "single",
        label: "Avviso \"sono un assistente virtuale\" (obbligatorio per l'AI Act europeo)",
        options: [
          { value: "standard", label: "\"Sono l'assistente virtuale di [nome azienda]\" nel primo messaggio, ripetuto ogni 30 giorni", default: true },
          { value: "vostro", label: "Un testo vostro (scrivetelo qui sotto)" },
        ],
        other: "Testo dell'avviso",
      },
      {
        id: "m_rifiuto",
        type: "single",
        label: "Se la persona non vuole lasciare i dati",
        options: [
          { value: "umano", label: "Non insistere e passare la chat a una persona", default: true },
          { value: "una_volta", label: "Chiedere ancora una volta, poi lasciar stare" },
          { value: "lascia", label: "Lasciar stare e continuare a rispondere alle domande" },
        ],
      },
      {
        id: "m_stop",
        type: "single",
        label: "Se scrive \"non contattatemi\"",
        options: [
          { value: "silenzio", label: "Silenzio, e il contatto viene segnato \"da non contattare\"", default: true },
          { value: "conferma", label: "Una breve conferma, poi silenzio" },
        ],
      },
      {
        id: "m_sollecito",
        type: "single",
        label: "Se la persona smette di rispondere",
        options: [
          { value: "no", label: "Nessun sollecito", default: true },
          { value: "uno", label: "Un promemoria dopo qualche ora (entro le 24 ore consentite da Meta)" },
        ],
      },
      {
        id: "m_allegati",
        type: "single",
        label: "Foto, vocali e allegati",
        options: [
          { value: "ignora", label: "Nessuna risposta", default: true },
          { value: "avvisa", label: "\"Non riesco ad aprire allegati e vocali, scrivimi pure qui\"" },
        ],
      },
    ],
  },

  {
    id: "contatti",
    title: "Raccolta dei contatti",
    questions: [
      {
        id: "r_campi",
        type: "multi",
        label: "Cosa chiede l'assistente",
        help: "Il nome lo prendiamo dal profilo social, senza chiederlo.",
        options: [
          { value: "telefono", label: "Telefono", default: true },
          { value: "email", label: "Email", default: true },
          { value: "fascia", label: "Fascia oraria preferita per essere richiamati (facoltativa)", default: true },
          { value: "cognome", label: "Nome e cognome" },
          { value: "professione", label: "Professione o situazione lavorativa" },
          { value: "citta", label: "Città o provincia" },
        ],
        other: "Altro da chiedere",
      },
      {
        id: "r_completo",
        type: "single",
        label: "Quando un contatto è completo?",
        options: [
          { value: "entrambi", label: "Con telefono ed email", default: true },
          { value: "uno", label: "Basta uno dei due" },
          { value: "telefono", label: "Basta il telefono" },
        ],
      },
      {
        id: "r_fascia",
        type: "single",
        label: "La fascia oraria",
        options: [
          { value: "libera", label: "Libera (\"mattina\", \"dopo le 15\")", default: true },
          { value: "fisse", label: "Le vostre fasce fisse (scrivetele qui sotto)" },
        ],
        other: "Le vostre fasce",
      },
      {
        id: "r_canale",
        type: "single",
        label: "Come ricontattate chi lascia i dati?",
        help: "Glielo diciamo nel messaggio finale.",
        options: [
          { value: "whatsapp", label: "WhatsApp" },
          { value: "telefono", label: "Telefonata" },
          { value: "email", label: "Email" },
          { value: "misto", label: "Dipende (spiegate qui sotto)" },
        ],
        other: "Nome della persona che ricontatta, se volete citarlo",
      },
      {
        id: "r_finale",
        type: "textarea",
        label: "Messaggio finale a chi ha lasciato i dati (facoltativo)",
        help: "Se lo lasciate vuoto: \"Perfetto, grazie! Ti contattiamo [canale] entro [tempi]\", con i vostri dati.",
      },
      {
        id: "r_extra",
        type: "single",
        label: "Informazioni che la persona scrive da sola (età, anno di nascita, situazione lavorativa)",
        options: [
          { value: "salva", label: "Salvarle nel contatto, così il vostro esperto le ha già", default: true },
          { value: "no", label: "Non salvarle" },
        ],
      },
      {
        id: "r_interesse",
        type: "textarea",
        label: "Categorie di interesse da mostrare nella colonna \"Interesse\" dei contatti",
        placeholder: "Es. i vostri servizi principali. Se lasciate vuoto, le ricaviamo noi dalle domande che arrivano",
      },
    ],
  },

  {
    id: "destinazione",
    title: "Dove arrivano i contatti",
    intro: "I contatti sono sempre nella vostra dashboard. Qui scegliete dove altro devono arrivare.",
    questions: [
      {
        id: "d_dove",
        type: "multi",
        label: "Oltre alla dashboard",
        options: [
          { value: "email", label: "Email al team per ogni contatto completo", default: true },
          { value: "crm", label: "Il vostro CRM o gestionale" },
          { value: "sheet", label: "Un foglio Google" },
        ],
      },
      {
        id: "d_crm",
        type: "text",
        label: "Che CRM o gestionale usate? Dove arrivano oggi i contatti del vostro modulo?",
        placeholder: "Es. HubSpot, Salesforce, gestionale interno",
        showIf: { id: "d_dove", in: ["crm"] },
      },
      {
        id: "d_email_chat",
        type: "single",
        label: "L'email per ogni contatto contiene",
        showIf: { id: "d_dove", in: ["email"] },
        options: [
          { value: "chat", label: "I dati e la conversazione completa", default: true },
          { value: "dati", label: "Solo i dati di contatto (più riservato)" },
        ],
      },
      {
        id: "d_messaggio",
        type: "single",
        label: "Messaggio automatico a chi lascia i dati, fuori dai social",
        help: "Per WhatsApp Meta fa pagare ogni messaggio e i testi vanno approvati da Meta.",
        options: [
          { value: "nessuno", label: "Nessuno" },
          { value: "email", label: "Email" },
          { value: "whatsapp", label: "WhatsApp" },
          { value: "entrambi", label: "Email e WhatsApp" },
        ],
      },
      {
        id: "d_chi",
        type: "text",
        label: "Chi ricontatta le persone (nome o team)",
      },
    ],
  },

  {
    id: "umano",
    title: "Passaggio a una persona",
    questions: [
      {
        id: "u_quando",
        type: "multi",
        label: "Quando la chat passa a una persona del vostro team?",
        options: [
          { value: "richiesta", label: "Quando chiede di parlare con una persona", default: true },
          { value: "rifiuto", label: "Quando non vuole lasciare i dati", default: true },
          { value: "arrabbiato", label: "Quando è arrabbiata o insoddisfatta" },
          { value: "non_sa", label: "Quando l'assistente non sa rispondere" },
          { value: "urgente", label: "Casi urgenti (scrivete quali qui sotto)" },
        ],
        other: "Casi urgenti o altri motivi",
      },
      {
        id: "u_passi",
        type: "single",
        label: "Quando chiede una persona, in quanti passi?",
        options: [
          { value: "1", label: "Subito" },
          { value: "2", label: "Prima \"posso aiutarti io con la maggior parte delle domande\", alla seconda richiesta passa", default: true },
          { value: "3", label: "Prima \"posso aiutarti io\", poi chiede i contatti, poi passa" },
        ],
      },
      {
        id: "u_testo",
        type: "single",
        label: "Cosa scrive quando passa la chat",
        options: [
          { value: "occupati", label: "\"I nostri esperti sono occupati, entreranno in chat appena possibile\"", default: true },
          { value: "vostro", label: "Un testo vostro (scrivetelo qui sotto)" },
        ],
        other: "Testo del passaggio",
      },
      {
        id: "u_fuori",
        type: "single",
        label: "Fuori orario",
        options: [
          { value: "chiusi", label: "\"Gli uffici sono chiusi, ti rispondiamo appena riapriamo\" con i vostri orari", default: true },
          { value: "uguale", label: "Lo stesso testo di sempre" },
        ],
      },
      {
        id: "u_pausa",
        type: "single",
        label: "Se un vostro operatore risponde dalla pagina",
        options: [
          { value: "pausa", label: "L'assistente si ferma in quella chat", default: true },
          { value: "continua", label: "L'assistente continua" },
        ],
      },
      {
        id: "u_riattiva",
        type: "single",
        label: "Quando riparte l'assistente in quella chat?",
        options: [
          { value: "manuale", label: "Quando lo riattivate voi dalla dashboard", default: true },
          { value: "24h", label: "Da solo dopo 24 ore" },
        ],
      },
    ],
  },

  {
    id: "avvisi",
    title: "Avvisi e riepiloghi",
    questions: [
      {
        id: "a_commenti",
        type: "multi",
        label: "Email di avviso al team per",
        options: [
          { value: "umano", label: "Ogni chat passata a una persona", default: true },
          { value: "negativo", label: "Commenti negativi e recensioni", default: true },
          { value: "accusa", label: "Accuse con dentro una domanda", default: true },
          { value: "gia_scritto", label: "\"Vi ho già scritto\"", default: true },
          { value: "richiamo", label: "\"Nessuno mi ha richiamato\"", default: true },
          { value: "dati", label: "Commenti nascosti perché contenevano dati personali" },
        ],
      },
      {
        id: "a_riepilogo",
        type: "single",
        label: "Riepilogo giornaliero dei contatti nuovi",
        help: "Arriva solo se ci sono contatti nuovi.",
        options: [
          { value: "1730", label: "Sì, alle 17:30", default: true },
          { value: "altra", label: "Sì, a un'altra ora (scrivetela qui sotto)" },
          { value: "no", label: "No" },
        ],
        other: "Ora del riepilogo",
      },
      {
        id: "a_giorni",
        type: "single",
        label: "Riepilogo anche nel weekend?",
        showIf: { id: "a_riepilogo", in: ["1730", "altra"] },
        options: [
          { value: "sempre", label: "Tutti i giorni", default: true },
          { value: "feriali", label: "Solo dal lunedì al venerdì" },
        ],
      },
      {
        id: "a_report",
        type: "single",
        label: "Report sui risultati",
        options: [
          { value: "sett_mens", label: "Settimanale nel primo mese, poi mensile", default: true },
          { value: "mensile", label: "Solo mensile" },
          { value: "no", label: "Nessuno, ci basta la dashboard" },
        ],
      },
      {
        id: "a_destinatari",
        type: "textarea",
        label: "A chi mandiamo le email (indirizzi, ed eventualmente quali avvisi a chi)",
      },
    ],
  },

  {
    id: "privacy",
    title: "Dati personali e privacy",
    questions: [
      {
        id: "p_dati",
        type: "multi",
        label: "Dati personali da riconoscere nei commenti pubblici",
        options: [
          { value: "telefono", label: "Numero di telefono", default: true },
          { value: "email", label: "Email", default: true },
          { value: "cf", label: "Codice fiscale", default: true },
          { value: "iban", label: "IBAN", default: true },
          { value: "indirizzo", label: "Indirizzo di casa", default: true },
        ],
        other: "Altri dati sensibili nel vostro settore",
      },
      {
        id: "p_azione",
        type: "single",
        label: "Cosa fa con quei commenti",
        options: [
          { value: "nascondi_avvisa", label: "Nasconde il commento, risponde \"per proteggere i tuoi dati l'abbiamo nascosto\" e scrive in privato", default: true },
          { value: "nascondi", label: "Nasconde il commento senza avviso pubblico" },
          { value: "lascia", label: "Lo lascia e avvisa il team" },
        ],
      },
      {
        id: "p_informativa",
        type: "single",
        label: "Informativa privacy in chat",
        options: [
          { value: "link", label: "Link alla vostra privacy policy quando chiede i contatti", default: true },
          { value: "no", label: "Non citarla" },
        ],
        other: "Link alla vostra privacy policy",
      },
      {
        id: "p_conservazione",
        type: "single",
        label: "Per quanto teniamo conversazioni e contatti",
        options: [
          { value: "contratto", label: "Per tutta la durata del servizio, poi ve li restituiamo o li cancelliamo", default: true },
          { value: "12m", label: "Cancellare le conversazioni dopo 12 mesi" },
          { value: "altro", label: "Un altro periodo (scrivetelo qui sotto)" },
        ],
        other: "Periodo",
      },
      {
        id: "p_referente",
        type: "text",
        label: "Referente privacy o DPO (se c'è)",
      },
    ],
  },

  {
    id: "orari",
    title: "Orari",
    questions: [
      {
        id: "o_orari",
        type: "text",
        label: "I vostri orari di ufficio",
        help: "Li usiamo nei messaggi di passaggio a una persona e per i tempi di ricontatto.",
        placeholder: "Es. lun-ven 9:00-17:45",
      },
      {
        id: "o_chiusure",
        type: "textarea",
        label: "Chiusure oltre alle festività nazionali (ferie, ponti)",
      },
    ],
  },

  {
    id: "parole",
    title: "Parole chiave",
    intro:
      "Le parole chiave le gestite voi dalla dashboard. Se qualcuno commenta solo la parola, parte la risposta automatica che decidete voi; se la parola è dentro una domanda vera, risponde l'assistente.",
    questions: [
      {
        id: "w_oggi",
        type: "single",
        label: "Usate già parole chiave nei post (es. \"commenta INFO\")?",
        options: [
          { value: "strumento", label: "Sì, con ManyChat o uno strumento simile" },
          { value: "mano", label: "Sì, rispondiamo a mano" },
          { value: "no", label: "No" },
        ],
        other: "Quali parole, e cosa riceve oggi chi le scrive",
      },
    ],
  },

  {
    id: "accessi",
    title: "Persone e accessi",
    questions: [
      {
        id: "x_referente",
        type: "text",
        label: "Referente per il progetto (nome, email, telefono)",
      },
      {
        id: "x_dashboard",
        type: "textarea",
        label: "Chi deve accedere alla dashboard (nome ed email)",
      },
      {
        id: "x_admin",
        type: "text",
        label: "Chi ha l'accesso da amministratore alla Pagina Facebook e all'account Instagram?",
        help: "Ci serve per collegare le pagine, insieme in una call di 30 minuti.",
      },
      {
        id: "x_call",
        type: "text",
        label: "Giorni e orari comodi per la call di collegamento",
      },
      {
        id: "x_altro",
        type: "textarea",
        label: "Altro che dobbiamo sapere",
      },
    ],
  },
];
