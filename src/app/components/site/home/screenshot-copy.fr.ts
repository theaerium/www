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
  quoteTabs?: boolean;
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
export const FRENCH_QUOTE_TABS = { quote: "Devis", history: "Historique" };
const label = (
  x: number,
  y: number,
  width: number,
  height: number,
  text: string,
  extra: Partial<ScreenshotLabel> = {},
): ScreenshotLabel => ({ x, y, width, height, text, ...extra });
const dark = { background: "#390007", color: "#fff" };
const cream = { background: "#fdf8f4", color: "#390007" };
const quote = { background: "#fff9f6", color: "#390007" };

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
  "/site/home/product-job-archive.jpg": {
    height: 1663,
    labels: [
      label(664, 573, 640, 42, "Recherche par dessin", {
        ...cream,
        size: 30,
        serif: true,
        weight: 600,
      }),
      label(
        622,
        625,
        715,
        65,
        "Importez un dessin technique pour retrouver des fabrications à la géométrie similaire dans vos archives.",
        { ...cream, color: "#8c5a50", size: 22 },
      ),
      label(650, 848, 664, 37, "Cliquez pour importer un dessin", {
        ...cream,
        background: "#faf7f2",
        color: "#8c5a50",
        size: 23,
        align: "center",
      }),
      label(650, 891, 664, 27, "PNG, JPG, PDF, DWG ou DXF", {
        ...cream,
        background: "#faf7f2",
        color: "#8c5a50",
        size: 19,
        align: "center",
      }),
      label(1240, 1032, 95, 38, "Annuler", { ...cream, size: 23, weight: 600 }),
    ],
  },
  "/site/home/use-cases-quote.jpg": {
    height: 1165,
    quoteTabs: true,
    labels: [
      label(98, 94, 245, 21, "RÉCEPTION", {
        ...quote,
        color: "#b07955",
        size: 13,
      }),
      label(98, 116, 480, 39, "Estimation du devis", {
        ...quote,
        size: 28,
        serif: true,
      }),
      label(155, 282, 174, 31, "Pressuriseur de frein", {
        ...quote,
        size: 16,
        serif: true,
      }),
      label(330, 284, 105, 25, "35 % terminé", {
        ...quote,
        background: "#efded7",
        size: 13,
      }),
      label(1527, 285, 102, 29, "Exporter le devis", { ...quote, size: 13 }),
      label(1685, 285, 110, 29, "Comparer les devis", { ...quote, size: 12 }),
      label(1845, 285, 119, 29, "Nouveau devis", { ...quote, size: 13 }),
      label(98, 355, 260, 27, "Heures estimées", {
        ...quote,
        color: "#8c5a50",
        size: 13,
      }),
      label(720, 355, 260, 27, "Prix de vente estimé", {
        ...quote,
        color: "#8c5a50",
        size: 13,
      }),
      label(1343, 355, 260, 27, "Coût estimé", {
        ...quote,
        color: "#8c5a50",
        size: 13,
      }),
      label(98, 383, 230, 40, "171 h", {
        ...quote,
        size: 34,
        serif: true,
        lineHeight: 1,
      }),
      label(720, 383, 240, 40, "216 579 $ CA", {
        ...quote,
        size: 30,
        serif: true,
      }),
      label(1343, 383, 270, 40, "127 760 $ CA", {
        ...quote,
        size: 30,
        serif: true,
      }),
      label(98, 434, 258, 27, "Marge bénéficiaire = 41 %", {
        ...quote,
        size: 15,
      }),
      label(98, 468, 330, 28, "Voir le détail des coûts", {
        ...quote,
        color: "#b07955",
        size: 15,
      }),
      label(
        98,
        520,
        655,
        27,
        "Calcul pondéré à partir de 5 fabrications similaires, similarité de 71 à 93 %",
        { ...quote, size: 14 },
      ),
      label(98, 550, 135, 27, "Voir les 5 dossiers", {
        ...quote,
        color: "#b07955",
        size: 14,
      }),
      label(233, 550, 220, 27, "Voir les critères de similarité", {
        ...quote,
        color: "#b07955",
        size: 14,
      }),
      label(
        143,
        620,
        640,
        30,
        "Informations absentes du cahier des charges (11)",
        { ...quote, background: "#fdf2eb", color: "#b07955", size: 16 },
      ),
      label(1776, 620, 143, 31, "Copier pour le client", {
        ...quote,
        size: 13,
      }),
      label(
        117,
        661,
        1310,
        337,
        [
          "Nom du client. Nécessaire pour classer le devis et le comparer aux fabrications antérieures.",
          "Date du document. Permet d’identifier la révision utilisée pour le devis.",
          "Identifiant de l’équipement / de l’outillage. Relie le dossier à l’équipement et aux travaux antérieurs.",
          "Révision G-AMS. Détermine les clauses applicables.",
          "Ligne / colonne. Précise l’accès pour l’installation, les raccordements et les interférences.",
          "Temps takt. Détermine la cadence requise et le dimensionnement du mécanisme.",
          "Poids de la pièce. Détermine le dimensionnement du dispositif de levage, de l’équilibreur et de la structure.",
          "Heures d’installation. Temps de travail à estimer s’il n’est pas indiqué.",
          "Heures de formation. Prestation à chiffrer, souvent omise lorsqu’elle n’est pas précisée.",
          "Travaux requis. Précisent les intervenants et la nécessité de recourir à un sous-traitant.",
          "Dates clés. Permettent de vérifier la faisabilité des travaux.",
        ].join("\n"),
        { ...quote, background: "#fdf2eb", size: 15, lineHeight: 2 },
      ),
      label(99, 1034, 280, 27, "INFORMATIONS CLÉS", {
        ...quote,
        color: "#8c5a50",
        size: 13,
      }),
      label(98, 1075, 240, 27, "Intitulé du projet", {
        ...quote,
        color: "#8c5a50",
        size: 13,
      }),
      label(98, 1097, 340, 31, "Pressuriseur de frein", { ...quote, size: 15 }),
      label(
        1034,
        1034,
        860,
        24,
        "Sélectionnez une valeur pour afficher sa source.",
        { ...quote, color: "#8c5a50", size: 13 },
      ),
      label(1118, 1057, 790, 16, "CAHIER DES CHARGES DE L’ÉQUIPEMENT", {
        background: "#fff",
        size: 13,
        weight: 600,
      }),
    ],
  },
};
