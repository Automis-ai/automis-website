// Modulo di avvio per un nuovo cliente: si manda il link dopo il si' (es.
// /it/avvio?azienda=MiaPensione). Privato: noindex, fuori dal sitemap e dal
// cambio lingua (lib/locales.js).
import OnboardingForm from "@/components/avvio/OnboardingForm";

export const metadata = {
  title: { absolute: "Modulo di avvio | Automis" },
  description: "Le scelte che servono per configurare il vostro assistente IA.",
  robots: { index: false, follow: false },
};

export default function AvvioPage({ searchParams }) {
  const company = typeof searchParams?.azienda === "string" ? searchParams.azienda.slice(0, 120) : "";
  return <OnboardingForm company={company} />;
}
