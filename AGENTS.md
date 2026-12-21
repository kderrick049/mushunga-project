<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Backend
- Use Lovable Cloud and generated clients for persistent data and authentication; keep the public website accessible.
- CMS server functions in src/lib/cms.functions.ts enforce administrator roles with the caller’s client before each private read or write; the public admin shell never embeds private data.
- Published articles and projects load from Cloud; preserve existing article addresses when editing to keep old links working.
- Website images use the private website-photos bucket with administrator-only writes and temporary viewing links, respecting workspace public-bucket restrictions.
- Keep auth events in TeamSession and clear protected query caches before signing out to prevent private data from surviving account changes.
- Enquiries persist before owner notifications; email failures never discard saved messages.

## Administrator approval
- Access requests live in admin_access_requests and are handled by src/lib/access.functions.ts; the requester can never read the stored code hash, so request rows are written with the privileged client only after the caller is verified.

## Site facts and old links
- Charity details, prices, the donation link and motto live in src/lib/site-info.ts; pages import them so a board change is made once.
- src/routes/$.tsx sends unmatched paths through src/lib/old-links.ts with 301 redirects; add old-site addresses there, never as separate route files.
- Photos are CDN assets under src/assets/photos; stored content references them by the published https address because content image values must be https.

## Child directory
- Child sponsorship functions live in src/lib/children.functions.ts with shared server queries in children.server.ts; private reads and writes verify administrator access, while public reads require published cards and guardian consent.
- Child lists use database filtering and 12-card pagination with URL search state so the growing directory remains navigable without loading every record.

## Self-service design
- Colours, fonts and each page's section order, hidden sections and added sections are stored per key in site_settings and validated by src/lib/site-design.ts; an unreadable value falls back to the original design so a bad save cannot break public pages.
- Every public page renders its sections through PageSections with ids registered in PAGES; add new sections there and never rename an id, because saved layouts refer to them.
- Theme values reach CSS only as validated hex colours and listed fonts, applied as variable overrides in __root; components keep using the semantic tokens.
- Page wording goes through SiteText with a matching site_content row so administrators can edit it; charity facts in site-info.ts stay fixed.
- The router sends the server's query cache to the browser (setupRouterSsrQueryIntegration); components may rely on loader-fetched query data being present at first render.
