import { useT } from "@/lib/i18n";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Upload } from "lucide-react";
import { SiteLayout, PageHero, SectionTitle } from "@/components/site/SiteLayout";
import { photo } from "@/lib/photos";

export const Route = createFileRoute("/carriere")({
  component: Carriere,
  head: () => ({
    meta: [
      { title: "Carrière — Rejoindre le Groupe SIAT-Engineering" },
      {
        name: "description",
        content:
          "Rejoignez les équipes pluridisciplinaires du Groupe SIAT-Engineering : déposez votre candidature spontanée avec CV et lettre de motivation.",
      },
      { property: "og:title", content: "Carrière — Groupe SIAT-Engineering" },
      {
        property: "og:description",
        content: "Candidature spontanée : ingénierie, hydraulique, transport, environnement.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/carriere" },
    ],
    links: [{ rel: "canonical", href: "/carriere" }],
  }),
});

const inputClass =
  "w-full rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent";

function Carriere() {
  const t = useT();
  const navigate = useNavigate();
  const [consent, setConsent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) return;
    e.currentTarget.reset();
    void navigate({ to: "/merci", search: { type: "candidature" } });
  }

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t("Carrière", "Careers")}
        title={t("Construire l'Afrique de demain, avec nous", "Build tomorrow’s Africa with us")}
        intro={t("Ingénieurs, techniciens, experts environnement ou économistes : nos équipes pluridisciplinaires se renforcent en continu.", "Engineers, technicians, environmental specialists and economists: we are continually expanding our multidisciplinary teams.")}
        images={[
          photo("img_p12_5"),
          photo("img_p7_2"),
          photo("img_p13_6"),
          photo("img_p8_6"),
          photo("img_p14_2"),
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionTitle eyebrow={t("Candidature", "Application")} title={t("Déposer votre dossier", "Submit your application")} />
            <form onSubmit={submit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-nom" className="mb-2 block text-sm font-medium text-foreground">
                    {t("Nom complet", "Full name")}
                  </label>
                  <input id="c-nom" name="nom" required className={inputClass} />
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-2 block text-sm font-medium text-foreground">
                    {t("Email", "Email")}
                  </label>
                  <input id="c-email" name="email" type="email" required className={inputClass} />
                </div>
              </div>
              <div>
                <label htmlFor="c-poste" className="mb-2 block text-sm font-medium text-foreground">
                  {t("Poste souhaité", "Position sought")}
                </label>
                <input id="c-poste" name="poste" required className={inputClass} />
              </div>
              <div>
                <label htmlFor="c-cv" className="mb-2 block text-sm font-medium text-foreground">
                  {t("CV (PDF)", "CV (PDF)")}
                </label>
                <input
                  id="c-cv"
                  name="cv"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  required
                  className="w-full rounded-sm border border-dashed border-input bg-surface px-4 py-3 text-sm file:mr-4 file:rounded-sm file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground"
                />
              </div>
              <div>
                <label htmlFor="c-lm" className="mb-2 block text-sm font-medium text-foreground">
                  {t("Lettre de motivation", "Cover letter")}
                </label>
                <textarea id="c-lm" name="motivation" rows={6} required className={inputClass} />
              </div>
              <div className="flex items-start gap-3">
                <input
                  id="c-consent"
                  name="consent"
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[hsl(var(--accent))]"
                />
                <label htmlFor="c-consent" className="text-sm leading-relaxed text-muted-foreground">
                  {t("J'accepte que mon CV et mes données personnelles soient conservés par le Groupe SIAT-Engineering aux seules fins du traitement de ma candidature. Je peux demander leur suppression à tout moment.", "I agree that SIAT-Engineering Group may retain my CV and personal data solely to process my application. I may request their deletion at any time.")}
                </label>
              </div>
              <button
                type="submit"
                disabled={!consent}
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {t("Envoyer ma candidature", "Send my application")} <Upload className="h-4 w-4" />
              </button>
            </form>
          </div>
          <div className="space-y-4">
            <img
              src={photo("img_p7_2")}
              alt={t("Équipe SIAT-Engineering au travail en bureau d'études", "SIAT-Engineering team at work in the design office")}
              loading="lazy"
              className="h-72 w-full rounded-sm object-cover shadow-[var(--shadow-card)]"
            />
            <div className="rule-accent bg-surface p-6">
              <h2 className="font-display text-lg font-semibold text-foreground">
                {t("Travailler chez SIAT-Engineering", "Working at SIAT-Engineering")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {t("Des projets structurants dans sept pays, des équipes pluridisciplinaires et des méthodes calées sur les standards internationaux.", "Major development projects across seven countries, multidisciplinary teams and methods aligned with international standards.")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
