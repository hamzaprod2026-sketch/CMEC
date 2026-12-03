import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { PRESTATIONS } from "@/lib/cmec";

type Errors = { [k: string]: string | undefined; name?: string; phone?: string; email?: string; prestation?: string; message?: string; consent?: string; file?: string };

export function QuoteForm() {
  const [prestation, setPrestation] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const h = (e: Event) => {
      const d = (e as CustomEvent<string | undefined>).detail;
      if (d) setPrestation(d);
      setSent(false);
    };
    window.addEventListener("cmec:quote", h);
    return () => window.removeEventListener("cmec:quote", h);
  }, []);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const errs: Errors = {};
    if (v("name").length < 2) errs.name = "Veuillez indiquer votre nom.";
    if (!/^[+\d\s().-]{8,20}$/.test(v("phone"))) errs.phone = "Numéro de téléphone invalide.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) errs.email = "Adresse email invalide.";
    if (!v("prestation")) errs.prestation = "Veuillez choisir un type de prestation.";
    if (v("message").length < 10) errs.message = "Décrivez brièvement votre besoin (10 caractères min.).";
    if (!f.get("consent")) errs.consent = "Votre accord est nécessaire pour traiter la demande.";
    const file = f.get("file");
    if (file instanceof File && file.size > 10 * 1024 * 1024) errs.file = "Fichier trop volumineux (10 Mo max).";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // TODO backend : connecter l'envoi (email / base de données). V1 = front-end uniquement.
    console.info("[CMEC] Demande de devis (backend à connecter)", Object.fromEntries(f));
    setSent(true);
    e.currentTarget.reset();
    setPrestation("");
  }

  if (sent)
    return (
      <div role="status" className="flex flex-col items-start gap-4 border bg-card p-8">
        <CheckCircle2 className="h-10 w-10 text-steel" />
        <p className="text-lg font-semibold">Merci. Votre demande a bien été enregistrée. Notre équipe vous contactera dans les meilleurs délais.</p>
        <button onClick={() => setSent(false)} className="text-sm font-medium text-steel underline underline-offset-4">Envoyer une autre demande</button>
      </div>
    );

  const input = "mt-1.5 w-full rounded-sm border border-input bg-background px-3.5 py-3 text-base outline-none transition focus:border-steel focus:ring-2 focus:ring-steel/20";
  const err = (k: string) => errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-destructive">{errors[k]}</p>;
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form onSubmit={submit} noValidate className="border bg-card p-6 sm:p-8">
      <h3 className="text-2xl font-bold">Demander un devis</h3>
      <p className="mt-1 text-sm text-muted-foreground">Les champs marqués * sont obligatoires.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="name" className="text-sm font-medium">Nom et prénom *</label><input id="name" name="name" autoComplete="name" className={input} {...aria("name")} />{err("name")}</div>
        <div><label htmlFor="company" className="text-sm font-medium">Société</label><input id="company" name="company" autoComplete="organization" className={input} /></div>
        <div><label htmlFor="phone" className="text-sm font-medium">Téléphone *</label><input id="phone" name="phone" type="tel" autoComplete="tel" className={input} {...aria("phone")} />{err("phone")}</div>
        <div><label htmlFor="email" className="text-sm font-medium">Email *</label><input id="email" name="email" type="email" autoComplete="email" className={input} {...aria("email")} />{err("email")}</div>
        <div className="sm:col-span-2">
          <label htmlFor="prestation" className="text-sm font-medium">Type de projet / prestation *</label>
          <select id="prestation" name="prestation" value={prestation} onChange={(e) => setPrestation(e.target.value)} className={input} {...aria("prestation")}>
            <option value="">Sélectionner…</option>
            {PRESTATIONS.map((p) => <option key={p}>{p}</option>)}
          </select>{err("prestation")}
        </div>
        <div className="sm:col-span-2"><label htmlFor="message" className="text-sm font-medium">Message / description du besoin *</label><textarea id="message" name="message" rows={5} className={input} {...aria("message")} />{err("message")}</div>
        <div className="sm:col-span-2"><label htmlFor="file" className="text-sm font-medium">Document joint (facultatif)</label><input id="file" name="file" type="file" accept=".pdf,.doc,.docx,.jpg,.png,.dwg" className="mt-1.5 block w-full text-sm file:mr-3 file:rounded-sm file:border-0 file:bg-concrete file:px-3 file:py-2 file:font-medium" {...aria("file")} />{err("file")}</div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm"><input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 accent-[var(--steel)]" {...aria("consent")} /> J’accepte que mes informations soient utilisées afin de répondre à ma demande.</label>
          {err("consent")}
        </div>
      </div>
      <button type="submit" className="mt-6 h-13 w-full rounded-sm bg-signal py-3.5 font-semibold text-signal-foreground transition-opacity hover:opacity-90">Envoyer ma demande</button>
    </form>
  );
}
