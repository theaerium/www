import { translate, type Language } from "./translate";

/** Follow title changes during client navigation without changing React's keyed meta tags. */
export function localizePageTitle(language: Language) {
  if (language === "en") return () => {};
  const originals = new Map<
    HTMLTitleElement,
    { source: string; translated: string }
  >();
  const observer = new MutationObserver(apply);
  function apply() {
    observer.disconnect();
    for (const element of document.head.querySelectorAll("title")) {
      const current = element.textContent ?? "";
      const previous = originals.get(element);
      const source =
        previous?.translated === current ? previous.source : current;
      const translated = translate(source, language);
      originals.set(element, { source, translated });
      if (current !== translated) element.textContent = translated;
    }
    observer.observe(document.head, {
      subtree: true,
      childList: true,
      characterData: true,
    });
  }
  apply();
  return () => {
    observer.disconnect();
    for (const [element, { source, translated }] of originals) {
      if (element.isConnected && element.textContent === translated)
        element.textContent = source;
    }
  };
}
