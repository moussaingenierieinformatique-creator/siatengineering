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

- App emails use the scaffolded server-only managed sender and registry; do not add queues or generic send endpoints, because delivery and suppression are managed by Lovable.
- Keep `/lovable/*` out of app redirects and CSRF guards; these integration routes authenticate their own callers.
- Load server environment values without client defines and keep the exact entities root/deep-path aliases, so email rendering works without exposing secrets.

- Project photos live in src/lib/realisations.ts (per-photo details in DETAILS) and render via ProjectPhotoGallery so the hover-blur info card stays consistent site-wide.
