"use client";

import { createElement, type HTMLAttributes } from "react";
import ReactMarkdown, {
  type Components,
  type ExtraProps,
} from "react-markdown";
import { TranslatedText } from "@/lib/i18n/translated-text";

const components: Components = Object.fromEntries(
  [
    "p",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "li",
    "strong",
    "em",
    "a",
    "th",
    "td",
  ].map((tag) => [
    tag,
    ({
      children,
      node,
      ...props
    }: HTMLAttributes<HTMLElement> & ExtraProps) => {
      void node;
      return createElement(
        tag,
        props,
        <TranslatedText>{children}</TranslatedText>,
      );
    },
  ]),
);

/** Translate Markdown text while preserving its structure, URLs and formatting. */
export default function Markdown({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <ReactMarkdown components={components}>{children}</ReactMarkdown>
    </div>
  );
}
