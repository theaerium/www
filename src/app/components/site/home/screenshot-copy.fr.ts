/** French presentation labels over the marketing screenshots. Source/schema IDs stay intact.
 * Coordinates use the original image pixels; the SVG layer scales with the screenshot.
 */
export type ScreenshotLabel = {
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  size?: number;
  background?: string;
  color?: string;
  weight?: number;
  serif?: boolean;
  lineHeight?: number;
  align?: "left" | "center" | "right";
};
type Copy = {
  height: number;
  labels: ScreenshotLabel[];
  mosaic?: "sources" | "graph" | "search";
  width?: number;
};
export const FRENCH_MOSAIC_TABS = [
  "Sources",
  "Données",
  "Graphe",
  "Recherche",
  "Vues",
  "Secrets",
  "Utilisateurs",
  "Paramètres",
];
export const FRENCH_ADD_SOURCE = "Ajouter une source";
const label = (
  x: number,
  y: number,
  width: number,
  height: number,
  text: string,
  extra: Partial<ScreenshotLabel> = {},
): ScreenshotLabel => ({ x, y, width, height, text, ...extra });
const dark = { background: "#390007", color: "#fff" };
const heading = { color: "#111", size: 29 };
const metric = { color: "#545454", size: 13 };
const smallHeading = { color: "#171717", size: 19, weight: 500 };
const side = { ...smallHeading, background: "#f3f3f3" };
const sheet = { ...metric, background: "#fdf8f4", color: "#653e36", size: 11 };

export const FRENCH_SCREENSHOT_COPY: Record<string, Copy> = {
  "/site/home/product-sources.jpg": {
    height: 1667,
    mosaic: "sources",
    labels: [
      label(
        164,
        283,
        880,
        41,
        "7 sources   ·   3 532 entités   ·   8 579 relations   ·   Mis à jour à l’instant",
        { size: 22 },
      ),
      label(1648, 282, 90, 34, "Mosaïque", {
        ...dark,
        size: 18,
        align: "center",
      }),
      label(1780, 282, 52, 34, "Liste", {
        background: "#fff",
        size: 20,
        align: "center",
      }),
      label(
        204,
        707,
        490,
        67,
        "Lignes issues de 4 flux · alimente Alarm, Equipment, INSTALLED_AT +2",
        { ...dark, size: 21 },
      ),
      label(204, 775, 490, 38, "Base de données · opérationnelle", {
        ...dark,
        size: 19,
      }),
      label(
        758,
        707,
        495,
        67,
        "Lignes issues de 4 flux · alimente CONSUMED, Customer, PERFORMED_BY +5",
        { ...dark, size: 21 },
      ),
      label(758, 775, 495, 38, "API REST · opérationnelle", {
        ...dark,
        size: 19,
      }),
      label(1315, 738, 495, 40, "Vecteurs issus d’un modèle dans Pinecone", {
        ...dark,
        size: 21,
      }),
      label(1315, 778, 495, 34, "Envoi · opérationnel", { ...dark, size: 19 }),
      label(
        204,
        1182,
        495,
        66,
        "Lignes issues de 7 flux · alimente COVERS, Customer, EquipmentModel +8",
        { ...dark, size: 21 },
      ),
      label(204, 1248, 495, 32, "Base de données · opérationnelle", {
        ...dark,
        size: 19,
      }),
      label(758, 1006, 495, 39, "Lignes issues d’un flux", {
        ...dark,
        size: 21,
      }),
      label(1315, 1006, 495, 39, "Lignes issues de 4 flux", {
        ...dark,
        size: 21,
      }),
      label(758, 1243, 495, 39, "Lignes issues d’un flux", {
        ...dark,
        size: 21,
      }),
      label(1315, 1243, 495, 39, "Entités du graphe", { ...dark, size: 21 }),
      label(204, 1478, 490, 45, "Relations entre les entités", {
        ...dark,
        size: 21,
      }),
      label(799, 1443, 155, 36, "2 025 entités", { ...dark, size: 19 }),
      label(1091, 1443, 155, 36, "13 entités", { ...dark, size: 19 }),
      label(1378, 1443, 155, 36, "7 entités", { ...dark, size: 19 }),
      label(1654, 1443, 155, 36, "98 entités", { ...dark, size: 19 }),
      label(758, 590, 360, 111, "3 003", { ...dark, size: 98, lineHeight: 1 }),
      label(1315, 1158, 350, 77, "3 532", { ...dark, size: 66, lineHeight: 1 }),
      label(204, 1381, 340, 90, "8 579", { ...dark, size: 66 }),
    ],
  },
  "/site/home/product-graph.jpg": {
    height: 1663,
    mosaic: "graph",
    labels: [
      label(72, 231, 205, 34, "Sources + modèle", {
        background: "#500c17",
        color: "#fff",
        size: 24,
        align: "center",
      }),
      label(302, 231, 142, 34, "Modèle seul", {
        background: "#fff",
        size: 23,
        align: "center",
      }),
      label(472, 231, 660, 34, "13 types d’objets · 18 relations", {
        size: 23,
      }),
      label(1428, 1562, 130, 33, "alimente", { background: "#fff", size: 20 }),
      label(1617, 1562, 130, 33, "vecteurs de", {
        background: "#fff",
        size: 20,
      }),
      label(1818, 1562, 120, 33, "relation", { background: "#fff", size: 20 }),
    ],
  },
  "/site/home/product-search.jpg": {
    height: 1663,
    mosaic: "search",
    labels: [
      label(65, 384, 55, 39, "Tout", {
        background: "#fff",
        size: 22,
        align: "center",
      }),
      label(154, 384, 130, 39, "Alarm 50+", {
        background: "#500c17",
        color: "#fff",
        size: 24,
      }),
      label(1650, 384, 260, 39, "50+ résultats · 29 ms", { size: 21 }),
      label(54, 458, 400, 34, "539 correspondances", { size: 24 }),
      label(54, 528, 400, 36, "Gravité", { size: 24 }),
      label(103, 580, 240, 36, "Moyenne", { size: 24 }),
      label(54, 654, 310, 39, "Code d’alarme", { size: 24 }),
      label(432, 654, 71, 39, "Effacer", { size: 20 }),
      label(54, 1172, 400, 34, "Date de déclenchement", { size: 23 }),
      label(54, 1305, 400, 35, "Durée (s)", { size: 23 }),
      ...[0, 1, 2, 3, 4, 5, 6].flatMap((index) => {
        const y = 526 + index * 167;
        const id = [
          "AL-000001",
          "AL-000002",
          "AL-000004",
          "AL-000005",
          "AL-000014",
          "AL-000019",
          "AL-000021",
        ][index];
        const background = index === 1 ? "#f3f3f3" : "#fff";
        return [
          label(
            568,
            y,
            960,
            35,
            `${id} E-205 Blocage d’une pièce détecté · gravité moyenne`,
            { background, size: 22 },
          ),
          label(1205, y + 42, 200, 34, "Blocage détecté", {
            background,
            size: 19,
          }),
        ];
      }),
    ],
  },
  "/site/home/product-job-history.jpg": {
    width: 1140, height: 947,
    labels: [
      label(92, 129, 300, 21, "ESPACE DE VENTE", sheet),
      label(92, 150, 495, 35, "Historique des travaux", { ...sheet, size: 24, serif: true, color: "#390007" }),
      label(92, 224, 480, 31, "Les travaux derrière le prix", { ...sheet, size: 21, serif: true, color: "#390007" }),
      label(92, 255, 699, 22, "Travaux terminés, projets en cours et soumissions perdues. Recherche par texte, critères ou plan.", { ...sheet, size: 12 }),
      label(852, 241, 245, 29, "Rechercher un projet, produit ou matériau", { ...sheet, size: 12 }),
      ...[96, 610].flatMap(x => [442, 768].flatMap(y => [
        label(x + 13, y, 156, 19, "Heures prévues / unité", sheet),
        label(x + 170, y, 156, 19, "Heures réelles / unité", sheet),
        label(x + 330, y, 140, 19, "Marge réalisée", sheet),
      ])),
    ],
  },
  "/site/home/use-cases-quote-review.jpg": {
    width: 1410, height: 824,
    labels: [
      label(323, 178, 540, 43, "Révision du devis", heading),
      ...["Prix client, taxes comprises", "Coût estimé", "Marge brute", "Livraison prévue"].map((text, i) =>
        label(341 + i * 260, 277, 218, 22, text, metric)),
      label(323, 428, 500, 31, "Sommaire commercial", smallHeading),
      label(323, 461, 420, 25, "USD · valide 30 jours à compter de la date d’émission", metric),
      ...["Matériel et fournitures", "Ingénierie, installation et services", "Imprévus (7,5 %)", "Sous-total", "Taxes (0 %)", "Total"].map((text, i) =>
        label(335, 551 + 44.5 * i, 381, 27, text, { size: 13, background: "#fff", color: "#111" })),
    ],
  },
  "/site/home/use-cases-delivery.jpg": {
    width: 1280, height: 748,
    labels: [
      label(315, 116, 418, 42, "Livraison d’acier retardée de 9 jours", { ...heading, size: 24 }),
      ...["Date initiale", "Date révisée", "Stock non attribué"].map((text, i) =>
        label(330 + i * 187, 210, 170, 21, text, metric)),
      label(318, 340, 536, 29, "Commandes et clients concernés", smallHeading),
      label(318, 370, 563, 24, "Une commande sera en retard si la nouvelle date est acceptée.", metric),
      label(318, 684, 530, 30, "Solutions de rattrapage", smallHeading),
      label(934, 117, 329, 30, "Fractionner la livraison", { ...smallHeading, size: 21 }),
      label(934, 148, 330, 44, "180 $ de plus pour respecter les deux engagements de livraison", { ...metric, size: 14 }),
      label(933, 198, 310, 31, "Approvisionnement", { ...smallHeading, size: 15 }),
    ],
  },
  "/site/home/use-cases-capacity.jpg": {
    width: 1410, height: 824,
    labels: [
      label(36, 115, 531, 42, "Capacité de production", heading),
      label(36, 157, 840, 28, "Comparez les heures disponibles, les travaux prévus et la charge des équipes par usine.", { ...metric, size: 14 }),
      ...["Heures qualifiées disponibles", "Heures réservées", "Solde", "Utilisation"].map((text, i) =>
        label(55 + i * 257, 278, 233, 22, text, metric)),
      label(1118, 108, 275, 36, "Contraintes de planification", side),
      ...["Matières disponibles", "Compétences requises", "Capacité partagée", "Postes de travail", "Calendrier de l’usine"].map((text, i) =>
        label(1118, 178 + i * 105, 273, 25, text, { ...side, size: 14, weight: 600 })),
    ],
  },
};
