import Link from "next/link";
import AkpagerLayout from "@/layouts/AkpagerLayout";

// Accordo sul trattamento dei dati (Art. 28 GDPR). Richiamato dalla sezione 6 dei
// Termini di servizio: si accetta online insieme ai Termini (es. la casella al
// pagamento su Stripe) oppure si firma in PDF se il Cliente lo chiede.
// Pagina legale, fuori dal sitemap e noindex; EN gemella su /dpa, niente PT.
export const metadata = {
  title: "Accordo sul trattamento dei dati (DPA) | Automis",
  description:
    "Accordo sul trattamento dei dati personali ai sensi dell'Art. 28 GDPR tra Automis e i suoi Clienti.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "https://automis.ai/it/dpa",
    languages: {
      en: "https://automis.ai/dpa",
      "it-IT": "https://automis.ai/it/dpa",
    },
  },
};

const H2 = ({ children }) => <h2 className="text-2xl font-bold text-white mb-6">{children}</h2>;
const P = ({ children }) => <p className="body-text text-white/80">{children}</p>;
const B = ({ children }) => <span className="font-bold text-white">{children}</span>;
const UL = ({ items }) => (
  <ul className="list-disc pl-6 space-y-2 body-text text-white/80">
    {items.map((t, i) => (
      <li key={i}>{t}</li>
    ))}
  </ul>
);

const SUBPROCESSORS = [
  ["Supabase Inc.", "Database e archiviazione delle conversazioni e dei contatti", "Unione Europea (Irlanda), progetto dedicato al Cliente"],
  ["Hetzner Online GmbH", "Server che eseguono le automazioni", "Unione Europea (Germania)"],
  ["OpenAI, L.L.C. / Anthropic, PBC", "Modelli linguistici che generano le risposte dell'assistente", "Stati Uniti (Data Privacy Framework e Clausole Contrattuali Standard)"],
  ["Google LLC (Google Workspace)", "Invio delle email di avviso e di riepilogo al Cliente", "UE / Stati Uniti (Data Privacy Framework e Clausole Contrattuali Standard)"],
  ["Vercel Inc.", "Hosting della dashboard del Cliente", "UE / Stati Uniti (Data Privacy Framework e Clausole Contrattuali Standard)"],
];

export default function DpaIT() {
  return (
    <AkpagerLayout header={6} footer={1} bodyClass="home-nine" onePage={false}>
      <section className="hero-padding bg-bg-primary relative z-1">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="py-20">
            <div className="mb-12">
              <h1 className="hero-heading text-white mb-4 uppercase">Accordo sul trattamento dei dati (DPA)</h1>
              <p className="sub-heading text-white/90 mb-2">Ai sensi dell&apos;Art. 28 del Regolamento (UE) 2016/679 (GDPR)</p>
              <p className="body-text text-white/60">Ultimo aggiornamento: 3 dicembre 2026</p>
            </div>

            <div className="max-w-4xl space-y-12">
              <div>
                <H2>1. Parti e accettazione</H2>
                <div className="space-y-4">
                  <P>
                    Il presente Accordo è parte integrante dei <Link href="/it/terms-of-service" className="text-blue-middle hover:underline">Termini di servizio</Link> di Automis
                    (registrata in Estonia, n. <B>17179196</B>, sede legale Järvevana tee 9, 11314 Tallinn), di seguito <B>&quot;Responsabile&quot;</B>, e regola il trattamento dei dati
                    personali che Automis svolge per conto del Cliente, di seguito <B>&quot;Titolare&quot;</B>.
                  </P>
                  <P>
                    L&apos;Accordo è concluso in forma elettronica (Art. 28, par. 9 GDPR) quando il Cliente accetta online i Termini di servizio, ad esempio spuntando la casella
                    di accettazione al momento del pagamento, oppure quando il Cliente lo sottoscrive. Resta valido per tutta la durata dei servizi.
                  </P>
                </div>
              </div>

              <div>
                <H2>2. Oggetto, natura e finalità</H2>
                <div className="space-y-4">
                  <P>
                    Automis tratta i dati personali solo per erogare i servizi descritti nel contratto individuale con il Cliente (ad esempio: risposte automatiche a commenti
                    e messaggi sulle pagine social del Cliente, raccolta dei contatti di chi chiede informazioni, passaggio delle conversazioni al personale del Cliente,
                    avvisi e riepiloghi, gestione delle chiamate per conto del Cliente). Le operazioni comprendono raccolta, registrazione, organizzazione, conservazione,
                    consultazione, elaborazione tramite modelli di intelligenza artificiale, comunicazione al Cliente e cancellazione.
                  </P>
                </div>
              </div>

              <div>
                <H2>3. Tipi di dati e categorie di interessati</H2>
                <div className="space-y-4">
                  <P><B>Interessati:</B> le persone che scrivono, commentano o chiamano il Cliente (potenziali clienti e clienti del Cliente), e il personale del Cliente che usa la dashboard.</P>
                  <P><B>Dati:</B></P>
                  <UL
                    items={[
                      "nome, nome utente e identificativi dei profili social;",
                      "contenuto di commenti, messaggi privati e conversazioni con l'assistente;",
                      "dati di contatto lasciati dall'interessato (telefono, email, fascia oraria preferita);",
                      "informazioni che l'interessato sceglie di scrivere sulla propria situazione (ad esempio età o situazione lavorativa);",
                      "per i servizi vocali: numero di telefono, registrazione e trascrizione della chiamata, se previste dal contratto.",
                    ]}
                  />
                  <P>
                    Automis non chiede dati appartenenti a categorie particolari (Art. 9 GDPR). Se un interessato li scrive spontaneamente, vengono trattati solo per
                    gestire la conversazione e, quando sono scritti in un commento pubblico, l&apos;assistente può nasconderli secondo le regole concordate con il Cliente.
                  </P>
                </div>
              </div>

              <div>
                <H2>4. Istruzioni del Titolare</H2>
                <div className="space-y-4">
                  <P>
                    Automis tratta i dati solo su istruzione documentata del Cliente: i Termini, il contratto individuale, il modulo di avvio compilato dal Cliente e le
                    successive richieste scritte (anche via email). Se un&apos;istruzione appare in contrasto con il GDPR o con altre norme, Automis lo segnala subito al Cliente.
                    Automis non usa i dati del Cliente per finalità proprie né per addestrare modelli di intelligenza artificiale.
                  </P>
                </div>
              </div>

              <div>
                <H2>5. Riservatezza</H2>
                <P>Accedono ai dati solo le persone di Automis che ne hanno bisogno per erogare il servizio, vincolate alla riservatezza.</P>
              </div>

              <div>
                <H2>6. Misure di sicurezza (Art. 32 GDPR)</H2>
                <UL
                  items={[
                    "database dedicato a ciascun Cliente, separato dai dati degli altri clienti, su server nell'Unione Europea;",
                    "cifratura dei dati in transito (TLS) e a riposo;",
                    "accesso alla dashboard con account personali; chiavi e credenziali di servizio conservate separatamente e con i permessi minimi necessari;",
                    "filtri che riconoscono i dati personali scritti nei commenti pubblici e li gestiscono secondo le regole del Cliente (ad esempio nascondendo il commento);",
                    "protezioni contro spam, abusi e tentativi di manipolare l'assistente;",
                    "periodo di prova supervisionato prima che l'assistente risponda in autonomia.",
                  ]}
                />
              </div>

              <div>
                <H2>7. Sub-responsabili</H2>
                <div className="space-y-4">
                  <P>
                    Il Cliente autorizza in via generale Automis a ricorrere ai sub-responsabili elencati sotto e nella sezione 5 della{" "}
                    <Link href="/it/privacy-policy" className="text-blue-middle hover:underline">Privacy Policy</Link>. Automis impone loro obblighi di protezione dei dati
                    equivalenti a quelli del presente Accordo e avvisa il Cliente via email almeno 15 giorni prima di aggiungerne o sostituirne uno: il Cliente può opporsi
                    per motivi ragionevoli e, se non si trova una soluzione, recedere senza penali.
                  </P>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left body-text text-white/80 border border-white/10">
                      <thead>
                        <tr className="text-white">
                          <th className="p-3 border-b border-white/10">Fornitore</th>
                          <th className="p-3 border-b border-white/10">Attività</th>
                          <th className="p-3 border-b border-white/10">Dove</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SUBPROCESSORS.map(([who, what, where]) => (
                          <tr key={who}>
                            <td className="p-3 border-b border-white/10">{who}</td>
                            <td className="p-3 border-b border-white/10">{what}</td>
                            <td className="p-3 border-b border-white/10">{where}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <P>
                    Meta Platforms (Facebook, Instagram, WhatsApp) è la piattaforma su cui il Cliente ha le proprie pagine e opera secondo i propri termini: non è un
                    sub-responsabile di Automis.
                  </P>
                </div>
              </div>

              <div>
                <H2>8. Trasferimenti fuori dall&apos;Unione Europea</H2>
                <P>
                  I dati restano conservati nell&apos;Unione Europea. Quando un fornitore li elabora fuori dallo Spazio Economico Europeo (ad esempio i modelli linguistici),
                  il trasferimento avviene sulla base di una decisione di adeguatezza (EU-US Data Privacy Framework) o delle Clausole Contrattuali Standard (Art. 46 GDPR).
                </P>
              </div>

              <div>
                <H2>9. Assistenza al Titolare</H2>
                <P>
                  Automis assiste il Cliente nel rispondere alle richieste degli interessati (accesso, rettifica, cancellazione, opposizione e gli altri diritti degli
                  Artt. 15-22 GDPR), inoltra senza ritardo le richieste che riceve direttamente e collabora, per quanto di sua competenza, alla sicurezza del trattamento,
                  alle valutazioni d&apos;impatto e alla consultazione dell&apos;autorità di controllo.
                </P>
              </div>

              <div>
                <H2>10. Violazioni dei dati</H2>
                <P>
                  Automis informa il Cliente di qualsiasi violazione dei dati personali senza ingiustificato ritardo e comunque entro 48 ore da quando ne viene a conoscenza,
                  con le informazioni disponibili sulla natura della violazione, i dati e gli interessati coinvolti, le probabili conseguenze e le misure adottate.
                </P>
              </div>

              <div>
                <H2>11. Fine del servizio</H2>
                <P>
                  Alla cessazione dei servizi, su scelta del Cliente, Automis restituisce i dati in un formato di uso comune (ad esempio CSV) oppure li cancella, entro
                  30 giorni, salvo gli obblighi di conservazione previsti dalla legge.
                </P>
              </div>

              <div>
                <H2>12. Verifiche</H2>
                <P>
                  Automis mette a disposizione del Cliente le informazioni necessarie a dimostrare il rispetto del presente Accordo e consente verifiche ragionevoli, con
                  un preavviso di almeno 30 giorni e a spese del Cliente, senza accesso ai dati di altri clienti.
                </P>
              </div>

              <div>
                <H2>13. Contatti</H2>
                <P>
                  Per qualsiasi richiesta sul trattamento dei dati: <a href="mailto:support@automis.ai" className="text-blue-middle hover:underline">support@automis.ai</a>.
                </P>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AkpagerLayout>
  );
}
