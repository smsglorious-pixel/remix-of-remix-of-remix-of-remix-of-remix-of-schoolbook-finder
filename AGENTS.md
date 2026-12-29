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

## Source import architecture
- Preserve the imported page markup in its TanStack route files and catalogue data outside server code; this maintains the source experience without loading the catalogue into server memory.
- Keep target framework versions and platform runtime files; unused source platform integration scaffolding is not an application dependency.

## Imported book animation
- The imported book animation uses three.js and the `3d-game` skill; read that skill before rendering or performance changes, because subtle texture and GPU issues need its checks.

## Lightweight storefront
- Share navigation and footer in the root layout and common imported rules in a cached stylesheet; this avoids repeated shell code without changing page markup.
- Keep unfiltered browsing and detail reads in static catalogue shards; use the read-only Cloud search function for filters and sorting, returning at most 24 summaries, never whole indexes to shoppers.
