# RAM Logistics migration assessment

18 November 2026 · Assessment of the supplied source archive, local preview, and domain DNS

## Source and build

The archive is a React 19 and TypeScript project using TanStack Start and file-based TanStack Router, Vite 8, Tailwind CSS 4, and a Bun lockfile. The five routes are `/`, `/about`, `/services`, `/why-choose-us`, and `/contact`. `src/components/site` holds the navigation, footer, page sections, and business content. `src/components/ui` contains reusable shadcn/Radix components. `src/assets` contains imported photos, and `public` contains the favicon and robots file. The extracted directory lacks Git history and is a snapshot. The latest published Lovable version has yet to be compared against that snapshot.

`vite.config.ts` uses a Lovable wrapper that configures TanStack Start, React, Tailwind, TypeScript paths and deduplication, development tooling and error hooks, environment-variable exposure, and Nitro. Its default production target is a Cloudflare Worker bundle. `src/start.ts` and `src/server.ts` configure TanStack request middleware, error handling, and page rendering. The source archive has no Pages deployment configuration or CI workflow. The Vitest suite has one homepage route-matching test.

| Dependency or configuration | Role and disposition |
| --- | --- |
| React, React DOM, TypeScript, Vite, TanStack Start and Router, Tailwind, and `tw-animate-css` | Retain the framework, styling, generated route workflow, and page-level HTML metadata. |
| TanStack Query, Zod, Lucide, Sonner and UI libraries | Retain the root provider, form validation and components. Most Radix packages and several utility packages support components outside the five route import trees. Keep those components and dependencies during migration. |
| `@lovable.dev/vite-tanstack-config` | Replace after wiring the underlying Vite plugins and verifying development, rendering and builds. Evaluate whether Nitro is needed for the build or local preview. |
| Lovable browser error hooks, `.lovable/project.json`, Lovable-managed instructions, and `bunfig.toml` package exceptions | The hooks report to optional editor globals. Retire the editor integration and export settings while preserving the visible error boundary and general package install protections. |
| `ram-logistics-logo.png.asset.json` | Header and footer load a Lovable-specific image URL from this manifest. The ZIP has the manifest but omits the 1130 × 470 PNG. Obtain the original PNG from the existing project or published site, then bundle it locally. The Mac preview currently uses a text wordmark. |
| Bun, ESLint, Prettier, and Vitest | Retain the lockfile and tooling. Add an explicit environment-file ignore policy and an `.env.example` documenting the absence of required app variables. |

## Backend, configuration and integrations

No application server functions, API routes, database client, schema, authentication flow, secrets, or environment files were found in the export. References to Supabase and Lovable Cloud appear in template comments. The export does not establish what is enabled in the Lovable workspace. The site has no observed dependency on those services, so the proposed migration needs no backend migration or new database.

The Contact route validates enquiries in the browser with Zod and opens a prefilled `wa.me` link with the visitor's details. The visitor sends the message in WhatsApp. The site itself does not submit to an API, store enquiries, or send email. Preserve the phone and WhatsApp destination, Google Maps embed, Inter and Montserrat from Google Fonts, and route metadata. Test the service selection passed from Services to Contact, including a direct URL with the query parameter. Confirm the business recipient before sending any test message.

## Proposed independent deployment

Keep the existing TanStack Start routes and prerender all five pages at build time. Publish the generated HTML and assets from `dist/client` in a Git-connected Cloudflare Pages project. Select `main` as the production branch and enable branch previews. The README records the verified build commands. Test direct routes, query parameters, error pages, per-page metadata, and client interactivity before DNS cutover. Cloudflare Pages serves matching static files, with SPA fallback when a top-level `404.html` is absent. Test the intended 404 behavior explicitly. [TanStack prerendering](https://tanstack.com/start/latest/docs/framework/react/guide/static-prerendering) · [Cloudflare serving behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/) · [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)

The local Tailscale preview returned HTTP 200 on all five routes during this assessment. Each route's linked local assets were present. This establishes a baseline for the local export, including its temporary wordmark. Production validation will compare desktop and mobile layouts, navigation and direct links, assets and fonts, form validation and WhatsApp intent, the Maps embed, browser errors, branch preview behavior, build logs, and the final HTTPS URL.

## Independent local validation

A fresh, isolated install passed the frozen-lockfile install, type check, existing route test, and production build. The build prerendered five pages. Development and production preview each returned HTTP 200 for all five routes. The HTML headings matched the existing local preview, and the local TanStack production preview returned HTTP 404 for an unknown route.

The static output rendered all five direct routes in Chromium at 1440 and 390 pixel viewport widths. A direct Contact link with a service query initially lost its default selection after prerendering. The migrated Contact page now reads that selection on the client. Browser checks passed for direct links with a service query, selecting a service via the Services page, invalid-form feedback, and constructing the WhatsApp URL with test data. The WhatsApp action was mocked and the Maps and Fonts requests were blocked during this browser check. The original logo, live third-party resources, visual comparison with the current Lovable deployment, Cloudflare behavior, and final DNS and HTTPS remain production validation items.

## `ramlogistic.com` and Google Workspace

Verisign's `.com` registry identifies Squarespace Domains II LLC as the registrar and lists `clientHold`. Google and Cloudflare recursive resolvers returned `NXDOMAIN` for the domain. The hold prevents normal DNS resolution, including mail delivery lookups. Ask the domain owner to resolve the hold with Squarespace. The public DNS results cannot establish whether messages are currently being sent or received. [Registry record](https://rdap.verisign.com/com/v1/domain/ramlogistic.com) · [Squarespace domain suspension guide](https://support.squarespace.com/hc/en-us/articles/218907017-Fix-domain-suspensions-and-verification-issues)

Direct queries to the registrar-listed Squarespace nameservers returned an MX record for `smtp.google.com`, a Google SPF record and a TXT record at `google._domainkey`. No TXT record was returned for `_dmarc.ramlogistic.com`. Snapshot the complete Squarespace DNS zone and confirm its mail settings in Google Workspace before cutover. At that point, establish a sending and receiving baseline using an authorised company mailbox and compare DNS and mail behavior after the cutover.

For launch, attach `www.ramlogistic.com` in Cloudflare Pages first. After the hold clears, replace the existing `www` CNAME target, `ext-sq.squarespace.com.`, with the exact `pages.dev` target the Pages project provides. Keep Squarespace authoritative and preserve the Google Workspace configuration. The root domain has existing Squarespace A records. Assess an HTTPS root-to-`www` redirect separately with the root website's owner so that the first cutover only changes `www`. Cloudflare Pages supports an externally managed `www` CNAME. Attaching the root directly to Pages would require Cloudflare nameservers. [Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Squarespace DNS records](https://support.squarespace.com/hc/en-us/articles/31119879125645-DNS-records-for-web-hosting)

For rollback, record the previous `www` CNAME before changing it. Restore that record for a hostname cutover issue. For a site regression after launch, use Pages to roll back to a verified successful production deployment and revert the source change in Git. Preview builds are not valid Pages rollback targets. [Cloudflare Pages rollbacks](https://developers.cloudflare.com/pages/configuration/rollbacks/)
