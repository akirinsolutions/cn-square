"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DICT, type Dict, type Locale } from "@/lib/i18n";

const STORAGE_KEY = "cn-square-locale";

type LangContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dict;
  hasChosen: boolean;
  markChosen: () => void;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [hasChosen, setHasChosen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // On mount: read saved preference (or fall back to browser language)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved === "en" || saved === "zh-HK") {
        setLocaleState(saved);
        setHasChosen(true);
      } else {
        // Auto-detect from browser, but DO NOT mark as chosen — still prompt
        const nav = navigator.language?.toLowerCase() ?? "";
        if (nav.startsWith("zh")) {
          setLocaleState("zh-HK");
        } else {
          setLocaleState("en");
        }
        setHasChosen(false);
      }
    } catch {
      setHasChosen(false);
    } finally {
      setHydrated(true);
    }
  }, []);

  // Keep <html lang> in sync
  useEffect(() => {
    if (hydrated) {
      document.documentElement.lang = locale === "zh-HK" ? "zh-HK" : "en";
    }
  }, [locale, hydrated]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // ignore storage errors
    }
  }, []);

  const markChosen = useCallback(() => {
    setHasChosen(true);
    // The actual locale is persisted by setLocale; if the user clicked Enter
    // without explicitly switching, persist the current (auto-detected) value.
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, locale);
      }
    } catch {
      // ignore
    }
  }, [locale]);

  const value = useMemo<LangContextValue>(
    () => ({
      locale,
      setLocale,
      t: DICT[locale],
      hasChosen,
      markChosen,
    }),
    [locale, setLocale, hasChosen, markChosen]
  );

  return (
    <LangContext.Provider value={value}>
      {hydrated ? children : null}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) {
    throw new Error("useLang must be used within a LanguageProvider");
  }
  return ctx;
}

// Convenience export for components that need the static list
export { LOCALES } from "@/lib/i18n";
export type { Locale };
