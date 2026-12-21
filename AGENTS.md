# Website publishing

The canonical origin is https://aeriumhq.com. Keep one public sitemap at `/sitemap.xml` and one crawler policy at `/robots.txt`. Keep the Search Console verification file in `public`.

## When changing pages, content, or navigation

- Add a crawlable link from an existing page. Use the final URL in navigation, update English and French labels together, and preserve homepage anchor behavior. Give moved pages a permanent redirect in `next.config.ts` and update old internal links.
- Public marketing pages inherit a self-referencing canonical from the root layout. Keep one canonical per page. Exclude redirects, drafts, private roles, unlisted pages, API endpoints, and access-controlled content. Preserve noindex metadata and server-side access controls. Crawler rules alone cannot secure content.
- Run `npm run dev` or `npm run build` to discover App Router pages, published news, and listed roles. Restart development after changing routes. Never hand-edit `src/generated/sitemap-pages.json`. For a new dynamic collection, enumerate its public records in `scripts/prepare-sitemap.ts` and extend the checks for coverage and privacy.
- The build uses Git history for page, content, and page-specific dependency dates. Include new sources of substantive copy in discovery. The initial date snapshot and build cache work only for identical source bytes. Leave unknown dates out. Never stamp every URL with the build time.
- Review `src/app/robots.ts` when adding endpoints or changing crawler access. Allow public pages and rendering assets, keep API directories disallowed, and keep the absolute sitemap URL. Avoid priority and change frequency tags.

## Research

The separate research repository deploys to Railway. Keep the two external rewrites for `/research` and its children, the upstream `/zone/research` prefix, and full page navigation across apps. Never use the redirecting legacy domain for public links. The sitemap reads only public report dates and slugs from the research feed. Refreshes are request-driven with a five-minute revalidation interval. Keep the previous complete sitemap if regeneration fails.

## Verification

Start the real research app on port 3001. Set `RESEARCH_ORIGIN=http://127.0.0.1:3001` for the local marketing build and server. Run `npm test`, `npm run build`, and `npm start`. In another terminal run `npm run test:indexing` against localhost port 3000 or set `TEST_SITE` to the local URL. The build compares generated XML and robots.txt with rendered pages, redirects, canonical tags, and links. Test affected pages end to end on localhost in the in-app browser, including both languages for text changes. Use real local backends and APIs. Never use mock APIs.

Use Oxford commas. Avoid tool names and agent identifiers in repository and branch names. Omit automated co-author attribution from commits. Do not label examples as demos or illustrative content.
