import AutomisEnShell from "@/components/site/AutomisEnShell";
import FreeAuditPage from "@/components/free-audit/FreeAuditPage";
import { auditMetadata } from "@/components/free-audit/meta";

// Audit IA gratuito (10/12/2026): sostituisce la Jumpstart Audit a pagamento.
export const metadata = auditMetadata("pt");

export default function AuditoriaIaGratuitaPage() {
  return (
    <AutomisEnShell>
      <FreeAuditPage />
    </AutomisEnShell>
  );
}
