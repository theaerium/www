"use client";

import type { ReactNode } from "react";
import { useLanguage } from "./language";

export function TranslatedText({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  return <>{t(children)}</>;
}
