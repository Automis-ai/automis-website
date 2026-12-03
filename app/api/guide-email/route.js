// Variante «solo email» delle guide (?via=mail): email -> contatto GHL + cookie del lettore. Logica in lib/guideEmail.js.
// Variabili: GHL_API_KEY, GHL_LOCATION_ID (già su Vercel); la firma del cookie usa GUIDE_GATE_SECRET o GHL_API_KEY.
import { getCatalogo } from "@/lib/guideCatalogo";
import { handleGuideEmail } from "@/lib/guideEmail";

export const dynamic = "force-dynamic";

export async function POST(req) {
  return handleGuideEmail(req, { catalog: await getCatalogo() });
}
