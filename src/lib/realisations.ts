// Project photos grouped by field. Titles/locations are generic until the client supplies details:
// fill `projet`, `localite`, `pays`, `annee` in DETAILS to show them on hover everywhere.
const modules = import.meta.glob<{ default: { url: string } }>("../assets/realisations/*.asset.json", { eager: true });

export type Categorie = "batiment" | "route" | "hydroagricole";

export type Realisation = {
  id: string;
  categorie: Categorie;
  url: string;
  projet?: string;
  localite?: string;
  pays?: string;
  annee?: string;
};

/** Optional per-photo details, keyed by id such as "batiment-12". */
const DETAILS: Record<string, Omit<Realisation, "id" | "categorie" | "url">> = {};

export const CATEGORIES: Record<Categorie, { fr: string; en: string; descFr: string; descEn: string; domainSlug: string }> = {
  batiment: {
    fr: "Bâtiments & Travaux Publics", en: "Buildings & Public Works",
    descFr: "Études, contrôle et supervision de bâtiments publics et privés.",
    descEn: "Design, control and supervision of public and private buildings.",
    domainSlug: "infrastructures-des-batiments",
  },
  route: {
    fr: "Infrastructures routières", en: "Road infrastructure",
    descFr: "Études et suivi de travaux de routes, terrassements et chaussées.",
    descEn: "Studies and supervision of roads, earthworks and pavements.",
    domainSlug: "infrastructures-de-transports",
  },
  hydroagricole: {
    fr: "Aménagements hydroagricoles", en: "Irrigation schemes",
    descFr: "Périmètres irrigués, canaux et ouvrages hydrauliques agricoles.",
    descEn: "Irrigated areas, canals and agricultural hydraulic works.",
    domainSlug: "hydraulique-agricole",
  },
};

export const REALISATIONS: Realisation[] = Object.entries(modules)
  .map(([path, mod]) => {
    const id = (path.split("/").pop() ?? "").replace(".jpg.asset.json", "");
    const categorie = id.split("-")[0] as Categorie;
    return { id, categorie, url: mod.default.url, ...(DETAILS[id] ?? {}) };
  })
  .sort((a, b) => Number(a.id.split("-")[1]) - Number(b.id.split("-")[1]));

export function realisationsFor(cat: Categorie) {
  return REALISATIONS.filter((r) => r.categorie === cat);
}

export function categorieForDomain(slug: string): Categorie | undefined {
  return (Object.keys(CATEGORIES) as Categorie[]).find((c) => CATEGORIES[c].domainSlug === slug);
}
