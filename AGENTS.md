<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep shared category photography in the event data module and import CDN asset pointers, with provenance in photo-sources.md; this updates imagery consistently without shipping binary downloads.
- Use minmax(0, 1fr) grid tracks for text beside fixed controls, and reserve safe-area spacing for the fixed bottom navigation; this prevents narrow-screen clipping and covered footer content.
