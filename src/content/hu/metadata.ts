/**
 * SEO metadata szövegek oldalanként.
 * A buildMetadata() helper és a SITE_NAME / BASE_URL konstansok
 * továbbra is a src/lib/metadata.ts fájlban vannak.
 */

/** Root layout alapértelmezett metadata. */
export const siteMetaContent = {
  defaultDescription:
    "Házhoz járó gyógytornász Érd, Budaörs, Diósd és Törökbálint területén – Tilly Tamás. Mckenzie módszer, Mulligan manuálterápia, lágyrész kezelés, rehabilitáció. Foglaljon időpontot!",
  ogImageAlt: "Tilly Tamás házhoz járó gyógytornász – Érd, Budaörs, Diósd, Törökbálint",
} as const;

/** Főoldal metadata. */
export const homeMetaContent = {
  title: "Főoldal",
  description:
    "Tilly Tamás házhoz járó gyógytornász – Érd, Budaörs, Diósd, Törökbálint. Mckenzie módszer, Mulligan manuálterápia, lágyrész kezelés és rehabilitáció. Személyre szabott kezelési terv.",
  ogTitle: "Tilly Tamás Gyógytornász – házhoz járó gyógytorna",
  ogDescription:
    "Visszanyert mozgásszabadság – Mckenzie módszer, Mulligan manuálterápia, rehabilitáció Érd, Budaörs, Diósd és Törökbálint területén.",
} as const;

/** Szolgáltatások oldal metadata. */
export const servicesMetaContent = {
  title: "Alkalmazott terápiák",
  description:
    "Házhoz járó gyógytorna Érd, Budaörs, Diósd és Törökbálint területén: Mckenzie módszer, Mulligan manuálterápia, lágyrész kezelés, sérülések és műtétek utáni rehabilitáció.",
  ogTitle: "Alkalmazott terápiák | Tilly Tamás Gyógytornász",
  ogDescription:
    "Mckenzie módszer, Mulligan manuálterápia és rehabilitáció – egyéni állapotfelmérés alapján, otthonában – Érd, Budaörs, Diósd, Törökbálint.",
} as const;

/** 404 oldal metadata. */
export const notFoundMetaContent = {
  title: "Az oldal nem található",
  description: "A keresett oldal nem létezik.",
} as const;
