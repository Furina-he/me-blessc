# me.blessc.com — Furina-he / NeverGiveUp

Bilingual (ZH / EN) open-source developer portfolio & engineering notes for **Furina-he (NeverGiveUp)**, showcasing [CloudLink](https://cloudlink.blessc.com), [GitSkins](https://gitskins.blessc.com), and [OpenPet](https://openpet.myfurina.top).

Built with **Astro + Tailwind CSS v4 + MDX** and deployed as static assets on Cloudflare Workers (`me.blessc.com`).

## Local Development

```bash
pnpm install
pnpm dev         # Start local dev server
pnpm sync        # Refresh live GitHub stars into src/data/github-stats.json
pnpm check       # Run Astro / TypeScript diagnostics
pnpm build       # Build static site into dist/
pnpm preview     # Preview production build locally
pnpm cf:prepare  # Build & prepare .cloudflare/output for `cf deploy --prebuilt`
```

## Updating Content & Deploying

- **Sync GitHub stars**: runs automatically every 6 hours via `.github/workflows/sync-stats.yml` (commits only when star counts actually change, triggering Cloudflare Workers Builds). You can also run `pnpm sync` locally.
- **Update projects or add a new flagship**: edit `src/data/projects.ts` and place paired dark/light media under `public/media/<project>/`.
- **Publish a new bilingual engineering note**: add `src/content/writing/zh-<slug>.mdx` and `src/content/writing/en-<slug>.mdx` sharing the same `slugKey`.
- **Deploy to `me.blessc.com`**: run `pnpm cf:prepare` then `cf deploy --prebuilt` (or connect `Furina-he/me-blessc` directly in Cloudflare Workers Builds using `wrangler.jsonc`).

## License

MIT © 2026 Furina-he (NeverGiveUp)
