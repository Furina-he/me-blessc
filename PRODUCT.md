# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro + Tailwind CSS + MDX (static output targeting Cloudflare Workers / Pages under `me.blessc.com`).

## Users

- **Primary — Hiring engineers & technical recruiters**: evaluating `Furina-he` (`NeverGiveUp`) in 1–3 minutes to assess systems depth, frontend/desktop craft, architecture judgment, and real shipped engineering work beyond a bullet-point resume.
- **Secondary — Open-source developers & AI-tooling users**: discovering `Furina-he`'s flagship projects from GitHub, LINUX DO, or social links, jumping straight into live web demos/releases, and reading engineering notes behind the design decisions.

## Product Purpose

`me.blessc.com` is the personal developer portal, flagship showcase, and bilingual (ZH / EN) engineering blog for `Furina-he` (`NeverGiveUp`). It unifies three independently hosted open-source products (`CloudLink`, `GitSkins`, `OpenPet`) under one coherent home that proves real engineering execution across Rust/Tauri desktop systems, deterministic SVG design systems, and Electron/TypeScript embodied AI companions—supporting both open-source brand building and technical hiring evaluation.

Success means a visitor immediately grasps the unifying thesis ("making AI agents and developer tools tangible, controllable, and well-crafted products"), inspects verifiable architecture and live previews of the three flagship projects, reads authentic engineering case studies/notes in either Chinese or English, and clicks through to the live sites or GitHub repositories.

## Positioning

Unlike resume-only developer landing pages filled with unverified skill bars or generic CRUD demos, every claim on `me.blessc.com` is backed by a shipped, MIT-licensed open-source product with live web presence, real releases, documented security/architecture boundaries, and real desktop/SVG artifacts spanning Rust, TypeScript, Python, Tauri v2, Electron, React 19, and Vue 3.

## Operating Context

- Visitors arrive from GitHub profile links (`github.com/Furina-he`), resumes/applications, or the three sibling product sites (`cloudlink.blessc.com`, `gitskins.blessc.com`, `openpet.myfurina.top`).
- Both Simplified Chinese (`zh`) and English (`en`) readers switch seamlessly between languages across the landing showcase, project case studies, and engineering blog posts.
- Content is authored as static Markdown/MDX files in the repository and deployed as static assets to Cloudflare at `me.blessc.com`.

## Capabilities and Constraints

- **Bilingual (ZH / EN)**: full Chinese and English routes/switching for the homepage showcase, individual project case studies, engineering blog/devlog articles, and about/capabilities overview.
- **Three flagship projects as the core focus**:
  1. **CloudLink** (`v0.6.0`, Rust + Tauri v2 + React 19 + SQLite): local infrastructure switchboard & command guardrail for AI coding agents across Windows & WSL2; compiles SSH + Cloudflare/Vercel/OCI/GitHub CLIs into one zero-secret `cloudlink-servers` Agent Skill synced to 23 recognized agents, with one-time live desktop approvals and gitleaks/prompt-injection scanned ops memory. Live site: `https://cloudlink.blessc.com`.
  2. **GitSkins** (`v0.8.0`, TypeScript + React + Vite + Python stdlib + zero-dep Node CLI): deterministic Light & Dark SVG theme system (11 skins, 242 static SVGs), 4-column `846px` Bento DIY widgets (`W01`–`W12`), Zero-503 GitHub Actions live widgets (`L01`–`L10`), Repo Skins, and standard `SKILL.md` for AI coding agents. Live site: `https://gitskins.blessc.com`.
  3. **OpenPet** (TypeScript + Electron + Vue 3 + Three-VRM + Pixi + SQLite WAL + Zod): resident desktop AI character companion with layered Soul + Body + Voice architecture (`.dspack` / `.dssoul` / `.dsbody`), VRM/Live2D/2D frame-atlas rendering, incremental streaming behavior parser (`<emo/>`, `<act/>`, `<wait/>`), Obsidian-compatible Markdown memory wiki, SQLite RAG + MCP tool gate, QQ/Telegram IM bridges, and worker-isolated plugin sandbox. Live site: `https://openpet.myfurina.top`.
- **Personal identity**: publicly identified as `Furina-he` / `NeverGiveUp`, with personal bio and core engineering capability overview.
- **Undecided / intentionally omitted facts**: no personal email, phone number, physical location, downloadable resume PDF, employment history, or non-GitHub social handles are provided yet—do not fabricate any of these. Do not include secondary repositories outside the three flagships.

## Brand Commitments

- Public handle & name: `Furina-he` / `NeverGiveUp`.
- Production domain: `me.blessc.com`.
- User-pinned aesthetic commitment (confirmed after reviewing light-ground concepts): "深色高质感工程美学（类似 Linear / Raycast / Vercel：深炭黑底、克制玻璃与细微高光、精致产品截图浮层、极高完成度）" and "视觉留白要大、首屏一眼震撼，不要一上来塞满密集文字和表格". Sit alongside the craft bar of Linear, Raycast, and Vercel.

## Evidence on Hand

- Real GitHub metadata & READMEs verified via `gh` for `Furina-he/cloudlink` (10★, `v0.6.0`, MIT), `Furina-he/gitskins` (9★, `v0.8.0`, MIT), `Furina-he/OpenPet` (2★, MIT), and `Furina-he/Furina-he`.
- Real visual assets available in the public repositories (can be mirrored/bundled locally):
  - CloudLink: `docs/brand/cloudlink-icon.svg`, `docs/assets/resources-{light,dark}.png`, `docs/assets/activity-{light,dark}.png`, `docs/assets/agents-{light,dark}.png`, `docs/assets/skill-preview-{light,dark}.png`.
  - GitSkins: `assets/repo-hero-{light,dark}.svg`, `assets/repo-arch-{light,dark}.svg`, plus 11 Light/Dark theme hero SVGs under `themes/<id>/assets/hero-{light,dark}.svg`.
  - OpenPet: `docs/assets/openpet-logo.png`, `docs/assets/hub-overview.png`, `docs/assets/demo.gif`.
- Real live product links: `https://cloudlink.blessc.com`, `https://gitskins.blessc.com`, `https://openpet.myfurina.top`, `https://github.com/Furina-he`.
- Absences (must not fabricate): no user testimonials, no company/employer logos, no synthetic download/user counts beyond real GitHub metadata, no personal email/resume link.

## Product Principles

1. **Proof before prose**: real product screens, architecture flows, and verifiable repository links lead ahead of self-described skill claims.
2. **Honest engineering boundaries**: mirror the author's own engineering ethos (documented in CloudLink and OpenPet)—state real constraints, real tech stacks, and real trade-offs without marketing hype.
3. **First-class bilingual parity**: Chinese and English versions are authored with native phrasing and equal structural depth, never machine-translated afterthoughts.
4. **Shipped artifacts as living entries**: each flagship links directly to its live site, GitHub repo, and a substantive engineering case study/blog post rather than duplicating a raw README.
5. **Fast static longevity**: zero backend runtime dependencies for the portal itself so `me.blessc.com` stays resilient, fast globally on Cloudflare, and effortless to extend with new MDX posts.

## Accessibility & Inclusion

- Keyboard navigable across language switch, navigation, interactive project views, and blog articles.
- Respect `prefers-reduced-motion` across all interactive transitions and demos.
- Maintain WCAG AA contrast and comfortable bilingual CJK + Latin typography legibility across desktop and mobile viewports.
