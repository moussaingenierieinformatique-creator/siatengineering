import { useSiteData } from "@/lib/site-data-i18n";
import { useT } from "@/lib/i18n";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { getDomain, type Domain } from "@/lib/site-data";
import { photo } from "@/lib/photos";
import { ProjectPhotoGallery } from "@/components/site/ProjectPhotoGallery";
import { categorieForDomain, realisationsFor } from "@/lib/realisations";

export const Route = createFileRoute("/savoir-faire/$slug")({
  loader: ({ params }): Domain => {
    const domain = getDomain(params.slug);
    if (!domain) throw notFound();
    return domain;
  },
  component: DomainePage,
  head: ({ params, loaderData }) => {
    const titre = loaderData?.titre ?? "Domaine d'expertise";
    const accroche = loaderData?.accroche ?? "";
    return {
      meta: [
        { title: `${titre} — SIAT-Engineering` },
        { name: "description", content: accroche },
        { property: "og:title", content: `${titre} — SIAT-Engineering` },
        { property: "og:description", content: accroche },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/savoir-faire/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/savoir-faire/${params.slug}` }],
    };
  },
});

function DomainePage() {
  const t = useT();
  const { slug } = Route.useParams();
  const { DOMAINS, getDomain: getLocalizedDomain } = useSiteData();
  const domain = getLocalizedDomain(slug);
  if (!domain) throw notFound();
  const idx = DOMAINS.findIndex((d) => d.slug === domain.slug);
  const next = DOMAINS[(idx + 1) % DOMAINS.length];
  const cover = photo(domain.images[0]);
  const gallery = domain.images.slice(1).map(photo);
  const projCat = categorieForDomain(domain.slug);
  const projets = projCat ? realisationsFor(projCat) : [];

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-navy-deep">
        <img
          src={cover}
          alt={domain.titre}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <Link
            to="/savoir-faire"
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> {t("Nos savoir-faire", "Our expertise")}
          </Link>
          <p className="eyebrow mt-8">{t("Domaine", "Area")} {String(domain.numero).padStart(2, "0")}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold text-primary-foreground lg:text-5xl">
            {domain.titre}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
            {domain.accroche}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow">{t("Notre méthodologie", "Our methodology")}</p>
            <ol className="mt-8 space-y-8">
              {domain.etapes.map((e, i) => (
                <li key={e.titre} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary font-display text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-foreground">{e.titre}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.texte}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="h-fit rounded-sm border border-border bg-surface p-8">
            <h2 className="font-display text-lg font-semibold text-foreground">
              {t("Un projet dans ce domaine ?", "Planning a project in this field?")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {t("Nos équipes pluridisciplinaires vous répondent sous 48 heures depuis l'une de nos sept implantations.", "Our multidisciplinary teams will respond within 48 hours from one of our seven offices.")}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              {[t("Études techniques complètes", "Comprehensive technical studies"), t("Supervision de travaux", "Works supervision"), t("Standards internationaux", "International standards")].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent" /> {t}
                  </li>
                ),
              )}
            </ul>
            <Link
              to="/contact"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              {t("Nous consulter", "Discuss your project")} <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="bg-surface py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <p className="eyebrow">{t("Sur le terrain", "In the field")}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((src, i) => (
                <figure key={src} tabIndex={0} className="group relative h-60 overflow-hidden rounded-sm shadow-[var(--shadow-card)]">
                  <img
                    src={src}
                    alt={t(`${domain.titre} — intervention SIAT-Engineering ${i + 1}`, `${domain.titre} — SIAT-Engineering fieldwork ${i + 1}`)}
                    loading="lazy"
                    className="size-full object-cover transition duration-500 group-hover:scale-110 group-hover:blur-sm group-focus:blur-sm"
                  />
                  <span className="absolute bottom-3 left-3 rounded-sm bg-navy-deep/75 px-2.5 py-1 text-xs font-semibold text-primary-foreground transition-opacity group-hover:opacity-0">
                    {domain.titre}
                  </span>
                  <figcaption className="absolute inset-0 flex flex-col justify-end gap-2 bg-navy-deep/60 p-5 text-primary-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100">
                    <span className="font-display text-lg font-semibold">{domain.titre}</span>
                    <span className="text-sm text-primary-foreground/85">{domain.accroche}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {projCat && projets.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <p className="eyebrow">{t("Nos réalisations dans ce domaine", "Our projects in this field")}</p>
          <div className="mt-8">
            <ProjectPhotoGallery items={projets.slice(0, 9)} />
          </div>
          <Link
            to="/realisations"
            search={{ cat: projCat }}
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            {t("Voir toutes les photos", "See all photos")} ({projets.length}) <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <Link
          to="/savoir-faire/$slug"
          params={{ slug: next.slug }}
          className="card-lift flex flex-col justify-between gap-4 rounded-sm border border-border bg-card p-8 sm:flex-row sm:items-center"
        >
          <div>
            <p className="eyebrow">{t("Domaine suivant", "Next area of expertise")}</p>
            <p className="mt-2 font-display text-xl font-semibold text-foreground">{next.titre}</p>
          </div>
          <ArrowRight className="h-6 w-6 text-accent" />
        </Link>
      </section>
    </SiteLayout>
  );
}
