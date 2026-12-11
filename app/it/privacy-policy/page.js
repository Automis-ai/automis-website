import Link from "next/link";
import AkpagerLayout from "@/layouts/AkpagerLayout";

export const metadata = {
  title: "Informativa sulla privacy | Automis",
  description:
    "Come Automis raccoglie, usa, conserva e protegge i dati personali nei suoi servizi. Conforme al GDPR.",
  alternates: {
    canonical: "https://automis.ai/it/privacy-policy",
    languages: {
      en: "https://automis.ai/privacy-policy",
      "it-IT": "https://automis.ai/it/privacy-policy",
      "pt-PT": "https://automis.ai/pt/privacy-policy",
      "x-default": "https://automis.ai/privacy-policy",
    },
  },
};

const PrivacyPolicy = () => {
  return (
    <AkpagerLayout header={6} footer={1} bodyClass="home-nine" onePage={false}>
      <section className="hero-padding bg-bg-primary relative z-1">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="py-20">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="hero-heading text-white mb-4">PRIVACY POLICY</h1>
              <p className="sub-heading text-white/90 mb-2">
                Automis — AI & Marketing Agency
              </p>
              <p className="body-text text-white/70">
                Ultimo aggiornamento: 10 dicembre 2026
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {/* Sezione 1 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">1.</span>
                  Introduzione e Titolare del trattamento
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90 mb-4">
                    La presente Privacy Policy descrive come <span className="font-bold">Automis</span> (“noi”, “nostro” o “la Società”), registrata in Estonia (n. Registrazione <span className="font-bold">17179196</span>), con sede legale in <span className="font-bold">Harju maakond, Tallinn, Kesklinna linnaosa, Järvevana tee 9, 11314</span>, raccoglie, utilizza, conserva e protegge i dati personali nell’ambito dei propri servizi.
                  </p>
                  <p className="body-text text-white/90 mb-4">
                    Automis è un’AI & Marketing Agency che fornisce servizi di gestione campagne pubblicitarie, agenti vocali IA, automazione dei workflow, automazione social media e consulenza. A seconda del servizio e del contesto, Automis può operare come:
                  </p>
                  <ul className="body-text text-white/90 space-y-3 mb-4">
                    <li className="flex items-start">
                      <span className="mr-3 mt-1 font-semibold">•</span>
                      <span><span className="font-semibold">Titolare del trattamento</span> — per i dati raccolti direttamente dai visitatori del sito, dai potenziali clienti e da chi interagisce con le nostre piattaforme (es. prenotazione discovery call, download audit, contatti).</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 mt-1 font-semibold">•</span>
                      <span><span className="font-semibold">Responsabile del trattamento (Data Processor)</span> — per i dati trattati per conto dei nostri Clienti nell’erogazione dei servizi di automazione (es. risposte a commenti/DM sulle pagine Meta del Cliente, gestione chiamate per conto del Cliente, gestione dati CRM del Cliente).</span>
                    </li>
                  </ul>
                  <p className="body-text text-white/90">
                    Questa policy è conforme al <Link href="https://gdpr-info.eu/" target="_blank" rel="noopener noreferrer">Regolamento Generale sulla Protezione dei Dati (GDPR)</Link>, al <Link href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener noreferrer">California Consumer Privacy Act (CCPA)</Link>, e ai <Link href="https://developers.facebook.com/terms" target="_blank" rel="noopener noreferrer">Meta Platform Terms</Link> e <Link href="https://developers.facebook.com/devpolicy" target="_blank" rel="noopener noreferrer">Developer Policies</Link> applicabili.
                  </p>
                </div>
              </div>

              {/* Sezione 2 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">2.</span>
                  Categorie di dati personali raccolti
                </h2>
                <div className="space-y-6">
                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">2.1 Dati raccolti direttamente dall’utente</h3>
                    <p className="body-text text-white/90 mb-4">
                      Quando visiti il nostro sito, prenoti una discovery call, richiedi un audit IA gratuito o ci contatti, possiamo raccogliere:
                    </p>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Nome e cognome</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Indirizzo email</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Numero di telefono</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Nome azienda, ruolo e settore</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Informazioni fornite durante discovery call, workshop o richieste di audit</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Dati di fatturazione e pagamento (gestiti da provider di pagamento terzi)</span></li>
                    </ul>
                  </div>

                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">2.2 Dati trattati tramite API Meta (per conto dei Clienti)</h3>
                    <p className="body-text text-white/90 mb-4">
                      Nell’ambito del <span className="font-bold">Servizio di Automazione Social Media</span> (risposte automatiche a commenti e DM su Facebook e Instagram), tramite le API ufficiali di Meta (Instagram Graph API, Facebook Pages API, Messenger API), trattiamo:
                    </p>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-bold">Dati del profilo pubblico:</span> username, ID Meta, nome visualizzato, immagine del profilo</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-bold">Contenuto dei commenti:</span> testo dei commenti pubblicati sotto i post del Cliente</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-bold">Contenuto dei messaggi diretti (DM):</span> messaggi inviati dagli utenti alla pagina/profilo del Cliente via Instagram Direct o Facebook Messenger</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-bold">Metadati di interazione:</span> timestamp, tipo di interazione, ID del contenuto</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-bold">Insight della pagina/profilo:</span> metriche aggregate di performance (reach, engagement) dove accessibili via API</span></li>
                    </ul>
                  </div>

                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">2.3 Dati trattati tramite servizi Voice AI (per conto dei Clienti)</h3>
                    <p className="body-text text-white/90 mb-4">
                      Nell’ambito del <span className="font-bold">Servizio Voice AI</span> (gestione chiamate in entrata e uscita tramite agenti vocali IA), possiamo trattare:
                    </p>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Audio e trascrizioni delle chiamate:</span> registrazioni e/o trascrizioni in tempo reale delle chiamate gestite dai nostri agenti vocali IA per conto del Cliente</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Informazioni del chiamante:</span> numero di telefono, nome (se fornito), informazioni condivise durante la chiamata (es. richieste appuntamento, informazioni su servizi)</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Metadati della chiamata:</span> durata, timestamp, esito (prenotato, trasferito, segreteria)</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Dati di scheduling:</span> dettagli appuntamento, disponibilità calendario, conferme prenotazione</span></li>
                    </ul>
                  </div>

                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">2.4 Dati trattati tramite AI Automations (per conto dei Clienti)</h3>
                    <p className="body-text text-white/90 mb-4">
                      Nell’ambito del <span className="font-bold">Servizio di Automazione IA</span> (qualificazione lead, nurturing, sincronizzazione CRM, automazione workflow), possiamo trattare:
                    </p>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Dati dei lead:</span> nome, email, telefono, fonte, stato qualificazione, lead score</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Record CRM:</span> dati di contatto, storico interazioni, stadi pipeline/deal sincronizzati con il CRM del Cliente</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Dati di comunicazione:</span> contenuto di SMS, messaggi WhatsApp ed email automatiche inviate per conto del Cliente</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Dati di workflow:</span> eventi trigger, log automazione, assegnazioni task</span></li>
                    </ul>
                  </div>

                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">2.5 Dati trattati tramite Gestione Ads (per conto dei Clienti)</h3>
                    <p className="body-text text-white/90 mb-4">
                      Nell’ambito del <span className="font-bold">Servizio di Gestione Campagne Pubblicitarie</span>, possiamo accedere e trattare:
                    </p>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Dati account pubblicitari:</span> metriche di performance, spesa pubblicitaria, insight audience, dati conversione tramite API di Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads e altre piattaforme</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Dati pixel/tracking:</span> dati di comportamento visitatori raccolti tramite pixel pubblicitari configurati sul sito del Cliente</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Dati moduli lead:</span> informazioni inviate dagli utenti tramite moduli lead generation sulle piattaforme pubblicitarie</span></li>
                    </ul>
                  </div>

                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">2.6 Dati tecnici</h3>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Indirizzo IP, tipo di browser, sistema operativo, informazioni dispositivo</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Cookie e tecnologie di tracciamento simili (vedi Sezione 12)</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Log di utilizzo del sito e dati analytics</span></li>
                    </ul>
                  </div>

                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">2.7 Dati trattati per l’audit IA gratuito</h3>
                    <p className="body-text text-white/90 mb-4">
                      Quando richiedi il nostro <span className="font-bold">audit IA gratuito</span>, trattiamo quanto segue:
                    </p>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-bold">Cosa ci dai:</span> il link al tuo sito, alla tua scheda Google Maps o a un tuo profilo social, nome ed email e, se vuoi, il tuo obiettivo principale, quante richieste di nuovi clienti ricevi al mese e il valore medio di un cliente.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-bold">Cosa raccogliamo:</span> solo dati pubblici della tua attività: la scheda Google Maps e le recensioni (o, per i negozi online, le recensioni su Trustpilot), le pagine del sito e la loro velocità di caricamento da telefono, i profili pubblici Instagram e Facebook e la Meta Ad Library, le risposte che gli assistenti IA (ChatGPT, Perplexity, Gemini, l’IA di Google) danno alle domande tipiche dei clienti e i dati di ricerca di Google. Non accediamo ai tuoi account e non chiediamo mai password.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-bold">Perché e base giuridica:</span> per preparare l’audit e inviarlo alla tua email, cioè un’attività svolta su tua richiesta (Art. 6.1.b GDPR). Le email utili che possono seguire, ogni tanto, si basano sul tuo consenso (Art. 6.1.a GDPR) e puoi disiscriverti in qualsiasi momento.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-bold">Chi lo vede:</span> l’audit va solo alla tua email. Non lo pubblichiamo, non lo mostriamo a nessun altro e non vendiamo i dati. I fornitori coinvolti sono elencati nella Sezione 5.2.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-bold">Per quanto tempo:</span> i dati pubblici raccolti per l’audit e il PDF vengono eliminati dai nostri server dopo 30 giorni. I tuoi dati di contatto (nome, email, link e risposte facoltative) restano nel nostro CRM finché non ti disiscrivi o ne chiedi la cancellazione.</span></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Sezione 3 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">3.</span>
                  Finalità del trattamento
                </h2>
                <div className="space-y-6">
                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">3.1 Dati raccolti direttamente</h3>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Erogazione dei servizi richiesti (discovery call, audit, consulenza)</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Comunicazioni commerciali e di marketing (con consenso)</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Miglioramento del sito e dei servizi</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Adempimento di obblighi legali e contrattuali</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Prevenzione frodi e sicurezza</span></li>
                    </ul>
                  </div>

                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">3.2 Dati trattati per conto dei Clienti</h3>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Automazione social media:</span> invio risposte automatiche a commenti e DM su Facebook/Instagram via API ufficiali Meta</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Voice AI:</span> gestione chiamate in entrata/uscita, prenotazione appuntamenti, qualificazione lead, supporto clienti tramite agenti vocali IA</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Qualificazione e nurturing lead:</span> screening, scoring e follow-up automatici</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Sincronizzazione CRM:</span> mantenimento dati CRM aggiornati e accurati tra piattaforme</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Gestione appuntamenti:</span> prenotazione, conferma, riprogrammazione e promemoria automatici</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Ottimizzazione campagne ads:</span> analisi performance, comportamento audience e dati conversione per migliorare il ROI</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Reportistica:</span> generazione report di performance e analytics per i Clienti</span></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Sezione 4 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">4.</span>
                  Base giuridica del trattamento (GDPR)
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90 mb-4">
                    Il trattamento dei dati personali si basa sulle seguenti basi giuridiche ai sensi dell’Art. 6 GDPR:
                  </p>
                  <ul className="body-text text-white/90 space-y-3">
                    <li className="flex items-start">
                      <span className="mr-3 mt-1">•</span>
                      <span><span className="font-semibold">Consenso (Art. 6.1.a):</span> per comunicazioni marketing, demo call, newsletter e materiale promozionale. Il consenso può essere revocato in qualsiasi momento.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 mt-1">•</span>
                      <span><span className="font-semibold">Esecuzione di un contratto (Art. 6.1.b):</span> per l’erogazione dei servizi richiesti e l’adempimento degli obblighi contrattuali.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 mt-1">•</span>
                      <span><span className="font-semibold">Legittimo interesse (Art. 6.1.f):</span> per il miglioramento dei servizi, la sicurezza dei sistemi, la prevenzione di abusi e l’analisi dei dati. Quando operiamo come Responsabile del trattamento, il legittimo interesse è del Cliente (Titolare). Per i contatti commerciali con professionisti e aziende vedi la Sezione 16.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 mt-1">•</span>
                      <span><span className="font-semibold">Obbligo legale (Art. 6.1.c):</span> per adempiere a obblighi fiscali, contabili e normativi.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Sezione 5 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">5.</span>
                  Condivisione dei dati e sub-responsabili
                </h2>
                <div className="space-y-6">
                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">5.1 Fornitori di piattaforma</h3>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Meta Platforms, Inc.:</span> in qualità di piattaforma tramite cui i dati social media vengono raccolti e trasmessi via API. Meta tratta i dati secondo la propria Privacy Policy e i propri Terms of Service.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Google</span> (Google Ads, Google Calendar): per gestione campagne e integrazioni calendario</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">TikTok, LinkedIn, X (Twitter):</span> per gestione campagne sulle rispettive piattaforme, ove applicabile. LinkedIn è anche la piattaforma su cui contattiamo potenziali clienti (Sezione 16).</span></li>
                    </ul>
                  </div>

                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">5.2 Fornitori di tecnologia e infrastruttura</h3>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">n8n</span> (n8n GmbH / n8n Cloud): piattaforma di workflow automation</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">ElevenLabs:</span> fornitore di sintesi vocale IA per i servizi Voice AI</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">GoHighLevel / LeadConnector:</span> piattaforma CRM e marketing automation</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Vercel, GitHub, Supabase:</span> infrastruttura e hosting</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Twilio:</span> infrastruttura telefonica per Voice AI e invio dei messaggi WhatsApp</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">OpenAI, Anthropic:</span> fornitori di modelli linguistici utilizzati per generare le risposte degli assistenti IA e dei chatbot e, per Anthropic, per scrivere il testo del report dell’audit IA gratuito</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">DataForSEO:</span> dati di Google Maps, recensioni, ricerca e risposte IA usati per l’audit IA gratuito</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Google</span> (PageSpeed Insights e API collegate)<span className="font-semibold">:</span> misurazioni della velocità del sito per l’audit IA gratuito</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">ScrapeCreators:</span> profili social pubblici e dati della libreria inserzioni usati per l’audit IA gratuito</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Hetzner Online GmbH:</span> hosting di server europei (Germania) per la nostra infrastruttura di automazione self-hosted</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Fathom:</span> registrazione e trascrizione delle nostre riunioni commerciali e con i clienti</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Calendly, Cal.com, Google:</span> servizi di scheduling e prenotazione</span></li>
                    </ul>
                  </div>

                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">5.3 Altri destinatari</h3>
                    <ul className="body-text text-white/90 space-y-2 mb-4">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Consulenti professionali</span>: commercialisti, avvocati e consulenti legali, nei limiti strettamente necessari</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Autorità di legge o di regolamentazione</span>: quando richiesto dalla legge applicabile</span></li>
                    </ul>
                    <p className="font-bold text-white/90">
                      Non vendiamo, affittiamo o cediamo dati personali a terzi per finalità di marketing diretto di tali terzi.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sezione 6 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">6.</span>
                  Trasferimento internazionale dei dati
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90">
                    L’infrastruttura che gestiamo direttamente si trova nell’Unione Europea: i nostri server di automazione sono ospitati in Germania, mentre i database e le registrazioni delle chiamate Voice AI sono conservati in Irlanda. Alcuni dei nostri sub-responsabili (tra cui Meta Platforms, Inc., Google LLC, OpenAI, Anthropic, ElevenLabs) hanno sede negli Stati Uniti o in altri paesi al di fuori dello Spazio Economico Europeo (SEE): questo significa che l’elaborazione da parte dei modelli di IA può avvenire fuori dal SEE anche quando i dati risultanti restano conservati al suo interno. I trasferimenti avvengono sulla base di garanzie adeguate ai sensi dell’Art. 46 GDPR (Standard Contractual Clauses), decisioni di adeguatezza della Commissione Europea ove applicabili, o il consenso esplicito dell’interessato.
                  </p>
                </div>
              </div>

              {/* Sezione 7 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">7.</span>
                  Conservazione dei dati
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90 mb-4">
                    I dati vengono conservati per i seguenti periodi:
                  </p>
                  <ul className="body-text text-white/90 space-y-2 mb-4">
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold"> Dati di contatto e commerciali </span>: per la durata del rapporto contrattuale e per i successivi 2 anni come richiesto dalla normativa fiscale e contabile.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Dati trattati via API Meta</span>: conservati per il tempo strettamente necessario all’erogazione del servizio. Al termine del contratto, cancellati entro 60 giorni, salvo diverso obbligo di legge.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Registrazioni e trascrizioni Voice AI</span>: conservate per 6 mesi dalla chiamata, poi eliminate automaticamente, salvo un diverso periodo di conservazione concordato per iscritto con il Cliente.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Dati lead e CRM</span>: per la durata dell’incarico. Cancellati entro 90 giorni dalla cessazione del contratto.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Dati account pubblicitari</span>: i report sono conservati per la durata dell’incarico più 3 mesi. I dati grezzi delle piattaforme non vengono conservati a lungo termine da Automis.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Audit IA gratuito</span>: i dati pubblici raccolti e il PDF sono eliminati dopo <span className="font-bold">30 giorni</span>. I dati di contatto di chi ha richiesto l’audit (nome, email, link, risposte facoltative) restano nel nostro CRM finché la persona non si disiscrive o chiede la cancellazione.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Analytics e log del sito</span>: massimo 12 mesi.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Dati marketing (basati su consenso)</span>: fino alla revoca del consenso.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Email per le guide</span>: con il consenso, finché non lo ritiri; senza, come i contatti commerciali (Sezione 16.6).</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Contatti commerciali (LinkedIn, WhatsApp, call)</span>: finché la conversazione è attiva e per un massimo di 12 mesi dall’ultimo scambio (Sezione 16).</span></li>
                  </ul>
                  <p className="body-text text-white/90">
                    In conformità con i Meta Platform Terms, alla cessazione dell’utilizzo delle API Meta o su richiesta di Meta, cancelleremo tutti i Platform Data senza ingiustificato ritardo.
                  </p>
                </div>
              </div>

              {/* Sezione 8 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">8.</span>
                  Diritti dell’interessato (GDPR)
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90 mb-4">
                    Ai sensi del GDPR, hai il diritto di:
                  </p>
                  <ul className="body-text text-white/90 space-y-2 mb-4">
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Accesso:</span> ottenere conferma del trattamento e una copia dei tuoi dati personali.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Rettifica:</span> richiedere la correzione di dati inesatti o incompleti.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Cancellazione:</span> richiedere la cancellazione dei tuoi dati (“diritto all’oblio”).</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Limitazione:</span> richiedere la limitazione del trattamento in determinati casi.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Portabilità:</span> ricevere i tuoi dati in formato strutturato, di uso comune e leggibile da dispositivo automatico.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Opposizione:</span> opporti al trattamento basato su legittimo interesse e, in qualsiasi momento, ai contatti di marketing diretto (vedi Sezione 16.4).</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Revoca del consenso:</span> ritirare il consenso in qualsiasi momento, senza pregiudicare la liceità del trattamento precedente.</span></li>
                  </ul>
                  <p className="body-text text-white/90 mb-4">
                    Per esercitare i tuoi diritti, contattaci a: support@automis.ai. Risponderemo entro 30 giorni.
                  </p>
                  <p className="body-text text-white/90">
                    Hai inoltre il diritto di proporre reclamo all’autorità di controllo competente (<Link href="https://www.aki.ee/en" target="_blank" rel="noopener noreferrer">Estonian Data Protection Inspectorate</Link> o l’autorità del tuo paese di residenza).
                  </p>
                </div>
              </div>

              {/* Sezione 9 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">9.</span>
                  Diritti aggiuntivi per residenti in California (CCPA)
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90">
                    Se sei residente in California, hai il diritto di: conoscere quali informazioni personali raccogliamo, richiedere la cancellazione dei tuoi dati e non subire discriminazioni per l’esercizio di questi diritti. Non vendiamo dati personali ai sensi del CCPA.
                  </p>
                </div>
              </div>

              {/* Sezione 10 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">10.</span>
                  Sicurezza dei dati
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90 mb-4">
                    Adottiamo misure tecniche e organizzative adeguate per proteggere i dati personali, tra cui:
                  </p>
                  <ul className="body-text text-white/90 space-y-2">
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Crittografia TLS/SSL per i dati in transito</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Accesso limitato al personale autorizzato</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Monitoraggio e logging degli accessi</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Backup regolari e procedure di disaster recovery</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Revisione periodica delle misure di sicurezza</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Conformità ai requisiti di sicurezza di cui alla Sezione 6 dei Meta Platform Terms</span></li>
                  </ul>
                </div>
              </div>

              {/* Sezione 11 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">11.</span>
                  Ruolo di Automis nel trattamento dei dati
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90 mb-4">
                    Quando forniamo servizi di automazione per conto dei nostri Clienti:
                  </p>
                  <ul className="body-text text-white/90 space-y-3 mb-4">
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Il Cliente è il Titolare del trattamento</span> nei confronti degli utenti finali che interagiscono con le sue pagine, profili, linee telefoniche o moduli.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <span className="font-bold">Automis agisce come Responsabile del trattamento</span>, trattando i dati esclusivamente secondo le istruzioni del Cliente e in conformità con il contratto e il Data Processing Agreement (DPA) sottoscritto tra le parti.</span></li>
                  </ul>
                  <p className="body-text text-white/90">
                    Per domande su come un’azienda specifica tratta i tuoi dati tramite la propria pagina Facebook/Instagram, sistema telefonico o sito web, contatta direttamente quell’azienda.
                  </p>
                </div>
              </div>

              {/* Sezione 12 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">12.</span>
                  Cookie
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90">
                    Il nostro sito utilizza cookie tecnici necessari e, previo consenso, cookie analitici e di profilazione. Puoi gestire le tue preferenze tramite le impostazioni del browser o il nostro banner cookie.
                  </p>
                </div>
              </div>

              {/* Sezione 13 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">13.</span>
                  Riferimenti alle policy di terze parti
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90 mb-4">
                    I dati degli utenti sulle piattaforme di terze parti vengono trattati anche da tali piattaforme secondo le proprie policy:
                  </p>
                  <ul className="body-text text-white/90 space-y-2 mb-4">
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <Link href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">Meta Privacy Policy</Link> </span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <Link href="https://www.facebook.com/terms/" target="_blank" rel="noopener noreferrer">Meta Terms of Service</Link> </span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <Link href="https://help.instagram.com/581066165581870" target="_blank" rel="noopener noreferrer">Instagram Terms of Use</Link> </span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <Link href="https://developers.facebook.com/terms" target="_blank" rel="noopener noreferrer">Meta Platform Terms (Sviluppatori)</Link> </span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <Link href="https://developers.facebook.com/devpolicy" target="_blank" rel="noopener noreferrer">Meta Developer Policies</Link> </span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <Link href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</Link> </span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span> <Link href="https://elevenlabs.io/privacy-policy" target="_blank" rel="noopener noreferrer">ElevenLabs Privacy Policy</Link> </span></li>
                  </ul>
                  <p className="body-text text-white/90">
                    I nostri servizi non sostituiscono né modificano le policy di queste piattaforme applicabili ai loro utenti.
                  </p>
                </div>
              </div>

              {/* Sezione 14 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">14.</span>
                  Voice AI — Informative specifiche
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90 mb-4">
                    Quando interagisci con un agente vocale AI gestito da Automis per conto di un Cliente:
                  </p>
                  <ul className="body-text text-white/90 space-y-2">
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>La chiamata potrebbe essere gestita da un sistema di intelligenza artificiale, non da un operatore umano.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>La chiamata potrebbe essere registrata e/o trascritta per finalità di erogazione del servizio e controllo qualità.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Puoi richiedere di parlare con un operatore umano in qualsiasi momento.</span></li>
                    <li className="flex items-start"><span className="mr-3 mt-1">•</span><span>Le registrazioni sono conservate in modo sicuro per un periodo limitato come descritto nella Sezione 7.</span></li>
                    <li className="flex items-start"> <span className="mr-3 mt-1">•</span> <span>Le normative applicabili sulla registrazione delle chiamate variano per giurisdizione. Dove richiesto, l’agente IA informerà il chiamante che la chiamata viene registrata e otterrà il consenso verbale prima di procedere.</span></li>
                  </ul>
                </div>
              </div>

              {/* Sezione 15 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">15.</span>
                  Modifiche alla presente policy
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90">
                    Ci riserviamo il diritto di aggiornare questa Privacy Policy in qualsiasi momento. Le modifiche significative verranno comunicate tramite il sito web o via email. La data dell’ultimo aggiornamento è indicata in cima al documento.
                  </p>
                </div>
              </div>

              {/* Sezione 16 */}
              <div id="contatti-commerciali" className="mb-12 scroll-mt-24">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">16.</span>
                  Contatti commerciali, guide su WhatsApp e call
                </h2>
                <div className="space-y-6">
                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">16.1 Se ti contattiamo su LinkedIn</h3>
                    <p className="body-text text-white/90 mb-4">Se ti scriviamo su LinkedIn come potenziale cliente, ecco cosa devi sapere. Il titolare del trattamento è Automis (vedi Sezione 1).</p>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Da dove arrivano i dati:</span> dal tuo profilo LinkedIn pubblico, anche attraverso Sales Navigator. Sono informazioni accessibili al pubblico.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Quali dati:</span> nome e cognome, ruolo, azienda, link al tuo profilo e i messaggi che ci scambiamo su LinkedIn.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Perché:</span> per contattarti, a mano e una persona per volta, su un tema legato al tuo ruolo, e per offrirti una guida gratuita.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Base giuridica:</span> legittimo interesse (Art. 6.1.f GDPR). L’interesse è presentare i nostri servizi a imprese e professionisti che possono averne bisogno. Per questo scriviamo poco, a mano, e solo a chi svolge un ruolo pertinente. Puoi opporti in qualsiasi momento (vedi 16.4).</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Email:</span> non usiamo indirizzi email trovati online per inviarti comunicazioni promozionali. Ti scriviamo per email a scopo promozionale solo se ci dai il consenso.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Per quanto tempo:</span> finché la conversazione è attiva e per un massimo di 12 mesi dall’ultimo scambio, poi cancelliamo i dati. Se diventi cliente valgono i tempi della Sezione 7.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">A chi vanno:</span> ai fornitori elencati nella Sezione 5 (tra cui il CRM GoHighLevel, n8n, Supabase e Hetzner) e a LinkedIn, che gestisce la piattaforma. Per i trasferimenti fuori dallo Spazio economico europeo vedi la Sezione 6.</span></li>
                    </ul>
                  </div>

                  <div id="whatsapp" className="scroll-mt-24 bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">16.2 Se ci scrivi su WhatsApp per una guida</h3>
                    <p className="body-text text-white/90 mb-4">Se scrivi al numero WhatsApp di Automis per ricevere una guida gratuita, trattiamo i tuoi dati per mandartela e per risponderti.</p>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Quali dati:</span> il tuo numero di telefono, il nome del tuo profilo WhatsApp, i messaggi, la guida che hai richiesto, quando apri la guida online e le note sulla conversazione.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Base giuridica:</span> la tua richiesta (misure precontrattuali, Art. 6.1.b GDPR) e il nostro legittimo interesse a seguire la conversazione (Art. 6.1.f GDPR).</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Chi risponde:</span> un assistente di intelligenza artificiale, che lo dichiara. Passa la conversazione a una persona quando serve o quando lo chiedi tu. Non prendiamo decisioni automatizzate che producano effetti su di te: l’assistente può suggerire a che punto è la conversazione, e lo conferma una persona.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Cosa riceve l’assistente:</span> per generare ogni risposta mandiamo al fornitore dell’IA (OpenAI) il nome del tuo profilo WhatsApp, il ruolo, il settore e l’obiettivo che ci hai indicato, le guide che hai ricevuto e gli ultimi 20 messaggi della conversazione. Non mandiamo il tuo numero di telefono.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Lettore online:</span> per aprire la guida ti chiediamo di confermare il numero e usiamo un cookie tecnico per riconoscerti. Non usiamo questo cookie per la pubblicità.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Fornitori coinvolti:</span> Meta (WhatsApp), Twilio, OpenAI, oltre a quelli della Sezione 5. Per i trasferimenti fuori dallo Spazio economico europeo vedi la Sezione 6.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">STOP:</span> scrivi STOP in qualsiasi momento e smettiamo di scriverti.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Novità e altre guide:</span> ti riscriviamo per altre guide o novità solo se ci dai il permesso. Puoi ritirarlo con STOP.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Per quanto tempo:</span> come in 16.1.</span></li>
                    </ul>
                  </div>

                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">16.3 Se facciamo una call insieme</h3>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Registrazione:</span> prima di iniziare ti chiediamo a voce se puoi essere registrato. Senza il tuo sì non registriamo. La base giuridica è il tuo consenso (Art. 6.1.a GDPR) e puoi ritirarlo in qualsiasi momento.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Cosa si registra:</span> audio, trascrizione e riepilogo della call, con Fathom (vedi Sezione 5.2). Servono a prendere appunti e a preparare la proposta.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Per quanto tempo:</span> per un massimo di 12 mesi dalla call, salvo che tu diventi cliente (Sezione 7).</span></li>
                    </ul>
                  </div>

                  <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">16.4 Il tuo diritto di opporti</h3>
                    <p className="body-text text-white/90 mb-4">Puoi opporti in qualsiasi momento al trattamento dei tuoi dati per i nostri contatti commerciali. Scrivici STOP qui su LinkedIn, su WhatsApp o a support@automis.ai: smettiamo subito di contattarti. Conserviamo solo il minimo necessario (il tuo nome e il link al profilo) per non scriverti più.</p>
                    <p className="body-text text-white/90 mb-4">Gli altri diritti (accesso, rettifica, cancellazione, limitazione, portabilità, revoca del consenso) e il reclamo all’autorità di controllo sono descritti nella Sezione 8. In Italia puoi rivolgerti al <Link href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">Garante per la protezione dei dati personali</Link>.</p>
                  </div>

                  <div id="link-personali" className="scroll-mt-24 bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">16.5 Se apri il link personale di una guida</h3>
                    <p className="body-text text-white/90 mb-4">Alcuni link alle nostre guide sono personali. Te li manda Luca Casillo per Automis, di solito su LinkedIn, e finiscono con un codice di sei caratteri (per esempio ?p=k7x2mn). Luca tiene sul suo computer di lavoro un elenco che collega ogni codice al nome e al profilo LinkedIn della persona a cui l’ha mandato.</p>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Cosa registriamo:</span> quando apri un link personale, la pagina ti chiede se può avvisare Luca. Se rispondi di sì, salviamo il codice, la guida, la data della prima apertura e la versione e la data del tuo consenso. Luca vede queste informazioni accanto al tuo nome. Se rispondi di no, o non rispondi, non registriamo niente. In ogni caso non salviamo il tuo indirizzo IP né informazioni sul tuo dispositivo.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">A cosa serve:</span> a dare a Luca un po’ di contesto quando ci scrivi: sa che hai aperto la guida. Non ti mandiamo promemoria sulla base di questo dato.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Base giuridica:</span> il tuo consenso (art. 122 del Codice privacy e art. 6.1.a GDPR). Per questo dato non usiamo il legittimo interesse.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Cookie:</span> per ricordare la tua scelta salviamo sul tuo dispositivo un cookie tecnico (automis_link_aperto), per 90 giorni.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Il codice nel messaggio WhatsApp:</span> se ci scrivi su WhatsApp dal link, il messaggio già pronto contiene il codice («rif. k7x2mn»). Lo vedi e decidi tu se mandarlo. Per il resto vale la 16.2.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Chi tratta i dati:</span> Automis, titolare del trattamento (Sezione 1). Per conto nostro, Vercel ospita il sito e Supabase conserva il dato. Per i trasferimenti fuori dallo Spazio economico europeo vedi la Sezione 6.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Per quanto tempo:</span> 90 giorni dalla prima apertura. Poi cancelliamo il dato dal sito e dal computer di Luca.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Come cambiare idea:</span> puoi ritirare il consenso quando vuoi, con il pulsante «Ritira il consenso» sulla stessa pagina, oppure scrivendo a support@automis.ai con il codice del tuo link. Cancelliamo l’apertura dal sito e dal computer di Luca. Quello che è successo prima della revoca resta lecito.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Da dove arrivano gli altri dati:</span> il tuo nome e il link al tuo profilo li abbiamo dal collegamento su LinkedIn con Luca e dall’esportazione dei dati del suo account (vedi 16.1).</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">I tuoi diritti:</span> accesso, rettifica, cancellazione, limitazione, opposizione e portabilità (artt. 15-21 GDPR). Scrivi a support@automis.ai: rispondiamo entro un mese. Per il reclamo vedi la Sezione 8: in Italia puoi rivolgerti al Garante per la protezione dei dati personali.</span></li>
                    </ul>
                  </div>

                  <div id="email-guide" className="scroll-mt-24 bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                    <h3 className="card-heading text-white mb-4">16.6 Se lasci la tua email per una guida</h3>
                    <p className="body-text text-white/90 mb-4">Su alcune pagine delle guide puoi lasciare nome ed email al posto del numero WhatsApp. La guida si apre subito e ti mandiamo una mail con il link.</p>
                    <ul className="body-text text-white/90 space-y-2">
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Quali dati:</span> il tuo nome (lo usiamo per salutarti nelle mail), la tua email, le guide che chiedi, la pagina da cui arrivi, quando apri una guida online e, per le mail che ti mandiamo, quali apri e su quali link clicchi. Se ci dai il consenso, registriamo anche data, ora e testo che hai accettato.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">La mail con la guida:</span> te la mandiamo perché l’hai chiesta (misure precontrattuali, Art. 6.1.b GDPR).</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Altre guide e novità:</span> per ricevere la guida con questo modulo serve la spunta sotto il campo email, con cui ti iscrivi anche alle mail successive (consenso, Art. 6.1.a GDPR). Nelle prime due settimane ti mandiamo qualche mail con guide, esempi e casi reali, poi al massimo una a settimana. Scegliamo la versione della mail in base alla guida che hai chiesto (per esempio per CFO o per studi professionali): non prendiamo decisioni automatizzate che producano effetti su di te. Puoi ritirare il consenso quando vuoi.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Come smettere:</span> con il link per disiscriverti in fondo a ogni mail, o scrivendoci (Sezione 17). Smettiamo di scriverti subito.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Lettore online:</span> usiamo un cookie tecnico per riconoscerti, valido 30 giorni. Contiene un codice ricavato dalla tua email, non l’email. Non lo usiamo per la pubblicità.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Fornitori coinvolti:</span> GoHighLevel / LeadConnector (CRM e invio delle email), oltre a quelli della Sezione 5. Per i trasferimenti fuori dallo Spazio economico europeo vedi la Sezione 6.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">Per quanto tempo:</span> con il consenso, finché non lo ritiri. Se per 60 giorni non clicchi su nessuna mail ti chiediamo se vuoi continuare, e se non rispondi smettiamo di scriverti. Dopo che ritiri il consenso, come in 16.1.</span></li>
                      <li className="flex items-start"><span className="mr-3 mt-1">•</span><span><span className="font-semibold">I tuoi diritti:</span> accesso, rettifica, cancellazione, limitazione, portabilità e opposizione, come nella Sezione 8. Puoi anche presentare reclamo al Garante per la protezione dei dati personali.</span></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Sezione 17 */}
              <div className="mb-12">
                <h2 className="section-heading text-white mb-6 flex items-center">
                  <span className="mr-3">17.</span>
                  Contatti
                </h2>
                <div className="bg-blue-darkest/30 backdrop-blur-lg border border-blue-middle/20 rounded-2xl p-8 hover:bg-yellow-light/30 hover:border-yellow-light/30 transition-all duration-300">
                  <p className="body-text text-white/90 mb-2">
                    Per qualsiasi domanda, richiesta o reclamo:
                  </p>
                  <p className="body-text text-white/90 mb-2 font-semibold">
                    <span className="font-bold">Automis</span> — AI & Marketing Agency
                  </p>
                  <p className="body-text text-white/90 mb-2">
                    <span className="font-semibold">Email:</span>{" "}
                    <Link
                      href="mailto:support@automis.ai"
                      className="text-blue-middle hover:text-yellow-light transition-all duration-300"
                    >
                      support@automis.ai
                    </Link>
                  </p>
                  <p className="body-text text-white/90 mb-2">
                    <span className="font-semibold">Sito web:</span>{" "}
                    <Link
                      href="https://automis.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-middle hover:text-yellow-light transition-all duration-300"
                    >
                      https://automis.ai
                    </Link>
                  </p>
                  <p className="body-text text-white/90">
                    <span className="">Sede legale:</span> <span className="font-bold">Harju maakond, Tallinn, Kesklinna linnaosa, Järvevana tee 9, 11314</span>
                  </p>
                  <p className="body-text text-white/90">
                    <span className="">N. registrazione:</span> <span className="font-bold">17179196</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AkpagerLayout>
  );
};

export default PrivacyPolicy;