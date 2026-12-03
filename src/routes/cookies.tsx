import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookies | CMEC" },
      { name: "description", content: "Utilisation des cookies sur le site de CMEC." },
      { property: "og:title", content: "Cookies | CMEC" },
      { property: "og:description", content: "Politique cookies du site CMEC." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <LegalPage title="Cookies">
      <p>Ce site n’utilise pas de cookies publicitaires ni de traceurs de mesure d’audience à ce jour.</p>
      <p>La carte intégrée (Google Maps) peut déposer ses propres cookies lors de son affichage.</p>
    </LegalPage>
  ),
});
