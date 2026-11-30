import { useLang, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  const opts: { code: Lang; label: string; name: string }[] = [
    { code: "fr", label: "FR", name: "Français" },
    { code: "en", label: "EN", name: "English" },
  ];
  return (
    <div
      role="group"
      aria-label={lang === "en" ? "Choose language" : "Choisir la langue"}
      className={cn("inline-flex overflow-hidden rounded-sm border border-border text-xs font-semibold", className)}
    >
      {opts.map((o) => (
        <button
          key={o.code}
          type="button"
          lang={o.code}
          title={o.name}
          aria-pressed={lang === o.code}
          onClick={() => setLang(o.code)}
          className={cn(
            "px-2.5 py-1.5 transition-colors",
            lang === o.code ? "bg-accent text-accent-foreground" : "text-foreground/70 hover:text-accent",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
