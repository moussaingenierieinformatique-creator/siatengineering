import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProjectPhotoGallery } from "@/components/site/ProjectPhotoGallery";
import { useT } from "@/lib/i18n";
import { CATEGORIES, REALISATIONS, realisationsFor, type Categorie } from "@/lib/realisations";
import { cn } from "@/lib/utils";

const CATS = ["batiment", "route", "hydroagricole"] as const;
type Filtre = Categorie | "tous";

export const Route = createFileRoute("/realisations")({
  validateSearch: (search: Record<string, unknown>): { cat?: Categorie } => {
    const c = search["cat"];
    return CATS.includes(c as Categorie) ? { cat: c as Categorie } : {};
  },
  head: () => ({
    meta: [
      { title: "Nos réalisations — Groupe SIAT-Engineering" },
      { name: "description", content: "Bâtiments, routes et aménagements hydroagricoles : découvrez en images les chantiers suivis par le Groupe SIAT-Engineering en Afrique." },
      { property: "og:title", content: "Nos réalisations — Groupe SIAT-Engineering" },
      { property: "og:description", content: "Les chantiers du Groupe SIAT-Engineering en images : bâtiments, routes et aménagements hydroagricoles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RealisationsPage,
});

function RealisationsPage() {
  const t = useT();
  const { cat } = Route.useSearch();
  const filtre: Filtre = cat ?? "tous";
  const items = cat ? realisationsFor(cat) : REALISATIONS;
  const cover = realisationsFor("batiment")[0];
  const tabs: { key: Filtre; label: string; count: number }[] = [
    { key: "tous", label: t("Tout voir", "All"), count: REALISATIONS.length },
    ...CATS.map((c) => ({ key: c, label: t(CATEGORIES[c].fr, CATEGORIES[c].en), count: realisationsFor(c).length })),
  ];

  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden bg-navy-deep">
        {cover && (
          <img src={cover.url} alt="" fetchPriority="high" width={1600} height={1200} className="absolute inset-0 -z-10 size-full object-cover opacity-30" />
        )}
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <p className="eyebrow">{t("Sur le terrain", "In the field")}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold text-primary-foreground lg:text-5xl">
            {t("Nos réalisations", "Our projects")}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
            {t(
              "Une sélection de chantiers suivis par nos équipes. Survolez une photo pour en voir les détails, cliquez pour l'agrandir.",
              "A selection of sites supervised by our teams. Hover over a photo to see details, click to enlarge.",
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div role="tablist" className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <Link
              key={tab.key}
              to="/realisations"
              search={tab.key === "tous" ? {} : { cat: tab.key }}
              resetScroll={false}
              role="tab"
              aria-selected={filtre === tab.key}
              className={cn(
                "rounded-sm border px-4 py-2 text-sm font-semibold transition-colors",
                filtre === tab.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary",
              )}
            >
              {tab.label} <span className="opacity-70">({tab.count})</span>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <ProjectPhotoGallery key={filtre} items={items} />
        </div>

        {cat && (
          <Link
            to="/savoir-faire/$slug"
            params={{ slug: CATEGORIES[cat].domainSlug }}
            className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            {t("Découvrir notre savoir-faire dans ce domaine", "Discover our expertise in this field")} <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </section>
    </SiteLayout>
  );
}
