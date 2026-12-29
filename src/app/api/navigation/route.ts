import { columns, desktopActionLabel, tabs } from "../../components/site/navigation";
import { translate } from "@/lib/i18n/translate";

// Research needs only the public destinations and their presentation copy.
// Generate the feed with the site so each deployment publishes a matching menu.
export const dynamic = "force-static";

export function GET() {
  const labels = new Set([desktopActionLabel]);
  for (const tab of tabs) {
    labels.add(tab.title);
    if (!("columns" in tab)) continue;
    labels.add(tab.featured.label).add(tab.featured.caption);
    for (const column of tab.columns) {
      labels.add(column.label);
      for (const link of column.links) {
        labels.add(link.title);
        if (link.desc) labels.add(link.desc);
      }
    }
  }
  for (const column of columns) {
    labels.add(column.title);
    for (const link of column.links) labels.add(link.label);
  }
  const fr = Object.fromEntries([...labels].map(text => [text, translate(text, "fr")]));
  return Response.json({ version: 1, tabs, desktopActionLabel, footer: columns, fr }, {
    headers: { "X-Robots-Tag": "noindex" },
  });
}
