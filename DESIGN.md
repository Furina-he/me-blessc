---
name: Furina-he (me.blessc.com)
description: Calm dark-room engineering showcase and bilingual editorial system built on cool obsidian plates, top-lip specular light, and restrained chromatic signals.
colors:
  signal-sky: "#38bdf8"
  forge-amber: "#f59e0b"
  ambient-cobalt: "#60a5fa"
  obsidian-void: "#08090b"
  recessed-plate: "#0a0c0f"
  charcoal-plate: "#0e1014"
  graphite-raised: "#14171d"
  luminous-ink: "#f4f5f7"
  pure-white: "#ffffff"
  reading-silver: "#c5ccd8"
  calibrated-slate: "#9ea6b6"
  quiet-pewter: "#7e8696"
  hairline-subtle: "rgba(255, 255, 255, 0.08)"
  specular-lip: "rgba(255, 255, 255, 0.1)"
  hairline-strong: "rgba(255, 255, 255, 0.16)"
  glass-wash: "rgba(255, 255, 255, 0.04)"
typography:
  display:
    fontFamily: '"Geist Variable", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "3.25rem"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  headline:
    fontFamily: '"Geist Variable", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.03em"
  title:
    fontFamily: '"Geist Variable", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.025em"
  body:
    fontFamily: '"Geist Variable", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "0em"
  label:
    fontFamily: '"Geist Variable", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  mono:
    fontFamily: '"Geist Mono Variable", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
    fontFeature: '"tnum" 1'
rounded:
  xs: "5px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  frame: "18px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "64px"
  2xl: "112px"
  3xl: "144px"
components:
  button-luminous:
    backgroundColor: "{colors.luminous-ink}"
    textColor: "{colors.obsidian-void}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-luminous-hover:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.obsidian-void}"
  button-obsidian:
    backgroundColor: "{colors.glass-wash}"
    textColor: "{colors.luminous-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-obsidian-hover:
    backgroundColor: "{colors.hairline-subtle}"
    textColor: "{colors.luminous-ink}"
  stage-tab:
    backgroundColor: "transparent"
    textColor: "{colors.calibrated-slate}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 14px"
  stage-tab-active:
    backgroundColor: "{colors.specular-lip}"
    textColor: "{colors.luminous-ink}"
  stack-chip:
    backgroundColor: "{colors.charcoal-plate}"
    textColor: "{colors.reading-silver}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "2px 10px"
  obsidian-frame:
    backgroundColor: "{colors.charcoal-plate}"
    textColor: "{colors.luminous-ink}"
    rounded: "{rounded.frame}"
    padding: "0px"
  obsidian-panel:
    backgroundColor: "{colors.charcoal-plate}"
    textColor: "{colors.luminous-ink}"
    rounded: "{rounded.xl}"
    padding: "24px"
  site-header:
    backgroundColor: "{colors.obsidian-void}"
    textColor: "{colors.luminous-ink}"
    height: "64px"
    padding: "0px 32px"
---

# Design System: Furina-he (me.blessc.com)

## Overview

**Creative North Star: "The Obsidian Exhibition Stage"**

This design system frames technical work inside a calm, dark-room exhibition gallery built on cool charcoal tones and disciplined negative space. Rather than competing for attention with bright chrome or crowded cards, the interface recedes into a deep obsidian ground so real product interfaces, vector artifacts, and bilingual long-form writing command the viewport.

Visual authority comes from subtle tonal separation, precision 1px top-edge specular highlights, and crisp typography pairing Geist Variable with Noto Sans SC and Geist Mono Variable. Chromatic color is withheld until it carries identity—appearing as quiet micro-indicators and low-opacity ambient washes behind active media stages—while high-contrast off-white surfaces anchor primary actions without harsh glare.

The system deliberately rejects cramped resume matrices, dense decorative skill meters, multi-stop neon headline gradients, and boxed multi-column card grids. Generous vertical margins and open hairline ledgers let content breathe across both Simplified Chinese and English viewports.

**Key Characteristics:**
- Cool-tinted obsidian canvas (`#08090b`) stepped smoothly through recessed (`#0a0c0f`), surface (`#0e1014`), and elevated (`#14171d`) charcoal plates.
- Precision overhead lighting simulated with 1px inner top-lip highlights (`rgba(255, 255, 255, 0.06–0.1)`) and deep grounded shadows.
- Whispered per-subject chromatic accents (`#38bdf8`, `#f59e0b`, `#60a5fa`) restricted to micro-dots, text selection, and 16%-opacity ambient stage washes.
- Balanced Latin + Simplified Chinese typographic hierarchy built on self-hosted Geist Variable, Noto Sans SC, and tabular Geist Mono Variable.
- Open editorial hairline ledgers and single-bezel media frames in place of nested cards and faux window chrome.
- Exponential deceleration motion (`cubic-bezier(0.16, 1, 0.3, 1)`) with full `prefers-reduced-motion` compliance.

## Colors

A strictly cool-neutral charcoal spectrum anchored around 262°–264° slate-obsidian hues, punctuated by three surgical project accents that illuminate rather than saturate.

### Primary
- **Signal Sky** (`#38bdf8`): Primary brand indicator dot in the header and footer monolith mark, CloudLink identity dot and radial ambient stage wash (`16%` peak opacity), and global text selection wash (`24%` opacity).

### Secondary
- **Forge Amber** (`#f59e0b`): Warm amber identity dot, chapter highlight bullet, and radial ambient stage illumination (`16%` peak opacity) dedicated to GitSkins surfaces and related articles.

### Tertiary
- **Ambient Cobalt** (`#60a5fa`): Cool luminous blue identity dot, chapter highlight bullet, and radial ambient stage illumination (`16%` peak opacity) dedicated to OpenPet surfaces and related articles.

### Neutral
- **Obsidian Void** (`#08090b`): Primary page canvas, browser `theme-color`, scrollbar track, and dark foreground text on Luminous Primary buttons. The footer subtly deepens to `#07080a` to ground page termination.
- **Recessed Plate** (`#0a0c0f`): Sunken media wells, dark exhibition stage beds (`#090b0e`–`#0a0c10`), and code-block containers (`#0c0e12`) where embedded interfaces and SVGs sit without halo edges.
- **Charcoal Plate** (`#0e1014`): Base fill for framed exhibition plates, secondary summary panels, language switcher tracks, and stack badges.
- **Graphite Raised** (`#14171d`): Highest solid charcoal step reserved for subtly lifted surface states and monolith mark tiles (`#12151b`–`#14171d`).
- **Luminous Ink** (`#f4f5f7`): Primary display headlines, section titles, active navigation items, caret color, keyboard focus rings (`80%` opacity), and resting fill of Luminous Primary buttons.
- **Pure White** (`#ffffff`): Hover fill for Luminous Primary buttons, text color inside active text selection, and hover peak for interactive article headlines and inline prose links.
- **Reading Silver** (`#c5ccd8`): Calibrated light neutral for long-form MDX prose, guarantee statements, and technical chips where sustained reading demands slightly softer contrast than `#f4f5f7`.
- **Calibrated Slate** (`#9ea6b6`): Secondary body copy, hero lead statements, project descriptions, inactive navigation links, and supporting metadata.
- **Quiet Pewter** (`#7e8696`): Tertiary metadata including publication dates, domain strings, license labels, inactive stage hints, and footer legal notes.
- **Hairline Subtle** (`rgba(255, 255, 255, 0.08)`): Default 1px structural border across frames, sticky header bottom edge, editorial ledger dividers, and table rows.
- **Specular Lip** (`rgba(255, 255, 255, 0.1)`): Crisp 1px top inner highlight on primary exhibition frames and resting fill for active segmented stage tabs.
- **Hairline Strong** (`rgba(255, 255, 255, 0.16)`): Emphasized border state for interactive panel hover, elevated button hover edges, and the brand mark container.
- **Glass Wash** (`rgba(255, 255, 255, 0.04)`): Resting translucent surface fill for Obsidian Secondary buttons, header utility controls, and version chips.

### Named Rules
**The Whispered Accent Rule.** Chromatic accents (`#38bdf8`, `#f59e0b`, `#60a5fa`) are restricted to 6–12px circular identity markers, 16%-opacity radial stage washes, and text selection tints. Never flood buttons, navigation bars, or heading fills with saturated color.

**The Calibrated Ink Ladder Rule.** Foreground contrast steps deliberately across four cool neutral tones—Luminous Ink (`#f4f5f7`) for headlines and controls, Reading Silver (`#c5ccd8`) for extended prose, Calibrated Slate (`#9ea6b6`) for summaries, and Quiet Pewter (`#7e8696`) for metadata—preventing pure-white fatigue on dark grounds.

## Typography

**Display Font:** Geist Variable (with Noto Sans SC, PingFang SC, Hiragino Sans GB, system sans fallback)
**Body Font:** Geist Variable paired with self-hosted Noto Sans SC (weights 400, 500, 600)
**Label/Mono Font:** Geist Mono Variable (with system monospace fallback)

**Character:** Precision neo-grotesque geometry for Latin paired with clean humanist stroke balance for Simplified Chinese, anchored by a mechanical monospace voice for versions, domains, and tabular indices. Tight negative tracking on headings meets generous open leading on bilingual prose.

### Hierarchy
- **Display** (600, `32px` mobile / `46px` tablet / `52px` desktop [`3.25rem`], `1.12` line-height, `-0.03em` tracking): Centered hero thesis headline with `text-wrap: balance`; subpage primary titles step slightly tighter at `36px`–`48px`.
- **Headline** (600, `28px` mobile / `36px` desktop [`2.25rem`], `1.18` line-height, `-0.03em` tracking): Primary section headings for Flagship Chapters, Engineering Capabilities, and Writing lists; secondary page sections step to `24px`–`28px` (`-0.025em`).
- **Title** (600, `24px` [`1.5rem`] in article H2 and `26px`–`30px` in chapter headings, `1.3` line-height, `-0.025em` tracking): Product chapter names, article subheadings, and capability row titles (`18px`–`20px`, `-0.02em`).
- **Body** (400, `15px`–`16.5px` [`1rem` base; `1.03125rem` long-form prose], `1.75`–`1.82` line-height, `0em` tracking): Leads, project narratives, and MDX writing constrained to `60–68ch` (`max-width: 68ch` in long-form reading mode) for effortless bilingual scanning.
- **Label** (500–550, `13.5px`–`14px` [`0.875rem`], `1.4` line-height, `-0.01em` tracking): Top navigation links, Luminous and Obsidian button labels, stage switcher tabs, and disclosure controls.
- **Mono** (400, `11.5px`–`12.5px` [`0.75rem`], `1.5` line-height, `font-variant-numeric: tabular-nums`): Release versions, star counts, publication dates, live domains, tech stack chips, and inline code (`0.87em` inside prose).

### Named Rules
**The Tabular Metadata Rule.** Version strings, publication dates, star counts, reading times, and domain labels must render in Geist Mono Variable with tabular numerals enabled so horizontal rows and ledger columns remain optically aligned.

**The Zero-Eyebrow Rule.** Display and section headings establish hierarchy through scale, semibold weight (`600`), and tight negative tracking (`-0.03em`) alone. Never stack uppercase pill kickers or gradient text fills above primary titles.

## Layout

The spatial system centers every page on an obsidian canvas with generous horizontal margins (`20px` mobile, `32px` from `640px` upward) and disciplined max-width containers tuned to page density:

- **Portal Shell & Homepage** (`1140px` max-width): Frames the sticky `64px` top bar, hero statement (`920px` inner text container, `730px` lead measure), flagship chapters, editorial ledgers, and 3-column footer (`1.4fr / 1fr / 0.8fr` from `768px`).
- **Hero Exhibition Stage** (`1060px` max-width): Slightly inset beneath the hero CTA pair (`32px`–`36px` top margin) so the entire statement, CTA pair, product viewport (`240px` mobile / `325px` tablet / `340px` desktop), and bottom metadata bar fit cleanly above the fold on `1440×900` displays.
- **Case Studies & Long-Form Articles** (`1040px` max-width): Case studies pair a `260px–280px` left heading column with a `66ch` narrative column from `1024px`. Articles pair a `68ch` reading column with a sticky `230px` right table-of-contents and related-project rail (`top: 96px`).
- **Index & About Pages** (`1000px` max-width): Tighter editorial rhythm for single-column writing archives and capability ledgers.
- **Alternating Chapter Grid**: Flagship chapters divide into a 12-column grid at `1024px` (`5` columns editorial narrative, `7` columns framed media plate, `56px` gap), alternating column order on odd chapters while separated by `1px` hairlines (`64px` mobile / `96px` desktop vertical padding).
- **Vertical Section Rhythm**: Major homepage sections open with `112px` top padding on mobile and `144px` from `640px` upward (`mt-28` above the footer), creating unmistakable gallery breathing room between chapters.
- **Responsive Breakpoints**: Single-column stacking below `640px` (`sm`), expanded horizontal controls and two-column footer/tables at `768px` (`md`), and full multi-column asymmetric chapters plus sticky reading rails at `1024px` (`lg`).

## Elevation & Depth

Depth uses a hybrid tonal-plate and overhead specular-bevel model rather than bright drop shadows or heavy glassmorphism. Planes separate from Obsidian Void (`#08090b`) through quiet charcoal luminance steps (`#0a0c0f`, `#0e1014`, `#14171d`), vertical top-down light-sheen gradients (`rgba(255, 255, 255, 0.035)` fading to `0.008`), `1px` translucent borders (`rgba(255, 255, 255, 0.08)`), crisp `1px` top inner highlights, and deep low-chroma grounding shadows. The sticky navigation header is the sole blurred glass layer (`rgba(8, 9, 11, 0.82)` with `12px` backdrop blur).

### Shadow Vocabulary
- **Exhibition Frame Grounding** (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 24px 64px -20px rgba(0, 0, 0, 0.78)`): Primary hero stage and chapter media plates, anchoring large dark surfaces over the page ground.
- **Panel Grounding** (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 12px 32px -14px rgba(0, 0, 0, 0.65)`): Secondary cards, boundary comparison tables, and sidebar project cards.
- **Recessed Well** (`box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.55)`): Sunken dark troughs and inset media beds that step behind the main surface plane.
- **Luminous Action Lift** (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6), 0 8px 24px -10px rgba(255, 255, 255, 0.25)`): Resting subtle halo beneath high-contrast Luminous Primary buttons; expands on hover to `inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 12px 30px -10px rgba(255, 255, 255, 0.34)`.
- **Obsidian Action Lip** (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06)`): Subtle upper rim catch on translucent Obsidian Secondary buttons and active switcher tabs (`rgba(255, 255, 255, 0.12)`).

### Named Rules
**The Top-Lip Specular Rule.** Elevated dark plates convey physical thickness through a single 1px inner top highlight (`inset 0 1px 0 rgba(255, 255, 255, 0.06–0.1)`) paired with a soft downward shadow—never through outer neon glow or bright full-perimeter strokes.

**The Single-Bezel Media Rule.** Product screenshots and vector artwork sit inside one framed exhibition plate with aspect-preserving containment. Never wrap media inside double card borders or decorative operating-system traffic-light bars.

## Shapes

The form language follows machined, soft-technical precision: gently rounded radii scale proportionally with container mass, paired with crisp `1px` hairlines and zero brutalist sharp corners on interactive chrome.

- **Micro-Inline (`5px`–`6px`)**: Inline code spans (`5px`), monospace stack and version chips (`6px`), active language-toggle segments (`6px`), focus-visible outlines (`6px`), and compact brand emblem badges (`6px`–`7px`).
- **Interactive Controls (`8px`)**: Luminous Primary buttons, Obsidian Secondary buttons, header utility buttons, segmented stage tabs, and aspect-contained screenshot corners (`8px`).
- **Reading & Recessed Media (`10px`–`12px`)**: Blockquotes (`10px`), inner `16:10` gallery plates (`10px`), and syntax-highlighted code blocks (`12px`).
- **Secondary Containers (`14px`–`16px`)**: Sidebar project panels (`14px`), related-article cards (`16px`), and two-column engineering boundary tables (`16px`).
- **Primary Exhibition Frames (`18px`–`20px`)**: Hero showcase stage and chapter exhibition plates (`18px`), stepping to `20px` on full-width case-study galleries.
- **Circular Signals (`9999px`)**: Project identity dots (`6px`–`12px` diameter) and custom thin scrollbar thumbs (`9px` track width with `2px` void inset).

## Components

Every component feels quiet, tactile, and machined—communicating state through controlled luminance shifts and `1px` lift rather than bouncy scale or chromatic noise.

### Buttons
Crisp two-tier action hierarchy anchored on high-contrast monochrome contrast.
- **Shape:** Gently machined corners (`8px` radius).
- **Primary (Luminous):** Luminous Ink fill (`#f4f5f7`), Obsidian Void label (`#08090b`), semibold-medium weight (`550`), `1px solid rgba(255, 255, 255, 0.9)` edge, `10px 20px` hero padding (`8px 16px` inside compact stage bars), paired with directional `14px`–`16px` stroke icons (`8px` gap).
- **Hover / Focus / Active:** Transitions over `220ms cubic-bezier(0.16, 1, 0.3, 1)` to Pure White (`#ffffff`) with `-1px` vertical lift and expanded luminous drop shadow; returns to `translateY(0)` on active press; displays a global `2px solid rgba(244, 245, 247, 0.8)` focus-visible outline at `3px` offset.
- **Secondary (Obsidian):** Glass Wash fill (`rgba(255, 255, 255, 0.04)`), Luminous Ink label (`#f4f5f7`, weight `500`), `1px solid rgba(255, 255, 255, 0.11)` border with `inset 0 1px 0 rgba(255, 255, 255, 0.06)` specular rim. Brightens to `rgba(255, 255, 255, 0.08)` background and `rgba(255, 255, 255, 0.2)` border with `-1px` lift on hover.
- **Ghost / Inline Link:** Borderless `13.5px`–`14px` label in Calibrated Slate (`#9ea6b6`) transitioning to Luminous Ink (`#f4f5f7`), paired with a trailing `14px`–`16px` arrow that translates `2px`–`4px` along its pointing vector on hover.

### Chips
Quiet technical labels built for version strings, project tags, and stack inventories.
- **Style:** Compact rounded rectangles (`6px` radius) with Charcoal Plate (`#0e1014`) or `rgba(255, 255, 255, 0.03)` fill, `1px solid rgba(255, 255, 255, 0.08–0.1)` border, `2px 8px` to `4px 10px` padding, and `11.5px`–`12.5px` Geist Mono Variable text in Reading Silver (`#c5ccd8`–`#c8cfdc`) with tabular numerals.
- **State:** Non-interactive metadata chips sit flat beside `6px`–`10px` circular project identity dots; interactive gallery switcher pills use the same `6px` geometry, switching from transparent muted slate (`#8c94a5`) to `rgba(255, 255, 255, 0.11–0.12)` fill and Luminous Ink (`#f4f5f7`) text over `150ms`.

### Cards / Containers
Tonal obsidian plates and open hairline ledgers calibrated by visual weight.
- **Corner Style:** `18px`–`20px` on primary exhibition frames; `14px`–`16px` on secondary panels and boundary tables; `0px` (edge-to-edge hairlines) on editorial ledger lists.
- **Background:** Vertical sheen gradient (`rgba(255, 255, 255, 0.028–0.035)` to `0.005–0.008`) layered over Charcoal Plate (`#0e1014`), framing Recessed Plate (`#090b0e`–`#0a0c10`) media viewports.
- **Shadow Strategy:** Grounded via Exhibition Frame Grounding or Panel Grounding (see Elevation & Depth). Interactive linked panels strengthen their border to `rgba(255, 255, 255, 0.16)` on hover without vertical bounce.
- **Border:** `1px solid rgba(255, 255, 255, 0.08)` perimeter hairline plus `1px` internal header/footer dividers.
- **Internal Padding:** `0px` outer shell on exhibition frames (with `12px–24px` bar and media inset padding), `20px–24px` on secondary panels, and `28px–32px` vertical rhythm on editorial hairline rows (which take a `rgba(255, 255, 255, 0.018)` hover wash on writing lists).

### Navigation
Single-row dark glass header paired with an unobtrusive bilingual toggle and grounded three-column footer.
- **Top Header Bar:** Sticky `64px` height, `rgba(8, 9, 11, 0.82)` background with `12px` backdrop blur and `1px` bottom hairline (`rgba(255, 255, 255, 0.08)`). Left side carries the `28px` rounded (`7px`) dark monolith emblem (`#12151b`, `1px` border, `#f4f5f7` glyph + `#38bdf8` dot) and `15px` wordmark; center carries `14px` links spaced `28px` apart (`#9ea6b6` resting, `#f4f5f7` active/hover); right side groups a `32px`-tall GitHub pill (`8px` radius) and a `32px`-tall segmented `中文 / EN` track (`#0e1014`, `2px` inset padding, `6px` active segment at `rgba(255, 255, 255, 0.12)`).
- **Mobile Treatment:** Below `768px`, center links collapse into a `32px × 32px` hairline menu toggle that reveals a full-width blurred dark drawer (`rgba(12, 14, 18, 0.98)`) with `15px` stacked links.
- **Footer:** Separated by `112px` top margin and `1px` hairline over `#07080a`, presenting a 3-column grid (`1.4fr / 1fr / 0.8fr` from `768px`) with identity summary, accent-dotted live product links (`14px` name + `12px` mono domain + diagonal hover-nudging arrow), navigation links, and a hairline legal baseline.

### Interactive Exhibition Stage
The signature hero centerpiece that transitions live product views inside one calm obsidian bezel.
- **Architecture:** A `1060px`-wide `18px`-radius Exhibition Frame backed by three absolute-positioned radial ambient glow layers (`#38bdf8`, `#f59e0b`, `#60a5fa` at `16%` peak opacity fading to transparent at `76%`) that crossfade via GPU-composited `opacity` over `560ms cubic-bezier(0.16, 1, 0.3, 1)`.
- **Top Rail:** Single-row `tablist` (`#0b0d11` at `95%` opacity, `1px` bottom hairline) housing three equal-width mobile / inline desktop tab buttons (`8px` radius) with `8px` project color dots, product names, and desktop tabular version labels. Supports click and `ArrowLeft`/`ArrowRight` keyboard roving activation.
- **Stacked Crossfade Viewport:** CSS Grid single-cell stack (`#090b0e` bed, `240px` / `325px` / `340px` height) displaying aspect-contained dark-mode product UIs and SVGs. Inactive panels sit at `opacity: 0`, `translateY(6px)`, `blur(4px)` with `inert` applied, crossfading over `380ms` out / `420ms` in (`cubic-bezier(0.16, 1, 0.3, 1)`), and snapping cleanly to `0.01ms` under `prefers-reduced-motion: reduce`.
- **Bottom Metadata Strip:** Anchored inside the same frame (`#0d0f14` at `95%` opacity, `1px` top hairline), pairing product title, monospace stack summary, tabular star count, MIT badge, one-line tagline, and a Luminous + Obsidian CTA pair.

## Do's and Don'ts

### Do:
- **Do** separate major homepage sections with generous vertical air (`112px` on mobile, `144px` on desktop) so framed product media leads each viewport.
- **Do** apply the Top-Lip Specular Rule to every elevated obsidian frame and panel, pairing a `1px` `rgba(255, 255, 255, 0.08)` perimeter hairline with an inner top highlight.
- **Do** reserve Luminous Primary buttons (`#f4f5f7` fill, `#08090b` ink) for the single highest-priority action per cluster, stepping secondary actions down to translucent Obsidian buttons (`rgba(255, 255, 255, 0.04)` fill).
- **Do** keep long-form reading columns constrained to `60–68ch` in Reading Silver (`#c5ccd8`) with generous line height (`1.75–1.82`) for comfortable bilingual CJK and Latin reading.
- **Do** use Geist Mono Variable with tabular numerals for all versions, dates, counts, domains, and technical tags.
- **Do** transition ambient spotlights and stacked media panels exclusively through GPU-composited `opacity`, `transform`, and subtle `blur` under `cubic-bezier(0.16, 1, 0.3, 1)`, collapsing durations to `0.01ms` under `prefers-reduced-motion: reduce`.

### Don't:
- **Don't** use pure black (`#000000`) as a page ground or pure white (`#ffffff`) for sustained body copy; stay anchored on Obsidian Void (`#08090b`) and the four-step neutral ink ladder.
- **Don't** paint headings, full buttons, or container borders in saturated accent gradients or neon glow effects.
- **Don't** replace open hairline ledger lists with boxed multi-column card grids or decorative icon-card rows.
- **Don't** place uppercase pill eyebrows above display or section headings.
- **Don't** nest screenshots inside multiple competing borders or fake browser window chrome.
- **Don't** remove or soften the `2px` high-contrast focus-visible ring (`rgba(244, 245, 247, 0.8)`, `3px` offset) on keyboard-interactive links, buttons, or tabs.
