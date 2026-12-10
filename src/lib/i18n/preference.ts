export type Language = "en" | "fr";
export const languageCookie = "aerium-language";

export function readLanguage(cookie: string, stored: string | null): Language {
  const choice = cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${languageCookie}=`))
    ?.slice(languageCookie.length + 1);
  if (choice === "en" || choice === "fr") return choice;
  return stored === "fr" ? "fr" : "en";
}

export function preferenceCookie(language: Language, hostname: string): string {
  const domain =
    hostname === "aeriumhq.com" || hostname.endsWith(".aeriumhq.com")
      ? "; Domain=aeriumhq.com"
      : "";
  return `${languageCookie}=${language}; Path=/; Max-Age=31536000; SameSite=Lax${domain}`;
}
