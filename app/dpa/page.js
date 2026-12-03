import Link from "next/link";
import AkpagerLayout from "@/layouts/AkpagerLayout";

// Data Processing Agreement (Art. 28 GDPR). Referenced by section 6 of the Terms of
// Service: accepted online together with the Terms (e.g. the checkbox at Stripe
// checkout) or signed as a PDF if the Client asks. Legal page, noindex, out of the
// sitemap; Italian twin at /it/dpa, no PT version.
export const metadata = {
  title: "Data Processing Agreement (DPA) | Automis",
  description: "Data processing agreement under Art. 28 GDPR between Automis and its Clients.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "https://automis.ai/dpa",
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
  ["Supabase Inc.", "Database and storage of conversations and contacts", "European Union (Ireland), project dedicated to the Client"],
  ["Hetzner Online GmbH", "Servers running the automations", "European Union (Germany)"],
  ["OpenAI, L.L.C. / Anthropic, PBC", "Language models that generate the assistant's replies", "United States (Data Privacy Framework and Standard Contractual Clauses)"],
  ["Google LLC (Google Workspace)", "Sending alert and summary emails to the Client", "EU / United States (Data Privacy Framework and Standard Contractual Clauses)"],
  ["Vercel Inc.", "Hosting of the Client dashboard", "EU / United States (Data Privacy Framework and Standard Contractual Clauses)"],
];

export default function DpaEN() {
  return (
    <AkpagerLayout header={6} footer={1} bodyClass="home-nine" onePage={false}>
      <section className="hero-padding bg-bg-primary relative z-1">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="py-20">
            <div className="mb-12">
              <h1 className="hero-heading text-white mb-4 uppercase">Data Processing Agreement (DPA)</h1>
              <p className="sub-heading text-white/90 mb-2">Under Article 28 of Regulation (EU) 2016/679 (GDPR)</p>
              <p className="body-text text-white/60">Last updated: December 3, 2026</p>
            </div>

            <div className="max-w-4xl space-y-12">
              <div>
                <H2>1. Parties and acceptance</H2>
                <div className="space-y-4">
                  <P>
                    This Agreement forms part of the <Link href="/terms-of-service" className="text-blue-middle hover:underline">Terms of Service</Link> of Automis
                    (registered in Estonia, no. <B>17179196</B>, registered office Järvevana tee 9, 11314 Tallinn), the <B>&quot;Processor&quot;</B>, and governs the
                    personal data Automis processes on behalf of the Client, the <B>&quot;Controller&quot;</B>.
                  </P>
                  <P>
                    The Agreement is concluded in electronic form (Art. 28(9) GDPR) when the Client accepts the Terms of Service online, for example by ticking the
                    acceptance box at checkout, or when the Client signs it. It remains in force for as long as the services are provided.
                  </P>
                </div>
              </div>

              <div>
                <H2>2. Subject matter, nature and purpose</H2>
                <P>
                  Automis processes personal data only to provide the services described in its individual agreement with the Client (for example: automatic replies to
                  comments and messages on the Client&apos;s social pages, collecting the contact details of people asking for information, handing conversations over to
                  the Client&apos;s staff, alerts and summaries, handling calls on the Client&apos;s behalf). Operations include collection, recording, organisation,
                  storage, consultation, processing through artificial intelligence models, disclosure to the Client and erasure.
                </P>
              </div>

              <div>
                <H2>3. Types of data and data subjects</H2>
                <div className="space-y-4">
                  <P><B>Data subjects:</B> people who write to, comment on or call the Client (the Client&apos;s prospects and customers), and the Client&apos;s staff using the dashboard.</P>
                  <P><B>Data:</B></P>
                  <UL
                    items={[
                      "name, username and social profile identifiers;",
                      "content of comments, private messages and conversations with the assistant;",
                      "contact details left by the data subject (phone, email, preferred time slot);",
                      "information the data subject chooses to write about their own situation (for example age or employment);",
                      "for voice services: phone number, call recording and transcript, where the agreement provides for them.",
                    ]}
                  />
                  <P>
                    Automis does not ask for special categories of data (Art. 9 GDPR). If a data subject writes them spontaneously, they are processed only to handle the
                    conversation and, when written in a public comment, the assistant can hide them according to the rules agreed with the Client.
                  </P>
                </div>
              </div>

              <div>
                <H2>4. Controller&apos;s instructions</H2>
                <P>
                  Automis processes data only on the Client&apos;s documented instructions: the Terms, the individual agreement, the onboarding form completed by the Client
                  and later written requests (email included). If an instruction appears to infringe the GDPR or other law, Automis informs the Client immediately.
                  Automis does not use the Client&apos;s data for its own purposes or to train artificial intelligence models.
                </P>
              </div>

              <div>
                <H2>5. Confidentiality</H2>
                <P>Only Automis personnel who need the data to provide the service have access to it, and they are bound by confidentiality.</P>
              </div>

              <div>
                <H2>6. Security measures (Art. 32 GDPR)</H2>
                <UL
                  items={[
                    "a database dedicated to each Client, separate from other clients' data, on servers in the European Union;",
                    "encryption of data in transit (TLS) and at rest;",
                    "dashboard access through personal accounts; service keys and credentials stored separately and with the minimum permissions needed;",
                    "filters that recognise personal data written in public comments and handle it according to the Client's rules (for example by hiding the comment);",
                    "protections against spam, abuse and attempts to manipulate the assistant;",
                    "a supervised trial period before the assistant replies on its own.",
                  ]}
                />
              </div>

              <div>
                <H2>7. Sub-processors</H2>
                <div className="space-y-4">
                  <P>
                    The Client gives Automis general authorisation to use the sub-processors listed below and in section 5 of the{" "}
                    <Link href="/privacy-policy" className="text-blue-middle hover:underline">Privacy Policy</Link>. Automis imposes on them data protection obligations
                    equivalent to this Agreement and notifies the Client by email at least 15 days before adding or replacing one: the Client may object on reasonable
                    grounds and, if no solution is found, terminate without penalty.
                  </P>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left body-text text-white/80 border border-white/10">
                      <thead>
                        <tr className="text-white">
                          <th className="p-3 border-b border-white/10">Provider</th>
                          <th className="p-3 border-b border-white/10">Activity</th>
                          <th className="p-3 border-b border-white/10">Where</th>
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
                    Meta Platforms (Facebook, Instagram, WhatsApp) is the platform hosting the Client&apos;s own pages and operates under its own terms: it is not a
                    sub-processor of Automis.
                  </P>
                </div>
              </div>

              <div>
                <H2>8. Transfers outside the European Union</H2>
                <P>
                  Data is stored in the European Union. When a provider processes it outside the European Economic Area (for example the language models), the transfer
                  relies on an adequacy decision (EU-US Data Privacy Framework) or on Standard Contractual Clauses (Art. 46 GDPR).
                </P>
              </div>

              <div>
                <H2>9. Assistance to the Controller</H2>
                <P>
                  Automis helps the Client answer data subject requests (access, rectification, erasure, objection and the other rights in Arts. 15-22 GDPR), forwards
                  without delay any request it receives directly, and cooperates, within its role, on security of processing, impact assessments and consultation of the
                  supervisory authority.
                </P>
              </div>

              <div>
                <H2>10. Personal data breaches</H2>
                <P>
                  Automis informs the Client of any personal data breach without undue delay and in any case within 48 hours of becoming aware of it, with the information
                  available on the nature of the breach, the data and data subjects concerned, the likely consequences and the measures taken.
                </P>
              </div>

              <div>
                <H2>11. End of the service</H2>
                <P>
                  When the services end, at the Client&apos;s choice Automis returns the data in a commonly used format (for example CSV) or deletes it, within 30 days,
                  except where the law requires it to be kept.
                </P>
              </div>

              <div>
                <H2>12. Audits</H2>
                <P>
                  Automis makes available to the Client the information needed to demonstrate compliance with this Agreement and allows reasonable audits, with at least
                  30 days&apos; notice and at the Client&apos;s expense, without access to other clients&apos; data.
                </P>
              </div>

              <div>
                <H2>13. Contact</H2>
                <P>
                  For any request about data processing: <a href="mailto:support@automis.ai" className="text-blue-middle hover:underline">support@automis.ai</a>.
                </P>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AkpagerLayout>
  );
}
