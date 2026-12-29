# Website translations

English is the default. The globe in `SiteNav` offers English and Français on
hover, click, or keyboard interaction. The choice persists in local storage
and synchronizes across tabs.

`LanguageProvider` wraps the app. Client components use `useLanguage().t()`;
server-rendered text uses `TranslatedText` so pages can retain their metadata,
filesystem access, and server rendering. `LocalizedElement` translates native
HTML attributes on server-rendered elements without adding DOM wrappers.
`SplitWords` and `RollLabel` translate before applying their text animations.
Markdown translates text nodes while retaining links and formatting.

The base catalog `fr.json` was generated locally, then reviewed and revised
for natural French and manufacturing terminology. `fr-overrides.json` contains
curated copy and takes precedence. Implementation details (CSS, file paths and
system IDs) are excluded from prose translation. Add new English source strings and French copy to the override
catalog; use whole sentences where possible. Numbered `{0}` placeholders
preserve interpolated values. Emails, URLs and product brands stay intact.

Run `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
The tests check fallback behavior, interpolation, catalog integrity and JSX
coverage. No translation service or model is called at runtime.

The third-party booking calendar keeps its own language settings. The homepage
job archive uses separate English and French screenshots. The four Mosaic views
and three use case captures use French labels that scale with their screenshots
and preserve record IDs. Both approaches use `screenshot-copy.fr.ts` and restore the English
presentation when English is selected. Dates, name-list separators, calculator
numbers and browser titles also follow the selected language.

Coverage tests check page-data fields, badges, statistics, display strings and
Markdown text against complete catalog entries. Generic conjunction matching is
excluded so an unknown sentence cannot become a mixture of English and French.

## Manufacturing terminology

Prefer these terms consistently; translate the meaning in its manufacturing
context rather than replacing words in isolation.

| English | French used on the site |
| --- | --- |
| RFQ | demande de prix |
| quote | devis |
| PO | bon de commande |
| BOM | nomenclature de fabrication (BOM) |
| SKU | référence article |
| job / work order (production) | ordre de fabrication |
| historical job record | dossier de fabrication antérieur |
| job scheduling / re-sequencing | ordonnancement / réordonnancement |
| routing | gamme de fabrication |
| supplier lead time | délai d’approvisionnement / délai fournisseur |
| reorder point | seuil de réapprovisionnement |
| replenishment | réapprovisionnement |
| stockout | rupture de stock |
| carrying costs | coûts de possession des stocks |
| scrap | rebuts |
| feedstock | matière première |
| should-cost | coût théorique estimé |
| landed cost | coût rendu (transport, douane et frais inclus) |
| tail spend | achats dispersés (tail spend) |
| press brake | presse plieuse |
| PLC | automate programmable |
| NCR | rapport de non-conformité |
| OEE | taux de rendement synthétique (TRS/OEE) |
| S&OP | plan industriel et commercial (S&OP) |

Terminology references: OQLF [demande de prix](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/17019293/demande-de-prix)
and [nomenclature](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8381192/nomenclature).

Graph labels are explicit in `contextGraphData.ts`, separate from stable node
IDs. For example, `outlook.rfqs` displays as “Outlook · demandes de prix”.
Never translate Outlook, Teams, Dynamics, SharePoint, SOLIDWORKS or other
product names as ordinary words. Regression tests cover every graph node,
key manufacturing terms, addresses, identifiers and interpolation values.
