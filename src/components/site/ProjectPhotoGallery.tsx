import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, MapPin, X } from "lucide-react";
import { useT } from "@/lib/i18n";
import { CATEGORIES, type Realisation } from "@/lib/realisations";

function useInfo() {
  const t = useT();
  return (r: Realisation) => {
    const cat = CATEGORIES[r.categorie];
    return {
      cat: t(cat.fr, cat.en),
      titre: r.projet ?? t(cat.fr, cat.en),
      desc: t(cat.descFr, cat.descEn),
      lieu: [r.localite, r.pays].filter(Boolean).join(", ") || t("Localisation à venir", "Location coming soon"),
      annee: r.annee,
    };
  };
}

/** Photo card: a light label is always visible; on hover/focus the photo blurs and full details appear on top. */
export function ProjectPhotoCard({ r, onOpen }: { r: Realisation; onOpen: () => void }) {
  const t = useT();
  const info = useInfo()(r);
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${info.titre} — ${t("agrandir", "enlarge")}`}
      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-sm bg-navy-deep text-left shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-accent"
    >
      <img
        src={r.url}
        alt={info.titre}
        loading="lazy"
        width={1600}
        height={1200}
        className="size-full object-cover transition duration-500 group-hover:scale-110 group-hover:blur-sm group-focus-visible:blur-sm"
      />
      {/* Always-visible highlighted label */}
      <span className="absolute bottom-3 left-3 rounded-sm bg-navy-deep/75 px-2.5 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-0">
        {info.cat}
      </span>
      {/* Hover details */}
      <span className="absolute inset-0 flex flex-col justify-end gap-2 bg-navy-deep/60 p-5 text-primary-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="text-xs font-semibold uppercase tracking-wider text-accent-foreground">
          <span className="rounded-sm bg-accent px-2 py-0.5">{info.cat}</span>
        </span>
        <span className="font-display text-lg font-semibold leading-snug">{info.titre}</span>
        <span className="text-sm leading-relaxed text-primary-foreground/85">{info.desc}</span>
        <span className="flex items-center gap-1.5 text-xs text-primary-foreground/80">
          <MapPin className="h-3.5 w-3.5" /> {info.lieu}{info.annee ? ` · ${info.annee}` : ""}
        </span>
        <Maximize2 className="absolute right-4 top-4 h-5 w-5" />
      </span>
    </button>
  );
}

/** Grid of project photos with a full-screen viewer. */
export function ProjectPhotoGallery({ items }: { items: Realisation[] }) {
  const t = useT();
  const getInfo = useInfo();
  const [open, setOpen] = useState<number | null>(null);
  const move = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, move]);

  const current = open === null ? undefined : items[open];
  const info = current ? getInfo(current) : undefined;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((r, i) => (
          <ProjectPhotoCard key={r.id} r={r} onOpen={() => setOpen(i)} />
        ))}
      </div>
      {current && info && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={info.titre}
          className="fixed inset-0 z-[100] flex flex-col bg-navy-deep/95 p-4"
          onClick={() => setOpen(null)}
        >
          <div className="flex items-center justify-between text-primary-foreground">
            <p className="text-sm">{(open ?? 0) + 1} / {items.length}</p>
            <button type="button" aria-label={t("Fermer", "Close")} className="p-2"><X className="h-6 w-6" /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label={t("Précédente", "Previous")} onClick={() => move(-1)} className="absolute left-0 z-10 rounded-full bg-primary-foreground/15 p-3 text-primary-foreground hover:bg-primary-foreground/25">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <img src={current.url} alt={info.titre} className="max-h-full max-w-full object-contain" />
            <button type="button" aria-label={t("Suivante", "Next")} onClick={() => move(1)} className="absolute right-0 z-10 rounded-full bg-primary-foreground/15 p-3 text-primary-foreground hover:bg-primary-foreground/25">
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
          <div className="mx-auto max-w-3xl py-3 text-center text-primary-foreground" onClick={(e) => e.stopPropagation()}>
            <p className="font-display font-semibold">{info.titre}</p>
            <p className="text-sm text-primary-foreground/75">{info.desc} · {info.lieu}</p>
          </div>
        </div>
      )}
    </>
  );
}
