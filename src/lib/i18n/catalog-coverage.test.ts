import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown, { type Components } from "react-markdown";
import matter from "gray-matter";
import ts from "typescript";
import french from "./fr.json";
import overrides from "./fr-overrides.json";
import { translate } from "./translate";

const catalog: Record<string, string> = { ...french, ...overrides };
const displayKeys = new Set([
  "title",
  "label",
  "h1",
  "headline",
  "summary",
  "body",
  "subhead",
  "sub",
  "caption",
  "rest",
  "lead",
  "question",
  "answer",
  "eyebrow",
  "description",
  "detail",
  "text",
  "workflowHeading",
  "dayHeading",
  "ctaHeadline",
  "imageAlt",
  "alt",
  "aria-label",
  "placeholder",
  "lede",
  "value",
  "when",
  "extra",
]);
const normalize = (text: string) => text.replace(/\s+/g, " ").trim();
const isCopy = (text: string) =>
  /[A-Za-z]/.test(text) &&
  !/^(?:https?:|mailto:|\/|#|var\(|rgba?\(|\d+px|quote-model-v\d+$)/.test(
    text,
  ) &&
  !/^[a-z][a-z0-9_]*(?:[._][a-z0-9_]+)+$/i.test(text);

test("page data, badges, statistics and display strings have complete catalog entries", async () => {
  const missing: string[] = [];
  for (const file of await readdir("src/app", { recursive: true })) {
    if (
      !/\.tsx?$/.test(file) ||
      /\.disabled\.|screenshot-copy\.fr|contextGraphData/.test(file)
    )
      continue;
    const path = join("src/app", file);
    const source = ts.createSourceFile(
      path,
      await readFile(path, "utf8"),
      ts.ScriptTarget.Latest,
      true,
      file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    );
    function visit(node: ts.Node) {
      if (ts.isStringLiteral(node)) {
        const parent = node.parent;
        const property =
          (ts.isPropertyAssignment(parent) || ts.isJsxAttribute(parent)) &&
          displayKeys.has(parent.name.getText(source).replaceAll('"', ""));
        const call =
          ts.isCallExpression(parent) &&
          /^(?:t|localize)$/.test(parent.expression.getText(source));
        const jsx =
          ts.isJsxExpression(parent) &&
          ts.isJsxElement(parent.parent) &&
          /^(?:TranslatedText|RollLabel)$/.test(
            parent.parent.openingElement.tagName.getText(source),
          );
        let arrayOwner: ts.Node = parent;
        while (ts.isArrayLiteralExpression(arrayOwner))
          arrayOwner = arrayOwner.parent;
        const array =
          ts.isArrayLiteralExpression(parent) &&
          ((ts.isPropertyAssignment(arrayOwner) &&
            /^(?:tags|bullets|rows)$/.test(arrayOwner.name.getText(source))) ||
            (ts.isVariableDeclaration(arrayOwner) &&
              /^(?:TIMEFRAMES|READ_FROM_DRAWING|SETUP)$/.test(
                arrayOwner.name.getText(source),
              )));
        const fact =
          ts.isArrayLiteralExpression(parent) &&
          parent.elements[0] === node &&
          ts.isArrayLiteralExpression(parent.parent) &&
          ts.isVariableDeclaration(parent.parent.parent) &&
          parent.parent.parent.name.getText(source) === "facts";
        const text = normalize(node.text);
        if (
          (property || call || jsx || array || fact) &&
          isCopy(text) &&
          !Object.hasOwn(catalog, text)
        )
          missing.push(
            `${path}:${source.getLineAndCharacterOfPosition(node.getStart()).line + 1}: ${text}`,
          );
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  assert.deepEqual(missing, []);
});

test("published Markdown text and content metadata have complete translations", async () => {
  const missing = new Set<string>();
  const check = (text: string) => {
    const normalized = normalize(text);
    if (isCopy(normalized) && !Object.hasOwn(catalog, normalized))
      missing.add(normalized);
  };
  const tags = [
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
  ];
  const components = Object.fromEntries(
    tags.map((tag) => [
      tag,
      ({ children }: { children?: ReactNode }) => {
        for (const child of Array.isArray(children) ? children : [children])
          if (typeof child === "string") check(child);
        return createElement(tag, null, children);
      },
    ]),
  ) as Components;
  for (const directory of [
    "content/news",
    "content/careers",
    "public/careers",
    "docs",
  ]) {
    for (const file of await readdir(directory)) {
      if (!file.endsWith(".md") || file.startsWith("_")) continue;
      const { data, content } = matter(
        await readFile(join(directory, file), "utf8"),
      );
      for (const [key, value] of Object.entries(data)) {
        if (typeof value === "string" && displayKeys.has(key)) check(value);
      }
      renderToStaticMarkup(
        createElement(ReactMarkdown, { components }, content),
      );
    }
  }
  assert.deepEqual([...missing], []);
});

test("missing sentences stay intact instead of receiving a partial conjunction translation", () => {
  assert.equal(
    translate("An unknown heading and its explanation", "fr"),
    "An unknown heading and its explanation",
  );
  assert.equal(
    translate("Feedstock, yield, and margin in one live picture", "fr"),
    "Matières premières, rendement et marges dans une vue à jour",
  );
  assert.equal(translate("Booth", "fr"), "Exposant");
  assert.equal(translate("Booth B123", "fr"), "Kiosque B123");
  assert.equal(translate("Speaking", "fr"), "Conférencier");
  assert.equal(translate("<6 mo", "fr"), "< 6 mois");
  assert.equal(
    translate("If interested, please email your resume to ", "fr"),
    "Pour postuler, envoyez votre CV à ",
  );
});

test("the media event panel title is fully translated", () => {
  const french = translate(
    "We are speaking on the panel “AI and Advanced Technologies: Driving the Next Era of Manufacturing” and exhibiting on the show floor.",
    "fr",
  );
  assert.match(
    french,
    /IA et technologies avancées : vers une nouvelle ère manufacturière/,
  );
  assert.doesNotMatch(french, /AI and Advanced Technologies/);
});
