import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";
import { SiteLayout, PageHero, SectionTitle } from "@/components/site/SiteLayout";
import { useSiteData } from "@/lib/site-data-i18n";
import { useT } from "@/lib/i18n";
import { photo } from "@/lib/photos";
import { flagOf } from "@/lib/flags";

import pdgPhoto from "@/assets/pdg-siat.png.asset.json";


export const Route = createFileRoute("/a-propos")({
  component: APropos,
  head: () => ({
    meta: [
      { title: "À propos — Groupe SIAT-Engineering" },
      {
        name: "description",
        content:
          "Le Groupe SIAT-Engineering : société d'ingénierie régionale implantée dans 6 pays d'Afrique, mot du PDG, valeurs et direction générale.",
      },
      { property: "og:title", content: "À propos — Groupe SIAT-Engineering" },
      {
        property: "og:description",
        content:
          "Société d'ingénierie à vocation régionale spécialisée dans les études techniques et la supervision des travaux.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/a-propos" },
    ],
    links: [{ rel: "canonical", href: "/a-propos" }],
  }),
});

function APropos() {
  const t = useT();
  const { COUNTRIES, VALEURS } = useSiteData();
  return (
    <SiteLayout>
      <PageHero
        eyebrow={t("À propos", "About us")}
        title={t("Une société d'ingénierie à vocation régionale", "An engineering firm with a regional focus")}
        intro={t("Études techniques et supervision de travaux pour les projets qui structurent l'Afrique centrale et de l'Ouest.", "Technical studies and construction supervision for projects shaping Central and West Africa.")}
        images={[
          photo("img_p7_4"),
          photo("img_p8_8"),
          photo("img_p9_1"),
          photo("img_p10_6"),
          photo("img_p11_2"),
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 pt-24 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionTitle eyebrow={t("2.1 À propos de nous", "2.1 About us")} title={t("À propos de nous", "About us")} />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p className="text-block">
                {t("La flexibilité de son organisation adossée à des compétences internes hautement qualifiées, les multiples relations tissées avec les leaders de l'ingénierie, et son association à un réseau international et sélectif de consultants confèrent au Groupe SIAT-Engineering toute la capacité requise pour répondre aux attentes et exigences les plus pointues de ses clients et de son marché.", "With its flexible organization, highly qualified in-house expertise, extensive relationships with engineering leaders, and membership of a select international network of consultants, Groupe SIAT-Engineering has all the capabilities needed to meet the most demanding expectations and requirements of its clients and market.")}
              </p>
              <p className="text-block">
                {t("Afin d'accroître la valeur ajoutée de son capital humain, Groupe SIAT-Engineering place la qualité au cœur de ses prestations et de son organisation. Celle-ci constitue une réalité et un engagement, concrétisés par l'existence de modes de gestion rigoureux et des ressources techniques, logicielles et documentaires sans cesse actualisées.", "To enhance the value of its human capital, Groupe SIAT-Engineering places quality at the heart of its services and organization. Quality is both a reality and a commitment, reflected in rigorous management practices and continuously updated technical resources, software and documentation.")}
              </p>
            </div>
          </div>
          <img
            src={photo("img_p7_2")}
            alt={t("Réunion d'équipe pluridisciplinaire du Groupe SIAT-Engineering autour des plans", "Groupe SIAT-Engineering multidisciplinary team meeting to review plans")}
            loading="lazy"
            className="h-full min-h-72 w-full rounded-sm object-cover shadow-[var(--shadow-card)]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <img
              src={pdgPhoto.url}
              alt={t("Portrait du Président Directeur Général du Groupe SIAT-Engineering", "Portrait of the Chairman and Chief Executive Officer of Groupe SIAT-Engineering")}
              loading="lazy"
              className="h-full max-h-[28rem] w-full rounded-sm object-cover object-center shadow-[var(--shadow-card)]"
            />
          </div>
          <div>
            <SectionTitle eyebrow={t("2.2 Mot du PDG", "2.2 Message from the CEO")} title={t("Mot du PDG", "Message from the CEO")} />
            <Quote className="mt-6 h-8 w-8 text-accent" />
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p className="text-block">
                {t("Groupe SIAT-Engineering développe une forte expertise dans les métiers de l'ingénierie/conseil de la sous-région. Ses références prestigieuses et multiples confortent sa position d'acteur majeur au service du développement.", "Groupe SIAT-Engineering has built extensive expertise in engineering and consulting across the subregion. Its wide-ranging, prestigious track record reinforces its position as a leading contributor to development.")}
              </p>
              <p className="text-block">
                {t("Notre expérience, notre maîtrise des techniques et des technologies nous permettent de donner corps aux idées, de transformer les projets en réalisations.", "Our experience and command of engineering methods and technologies enable us to bring ideas to life and turn projects into reality.")}
              </p>
              <p className="text-block">
                {t("Notre approche pluridisciplinaire intègre les multiples facettes d'un projet, dans une recherche permanente de la qualité au service de nos clients et du respect du développement durable.", "Our multidisciplinary approach encompasses every facet of a project, with a constant focus on quality, serving our clients and upholding sustainable development.")}
              </p>
              <p className="text-block">
                {t("Cette démarche n'a été possible que par l'engagement de tous nos collaborateurs, la confiance de nos clients et le soutien de nos partenaires.", "This approach has only been possible thanks to the commitment of all our employees, the trust of our clients and the support of our partners.")}
              </p>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionTitle
            eyebrow={t("2.3 Notre présence régionale", "2.3 Our regional presence")}
            title={t("Sept implantations, un seul standard technique", "Seven locations, one technical standard")}
          />
          <div className="mt-10 overflow-x-auto rounded-sm border border-border bg-card">
            <table className="w-full min-w-[42rem] text-left text-sm">
              <thead className="surface-navy">
                <tr>
                  {[t("Pays", "Country"), t("Statut", "Status"), t("Ville", "City"), t("Téléphone", "Telephone")].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-4 font-display text-xs uppercase tracking-widest text-primary-foreground"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COUNTRIES.map((c) => (
                  <tr key={c.paysFr} className="border-t border-border">
                    <td className="px-5 py-4 font-display font-semibold text-foreground">{c.pays}</td>
                    <td className="px-5 py-4 text-muted-foreground">{c.statut}</td>
                    <td className="px-5 py-4 text-muted-foreground">{c.ville}</td>
                    <td className="px-5 py-4 text-muted-foreground">{c.telephones.join(" / ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>


      <section className="surface-navy py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionTitle eyebrow={t("2.4 Nos valeurs", "2.4 Our values")} title={t("Nos engagements", "Our commitments")} light />
          <ol className="mt-12 grid gap-px bg-primary-foreground/15 sm:grid-cols-2">
            {VALEURS.map((v, i) => (
              <li key={v} className="bg-navy-deep p-8">
                <span className="font-display text-3xl font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">{v}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionTitle eyebrow={t("2.5 Direction générale", "2.5 General management")} title={t("Nos directions par pays", "Our country management teams")} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COUNTRIES.map((c) => {
            const portrait = c.contacts.find((k) => k.photo)?.photo;
            const flag = flagOf(c.paysFr);
            return (
              <div
                key={c.paysFr}
                className="card-lift overflow-hidden rounded-sm border border-border bg-card"
              >
                {/* Bandeau d'informations posé sur le drapeau du pays */}
                <div className="relative isolate overflow-hidden">
                  {flag && (
                    <img
                      src={flag}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-navy-deep/85" aria-hidden="true" />
                  <div className="relative p-5 [text-shadow:0_2px_6px_rgba(0,0,0,0.85)]">
                    <h3 className="font-display text-lg font-bold text-primary-foreground">
                      {c.directeur}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-primary-foreground">
                      {t("Directeur Général", "Managing Director")} — {c.ville}
                    </p>
                    <p className="mt-2 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground">
                      {c.pays}
                    </p>
                    <a
                      href={`mailto:${c.emailDirection}`}
                      className="mt-3 block break-all text-sm font-medium text-primary-foreground underline-offset-4 hover:underline"
                    >
                      {c.emailDirection}
                    </a>
                  </div>
                </div>
                <div className="relative h-60 w-full overflow-hidden bg-surface">
                  {portrait ? (
                    <img
                      src={portrait}
                      alt={t(`${c.directeur} — Directeur ${c.pays}`, `${c.directeur} — Director, ${c.pays}`)}
                      loading="lazy"
                      className="h-full w-full object-cover object-[center_25%]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-4xl font-bold text-primary/40">
                      {c.pays.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bande récapitulative : chaque pays avec la tête de son DG qui « sort » du drapeau */}
        <div className="mt-16 rounded-sm border border-border bg-surface p-8">
          <p className="eyebrow">{t("Nos implantations", "Our locations")}</p>
          <h3 className="mt-2 font-display text-xl font-bold text-primary">
            {t("Notre présence en Afrique", "Our presence in Africa")}
          </h3>

          <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-14 sm:grid-cols-4 lg:grid-cols-7">
            {COUNTRIES.map((c) => {
              const portrait = c.contacts.find((k) => k.photo)?.photo;
              const flag = flagOf(c.paysFr);
              return (
                <div key={`strip-${c.paysFr}`} className="flex flex-col items-center text-center">
                  <div className="relative w-full">
                    {flag && (
                      <img
                        src={flag}
                        alt={t(`Drapeau ${c.pays}`, `Flag of ${c.pays}`)}
                        loading="lazy"
                        className="h-16 w-full rounded-sm object-cover shadow-[var(--shadow-card)]"
                      />
                    )}
                    {portrait && (
                      <img
                        src={portrait}
                        alt={t(`${c.directeur} — Directeur ${c.pays}`, `${c.directeur} — Director, ${c.pays}`)}
                        loading="lazy"
                        className="absolute -top-10 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full border-4 border-card object-cover object-[center_20%] shadow-[var(--shadow-lift)]"
                      />
                    )}
                  </div>
                  <p className="mt-3 font-display text-xs font-bold uppercase tracking-widest text-primary">
                    {c.pays}
                  </p>
                  <p className="text-xs text-muted-foreground">{c.directeur}</p>
                </div>
              );
            })}
          </div>
        </div>



        <Link
          to="/savoir-faire"
          className="mt-12 inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {t("Découvrir nos 12 domaines d'expertise", "Explore our 12 areas of expertise")} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </SiteLayout>
  );
}
