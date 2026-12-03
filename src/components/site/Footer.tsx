import { useT } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Mail, MapPin, Phone, Linkedin, Facebook } from "lucide-react";
import logo from "@/assets/logo-siat.jpg.asset.json";
import { useSiteData } from "@/lib/site-data-i18n";
import { flagOf } from "@/lib/flags";
import { telHref } from "@/lib/utils";

export function Footer() {
  const t = useT();
  const { COUNTRIES, SITE } = useSiteData();
  const hq = COUNTRIES[0];
  const links = [
    { to: "/", label: t("Accueil", "Home") },
    { to: "/a-propos", label: t("À propos", "About us") },
    { to: "/savoir-faire", label: t("Nos savoir-faire", "Our expertise") },
    { to: "/realisations", label: t("Réalisations", "Projects") },
    { to: "/carriere", label: t("Carrière", "Careers") },
    { to: "/contact", label: t("Contact", "Contact") },
  ];
  const heading = "font-display text-base font-bold text-primary-foreground";
  return (
    <footer className="surface-navy relative mt-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.9fr_1.4fr_0.9fr]">
          <div>
            <div className="inline-block rounded-md bg-white p-3 shadow-lg">
              <img src={logo.url} alt={t("Logo Groupe SIAT-Engineering", "SIAT-Engineering Group logo")} width={320} height={200} loading="lazy" className="h-20 w-auto" />
            </div>
            <p className="mt-6 max-w-xs font-display text-lg font-bold leading-snug text-primary-foreground">
              {t("Construire aujourd'hui un avenir plus solide", "Building a stronger future today")}
            </p>
          </div>

          <div>
            <h3 className={heading}>{t("Liens utiles", "Useful links")}</h3>
            <ul className="mt-5 space-y-2 text-sm text-primary-foreground/80">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="group inline-flex items-center gap-2 transition-colors hover:text-primary-foreground">
                    <ChevronRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={heading}>{t("Nos bureaux", "Our offices")}</h3>
            <ul className="mt-5 space-y-4 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span>
                  {t("Siège", "Head office")} : {hq?.ville}
                  {hq?.adresses?.map((a) => <span key={a} className="block">{a}</span>)}
                </span>
              </li>
              {hq?.telephones[0] && (
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span>
                    {hq.telephones.map((p) => (
                      <a key={p} href={telHref(p)} className="block hover:text-primary-foreground">{p}</a>
                    ))}
                  </span>
                </li>
              )}
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <a href={`mailto:${SITE.email}`} className="break-all hover:text-primary-foreground">{SITE.email}</a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {COUNTRIES.map((c) =>
                flagOf(c.paysFr) ? (
                  <Link key={c.paysFr} to="/contact" title={c.pays}>
                    <img src={flagOf(c.paysFr)} alt={t(`Drapeau ${c.pays}`, `${c.pays} flag`)} loading="lazy" className="h-5 w-8 rounded-[2px] object-cover ring-1 ring-primary-foreground/20 transition-transform hover:scale-110" />
                  </Link>
                ) : null,
              )}
            </div>
          </div>

          <div>
            <h3 className={heading}>{t("Suivez-nous", "Follow us")}</h3>
            <div className="mt-5 flex gap-3">
              {[
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Facebook, label: "Facebook" },
              ].map(({ Icon, label }) => (
                <a key={label} href="#" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary transition-colors hover:bg-accent hover:text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" className="block h-12 w-full">
        <path d="M0 60 C 360 10, 900 90, 1440 20 L1440 35 C 900 100, 360 25, 0 75 Z" fill="var(--accent)" />
        <path d="M0 75 C 360 30, 900 100, 1440 35 L1440 80 L0 80 Z" fill="oklch(0.45 0.15 260)" opacity="0.6" />
      </svg>

      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} {t("Groupe SIAT-Engineering — SARL. Tous droits réservés.", "SIAT-Engineering Group — SARL. All rights reserved.")}</p>
        <Link to="/contact" className="hover:text-primary-foreground">{t("Contact & mentions", "Contact & legal")}</Link>
      </div>
    </footer>
  );
}
