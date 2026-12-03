import { useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { CMEC, openQuote } from "@/lib/cmec";
import { WhatsAppIcon } from "./icons";

/**
 * Live chat V1 (front-end). Replace <ChatWidget /> by a Crisp / Tidio / Intercom / HubSpot
 * snippet later — keep the same mount point.
 */
const CHOICES: { label: string; action: () => void }[] = [
  { label: "Demander un devis", action: () => openQuote() },
  { label: "Obtenir des informations", action: () => window.open(CMEC.whatsappHref, "_blank", "noopener") },
  { label: "Présenter un projet", action: () => openQuote() },
  { label: "Proposer un partenariat", action: () => openQuote("Partenariat") },
  { label: "Autre demande", action: () => openQuote("Autre") },
];

function ChatWidget() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      {open && (
        <div role="dialog" aria-label="Chat CMEC" className="absolute bottom-16 right-0 w-[min(20rem,calc(100vw-2rem))] overflow-hidden border bg-card shadow-2xl animate-in fade-in slide-in-from-bottom-2">
          <div className="bg-night p-4 text-night-foreground">
            <p className="font-semibold">Bonjour 👋</p>
            <p className="text-sm text-night-foreground/75">Comment pouvons-nous vous aider ?</p>
          </div>
          <ul className="p-2">
            {CHOICES.map((c) => (
              <li key={c.label}>
                <button onClick={() => { c.action(); setOpen(false); }} className="w-full rounded-sm px-3 py-2.5 text-left text-sm font-medium transition-colors hover:bg-concrete">
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Fermer le chat" : "Ouvrir le chat"}
        className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105">
        {open ? <X /> : <MessageSquare />}
      </button>
    </div>
  );
}

export function Floating() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <a href={CMEC.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Écrire à CMEC sur WhatsApp"
        className="grid h-12 w-12 place-items-center rounded-full bg-whatsapp text-signal-foreground shadow-lg transition-transform hover:scale-105">
        <WhatsAppIcon className="h-6 w-6" />
      </a>
      <ChatWidget />
    </div>
  );
}
