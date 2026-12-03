import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { CMEC, openQuote } from "@/lib/cmec";
import { Logo, WhatsAppIcon } from "./icons";

const NAV = [
  ["Accueil", "#accueil"],
  ["CMEC", "#cmec"],
  ["Expertises", "#expertises"],
  ["Notre approche", "#approche"],
  ["Contact", "#contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#accueil" aria-label="CMEC — accueil"><Logo /></a>
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex gap-7 text-sm font-medium">
            {NAV.map(([l, h]) => (
              <li key={h}><a href={h} className="text-foreground/80 transition-colors hover:text-steel">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={CMEC.phoneHref} className="hidden items-center gap-2 font-mono text-sm text-primary xl:flex">
            <Phone className="h-4 w-4" /> {CMEC.phone}
          </a>
          <a href={CMEC.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Contacter CMEC sur WhatsApp"
            className="hidden h-10 w-10 place-items-center rounded-sm bg-whatsapp text-signal-foreground transition-opacity hover:opacity-90 sm:grid">
            <WhatsAppIcon />
          </a>
          <button onClick={() => openQuote()} className="h-10 rounded-sm bg-signal px-4 text-sm font-semibold text-signal-foreground transition-opacity hover:opacity-90">
            Demander un devis
          </button>
          <button className="grid h-10 w-10 place-items-center lg:hidden" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t bg-background px-4 pb-6 lg:hidden" aria-label="Navigation mobile">
          <ul className="divide-y">
            {NAV.map(([l, h]) => (
              <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-3.5 font-medium">{l}</a></li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href={CMEC.phoneHref} className="flex h-12 items-center justify-center gap-2 rounded-sm border font-medium"><Phone className="h-4 w-4" /> Appeler</a>
            <a href={CMEC.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-sm bg-whatsapp font-medium text-signal-foreground"><WhatsAppIcon /> WhatsApp</a>
          </div>
        </nav>
      )}
    </header>
  );
}
