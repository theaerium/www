"use client";

import { cloneElement, type ReactElement } from "react";
import { useLanguage } from "./language";

/** Localize attributes of server-rendered native elements without changing their DOM. */
export function LocalizedElement({
  children,
}: {
  children: ReactElement<Record<string, unknown>>;
}) {
  const { t } = useLanguage();
  const props: Record<string, unknown> = {};
  for (const key of [
    "title",
    "aria-label",
    "alt",
    "placeholder",
    "data-text",
  ]) {
    if (typeof children.props[key] === "string")
      props[key] = t(children.props[key]);
  }
  return cloneElement(children, props);
}
