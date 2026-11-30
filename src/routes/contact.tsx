import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send, Navigation, ChevronDown } from "lucide-react";
import { SiteLayout, PageHero, SectionTitle } from "@/components/site/SiteLayout";
import { AfricaPresenceMap } from "@/components/site/AfricaPresenceMap";
import { useSiteData } from "@/lib/site-data-i18n";
import { useT } from "@/lib/i18n";
import { photo } from "@/lib/photos";
import { telHref } from "@/lib/utils";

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

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionTitle eyebrow={t("Écrivez-nous", "Write to us")} title={t("Formulaire de contact", "Contact form")} />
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

            <div className="mt-10">
              <div className="rounded-sm border border-border bg-card p-5">
                <p className="eyebrow">{t("Notre présence en Afrique", "Our presence in Africa")}</p>
                <div className="mt-4 flex justify-center">
                  <AfricaPresenceMap />
                </div>
              </div>
            </div>
          </div>



          <div>
            <div className="rule-accent bg-surface p-6">
              <p className="text-sm text-muted-foreground">{t("Adresse email officielle", "Official email address")}</p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-1 flex items-center gap-2 font-display text-lg font-semibold text-primary hover:text-accent"
              >
                <Mail className="h-5 w-5 text-accent" /> {SITE.email}
              </a>
            </div>
            <div className="mt-8 space-y-6">
              {COUNTRIES.map((c) => (
                <div
                  key={c.paysFr}
                  className="group relative overflow-hidden rounded-sm border border-border bg-card"
                >
                  <div className="flag-silk relative aspect-[3/2] w-full overflow-hidden bg-navy-deep">
                    <img
                      src={FLAGS[c.paysFr]}
                      alt={t(`Drapeau ${c.pays}`, `Flag of ${c.pays}`)}
                      loading="lazy"
                      className="animate-flag-wave h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-navy-deep/90 via-navy-deep/60 to-transparent p-4 pt-10">
                      <h3 className="font-display text-lg font-bold text-primary-foreground">
                        {c.pays}
                      </h3>
                      <p className="text-xs uppercase tracking-widest text-primary-foreground/85">
                        {c.statut} — {c.ville}
                      </p>
                    </div>
                  </div>


                  <div className="p-6">
                    {c.contacts.map((p) => (
                      <div key={p.nom} className="mt-6 first:mt-0">
                        <div className="relative overflow-hidden rounded-sm">
                          {p.photo ? (
                            <img
                              src={p.photo}
                              alt={p.nom}
                              loading="lazy"
                              className="h-72 w-full object-cover object-[center_25%]"
                            />
                          ) : (
                            <div
                              aria-hidden="true"
                              className="flex h-72 w-full items-center justify-center bg-surface font-display text-5xl font-bold text-accent"
                            >
                              {p.nom
                                .split(" ")
                                .slice(0, 2)
                                .map((w) => w[0])
                                .join("")}
                            </div>
                          )}
                          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-navy-deep/85 px-4 py-3">
                            <p className="font-display text-sm font-semibold text-primary-foreground">
                              {p.nom}
                            </p>
                            <ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:rotate-180" />
                          </div>
                          <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-1.5 bg-navy-deep/92 p-5 opacity-0 transition-opacity duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
                            {p.poste && (
                              <p className="text-xs uppercase tracking-widest text-accent">
                                {p.poste}
                              </p>
                            )}
                            {p.email && (
                              <a
                                href={`mailto:${p.email}`}
                                className="flex items-center gap-2 break-all text-sm text-primary-foreground hover:text-accent"
                              >
                                <Mail className="h-4 w-4 shrink-0 text-accent" /> {p.email}
                              </a>
                            )}
                            <p className="flex items-start gap-2 text-sm text-primary-foreground/85">
                              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                              <span className="flex flex-wrap gap-x-2">
                                {p.telephones.map((t) => (
                                  <a key={t} href={telHref(t)} className="hover:text-accent">
                                    {t}
                                  </a>
                                ))}
                              </span>
                            </p>
                            <p className="flex items-start gap-2 text-sm text-primary-foreground/85">
                              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                              <span>{c.adresses?.length ? c.adresses.join(" · ") : c.ville}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}

                    <div className="mt-5">
                      <iframe
                        title={t(`Carte du bureau de ${c.ville}`, `Map of the ${c.ville} office`)}
                        src={`https://maps.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&z=12&output=embed`}
                        loading="lazy"
                        className="h-44 w-full rounded-sm border border-border"
                      />
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(c.mapQuery)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 rounded-sm border border-accent px-4 py-2 font-display text-xs font-semibold uppercase tracking-widest text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                        <Navigation className="h-4 w-4" /> {t("Itinéraire", "Directions")}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
