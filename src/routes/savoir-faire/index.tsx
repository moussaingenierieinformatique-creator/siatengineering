import { useT } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { RotatingImage } from "@/components/site/RotatingImage";
import { useSiteData } from "@/lib/site-data-i18n";
import { photo } from "@/lib/photos";


export const Route = createFileRoute("/savoir-faire/")({
  component: SavoirFaire,
  head: () => ({
    meta: [
      { title: "Nos savoir-faire — 12 domaines d'expertise | SIAT-Engineering" },
      {
        name: "description",
        content:
          "Études techniques, transports, ouvrages d'art, bâtiments, hydraulique, électricité, environnement, études économiques : les 12 domaines d'expertise du Groupe SIAT-Engineering.",
      },
      { property: "og:title", content: "Nos savoir-faire — 12 domaines d'expertise" },
      {
        property: "og:description",
        content: "Les 12 domaines d'expertise du Groupe SIAT-Engineering en Afrique.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/savoir-faire" },
    ],
    links: [{ rel: "canonical", href: "/savoir-faire" }],
  }),
});

function SavoirFaire() {
  const t = useT();
  const { DOMAINS } = useSiteData();
  return (
    <SiteLayout>
      <PageHero
        eyebrow={t("Nos savoir-faire", "Our expertise")}
        title={t("12 domaines d'expertise", "12 areas of expertise")}
        intro={t("De l'étude préalable à la réception des ouvrages, une maîtrise complète du cycle de projet.", "From preliminary studies to project handover, comprehensive expertise throughout the project lifecycle.")}
        image={photo("img_p8_7")}
      />
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((d, i) => (
            <Link
              key={d.slug}
              to="/savoir-faire/$slug"
              params={{ slug: d.slug }}
              className="card-lift group flex flex-col overflow-hidden rounded-sm border border-border bg-card"
            >
              <div className="relative h-48 overflow-hidden">
                <RotatingImage
                  images={d.images.map((n) => photo(n)).filter(Boolean)}
                  alt={d.titre}
                  interval={3000}
                  delay={i * 350}
                  className="h-full w-full transition duration-500 group-hover:scale-110 group-hover:blur-sm"
                />
                <span className="absolute bottom-3 left-3 z-10 rounded-sm bg-navy-deep/75 px-2.5 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-0">
                  {d.titre}
                </span>
                <span className="absolute inset-0 z-10 flex flex-col justify-end gap-1.5 bg-navy-deep/60 p-4 text-primary-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="font-display text-base font-semibold leading-snug">{d.titre}</span>
                  <span className="line-clamp-3 text-xs leading-relaxed text-primary-foreground/85">{d.accroche}</span>
                </span>
                <span className="absolute left-0 top-0 z-10 bg-accent px-3 py-1.5 font-display text-xs font-bold text-accent-foreground">
                  {String(d.numero).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-lg font-semibold text-foreground group-hover:text-accent">
                  {d.titre}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {d.accroche}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-widest text-accent">
                  {t("Découvrir", "Learn more")} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
