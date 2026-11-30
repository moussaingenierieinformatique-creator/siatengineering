import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";
const STORAGE_KEY = "siat-lang";

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx>({ lang: "fr", setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    const url = new URL(window.location.href).searchParams.get("lang");
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const initial = url === "en" || url === "fr" ? url : stored === "en" ? "en" : "fr";
    setLangState(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Returns a picker: t("Texte français", "English text"). */
export function useT() {
  const { lang } = useLang();
  return useCallback((fr: string, en: string) => (lang === "en" ? en : fr), [lang]);
}
