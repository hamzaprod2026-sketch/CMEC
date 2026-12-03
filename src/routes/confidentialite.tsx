import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { CMEC } from "@/lib/cmec";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: [
      { title: "Politique de confidentialité | CMEC" },
      { name: "description", content: "Comment CMEC traite les informations transmises via le formulaire de devis." },
      { property: "og:title", content: "Politique de confidentialité | CMEC" },
      { property: "og:description", content: "Traitement des données personnelles par CMEC." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <LegalPage title="Politique de confidentialité">
      <p>Les informations transmises via le formulaire de contact sont utilisées uniquement afin de répondre à votre demande.</p>
      <p>Elles ne sont ni cédées ni revendues à des tiers.</p>
      <p>Pour toute demande d’accès, de rectification ou de suppression : {CMEC.email}.</p>
    </LegalPage>
  ),
});
