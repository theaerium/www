"use client";

import { useLanguage } from "@/lib/i18n/language";
/**
 * Button label that rolls up on hover, replaced by an identical copy from below.
 * The copy is drawn by CSS from `data-text`, so screen readers hear it once.
 */
export default function RollLabel({ children }: { children: string }) {
  const { t } = useLanguage();
  const label = t(children);
  return (
    <span className="b-roll">
      <span className="b-roll-text" data-text={label}>
        {label}
      </span>
    </span>
  );
}
