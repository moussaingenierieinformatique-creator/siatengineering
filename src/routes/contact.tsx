import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send, Navigation, ArrowRight } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { AfricaPresenceMap } from "@/components/site/AfricaPresenceMap";
import { useSiteData } from "@/lib/site-data-i18n";
import { useT } from "@/lib/i18n";
import { photo } from "@/lib/photos";
import { telHref } from "@/lib/utils";
import { CATEGORIES, realisationsFor } from "@/lib/realisations";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Groupe SIAT-Engineering" },
      {
        name: "description",
        content:
          "Contactez le Groupe SIAT-Engineering : formulaire, coordonnées de nos sept implantations au Cameroun, RCA, Tchad, Niger, Mali, Nigeria et Mauritanie. Réponse sous 48 heures.",
      },
      { property: "og:title", content: "Contact — Groupe SIAT-Engineering" },
      {
        property: "og:description",
        content: "Sept implantations en Afrique à votre écoute. Réponse sous 48 heures.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

const inputClass =
  "w-full rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent";

const FLAGS: Record<string, string> = {
  Cameroun: "https://flagcdn.com/w640/cm.png",
  "République Centrafricaine": "https://flagcdn.com/w640/cf.png",
  Tchad: "https://flagcdn.com/w640/td.png",
  Niger: "https://flagcdn.com/w640/ne.png",
  Mali: "https://flagcdn.com/w640/ml.png",
  Nigeria: "https://flagcdn.com/w640/ng.png",
  Mauritanie: "https://flagcdn.com/w640/mr.png",
};

function Contact() {
  const t = useT();
  const { COUNTRIES, SITE } = useSiteData();
  const navigate = useNavigate();
  const [consent, setConsent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) return;
    e.currentTarget.reset();
    void navigate({ to: "/merci", search: { type: "contact" } });
  }

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t("Contact", "Contact")}
        title={t("Parlons de votre projet", "Let's discuss your project")}
        intro={t("Nos équipes vous répondent sous 48 heures depuis l'une de nos sept implantations.", "Our teams will respond within 48 hours from one of our seven locations.")}
        images={[
          photo("img_p7_1"),
          photo("img_p9_2"),
          photo("img_p10_2"),
          photo("img_p12_2"),
          photo("img_p13_6"),
        ]}
      />

      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" className="relative z-[5] -mt-14 block h-14 w-full"><path d="M0 60 C 480 0, 960 10, 1440 0 L1440 60 Z" fill="var(--background)" /></svg>
      <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-5 pb-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-border bg-card p-6 shadow-[var(--shadow-card)] lg:p-8">
            <h2 className="border-l-4 border-accent pl-3 font-display text-2xl font-bold text-primary">{t("Formulaire de contact", "Contact form")}</h2>
            <form onSubmit={submit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="nom" className="mb-2 block text-sm font-medium text-foreground">
                    {t("Nom complet", "Full name")}
                  </label>
                  <input id="nom" name="nom" required className={inputClass} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                    {t("Email", "Email")}
                  </label>
                  <input id="email" name="email" type="email" required className={inputClass} />
                </div>
              </div>
              <div>
                <label htmlFor="sujet" className="mb-2 block text-sm font-medium text-foreground">
                  {t("Sujet", "Subject")}
                </label>
                <input id="sujet" name="sujet" required className={inputClass} />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                  {t("Message", "Message")}
                </label>
                <textarea id="message" name="message" rows={6} required className={inputClass} />
              </div>
              <div className="flex items-start gap-3">
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[hsl(var(--accent))]"
                />
                <label htmlFor="consent" className="text-sm leading-relaxed text-muted-foreground">
                  {t("J'accepte que les informations transmises soient utilisées uniquement pour traiter ma demande, conformément à la politique de confidentialité du Groupe SIAT-Engineering. Aucune donnée n'est cédée à des tiers.", "I agree that the information submitted will be used solely to process my request, in accordance with Groupe SIAT-Engineering's privacy policy. No data will be shared with third parties.")}
                </label>
              </div>
              <button
                type="submit"
                disabled={!consent}
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {t("Envoyer le message", "Send message")} <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="flex flex-col rounded-md border border-border bg-card p-6 shadow-[var(--shadow-card)] lg:p-8">
            <h2 className="border-l-4 border-accent pl-3 font-display text-2xl font-bold text-primary">{t("Notre présence en Afrique", "Our presence in Africa")}</h2>
            <p className="mt-2 pl-4 text-sm text-muted-foreground">{t("Survolez un pays bleu pour voir notre implantation.", "Hover a blue country to see our office.")}</p>
            <div className="mt-4 flex flex-1 items-center justify-center">
              <AfricaPresenceMap />
            </div>
            <div className="mt-4 flex items-start gap-3 rounded-sm bg-surface p-4 text-sm">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div>
                <p className="text-foreground">{t("Siège social", "Head office")} : {COUNTRIES[0]?.adresses?.join(" · ") ?? COUNTRIES[0]?.ville}</p>
                <a href={`mailto:${SITE.email}`} className="mt-1 inline-flex items-center gap-1.5 text-primary hover:text-accent"><Mail className="h-4 w-4" /> {SITE.email}</a>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(COUNTRIES[0]?.mapQuery ?? "")}`} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center gap-1.5 text-accent hover:underline"><Navigation className="h-4 w-4" /> {t("Voir sur Google Maps", "View on Google Maps")}</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            {COUNTRIES.map((c) => {
              const dg = c.contacts.find((k) => k.photo) ?? c.contacts[0];
              return (
                <div key={c.paysFr} className="flex overflow-hidden rounded-md border border-border bg-card shadow-[var(--shadow-card)]">
                  <div className="flag-silk w-40 shrink-0 overflow-hidden bg-navy-deep">
                    <img src={FLAGS[c.paysFr]} alt={t(`Drapeau ${c.pays}`, `Flag of ${c.pays}`)} loading="lazy" className="animate-flag-wave h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1 p-4">
                    <span className="block h-0.5 w-6 bg-accent" />
                    <h3 className="mt-2 font-display text-base font-bold text-foreground">{c.pays} : {c.statut}</h3>
                    <p className="text-xs text-muted-foreground">{dg?.nom}{dg?.poste ? ` — ${dg.poste}` : ""} · {c.ville}</p>
                    <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(c.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 rounded-sm border border-accent px-3 py-1 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground">
                      {t("Itinéraire", "Directions")} <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-md border border-border bg-card p-6 shadow-[var(--shadow-card)]">
            <h2 className="border-l-4 border-accent pl-3 font-display text-2xl font-bold text-primary">{t("Nos réalisations", "Our projects")}</h2>
            <div className="mt-5 space-y-4">
              {(["batiment", "route", "hydroagricole"] as const).map((cat) => {
                const r = realisationsFor(cat)[0];
                return (
                  <div key={cat} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-4">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-surface shadow-[var(--shadow-card)]">
                      {r && <img src={r.url} alt={t(CATEGORIES[cat].fr, CATEGORIES[cat].en)} loading="lazy" className="h-full w-full object-cover" />}
                      <span className="absolute left-2 top-2 rounded-sm bg-navy-deep/80 px-2 py-0.5 text-xs font-semibold text-primary-foreground">{t("Photos", "Photos")} ▸</span>
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-primary">{t(CATEGORIES[cat].fr, CATEGORIES[cat].en)}</h3>
                      <Link to="/realisations" search={{ cat }} className="mt-2 inline-flex items-center gap-1.5 rounded-sm border border-accent px-3 py-1 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground">
                        {t("Voir plus", "See more")} <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <h2 className="mt-14 border-l-4 border-accent pl-3 font-display text-2xl font-bold text-primary">{t("Directeurs des pays", "Country directors")}</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {COUNTRIES.flatMap((c) =>
            c.contacts.map((p) => (
              <div key={`${c.paysFr}-${p.nom}`} className="group overflow-hidden rounded-md border border-border bg-card shadow-[var(--shadow-card)]">
                <div className="relative isolate h-44 overflow-hidden bg-surface">
                  <img src={FLAGS[c.paysFr]} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60" />
                  {p.photo ? (
                    <img src={p.photo} alt={p.nom} loading="lazy" className="h-full w-full object-cover object-[center_20%] transition duration-500 group-hover:scale-110 group-hover:blur-sm" />
                  ) : (
                    <div className="flex h-full items-center justify-center font-display text-4xl font-bold text-accent">{p.nom.split(" ").slice(0, 2).map((w) => w[0]).join("")}</div>
                  )}
                  <div className="absolute inset-0 flex flex-col justify-end gap-1 bg-navy-deep/70 p-3 text-xs text-primary-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {p.email && <a href={`mailto:${p.email}`} className="break-all hover:text-accent">{p.email}</a>}
                    {p.telephones.map((tel) => <a key={tel} href={telHref(tel)} className="hover:text-accent">{tel}</a>)}
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-3">
                  <img src={FLAGS[c.paysFr]} alt="" aria-hidden="true" className="mt-0.5 h-5 w-7 shrink-0 rounded-[2px] object-cover" />
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold leading-tight text-foreground">{p.nom}</p>
                    <p className="text-xs text-muted-foreground">{p.poste ? `${p.poste} · ` : ""}{c.pays}</p>
                  </div>
                </div>
              </div>
            )),
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
