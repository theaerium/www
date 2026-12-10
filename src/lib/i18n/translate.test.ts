import assert from "node:assert/strict";
import { test } from "node:test";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import ts from "typescript";
import french from "./fr.json";
import overrides from "./fr-overrides.json";
import { translate } from "./translate";

const catalog = { ...french, ...overrides };

test("English stays the default and French translates the marketing navigation", () => {
  assert.equal(translate("Book a demo", "en"), "Book a demo");
  assert.equal(translate("Book a demo", "fr"), "Réserver une démonstration");
  assert.equal(translate("Product", "fr"), "Produit");
  assert.equal(translate("Careers", "fr"), "Carrières");
  assert.equal(translate("Foundation", "fr"), "Foundation");
  assert.equal(
    translate("  Privacy Policy ", "fr"),
    "  Politique de confidentialité ",
  );
});

test("keeps values and unknown text intact and preserves interpolation", () => {
  assert.equal(translate(100, "fr"), 100);
  assert.equal(translate("someone@example.com", "fr"), "someone@example.com");
  assert.equal(translate("constructor", "fr"), "constructor");
  assert.equal(translate("7 min read", "fr"), "7 min de lecture");
  for (const [source, translated] of Object.entries(catalog)) {
    assert.ok(translated.trim(), source);
    assert.ok(!translated.includes("▁"), source);
    assert.deepEqual(
      source.match(/\{\d+\}/g)?.sort() ?? [],
      translated.match(/\{\d+\}/g)?.sort() ?? [],
      source,
    );
  }
});

test("static copy in active pages is localized or handled by a translated label", async () => {
  const missing: string[] = [];
  for (const file of await readdir("src", { recursive: true })) {
    if (
      !file.endsWith(".tsx") ||
      file.includes(".disabled.") ||
      file.includes("lib/i18n/")
    )
      continue;
    const path = join("src", file);
    const source = ts.createSourceFile(
      path,
      await readFile(path, "utf8"),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    function visit(node: ts.Node) {
      if (ts.isJsxText(node) && /[A-Za-z]/.test(node.text)) {
        const parent = node.parent;
        const tag = ts.isJsxElement(parent)
          ? parent.openingElement.tagName.getText(source)
          : "";
        if (
          !["RollLabel", "TranslatedText", "script", "style"].includes(tag) &&
          !node.text.trim().startsWith("&")
        )
          missing.push(`${path}: ${node.text.trim()}`);
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  assert.deepEqual(missing, []);
});

test("manufacturing terminology uses the right context", () => {
  const cases = [
    ["Automated RFQ generation", "Génération automatique de demandes de prix"],
    ["Drafted alternate POs", "Bons de commande de remplacement préparés"],
    ["Job scheduling", "Ordonnancement de la production"],
    ["Lead time management", "Gestion des délais d’approvisionnement"],
    ["Should-Cost Modeling", "Modélisation du coût théorique"],
    ["Landed cost visibility", "Visibilité sur les coûts rendus"],
    ["Tail Spend Automation", "Automatisation des achats dispersés (tail spend)"],
    ["Feedstock forecasting", "Prévisions sur les matières premières"],
    ["Press brake PLC", "Automate de presse plieuse"],
    ["SKU #11098047", "Référence article 11098047"],
    [
      "Experience in python, typescript, go, or similar",
      "Expérience de Python, TypeScript, Go ou de langages similaires",
    ],
  ];
  for (const [english, french] of cases)
    assert.equal(translate(english, "fr"), french);
  assert.match(
    translate("Quote faster, buy smarter, improve OEE", "fr"),
    /TRS\/OEE/,
  );
});

test("system IDs, addresses and names are not machine-translated", () => {
  for (const id of [
    "outlook.rfqs",
    "erp.bom_lines",
    "qms.ncrs",
    "plc.pressbrake_3",
  ]) {
    assert.equal(translate(id, "fr"), id);
  }
  for (const name of [
    "Outlook",
    "Microsoft Dynamics",
    "Dynamics 365",
    "Teams",
    "SharePoint",
    "SOLIDWORKS",
    "Reloadly",
  ]) {
    assert.equal(translate(name, "fr"), name);
  }
  const emails = (value: string) =>
    value.match(/[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}/g)?.sort() ?? [];
  for (const [source, translated] of Object.entries(catalog)) {
    assert.deepEqual(emails(translated), emails(source), source);
  }
});

test("every graph node has an explicit French label without changing its ID", async () => {
  const {
    AGENTS,
    ENTITIES,
    RECORDS,
    SOURCES,
    FRENCH_GRAPH_LABELS,
    graphNodeLabel,
  } = await import("../../app/components/site/home/contextGraphData");
  const nodes = [...AGENTS, ...ENTITIES, ...RECORDS, ...SOURCES];
  for (const node of nodes) {
    assert.ok(FRENCH_GRAPH_LABELS[node.id], node.id);
    assert.equal(graphNodeLabel(node, "en"), node.label);
    assert.equal(graphNodeLabel(node, "fr"), FRENCH_GRAPH_LABELS[node.id]);
  }
  const outlook = RECORDS.find((node) => node.id === "outlook.rfqs")!;
  assert.equal(graphNodeLabel(outlook, "fr"), "Outlook · demandes de prix");
  assert.equal(outlook.id, "outlook.rfqs");
  assert.equal(
    graphNodeLabel(
      RECORDS.find((node) => node.id === "erp.bom_lines")!,
      "fr",
    ),
    "ERP · nomenclature de fabrication (BOM)",
  );
});
