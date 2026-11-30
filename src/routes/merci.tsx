import { useT } from "@/lib/i18n";
import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";

type MerciSearch = { type?: "contact" | "candidature" | "newsletter" };

export const Route = createFileRoute("/merci")({
  component: Merci,
  validateSearch: (search: Record<string, unknown>): MerciSearch => ({
    type:
      search["type"] === "candidature"
        ? "candidature"
        : search["type"] === "newsletter"
          ? "newsletter"
          : "contact",
  }),
  head: () => ({
    meta: [
      { title: "Merci — Message bien reçu | SIAT-Engineering" },
      {
        name: "description",
        content:
          "Votre demande a bien été transmise au Groupe SIAT-Engineering. Nos équipes vous répondent sous 48 heures.",
      },
      { property: "og:title", content: "Merci — Message bien reçu" },
      {
        property: "og:description",
        content: "Votre demande a bien été transmise au Groupe SIAT-Engineering.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/merci" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "/merci" }],
  }),
});



function Merci() {
  const t = useT();
const MESSAGES = {
  contact: {
    titre: t("Merci, votre message a bien été envoyé", "Thank you, your message has been sent"),
    texte:
      t("Nos équipes ont bien reçu votre demande et vous répondent sous 48 heures ouvrées depuis l'implantation la plus proche.", "Our teams have received your enquiry and will respond within 48 business hours from your nearest office."),
  },
  candidature: {
    titre: t("Merci, votre candidature a bien été enregistrée", "Thank you, your application has been received"),
    texte:
      t("Votre dossier est transmis à notre service des ressources humaines. Nous revenons vers vous si votre profil correspond à un besoin en cours.", "Your application has been forwarded to our human resources department. We will contact you if your profile matches a current vacancy."),
  },
  newsletter: {
    titre: t("Merci, votre inscription est confirmée", "Thank you, your subscription is confirmed"),
    texte:
      t("Vous recevrez nos actualités projets et appels à candidatures. Vous pouvez vous désinscrire à tout moment via le lien présent dans chaque email.", "You will receive project updates and recruitment announcements. You can unsubscribe at any time using the link in each email."),
  },
} as const;
  const { type = "contact" } = useSearch({ from: "/merci" });
  const m = MESSAGES[type];

  return (
    <SiteLayout>
      <section className="mx-auto max-w-3xl px-5 py-28 lg:px-8">
        <div className="rule-accent bg-surface p-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent">
            <Check className="h-7 w-7 text-accent-foreground" />
          </span>
          <h1 className="mt-6 font-display text-2xl font-bold text-foreground lg:text-3xl">
            {m.titre}
          </h1>
          <p className="text-block mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {m.texte}
          </p>
          <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-muted-foreground">
            {t("Les données transmises sont utilisées uniquement pour traiter votre demande et ne sont jamais cédées à des tiers. Vous pouvez demander leur accès, leur rectification ou leur suppression en écrivant à contact@siat-engineering.com.", "The data you submit is used only to process your request and is never shared with third parties. You can request access, correction or deletion by emailing contact@siat-engineering.com.")}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t("Retour à l'accueil", "Back to home")} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/savoir-faire"
              className="inline-flex items-center gap-2 rounded-sm border border-accent px-6 py-3.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {t("Découvrir nos savoir-faire", "Explore our expertise")}
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
