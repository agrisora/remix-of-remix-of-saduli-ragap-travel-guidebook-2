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

## Guidebook
- Guidebook pages are fixed 1000x1414px sheets (`.gb-sheet`) scaled by the `--s` variable; size content in px inside a sheet, never in rem or viewport units. Why: the same layout must match on phones and in the A4 print/PDF output.
- All guidebook wording, price and contacts live in `src/components/guidebook/content.ts`. Why: one place to update an offer.
- Generate the downloadable guidebook PDF with scripts/export-guidebook.py through native Chromium printing after fonts and original photos load; regenerate public/guidebook-city-tour-garut.pdf after any guidebook change. Why: direct downloads work without a print dialog while text stays sharp/selectable.
- Use layout zoom instead of transforms for A4 print sheets. Why: Chromium clips transformed layers during multipage printing.
- Disable box/text shadows and filter effects in print only, keeping coloured icon surfaces. Why: PDF renderers can display these effects as unwanted black patches.
- Use solid token-based fills for accented headings in print, not gradient text masks. Why: some mobile PDF viewers omit letters in gradient-clipped text.
