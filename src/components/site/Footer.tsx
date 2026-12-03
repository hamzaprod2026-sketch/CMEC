import { Link } from "@tanstack/react-router";
import { CMEC, openQuote } from "@/lib/cmec";
import { Logo } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-night text-night-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm text-night-foreground/70">{CMEC.fullName}. Bureau d’études techniques spécialisé en génie civil.</p>
          <button onClick={() => openQuote("Partenariat")} className="mt-4 text-sm text-night-foreground/80 underline underline-offset-4 hover:text-night-foreground">Proposer un partenariat</button>
        </div>
        <nav aria-label="Liens du pied de page">
          <p className="eyebrow text-night-foreground/50">Navigation</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[["Accueil", "/#accueil"], ["CMEC", "/#cmec"], ["Expertises", "/#expertises"], ["Contact", "/#contact"]].map(([l, h]) => (
              <li key={h}><a href={h} className="text-night-foreground/80 hover:text-night-foreground">{l}</a></li>
            ))}
            <li><button onClick={() => openQuote()} className="text-night-foreground/80 hover:text-night-foreground">Demander un devis</button></li>
          </ul>
        </nav>
        <div>
          <p className="eyebrow text-night-foreground/50">Coordonnées</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={CMEC.phoneHref} className="hover:underline">{CMEC.phone}</a></li>
            <li><a href={`mailto:${CMEC.email}`} className="hover:underline">{CMEC.email}</a></li>
            <li className="text-night-foreground/70">Tit Mellil, Maroc</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-night-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-night-foreground/60 sm:px-6 md:flex-row md:justify-between">
          <p>© {year} CMEC — {CMEC.fullName}. Tous droits réservés.</p>
          <ul className="flex gap-5">
            <li><Link to="/mentions-legales" className="hover:text-night-foreground">Mentions légales</Link></li>
            <li><Link to="/confidentialite" className="hover:text-night-foreground">Politique de confidentialité</Link></li>
            <li><Link to="/cookies" className="hover:text-night-foreground">Cookies</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
