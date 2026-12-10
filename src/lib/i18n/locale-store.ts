import type { Language } from "./translate";
import { preferenceCookie, readLanguage } from "./preference";

let currentLanguage: Language = "en";
const languageEvent = "app-language-change";
export const getLanguage = () => currentLanguage;
export const getServerLanguage = (): Language => "en";
export const getFormattingLocale = (englishLocale = "en-US") =>
  currentLanguage === "fr" ? "fr-CA" : englishLocale;

function persist(language: Language) {
  try {
    localStorage.setItem("language", language);
  } catch {
    /* Storage may be disabled. */
  }
  document.cookie = preferenceCookie(language, window.location.hostname);
}

export function setLanguage(language: Language) {
  currentLanguage = language;
  persist(language);
  window.dispatchEvent(new Event(languageEvent));
}

export function subscribe(callback: () => void) {
  const syncStorage = () => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("language");
    } catch {
      /* Use the shared preference when available. */
    }
    currentLanguage = readLanguage(document.cookie, stored);
    // Migrate an existing marketing-site choice to the shared subdomain cookie.
    persist(currentLanguage);
    callback();
  };
  window.addEventListener(languageEvent, callback);
  window.addEventListener("storage", syncStorage);
  window.addEventListener("pageshow", syncStorage);
  syncStorage();
  return () => {
    window.removeEventListener(languageEvent, callback);
    window.removeEventListener("storage", syncStorage);
    window.removeEventListener("pageshow", syncStorage);
  };
}
