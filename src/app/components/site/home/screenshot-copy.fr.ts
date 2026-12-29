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
  lineHeight?: number;
  align?: "left" | "center" | "right";
};
type Copy = {
  width: number;
  height: number;
  labels: ScreenshotLabel[];
};
const label = (
  x: number,
  y: number,
  width: number,
  height: number,
  text: string,
  extra: Partial<ScreenshotLabel> = {},
): ScreenshotLabel => ({ x, y, width, height, text, ...extra });
const active = { background: "#5b0e15", color: "#fff", align: "center" } as const;
const muted = { color: "#5a5a5a", size: 24 };
const tile = { background: "#390007", color: "#fff", size: 21 };
const badge = { ...muted, size: 20, background: "#f3f3f3", align: "center" } as const;
const heading = { color: "#111", size: 29 };
const metric = { color: "#545454", size: 13 };
const smallHeading = { color: "#171717", size: 19, weight: 500 };
const side = { ...smallHeading, background: "#f3f3f3" };

// Graph, Search, and Engines share a toolbar, with small offsets from the crop.
// Keep each tab's original border, icon, and selected state.
const mosaicTabs = [
  [64, 162, "Sources"],
  [240, 142, "Données"],
  [392, 140, "Graphe"],
  [552, 152, "Recherche"],
  [712, 136, "Demander"],
  [859, 130, "Vues"],
  [1016, 160, "Moteurs"],
  [1200, 160, "Secrets"],
  [1367, 166, "Utilisateurs"],
  [1540, 160, "Partage"],
  [1705, 202, "Paramètres"],
] as const;

function mosaicHeader(selected: typeof mosaicTabs[number][2], dx: number, dy = 0) {
  return [
    ...mosaicTabs.map(([x, width, text]) => label(x + dx, 115 + dy, width, 56, text, {
      background: selected === text ? "#fafafa" : "#efefef",
      color: selected === text ? "#191919" : "#626262",
      size: 27, align: "center",
    })),
    label(2602 + dx, 20 + dy, 176, 50, "Ajouter une source", { ...active, size: 20 }),
  ];
}

const engines = [
  [917, "Classe les équipements selon leur risque de panne à court terme à partir de leur état, des alarmes récentes et des travaux en cours. Signale les risques moyens ou élevés pour chaque équipement."],
  [846, "Signale les pièces qui risquent de retarder les réparations en raison de longs délais et d’un fournisseur unique ou inconnu. Indique combien de machines en ont eu besoin récemment."],
  [887, "Repère les interventions correctives répétées sur une même machine et leur coût en main-d’œuvre. Chaque signalement est lié à l’équipement et se ferme lorsque les pannes cessent."],
] as const;

export const FRENCH_SCREENSHOT_COPY: Record<string, Copy | { src: string }> = {
  "/site/home/product-sources.jpg": {
    width: 2000, height: 1667,
    labels: [
      // This capture uses the compact toolbar.
      ...([
        [188, 101, "Données"], [290, 115, "Graphe"], [406, 144, "Recherche"],
        [550, 121, "Vues"], [671, 124, "Secrets"], [796, 130, "Utilisateurs"],
        [928, 147, "Paramètres"],
      ] as const).map(([x, width, text]) => label(x, 99, width, 42, text, {
        background: "#efefef", color: "#626262", size: 22, align: "center",
      })),
      label(1695, 27, 139, 35, "Ajouter une source", { ...tile, size: 15, align: "center" }),
      label(164, 283, 880, 41, "7 sources   ·   3 532 entités   ·   8 579 relations   ·   Mis à jour à l’instant", { ...muted, size: 22 }),
      label(1648, 282, 90, 34, "Mosaïque", { ...tile, size: 18, align: "center" }),
      label(1780, 282, 52, 34, "Liste", { ...muted, background: "#fff", size: 20, align: "center" }),
      label(204, 707, 490, 67, "Lignes issues de 4 flux · données pour Alarm, Equipment, INSTALLED_AT +2", tile),
      label(204, 775, 490, 38, "Base de données · opérationnelle", { ...tile, size: 19 }),
      label(758, 707, 495, 67, "Lignes issues de 4 flux · données pour CONSUMED, Customer, PERFORMED_BY +5", tile),
      label(758, 775, 495, 38, "API REST · opérationnelle", { ...tile, size: 19 }),
      label(1315, 738, 495, 40, "Vecteurs issus d’un modèle dans Pinecone", tile),
      label(1315, 778, 495, 34, "Envoi · opérationnel", { ...tile, size: 19 }),
      label(204, 1182, 495, 66, "Lignes issues de 7 flux · données pour COVERS, Customer, EquipmentModel +8", tile),
      label(204, 1248, 495, 32, "Base de données · opérationnelle", { ...tile, size: 19 }),
      label(758, 1006, 495, 39, "Lignes issues d’un flux", tile),
      label(1315, 1006, 495, 39, "Lignes issues de 4 flux", tile),
      label(758, 1243, 495, 39, "Lignes issues d’un flux", tile),
      label(1315, 1243, 495, 39, "Entités du graphe", tile),
      label(204, 1478, 490, 45, "Relations entre les entités", tile),
      label(799, 1443, 155, 36, "2 025 entités", { ...tile, size: 19 }),
      label(1091, 1443, 155, 36, "13 entités", { ...tile, size: 19 }),
      label(1378, 1443, 155, 36, "7 entités", { ...tile, size: 19 }),
      label(1654, 1443, 155, 36, "98 entités", { ...tile, size: 19 }),
      label(758, 590, 360, 111, "3 003", { ...tile, size: 98, lineHeight: 1 }),
      label(1315, 1158, 350, 77, "3 532", { ...tile, size: 66, lineHeight: 1 }),
      label(204, 1381, 340, 90, "8 579", { ...tile, size: 66 }),
    ],
  },
  "/site/home/product-graph.png": {
    width: 3010, height: 1740,
    labels: [
      ...mosaicHeader("Graphe", 4),
      label(64, 229, 226, 42, "Sources + modèle", { ...active, size: 24 }),
      label(300, 227, 165, 46, "Modèle seul", { ...muted, background: "#fff", align: "center" }),
      label(490, 228, 460, 45, "16 types d’objets · 21 relations", muted),
      label(2410, 1657, 120, 46, "alimente", { ...muted, background: "#fffefe", size: 21 }),
      label(2596, 1657, 138, 46, "vecteurs de", { ...muted, background: "#fffefe", size: 21 }),
      label(2796, 1657, 136, 46, "relation", { ...muted, background: "#fffefe", size: 21 }),
    ],
  },
  "/site/home/product-search.png": {
    width: 3002, height: 1670,
    labels: [
      ...mosaicHeader("Recherche", 8, 2),
      label(402, 390, 62, 43, "Tout", { ...muted, background: "#fff", align: "center" }),
      label(486, 390, 154, 43, "Alarme 50+", { ...active, size: 24 }),
      label(2300, 389, 310, 46, "50+ résultats · 16 ms", { ...muted, align: "right", size: 22 }),
      label(395, 463, 430, 43, "539 correspondances", muted),
      label(395, 537, 370, 43, "Gravité", muted),
      label(445, 588, 290, 43, "Moyenne", muted),
      label(395, 667, 325, 43, "Code d’alarme", muted),
      label(760, 667, 90, 43, "Effacer", { ...muted, color: "#5b0e15", align: "right", size: 22 }),
      label(395, 1199, 420, 43, "Date de déclenchement", muted),
      label(395, 1335, 390, 43, "Durée (s)", muted),
      ...["000001", "000002", "000004", "000005", "000014", "000019", "000021"].flatMap((id, i) => {
        const y = 536 + i * 171;
        return [
          label(923, y, 890, 41, "AL-" + id + " E-205 Blocage détecté · gravité moyenne", { ...muted, background: "#fff" }),
          label(1586, y + 46, 205, 37, "Blocage détecté", { color: "#333", background: "#fff", size: 21 }),
        ];
      }),
    ],
  },
  "/site/home/product-engines.png": {
    width: 2990, height: 1718,
    labels: [
      ...mosaicHeader("Moteurs", 4, -2),
      label(540, 246, 390, 74, "Moteurs", { color: "#191919", weight: 600, size: 52 }),
      label(540, 326, 1920, 48, "Les moteurs lisent l’ontologie et y inscrivent leurs résultats. Vous pouvez examiner, publier ou annuler les changements de chaque exécution.", { ...muted, size: 27 }),
      ...engines.flatMap(([x, description], i) => {
        const y = 450 + 238 * i;
        return [
          label(x, y, 274, 41, "Installé · Mosaic · v1.0.0", badge),
          label(591, y + 48, 1388, 82, description, { ...muted, lineHeight: 1.5 }),
          label(591, y + 134, 1200, 43, "Exécution après projection · publication automatique", { ...muted, size: 22 }),
          label(2005, y + 10, 153, 37, "Rien de neuf", badge),
          label(2160, y + 9, 114, 39, "Il y a 6 min", { ...muted, size: 20, align: "center" }),
          label(2338, y + 5, 114, 47, "Exécuter", { ...muted, background: "#fff", color: "#333", align: "center", size: 21 }),
        ];
      }),
      label(595, 1139, 380, 43, "Exécution", muted),
      label(1278, 1139, 240, 43, "État", muted),
      label(1680, 1139, 240, 43, "Début", muted),
      label(1958, 1139, 260, 43, "Déclencheur", muted),
      label(2300, 1139, 140, 43, "Lignes", { ...muted, align: "right" }),
      ...["6 min", "21 min", "36 min", "51 min", "1 h", "1 h", "1 h", "1 h"].flatMap((time, i) => [
        label(1277, 1201 + 66 * i, 153, 37, "Rien de neuf", badge),
        label(1676, 1198 + 66 * i, 201, 43, "Il y a " + time, muted),
      ]),
    ],
  },
  "/site/home/product-job-history.jpg": { src: "/site/home/product-job-history-fr.jpg" },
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
