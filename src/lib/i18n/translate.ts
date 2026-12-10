import french from "./fr.json";
import overrides from "./fr-overrides.json";

export type Language = "en" | "fr";
const catalog: Record<string, string> = Object.assign(
  Object.create(null),
  french,
  overrides,
);
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const templates = Object.entries(catalog)
  .sort(
    ([a], [b]) =>
      b.replace(/\{\d+\}/g, "").length - a.replace(/\{\d+\}/g, "").length,
  )
  // A conjunction is not enough context to recognize a translated sentence.
  .filter(
    ([key]) =>
      /\{\d+\}/.test(key) && key !== "{0} and {1}" && !key.startsWith("w-3 "),
  )
  .map(([key, value]) => ({
    pattern: new RegExp(
      "^" +
        key
          .split(/\{\d+\}/)
          .map(escape)
          .join("(.+?)") +
        "$",
    ),
    value,
    anchor: key.split(/\{\d+\}/).sort((a, b) => b.length - a.length)[0],
  }));

/** Translate display strings only; identifiers and API payloads stay in English. */
export function translate<T>(value: T, language: Language): T {
  if (language === "en") return value;
  if (Array.isArray(value))
    return value.map((item) => translate(item, language)) as T;
  if (typeof value !== "string") return value;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || /^https?:\/\//.test(value))
    return value;
  const normalized = value.replace(/\s+/g, " ").trim();
  // Structured system identifiers are data, not phrases to translate.
  if (/^[a-z][a-z0-9_]*(?:[._][a-z0-9_]+)+$/i.test(normalized)) return value;
  if (!/[a-zA-Z]/.test(normalized)) return value;
  let translated = catalog[normalized];
  if (!translated) {
    for (const template of templates) {
      if (!normalized.includes(template.anchor)) continue;
      const match = template.pattern.exec(normalized);
      if (match) {
        translated = template.value.replace(/\{(\d+)\}/g, (_, index) => {
          const captured = match[Number(index) + 1] ?? "";
          return catalog[captured] ?? captured;
        });
        break;
      }
    }
  }
  if (!translated) return value;
  return (value.match(/^\s*/)?.[0] +
    translated +
    value.match(/\s*$/)?.[0]) as T;
}
