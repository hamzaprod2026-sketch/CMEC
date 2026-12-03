import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Building2, Waves, Droplets, Route as RouteIcon, Layers, Zap, Ruler, HardHat, Phone, Mail, MapPin, Check } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Floating } from "@/components/site/Floating";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Reveal } from "@/components/site/Reveal";
import { CMEC, openQuote } from "@/lib/cmec";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import dBat from "@/assets/d-batiment.jpg";
import dVrd from "@/assets/d-vrd.jpg";
import dRoutes from "@/assets/d-routes.jpg";
import dEau from "@/assets/d-eau.jpg";
import dRes from "@/assets/d-reseaux.jpg";
import dTp from "@/assets/d-tp.jpg";

const TITLE = "CMEC | Bureau d’études Génie Civil & Infrastructures au Maroc";
const DESC = "CMEC, Cabinet Marocain d’Études et de Coordination, accompagne les projets de génie civil, VRD, assainissement, eau, routes, réseaux et infrastructures au Maroc.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: "CMEC — Cabinet Marocain d’Études et de Coordination",
        description: DESC,
        telephone: "+212644064445",
        email: "cmec@cmec.ma",
        foundingDate: "2014",
        founder: { "@type": "Person", name: "Soufiane Laaouani" },
        address: { "@type": "PostalAddress", streetAddress: "8, lotissement Lina, 2e étage, bureau 7", addressLocality: "Tit Mellil", addressCountry: "MA" },
        areaServed: "MA",
      }),
    }],
  }),
  component: Index,
});

const EXPERTISES = [
  { icon: Building2, t: "Génie civil & béton armé", d: "Études techniques liées aux structures et ouvrages de génie civil." },
  { icon: Waves, t: "Assainissement & VRD", d: "Études d’assainissement, voiries et réseaux divers." },
  { icon: Droplets, t: "Eau & réseaux", d: "Ingénierie liée à l’adduction et à la distribution de l’eau." },
  { icon: RouteIcon, t: "Routes & infrastructures", d: "Études techniques pour infrastructures routières et projets de transport." },
  { icon: Layers, t: "Technique des sols", d: "Prestations d’études techniques relatives aux sols et à la géotechnique." },
  { icon: Zap, t: "Réseaux électriques", d: "Études d’ingénierie liées aux réseaux électriques." },
  { icon: Ruler, t: "Structures & notes de calcul", d: "Études et notes de calcul pour structures de génie civil et structures métalliques." },
  { icon: HardHat, t: "Travaux publics", d: "Ingénierie et études techniques associées aux projets de travaux publics." },
];

const DOMAINES = [
  { img: dBat, t: "Bâtiment et génie civil", alt: "Ossature en béton armé d’un bâtiment en construction" },
  { img: dVrd, t: "Voiries et réseaux divers", alt: "Tranchée de réseaux enterrés lors de travaux de voirie" },
  { img: dRoutes, t: "Infrastructures routières", alt: "Vue aérienne d’une route traversant un paysage marocain" },
  { img: dEau, t: "Eau et assainissement", alt: "Conduites d’eau et bassins d’une station de traitement" },
  { img: dRes, t: "Réseaux", alt: "Pylônes et lignes électriques haute tension au crépuscule" },
  { img: dTp, t: "Travaux publics", alt: "Engins de terrassement réalisant un remblai" },
];

const STEPS = [
  ["01", "Comprendre", "Analyse du besoin, du contexte et des contraintes techniques du projet."],
  ["02", "Étudier & concevoir", "Définition et développement des solutions techniques adaptées au projet."],
  ["03", "Accompagner", "Coordination et échanges techniques avec les intervenants concernés par le projet."],
];

function SectionHead({ index, eyebrow, title, light = false }: { index: string; eyebrow: string; title: string; light?: boolean }) {
  return (
    <div className="max-w-3xl">
      <p className={`eyebrow flex items-center gap-3 ${light ? "text-night-foreground/60" : "text-steel"}`}>
        <span>{index}</span><span className={`h-px w-10 ${light ? "bg-night-foreground/30" : "bg-steel/40"}`} /><span>{eyebrow}</span>
      </p>
      <h2 className={`mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl ${light ? "text-night-foreground" : "text-primary"}`}>{title}</h2>
    </div>
  );
}

function Index() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section id="accueil" className="relative isolate overflow-hidden bg-night">
          <img src={hero} alt="Viaduc en béton armé en construction au crépuscule, grues et ingénieurs sur le tablier" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="hero-overlay absolute inset-0 -z-10" />
          <div className="blueprint-dark absolute inset-0 -z-10 opacity-60" />
          <div className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6">
            <Reveal>
              <p className="eyebrow text-night-foreground/75">Bureau d’études techniques • Maroc</p>
              <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-night-foreground text-balance sm:text-6xl lg:text-7xl">
                Ingénierie & études techniques au service de vos projets
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-night-foreground/80 sm:text-xl">
                CMEC accompagne les projets de génie civil et d’infrastructures à travers des prestations d’études techniques adaptées aux besoins des professionnels.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => openQuote()} className="flex h-14 items-center justify-center gap-2 rounded-sm bg-signal px-7 font-semibold text-signal-foreground transition-opacity hover:opacity-90">
                  Demander un devis <ArrowRight className="h-4 w-4" />
                </button>
                <a href="#expertises" className="flex h-14 items-center justify-center rounded-sm border border-night-foreground/40 px-7 font-semibold text-night-foreground transition-colors hover:bg-night-foreground/10">
                  Découvrir nos expertises
                </a>
              </div>
              <p className="mt-10 flex items-center gap-2 font-mono text-xs tracking-wider text-night-foreground/60"><MapPin className="h-3.5 w-3.5" /> Tit Mellil • Maroc</p>
            </Reveal>
          </div>
        </section>

        {/* REASSURANCE */}
        <section aria-label="En bref" className="border-b bg-background">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-border px-4 sm:px-6 lg:grid-cols-4 lg:divide-x">
            {[["Bureau d’études techniques", "Génie civil"], ["Depuis 2014", "Année de création indiquée"], ["Tit Mellil", "Maroc"], ["Ingénierie", "Infrastructures & réseaux"]].map(([a, b], i) => (
              <div key={a} className="py-8 lg:px-8">
                <dt className="font-mono text-[10px] text-steel">0{i + 1}</dt>
                <dd className="mt-2 text-lg font-bold text-primary">{a}</dd>
                <dd className="text-sm text-muted-foreground">{b}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* PRESENTATION */}
        <section id="cmec" className="py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
            <Reveal>
              <SectionHead index="01" eyebrow="CMEC" title="L’ingénierie technique au cœur de vos projets" />
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
                <p>CMEC — <strong className="text-foreground">{CMEC.fullName}</strong> — est un bureau d’études techniques spécialisé dans le génie civil, implanté à Tit Mellil.</p>
                <p>Ses domaines d’intervention couvrent notamment les infrastructures, la VRD, l’assainissement, l’eau, les réseaux, les routes et les études de structures.</p>
              </div>
              <button onClick={() => openQuote()} className="mt-10 inline-flex items-center gap-2 border-b-2 border-signal pb-1 font-semibold text-primary">
                Parler de votre projet <ArrowRight className="h-4 w-4" />
              </button>
            </Reveal>
            <Reveal delay={120} className="relative">
              <div className="absolute -left-4 -top-4 h-24 w-24 border-l-2 border-t-2 border-steel/50" aria-hidden />
              <img src={about} alt="Ingénieur annotant des plans techniques de structure sur un bureau" width={1200} height={1408} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <div className="absolute -bottom-4 -right-4 h-24 w-24 border-b-2 border-r-2 border-steel/50" aria-hidden />
            </Reveal>
          </div>
        </section>

        {/* EXPERTISES */}
        <section id="expertises" className="blueprint bg-concrete py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal><SectionHead index="02" eyebrow="Expertises" title="Nos domaines d’expertise" /></Reveal>
            <div className="mt-14 grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {EXPERTISES.map(({ icon: Icon, t, d }, i) => (
                <article key={t} className="group relative bg-card p-7 transition-colors hover:bg-background">
                  <span className="absolute right-5 top-5 font-mono text-[10px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <Icon className="h-8 w-8 text-steel transition-transform duration-300 group-hover:-translate-y-1" strokeWidth={1.4} />
                  <h3 className="mt-6 text-lg font-bold text-primary">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-signal transition-all duration-300 group-hover:w-full" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* APPROCHE */}
        <section id="approche" className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal><SectionHead index="03" eyebrow="Notre approche" title="De l’étude à la concrétisation de votre projet" /></Reveal>
            <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
              <span aria-hidden className="absolute left-5 top-5 h-[calc(100%-2.5rem)] w-px border-l border-dashed border-steel/50 md:left-0 md:h-px md:w-full md:border-l-0 md:border-t" />
              {STEPS.map(([n, t, d], i) => (
                <Reveal key={n} delay={i * 120}>
                  <li className="relative pl-16 md:pl-0">
                    <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center border-2 border-primary bg-background font-mono text-sm font-semibold text-primary md:relative">{n}</span>
                    <h3 className="text-xl font-bold text-primary md:mt-8">{t}</h3>
                    <p className="mt-2 text-muted-foreground">{d}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* DOMAINES */}
        <section className="bg-concrete py-24 sm:py-32" aria-labelledby="domaines-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal><div id="domaines-title"><SectionHead index="04" eyebrow="Types de projets" title="Des expertises pour différents projets d’infrastructure" /></div></Reveal>
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DOMAINES.map((x) => (
                <figure key={x.t} className="group relative overflow-hidden bg-night">
                  <img src={x.img} alt={x.alt} width={912} height={1104} loading="lazy" className="aspect-[4/3] w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night to-transparent p-5 pt-16 text-lg font-bold text-night-foreground">{x.t}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* POURQUOI */}
        <section className="blueprint-dark bg-night py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <Reveal>
              <SectionHead index="05" eyebrow="Pourquoi CMEC" title="Un interlocuteur technique pour vos projets" light />
              <button onClick={() => openQuote()} className="mt-10 h-13 rounded-sm bg-signal px-7 py-3.5 font-semibold text-signal-foreground transition-opacity hover:opacity-90">Soumettre un projet</button>
            </Reveal>
            <ul className="divide-y divide-night-foreground/15 border-y border-night-foreground/15">
              {["Bureau d’études spécialisé en génie civil", "Plusieurs domaines d’ingénierie réunis", "Implantation au Maroc", "Activité couvrant infrastructures, réseaux et structures", "Contact direct pour l’étude d’un besoin"].map((t) => (
                <li key={t} className="flex items-center gap-4 py-5 text-lg text-night-foreground">
                  <Check className="h-5 w-5 shrink-0 text-signal" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Réalisations : masquée en V1 (aucune réalisation fournie). Voir src/components/site/Realisations.tsx */}

        {/* CTA */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col gap-8 border-l-4 border-signal bg-concrete p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold text-primary sm:text-3xl">Vous avez un projet de génie civil ou d’infrastructure ?</h2>
                <p className="mt-3 text-muted-foreground">Présentez-nous votre besoin et échangeons sur les études techniques nécessaires à votre projet.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button onClick={() => openQuote()} className="h-13 rounded-sm bg-signal px-7 py-3.5 font-semibold text-signal-foreground hover:opacity-90">Demander un devis</button>
                <a href={CMEC.phoneHref} className="flex h-13 items-center justify-center gap-2 rounded-sm border-2 border-primary px-7 py-3 font-semibold text-primary hover:bg-primary hover:text-primary-foreground"><Phone className="h-4 w-4" /> Nous appeler</a>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="pb-24 pt-8 sm:pb-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <SectionHead index="06" eyebrow="Contact" title="Contactez CMEC" />
              <p className="mt-6 font-semibold text-primary">{CMEC.fullName}</p>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-4"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-steel" /><address className="not-italic">{CMEC.address.map((l) => <span key={l} className="block">{l}</span>)}</address></li>
                <li className="flex gap-4"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-steel" /><div><a href={CMEC.phoneHref} className="block font-semibold hover:text-steel">{CMEC.phone}</a><span className="text-sm text-muted-foreground">Complémentaire : </span><a href={CMEC.phone2Href} className="text-sm hover:text-steel">{CMEC.phone2}</a></div></li>
                <li className="flex gap-4"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-steel" /><a href={`mailto:${CMEC.email}`} className="font-semibold hover:text-steel">{CMEC.email}</a></li>
              </ul>
              <div className="mt-8 border">
                <iframe title="Carte de Tit Mellil, Maroc" src="https://www.google.com/maps?q=Tit+Mellil,+Maroc&z=13&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-64 w-full" />
              </div>
            </div>
            <div className="lg:col-span-3"><QuoteForm /></div>
          </div>
        </section>
      </main>
      <Footer />
      <Floating />
    </>
  );
}
