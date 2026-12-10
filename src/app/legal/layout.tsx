
import { TranslatedText } from "@/lib/i18n/translated-text";
import type { ReactNode } from "react";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return <div className="bg-white"><TranslatedText>{children}</TranslatedText></div>;
}
