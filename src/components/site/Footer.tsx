import { useT } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Linkedin, Facebook } from "lucide-react";
import logo from "@/assets/logo-siat.jpg.asset.json";
import { useSiteData } from "@/lib/site-data-i18n";
import { flagOf } from "@/lib/flags";
import { telHref } from "@/lib/utils";


export function Footer() {
  const t = useT();
  const { COUNTRIES, DOMAINS, SITE } = useSiteData();
  return (
    <footer className="surface-navy mt-24">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr_1.4fr]">
          <div>
            <img
              src={logo.url}
              alt={t("Logo Groupe SIAT-Engineering", "SIAT-Engineering Group logo")}
              width={320}
              height={200}
              loading="lazy"
              className="h-24 w-auto mix-blend-screen [filter:invert(1)_hue-rotate(180deg)_saturate(1.25)_brightness(1.05)]"
            />
            <p className="text-block mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              {SITE.baseline} {t("Bureau d'études techniques et de supervision de travaux, présent dans sept pays d'Afrique centrale et de l'Ouest.", "Technical design and works supervision consultancy operating in seven countries across Central and West Africa.")}
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="#"
                aria-label={t("LinkedIn", "LinkedIn")}
                className="rounded-sm border border-primary-foreground/25 p-2 transition-colors hover:border-accent hover:bg-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label={t("Facebook", "Facebook")}
                className="rounded-sm border border-primary-foreground/25 p-2 transition-colors hover:border-accent hover:bg-accent"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground">
              {t("Navigation", "Navigation")}
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-primary-foreground/70">
              {[
                { to: "/", label: t("Accueil", "Home") },
                { to: "/a-propos", label: t("À propos", "About us") },
                { to: "/savoir-faire", label: t("Nos savoir-faire", "Our expertise") },
                { to: "/contact", label: t("Contact", "Contact") },
                { to: "/carriere", label: t("Carrière", "Careers") },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-primary-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground">
              {t("Domaines", "Areas of expertise")}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/60">
              {DOMAINS.map((d) => (
                <li key={d.slug}>
                  <Link
                    to="/savoir-faire/$slug"
                    params={{ slug: d.slug }}
                    className="transition-colors hover:text-primary-foreground"
                  >
                    {d.titre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground">
              {t("Nos implantations", "Our offices")}
            </h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {COUNTRIES.map((c) => (
                <li
                  key={c.paysFr}
                  className="rounded-sm border border-primary-foreground/15 bg-primary-foreground/[0.04] p-4"
                >
                  <div className="flex items-center gap-3 border-b border-primary-foreground/15 pb-3">
                    {flagOf(c.paysFr) && (
                      <img
                        src={flagOf(c.paysFr)}
                        alt={t(`Drapeau ${c.pays}`, `${c.pays} flag`)}
                        loading="lazy"
                        className="h-6 w-9 shrink-0 rounded-[2px] object-cover"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold uppercase tracking-wide text-primary-foreground">
                        {c.pays}
                      </p>
                      <p className="text-xs text-accent">{c.statut}</p>
                    </div>
                  </div>

                  <dl className="mt-3 space-y-1.5 text-xs text-primary-foreground/70">
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      <dd>{c.ville}</dd>
                    </div>
                    <div className="flex items-start gap-2">
                      <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      <dd className="space-y-0.5">
                        {c.telephones.map((t) => (
                          <a
                            key={t}
                            href={telHref(t)}
                            className="block transition-colors hover:text-primary-foreground"
                          >
                            {t}
                          </a>
                        ))}
                      </dd>
                    </div>
                  </dl>

                  <ul className="mt-3 space-y-2 border-t border-primary-foreground/10 pt-3">
                    {c.contacts.map((k) => (
                      <li key={k.nom} className="text-xs">
                        <p className="font-display font-semibold text-primary-foreground">
                          {k.nom}
                        </p>
                        {k.poste ? (
                          <p className="text-primary-foreground/55">{k.poste}</p>
                        ) : null}
                        {k.email ? (
                          <a
                            href={`mailto:${k.email}`}
                            className="mt-0.5 flex items-start gap-1.5 break-all text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                          >
                            <Mail className="mt-0.5 h-3 w-3 shrink-0 text-accent" />
                            {k.email}
                          </a>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-2 text-sm text-primary-foreground/80">
              <Mail className="h-4 w-4 text-accent" />
              <a href={`mailto:${SITE.email}`} className="hover:text-primary-foreground">
                {SITE.email}
              </a>
            </p>
          </div>

        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {t("Groupe SIAT-Engineering — SARL. Tous droits réservés.", "SIAT-Engineering Group — SARL. All rights reserved.")}</p>
        </div>
      </div>
    </footer>
  );
}
