"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useSyncExternalStore,
} from "react";

import { translate, type Language } from "./translate";
import { localizePageTitle } from "./page-title";
import {
  getLanguage,
  getServerLanguage,
  setLanguage,
  subscribe,
} from "./locale-store";

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: <T>(text: T) => T;
}>({ language: "en", setLanguage: () => {}, t: (text) => text });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    getLanguage,
    getServerLanguage,
  );

  useEffect(() => {
    document.documentElement.lang = language;
    return localizePageTitle(language);
  }, [language]);

  const t = useCallback(
    <T,>(text: T): T => translate(text, language),
    [language],
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
