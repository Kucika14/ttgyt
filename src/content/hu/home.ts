import { contactInfo } from "./contact-info";

/** Főoldal — Hero szekció. */
export const hero = {
  heading: "Visszanyert mozgásszabadság az Ön egészségéért",
  description:
    "Gyógytornász szakemberként célom, hogy személyre szabott kezeléseimmel segítsem pácienseimet a fájdalommentes, aktív élethez való visszatérésben.",
  ctaPrimary: "Kezelések",
  ctaSecondary: "Időpont foglalás",
} as const;

/** Főoldal — Kiemelt szolgáltatások szekció. */
export const highlightedServices = {
  heading: "Alkalmazott terápiák",
  description:
    "Mozgásszervi panaszok, műtétek utáni- és sportrehabilitáció – átfogó gyógytornász ellátás.",
  listAriaLabel: "Alkalmazott terápiák",
  ctaButton: "Összes alkalmazott terápia",
} as const;

/** Főoldal — Árak szekció. */
export const pricingSection = {
  heading: "Árak",
  items: [{ duration: "45 perc", price: "14 000 Ft" }],
} as const;

/** Főoldal — Kapcsolat szekció. */
export const contactSection = {
  emailLabel: "E-mail",
  phoneLabel: "Telefon",
  areaLabel: "Ellátási terület",
  contact: contactInfo,
};
