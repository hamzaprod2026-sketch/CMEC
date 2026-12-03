export const CMEC = {
  name: "CMEC",
  fullName: "Cabinet Marocain d’Études et de Coordination",
  phone: "+212 644 064 445",
  phoneHref: "tel:+212644064445",
  phone2: "+212 808 657 330",
  phone2Href: "tel:+212808657330",
  email: "cmec@cmec.ma",
  address: ["8, lotissement Lina", "2e étage, bureau 7", "Tit Mellil, Maroc"],
  whatsappHref:
    "https://wa.me/212644064445?text=" +
    encodeURIComponent(
      "Bonjour CMEC, je souhaite obtenir des informations concernant une étude technique pour mon projet.",
    ),
};

export const PRESTATIONS = [
  "Génie civil",
  "Béton armé / structures",
  "Assainissement / VRD",
  "Eau",
  "Routes / infrastructures",
  "Technique des sols",
  "Réseaux électriques",
  "Travaux publics",
  "Partenariat",
  "Autre",
];

/** Opens the quote form, optionally pre-selecting a prestation. */
export function openQuote(prestation?: string) {
  window.dispatchEvent(new CustomEvent("cmec:quote", { detail: prestation }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}
