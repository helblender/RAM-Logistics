# RAM Logistics

The site uses React, TypeScript, TanStack Start, Vite, Tailwind CSS, and Bun. Edit it in VS Code or Cursor. Page content lives in `src/routes` and shared navigation, footer, and service data live in `src/components/site`.

## Local development

Install Node.js 22 using the version in `.node-version` and install Bun. Run the following commands from the repository root.

```sh
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

Open the localhost URL printed by Vite. TanStack Start regenerates `src/routeTree.gen.ts` from the files in `src/routes`.

```sh
bun run typecheck
bun run test
bun run build
bun run preview
```

The production build writes HTML for `/`, `/about`, `/services`, `/why-choose-us`, and `/contact` to `dist/client` along with the browser assets. TanStack Start uses the server build in `dist/server` for local rendering and build-time prerendering. Pages deploys `dist/client`.

The website requires no app environment variables. `.env.example` records that contract. The Google Maps and Fonts integrations run in the browser and require no API key for this implementation. The quote form validates input with Zod and opens WhatsApp, where the visitor sends the message. The destination and public business details live in `src/components/site/data.ts`.

The archive shipped without the original logo PNG. Place the original file at `src/assets/ram-logistics-logo.png` and rebuild to enable the original image in the header and footer. The current fallback is the Mac preview's text wordmark. Review [the migration assessment](MIGRATION-ASSESSMENT.md) for the dependency inventory and the starting DNS state.

## Cloudflare Pages deployment

1. Connect the GitHub repository in **Workers & Pages → Create application → Pages → Connect to Git**. Set the production branch to `main`. Keep development branch previews enabled and configure the repository as the build root. [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/) · [Preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
2. In the production and preview build settings, set `SKIP_DEPENDENCY_INSTALL` to `1`. Use `bun install --frozen-lockfile --ignore-scripts && bun run typecheck && bun run test && bun run build` as the build command and `dist/client` as the output directory. The build settings need no application secrets. [Cloudflare build image](https://developers.cloudflare.com/pages/configuration/build-image/)
3. Check the build logs and test the `pages.dev` production and development preview URLs before adding the custom hostname. Test all five routes as direct URLs and through the navigation. Check unknown URLs, desktop and mobile layouts, browser errors, assets and embeds, and contact preselection. Verify the WhatsApp destination and message with test data before sending anything.

### Custom domain and email

The launch hostname is `www.ramlogistic.com`. Keep the Squarespace nameservers and maintain Google Workspace in the existing zone.

1. Confirm that Squarespace has cleared the registry hold, public DNS resolves, and mail sends and receives. Capture the existing DNS zone and especially the existing `www` record and mail records. If DMARC is absent, record that separately from the website change.
2. In Cloudflare Pages, add `www.ramlogistic.com` under **Custom domains**. In Squarespace DNS, update the existing `www` CNAME to the exact `pages.dev` target provided by Cloudflare. Wait for the Pages domain to show **Active** and verify HTTPS on `www`. Check root-domain behavior separately before adding a redirect. [Cloudflare external-DNS setup](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Squarespace DNS editing](https://support.squarespace.com/hc/en-us/articles/31119879125645-DNS-records-for-web-hosting)
3. Check the public nameservers and MX, SPF, DKIM and DMARC record state against the baseline. Have an authorised mailbox owner repeat the send and receive checks after cutover.

### Rollback

For a site regression, select a previously verified production deployment in **Pages → Deployments → Rollback to this deployment**, then revert the equivalent change on `main`. For a hostname cutover issue, restore the saved `www` CNAME in Squarespace and confirm it has propagated. [Cloudflare Pages rollbacks](https://developers.cloudflare.com/pages/configuration/rollbacks/)
