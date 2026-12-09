// Testi della home v3: IT è la fonte, EN e PT (pt-PT) hanno le stesse chiavi, le stesse voci e gli stessi numeri (16/10).
// Scritti con la skill copywriter e ripassati con humanizer. I numeri dei casi sono quelli verificati del sito.

import clinicaStats from "@/lib/clinicaStats";

const CE = clinicaStats("en");
const CI = clinicaStats("it");
const CP = clinicaStats("pt");
import adifesaStats from "@/lib/adifesaStats";

const AE = adifesaStats("en");
const AI = adifesaStats("it");
const AP = adifesaStats("pt");

export const HOME_V3 = {
  it: {
    hero: {
      eyebrow: "Agenzia IA",
      titlePre: "",
      titleAccent: "Sistemi IA",
      titlePost: " che ti portano più clienti",
      titleTail: " e restituiscono ore al tuo team", // nascosta sui telefoni: lo dice già il testo sotto
      lead: "Le chiamate trovano risposta, i contatti ricevono un riscontro in pochi minuti e il tuo team recupera ore. Su misura di come lavori, e già attivi per i nostri clienti.",
      cta: "Prenota una call gratuita",
      ctaSecondary: "Scopri i sistemi IA",
      proof: {
        label: "Risultati reali dei nostri clienti",
        items: [
          { value: CI.bookings, text: "appuntamenti fissati dall'IA", who: "Clinica dentale · Lisbona", slug: "clinica-santa-maria" },
          { value: "4 ore", text: "al giorno restituite al team", who: "Tutela consumatori · Lissone", slug: "adifesa" },
          { value: "0", text: "chiamate in segreteria in " + CI.months + " mesi", who: "Clinica dentale · Lisbona", slug: "clinica-santa-maria" },
        ],
      },
    },
    journey: {
      eyebrow: "Un sistema al lavoro",
      title: "Dall'annuncio all'appuntamento, senza che il tuo team ci metta mano.",
      videoLabel: "Animazione: un annuncio porta un contatto, l'IA risponde in chat, fissa l'appuntamento e compila la scheda cliente",
    },
    systems: {
      eyebrow: "Sistemi IA",
      title: "Un sistema per ogni area della tua azienda",
      chapters: { m: "Marketing", v: "Vendite", a: "Amministrazione" },
      pain: "Il problema",
      gain: "Il risultato",
      more: "Scopri di più",
      go: "Vedi i sistemi",
      items: [
        {
          slug: "marketing",
          chapter: "m",
          title: "Sistemi IA per il Marketing",
          line: "Annunci, SEO, contenuti e recensioni.",
          pain: "Spendi in pubblicità e contenuti senza sapere cosa ti porta clienti.",
          gain: "Sai quali annunci ti portano clienti, e una fetta maggiore di ogni euro va lì.",
          more: "Il sistema prova più versioni dello stesso annuncio e sposta il budget su quella che porta prenotazioni. Contenuti e recensioni li segue ogni giorno, senza che tu debba rincorrerli.",
        },
        {
          slug: "sales",
          chapter: "v",
          title: "Sistemi IA per la Vendita",
          line: "Ogni contatto riceve risposta.",
          pain: "I contatti si raffreddano prima che qualcuno risponda.",
          gain: "Ogni contatto riceve risposta in pochi minuti, di giorno e di notte.",
          more: "Quasi tutte le attività rispondono dopo ore. Ma passati i primi 5 minuti, le probabilità di chiudere quel contatto crollano.",
        },
        {
          slug: "support",
          chapter: "v",
          title: "Sistemi IA per l'Assistenza",
          line: "Chiamate e chat, a ogni ora.",
          pain: "Le chiamate restano senza risposta.",
          gain: "Ogni chiamata trova risposta, anche alle 21, e l'appuntamento finisce nella tua agenda.",
          more: "Dal 30 al 50% delle chiamate a un'attività locale finisce in segreteria. E ogni chiamata persa è un cliente che prenota dal tuo concorrente.",
        },
        {
          slug: "admin",
          chapter: "a",
          title: "Sistemi IA per l'Amministrazione",
          line: "Documenti e dati in automatico.",
          pain: "Il tuo team perde ore tra pratiche e scartoffie.",
          gain: "Il tuo team recupera ore da dedicare a ciò che conta davvero nella tua azienda.",
          more: "Ogni settimana se ne vanno ore tra dati da inserire, appuntamenti da fissare e documenti da rincorrere, invece di occuparsi dei clienti.",
        },
      ],
    },
    hub: {
      hero: {
        eyebrow: "Sistemi IA",
        title: "I sistemi che mancano alla tua azienda",
        highlight: "che mancano",
        lead: "Scegli un'area. Ogni sistema nasce dal tuo modo di lavorare.",
        cta: "Scopri le aree",
      },
      areas: { eyebrow: "Sistemi IA", title: "Un sistema per ogni area della tua azienda" },
      products: { eyebrow: "Prodotti", title: "Tre prodotti da cui partire", tagFallback: "Shopify · WooCommerce" },
      cta: {
        eyebrow: "Non sai da dove partire?",
        title: "Dicci come lavori: ti diciamo cosa ti serve davvero.",
        line: "Rispondi a sei domande veloci e ti indichiamo da quali sistemi partire.",
        button: "Trova le tue opportunità di IA",
      },
    },
    faq: {
      eyebrow: "Prima di prenotare",
      title: "Le domande che i titolari ci fanno per prime.",
      items: [
        { q: "Possiamo farlo da soli, senza un'agenzia?", a: "Si può, ma le probabilità non sono dalla tua parte. Nel report 2025 del MIT NANDA, i progetti di IA costruiti con un partner specializzato sono arrivati a essere usati davvero circa il doppio delle volte rispetto a quelli fatti in casa (67% contro 33%), e i dipendenti li usavano quasi il doppio. Costruirla è la parte facile. Adattarla a come lavora la tua attività, e tenerla a punto mese dopo mese, è il punto in cui i progetti fatti in casa si fermano." },
        { q: "Abbiamo già provato l'IA e non ha funzionato. Perché stavolta dovrebbe andare diversamente?", a: "Succede a molti: in un sondaggio di S&P Global pubblicato nel 2025, il 42% delle aziende ha abbandonato la maggior parte dei progetti di IA prima ancora di metterli in funzione. Di solito il problema non è l'IA, è il lavoro che le sta attorno: adattarla a come lavori, provarla su casi reali e migliorarla ogni mese. È la parte che facciamo noi, e su Voice AI puoi comunque chiedere il rimborso nei primi 30 giorni." },
        { q: "I miei clienti sapranno che parlano con un'IA?", a: "Sì. Lo chiedono le regole europee, quindi l'assistente si presenta come assistente virtuale. Ha un tono naturale e, quando qualcuno chiede una persona o non sa rispondere, passa la chiamata o la chat al tuo team." },
        { q: "Funziona con i programmi che usiamo già?", a: "Nella maggior parte dei casi sì. Si collega al tuo calendario, al tuo CRM e agli strumenti che usi oggi, e lo configuriamo sul tuo modo di lavorare: non devi cambiare sistemi." },
        { q: "I miei dati sono al sicuro?", a: "Rispettiamo il GDPR dal primo giorno. I dati possono stare su server UE, i casi delicati passano a una persona e, prima di partire, ti diciamo quali fornitori trattano quali dati e dove." },
        { q: "In quanto tempo si parte?", a: "Un sistema semplice va online in circa 7 giorni. I progetti su misura richiedono di più, e i tempi li concordiamo con te prima di iniziare." },
        { q: "Quanto costa?", a: "Voice AI parte da 297 €/mese. Il resto lo preventiviamo dopo una call gratuita di 30 minuti: costruiamo sui tuoi processi, senza pacchetti standard." },
        { q: "E se non funziona per noi?", a: "Su ogni piano Voice AI puoi chiedere il rimborso nei primi 30 giorni, senza dover dare spiegazioni. Se un progetto su misura ha un costo di setup, te lo rimborsiamo. Il rischio del primo passo lo prendiamo noi." },
      ],
    },
    cases: {
      eyebrow: "I risultati dei nostri clienti",
      title: "Business veri. Sistemi veri. Già attivi.",
      approx: "circa",
      read: "Guarda i risultati",
      items: [
        { slug: "clinica-santa-maria", logo: "/assets/images/client-logos/clinica-santa-maria.png", stat: "0", label: "chiamate finite in segreteria in " + CI.months + " mesi", lines: ["Circa " + CI.afterHoursPerMonth + " chiamate al mese con risposta a clinica chiusa", "Circa 4.400 € al mese di fatturato stimato, a prezzo di listino"], client: "Clínica Santa Maria dos Olivais", tag: "Segretaria IA", meta: "Clinica dentale · Lisbona" },
        { slug: "adifesa", logo: "/assets/images/client-logos/adifesa.png", stat: "4 ore", label: "al giorno restituite al team", lines: ["Nessun potenziale cliente senza risposta", "Circa " + AI.clients + " nuovi clienti da " + AI.complete + " contatti completi, in " + AI.months + " mesi"], client: "ADifesa", tag: "Automazione Meta", meta: "Associazione di tutela bancaria e finanziaria · Lissone" },
        { slug: "album-ai", logo: "/assets/images/client-logos/simone-casillo.png", stat: "1 ora", label: "per un album, non 4-5", lines: ["Consegne più veloci e più tempo per i clienti", "L'IA sceglie le foto e impagina l'album, al fotografo resta solo la revisione"], client: "Studio fotografico Simone Casillo", tag: "Album AI", meta: "Fotografia · Album di eventi" },
        { slug: "datura-clothing", logo: "/assets/images/client-logos/datura-clothing.png", stat: "24/7", label: "l'IA controlla il negozio e risolve i problemi da sola", lines: ["10 problemi intercettati in 28 giorni, come annunci con il prezzo doppio", "Da 111 errori del sito in un giorno a zero"], client: "Datura Clothing", tag: "AI WooCommerce Manager", meta: "E-commerce di abbigliamento · Negozio WooCommerce" },
      ],
    },
  },
  en: {
    hero: {
      eyebrow: "AI Agency",
      titlePre: "",
      titleAccent: "AI systems",
      titlePost: " that bring you more customers",
      titleTail: " and give your team hours back",
      lead: "Calls get answered, inquiries get a reply within minutes, and your team gets hours back. Built around how you work, already running for our clients.",
      cta: "Book a free 30-minute call",
      ctaSecondary: "Explore AI systems",
      proof: {
        label: "Real results from our clients",
        items: [
          { value: CE.bookings, text: "appointments booked by the AI", who: "Dental clinic · Lisbon", slug: "clinica-santa-maria" },
          { value: "4 hours", text: "a day back for the team", who: "Consumer association · Lissone", slug: "adifesa" },
          { value: "0", text: "calls to voicemail in " + CE.months + " months", who: "Dental clinic · Lisbon", slug: "clinica-santa-maria" },
        ],
      },
    },
    journey: {
      eyebrow: "A system at work",
      title: "From ad to appointment, without your team lifting a finger.",
      videoLabel: "Animation: an ad brings in a lead, the AI replies in chat, books the appointment and fills in the customer record",
    },
    systems: {
      eyebrow: "AI Systems",
      title: "A system for every area of your business",
      chapters: { m: "Marketing", v: "Sales", a: "Admin" },
      pain: "The problem",
      gain: "The outcome",
      more: "Learn more",
      go: "See the systems",
      items: [
        {
          slug: "marketing",
          chapter: "m",
          title: "AI Systems for Marketing",
          line: "Ads, SEO, content and reviews.",
          pain: "You spend on ads and content without knowing what brings in customers.",
          gain: "You know which ads bring customers, and more of every euro goes to them.",
          more: "The system tests several versions of the same ad and moves the budget to the one that brings bookings. Content and reviews are followed every day, so you don't have to chase them.",
        },
        {
          slug: "sales",
          chapter: "v",
          title: "AI Systems for Sales",
          line: "Every contact gets an answer.",
          pain: "Leads go cold before anyone replies.",
          gain: "Every inquiry gets a reply within minutes, day or night.",
          more: "Most businesses take hours to reply. But after the first 5 minutes, the odds of closing that lead drop sharply.",
        },
        {
          slug: "support",
          chapter: "v",
          title: "AI Systems for Customer Service",
          line: "Calls and chats, around the clock.",
          pain: "Calls go unanswered.",
          gain: "Every call gets picked up, even at 9pm, and the appointment lands in your calendar.",
          more: "Between 30 and 50% of calls to a local business end up in voicemail. And every missed call is a customer booking with your competitor.",
        },
        {
          slug: "admin",
          chapter: "a",
          title: "AI Systems for Admin",
          line: "Documents and data on autopilot.",
          pain: "Your team loses hours to paperwork and admin.",
          gain: "Your team gets hours back to focus on what really matters in your company.",
          more: "Every week, hours go to entering data, scheduling appointments and chasing documents, instead of looking after customers.",
        },
      ],
    },
    hub: {
      hero: {
        eyebrow: "AI Systems",
        title: "The systems your business is missing",
        highlight: "missing",
        lead: "Pick an area. Every system is built around how you already work.",
        cta: "Explore the areas",
      },
      areas: { eyebrow: "AI Systems", title: "A system for every area of your business" },
      products: { eyebrow: "Products", title: "Three products to start from", tagFallback: "Shopify · WooCommerce" },
      cta: {
        eyebrow: "Not sure where to start?",
        title: "Tell us how you work and we'll tell you what you actually need.",
        line: "Answer six quick questions and we'll point you to the systems to start with.",
        button: "Find your AI opportunities",
      },
    },
    faq: {
      eyebrow: "Before you book",
      title: "The questions owners ask us first.",
      items: [
        { q: "Why not just set up AI ourselves?", a: "You can, but the odds aren't on your side. In MIT NANDA's 2025 report, AI projects built with a specialist partner made it into real use about twice as often as in-house builds (67% against 33%), and employees used them almost twice as much. Building it is the easy part. Fitting it to how your business runs, and keeping it right month after month, is where in-house projects stall." },
        { q: "We already tried AI and it didn't work. Why would this time be different?", a: "You're not alone: in an S&P Global survey published in 2025, 42% of companies dropped most of their AI projects before they ever went live. Usually the problem isn't the AI, it's the work around it: fitting it to how you already work, testing it on real cases and improving it every month. That's the part we do, and on Voice AI you can still ask for a refund in the first 30 days." },
        { q: "Will my customers know they're talking to an AI?", a: "Yes. EU rules require it, so the assistant introduces itself as a virtual assistant. It sounds natural, and when someone asks for a person or it can't answer, it passes the call or chat to your team." },
        { q: "Does it work with the software we already use?", a: "In most cases, yes. It connects to your calendar, your CRM and the tools you run today, and we set it up around how you work, so you don't have to change systems." },
        { q: "Is our data safe?", a: "We work GDPR-first. Data can be stored on EU servers, sensitive cases go to a person, and before we start we tell you which providers process what, and where." },
        { q: "How long until it's running?", a: "A simple system goes live in about 7 days. Custom builds take longer, and we agree the timeline with you before anything starts." },
        { q: "How much does it cost?", a: "Voice AI starts from €297/month. Everything else is quoted after a free 30-minute call, because we build around your processes, not a standard package." },
        { q: "What if it doesn't work for us?", a: "On every Voice AI plan you can ask for a refund in the first 30 days, no questions asked. Custom projects with a setup fee come with a refund of it. We take the risk of the first step." },
      ],
    },
    cases: {
      eyebrow: "Our clients' results",
      title: "Real businesses. Real systems. Already running.",
      approx: "about",
      read: "See the results",
      items: [
        { slug: "clinica-santa-maria", logo: "/assets/images/client-logos/clinica-santa-maria.png", stat: "0", label: "calls sent to voicemail in " + CE.months + " months", lines: ["About " + CE.afterHoursPerMonth + " calls a month answered with the clinic closed", "About €4,400 a month in estimated revenue, at list price"], client: "Clínica Santa Maria dos Olivais", tag: "AI Receptionist", meta: "Dental clinic · Lisbon" },
        { slug: "adifesa", logo: "/assets/images/client-logos/adifesa.png", stat: "4 hours", label: "a day back for the team", lines: ["No potential client left without a reply", "About " + AE.clients + " new clients from " + AE.complete + " complete contacts, in " + AE.months + " months"], client: "ADifesa", tag: "Meta Automation", meta: "Banking and financial consumer protection association · Lissone" },
        { slug: "album-ai", logo: "/assets/images/client-logos/simone-casillo.png", stat: "1 hour", label: "per album, not 4-5", lines: ["Faster deliveries and more time for clients", "The AI picks the photos and lays out the album, the photographer only reviews"], client: "Simone Casillo Photography Studio", tag: "Album AI", meta: "Photography · Event albums" },
        { slug: "datura-clothing", logo: "/assets/images/client-logos/datura-clothing.png", stat: "24/7", label: "the AI watches the store and fixes problems on its own", lines: ["10 problems caught in 28 days, like ads showing double the real price", "From 111 site errors in a day to zero"], client: "Datura Clothing", tag: "AI WooCommerce Manager", meta: "Clothing e-commerce · WooCommerce store" },
      ],
    },
  },
  pt: {
    hero: {
      eyebrow: "Agência de IA",
      titlePre: "",
      titleAccent: "Sistemas de IA",
      titlePost: " que lhe trazem mais clientes",
      titleTail: " e devolvem horas à sua equipa",
      lead: "As chamadas são atendidas, os contactos recebem resposta em poucos minutos e a sua equipa recupera horas. À medida de como trabalha, e já em funcionamento para os nossos clientes.",
      cta: "Agende uma chamada gratuita",
      ctaSecondary: "Conheça os sistemas de IA",
      proof: {
        label: "Resultados reais dos nossos clientes",
        items: [
          { value: CP.bookings, text: "marcações feitas pela IA", who: "Clínica dentária · Lisboa", slug: "clinica-santa-maria" },
          { value: "4 horas", text: "por dia devolvidas à equipa", who: "Defesa do consumidor · Lissone", slug: "adifesa" },
          { value: "0", text: "chamadas no voicemail em " + CP.months + " meses", who: "Clínica dentária · Lisboa", slug: "clinica-santa-maria" },
        ],
      },
    },
    journey: {
      eyebrow: "Um sistema em ação",
      title: "Do anúncio à marcação, sem que a sua equipa lhe toque.",
      videoLabel: "Animação: um anúncio traz um contacto, a IA responde no chat, marca a consulta e preenche a ficha do cliente",
    },
    systems: {
      eyebrow: "Sistemas de IA",
      title: "Um sistema para cada área do seu negócio",
      chapters: { m: "Marketing", v: "Vendas", a: "Administração" },
      pain: "O problema",
      gain: "O resultado",
      more: "Saiba mais",
      go: "Ver os sistemas",
      items: [
        {
          slug: "marketing",
          chapter: "m",
          title: "Sistemas de IA para Marketing",
          line: "Anúncios, SEO, conteúdos e avaliações.",
          pain: "Gasta em publicidade e conteúdos sem saber o que lhe traz clientes.",
          gain: "Sabe quais os anúncios que lhe trazem clientes, e mais de cada euro vai para esses.",
          more: "O sistema testa várias versões do mesmo anúncio e passa o orçamento para a que traz marcações. Conteúdos e avaliações são acompanhados todos os dias, sem que tenha de andar atrás deles.",
        },
        {
          slug: "sales",
          chapter: "v",
          title: "Sistemas de IA para Vendas",
          line: "Cada contacto recebe resposta.",
          pain: "Os contactos arrefecem antes de alguém responder.",
          gain: "Cada contacto recebe resposta em poucos minutos, de dia ou de noite.",
          more: "Quase todos os negócios demoram horas a responder. Mas passados os primeiros 5 minutos, as hipóteses de fechar esse contacto caem a pique.",
        },
        {
          slug: "support",
          chapter: "v",
          title: "Sistemas de IA para Apoio ao Cliente",
          line: "Chamadas e chats, a qualquer hora.",
          pain: "As chamadas ficam sem resposta.",
          gain: "Todas as chamadas são atendidas, mesmo às 21h, e a marcação fica na sua agenda.",
          more: "Entre 30 e 50% das chamadas para um negócio local acabam no voicemail. E cada chamada perdida é um cliente que marca com a concorrência.",
        },
        {
          slug: "admin",
          chapter: "a",
          title: "Sistemas de IA para Administração",
          line: "Documentos e dados em automático.",
          pain: "A sua equipa perde horas em papelada e processos.",
          gain: "A sua equipa recupera horas para se dedicar ao que realmente importa na sua empresa.",
          more: "Todas as semanas vão-se horas a introduzir dados, a marcar compromissos e a andar atrás de documentos, em vez de tratar dos clientes.",
        },
      ],
    },
    hub: {
      hero: {
        eyebrow: "Sistemas de IA",
        title: "Os sistemas que faltam ao seu negócio",
        highlight: "que faltam",
        lead: "Escolha uma área. Cada sistema é construído sobre a forma como já trabalha.",
        cta: "Conheça as áreas",
      },
      areas: { eyebrow: "Sistemas de IA", title: "Um sistema para cada área do seu negócio" },
      products: { eyebrow: "Produtos", title: "Três produtos para começar", tagFallback: "Shopify · WooCommerce" },
      cta: {
        eyebrow: "Não sabe por onde começar?",
        title: "Diga-nos como trabalha e dizemos-lhe do que realmente precisa.",
        line: "Responda a seis perguntas rápidas e indicamos-lhe os sistemas por onde começar.",
        button: "Descubra as suas oportunidades de IA",
      },
    },
    faq: {
      eyebrow: "Antes de marcar",
      title: "As primeiras perguntas que os empresários nos fazem.",
      items: [
        { q: "Não podemos fazer isto sozinhos, sem uma agência?", a: "Pode, mas as probabilidades não estão do seu lado. No relatório de 2025 do MIT NANDA, os projetos de IA feitos com um parceiro especializado chegaram a ser usados a sério cerca do dobro das vezes face aos feitos internamente (67% contra 33%), e os colaboradores usavam-nos quase o dobro. Construí-la é a parte fácil. Adaptá-la à forma como o seu negócio funciona, e mantê-la afinada mês após mês, é onde os projetos internos param." },
        { q: "Já experimentámos IA e não resultou. Porque seria diferente desta vez?", a: "Não é caso único: num inquérito da S&P Global publicado em 2025, 42% das empresas abandonaram a maior parte dos seus projetos de IA antes de os porem a funcionar. Normalmente o problema não é a IA, é o trabalho à volta dela: adaptá-la à forma como já trabalha, testá-la em casos reais e melhorá-la todos os meses. É essa a parte que fazemos nós, e na Voice AI pode ainda pedir o reembolso nos primeiros 30 dias." },
        { q: "Os meus clientes vão saber que estão a falar com uma IA?", a: "Sim. As regras europeias assim o exigem, por isso o assistente apresenta-se como assistente virtual. Tem um tom natural e, quando alguém pede para falar com uma pessoa ou quando não sabe responder, passa a chamada ou a conversa à sua equipa." },
        { q: "Funciona com o software que já usamos?", a: "Na maioria dos casos, sim. Liga-se à sua agenda, ao seu CRM e às ferramentas que já usa, e configuramo-lo à sua maneira de trabalhar, sem ter de mudar de sistemas." },
        { q: "Os meus dados estão seguros?", a: "Trabalhamos alinhados com o RGPD desde o início. Os dados podem ficar em servidores na UE, os casos delicados passam para uma pessoa e, antes de começar, dizemos-lhe que fornecedores tratam o quê e onde." },
        { q: "Em quanto tempo fica a funcionar?", a: "Um sistema simples fica a funcionar em cerca de 7 dias. Os projetos à medida demoram mais, e combinamos consigo o prazo antes de começar." },
        { q: "Quanto custa?", a: "A Voice AI custa a partir de 297 €/mês. Tudo o resto é orçamentado depois de uma chamada gratuita de 30 minutos, porque construímos sobre os seus processos e não sobre um pacote standard." },
        { q: "E se não funcionar para nós?", a: "Em todos os planos Voice AI pode pedir o reembolso nos primeiros 30 dias, sem perguntas. Os projetos à medida com custo de configuração preveem o reembolso desse custo. O risco do primeiro passo é nosso." },
      ],
    },
    cases: {
      eyebrow: "Os resultados dos nossos clientes",
      title: "Negócios reais. Sistemas reais. Já em funcionamento.",
      approx: "cerca de",
      read: "Ver os resultados",
      items: [
        { slug: "clinica-santa-maria", logo: "/assets/images/client-logos/clinica-santa-maria.png", stat: "0", label: "chamadas enviadas para o voicemail em " + CP.months + " meses", lines: ["Cerca de " + CP.afterHoursPerMonth + " chamadas por mês atendidas com a clínica fechada", "Cerca de 4.400 € por mês de faturação estimada, a preço de tabela"], client: "Clínica Santa Maria dos Olivais", tag: "Rececionista de voz IA", meta: "Clínica dentária · Lisboa" },
        { slug: "adifesa", logo: "/assets/images/client-logos/adifesa.png", stat: "4 horas", label: "por dia devolvidas à equipa", lines: ["Nenhum potencial cliente sem resposta", "Cerca de " + AP.clients + " novos clientes de " + AP.complete + " contactos completos, em " + AP.months + " meses"], client: "ADifesa", tag: "Automação Meta", meta: "Associação de defesa do consumidor bancário e financeiro · Lissone" },
        { slug: "album-ai", logo: "/assets/images/client-logos/simone-casillo.png", stat: "1 hora", label: "por álbum, não 4 a 5", lines: ["Entregas mais rápidas e mais tempo para os clientes", "A IA escolhe as fotografias e pagina o álbum, ao fotógrafo resta só a revisão"], client: "Estúdio fotográfico Simone Casillo", tag: "Album AI", meta: "Fotografia · Álbuns de eventos" },
        { slug: "datura-clothing", logo: "/assets/images/client-logos/datura-clothing.png", stat: "24/7", label: "a IA vigia a loja e resolve os problemas sozinha", lines: ["10 problemas detetados em 28 dias, como anúncios com o dobro do preço", "De 111 erros do site num dia para zero"], client: "Datura Clothing", tag: "AI WooCommerce Manager", meta: "Loja online de roupa · Loja WooCommerce" },
      ],
    },
  },
};

export function homeCopy(locale) {
  return HOME_V3[locale] || HOME_V3.it;
}
