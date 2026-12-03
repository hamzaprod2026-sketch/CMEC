/**
 * Réalisations — prêt à l'emploi mais NON affiché en V1 (aucune réalisation réelle fournie).
 * Ajouter des entrées réelles dans REALISATIONS puis monter <Realisations /> dans src/routes/index.tsx.
 */
export type Realisation = {
  photo: string;
  nom: string;
  localisation: string;
  mission: string;
  annee: string;
  description: string;
};

export const REALISATIONS: Realisation[] = [];

export function Realisations({ items = REALISATIONS }: { items?: Realisation[] }) {
  if (!items.length) return null;
  return (
    <section id="realisations" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-4xl font-bold text-primary">Réalisations</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <article key={r.nom} className="border bg-card">
              <img src={r.photo} alt={r.nom} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <p className="eyebrow text-steel">{r.mission} • {r.annee}</p>
                <h3 className="mt-2 text-lg font-bold">{r.nom}</h3>
                <p className="text-sm text-muted-foreground">{r.localisation}</p>
                <p className="mt-3 text-sm">{r.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
