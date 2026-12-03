import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { CMEC } from "@/lib/cmec";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales | CMEC" },
      { name: "description", content: "Mentions légales du site de CMEC, Cabinet Marocain d’Études et de Coordination." },
      { property: "og:title", content: "Mentions légales | CMEC" },
      { property: "og:description", content: "Informations légales de CMEC SARL." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <LegalPage title="Mentions légales">
      <p><strong>{CMEC.fullName} (CMEC)</strong> — SARL au capital de 100 000 DH.</p>
      <p>Siège : {CMEC.address.join(", ")}.</p>
      <p>RC : 441975 Casablanca — ICE : 000228275000052.</p>
      <p>Dirigeant : Soufiane Laaouani.</p>
      <p>Contact : {CMEC.phone} — {CMEC.email}</p>
    </LegalPage>
  ),
});
