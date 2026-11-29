---
name: anti-ai-slop-ui
description: Enforce intentional, production-grade UI/UX design and ban generic AI "vibe coding" clichés (desperate buzzword hero copy, purple gradients, single-theme lock-in, jagged SVGs, emoji chrome, dead href="#" links, dummy toggles, fake reviews, and broken mobile/tablet layouts). Use whenever designing, building, or reviewing websites, landing pages, dashboards, or CSS stylesheets.
---
# anti-ai-slop-ui

An all-in-one UI/UX guardrail skill that eliminates AI "vibe coding" clichés and enforces clean, responsive, accessible, human-crafted web interfaces.

## When to Use

- Designing, building, or refactoring any website, landing page, portfolio, e-commerce store, or dashboard.
- Reviewing existing HTML/CSS/JS/TSX codebases for visual clichés, fake copy, dead controls, accessibility gaps, or mobile/tablet layout bugs.
- Setting up CSS design tokens (`variables.css`) and responsive breakpoints before building components.

## Core Rules

1. **Concrete Copy & Real Controls:** State plainly what the product or person does. Ban buzzword hero titles (*Revolutionize*, *Unleash*, *Supercharge*, *Elevate*), filler verbs (*empower*, *leverage*, *harness*, *redefine*), fake trust strips, `href="#"` dead links, and dummy toggles/search bars with no working JS.
2. **Ban Visual, Typography & Layout Clichés:** Never default to purple/indigo gradients, `bg-clip-text` gradient headings, `backdrop-filter` glassmorphism over blobs, neon `box-shadow` halos, cookie-cutter 3-card grids, centered multi-line body copy, or forced `100vh` bloat. Read `references/banned-patterns.md`.
3. **No Single-Theme Lock-In:** Never repeat one default look (such as pure black or Obsidian on every dark-mode request). Choose a domain-appropriate Light or Dark palette from `references/design-tokens.md`, define all semantic status tokens (`success`, `warning`, `error`, `info` with `-bg` and `-border`) in `assets/variables-starter.css`, and persist `[data-theme]` cleanly without white-flash on reload.
4. **Strict Icon, SVG & Media Craft:** Never use Unicode emojis (`🚀`, `✨`, `🔥`, `💡`, `✅`) as UI icons, and never hand-code curved icons (moons, clouds, gears) using jagged straight `<line>`/`<polygon>` segments. Use verified icon sets or smooth `24x24` SVGs (`A`/`C` curves, uniform `stroke-width`), add dark gradient scrims behind text over photos, set `alt` + `aspect-ratio` + `object-fit: cover` on images, and replace default `"Document"`/`"Vite App"` `<title>` tags with real titles and SVG favicons.
5. **Accessibility, Forms & Full UI States:** Follow `references/component-states.md` for `<label for>` on every input (never placeholder-only), `type="email"`/`"tel"` + `autocomplete`, real `<button>`/`<a>` instead of `<div onclick>`, all 6 button states, 4-state data views (`loading`, `empty`, `error`, `success`), `404` handling, and inline validation (zero `alert()`/`confirm()`/`prompt()`).
6. **Mandatory Mobile, Tablet & Desktop Responsiveness:** Write explicit `@media` breakpoints for mobile (`320px–480px`), tablet (`768px–1024px`), and desktop (`1280px+`). Wrap wide tables in `overflow-x: auto`, set `min-width: 0` and `overflow-wrap: anywhere` on flex/grid children, add `scroll-margin-top` for sticky headers, enforce `>= 16px` mobile inputs, `>= 44x44px` tap targets, and `prefers-reduced-motion`, and keep CSS/JS separated from HTML without heavy unused CDN bloat.
7. **Verify Before Shipping:** Run `node scripts/check-slop.mjs <target-dir>` before committing.